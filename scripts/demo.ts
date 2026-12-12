// CLI: print the checklist for a persona or your own answers.
//
//   npm run demo -- <persona>                  personas/<persona>.json against content/
//   npm run demo -- --answers my-answers.json  your own answers against content/
//   npm run demo -- --fixture <persona>        synthetic test content (rules with real shapes)
//   npm run demo -- --list                     list personas
//   options: --today YYYY-MM-DD   --verbose (also list tasks that don't apply)

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "./lib/load-content";
import { validateContent } from "../src/content/validate";
import { isIsoDate } from "../src/content/answers";
import type { Answers, Question, Task } from "../src/content/types";
import { buildChecklist, InvalidAnswersError, type Checklist, type ChecklistItem } from "../src/engine";
import { describeAnswer, explainExcluded, explainItem } from "../src/engine/explain";
import { content as fixtureContent } from "../tests/engine/fixture-content";
import { FIXTURE_TODAY, fixturePersonas } from "../tests/personas/fixture-personas";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const personasDir = join(root, "personas");

// Phases go by when a step is due (its window's last day); see PHASES in src/engine/schedule.ts.
const PHASE_TITLES: Record<string, string> = {
  before_arrival: "BEFORE YOU ARRIVE",
  first_week: "FIRST WEEK (due by day 7)",
  first_month: "FIRST MONTH (due by day 30, or essential and due by day 90)",
  first_months: "MONTHS 2–6 (due by day 182)",
  later: "LATER (due after day 182)",
  long_running: "OPEN FOR A YEAR OR MORE",
  whenever: "WHENEVER IT APPLIES",
  unplaced: "NOT YET SCHEDULED",
};

const UNPLACED_TEXT: Record<string, string> = {
  timing_todo: "timing is still a TODO",
  anchor_not_on_list: "timed from a task that doesn't apply to you",
  anchor_unplaced: "timed from a task that can't be scheduled yet",
  no_arrival_date: "set an arrival date to place it",
  no_birth_year: "give the birth year to place it",
};

interface Input {
  answers: Answers;
  today: string;
  completed?: Record<string, string>;
}

/** Accepts {answers, today?, completed?} or a bare answers object. */
export function parseInputFile(text: string, defaultToday: string): Input {
  const data = JSON.parse(text) as Record<string, unknown>;
  if (typeof data !== "object" || data === null || Array.isArray(data)) throw new Error("expected a JSON object");
  if ("answers" in data) {
    return {
      answers: data.answers as Answers,
      today: typeof data.today === "string" ? data.today : defaultToday,
      ...(data.completed ? { completed: data.completed as Record<string, string> } : {}),
    };
  }
  return { answers: data as Answers, today: defaultToday };
}

function windowText(i: ChecklistItem): string {
  if (i.phase === "whenever") return `${i.trigger?.en ?? "whenever it applies"} · no date`;
  const w = i.window;
  const parts: string[] = [];
  if (w?.fromDay != null && w.toDay != null) parts.push(`day ${w.fromDay} to ${w.toDay}`);
  if (w?.fromDate && w.toDate) parts.push(`${i.dateEstimate ? "ESTIMATED " : ""}${w.fromDate} → ${w.toDate}`);
  if (i.unplaced) parts.push(UNPLACED_TEXT[i.unplaced]);
  const flags = [
    i.hardDeadline === true ? "HARD DEADLINE" : i.hardDeadline === null ? "deadline type TODO" : "recommended timing",
    ...(i.overdue ? ["OVERDUE"] : []),
    ...(i.completedOn ? [`done ${i.completedOn}`] : []),
  ];
  return `${parts.join(", ") || "no window"} · ${flags.join(", ")}`;
}

export function renderChecklist(
  c: Checklist,
  meta: { title: string; questions: Question[]; answers: Answers; today: string; verbose: boolean },
): string {
  const out: string[] = [];
  const ex = { questions: meta.questions, answers: meta.answers, checklist: c };
  const hidden = new Set(c.hiddenQuestions);
  out.push(meta.title);
  out.push(`today ${meta.today} | arrival ${c.arrivalDate ?? "not decided"}`);
  out.push("");
  out.push("YOUR ANSWERS");
  for (const q of [...meta.questions].sort((a, b) => a.order - b.order)) {
    out.push(`  ${q.id}: ${describeAnswer(q, meta.answers[q.id], c.ageReferenceDate, hidden.has(q.id))}`);
  }

  const total = c.items.length;
  const maybe = c.items.filter((i) => i.status === "maybe").length;
  out.push("");
  out.push(`${total} tasks (${total - maybe} apply, ${maybe} might apply), ${c.notApplicable.length} don't apply.`);
  const levels = ["human_verified", "source_checked", "unverified"].map((l) => `${c.items.filter((i) => i.verification === l).length} ${l}`);
  out.push(`Verification: ${levels.join(", ")}. Only human_verified has been confirmed by a person; check unverified tasks yourself.`);

  let n = 0;
  for (const g of c.groups) {
    out.push("");
    out.push(PHASE_TITLES[g.phase] ?? g.phase);
    for (const i of g.items) {
      n++;
      const tag = `${i.status === "applies" ? "APPLIES" : "MIGHT APPLY"} · ${i.verification}`;
      out.push(`  ${n}. [${tag}] ${i.task.id}${i.task.title.en === i.task.id ? "" : ` — ${i.task.title.en}`}`);
      out.push(`     priority: ${i.task.priority} · ${windowText(i)}`);
      if (i.dateEstimate && i.window?.fromDate) out.push(`     dates: ${i.dateEstimate.en}`);
      if (i.after.length) out.push(`     after: ${i.after.join(", ")}`);
      for (const line of explainItem(i, ex)) out.push(`     why: ${line}`);
      for (const note of i.notes) out.push(`     note${note.status === "maybe" ? " (might apply)" : ""}: ${note.text.en}`);
    }
  }

  if (c.documents.length) {
    out.push("");
    out.push("DOCUMENTS");
    for (const d of c.documents) out.push(`  ${d.id} (for ${d.taskIds.join(", ")})`);
  }

  if (c.excluded.length) {
    out.push("");
    out.push(`DOESN'T APPLY (${c.excluded.length})`);
    for (const e of c.excluded) {
      out.push(`  - ${e.task.id}`);
      if (meta.verbose) for (const line of explainExcluded(e, ex)) out.push(`     why not: ${line}`);
    }
    if (!meta.verbose) out.push("  (add --verbose to see why)");
  }

  if (c.warnings.length) {
    out.push("");
    out.push("CONTENT WARNINGS");
    for (const w of c.warnings) out.push(`  ${w}`);
  }
  return out.join("\n");
}

