// The MCP server's four tools, called the way an assistant calls them: through an MCP client
// connected in memory (the protocol, schemas and errors all run; only the pipe is in memory),
// plus one test over real stdio. Uses the repository content and the "family" persona.

import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../../mcp/src/server";
import { DISCLAIMER, loadNavigator, MAX_RESULTS, type ChecklistOut, type StepOut } from "../../mcp/src/navigator";

const root = join(__dirname, "../..");
const content = loadNavigator(join(root, "content"));
const family = JSON.parse(readFileSync(join(root, "personas/family.json"), "utf8")) as { today: string; answers: Record<string, unknown> };
const TODAY = family.today;

let client: Client;
const fetchSpy = vi.fn(() => {
  throw new Error("no network allowed");
});

beforeAll(async () => {
  // Nothing may leave the machine: any fetch fails the call that made it.
  vi.stubGlobal("fetch", fetchSpy);
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await createServer(content, () => TODAY).connect(serverSide);
  client = new Client({ name: "test-client", version: "0" });
  await client.connect(clientSide);
});

afterAll(async () => {
  await client.close();
  vi.unstubAllGlobals();
  expect(fetchSpy).not.toHaveBeenCalled();
});

type Result = Awaited<ReturnType<Client["callTool"]>>;
const call = (name: string, args: Record<string, unknown> = {}) => client.callTool({ name, arguments: args }) as Promise<Result>;
const textOf = (r: Result) => (r.content as { type: string; text: string }[]).map((c) => c.text).join("\n");

describe("tools/list", () => {
  it("offers the four read-only tools, each with a description and schemas", async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(["build_checklist", "get_step", "list_questions", "search_steps"]);
    for (const t of tools) {
      expect(t.description!.length).toBeGreaterThan(80);
      expect(t.inputSchema.type).toBe("object");
      expect(t.outputSchema?.type).toBe("object");
      expect(t.annotations).toMatchObject({ readOnlyHint: true, destructiveHint: false, openWorldHint: false });
    }
  });

  it("build_checklist's schema lists every question with its allowed values", async () => {
    const { tools } = await client.listTools();
    const answers = (tools.find((t) => t.name === "build_checklist")!.inputSchema.properties as Record<string, { properties: Record<string, unknown>; additionalProperties: unknown }>).answers;
    expect(Object.keys(answers.properties).sort()).toEqual(content.questions.map((q) => q.id).sort());
    expect(answers.additionalProperties).toBe(false);
    expect(JSON.stringify(answers.properties.marital_status)).toContain('"married"');
  });
});

describe("list_questions", () => {
  it("returns every question with options, and the disclaimer", async () => {
    const r = await call("list_questions");
    expect(r.isError).toBeFalsy();
    const data = r.structuredContent as { questions: { id: string; options?: unknown[] }[]; disclaimer: string };
    expect(data.questions.map((q) => q.id)).toEqual(content.questions.map((q) => q.id));
    expect(data.questions.find((q) => q.id === "aliyah_basis")!.options!.length).toBeGreaterThan(1);
    expect(data.disclaimer).toBe(DISCLAIMER);
    expect(textOf(r)).toContain("isn't official or legal advice");
  });
});

