// The Aliyah Navigator MCP server: four read-only tools over the sourced content in content/.
//
//   npm run mcp          start it on stdio (an MCP host such as Claude Desktop does this for you)
//
// stdio rule: stdout carries only protocol messages, so every log line goes to stderr
// (console.error). Nothing here makes a network request; content/ is read once at start.

import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import type { Answers } from "../../src/content/types";
import { localToday } from "../../src/app/format";
import { buildChecklistTool, getStep, listQuestions, loadNavigator, searchSteps, ToolProblem, type NavigatorContent } from "./navigator";
import { answersSchema, checklistOutput, isoDate, listQuestionsOutput, searchOutput, stepOutput } from "./schemas";

export const SERVER_NAME = "aliyah-navigator";
export const SERVER_VERSION = "0.1.0";

/** Read-only, no side effects, same answer for the same input, nothing outside this machine. */
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

/** A tool's answer: text for the model, the same as JSON for programs, or a problem to fix. */
function run(f: () => { text: string; data: object }) {
  try {
    const { text, data } = f();
    return { content: [{ type: "text" as const, text }], structuredContent: data as Record<string, unknown> };
  } catch (e) {
    if (e instanceof ToolProblem) return { content: [{ type: "text" as const, text: e.message }], isError: true };
    throw e; // A bug, not a bad call: the SDK reports it as an error result too.
  }
}

/** `today` lets tests (and "what if" questions) fix the date; normally it is the computer's date. */
export function createServer(content: NavigatorContent, today: () => string = () => localToday()): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });

  server.registerTool(
    "list_questions",
    {
      title: "Aliyah Navigator: questions",
      description:
        "Lists the questions Aliyah Navigator uses to build a personal checklist for someone making aliyah (moving to Israel) or returning: their ids, answer formats and allowed values. Use it to know what to ask the person before calling build_checklist.",
      inputSchema: {},
      outputSchema: listQuestionsOutput,
      annotations: READ_ONLY,
    },
    async () => run(() => listQuestions(content)),
  );

  server.registerTool(
    "build_checklist",
    {
      title: "Aliyah Navigator: build a checklist",
      description:
        "Builds a dated checklist of what a person making aliyah (moving to Israel) needs to do, from their answers: steps grouped by section (before you arrive, first week, first month, ...) with dates, how well each is checked, and its main source. Answer only what the person told you; unknown answers make steps 'might apply'. The arrival date matters most. Then use get_step for the details of a step.",
      inputSchema: {
        answers: answersSchema(content.questions).optional(),
        today: isoDate.optional().describe("Leave out to use today's date. Set it only to ask 'what if it were this date'."),
      },
      outputSchema: checklistOutput,
      annotations: READ_ONLY,
    },
    async ({ answers, today: t }) => run(() => buildChecklistTool(content, (answers ?? {}) as Answers, t ?? today())),
  );

  server.registerTool(
    "get_step",
    {
      title: "Aliyah Navigator: step details",
      description:
        "Full details of one Aliyah Navigator step: what to do, where, cost, documents to bring (with apostille and translation needs), notes, how well it has been checked and when, and every source with its link and dates. Use an id from build_checklist or search_steps.",
      inputSchema: { id: z.string().min(1).describe("A step id from build_checklist or search_steps, e.g. 'open_bank_account'") },
      outputSchema: stepOutput,
      annotations: READ_ONLY,
    },
    async ({ id }) => run(() => getStep(content, id)),
  );

  server.registerTool(
    "search_steps",
    {
      title: "Aliyah Navigator: search steps",
      description:
        "Finds Aliyah Navigator steps about a topic (for example 'driver's license', 'health fund', 'army', 'customs') by keywords, best first, up to 10. It doesn't say whether a step applies to a person: use build_checklist for that, and get_step for details.",
      inputSchema: { query: z.string().min(1).max(200).describe("A few English words about the topic") },
      outputSchema: searchOutput,
      annotations: READ_ONLY,
    },
    async ({ query }) => run(() => searchSteps(content, query)),
  );

  return server;
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

async function main(): Promise<void> {
  const content = loadNavigator(join(root, "content"));
  const server = createServer(content);
  await server.connect(new StdioServerTransport());
  console.error(`${SERVER_NAME} ${SERVER_VERSION}: ${content.tasks.length} steps, ${content.questions.length} questions; listening on stdio`);
}

// Run only when started directly (tests import createServer).
const same = (a: string, b: string) => resolve(a).toLowerCase() === resolve(b).toLowerCase();
if (process.argv[1] && same(fileURLToPath(import.meta.url), process.argv[1])) {
  main().catch((e) => {
    console.error(`${SERVER_NAME} could not start: ${e instanceof Error ? e.message : String(e)}`);
    process.exit(1);
  });
}
