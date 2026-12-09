// buildChecklist: answers in, ordered and grouped checklist out. Pure and deterministic:
// "today" is an input, nothing reads the clock, nothing leaves the browser.

import { isIsoDate, validateAnswers, type AnswerProblem } from "../content/answers";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import type { Answers, Localized, Question, Task } from "../content/types";
import { evaluateRule, hiddenQuestions, makeContext, type MaybeReason, type RuleResult } from "./rules";
import {
  orderTasks,
  phaseOf,
  PHASES,
  placeTasks,
  prerequisites,
  type Phase,
  type UnplacedReason,
  type Window,
} from "./schedule";

export interface EngineContent {
  questions: Question[];
  tasks: Task[];
}

export interface ChecklistInput {
  answers: Answers;
  /** Today's date, YYYY-MM-DD. Used for overdue flags, birth-year checks, and ages when arrival is unknown. */
  today: string;
  /** Tasks the user has checked off, with the date done. Tasks timed from them use that date. */
  completed?: Record<string, string>;
}

export interface ChecklistNote {
  text: Localized;
  status: "applies" | "maybe";
}

export interface ChecklistItem {
  task: Task;
  /** "maybe" = might apply: it depends on answers that were skipped or uncertain, or on unfinished content. */
  status: "applies" | "maybe";
  maybeReason?: MaybeReason;
  /** Questions whose answers would settle a "maybe". */
  uncertainQuestions: string[];
  phase: Phase;
  window: Window | null;
  unplaced?: UnplacedReason;
  /** null while the content still has a TODO here. */
  hardDeadline: boolean | null;
  completedOn: string | null;
  /** The window has closed and the task is not checked off. */
  overdue: boolean;
  notes: ChecklistNote[];
  /** Prerequisites on this checklist (requires + timing anchor). */
  after: string[];
}

export interface Checklist {
  arrivalDate: string | null;
  /** Ages are computed on this date: the arrival date if known, otherwise today. */
  ageReferenceDate: string;
  /** All items, prerequisites first. */
  items: ChecklistItem[];
  /** Non-empty phases in PHASES order, items in checklist order. */
  groups: { phase: Phase; items: ChecklistItem[] }[];
  /** Tasks that do not apply. */
  notApplicable: string[];
  /** Documents needed by the tasks on the checklist, with the tasks that need them. */
  documents: { id: string; taskIds: string[] }[];
  /** Content problems noticed while building, e.g. a prerequisite scheduled after its dependent. */
  warnings: string[];
}

export class InvalidAnswersError extends Error {
  constructor(public readonly problems: AnswerProblem[]) {
    super(`invalid answers: ${problems.map((p) => `${p.questionId}: ${p.message}`).join("; ")}`);
  }
}

const toStatus = (r: RuleResult) => (r.result === "yes" ? "applies" : "maybe");

export function buildChecklist(content: EngineContent, input: ChecklistInput): Checklist {
  const { answers, today } = input;
  const completed = input.completed ?? {};
  if (!isIsoDate(today)) throw new Error(`today must be a date (YYYY-MM-DD), got ${JSON.stringify(today)}`);

  const problems = validateAnswers(content.questions, answers, { today });
  const taskIds = new Set(content.tasks.map((t) => t.id));
  for (const [id, date] of Object.entries(completed)) {
    if (!taskIds.has(id)) problems.push({ questionId: `completed.${id}`, message: "unknown task id" });
    else if (!isIsoDate(date)) problems.push({ questionId: `completed.${id}`, message: `not a date: ${JSON.stringify(date)}` });
  }
  if (problems.length) throw new InvalidAnswersError(problems);

  const arrivalRaw = answers[ARRIVAL_QUESTION_ID];
  const arrivalDate = typeof arrivalRaw === "string" ? arrivalRaw : null;
  const ageReferenceDate = arrivalDate ?? today;

  // 1. Selection.
  const hidden = hiddenQuestions(content.questions, answers, ageReferenceDate);
  const ctx = makeContext(content.questions, answers, ageReferenceDate, hidden);
  const selected = new Map<string, Task>();
  const results = new Map<string, RuleResult>();
  const notApplicable: string[] = [];
  for (const task of content.tasks) {
    const r = evaluateRule(task.applies_if, ctx);
    if (r.result === "no") notApplicable.push(task.id);
    else {
      selected.set(task.id, task);
      results.set(task.id, r);
    }
  }

  // 2. Timing and order.
  const placements = placeTasks({ selected, arrivalDate, completed });
  const order = orderTasks(selected, placements);

  // 3. Items.
  const items: ChecklistItem[] = order.map((id) => {
    const task = selected.get(id)!;
    const r = results.get(id)!;
    const p = placements.get(id)!;
    const completedOn = completed[id] ?? null;
    const notes: ChecklistNote[] = [];
    for (const n of task.notes_if ?? []) {
      const nr = evaluateRule(n.when, ctx);
      if (nr.result !== "no") notes.push({ text: n.text, status: toStatus(nr) });
    }
    return {
      task,
      status: toStatus(r),
      ...(r.reason ? { maybeReason: r.reason } : {}),
      uncertainQuestions: r.uncertain,
      phase: phaseOf(p),
      window: p.window,
      ...(p.unplaced ? { unplaced: p.unplaced } : {}),
      hardDeadline: typeof task.timing.hard_deadline === "boolean" ? task.timing.hard_deadline : null,
      completedOn,
      overdue: !completedOn && p.window?.toDate != null && p.window.toDate < today,
      notes,
      after: prerequisites(task, selected),
    };
  });

  // 4. Groups, documents, warnings.
  const phaseIndex = (ph: Phase) => PHASES.findIndex((x) => x.id === ph);
  const groups = PHASES.map((ph) => ({ phase: ph.id as Phase, items: items.filter((i) => i.phase === ph.id) })).filter(
    (g) => g.items.length,
  );

  const docs = new Map<string, string[]>();
  for (const i of items) for (const d of i.task.documents) docs.set(d, [...(docs.get(d) ?? []), i.task.id]);

  const warnings: string[] = [];
  const byId = new Map(items.map((i) => [i.task.id, i]));
  for (const i of items) {
    for (const pre of i.after) {
      const p = byId.get(pre)!;
      if (i.phase !== "unplaced" && p.phase !== "unplaced" && phaseIndex(p.phase) > phaseIndex(i.phase)) {
        warnings.push(`"${i.task.id}" (${i.phase}) needs "${pre}" first, but "${pre}" is scheduled later (${p.phase})`);
      }
    }
  }

  return {
    arrivalDate,
    ageReferenceDate,
    items,
    groups,
    notApplicable,
    documents: [...docs].map(([id, ids]) => ({ id, taskIds: ids })).sort((a, b) => a.id.localeCompare(b.id)),
    warnings,
  };
}
