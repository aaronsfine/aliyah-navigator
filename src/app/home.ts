// What the simple view shows (docs/simple-view.md): the one next step, the steps the reader said
// "Not now" to, and the groups of the All my steps page. Pure: built from the plan (plan.ts), so a
// step is never treated differently on the two screens.

import { byStartThenPriority, type ChecklistItem, type Phase } from "../engine";
import { daysBetween } from "../engine/dates";
import { PRIORITY_RANK, UNKNOWN_PRIORITY_RANK } from "../engine/schedule";
import { URGENT_DAYS, type Plan, type PlannedItem } from "./plan";

/** Phases whose steps come first as the next step: dated, and not open for a year or more. */
const NEAR: readonly Phase[] = ["before_arrival", "first_week", "first_month", "first_months", "later"];

/**
 * The order of the next steps (owner, U2): the earliest deadline (the window's last day)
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

/** Checklist item id -> the day the reader pressed "Not now". */
export type Skipped = Readonly<Record<string, string>>;

/**
 * "Not now" sets a step aside until the reader brings it back, except when waiting could cost
 * something: a deadline or Essential step that ends within URGENT_DAYS is set aside for today only.
 */
export function isSkipped(p: PlannedItem, skipped: Skipped, today: string): boolean {
  const on = skipped[p.item.task.id];
  if (!on) return false;
  return p.urgent ? on === today : true;
}

export interface HomeView {
  /** The next step: the first open one, by byDeadline, that isn't set aside. */
  hero: PlannedItem | null;
  /** The step after it, for the one quiet "Then: ..." line. */
  then: PlannedItem | null;
  /** Steps set aside with "Not now", in the same order. */
  skipped: PlannedItem[];
  /** Steps whose time has passed and that need an answer, or were answered "no". */
  passed: boolean;
}

export function homeView(plan: Plan, skipped: Skipped, today: string): HomeView {
  const groups = new Map(plan.groups.map((g) => [g.phase, g.items]));
  const near = [...plan.now, ...NEAR.flatMap((ph) => groups.get(ph) ?? [])].sort((a, b) => byDeadline(a.item, b.item));
  // Then the steps open for a year or more that surely apply and are open (or open soon), so that
  // "nothing is due" is never said while, say, a driving license still has to be converted.
  const long = (groups.get("long_running") ?? [])
    .filter((p) => p.item.status === "applies" && (!p.item.window?.fromDate || daysBetween(today, p.item.window.fromDate) <= URGENT_DAYS))
    .sort((a, b) => byDeadline(a.item, b.item));
  const queue = [...near, ...long];
  const rest = [...plan.groups.filter((g) => g.phase !== "whenever").flatMap((g) => g.items)].filter((p) => !queue.includes(p));
  const open = queue.filter((p) => !isSkipped(p, skipped, today));
  // A passed step answered "Not sure" stays open, but its old date must not put it ahead of a step
  // that can still be done in time: it comes after the last step that is open now.
  const unsure = open.filter((p) => p.passed);
  const dated = open.filter((p) => !p.passed);
  const lastNow = dated.reduce((n, p, i) => (plan.now.includes(p) ? i + 1 : n), 0);
  const next = [...dated.slice(0, lastNow), ...unsure, ...dated.slice(lastNow)];
  return {
    hero: next[0] ?? null,
    then: next[1] ?? null,
    skipped: [...queue, ...rest].filter((p) => isSkipped(p, skipped, today)),
    passed: plan.review.length + plan.missed.length > 0,
  };
}

/** The groups of the All my steps page, in order. */
export const GROUPS = {
  check: "Check these",
  skipped: "Not now: steps you set aside",
  before: "Before you fly",
  week: "First week",
  month: "First month",
  later: "Later",
  conditional: "Only if it applies to you",
  done: "Done",
} as const;
export type GroupId = keyof typeof GROUPS;

/**
 * The time group of an open step. One that surely applies but has no date yet has no group of its
 * own (null): stepGroups puts it in the group the reader is in now, so it isn't left until "Later".
 */
export function groupOf(p: PlannedItem, arrival: string | null): GroupId | null {
  const { phase, status, window: w } = p.item;
  if (phase === "whenever") return "conditional";
  // Steps that only might apply stay with their dates when they are near; the long and undated
  // ones (39 professional licenses, say) wait under "Only if it applies to you".
  if (status === "maybe" && (phase === "long_running" || phase === "unplaced")) return "conditional";
  if (phase === "unplaced") return null;
  if (phase === "before_arrival") return "before";
  // Opens before arrival and ends by arrival day ("Pack your medicine"): it can't wait for the first week.
  const opensBefore = arrival && w?.fromDate ? w.fromDate < arrival : (w?.fromDay ?? 0) < 0;
  const endsByArrival = arrival && w?.toDate ? w.toDate <= arrival : (w?.toDay ?? 1) <= 0;
  if (opensBefore && endsByArrival) return "before";
  if (phase === "first_week") return "week";
  if (phase === "first_month") return "month";
  return "later";
}

export interface StepGroup {
  id: GroupId;
  items: PlannedItem[];
  /** The group the reader is in now: the next step's. Only this one starts open. */
  current: boolean;
}

/** Every step in exactly one group; empty groups are left out. */
export function stepGroups(plan: Plan, home: HomeView, arrival: string | null): StepGroup[] {
  const by = new Map<GroupId, PlannedItem[]>();
  const add = (id: GroupId, p: PlannedItem) => by.set(id, [...(by.get(id) ?? []), p]);
  // Unanswered ones first, then those answered "no".
  for (const p of [...plan.review, ...plan.missed]) add("check", p);
  for (const p of home.skipped) add("skipped", p);
  const open = [...plan.now, ...plan.groups.flatMap((g) => g.items)].filter((p) => !home.skipped.includes(p));
  const heroGroup = home.hero ? groupOf(home.hero, arrival) : null;
  const undatedIn = heroGroup && heroGroup !== "conditional" ? heroGroup : "later";
  const dated = (p: PlannedItem) => groupOf(p, arrival) !== null;
  open.sort((a, b) => byDeadline(a.item, b.item));
  for (const p of [...open.filter(dated), ...open.filter((x) => !dated(x))]) add(groupOf(p, arrival) ?? undatedIn, p);
  for (const p of plan.done) add("done", p);
  const ids = (Object.keys(GROUPS) as GroupId[]).filter((id) => by.has(id));
  const current = heroGroup ?? ids[0];
  return ids.map((id) => ({ id, items: by.get(id)!, current: id === current }));
}
