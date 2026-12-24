// Content validator: schema + referential + rule + verification checks.
// Pure function over an in-memory bundle so it can be unit-tested; the CLI in
// scripts/validate-content.ts loads files from disk and prints the result.

import { pastDateProblems } from "./past-dates";
import { briefProblems } from "./brief";
import { firstActionProblems } from "./first-action";
import { readerTodos } from "./reader-text";
import { dateInPeriod } from "../engine/dates";
import Ajv, { type ValidateFunction } from "ajv";
import addFormats from "ajv-formats";
import commonSchema from "../../schema/common.schema.json";
import questionSchema from "../../schema/question.schema.json";
import taskSchema from "../../schema/task.schema.json";
import documentSchema from "../../schema/document.schema.json";
import { ARRIVAL_QUESTION_ID } from "./constants";
import { checkRule, referencedQuestionIds, ruleVars, usesAge } from "./jsonlogic-check";
import type { ContentBundle, ContentDocument, ContentFile, Question, Task, VerificationLevel } from "./types";
import { checkItemVerification, type VerificationOptions } from "./verification";

export { ARRIVAL_QUESTION_ID };

export type IssueLevel = "error" | "warning";

export interface Issue {
  level: IssueLevel;
  kind: "question" | "task" | "document" | "content";
  file?: string;
  id?: string;
  message: string;
}

export interface ValidationResult {
  errors: Issue[];
  warnings: Issue[];
  stats: {
    questions: number;
    tasks: number;
    documents: number;
    unverifiedTasks: number;
    unverifiedDocuments: number;
    /** Count per verification level. */
    taskLevels: Record<VerificationLevel, number>;
    documentLevels: Record<VerificationLevel, number>;
    /** Dates in the text before opts.today that are not listed as historical (0 without today). */
    pastDates: number;
  };
}

type Kind = "question" | "task" | "document";

let compiled: Record<Kind, ValidateFunction> | undefined;

function validators(): Record<Kind, ValidateFunction> {
  if (compiled) return compiled;
  const ajv = new Ajv({ allErrors: true, strict: true, strictRequired: false, allowUnionTypes: true });
  addFormats(ajv);
  ajv.addSchema(commonSchema);
  compiled = {
    question: ajv.compile(questionSchema),
    task: ajv.compile(taskSchema),
    document: ajv.compile(documentSchema),
  };
  return compiled;
}

/** Counts string values starting with "TODO" anywhere in a value. */
export function countTodos(value: unknown): number {
  if (typeof value === "string") return value.startsWith("TODO") ? 1 : 0;
  if (Array.isArray(value)) return value.reduce((n: number, v) => n + countTodos(v), 0);
  if (value && typeof value === "object") {
    return Object.values(value).reduce((n: number, v) => n + countTodos(v), 0);
  }
  return 0;
}

/** Text saying a step comes back each year. */
const COMES_BACK = /\b(?:each|every) (?:tax |calendar |school )?year\b|\byearly\b|\bannually\b/i;

function basenameNoExt(file: string): string {
  const base = file.split(/[\\/]/).pop() ?? file;
  return base.replace(/\.(ya?ml|json)$/i, "");
}

function idOf(data: unknown): string | undefined {
  return data && typeof data === "object" && typeof (data as { id?: unknown }).id === "string"
    ? (data as { id: string }).id
    : undefined;
}

/** Finds cycles in a directed graph. Returns each cycle once, as a node path ending where it started. */
export function findCycles(edges: Map<string, string[]>): string[][] {
  const WHITE = 0, GREY = 1, BLACK = 2;
  const color = new Map<string, number>();
  const stack: string[] = [];
  const cycles: string[][] = [];
  const seen = new Set<string>();

  const visit = (node: string) => {
    color.set(node, GREY);
    stack.push(node);
    for (const next of edges.get(node) ?? []) {
      if (!edges.has(next)) continue; // dangling refs are reported elsewhere
      const c = color.get(next) ?? WHITE;
      if (c === GREY) {
        const cycle = [...stack.slice(stack.indexOf(next)), next];
        const key = [...new Set(cycle)].sort().join(",");
        if (!seen.has(key)) {
          seen.add(key);
          cycles.push(cycle);
        }
      } else if (c === WHITE) {
        visit(next);
      }
    }
    stack.pop();
    color.set(node, BLACK);
  };

  for (const node of [...edges.keys()].sort()) {
    if ((color.get(node) ?? WHITE) === WHITE) visit(node);
  }
  return cycles;
}