describe("build_checklist", () => {
  it("groups the family's steps by section, with dates and a source on every step", async () => {
    const r = await call("build_checklist", { answers: family.answers });
    expect(r.isError).toBeFalsy();
    const data = r.structuredContent as unknown as ChecklistOut;
    expect(data.today).toBe(TODAY);
    expect(data.arrival_date).toBe("2027-03-01");
    expect(data.sections.map((s) => s.section)).toContain("Before you arrive");
    expect(data.step_count).toBeGreaterThan(20);
    const steps = data.sections.flatMap((s) => s.steps);
    expect(steps.filter((s) => s.from_date).length).toBeGreaterThan(10);
    for (const s of steps) expect(s.main_source?.url).toMatch(/^https:\/\//);
    // The family's children make birthday steps, one per child ("<task>@<year>").
    expect(steps.some((s) => s.id.includes("@") && s.task_id === s.id.split("@")[0])).toBe(true);
    const text = textOf(r);
    expect(text).toContain("## Before you arrive");
    expect(text).toContain(DISCLAIMER);
  });

  it("uses the date it is given, for 'what if' questions", async () => {
    const r = await call("build_checklist", { answers: family.answers, today: "2027-06-01" });
    const data = r.structuredContent as unknown as ChecklistOut;
    expect(data.today).toBe("2027-06-01");
    expect(data.sections.flatMap((s) => s.steps).some((s) => s.passed)).toBe(true);
  });

  it("with no answers, every step that could apply comes back as 'might'", async () => {
    const r = await call("build_checklist", { answers: {} });
    const data = r.structuredContent as unknown as ChecklistOut;
    expect(data.arrival_date).toBeNull();
    expect(data.sections.flatMap((s) => s.steps).some((s) => s.applies === "might" && s.depends_on.length > 0)).toBe(true);
  });

  it("rejects a date that isn't real, saying how to fix it", async () => {
    const r = await call("build_checklist", { answers: {}, today: "2027-02-30" });
    expect(r.isError).toBe(true);
    expect(textOf(r)).toContain("Leave it out to use today's date");
  });

  it("rejects an unknown question id or an invalid value, naming it, and builds nothing", async () => {
    const unknown = await call("build_checklist", { answers: { favourite_color: "blue" } });
    expect(unknown.isError).toBe(true);
    expect(textOf(unknown)).toContain("favourite_color");
    const badValue = await call("build_checklist", { answers: { marital_status: "engaged" } });
    expect(badValue.isError).toBe(true);
    expect(textOf(badValue)).toContain("marital_status");
    const badDate = await call("build_checklist", { answers: { arrival_date: "March 2027" } });
    expect(badDate.isError).toBe(true);
    expect(textOf(badDate)).toContain("YYYY-MM-DD");
  });

  it("checks answers against the content too, and says how to fix them", async () => {
    // Passes the schema (a whole number) but is in the future: caught by the content's own checks.
    const r = await call("build_checklist", { answers: { birth_year: 2999 } });
    expect(r.isError).toBe(true);
    expect(textOf(r)).toMatch(/birth_year: birth year 2999 is in the future.*Expected a birth year/s);
    expect(textOf(r)).toContain("call build_checklist again");
  });
});

describe("get_step", () => {
  it("returns the full step with documents, sources, last checked and verification", async () => {
    const id = "apply_for_aliyah";
    const r = await call("get_step", { id });
    expect(r.isError).toBeFalsy();
    const data = r.structuredContent as unknown as StepOut;
    expect(data.id).toBe(id);
    expect(data.steps.length).toBeGreaterThan(0);
    expect(data.documents.length).toBeGreaterThan(0);
    expect(data.sources.length).toBeGreaterThan(0);
    for (const s of data.sources) expect(s.url).toMatch(/^https:\/\//);
    expect(data.last_checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(["unverified", "source_checked", "human_verified"]).toContain(data.verification);
    expect(data.timing).toMatch(/before arrival/);
    const text = textOf(r);
    expect(text).toContain("Sources:");
    expect(text).toContain(DISCLAIMER);
    // Readers never see reviewers' internal notes, and no TODO reaches the text.
    expect(text).not.toMatch(/TODO|notes_for_review/);
  });

  it("accepts a birthday item id from build_checklist", async () => {
    const steps = ((await call("build_checklist", { answers: family.answers })).structuredContent as unknown as ChecklistOut).sections.flatMap((s) => s.steps);
    const item = steps.find((s) => s.id.includes("@"))!;
    const r = await call("get_step", { id: item.id });
    expect((r.structuredContent as unknown as StepOut).id).toBe(item.task_id);
  });

  it("explains an unknown id and suggests similar ones", async () => {
    const r = await call("get_step", { id: "apply_aliyah" });
    expect(r.isError).toBe(true);
    expect(textOf(r)).toContain('No step with id "apply_aliyah"');
    expect(textOf(r)).toContain("apply_for_aliyah");
  });
});

describe("search_steps", () => {
  it("finds steps by keywords, best first, with sources", async () => {
    const r = await call("search_steps", { query: "driver's license" });
    expect(r.isError).toBeFalsy();
    const data = r.structuredContent as { results: { id: string; title: string; main_source: { url: string } | null }[] };
    expect(data.results.length).toBeGreaterThan(0);
    expect(data.results.length).toBeLessThanOrEqual(MAX_RESULTS);
    expect(data.results[0]!.title.toLowerCase()).toMatch(/licen[sc]e/);
    for (const h of data.results) expect(h.main_source?.url).toMatch(/^https:\/\//);
    expect(textOf(r)).toContain(DISCLAIMER);
  });

  it("returns no results (not an error) when nothing matches", async () => {
    const r = await call("search_steps", { query: "xylophone quokka" });
    expect(r.isError).toBeFalsy();
    expect((r.structuredContent as { results: unknown[] }).results).toEqual([]);
    expect(textOf(r)).toContain("No step matches");
  });

  it("asks for real words when the query has none", async () => {
    const r = await call("search_steps", { query: "the of to" });
    expect(r.isError).toBe(true);
    expect(textOf(r)).toContain("no words to search for");
  });
});

/** Field names and markers that must never reach the text a person may read. */
const INTERNAL = /TODO|overdue|notes_for_review|applies_if|offset_days|hard_deadline|fact_sources|source_note|information_only|unverified|source_checked/;

describe("every persona and every step", () => {
  const personas = readdirSync(join(root, "personas")).filter((f) => f.endsWith(".json"));

  it.each(personas)("build_checklist for %s: valid output, sources, disclaimer, reader text only", async (file) => {
    const p = JSON.parse(readFileSync(join(root, "personas", file), "utf8")) as { today?: string; answers?: Record<string, unknown> };
    const answers = p.answers ?? (p as Record<string, unknown>);
    for (const today of [p.today ?? TODAY, "2028-06-01"]) {
      const r = await call("build_checklist", { answers, today });
      expect(r.isError, textOf(r)).toBeFalsy();
      const data = r.structuredContent as unknown as ChecklistOut;
      const steps = data.sections.flatMap((s) => s.steps);
      for (const s of steps) expect(s.main_source).not.toBeNull();
      // "Whenever" steps have no window: never passed.
      for (const s of data.sections.filter((x) => x.section === "Whenever it applies").flatMap((x) => x.steps)) expect(s.passed).toBe(false);
      const text = textOf(r);
      expect(text).not.toMatch(INTERNAL);
      expect(text).toContain(DISCLAIMER);
    }
  });

  it("get_step for every step: sources, disclaimer, reader text only", async () => {
    for (const t of content.tasks) {
      const r = await call("get_step", { id: t.id });
      expect(r.isError, t.id).toBeFalsy();
      expect((r.structuredContent as unknown as StepOut).sources.length, t.id).toBeGreaterThan(0);
      expect(textOf(r), t.id).not.toMatch(INTERNAL);
      expect(textOf(r), t.id).toContain(DISCLAIMER);
    }
  });

  it("a step that might apply names the question in words, with its id", async () => {
    const r = await call("build_checklist", {});
    expect(r.isError, textOf(r)).toBeFalsy();
    expect(textOf(r)).toMatch(/Might apply: depends on [A-Z][^\n]* \([a-z_]+\)/);
  });
});

describe("stdio", () => {
  it("writes nothing but JSON-RPC messages to stdout", async () => {
    const child = spawn(process.execPath, [join(root, "node_modules/tsx/dist/cli.mjs"), join(root, "mcp/src/server.ts")], { cwd: root });
    let out = "";
    child.stdout.on("data", (d: Buffer) => (out += d.toString("utf8")));
    const send = (m: object) => child.stdin.write(`${JSON.stringify(m)}\n`);
    send({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "raw", version: "0" } } });
    send({ jsonrpc: "2.0", method: "notifications/initialized" });
    send({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "search_steps", arguments: { query: "bank account" } } });
    // Wait for the answer to request 2, then close stdin: the server should exit.
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`no answer; stdout so far: ${out.slice(0, 500)}`)), 20_000);
      child.stdout.on("data", () => {
        if (out.includes('"id":2')) {
          clearTimeout(timer);
          resolve();
        }
      });
    });
    const exited = new Promise((resolve) => child.on("exit", resolve));
    child.stdin.end();
    await exited;
    const lines = out.split("\n").filter((l) => l.trim());
    expect(lines.length).toBeGreaterThanOrEqual(2);
    for (const l of lines) expect(JSON.parse(l).jsonrpc).toBe("2.0");
  }, 30_000);

  it("starts as a child process and answers over stdin/stdout, like Claude Desktop runs it", async () => {
    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [join(root, "node_modules/tsx/dist/cli.mjs"), join(root, "mcp/src/server.ts")],
      cwd: root,
      stderr: "pipe",
    });
    const c = new Client({ name: "stdio-test", version: "0" });
    await c.connect(transport);
    try {
      const { tools } = await c.listTools();
      expect(tools).toHaveLength(4);
      const r = (await c.callTool({ name: "search_steps", arguments: { query: "health fund" } })) as Result;
      expect(r.isError).toBeFalsy();
    } finally {
      await c.close();
    }
  }, 30_000);
});