function listPersonas(): string[] {
  return existsSync(personasDir)
    ? readdirSync(personasDir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort()
    : [];
}

const USAGE = `usage:
  npm run demo -- <persona>                  personas/<persona>.json against content/
  npm run demo -- --answers <file.json>      your own answers against content/
  npm run demo -- --fixture <persona>        synthetic test content
  npm run demo -- --list
options: --today YYYY-MM-DD, --verbose`;

/** Loads and validates content/ once per process (the CLI runs once; tests call runDemo many times). */
let repositoryContent: { questions: Question[]; tasks: Task[] } | { errors: string } | undefined;
function loadRepositoryContent() {
  if (!repositoryContent) {
    const { bundle, problems } = loadContent(join(root, "content"));
    const v = validateContent(bundle);
    repositoryContent =
      problems.length || v.errors.length
        ? { errors: [...problems, ...v.errors].map((e) => `  ${e.file}: ${e.message}`).join("\n") }
        : { questions: bundle.questions.map((f) => f.data as Question), tasks: bundle.tasks.map((f) => f.data as Task) };
  }
  return repositoryContent;
}

export function runDemo(argv: string[], realToday: string): { code: number; out: string } {
  const args = [...argv];
  const take = (flag: string): string | undefined => {
    const i = args.indexOf(flag);
    if (i < 0) return undefined;
    const v = args[i + 1];
    args.splice(i, 2);
    return v;
  };
  const has = (flag: string) => {
    const i = args.indexOf(flag);
    if (i >= 0) args.splice(i, 1);
    return i >= 0;
  };
  const fail = (msg: string) => ({ code: 1, out: msg });

  const verbose = has("--verbose");
  const fixture = has("--fixture");
  if (has("--list")) {
    return {
      code: 0,
      out: `personas (content/): ${listPersonas().join(", ")}\npersonas (--fixture): ${Object.keys(fixturePersonas).join(", ")}`,
    };
  }
  if (args.includes("--answers") && (args.indexOf("--answers") === args.length - 1)) return fail(`--answers needs a file\n${USAGE}`);
  const answersFile = take("--answers");
  const todayArg = take("--today");
  if (todayArg !== undefined && !isIsoDate(todayArg)) return fail(`--today must be YYYY-MM-DD, got "${todayArg}"`);
  const unknownFlag = args.find((a) => a.startsWith("--"));
  if (unknownFlag) return fail(`unknown option ${unknownFlag}\n${USAGE}`);
  const persona = args[0];
  if (!persona === !answersFile) return fail(USAGE);
  if (fixture && answersFile) return fail("--fixture works with fixture personas only, not --answers");

  // Content.
  let questions: Question[];
  let tasks: Task[];
  let contentLabel: string;
  if (fixture) {
    ({ questions, tasks } = fixtureContent);
    contentLabel = "synthetic test content";
  } else {
    const loaded = loadRepositoryContent();
    if ("errors" in loaded) return fail(`content has errors; run npm run validate\n${loaded.errors}`);
    ({ questions, tasks } = loaded);
    contentLabel = "content/";
  }

  // Answers.
  let input: Input;
  let title: string;
  try {
    if (fixture) {
      const answers = fixturePersonas[persona!];
      if (!answers) return fail(`unknown fixture persona "${persona}". Available: ${Object.keys(fixturePersonas).join(", ")}`);
      input = { answers, today: FIXTURE_TODAY };
      title = `Checklist for fixture persona "${persona}" (${contentLabel})`;
    } else if (answersFile) {
      const path = resolve(answersFile);
      if (!existsSync(path)) return fail(`file not found: ${path}`);
      input = parseInputFile(readFileSync(path, "utf8"), realToday);
      title = `Checklist for ${answersFile} (${contentLabel})`;
    } else {
      const path = join(personasDir, `${persona}.json`);
      if (!existsSync(path)) return fail(`unknown persona "${persona}". Available: ${listPersonas().join(", ")}`);
      input = parseInputFile(readFileSync(path, "utf8"), realToday);
      title = `Checklist for persona "${persona}" (${contentLabel})`;
    }
  } catch (e) {
    return fail(`could not read answers: ${(e as Error).message}`);
  }
  if (todayArg) input.today = todayArg;

  try {
    const c = buildChecklist({ questions, tasks }, input);
    return { code: 0, out: renderChecklist(c, { title, questions, answers: input.answers, today: input.today, verbose }) };
  } catch (e) {
    if (e instanceof InvalidAnswersError) {
      return fail(`invalid answers:\n${e.problems.map((p) => `  ${p.questionId}: ${p.message}`).join("\n")}`);
    }
    throw e;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const today = new Date().toISOString().slice(0, 10);
  const { code, out } = runDemo(process.argv.slice(2), today);
  (code ? console.error : console.log)(out);
  process.exit(code);
}