export function validateContent(bundle: ContentBundle, opts: VerificationOptions = {}): ValidationResult {
  const issues: Issue[] = [];
  const v = validators();

  const err = (kind: Issue["kind"], file: string | undefined, id: string | undefined, message: string) =>
    issues.push({ level: "error", kind, file, id, message });
  const warn = (kind: Issue["kind"], file: string | undefined, id: string | undefined, message: string) =>
    issues.push({ level: "warning", kind, file, id, message });

  // 1. Schema, id/file-name match, duplicate ids. Items failing the schema are
  //    excluded from later checks so one bad file does not cascade into noise.
  function schemaPass<T>(kind: Kind, files: ContentFile[]): { file: string; data: T }[] {
    const valid: { file: string; data: T }[] = [];
    const byId = new Map<string, string>();
    for (const { file, data } of files) {
      const id = idOf(data);
      if (id) {
        const prev = byId.get(id);
        if (prev) err(kind, file, id, `duplicate ${kind} id "${id}" (also in ${prev})`);
        else byId.set(id, file);
        if (basenameNoExt(file) !== id) err(kind, file, id, `file name must match id ("${id}.yaml")`);
      }
      if (!v[kind](data)) {
        for (const e of v[kind].errors ?? []) {
          const where = e.instancePath || "(root)";
          const extra = e.keyword === "additionalProperties" ? ` "${(e.params as { additionalProperty: string }).additionalProperty}"` : "";
          err(kind, file, id, `schema: ${where} ${e.message}${extra}`);
        }
        continue;
      }
      valid.push({ file, data: data as T });
    }
    return valid;
  }

  const questions = schemaPass<Question>("question", bundle.questions);
  const tasks = schemaPass<Task>("task", bundle.tasks);
  const documents = schemaPass<ContentDocument>("document", bundle.documents);

  const qById = new Map(questions.map((q) => [q.data.id, q.data]));
  const taskIds = new Set(bundle.tasks.map((t) => idOf(t.data)).filter(Boolean) as string[]);
  const docIds = new Set(bundle.documents.map((d) => idOf(d.data)).filter(Boolean) as string[]);

  // 2. Questions: unique order, unique rule variable names, show_if may only reference
  //    earlier questions, TODO placeholders (e.g. status categories) are warned about.
  const vars = ruleVars(qById.values());
  const varOwner = new Map<string, string>();
  for (const { data: q } of questions) varOwner.set(q.id, q.id);
  for (const { file, data: q } of questions) {
    if (!q.age_var) continue;
    const prev = varOwner.get(q.age_var);
    if (prev) err("question", file, q.id, `age_var "${q.age_var}" is already used by ${prev === q.age_var ? "a question id" : `question "${prev}"`}`);
    else varOwner.set(q.age_var, q.id);
  }
  const byOrder = new Map<number, string>();
  for (const { file, data: q } of questions) {
    const todos = countTodos(q);
    if (todos) warn("question", file, q.id, `${todos} TODO placeholder${todos === 1 ? "" : "s"}`);
    const prev = byOrder.get(q.order);
    if (prev) err("question", file, q.id, `order ${q.order} is also used by "${prev}"`);
    else byOrder.set(q.order, q.id);

    if (q.show_if !== undefined) {
      for (const p of checkRule(q.show_if, qById)) err("question", file, q.id, `show_if ${p.path}: ${p.message}`);
      for (const ref of referencedQuestionIds(q.show_if, vars)) {
        const other = qById.get(ref);
        if (other && other.order >= q.order) {
          err("question", file, q.id, `show_if references "${ref}", which is not asked before this question`);
        }
      }
    }
    const exclusive = q.options?.filter((o) => o.exclusive) ?? [];
    if (exclusive.length && q.type !== "multi") err("question", file, q.id, `"exclusive" is only meaningful on multi questions`);
    const unknownOpts = q.options?.filter((o) => o.unknown) ?? [];
    if (unknownOpts.length && q.type !== "single") err("question", file, q.id, `"unknown" is only meaningful on single questions`);
    if (unknownOpts.length > 1) err("question", file, q.id, `only one option can be "unknown"`);
    if (unknownOpts.length && unknownOpts.length === (q.options?.length ?? 0)) err("question", file, q.id, `every option is "unknown"`);
    const values = q.options?.map((o) => o.value) ?? [];
    const dupes = values.filter((val, i) => values.indexOf(val) !== i);
    if (dupes.length) err("question", file, q.id, `duplicate option values: ${[...new Set(dupes)].join(", ")}`);
  }

  // 3. Tasks: rules, references, timing.
  const edges = new Map<string, string[]>();
  const yearlyTasks = new Set(tasks.filter((x) => x.data.timing?.repeat === "yearly").map((x) => x.data.id));
  const birthdayTasks = new Set(tasks.filter((x) => x.data.timing?.anchor === "birthday").map((x) => x.data.id));
  const wheneverTasks = new Set(tasks.filter((x) => x.data.timing?.anchor === "whenever").map((x) => x.data.id));
  for (const { file, data: t } of tasks) {
    for (const p of checkRule(t.applies_if, qById)) err("task", file, t.id, `applies_if ${p.path}: ${p.message}`);
    (t.notes_if ?? []).forEach((n, i) => {
      for (const p of checkRule(n.when, qById)) err("task", file, t.id, `notes_if[${i}].when ${p.path}: ${p.message}`);
    });
    (t.priority_if ?? []).forEach((n, i) => {
      for (const p of checkRule(n.when, qById)) err("task", file, t.id, `priority_if[${i}].when ${p.path}: ${p.message}`);
      if (n.priority === t.priority) err("task", file, t.id, `priority_if[${i}] sets the priority the task already has (${t.priority})`);
    });

    const rules = [t.applies_if, ...(t.notes_if ?? []).map((n) => n.when), ...(t.priority_if ?? []).map((n) => n.when)];
    if (t.age_on !== undefined && !rules.some((r) => usesAge(r, vars))) {
      err("task", file, t.id, `age_on has no effect: neither applies_if, notes_if nor priority_if uses an age variable`);
    }
    const fd = t.timing?.fixed_date;
    if (fd !== undefined && typeof fd === "object") {
      try {
        dateInPeriod("2027-01-01", fd.month_day, fd.year_starts, fd.years_ahead);
      } catch (e) {
        err("task", file, t.id, `timing.fixed_date: ${(e as Error).message}`);
      }
    }
    if (t.age_on !== undefined && typeof t.age_on === "object") {
      try {
        dateInPeriod("2027-01-01", t.age_on.month_day, t.age_on.year_starts, t.age_on.years_ahead);
      } catch (e) {
        err("task", file, t.id, `age_on: ${(e as Error).message}`);
      }
    }

    const prereqs: string[] = [];
    for (const r of t.requires) {
      if (r === t.id) err("task", file, t.id, `requires itself`);
      else if (!taskIds.has(r)) err("task", file, t.id, `requires unknown task "${r}"`);
      else if (yearlyTasks.has(r)) err("task", file, t.id, `requires "${r}", which repeats every year (one item per year); not supported`);
      else if (birthdayTasks.has(r)) err("task", file, t.id, `requires "${r}", which is timed per birthday (one item per person); not supported`);
      prereqs.push(r);
    }
    if (t.timing.anchor.startsWith("task:")) {
      const anchorId = t.timing.anchor.slice("task:".length);
      if (anchorId === t.id) err("task", file, t.id, `timing.anchor refers to itself`);
      else if (!taskIds.has(anchorId)) err("task", file, t.id, `timing.anchor refers to unknown task "${anchorId}"`);
      else if (birthdayTasks.has(anchorId)) {
        err("task", file, t.id, `timing.anchor refers to "${anchorId}", which is timed per birthday (one item per person); not supported`);
      } else if (yearlyTasks.has(anchorId)) {
        err("task", file, t.id, `timing.anchor refers to "${anchorId}", which repeats every year (one item per year); not supported`);
      } else if (wheneverTasks.has(anchorId)) {
        err("task", file, t.id, `timing.anchor refers to "${anchorId}", which has no date ("whenever"); not supported`);
      }
      prereqs.push(anchorId);
    }
    if (t.current_amounts && !t.sources.some((x) => x.id === t.current_amounts!.source)) {
      err("task", file, t.id, `current_amounts.source "${t.current_amounts.source}" is not one of this task's sources`);
    }
    if (t.timing.anchor === "fixed_date" && !t.timing.repeat) {
      const says = [t.summary.en, ...t.steps.map((s) => s.en)].find((s) => COMES_BACK.test(s));
      if (says) warn("task", file, t.id, `the text says this comes back every year ("${COMES_BACK.exec(says)![0]}"), but timing.repeat isn't set, so only one year is shown`);
    }
    if (t.timing.repeat === "yearly") {
      const fd = t.timing.fixed_date;
      if (t.timing.anchor !== "fixed_date" || typeof fd !== "object" || fd === null || !("month_day" in fd)) {
        err("task", file, t.id, `timing.repeat "yearly" needs anchor fixed_date with a month_day date`);
      } else if (fd.month_day === "02-29") err("task", file, t.id, `timing.repeat "yearly" can't be on 29 February`);
    }
    if (t.timing.first_due) {
      const { task: ref } = t.timing.first_due;
      if (t.timing.repeat !== "yearly") err("task", file, t.id, `timing.first_due needs timing.repeat "yearly"`);
      if (ref === t.id || !taskIds.has(ref)) err("task", file, t.id, `timing.first_due.task must be another task, not "${ref}"`);
      else if (yearlyTasks.has(ref) || birthdayTasks.has(ref) || wheneverTasks.has(ref)) err("task", file, t.id, `timing.first_due.task "${ref}" has no single done date; not supported`);
    }
    if (t.arrives_between && t.arrives_between.from > t.arrives_between.to) err("task", file, t.id, "arrives_between.from is after to");
    if (t.arrives_between && t.timing.repeat) err("task", file, t.id, "arrives_between is not supported on a yearly step");
    const docs = documents.map((d) => d.data).filter((d) => t.documents.includes(d.id));
    for (const m of [...briefProblems(t, docs), ...firstActionProblems(t, docs)]) err("task", file, t.id, m);
    if (t.timing.birthday) {
      const q = qById.get(t.timing.birthday.question);
      if (!q) err("task", file, t.id, `timing.birthday.question refers to unknown question "${t.timing.birthday.question}"`);
      else if (q.type !== "year_list") err("task", file, t.id, `timing.birthday.question "${q.id}" must be a year_list question`);
    }
    edges.set(t.id, prereqs.filter((r) => r !== t.id));

    for (const d of t.documents) {
      if (!docIds.has(d)) err("task", file, t.id, `documents references unknown document "${d}"`);
    }

    const { from, to } = t.timing.offset_days ?? {};
    if (typeof from === "number" && typeof to === "number" && from > to) {
      err("task", file, t.id, `timing.offset_days.from (${from}) is after to (${to})`);
    }
  }

  for (const cycle of findCycles(edges)) {
    const file = tasks.find((t) => t.data.id === cycle[0])?.file;
    err("task", file, cycle[0], `dependency cycle via requires/anchor: ${cycle.join(" -> ")}`);
  }

  // 4. Verification (src/content/verification.ts).
  const levels = () => ({ unverified: 0, source_checked: 0, human_verified: 0 });
  const taskLevels = levels();
  const documentLevels = levels();
  const checkVerification = (kind: "task" | "document", file: string, item: Task | ContentDocument) => {
    (kind === "task" ? taskLevels : documentLevels)[item.verification]++;
    for (const p of checkItemVerification(kind, item, countTodos(item), opts)) {
      (p.level === "error" ? err : warn)(kind, file, item.id, p.message);
    }
  };
  tasks.forEach(({ file, data }) => checkVerification("task", file, data));
  documents.forEach(({ file, data }) => checkVerification("document", file, data));

  // 4b. No placeholders in text the reader sees (B1.1).
  for (const [kind, list] of [["question", questions], ["task", tasks], ["document", documents]] as const) {
    for (const { file, data } of list) for (const m of readerTodos(kind, data)) err(kind, file, data.id, m);
  }

  // 5. Dates in the text that have passed (only when today is given: the result depends on it).
  let pastDates = 0;
  if (opts.today) {
    for (const [kind, list] of [["task", tasks], ["document", documents]] as const) {
      for (const { file, data } of list) {
        for (const p of pastDateProblems(data, opts.today)) {
          pastDates++;
          warn(kind, file, data.id, `past date: ${p.message}`);
        }
      }
    }
  }

  if (bundle.questions.length === 0) err("content", undefined, undefined, "no questions found");
  const arrival = qById.get(ARRIVAL_QUESTION_ID);
  if (questions.length && (!arrival || arrival.type !== "date")) {
    err("content", undefined, undefined, `a date question with id "${ARRIVAL_QUESTION_ID}" is required (timing.anchor "arrival" uses it)`);
  }

  return {
    errors: issues.filter((i) => i.level === "error"),
    warnings: issues.filter((i) => i.level === "warning"),
    stats: {
      questions: bundle.questions.length,
      tasks: bundle.tasks.length,
      documents: bundle.documents.length,
      unverifiedTasks: taskLevels.unverified,
      unverifiedDocuments: documentLevels.unverified,
      taskLevels,
      documentLevels,
      pastDates,
    },
  };
}
