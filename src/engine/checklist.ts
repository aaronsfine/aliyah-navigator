// buildChecklist: answers in, ordered and grouped checklist out. Pure and deterministic:
// "today" is an input, nothing reads the clock, nothing leaves the browser.

import { isIsoDate, validateAnswers, type AnswerProblem } from "../content/answers";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import type { AgeBase, AgeOn, Answers, Localized, Question, Task } from "../content/types";
import { addDays, dateInPeriod, daysBetween, yearOf } from "./dates";
import { evaluateRule, hiddenQuestions, makeContext, type EvalContext, type MaybeReason, type RuleResult, type Tri } from "./rules";
import {
  DependencyCycleError,
  orderTasks,
  phaseOf,
  PHASES,
  placeTasks,
  prerequisites,
  PRIORITY_RANK,
  UNKNOWN_PRIORITY_RANK,
  type Phase,
  type UnplacedReason,
  type Window,
} from "./schedule";

export interface EngineContent {
  questions: Question[];
  tasks: Task[];
}

export interface ChecklistInput {
  answers: Answers;
  /** Today's date, YYYY-MM-DD. Used for overdue flags, birth-year checks, and ages when arrival is unknown. */
  today: string;
  /** Tasks the user has checked off, with the date done. Tasks timed from them use that date. */
  completed?: Record<string, string>;
}

export interface ChecklistNote {
  text: Localized;
  status: "applies" | "maybe";
  /** About the sources (a disagreement, a gap): shown under "Source notes". */
  sourceNote?: true;
  /** The note in one plain sentence, for the top of a shortened step (Task.brief). */
  warning?: Localized;
  /** What the note adds to a short version's Do this (task notes_if[].step). */
  step?: Localized;
}

/** Which date a task's ages were computed on, and whether a fallback was needed. */
export interface AgeReference {
  ageOn: AgeOn;
  ageReferenceDate: string;
  /**
   * arrival_unknown: no arrival date, today stands in for it.
   * window_start_unknown: the task's window can't be placed; the arrival date (or today) was used.
   */
  ageReferenceFallback?: "arrival_unknown" | "window_start_unknown";
}

export interface ChecklistItem extends AgeReference {
  task: Task;
  /** How well the task's facts are confirmed; the UI shows this as a badge. */
  verification: Task["verification"];
  /** "maybe" = might apply: it depends on answers that were skipped or uncertain, or on unfinished content. */
  status: "applies" | "maybe";
  maybeReason?: MaybeReason;
  /** Questions whose answers would settle a "maybe". */
  uncertainQuestions: string[];
  phase: Phase;
  window: Window | null;
  unplaced?: UnplacedReason;
  /** null while the content still has a TODO here. false for "whenever" steps. */
  hardDeadline: boolean | null;
  /** timing.anchor "whenever": when the step applies, shown instead of dates. */
  trigger?: Localized;
  /** The window's dates are an estimate (e.g. last year's dates); what they are based on. */
  dateEstimate?: Localized;
  completedOn: string | null;
  /** The window has closed and the task is not checked off. */
  overdue: boolean;
  notes: ChecklistNote[];
  /** Prerequisites on this checklist (requires + timing anchor). */
  after: string[];
}

export interface Checklist {
  arrivalDate: string | null;
  /** Ages are computed on this date: the arrival date if known, otherwise today. */
  ageReferenceDate: string;
  /** All items, prerequisites first. */
  items: ChecklistItem[];
  /** Non-empty phases in PHASES order, items in checklist order. */
  groups: { phase: Phase; items: ChecklistItem[] }[];
  /** Tasks that do not apply. */
  notApplicable: string[];
  /** The same tasks, with the date their ages were computed on (for explanations). */
  excluded: ({ task: Task } & AgeReference)[];
  /** Questions hidden by show_if (their answers count as "not applicable"). */
  hiddenQuestions: string[];
  /** Documents needed by the tasks on the checklist, with the tasks that need them. */
  documents: { id: string; taskIds: string[] }[];
  /** Content problems noticed while building, e.g. a prerequisite scheduled after its dependent. */
  warnings: string[];
}

