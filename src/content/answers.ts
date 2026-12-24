// Answer validator: checks a set of questionnaire answers against the question
// definitions. Pure function; used by the engine before evaluating rules, and by
// the UI (M3) before saving.

import type { AnswerValue, Answers, Question } from "./types";

/** Oldest age accepted for a birth year. A sanity bound on input, not a rule about people. */
export const MAX_AGE_YEARS = 120;
/** Furthest ahead a date answer (a planned arrival) may be. A sanity bound on input, not a rule. */
export const MAX_YEARS_AHEAD = 20;
/** Most entries accepted in a year_list answer (sanity bound on input). */
export const MAX_LIST_ENTRIES = 20;

export interface AnswerProblem {
  questionId: string;
  message: string;
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** True for a real calendar date written as YYYY-MM-DD. */
export function isIsoDate(s: unknown): s is string {
  if (typeof s !== "string") return false;
  const m = DATE_RE.exec(s);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}

export interface AnswerCheckOptions {
  /** Today's date (YYYY-MM-DD); birth years may not be later than its year. */
  today: string;
  /** Also report required questions that are unanswered. Default false. */
  requireComplete?: boolean;
}

function checkBirthYear(y: unknown, today: string): string | undefined {
  const thisYear = Number(today.slice(0, 4));
  if (typeof y !== "number" || !Number.isInteger(y)) return `birth year must be a whole number, got ${JSON.stringify(y)}`;
  if (y > thisYear) return `birth year ${y} is in the future`;
  if (y < thisYear - MAX_AGE_YEARS) return `birth year ${y} is more than ${MAX_AGE_YEARS} years ago`;
  return undefined;
}

/** The years a date answer may be in: a mistyped year (0206, 2206) must not reach the engine. */
export function dateYearRange(today: string): { min: number; max: number } {
  const thisYear = Number(today.slice(0, 4));
  return { min: thisYear - MAX_AGE_YEARS, max: thisYear + MAX_YEARS_AHEAD };
}

function checkDate(a: unknown, today: string): string | undefined {
  if (!isIsoDate(a)) return `expected a date (YYYY-MM-DD), got ${JSON.stringify(a)}`;
  const { min, max } = dateYearRange(today);
  const year = Number(a.slice(0, 4));
  return year >= min && year <= max ? undefined : `expected a date with a year between ${min} and ${max}, got ${JSON.stringify(a)}`;
}

function checkOne(q: Question, a: AnswerValue, today: string): string | undefined {
  switch (q.type) {
    case "boolean":
      return typeof a === "boolean" ? undefined : `expected true/false, got ${JSON.stringify(a)}`;
    case "date":
      return checkDate(a, today);
    case "single": {
      const values = (q.options ?? []).map((o) => o.value);
      return typeof a === "string" && values.includes(a) ? undefined : `${JSON.stringify(a)} is not an option`;
    }
    case "multi": {
      if (!Array.isArray(a) || !a.every((v) => typeof v === "string")) {
        return `expected a list of options, got ${JSON.stringify(a)}`;
      }
      if (a.length === 0) return `no option selected; a skipped answer is null, not []`;
      const sel = a as string[];
      const options = q.options ?? [];
      const unknown = sel.filter((v) => !options.some((o) => o.value === v));
      if (unknown.length) return `not an option: ${unknown.map((v) => JSON.stringify(v)).join(", ")}`;
      if (new Set(sel).size !== sel.length) return `an option is selected more than once`;
      const exclusive = options.filter((o) => o.exclusive && sel.includes(o.value));
      if (exclusive.length && sel.length > 1) {
        const ex = exclusive[0].value;
        return `"${ex}" is exclusive and cannot be combined with ${sel.filter((v) => v !== ex).map((v) => `"${v}"`).join(", ")}`;
      }
      return undefined;
    }
    case "year":
      return checkBirthYear(a, today);
    case "year_list": {
      if (!Array.isArray(a)) return `expected a list of birth years, got ${JSON.stringify(a)}`;
      if (a.length > MAX_LIST_ENTRIES) return `more than ${MAX_LIST_ENTRIES} entries`;
      for (const [i, y] of a.entries()) {
        if (y === null) continue; // this person's birth year was not given
        const problem = checkBirthYear(y, today);
        if (problem) return `entry ${i + 1}: ${problem}`;
      }
      return undefined;
    }
  }
}

/** Returns every problem with `answers`; an empty list means they are valid. */
export function validateAnswers(questions: Question[], answers: Answers, opts: AnswerCheckOptions): AnswerProblem[] {
  const problems: AnswerProblem[] = [];
  const byId = new Map(questions.map((q) => [q.id, q]));

  for (const id of Object.keys(answers)) {
    if (!byId.has(id)) problems.push({ questionId: id, message: `unknown question id` });
  }
  for (const q of questions) {
    const a = answers[q.id] ?? null;
    if (a === null) {
      // Skipped / not decided. Only a problem for required questions, and a required date
      // question with allow_unknown accepts "not decided yet" (null).
      if (opts.requireComplete && q.required && !(q.type === "date" && q.allow_unknown)) {
        problems.push({ questionId: q.id, message: `required question is unanswered` });
      }
      continue;
    }
    const message = checkOne(q, a, opts.today);
    if (message) problems.push({ questionId: q.id, message });
  }
  return problems;
}
