// Questionnaire flow and reading answers from the form. Pure: the browser code passes in
// the form's values; nothing here touches the DOM.

import { dateYearRange, MAX_AGE_YEARS, isIsoDate, validateAnswers } from "../content/answers";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import type { AnswerValue, Answers, Question } from "../content/types";
import { hiddenQuestions } from "../engine";

/** Questions in order, without those hidden by show_if for the current answers. */
export function visibleQuestions(questions: Question[], answers: Answers, today: string): Question[] {
  const arrival = answers[ARRIVAL_QUESTION_ID];
  const hidden = hiddenQuestions(questions, answers, typeof arrival === "string" ? arrival : today);
  return [...questions].sort((a, b) => a.order - b.order).filter((q) => !hidden.has(q.id));
}

/** The visible question after `currentId` (or the first), or null at the end. */
export function nextQuestion(questions: Question[], answers: Answers, today: string, currentId: string | null): Question | null {
  const all = [...questions].sort((a, b) => a.order - b.order);
  const visible = new Set(visibleQuestions(questions, answers, today).map((q) => q.id));
  const start = currentId === null ? 0 : all.findIndex((q) => q.id === currentId) + 1;
  return all.slice(start).find((q) => visible.has(q.id)) ?? null;
}

export function previousQuestion(questions: Question[], answers: Answers, today: string, currentId: string): Question | null {
  const all = [...questions].sort((a, b) => a.order - b.order);
  const visible = new Set(visibleQuestions(questions, answers, today).map((q) => q.id));
  const i = all.findIndex((q) => q.id === currentId);
  return all.slice(0, Math.max(i, 0)).reverse().find((q) => visible.has(q.id)) ?? null;
}

/** The form's values: `get` for one field, `getAll` for repeated fields (like FormData). */
export interface FormValues {
  get(name: string): string | null;
  getAll(name: string): string[];
}

export type ReadResult = { ok: true; value: AnswerValue } | { ok: false; message: string };

const INT_RE = /^\s*\d{1,4}\s*$/;

/**
 * Reads one question's answer from its form. Field names: "v" (the value or values),
 * "unknown" (the "not decided yet" box of a date question), "y" (one per year_list entry; empty =
 * birth year not given).
 */
export function readAnswer(q: Question, form: FormValues, today: string): ReadResult {
  const thisYear = Number(today.slice(0, 4));
  const yearMessage = `Enter a year between ${thisYear - MAX_AGE_YEARS} and ${thisYear}.`;
  let value: AnswerValue;
  switch (q.type) {
    case "single": {
      const v = form.get("v");
      if (!v) return { ok: false, message: "Choose an answer, or skip this question." };
      value = v;
      break;
    }
    case "multi": {
      const v = form.getAll("v");
      if (!v.length) return { ok: false, message: "Choose at least one answer, or skip this question." };
      value = v;
      break;
    }
    case "boolean": {
      const v = form.get("v");
      if (v !== "true" && v !== "false") return { ok: false, message: "Choose yes or no, or skip this question." };
      value = v === "true";
      break;
    }
    case "date": {
      if (q.allow_unknown && form.get("unknown")) {
        value = null;
        break;
      }
      const v = (form.get("v") ?? "").trim();
      if (!isIsoDate(v)) return { ok: false, message: q.allow_unknown ? `Enter a date, or tick "${q.unknown_label?.en ?? "Not decided yet"}".` : "Enter a date." };
      value = v;
      break;
    }
    case "year": {
      const v = form.get("v") ?? "";
      if (!INT_RE.test(v)) return { ok: false, message: yearMessage };
      value = Number(v);
      break;
    }
    case "year_list": {
      const entries = form.getAll("y");
      const list: (number | null)[] = [];
      for (const [i, v] of entries.entries()) {
        if (v.trim() === "") list.push(null);
        else if (INT_RE.test(v)) list.push(Number(v));
        else return { ok: false, message: `${q.item_label?.en ?? "Entry"} ${i + 1}: ${yearMessage} Or leave it empty.` };
      }
      value = list;
      break;
    }
  }
  const problems = validateAnswers([q], { [q.id]: value }, { today });
  if (problems.length) {
    const m = problems[0]!.message;
    const { min, max } = dateYearRange(today);
    if (q.type === "date") return { ok: false, message: `Check the year: enter a date with a year between ${min} and ${max}.` };
    return { ok: false, message: /birth year/.test(m) ? yearMessage : `This answer can't be used: ${m}.` };
  }
  return { ok: true, value };
}

/** A required question can't be skipped (a required date with allow_unknown is answered by "not decided yet"). */
export const canSkip = (q: Question): boolean => !q.required;
