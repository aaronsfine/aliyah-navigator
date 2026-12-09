// What the app keeps in localStorage, and how it is read back. Everything stays in the browser.
// Stored data is never trusted: answers, completion dates and review answers that no longer fit
// the current content (or were edited by hand) are dropped, never shown as errors.

import { validateAnswers } from "../content/answers";
import type { Answers, Question, Task } from "../content/types";
import { buildChecklist, InvalidAnswersError } from "../engine";

export const STORAGE_KEY = "aliyah-navigator";
export const STATE_VERSION = 1;

/** Answer to "Did you do this?" for a task whose window has passed. "Yes" is stored as completed. */
export type ReviewAnswer = "no" | "not_sure";

export interface AppState {
  version: typeof STATE_VERSION;
  answers: Answers;
  /** Checklist item id -> date done (YYYY-MM-DD). */
  completed: Record<string, string>;
  /** Checklist item id -> "Did you do this?" answer, for passed windows. */
  review: Record<string, ReviewAnswer>;
  /** The question on screen, while answering. */
  currentQuestion: string | null;
  /** True once the questionnaire has been finished at least once. */
  finished: boolean;
}

export const emptyState = (): AppState => ({
  version: STATE_VERSION,
  answers: {},
  completed: {},
  review: {},
  currentQuestion: null,
  finished: false,
});

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);

/** Reads stored JSON into a valid state for the current content. Bad or foreign data gives an empty state. */
export function parseState(json: string | null, content: { questions: Question[]; tasks: Task[] }, today: string): AppState {
  if (!json) return emptyState();
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return emptyState();
  }
  if (!isObj(data) || data.version !== STATE_VERSION) return emptyState();
  const state = emptyState();
  const qids = new Set(content.questions.map((q) => q.id));

  // Answers: keep only those that are valid for the current questions.
  if (isObj(data.answers)) {
    const answers: Answers = {};
    for (const [id, v] of Object.entries(data.answers)) if (qids.has(id) && v !== undefined) answers[id] = v as Answers[string];
    for (const p of validateAnswers(content.questions, answers, { today })) delete answers[p.questionId];
    state.answers = answers;
  }
  if (isObj(data.completed)) {
    for (const [id, d] of Object.entries(data.completed)) if (typeof d === "string") state.completed[id] = d;
  }
  if (isObj(data.review)) {
    for (const [id, r] of Object.entries(data.review)) if (r === "no" || r === "not_sure") state.review[id] = r;
  }
  if (typeof data.currentQuestion === "string" && qids.has(data.currentQuestion)) state.currentQuestion = data.currentQuestion;
  state.finished = data.finished === true;

  // Completion ids and dates: let the engine decide what is valid, and drop the rest.
  try {
    buildChecklist(content, { answers: state.answers, today, completed: state.completed });
  } catch (e) {
    if (!(e instanceof InvalidAnswersError)) throw e;
    for (const p of e.problems) {
      if (p.questionId.startsWith("completed.")) delete state.completed[p.questionId.slice("completed.".length)];
      else delete state.answers[p.questionId];
    }
  }
  return state;
}

export const serializeState = (s: AppState): string => JSON.stringify(s);

// State changes (pure: each returns a new state).

export function setAnswer(s: AppState, questionId: string, value: Answers[string]): AppState {
  return { ...s, answers: { ...s.answers, [questionId]: value ?? null } };
}

/** Checked off today, or (for "Yes, I did this") on the date given. */
export function markDone(s: AppState, itemId: string, date: string): AppState {
  const { [itemId]: _, ...review } = s.review;
  return { ...s, completed: { ...s.completed, [itemId]: date }, review };
}

/** "Yes" for several passed tasks at once; each is dated as given (its window's last day). */
export function markAllDone(s: AppState, items: { id: string; date: string }[]): AppState {
  return items.reduce((acc, i) => markDone(acc, i.id, i.date), s);
}

/** Unchecking returns a passed task to "Did you do this?". */
export function markNotDone(s: AppState, itemId: string): AppState {
  const { [itemId]: _, ...completed } = s.completed;
  const { [itemId]: __, ...review } = s.review;
  return { ...s, completed, review };
}

export function setReview(s: AppState, itemId: string, answer: ReviewAnswer): AppState {
  const { [itemId]: _, ...completed } = s.completed;
  return { ...s, completed, review: { ...s.review, [itemId]: answer } };
}
