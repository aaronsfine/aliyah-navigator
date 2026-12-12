// The "Next up" home screen's choices (U1): which open step is the hero, what comes up next, and
// the counts in the header. Pure: built from the same plan as the full list, so a step is never
// placed differently on the two screens.

import type { Phase } from "../engine";
import { daysBetween } from "../engine/dates";
import type { Plan, PlannedItem } from "./plan";

/** Phases whose steps can be the hero or "Coming up": dated, and not open for a year or more. */
const NEAR: readonly Phase[] = ["before_arrival", "first_week", "first_month", "first_months", "later"];
/** How many steps "Coming up" lists after the hero. */
export const COMING_UP = 3;

export interface HomeView {
  /** The single most urgent open step: the first of "To do now", else of the nearest phase. */
  hero: PlannedItem | null;
  /** The next open steps after the hero, in the same order. */
  comingUp: PlannedItem[];
  /** Open steps in "Open for a year or more". */
  noRush: number;
  /** Steps in "Whenever it applies" (never done, so not in the progress count). */
  whenever: number;
  /** Steps that can't be dated yet. */
  unplaced: number;
  /** Progress: steps done or handled, out of every step that can be done (not "whenever"). */
  done: number;
  total: number;
}

export function homeView(plan: Plan): HomeView {
  const groups = new Map(plan.groups.map((g) => [g.phase, g.items]));
  const open = [...plan.now, ...NEAR.flatMap((ph) => groups.get(ph) ?? [])];
  const whenever = groups.get("whenever")?.length ?? 0;
  const all = plan.review.length + plan.missed.length + plan.now.length + plan.done.length + plan.groups.reduce((n, g) => n + g.items.length, 0);
  return {
    hero: open[0] ?? null,
    comingUp: open.slice(1, 1 + COMING_UP),
    noRush: groups.get("long_running")?.length ?? 0,
    whenever,
    unplaced: groups.get("unplaced")?.length ?? 0,
    done: plan.done.length,
    total: all - whenever,
  };
}

/** "Day 6 in Israel" (arrival day is day 1), "Arriving tomorrow", "Arriving in 34 days", or null. */
export function dayCount(today: string, arrival: string | null): string | null {
  if (!arrival) return null;
  const n = daysBetween(arrival, today);
  if (n >= 0) return `Day ${n + 1} in Israel`;
  return n === -1 ? "Arriving tomorrow" : `Arriving in ${-n} days`;
}
