// Splits a checklist into what the user sees, including "already here" mode: a task whose
// window has passed is never shown as overdue. Instead the user is asked "Did you do this?":
//   yes      -> done (stored as completed on the window's last day);
//   no       -> "You may have missed this", with what to do now;
//   not sure -> stays open in its phase, with a calm note.
// "To do now" holds steps open today (or opening within URGENT_DAYS), except steps open for a
// year or more that don't end within LONG_ENDING_SOON_DAYS: those stay in their own section.
// Only tasks whose window is open now (or opens within URGENT_DAYS) can be urgent.
// Every item appears in exactly one section.
// "Whenever it applies" steps (no date) always stay in their own section: they are never passed,
// overdue, urgent or done, because they come up again (each lease, each stay abroad).

import { byStartThenPriority, type Checklist, type ChecklistItem, type Phase } from "../engine";
import { daysBetween } from "../engine/dates";
import { LONG_WINDOW_DAYS } from "../engine/schedule";
import type { AppState, ReviewAnswer } from "./state";

/** A deadline or critical task due within this many days is marked urgent. A display choice, not a real-world rule. */
export const URGENT_DAYS = 14;
/**
 * A step open for a year or more is in "To do now" only when it ends within this many days;
 * otherwise it stays in "Open for a year or more". A display choice, not a real-world rule.
 */
export const LONG_ENDING_SOON_DAYS = 60;

/**
 * Optional and information-only steps whose time has passed are asked "Handled, or didn't need
 * it?" instead of "Did you do this?": not doing them is not a miss.
 */
export const asksHandled = (item: ChecklistItem): boolean =>
  item.task.priority === "optional" || item.task.information_only === true;

/** Answers that finish a passed step without a done date. */
export const FINISHED_REVIEW: readonly ReviewAnswer[] = ["handled", "not_needed"];

export interface PlannedItem {
  item: ChecklistItem;
  /** The window ended before today (and the task isn't done). */
  passed: boolean;
  review: ReviewAnswer | null;
  urgent: boolean;
}

export interface Plan {
  /** Passed windows not answered yet: "Did you do this?". */
  review: PlannedItem[];
  /** Answered "no": "You may have missed this". */
  missed: PlannedItem[];
  /** Window open today, or opening within URGENT_DAYS; urgent first, then by end date. */
  now: PlannedItem[];
  /** Everything else that is still to do, by phase. */
  groups: { phase: Phase; items: PlannedItem[] }[];
  done: PlannedItem[];
}

export function planChecklist(c: Checklist, state: Pick<AppState, "review">, today: string): Plan {
  const plan: Plan = { review: [], missed: [], now: [], groups: [], done: [] };
  const byPhase = new Map<Phase, PlannedItem[]>();
  for (const g of c.groups) {
    for (const item of g.items) {
      const w = item.window;
      if (g.phase === "whenever") {
        byPhase.set(g.phase, [...(byPhase.get(g.phase) ?? []), { item, passed: false, review: null, urgent: false }]);
        continue;
      }
      const passed = !item.completedOn && w?.toDate != null && w.toDate < today;
      const review = passed ? (state.review[item.task.id] ?? null) : null;
      const long = w?.fromDay != null && w.toDay != null && w.toDay - w.fromDay >= LONG_WINDOW_DAYS;
      const current =
        !passed &&
        w?.fromDate != null &&
        w.toDate != null &&
        daysBetween(today, w.fromDate) <= URGENT_DAYS &&
        (!long || daysBetween(today, w.toDate) <= LONG_ENDING_SOON_DAYS);
      const urgent =
        current &&
        !item.completedOn &&
        (item.hardDeadline === true || item.task.priority === "critical") &&
        daysBetween(today, w!.toDate!) <= URGENT_DAYS;
      const p: PlannedItem = { item, passed, review, urgent };
      if (item.completedOn || (review !== null && FINISHED_REVIEW.includes(review))) plan.done.push(p);
      else if (passed && review === null) plan.review.push(p);
      else if (passed && review === "no") plan.missed.push(p);
      else if (current) plan.now.push(p);
      else byPhase.set(g.phase, [...(byPhase.get(g.phase) ?? []), p]);
    }
  }
  // Every section: by start date, then essential first. "To do now" keeps "Due soon" items at the
  // top, as its introduction says.
  const order = (a: PlannedItem, b: PlannedItem) => byStartThenPriority(a.item, b.item);
  plan.review.sort(order);
  plan.missed.sort(order);
  plan.done.sort(order);
  plan.now.sort((a, b) => Number(b.urgent) - Number(a.urgent) || order(a, b));
  plan.groups = c.groups.filter((g) => byPhase.has(g.phase)).map((g) => ({ phase: g.phase, items: byPhase.get(g.phase)! }));
  return plan;
}
