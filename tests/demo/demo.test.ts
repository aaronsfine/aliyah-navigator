import { describe, expect, it } from "vitest";
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseInputFile, runDemo } from "../../scripts/demo";
import { loadContent } from "../../scripts/lib/load-content";
import { validateAnswers } from "../../src/content/answers";
import type { Question } from "../../src/content/types";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const TODAY = "2026-12-09";

// Tests that load the repository content (runDemo on a persona, loadContent) get an explicit
// timeout: they can exceed vitest's 5 s default in the full suite.
describe("npm run demo", () => {
  it("fixture persona: phases, order, windows and reasons", () => {
    const { code, out } = runDemo(["--fixture", "family"], TODAY);
    expect(code).toBe(0);
    expect(out).toContain("11 tasks (11 apply, 0 might apply), 6 don't apply.");
    const order = [...out.matchAll(/^\s+\d+\. \[[A-Z ]+ · \w+\] (\w+)/gm)].map((m) => m[1]);
    expect(order).toEqual([
      "prep_docs", "partner_docs", "register", "bank", "employee", "health_fund", "status_a_only",
      "shipping_goods", "young_children", "any_children", "later_review",
    ]);
    expect(out).toMatch(/BEFORE YOU ARRIVE\n\s+1\. \[APPLIES · unverified\] prep_docs\n\s+priority: critical · day -60 to -14, 2026-12-31 → 2027-02-15/);
    expect(out).toMatch(/MONTHS 2–6 \(due by day 182\)\n\s+\d+\. \[APPLIES · unverified\] shipping_goods/);
    expect(out).toContain("why: rule: has_partner is yes");
    expect(out).toContain("why: rule: any of children_ages has it < 6");
    expect(out).toContain("why: ages on the arrival date, 2027-03-01");
    expect(out).toContain("note: vehicle note");
    expect(out).toContain("Verification: 0 human_verified, 0 source_checked, 11 unverified.");
  });

  it("explains might-apply and, with --verbose, doesn't-apply", () => {
    const minimal = runDemo(["--fixture", "minimal"], TODAY).out;
    expect(minimal).toMatch(/\[MIGHT APPLY · unverified\] partner_docs[\s\S]*?depends on: has_partner: skipped/);
    expect(minimal).toMatch(/\[MIGHT APPLY · unverified\] status_a_only[\s\S]*?depends on: status: Not sure/);
    const retiree = runDemo(["--fixture", "retiree", "--verbose"], TODAY).out;
    expect(retiree).toMatch(/- status_a_only\n\s+why not: rule: status is "status_a"\n\s+why not: your answers: status: B/);
  });

  it("marks estimated dates (last year's school registration season) as estimated", () => {
    const { out } = runDemo(["family"], TODAY);
    expect(out).toMatch(/edu_register_next_year@\d{4} — .*\n\s+priority: important · day -?\d+ to -?\d+, ESTIMATED \d{4}-01-19 → \d{4}-02-08/);
    expect(out).toMatch(/\n\s+dates: Last year's dates, verify for this year\./);
  }, 20_000);

  it("every repository persona runs", () => {
    for (const f of readdirSync(join(root, "personas")).filter((x) => x.endsWith(".json"))) {
      const r = runDemo([f.slice(0, -5)], TODAY);
      expect(r.code, `${f}: ${r.out}`).toBe(0);
    }
  }, 60_000);

  it("--answers: your own file, bare or wrapped, and invalid answers are reported", () => {
    const dir = mkdtempSync(join(tmpdir(), "demo-"));
    const bare = join(dir, "bare.json");
    writeFileSync(bare, JSON.stringify({ arrival_date: "2027-05-01", aliyah_basis: "unsure", shipping: "household_goods" }));
    const r = runDemo(["--answers", bare, "--today", "2027-01-15"], "2030-01-01");
    expect(r.code).toBe(0);
    expect(r.out).toContain("today 2027-01-15 | arrival 2027-05-01");
    expect(r.out).toMatch(/customs_plan_household_shipment/);

    const bad = join(dir, "bad.json");
    writeFileSync(bad, JSON.stringify({ answers: { aliyah_basis: "unsure", regulated_profession: ["none", "nurse"] } }));
    expect(runDemo(["--answers", bad], TODAY)).toEqual({
      code: 1,
      out: 'invalid answers:\n  regulated_profession: "none" is exclusive and cannot be combined with "nurse"',
    });
  }, 20_000);

  it("usage errors", () => {
    expect(runDemo([], TODAY)).toMatchObject({ code: 1, out: expect.stringContaining("usage:") });
    expect(runDemo(["nobody"], TODAY).out).toMatch(/unknown persona "nobody". Available: couple_2023, family, licensed_professions_2026, minimal/);
    expect(runDemo(["family", "--today", "soon"], TODAY).out).toMatch(/--today must be YYYY-MM-DD/);
    expect(runDemo(["family", "--colour"], TODAY).out).toMatch(/unknown option --colour/);
    expect(runDemo(["--answers"], TODAY).out).toMatch(/--answers needs a file/);
    expect(runDemo(["--answers", join(root, "missing.json")], TODAY).out).toMatch(/file not found/);
  }, 20_000);

  it("parseInputFile", () => {
    expect(parseInputFile('{"a": 1}', TODAY)).toEqual({ answers: { a: 1 }, today: TODAY });
    expect(parseInputFile('{"answers": {"a": 1}, "today": "2027-01-01", "completed": {"t": "2027-01-02"}}', TODAY)).toEqual({
      answers: { a: 1 }, today: "2027-01-01", completed: { t: "2027-01-02" },
    });
    expect(() => parseInputFile("[1]", TODAY)).toThrow(/expected a JSON object/);
  });
});

describe("personas/*.json", () => {
  it("are valid answers for the repository questions", () => {
    const questions = loadContent(join(root, "content")).bundle.questions.map((f) => f.data as Question);
    for (const f of readdirSync(join(root, "personas")).filter((x) => x.endsWith(".json"))) {
      const { answers, today } = JSON.parse(readFileSync(join(root, "personas", f), "utf8"));
      expect(validateAnswers(questions, answers, { today }), f).toEqual([]);
    }
  }, 20_000);
});
