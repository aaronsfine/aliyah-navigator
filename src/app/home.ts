// The "Next up" home screen's choices (U1): which open step is the hero, what comes up next, and
// the counts in the header. Pure: built from the same plan as the full list, so a step is never
// placed differently on the two screens.

import { byStartThenPriority, type ChecklistItem, type Phase } from "../engine";
import { daysBetween } from "../engine/dates";
import { PRIORITY_RANK, UNKNOWN_PRIORITY_RANK } from "../engine/schedule";
import type { Plan, PlannedItem } from "./plan";

/** Phases whose steps can be the hero or "Coming up": dated, and not open for a year or more. */
const NEAR: readonly Phase[] = ["before_arrival", "first_week", "first_month", "first_months", "later"];
/** How many steps "Coming up" lists after the hero. */
export const COMING_UP = 3;
/** Phases whose steps have no date to count progress against: never done, or not dated yet. */
const UNCOUNTED: readonly Phase[] = ["whenever", "unplaced"];

/**
 * The order of "Next up" and "Coming up" (owner, U2): the earliest deadline (the window's last day)
 * first; Essential, then Important, then Optional on the same day; then by start date. A step with
 * no last day goes after every step that has one. Dates are compared with dates and arrival-day
 * offsets with offsets; the two never mix in one sort, because a step timed from arrival has a
 * date when arrival is known and is "unplaced" (not sorted here) when it isn't.
 */
export function byDeadline(a: ChecklistItem, b: ChecklistItem): number {
  const end = (i: ChecklistItem): [number, string | number] | null =>
    i.window?.toDate ? [0, i.window.toDate] : i.window?.toDay != null ? [1, i.window.toDay] : null;
  const ea = end(a);
  const eb = end(b);
  let c = 0;
  if (ea && eb && ea[0] === eb[0]) c = ea[1] < eb[1] ? -1 : ea[1] > eb[1] ? 1 : 0;
  else c = Number(!ea) - Number(!eb);
  const rank = (i: ChecklistItem) => PRIORITY_RANK[i.task.priority] ?? UNKNOWN_PRIORITY_RANK;
  return c || rank(a) - rank(b) || byStartThenPriority(a, b);
}

export interface HomeView {
  /** The open step with the earliest deadline (byDeadline), from "To do now" and the dated phases. */
  hero: PlannedItem | null;
  /** The next open steps after the hero, in the same order. */
  comingUp: PlannedItem[];
  /** Open steps in "Open for a year or more". */
  noRush: number;
  /** Steps in "Whenever it applies" (never done, so not in the progress count). */
  whenever: number;
  /** Steps that can't be dated yet. */
  unplaced: number;
  /** Progress: dated steps done or handled, out of every dated step (not "whenever", not "unplaced"). */
  done: number;
  total: number;
  /** Every step on the list (the full list's count). */
  all: number;
}

export function homeView(plan: Plan): HomeView {
  const groups = new Map(plan.groups.map((g) => [g.phase, g.items]));
  const open = [...plan.now, ...NEAR.flatMap((ph) => groups.get(ph) ?? [])].sort((a, b) => byDeadline(a.item, b.item));
  const whenever = groups.get("whenever")?.length ?? 0;
  const every = [...plan.review, ...plan.missed, ...plan.now, ...plan.done, ...plan.groups.flatMap((g) => g.items)];
  const counted = (p: PlannedItem) => !UNCOUNTED.includes(p.item.phase);
  return {
    hero: open[0] ?? null,
    comingUp: open.slice(1, 1 + COMING_UP),
    noRush: groups.get("long_running")?.length ?? 0,
    whenever,
    unplaced: groups.get("unplaced")?.length ?? 0,
    done: plan.done.filter(counted).length,
    total: every.filter(counted).length,
    all: every.length,
  };
}

/** "Day 6 in Israel" (arrival day is day 1), "Arriving tomorrow", "Arriving in 34 days", or null. */
export function dayCount(today: string, arrival: string | null): string | null {
  if (!arrival) return null;
  const n = daysBetween(arrival, today);
  if (n >= 0) return `Day ${n + 1} in Israel`;
  return n === -1 ? "Arriving tomorrow" : `Arriving in ${-n} days`;
}