/** Day of a 365-day year on which 29 February falls in a leap year (1 January = 0). */
const LEAP_DAY_OF_YEAR = 59;
const isLeapYear = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
/** A yearly step (timing.repeat) shows at most this many years: the latest ones. */
export const YEARLY_ITEMS = 4;
/** The same for a step without a legal deadline: the last season and the next one (older ones can't be acted on). */
export const YEARLY_ITEMS_SUGGESTED = 2;

/** A yearly task's first due date by the calendar alone, before timing.first_due. Null for other tasks. */
function calendarFirst(task: Task, arrivalDate: string): string | null {
  const fd = task.timing.fixed_date;
  if (task.timing.repeat !== "yearly" || typeof fd !== "object" || fd === null) return null;
  return dateInPeriod(arrivalDate, fd.month_day, fd.year_starts, fd.years_ahead);
}

/**
 * The due date a yearly task starts from: its first one for this arrival date. With timing.first_due,
 * the first one of a year in which that task was done by the given day; while it isn't done, arrival
 * stands in for it (the earliest it could be), so a deadline is never dropped on a guess. Null for other tasks.
 */
export function firstYearly(task: Task, arrivalDate: string, completed: Record<string, string> = {}): string | null {
  const first = calendarFirst(task, arrivalDate);
  const rule = task.timing.first_due;
  if (!first || !rule) return first;
  const done = completed[rule.task] ?? arrivalDate;
  let year = Math.max(yearOf(first), yearOf(done));
  if (year === yearOf(done) && done.slice(5) > rule.by) year++;
  return `${year}${first.slice(4)}`;
}

/**
 * Task.arrives_between: whether this arrival falls in that part of the year. Also "no" once the period
 * has ended (after `to` of the arrival year), unless the step was done. "maybe" while arrival is unknown.
 */
function arrivalFits(task: Task, arrivalDate: string | null, today: string, done: boolean): Tri {
  const p = task.arrives_between;
  if (!p) return "yes";
  if (!arrivalDate) return "maybe";
  const md = arrivalDate.slice(5);
  if (md < p.from || md > p.to) return "no";
  return done || today <= `${arrivalDate.slice(0, 4)}-${p.to}` ? "yes" : "no";
}

export class InvalidAnswersError extends Error {
  constructor(public readonly problems: AnswerProblem[]) {
    super(`invalid answers: ${problems.map((p) => `${p.questionId}: ${p.message}`).join("; ")}`);
  }
}

const toStatus = (r: RuleResult) => (r.result === "yes" ? "applies" : "maybe");

