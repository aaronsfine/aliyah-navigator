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

/** Day counts above this are shown as a rough span or a month ("about 3 months", "Jan 2037"). */
export const EXACT_DAYS_UP_TO = 60;

/** "Jan 2037". */
export function formatMonth(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m! - 1]} ${y}`;
}

/** A length of time: "12 days" up to EXACT_DAYS_UP_TO, then "about 3 months", "about 1 year", "about 10 years". */
export function roughSpan(days: number): string {
  const d = Math.abs(days);
  if (d <= EXACT_DAYS_UP_TO) return `${d} day${d === 1 ? "" : "s"}`;
  const months = Math.max(2, Math.round(d / 30.4375));
  if (months === 12) return "about 1 year";
  if (months < 24) return `about ${months} months`;
  return `about ${Math.round(d / 365.25)} years`;
}

/** "today", "in 3 days", "5 days ago"; beyond EXACT_DAYS_UP_TO: "in about 10 years", "about 3 years ago". */
export function relativeDays(today: string, date: string): string {
  const n = daysBetween(today, date);
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  if (n === -1) return "yesterday";
  return n > 0 ? `in ${roughSpan(n)}` : `${roughSpan(n)} ago`;
}

/** When a window ends: "in 12 days" up to EXACT_DAYS_UP_TO days ahead, otherwise the month ("Jan 2037"). */
export function endsText(today: string, date: string): string {
  return Math.abs(daysBetween(today, date)) <= EXACT_DAYS_UP_TO ? relativeDays(today, date) : formatMonth(date);
}

export function dayText(day: number): string {
  if (day === 0) return "the day you arrive";
  if (Math.abs(day) > EXACT_DAYS_UP_TO) return `${roughSpan(day)} ${day > 0 ? "after" : "before"} arrival`;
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
  /** "Deadline", "Suggested time", "Timing not confirmed", or "When" (a "whenever" step). */
  kind: string;
  estimated: boolean;
}

export function timingText(i: ChecklistItem): TimingText {
  if (i.phase === "whenever") return { when: i.trigger?.en ?? "Each time it comes up", kind: "When", estimated: false };
  const w = i.window;
  let when: string;
  if (w?.fromDate && w.toDate) when = formatRange(w.fromDate, w.toDate);
  else if (w?.fromDay != null && w.toDay != null) {
    const rough = Math.abs(w.fromDay) > EXACT_DAYS_UP_TO || Math.abs(w.toDay) > EXACT_DAYS_UP_TO;
    when =
      w.fromDay === w.toDay
        ? dayText(w.fromDay)
        : rough
          ? `from ${dayText(w.fromDay)} to ${dayText(w.toDay)}`
          : w.toDay < 0
            ? `${-w.fromDay} to ${-w.toDay} days before arrival`
            : w.fromDay >= 0
              ? `day ${w.fromDay} to day ${w.toDay} after arrival`
              : `from ${dayText(w.fromDay)} to ${dayText(w.toDay)}`;
  } else when = UNPLACED_TEXT[i.unplaced ?? "timing_todo"]!;
  const kind = i.hardDeadline === true ? "Deadline" : i.hardDeadline === false ? "Suggested time" : "Timing not confirmed";
  return { when, kind, estimated: Boolean(i.dateEstimate && w?.fromDate) };
}

/** "By when" in plain words (simple view): the date, then at most two short sentences about it. */
export interface ByWhen {
  date: string;
  notes: string[];
}

/** `short` is for one line of the All my steps page. */
export function byWhen(i: ChecklistItem, today: string): ByWhen & { short: string } {
  const t = timingText(i);
  if (i.completedOn) return { date: `Done on ${formatDate(i.completedOn)}`, notes: [], short: `Done on ${formatDate(i.completedOn)}` };
  const w = i.window;
  const hard = i.hardDeadline === true;
  const kindNote = hard ? null : i.hardDeadline === false ? "This is a suggested time." : "We haven't confirmed this timing.";
  if (i.phase === "whenever") return { date: t.when, notes: [], short: t.when };
  if (!w?.toDate) {
    const placed = Boolean(w);
    const when = t.when.charAt(0).toUpperCase() + t.when.slice(1);
    return { date: placed && hard ? `Deadline: ${t.when}` : when, notes: placed && kindNote ? [kindNote] : [], short: placed && hard ? `Deadline: ${t.when}` : when };
  }
  const end = formatDate(w.toDate);
  const days = daysBetween(today, w.toDate);
  if (days < 0) return { date: `The ${hard ? "deadline was" : "usual time ended on"} ${end}`, notes: [], short: `${hard ? "Deadline was" : "Usual time ended"} ${end}` };
  const near = days <= EXACT_DAYS_UP_TO ? ` (${relativeDays(today, w.toDate)})` : "";
  const word = hard ? "Deadline:" : w.fromDate === w.toDate ? "On" : "By";
  const notes = [
    w.fromDate && w.fromDate > today && w.fromDate !== w.toDate ? `Start from ${formatDate(w.fromDate)}.` : null,
    t.estimated ? "The dates are an estimate, not this year's real dates." : kindNote,
  ].filter((x): x is string => x !== null);
  return { date: `${word} ${end}${near}`, notes, short: `${word} ${end}${t.estimated ? " (estimate)" : ""}` };
}
