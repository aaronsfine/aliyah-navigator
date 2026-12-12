// Scheduling: resolves each selected task's timing into a window, orders tasks so that
// prerequisites come first, and groups them into phases relative to arrival.

import type { Task } from "../content/types";
import { addDays, dateInPeriod, daysBetween } from "./dates";

/**
 * Checklist phases, by when a task is due (B1): a window shorter than LONG_WINDOW_DAYS goes in
 * the phase that holds its last day (relative to arrival); a window of LONG_WINDOW_DAYS or more
 * goes in "long_running". One exception: an essential (critical) task that opens on arrival day
 * and closes by day ESSENTIAL_EARLY_DAYS goes in first_month at the latest, because it should be
 * done right away even though the deadline is later.
 * These are display groupings chosen for the product, not real-world deadlines.
 */
export const PHASES = [
  { id: "before_arrival", lastDay: -1 },
  { id: "first_week", lastDay: 7 },
  { id: "first_month", lastDay: 30 },
  { id: "first_months", lastDay: 182 },
  { id: "later", lastDay: Infinity },
  // Open for a year or more: no rush (essential ones first, by the usual order).
  { id: "long_running", lastDay: NaN },
  // No date: applies each time its trigger comes up (timing.anchor "whenever").
  { id: "whenever", lastDay: NaN },
  // Window cannot be placed relative to arrival (see UnplacedReason).
  { id: "unplaced", lastDay: NaN },
] as const;

/** A window this long (days from first to last) or longer goes in "long_running". */
export const LONG_WINDOW_DAYS = 365;
/** An essential task opening on arrival and closing by this day goes in first_month at the latest. */
export const ESSENTIAL_EARLY_DAYS = 90;

export type Phase = (typeof PHASES)[number]["id"];

export const PRIORITY_RANK: Record<string, number> = { critical: 0, important: 1, optional: 2 };
/** Priority not filled in yet (TODO) sorts after "optional". */
export const UNKNOWN_PRIORITY_RANK = 3;

/**
 * A task's window. Days are relative to the arrival date (negative = before arrival) and are
 * known whenever the timing is; dates are known when the anchor date is.
 */
export interface Window {
  fromDay: number | null;
  toDay: number | null;
  fromDate: string | null;
  toDate: string | null;
}

export type UnplacedReason =
  | "timing_todo" // offsets or fixed_date are still TODO
  | "anchor_not_on_list" // timed from a task that does not apply to this user
  | "anchor_unplaced" // timed from a task that itself cannot be placed
  | "no_arrival_date" // has fixed dates, but they cannot be placed relative to an unknown arrival
  | "no_birth_year"; // timed from a birthday, but that person's birth year was not given

export type Placement =
  | { window: Window; unplaced?: undefined; whenever?: undefined }
  | { window: Window | null; unplaced: UnplacedReason; whenever?: undefined }
  // timing.anchor "whenever": no window at all, by design.
  | { window: null; unplaced?: undefined; whenever: true };

export interface ScheduleContext {
  /** Tasks on the checklist (applies or might apply), by id. */
  selected: Map<string, Task>;
  arrivalDate: string | null;
  /** Completion dates of tasks the user has checked off. */
  completed: Record<string, string>;
}

/** Thrown when tasks depend on each other in a loop. The content validator rejects this too. */
export class DependencyCycleError extends Error {
  constructor(public readonly taskIds: string[]) {
    super(`dependency cycle among tasks: ${taskIds.join(", ")}`);
  }
}

function fromDates(fromDate: string, toDate: string, arrival: string | null): Window {
  return {
    fromDate,
    toDate,
    fromDay: arrival ? daysBetween(arrival, fromDate) : null,
    toDay: arrival ? daysBetween(arrival, toDate) : null,
  };
}

