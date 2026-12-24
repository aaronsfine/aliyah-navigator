// What the app keeps in localStorage, and how it is read back. Everything stays in the browser.
// Stored data is never trusted: answers, completion dates and review answers that no longer fit
// the current content (or were edited by hand) are dropped, never shown as errors.

import { validateAnswers } from "../content/answers";
import type { Answers, Question, Task } from "../content/types";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import { buildChecklist, firstYearly, InvalidAnswersError } from "../engine";
import { isIsoDate } from "../letters/deadline";

export const STORAGE_KEY = "aliyah-navigator";
export const STATE_VERSION = 1;

/** Answer to "Did you do this?" for a task whose window has passed. "Yes" is stored as completed. */
/**
 * Answers about a passed window. "no" and "not_sure" for any step; "handled" and "not_needed"
 * for optional and information-only steps ("Handled, or didn't need it?"), which then count as
 * finished without a done date: they say nothing about what the person did.
 */
export type ReviewAnswer = "no" | "not_sure" | "handled" | "not_needed";
const REVIEW_ANSWERS: readonly string[] = ["no", "not_sure", "handled", "not_needed"];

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
  /**
   * Letters added from "Explain a letter" (L-app): only the letter type and dates, never the
   * letter's text or photo. Optional so states saved before L-app still load.
   */
  letters?: SavedLetter[];
  /**
   * Checklist item id -> the day the reader pressed "Not now" (simple view). Never counts as done.
   * Optional so states saved before the simple view still load.
   */
  skipped?: Record<string, string>;
}

/** A letter on the checklist: its catalog type and the dates the reader gave. */
export interface SavedLetter {
  /** Unique within the state. */
  key: string;
  /** The catalog id (content/letters). */
  letter: string;
  /** The date the deadline counts from, as the reader confirmed it (for "days" deadlines). */
  from: string | null;
  /** A deadline the reader typed from the letter (for other deadlines). */
  due: string | null;
  /** The day the reader marked it done. */
  done: string | null;
}

/** At most this many saved letters (older ones are dropped when reading stored data). */
export const MAX_LETTERS = 50;

export const emptyState = (): AppState => ({
  version: STATE_VERSION,
  answers: {},
  completed: {},
  review: {},
  currentQuestion: null,
  finished: false,
  letters: [],
  skipped: {},
});

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);

type StateContent = { questions: Question[]; tasks: Task[]; letters?: { id: string }[] };

/** Reads stored JSON into a valid state for the current content. Bad or foreign data gives an empty state. */
export function parseState(json: string | null, content: StateContent, today: string): AppState {
  return readState(json, content, today).state;
}

/**
 * parseState, and whether the stored data could be read at all. When it couldn't (not JSON, another
 * version, or an unexpected error), the state is empty and the app must not save over the stored data
 * until the reader says so (src/app/store.ts).
 */
export function readState(json: string | null, content: StateContent, today: string): { state: AppState; readable: boolean } {
  if (!json) return { state: emptyState(), readable: true };
  try {
    const data: unknown = JSON.parse(json);
    if (isObj(data) && data.version === STATE_VERSION) return { state: stateFrom(data, content, today), readable: true };
  } catch {
    // fall through: unreadable
  }
  return { state: emptyState(), readable: false };
}

function stateFrom(data: Record<string, unknown>, content: StateContent, today: string): AppState {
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
    for (const [id, r] of Object.entries(data.review)) if (typeof r === "string" && REVIEW_ANSWERS.includes(r)) state.review[id] = r as ReviewAnswer;
  }
  if (isObj(data.skipped)) {
    const tasks = new Set(content.tasks.map((t) => t.id));
    // Item ids are a task id, or a task id and a year ("<task>@2032").
    for (const [id, d] of Object.entries(data.skipped)) if (tasks.has(id.split("@")[0]!) && isIsoDate(d) && d <= today) state.skipped![id] = d;
  }
  if (typeof data.currentQuestion === "string" && qids.has(data.currentQuestion)) state.currentQuestion = data.currentQuestion;
  state.finished = data.finished === true;
  state.letters = parseLetters(data.letters, new Set((content.letters ?? []).map((l) => l.id)));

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
  return settleYearly(state, content.tasks);
}

/**
 * A yearly step is one undated item (its plain id) until the arrival date is known, then one item per
 * year ("<task>@<year>"). What the reader said about the plain item moves to its first year, so that it
 * shows there and can be undone there. Call after an answer changes.
 */
