// Display formatting for dates and task timing. Pure; English only until M4.

import type { ChecklistItem } from "../engine";
import { daysBetween } from "../engine/dates";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-09" -> "9 Dec 2026". */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m! - 1]} ${y}`;
}

/** "1 Mar – 31 Mar 2027", or with both years when they differ; one date if they are equal. */
export function formatRange(from: string, to: string): string {
  if (from === to) return formatDate(from);
  const [fy, fm, fd] = from.split("-").map(Number);
  return fy === Number(to.slice(0, 4)) ? `${fd} ${MONTHS[fm! - 1]} – ${formatDate(to)}` : `${formatDate(from)} – ${formatDate(to)}`;
}

/** Today's date in the user's own time zone, YYYY-MM-DD (the engine itself never reads the clock). */
export function localToday(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

/** "in 3 days", "today", "5 days ago". */
export function relativeDays(today: string, date: string): string {
  const n = daysBetween(today, date);
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  if (n === -1) return "yesterday";
  return n > 0 ? `in ${n} days` : `${-n} days ago`;
}

function dayText(day: number): string {
  if (day === 0) return "the day you arrive";
  return day > 0 ? `day ${day} after arrival` : `${-day} day${day === -1 ? "" : "s"} before arrival`;
}

const UNPLACED_TEXT: Record<string, string> = {
  timing_todo: "Timing not known yet",
  anchor_not_on_list: "Timed from a step that isn't on your list",
  anchor_unplaced: "Timed from a step that can't be dated yet",
  no_arrival_date: "Add your arrival date to see when",
  no_birth_year: "Add the child's birth year to see when",
};

export interface TimingText {
  /** e.g. "1 Mar – 31 Mar 2027", "day 0 to day 30 after arrival". */
  when: string;
  /** "Deadline", "Suggested time", or "Timing not confirmed". */
  kind: string;
  estimated: boolean;
}

export function timingText(i: ChecklistItem): TimingText {
  const w = i.window;
  let when: string;
  if (w?.fromDate && w.toDate) when = formatRange(w.fromDate, w.toDate);
  else if (w?.fromDay != null && w.toDay != null) {
    when =
      w.fromDay === w.toDay
        ? dayText(w.fromDay)
        : w.toDay < 0
          ? `${-w.fromDay} to ${-w.toDay} days before arrival`
          : w.fromDay >= 0
            ? `day ${w.fromDay} to day ${w.toDay} after arrival`
            : `from ${dayText(w.fromDay)} to ${dayText(w.toDay)}`;
  } else when = UNPLACED_TEXT[i.unplaced ?? "timing_todo"]!;
  const kind = i.hardDeadline === true ? "Deadline" : i.hardDeadline === false ? "Suggested time" : "Timing not confirmed";
  return { when, kind, estimated: Boolean(i.dateEstimate && w?.fromDate) };
}