/** Resolves the timing of every selected task. Anchors are resolved recursively (memoised). */
export function placeTasks(ctx: ScheduleContext): Map<string, Placement> {
  const out = new Map<string, Placement>();
  const visiting = new Set<string>();

  const place = (task: Task): Placement => {
    const done = out.get(task.id);
    if (done) return done;
    if (visiting.has(task.id)) throw new DependencyCycleError([...visiting, task.id]);
    visiting.add(task.id);
    const p = resolve(task);
    visiting.delete(task.id);
    out.set(task.id, p);
    return p;
  };

  const resolve = (task: Task): Placement => {
    const { anchor, offset_days, fixed_date } = task.timing;
    if (anchor === "whenever") return { window: null, whenever: true };
    const { from, to } = offset_days ?? {};
    if (typeof from !== "number" || typeof to !== "number") return { window: null, unplaced: "timing_todo" };

    if (anchor === "arrival") {
      return {
        window: {
          fromDay: from,
          toDay: to,
          fromDate: ctx.arrivalDate ? addDays(ctx.arrivalDate, from) : null,
          toDate: ctx.arrivalDate ? addDays(ctx.arrivalDate, to) : null,
        },
      };
    }

    // Birthday tasks are split into dated items by buildChecklist; one still timed from a
    // birthday here is for a person whose birth year is unknown.
    if (anchor === "birthday") return { window: null, unplaced: "no_birth_year" };

    if (anchor === "fixed_date") {
      if (fixed_date === undefined || (typeof fixed_date === "string" && fixed_date.startsWith("TODO"))) {
        return { window: null, unplaced: "timing_todo" };
      }
      let date: string;
      if (typeof fixed_date === "string") date = fixed_date;
      else if (!ctx.arrivalDate) return { window: null, unplaced: "no_arrival_date" };
      else date = dateInPeriod(ctx.arrivalDate, fixed_date.month_day, fixed_date.year_starts, fixed_date.years_ahead);
      const window = fromDates(addDays(date, from), addDays(date, to), ctx.arrivalDate);
      return ctx.arrivalDate ? { window } : { window, unplaced: "no_arrival_date" };
    }

    // anchor: task:<id> — the window counts from completion of that task.
    const anchorId = anchor.slice("task:".length);
    const completedOn = ctx.completed[anchorId];
    if (completedOn) {
      const window = fromDates(addDays(completedOn, from), addDays(completedOn, to), ctx.arrivalDate);
      return ctx.arrivalDate ? { window } : { window, unplaced: "no_arrival_date" };
    }
    const anchorTask = ctx.selected.get(anchorId);
    if (!anchorTask) return { window: null, unplaced: "anchor_not_on_list" };
    // Not done yet: it can be completed anywhere in the anchor's window, so this window opens
    // `from` days after the anchor's opens and closes `to` days after the anchor's closes.
    const a = place(anchorTask);
    if (!a.window) return { window: null, unplaced: "anchor_unplaced" };
    const shift = (v: number | null, d: number) => (v === null ? null : v + d);
    const shiftDate = (v: string | null, d: number) => (v === null ? null : addDays(v, d));
    const window: Window = {
      fromDay: shift(a.window.fromDay, from),
      toDay: shift(a.window.toDay, to),
      fromDate: shiftDate(a.window.fromDate, from),
      toDate: shiftDate(a.window.toDate, to),
    };
    return a.unplaced ? { window, unplaced: a.unplaced === "no_arrival_date" ? a.unplaced : "anchor_unplaced" } : { window };
  };

  for (const task of [...ctx.selected.values()].sort((x, y) => x.id.localeCompare(y.id))) place(task);
  return out;
}

export function phaseOf(p: Placement, priority?: string): Phase {
  if (p.whenever) return "whenever";
  const w = p.window;
  if (p.unplaced || !w || w.fromDay === null || w.toDay === null) return "unplaced";
  if (w.toDay - w.fromDay >= LONG_WINDOW_DAYS) return "long_running";
  const last = priority === "critical" && w.fromDay === 0 && w.toDay <= ESSENTIAL_EARLY_DAYS ? Math.min(w.toDay, 30) : w.toDay;
  return PHASES.find((ph) => last <= ph.lastDay)!.id;
}

/** Prerequisites of a task that are on the checklist: its `requires` plus its timing anchor. */
export function prerequisites(task: Task, selected: Map<string, Task>): string[] {
  const ids = [...task.requires];
  if (task.timing.anchor.startsWith("task:")) ids.push(task.timing.anchor.slice("task:".length));
  return [...new Set(ids)].filter((id) => selected.has(id) && id !== task.id);
}

/**
 * Orders tasks so that every prerequisite comes before the tasks that need it. Among tasks
 * whose prerequisites are all placed, picks by priority, then window start (unknown last),
 * then id, so the order is stable. Throws DependencyCycleError on a cycle.
 */
export function orderTasks(selected: Map<string, Task>, placements: Map<string, Placement>): string[] {
  const key = (id: string): [number, number, string] => {
    const t = selected.get(id)!;
    const rank = PRIORITY_RANK[t.priority] ?? UNKNOWN_PRIORITY_RANK;
    const start = placements.get(id)?.window?.fromDay ?? Infinity;
    return [rank, start, id];
  };
  const before = (a: string, b: string) => {
    const [ka, kb] = [key(a), key(b)];
    return ka[0] - kb[0] || (ka[1] === kb[1] ? 0 : ka[1] < kb[1] ? -1 : 1) || ka[2].localeCompare(kb[2]);
  };

  const waitingOn = new Map<string, Set<string>>();
  const dependents = new Map<string, string[]>();
  for (const [id, task] of selected) {
    const pre = prerequisites(task, selected);
    waitingOn.set(id, new Set(pre));
    for (const p of pre) dependents.set(p, [...(dependents.get(p) ?? []), id]);
  }

  const order: string[] = [];
  let ready = [...selected.keys()].filter((id) => waitingOn.get(id)!.size === 0);
  while (ready.length) {
    ready.sort(before);
    const next = ready.shift()!;
    order.push(next);
    for (const d of dependents.get(next) ?? []) {
      const w = waitingOn.get(d)!;
      w.delete(next);
      if (w.size === 0) ready.push(d);
    }
  }
  if (order.length < selected.size) {
    throw new DependencyCycleError([...selected.keys()].filter((id) => !order.includes(id)).sort());
  }
  return order;
}