export function buildChecklist(content: EngineContent, input: ChecklistInput): Checklist {
  const { answers, today } = input;
  const completed = input.completed ?? {};
  if (!isIsoDate(today)) throw new Error(`today must be a date (YYYY-MM-DD), got ${JSON.stringify(today)}`);

  const problems = validateAnswers(content.questions, answers, { today });
  const taskIds = new Set(content.tasks.map((t) => t.id));
  const birthdayIds = new Set(content.tasks.filter((t) => t.timing.anchor === "birthday").map((t) => t.id));
  const yearlyIds = new Set(content.tasks.filter((t) => t.timing.repeat === "yearly").map((t) => t.id));
  // A yearly step's items are <task>@<year>; the plain id is its item while arrival is unknown
  // (and was its only item before yearly steps existed: such a date counts for the first year).
  const isItemId = (id: string) => {
    const m = /^(.+)@(\d{4}|unknown)$/.exec(id);
    if (m) return birthdayIds.has(m[1]!) || (yearlyIds.has(m[1]!) && m[2] !== "unknown");
    return taskIds.has(id) && !birthdayIds.has(id);
  };
  for (const [id, date] of Object.entries(completed)) {
    if (!isItemId(id)) problems.push({ questionId: `completed.${id}`, message: "unknown task id" });
    else if (!isIsoDate(date)) problems.push({ questionId: `completed.${id}`, message: `not a date: ${JSON.stringify(date)}` });
  }
  if (problems.length) throw new InvalidAnswersError(problems);

  const arrivalRaw = answers[ARRIVAL_QUESTION_ID];
  const arrivalDate = typeof arrivalRaw === "string" ? arrivalRaw : null;
  // Ages on arrival; when arrival isn't decided, today stands in for it.
  const ageReferenceDate = arrivalDate ?? today;
  const arrivalFallback = arrivalDate ? {} : { ageReferenceFallback: "arrival_unknown" as const };

  // 1. Selection. Tasks are decided anchors-first, because a task with age_on: window_start
  //    needs its window, which depends on whether (and when) its anchor task applies.
  const hidden = hiddenQuestions(content.questions, answers, ageReferenceDate);
  const contexts = new Map<string, EvalContext>();
  const contextOn = (date: string) => {
    let c = contexts.get(date);
    if (!c) contexts.set(date, (c = makeContext(content.questions, answers, date, hidden)));
    return c;
  };
  const selected = new Map<string, Task>();
  const results = new Map<string, RuleResult>();
  const ageRefs = new Map<string, AgeReference>();

  const ageReferenceFor = (task: Task): AgeReference => {
    const ageOn: AgeOn = task.age_on ?? "arrival";
    if (typeof ageOn === "object") {
      const base = baseReferenceFor(task, ageOn.base ?? "arrival");
      const date = dateInPeriod(base.ageReferenceDate, ageOn.month_day, ageOn.year_starts, ageOn.years_ahead);
      return { ...base, ageOn, ageReferenceDate: date };
    }
    return baseReferenceFor(task, ageOn);
  };
  const baseReferenceFor = (task: Task, ageOn: AgeBase): AgeReference => {
    if (ageOn === "today") return { ageOn, ageReferenceDate: today };
    if (ageOn === "arrival") return { ageOn, ageReferenceDate, ...arrivalFallback };
    // window_start: place this task as if it applied (its anchors are already decided).
    const p = placeTasks({ selected: new Map([...selected, [task.id, task]]), arrivalDate, completed }).get(task.id)!;
    if (p.window?.fromDate) return { ageOn, ageReferenceDate: p.window.fromDate };
    if (p.window?.fromDay != null) return { ageOn, ageReferenceDate: addDays(ageReferenceDate, p.window.fromDay), ...arrivalFallback };
    return { ageOn, ageReferenceDate, ageReferenceFallback: "window_start_unknown" };
  };

  for (const task of anchorsFirst(content.tasks)) {
    const ref = ageReferenceFor(task);
    let r = evaluateRule(task.applies_if, contextOn(ref.ageReferenceDate));
    const fits = arrivalFits(task, arrivalDate, today, task.id in completed);
    if (fits === "no") r = { result: "no", uncertain: [] };
    else if (fits === "maybe" && r.result !== "no") {
      r = { ...r, result: "maybe", reason: r.reason ?? "unknown_answers", uncertain: [...new Set([...r.uncertain, ARRIVAL_QUESTION_ID])].sort() };
    }
    ageRefs.set(task.id, ref);
    if (r.result !== "no") {
      selected.set(task.id, task);
      results.set(task.id, r);
    }
  }

  /** Tasks that apply or might (yearly ones are decided again, year by year, in 1b2). */
  const onList = new Set(selected.keys());

  // 1b. Birthday tasks become one item per birth year (id `<task>@<year>`), each a fixed-date
  //     task from 1 January of the year that person reaches the age. People who reach it before
  //     the age-reference year are left out. An unknown birth year gives one undated item
  //     (`<task>@unknown`) that might apply. Offsets count days of a 365-day year (29 February
  //     is skipped, so { from: 0, to: 364 } is always 1 January to 31 December). Bounded by the
  //     year_list answer's size limit.
  for (const [id, task] of [...selected]) {
    const b = task.timing.birthday;
    if (task.timing.anchor !== "birthday" || !b) continue;
    selected.delete(id);
    const raw = answers[b.question];
    const list: (number | null)[] = Array.isArray(raw) ? (raw as (number | null)[]) : [null];
    const refYear = yearOf(ageReferenceDate);
    const years = [...new Set(list.filter((y): y is number => typeof y === "number"))]
      .filter((y) => y + b.age > refYear)
      .sort((x, y) => x - y);
    const base = results.get(id)!;
    const add = (key: string, label: string, timing: Task["timing"], r: RuleResult) => {
      const iid = `${id}@${key}`;
      selected.set(iid, { ...task, id: iid, title: { ...task.title, en: `${task.title.en} (${label})` }, timing });
      results.set(iid, r);
      ageRefs.set(iid, ageRefs.get(id)!);
    };
    for (const y of years) {
      const { birthday: _, ...timing } = task.timing;
      const year = y + b.age;
      const { from, to } = timing.offset_days!;
      const shift = (d: number | string) =>
        typeof d === "number" && isLeapYear(year) && d >= LEAP_DAY_OF_YEAR ? d + 1 : d;
      const offset_days = { from: shift(from), to: shift(to) } as Task["timing"]["offset_days"];
      add(String(y), `born ${y}`, { ...timing, anchor: "fixed_date", fixed_date: `${year}-01-01`, offset_days }, base);
    }
    if (list.some((y) => y === null)) {
      const uncertain = base.uncertain.includes(b.question) ? base.uncertain : [...base.uncertain, b.question];
      add("unknown", "birth year not given", task.timing, { result: "maybe", reason: "unknown_answers", uncertain });
    }
  }

  // 1b2. Yearly tasks (timing.repeat "yearly", owner decision 2026-12-13) become one item per year
  //      (id `<task>@<year of the due date>`), each a fixed-date task: from the first date after
  //      arrival (as fixed_date gives it) up to and including the first one whose window has not
  //      ended by today (or by arrival, if that is later); at most YEARLY_ITEMS, the latest
  //      (YEARLY_ITEMS_SUGGESTED without a legal deadline). A calendar age_on counted from arrival
  //      moves with the year, so each year is decided on that year's ages; years the rule excludes are
  //      left out. timing.first_due can move the first year on (firstYearly). With arrival unknown the task stays one undated item. A date stored under the plain id (before yearly steps) counts for the first
  //      year shown only if that is the first year after arrival.
  const doneFirst = new Map<string, string>();
  for (const task of content.tasks) {
    const id = task.id;
    const first = arrivalDate ? firstYearly(task, arrivalDate, completed) : null;
    if (!first || !arrivalDate) continue;
    selected.delete(id);
    onList.delete(id);
    const firstRef = ageRefs.get(id)!;
    const moves = typeof task.age_on === "object" && (task.age_on.base ?? "arrival") === "arrival";
    // Offsets are written for a common year; they are kept as calendar days, so a window that opens
    // on 1 January in a common year opens on 1 January in a leap year too.
    const md = first.slice(4);
    const onCalendar = (off: number | string) => {
      if (typeof off !== "number") return () => off;
      const ref = addDays(`2027${md}`, off); // 2027: a common year
      const yearShift = yearOf(ref) - 2027;
      return (y: number) => daysBetween(`${y}${md}`, `${y + yearShift}${ref.slice(4)}`);
    };
    const fromOf = onCalendar(task.timing.offset_days!.from);
    const toOf = onCalendar(task.timing.offset_days!.to);
    const end = (d: string) => {
      const to = toOf(yearOf(d));
      return typeof to === "number" ? addDays(d, to) : d;
    };
    const firstYear = yearOf(first);
    const ageYear = yearOf(calendarFirst(task, arrivalDate)!); // the year firstRef's ages belong to
    const dates: string[] = [];
    for (let y = firstYear; y <= firstYear + 200; y++) {
      const d = `${y}${first.slice(4)}`;
      dates.push(d);
      if (end(d) >= today && end(d) >= arrivalDate) break;
    }
    const shown = dates.slice(task.timing.hard_deadline === false ? -YEARLY_ITEMS_SUGGESTED : -YEARLY_ITEMS);
    for (const d of shown) {
      const iid = `${id}@${d.slice(0, 4)}`;
      const y = yearOf(d);
      const ref = firstRef.ageReferenceDate;
      const ageRef = moves ? { ...firstRef, ageReferenceDate: `${yearOf(ref) + y - ageYear}${ref.slice(4)}` } : firstRef;
      const r = evaluateRule(task.applies_if, contextOn(ageRef.ageReferenceDate));
      if (r.result === "no") continue;
      onList.add(id);
      const due = `(due ${y})`;
      const offset_days = { from: fromOf(y), to: toOf(y) } as Task["timing"]["offset_days"];
      selected.set(iid, {
        ...task,
        id: iid,
        title: { ...task.title, en: `${task.title.en} ${due}` },
        ...(task.brief ? { brief: { ...task.brief, title: { ...task.brief.title, en: `${task.brief.title.en} ${due}` } } } : {}),
        timing: { ...task.timing, fixed_date: d, offset_days },
      });
      results.set(iid, r);
      ageRefs.set(iid, ageRef);
    }
    if (completed[id] && shown[0] === first) doneFirst.set(`${id}@${first.slice(0, 4)}`, completed[id]!);
  }

  const notApplicable = content.tasks.filter((t) => !onList.has(t.id)).map((t) => t.id);

  // 1c. Priority: the first priority_if rule that certainly holds replaces the task's priority
  //     (e.g. "optional" for ages that are not drafted). A rule that only might hold leaves it.
  for (const [id, task] of [...selected]) {
    for (const pi of task.priority_if ?? []) {
      if (evaluateRule(pi.when, contextOn(ageRefs.get(id)!.ageReferenceDate)).result === "yes") {
        selected.set(id, { ...task, priority: pi.priority });
        break;
      }
    }
  }

  // 2. Timing and order.
  const placements = placeTasks({ selected, arrivalDate, completed });
  const order = orderTasks(selected, placements);

  // 3. Items.
  const items: ChecklistItem[] = order.map((id) => {
    const task = selected.get(id)!;
    const r = results.get(id)!;
    const p = placements.get(id)!;
    // A "whenever" step is never done (it comes up again): a stored date for it is ignored.
    const completedOn = p.whenever ? null : (completed[id] ?? doneFirst.get(id) ?? null);
    const notes: ChecklistNote[] = [];
    for (const n of task.notes_if ?? []) {
      const nr = evaluateRule(n.when, contextOn(ageRefs.get(id)!.ageReferenceDate));
      if (nr.result !== "no") notes.push({ text: n.text, status: toStatus(nr), ...(n.source_note ? { sourceNote: true as const } : {}), ...(n.warning ? { warning: n.warning } : {}), ...(n.step ? { step: n.step } : {}) });
    }
    return {
      task,
      ...ageRefs.get(id)!,
      verification: task.verification,
      status: toStatus(r),
      ...(r.reason ? { maybeReason: r.reason } : {}),
      uncertainQuestions: r.uncertain,
      phase: phaseOf(p, task.priority),
      window: p.window,
      ...(p.unplaced ? { unplaced: p.unplaced } : {}),
      hardDeadline: p.whenever ? false : typeof task.timing.hard_deadline === "boolean" ? task.timing.hard_deadline : null,
      ...(p.whenever && task.timing.trigger ? { trigger: task.timing.trigger } : {}),
      ...(task.timing.estimate ? { dateEstimate: task.timing.estimate } : {}),
      completedOn,
      overdue: !completedOn && p.window?.toDate != null && p.window.toDate < today,
      notes,
      after: prerequisites(task, selected),
    };
  });

  // 4. Groups, documents, warnings.
  const phaseIndex = (ph: Phase) => PHASES.findIndex((x) => x.id === ph);
  // B1.1: within each phase, by start date, then essential first (stable: otherwise checklist order).
  const groups = PHASES.map((ph) => ({ phase: ph.id as Phase, items: items.filter((i) => i.phase === ph.id).sort(byStartThenPriority) }))
    .filter((g) => g.items.length);

  const docs = new Map<string, string[]>();
  for (const i of items) for (const d of i.task.documents) docs.set(d, [...(docs.get(d) ?? []), i.task.id]);

  const warnings: string[] = [];
  const byId = new Map(items.map((i) => [i.task.id, i]));
  for (const i of items) {
    for (const pre of i.after) {
      const p = byId.get(pre)!;
      const undated = (ph: Phase) => ph === "unplaced" || ph === "whenever";
      if (!undated(i.phase) && !undated(p.phase) && phaseIndex(p.phase) > phaseIndex(i.phase)) {
        warnings.push(`"${i.task.id}" (${i.phase}) needs "${pre}" first, but "${pre}" is scheduled later (${p.phase})`);
      }
    }
  }

  return {
    arrivalDate,
    ageReferenceDate,
    items,
    groups,
    notApplicable,
    excluded: notApplicable.map((id) => ({ task: content.tasks.find((t) => t.id === id)!, ...ageRefs.get(id)! })),
    hiddenQuestions: [...hidden].sort(),
    documents: [...docs].map(([id, ids]) => ({ id, taskIds: ids })).sort((a, b) => a.id.localeCompare(b.id)),
    warnings,
  };
}

