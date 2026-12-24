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

/**
 * The first `monthDay` ("MM-DD") on or after the start of the yearly period that contains
 * `base`, where periods start each year on `yearStarts` ("MM-DD"), plus `yearsAhead` years.
 * E.g. base 2027-03-10, monthDay 12-31, yearStarts 09-01 -> 2026-12-31 (the Sept 2026 - Aug 2027
 * period); base 2026-10-01 -> 2026-12-31. 29 February is not allowed (it doesn't occur every year).
 */
export function dateInPeriod(base: string, monthDay: string, yearStarts = "01-01", yearsAhead = 0): string {
  toUtcMs(base);
  for (const md of [monthDay, yearStarts]) {
    if (!/^\d{2}-\d{2}$/.test(md) || md === "02-29" || !isIsoDate(`2027-${md}`)) {
      throw new Error(`not a valid month-day (MM-DD, not 02-29): ${JSON.stringify(md)}`);
    }
  }
  const year = yearOf(base);
  const periodStartYear = base.slice(5) >= yearStarts ? year : year - 1;
  const targetYear = (monthDay >= yearStarts ? periodStartYear : periodStartYear + 1) + yearsAhead;
  return `${String(targetYear).padStart(4, "0")}-${monthDay}`;
}
