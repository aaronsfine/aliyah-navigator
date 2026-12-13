// When a letter's deadline falls, from the date the reader confirms. Pure.

import { addDays } from "../engine/dates";
import type { LetterType } from "./types";

/** What the reader is asked for, by what the deadline counts from. */
export const COUNTS_FROM_LABEL: Record<NonNullable<LetterType["deadline"]["counts_from"]>, string> = {
  letter_date: "The date printed on the letter",
  delivery: "The date you received the letter",
  decision: "The date of the decision in the letter",
};

/**
 * The last day to act, for a deadline of N days counted from `from`. Conservative: the starting
 * day counts as day 1, so the last day is from + N - 1 (never later than any reading of the rule).
 */
export function letterDueDate(letter: LetterType, from: string): string | null {
  const d = letter.deadline;
  if (d.kind !== "days" || !d.days) return null;
  return addDays(from, d.days - 1);
}

/** A YYYY-MM-DD string that is a real date. */
export function isIsoDate(s: unknown): s is string {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const t = Date.parse(`${s}T00:00:00Z`);
  return !Number.isNaN(t) && new Date(t).toISOString().slice(0, 10) === s;
}