/**
 * Display order inside a section: the window's start (date when both have one, otherwise days
 * from arrival; unknown last), then priority (essential first). Array.sort is stable, so ties
 * keep checklist order.
 */
export function byStartThenPriority(a: ChecklistItem, b: ChecklistItem): number {
  const wa = a.window;
  const wb = b.window;
  let c = 0;
  if (wa?.fromDate && wb?.fromDate) c = wa.fromDate < wb.fromDate ? -1 : wa.fromDate > wb.fromDate ? 1 : 0;
  else if (wa?.fromDay != null && wb?.fromDay != null) c = wa.fromDay - wb.fromDay;
  else c = Number(!(wa?.fromDate || wa?.fromDay != null)) - Number(!(wb?.fromDate || wb?.fromDay != null));
  const rank = (i: ChecklistItem) => PRIORITY_RANK[i.task.priority] ?? UNKNOWN_PRIORITY_RANK;
  return c || rank(a) - rank(b);
}

/** Tasks ordered so that a task's timing anchor comes before it. Throws on an anchor cycle. */
function anchorsFirst(tasks: Task[]): Task[] {
  const byId = new Map(tasks.map((t) => [t.id, t]));
  const out: Task[] = [];
  const state = new Map<string, "visiting" | "done">();
  const visit = (t: Task, path: string[]) => {
    const s = state.get(t.id);
    if (s === "done") return;
    if (s === "visiting") throw new DependencyCycleError([...path.slice(path.indexOf(t.id)), t.id]);
    state.set(t.id, "visiting");
    const anchor = t.timing.anchor.startsWith("task:") ? byId.get(t.timing.anchor.slice("task:".length)) : undefined;
    if (anchor) visit(anchor, [...path, t.id]);
    state.set(t.id, "done");
    out.push(t);
  };
  for (const t of tasks) visit(t, []);
  return out;
}