export function settleYearly(s: AppState, tasks: Task[]): AppState {
  const arrival = s.answers[ARRIVAL_QUESTION_ID];
  if (typeof arrival !== "string") return s;
  const move = <T>(from: Record<string, T>): Record<string, T> => {
    const out = { ...from };
    for (const t of tasks) {
      if (!(t.id in out)) continue;
      const first = firstYearly(t, arrival, s.completed);
      if (!first) continue;
      const id = `${t.id}@${first.slice(0, 4)}`;
      if (!(id in out)) out[id] = out[t.id]!;
      delete out[t.id];
    }
    return out;
  };
  return { ...s, completed: move(s.completed), review: move(s.review), skipped: move(s.skipped ?? {}) };
}

/** Saved letters that still fit the catalog: known type, real dates, unique keys. */
function parseLetters(data: unknown, known: Set<string>): SavedLetter[] {
  if (!Array.isArray(data)) return [];
  const out: SavedLetter[] = [];
  const keys = new Set<string>();
  for (const x of data.slice(-MAX_LETTERS)) {
    if (!isObj(x) || typeof x.key !== "string" || !/^[a-z0-9-]{1,40}$/.test(x.key) || keys.has(x.key)) continue;
    if (typeof x.letter !== "string" || !known.has(x.letter)) continue;
    const date = (v: unknown) => (isIsoDate(v) ? v : null);
    keys.add(x.key);
    out.push({ key: x.key, letter: x.letter, from: date(x.from), due: date(x.due), done: date(x.done) });
  }
  return out;
}

export const serializeState = (s: AppState): string => JSON.stringify(s);

/** A new key for a saved letter, not used in the state yet. */
export function newLetterKey(s: AppState, today: string): string {
  const used = new Set((s.letters ?? []).map((l) => l.key));
  for (let n = 1; ; n++) {
    const key = `l${today.replace(/-/g, "")}-${n}`;
    if (!used.has(key)) return key;
  }
}

export function addLetter(s: AppState, saved: SavedLetter): AppState {
  return { ...s, letters: [...(s.letters ?? []), saved].slice(-MAX_LETTERS) };
}

export function removeLetter(s: AppState, key: string): AppState {
  return { ...s, letters: (s.letters ?? []).filter((l) => l.key !== key) };
}

export function setLetterDone(s: AppState, key: string, done: string | null): AppState {
  return { ...s, letters: (s.letters ?? []).map((l) => (l.key === key ? { ...l, done } : l)) };
}

// State changes (pure: each returns a new state).

export function setAnswer(s: AppState, questionId: string, value: Answers[string]): AppState {
  return { ...s, answers: { ...s.answers, [questionId]: value ?? null } };
}

/** Checked off today, or (for "Yes, I did this") on the date given. */
export function markDone(s: AppState, itemId: string, date: string): AppState {
  const { [itemId]: _, ...review } = s.review;
  return { ...unskip(s, itemId), completed: { ...s.completed, [itemId]: date }, review };
}

/**
 * "I've dealt with all of these": each passed step gets the answer its own first button gives,
 * "Yes" (done, dated as given: its window's last day) or, for optional and information-only
 * steps, "Handled" (no date, nothing implied about what was done).
 */
export function markAllDone(s: AppState, items: { id: string; date: string; handled?: boolean }[]): AppState {
  return items.reduce((acc, i) => (i.handled ? setReview(acc, i.id, "handled") : markDone(acc, i.id, i.date)), s);
}

/** Unchecking returns a passed task to "Did you do this?". */
export function markNotDone(s: AppState, itemId: string): AppState {
  const { [itemId]: _, ...completed } = s.completed;
  const { [itemId]: __, ...review } = s.review;
  return { ...s, completed, review };
}

/** "Not now": sets the step aside. It stays open, and is never counted as done. */
export function skip(s: AppState, itemId: string, today: string): AppState {
  return { ...s, skipped: { ...s.skipped, [itemId]: today } };
}

/** Brings a step set aside back into the order. */
export function unskip(s: AppState, itemId: string): AppState {
  const { [itemId]: _, ...skipped } = s.skipped ?? {};
  return { ...s, skipped };
}

export function setReview(s: AppState, itemId: string, answer: ReviewAnswer): AppState {
  const { [itemId]: _, ...completed } = s.completed;
  return { ...s, completed, review: { ...s.review, [itemId]: answer } };
}
