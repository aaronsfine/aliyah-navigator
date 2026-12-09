// Calendar-date arithmetic on "YYYY-MM-DD" strings. Everything is done in UTC so
// results never depend on the user's time zone or daylight-saving changes.

import { isIsoDate } from "../content/answers";

const MS_PER_DAY = 86_400_000;

function toUtcMs(date: string): number {
  if (!isIsoDate(date)) throw new Error(`not a valid date (YYYY-MM-DD): ${JSON.stringify(date)}`);
  return Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10));
}

function fromUtcMs(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** `date` plus `days` (negative = earlier). Month and year ends roll over: 2027-01-31 + 1 = 2027-02-01. */
export function addDays(date: string, days: number): string {
  if (!Number.isInteger(days)) throw new Error(`days must be a whole number, got ${days}`);
  return fromUtcMs(toUtcMs(date) + days * MS_PER_DAY);
}

/** Whole days from `from` to `to` (negative if `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  return Math.round((toUtcMs(to) - toUtcMs(from)) / MS_PER_DAY);
}

export function yearOf(date: string): number {
  toUtcMs(date);
  return +date.slice(0, 4);
}

/** True on 31 December: everyone born in an earlier year has had this year's birthday. */
export function isLastDayOfYear(date: string): boolean {
  toUtcMs(date);
  return date.slice(5) === "12-31";
}
