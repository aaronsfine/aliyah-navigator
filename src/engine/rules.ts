// Three-valued rule evaluation: "yes", "no" or "maybe".
//
// json-logic-js only knows true/false and coerces null to 0 (so `null < 18` is true).
// A skipped or uncertain answer must therefore never be fed to a rule as null. Instead,
// every answer a rule depends on is expanded into the values it could really be:
//   - answered questions: the answer itself (one candidate);
//   - skipped questions: every valid answer (both booleans, each option, every allowed
//     combination of multi options, a spread of birth years around the rule's thresholds);
//   - "not sure" options (option.unknown): every other option;
//   - a known birth year: both possible ages (the birthday may or may not have passed);
//   - questions hidden by show_if: not applicable, one fixed candidate.
// The rule is evaluated on every combination. All true -> "yes"; all false -> "no";
// otherwise "maybe" (the task "might apply"). A skipped answer can therefore never
// silently drop a task.
//
// Birth-year candidates cover every integer threshold in the rule (t-1, t, t+1, plus the
// extremes), which is exact for comparisons of ages / birth years against constants.
// A skipped list of children is expanded to 0..MAX_ENUM_LIST_ENTRIES children.

import jsonLogic from "json-logic-js";
import { MAX_AGE_YEARS } from "../content/answers";
import { isTodo, referencedQuestionIds, ruleVars, type RuleVar } from "../content/jsonlogic-check";
import type { AnswerValue, Answers, JsonLogicRule, Question } from "../content/types";
import { isLastDayOfYear, yearOf } from "./dates";

/** Most children tried when the children question was skipped. */
export const MAX_ENUM_LIST_ENTRIES = 4;
/** Most answer combinations tried for one rule before giving up with "maybe". */
export const MAX_COMBINATIONS = 20_000;

export type Tri = "yes" | "no" | "maybe";

export type MaybeReason =
  | "unknown_answers" // depends on answers that were skipped, "not sure", or a birth year near a threshold
  | "placeholder" // the rule still contains a TODO
  | "too_many_combinations" // too many unknown answers to check every combination
  | "rule_error"; // the rule threw while being evaluated (a content bug)

export interface RuleResult {
  result: Tri;
  /** Set when result is "maybe". */
  reason?: MaybeReason;
  /** Questions whose answer is not certain and that the rule depends on. */
  uncertain: string[];
  /** Set when reason is "rule_error". */
  error?: string;
}

type Assignment = Record<string, unknown>;

export interface EvalContext {
  questions: Map<string, Question>;
  vars: Map<string, RuleVar>;
  answers: Answers;
  /** Questions hidden by show_if: their answers are "not applicable", not unknown. */
  hidden: Set<string>;
  /** Ages are computed on this date. */
  ageReferenceDate: string;
}

export function makeContext(
  questions: Question[],
  answers: Answers,
  ageReferenceDate: string,
  hidden: Set<string> = new Set(),
): EvalContext {
  return {
    questions: new Map(questions.map((q) => [q.id, q])),
    vars: ruleVars(questions),
    answers,
    hidden,
    ageReferenceDate,
  };
}

// ---------------------------------------------------------------------------
// Rule inspection

export function containsTodo(rule: unknown): boolean {
  if (isTodo(rule)) return true;
  if (Array.isArray(rule)) return rule.some(containsTodo);
  if (rule && typeof rule === "object") return Object.values(rule).some(containsTodo);
  return false;
}

function numericLiterals(rule: unknown, out: Set<number> = new Set()): Set<number> {
  if (typeof rule === "number" && Number.isInteger(rule)) out.add(rule);
  else if (Array.isArray(rule)) rule.forEach((r) => numericLiterals(r, out));
  else if (rule && typeof rule === "object") Object.values(rule).forEach((r) => numericLiterals(r, out));
  return out;
}

// ---------------------------------------------------------------------------
// Ages

/** The ages someone born in `birthYear` can have on `refDate` (one or two values). */
export function possibleAges(birthYear: number, refDate: string): number[] {
  const y = yearOf(refDate);
  const after = y - birthYear; // birthday already passed this year
  if (after <= 0 || isLastDayOfYear(refDate)) return [Math.max(0, after)];
  return [after - 1, after];
}

interface Person {
  year: number;
  age: number;
}

/** (birth year, age) pairs worth trying for an unknown birth year, given a rule's thresholds. */
function candidatePeople(thresholds: Set<number>, refDate: string): Person[] {
  const y = yearOf(refDate);
  const minYear = y - MAX_AGE_YEARS;
  const out = new Map<string, Person>();
  const addYear = (by: number) => {
    if (by < minYear || by > y) return;
    for (const age of possibleAges(by, refDate)) out.set(`${by}:${age}`, { year: by, age });
  };
  const addAge = (age: number) => {
    if (age < 0 || age > MAX_AGE_YEARS) return;
    for (const by of [y - age, y - age - 1]) {
      if (possibleAges(by, refDate).includes(age)) addYear(by);
    }
  };
  addAge(0);
  addAge(MAX_AGE_YEARS);
  for (const t of thresholds) {
    for (const v of [t - 1, t, t + 1]) {
      addAge(v); // t used as an age threshold
      addYear(v); // t used as a birth-year threshold
    }
  }
  return [...out.values()].sort((a, b) => a.year - b.year || a.age - b.age);
}

function peopleFor(by: number | null, thresholds: Set<number>, refDate: string): Person[] {
  if (by === null) return candidatePeople(thresholds, refDate);
  return possibleAges(by, refDate).map((age) => ({ year: by, age }));
}

/** All multisets of `size` items from `items` (order inside a list of children does not matter). */
function multisets<T>(items: T[], size: number, start = 0): T[][] {
  if (size === 0) return [[]];
  const out: T[][] = [];
  for (let i = start; i < items.length; i++) {
    for (const rest of multisets(items, size - 1, i)) out.push([items[i], ...rest]);
  }
  return out;
}

function product<T>(lists: T[][]): T[][] {
  return lists.reduce<T[][]>((acc, list) => acc.flatMap((prefix) => list.map((x) => [...prefix, x])), [[]]);
}

// ---------------------------------------------------------------------------
// Candidates per question. Each plan knows how many candidates it has *before* building
// them, so an oversized combination is refused without being generated.

/** Every valid answer to a multi question: any non-empty set of normal options, or one exclusive option alone. */
export function allMultiAnswers(q: Question): string[][] {
  const options = q.options ?? [];
  const normal = options.filter((o) => !o.exclusive).map((o) => o.value);
  const out: string[][] = [];
  for (let mask = 1; mask < 2 ** normal.length; mask++) {
    out.push(normal.filter((_, i) => Math.floor(mask / 2 ** i) % 2 === 1));
  }
  for (const o of options.filter((x) => x.exclusive)) out.push([o.value]);
  return out;
}

/** Number of multisets of `k` items drawn from `n` kinds: C(n+k-1, k). Approximate (float) when huge. */
function multisetCount(n: number, k: number): number {
  if (k === 0) return 1;
  if (n === 0) return 0;
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n + i - 1)) / i;
  return Math.round(c);
}

interface Plan {
  /** How many candidate assignments there are (computed without building them). */
  count: number;
  /** Cannot be enumerated (e.g. a date not given). */
  unbounded: boolean;
  build: () => Assignment[];
}

function planFor(q: Question, thresholds: Set<number>, ctx: EvalContext): Plan {
  const fixed = (a: Assignment): Plan => ({ count: 1, unbounded: false, build: () => [a] });
  const lazy = (count: number, build: () => Assignment[]): Plan => ({ count, unbounded: false, build });
  const ageVar = q.age_var;

  if (ctx.hidden.has(q.id)) {
    if (q.type === "multi") return fixed({ [q.id]: [] });
    if (q.type === "year_list") return fixed({ [q.id]: [], ...(ageVar ? { [ageVar]: [] } : {}) });
    return fixed({ [q.id]: null, ...(ageVar ? { [ageVar]: null } : {}) });
  }

  const answer: AnswerValue = ctx.answers[q.id] ?? null;
  switch (q.type) {
    case "boolean":
      return answer === null ? lazy(2, () => [{ [q.id]: true }, { [q.id]: false }]) : fixed({ [q.id]: answer });

    case "date":
      return answer === null ? { count: 1, unbounded: true, build: () => [{ [q.id]: null }] } : fixed({ [q.id]: answer });

    case "single": {
      const options = q.options ?? [];
      const chosen = options.find((o) => o.value === answer);
      if (chosen && !chosen.unknown) return fixed({ [q.id]: answer });
      const values = options.filter((o) => !o.unknown).map((o) => o.value);
      return lazy(values.length, () => values.map((v) => ({ [q.id]: v })));
    }

    case "multi": {
      if (answer !== null) return fixed({ [q.id]: answer });
      const options = q.options ?? [];
      const normal = options.filter((o) => !o.exclusive).length;
      return lazy(2 ** normal - 1 + (options.length - normal), () => allMultiAnswers(q).map((v) => ({ [q.id]: v })));
    }

    case "year": {
      const people = peopleFor(answer as number | null, thresholds, ctx.ageReferenceDate);
      return lazy(people.length, () => people.map((p) => ({ [q.id]: p.year, ...(ageVar ? { [ageVar]: p.age } : {}) })));
    }

    case "year_list": {
      const toAssignment = (ps: Person[]): Assignment => ({
        [q.id]: ps.map((p) => p.year),
        ...(ageVar ? { [ageVar]: ps.map((p) => p.age) } : {}),
      });
      const pool = candidatePeople(thresholds, ctx.ageReferenceDate);
      if (answer === null) {
        // Skipped: try no children, and 1..N children with any candidate birth years.
        let count = 0;
        for (let n = 0; n <= MAX_ENUM_LIST_ENTRIES; n++) count += multisetCount(pool.length, n);
        return lazy(count, () => {
          const lists: Person[][] = [];
          for (let n = 0; n <= MAX_ENUM_LIST_ENTRIES; n++) lists.push(...multisets(pool, n));
          return lists.map(toAssignment);
        });
      }
      const entries = answer as (number | null)[];
      const known = entries.filter((y): y is number => y !== null).map((y) => peopleFor(y, thresholds, ctx.ageReferenceDate));
      const missing = entries.length - known.length;
      const count = known.reduce((n, opts) => n * opts.length, 1) * multisetCount(pool.length, missing);
      return lazy(count, () => {
        const missingOptions = multisets(pool, missing);
        return product(known).flatMap((k) => missingOptions.map((m) => toAssignment([...k, ...m])));
      });
    }
  }
}

// ---------------------------------------------------------------------------
// Evaluation

function truthy(rule: JsonLogicRule, data: Assignment): boolean {
  return jsonLogic.truthy(jsonLogic.apply(rule as never, data));
}

/**
 * Exact evaluation by trying every combination of candidate answers. Returns undefined,
 * without building anything, when there are more than MAX_COMBINATIONS combinations.
 */
function enumerate(rule: JsonLogicRule, ctx: EvalContext): (RuleResult & { unbounded?: true }) | undefined {
  const thresholds = numericLiterals(rule);
  const refs = [...referencedQuestionIds(rule, ctx.vars)].filter((id) => ctx.questions.has(id)).sort();
  const plans = refs.map((id) => ({ id, plan: planFor(ctx.questions.get(id)!, thresholds, ctx) }));
  const uncertain = plans.filter((p) => p.plan.unbounded || p.plan.count > 1).map((p) => p.id);

  if (plans.some((p) => p.plan.unbounded)) return { result: "maybe", reason: "unknown_answers", uncertain, unbounded: true };
  const total = plans.reduce((n, p) => n * p.plan.count, 1);
  if (total > MAX_COMBINATIONS) return undefined;

  const lists = plans.map((p) => p.plan.build());
  let sawTrue = false;
  let sawFalse = false;
  // Odometer over the candidate lists, stopping as soon as both outcomes are seen.
  const idx = lists.map(() => 0);
  try {
    for (;;) {
      const data: Assignment = {};
      lists.forEach((list, i) => Object.assign(data, list[idx[i]]));
      if (truthy(rule, data)) sawTrue = true;
      else sawFalse = true;
      if (sawTrue && sawFalse) break;
      let i = idx.length - 1;
      while (i >= 0 && ++idx[i] === lists[i].length) idx[i--] = 0;
      if (i < 0) break;
    }
  } catch (e) {
    return { result: "maybe", reason: "rule_error", uncertain, error: (e as Error).message };
  }
  if (sawTrue && sawFalse) return { result: "maybe", reason: "unknown_answers", uncertain };
  return { result: sawTrue ? "yes" : "no", uncertain: [] };
}

const REASON_PRECEDENCE: MaybeReason[] = ["rule_error", "placeholder", "too_many_combinations", "unknown_answers"];

function combineMaybes(parts: RuleResult[]): RuleResult {
  const maybes = parts.filter((p) => p.result === "maybe");
  const reason = REASON_PRECEDENCE.find((r) => maybes.some((m) => m.reason === r))!;
  const error = maybes.find((m) => m.error)?.error;
  const uncertain = [...new Set(maybes.flatMap((m) => m.uncertain))].sort();
  return { result: "maybe", reason, uncertain, ...(error ? { error } : {}) };
}

/** The connective of a rule node ("and", "or", "!", "!!"), if it is one, with its operands. */
function connective(rule: JsonLogicRule): { op: "and" | "or" | "!" | "!!"; args: JsonLogicRule[] } | undefined {
  if (typeof rule !== "object" || rule === null || Array.isArray(rule) || Object.keys(rule).length !== 1) return undefined;
  const op = Object.keys(rule)[0];
  if (op !== "and" && op !== "or" && op !== "!" && op !== "!!") return undefined;
  const raw = (rule as Record<string, unknown>)[op];
  // json-logic: {"!": x} and {"!": [x]} are the same.
  const args = (Array.isArray(raw) ? raw : [raw]) as JsonLogicRule[];
  return { op, args: op === "!" || op === "!!" ? args.slice(0, 1) : args };
}

/**
 * Evaluates a rule against answers that may be skipped or uncertain.
 *
 * Bounded: at most MAX_COMBINATIONS combinations are evaluated per (sub)rule, and the count
 * is known before any candidate is built. When the whole rule is over the limit, or contains
 * a TODO, it is split at and / or / not and the parts are evaluated on their own (three-valued
 * logic): "no" AND anything is "no", "yes" OR anything is "yes". Splitting can only turn an
 * exact answer into "maybe", never the reverse, so a task is never wrongly dropped.
 */
export function evaluateRule(rule: JsonLogicRule | undefined, ctx: EvalContext): RuleResult {
  if (rule === undefined || rule === true) return { result: "yes", uncertain: [] };
  if (rule === false) return { result: "no", uncertain: [] };

  const todo = containsTodo(rule);
  const c = connective(rule);
  // An answer that can't be enumerated (a skipped date) makes the whole rule "maybe"; split at
  // and / or / not first, so that a part already decided ("no" AND ...) still settles it.
  let unboundedMaybe: RuleResult | undefined;
  if (!todo) {
    const exact = enumerate(rule, ctx);
    if (exact?.unbounded && c) {
      const { unbounded: _, ...maybe } = exact;
      unboundedMaybe = maybe;
    } else if (exact) {
      const { unbounded: _, ...rest } = exact;
      return rest;
    }
  }

  if (!c) {
    if (todo) return { result: "maybe", reason: "placeholder", uncertain: [] };
    const uncertain = [...referencedQuestionIds(rule, ctx.vars)]
      .filter((id) => ctx.questions.has(id) && planFor(ctx.questions.get(id)!, numericLiterals(rule), ctx).count !== 1)
      .sort();
    return { result: "maybe", reason: "too_many_combinations", uncertain };
  }

  const parts = c.args.map((a) => evaluateRule(a, ctx));
  if (c.op === "!" || c.op === "!!") {
    const p = parts[0] ?? { result: "no" as Tri, uncertain: [] };
    if (p.result === "maybe") return unboundedMaybe ?? p;
    const yes = (p.result === "yes") === (c.op === "!!");
    return { result: yes ? "yes" : "no", uncertain: [] };
  }
  const decisive: Tri = c.op === "and" ? "no" : "yes";
  if (parts.some((p) => p.result === decisive)) return { result: decisive, uncertain: [] };
  if (parts.every((p) => p.result !== "maybe")) return { result: c.op === "and" ? "yes" : "no", uncertain: [] };
  return unboundedMaybe ?? combineMaybes(parts);
}

/**
 * Which questions are shown, in order. A question is hidden only when its show_if is
 * certainly false; if it depends on unknown answers it is asked.
 */
export function hiddenQuestions(questions: Question[], answers: Answers, ageReferenceDate: string): Set<string> {
  const hidden = new Set<string>();
  const ctx = makeContext(questions, answers, ageReferenceDate, hidden);
  for (const q of [...questions].sort((a, b) => a.order - b.order)) {
    if (q.show_if !== undefined && evaluateRule(q.show_if, ctx).result === "no") hidden.add(q.id);
  }
  return hidden;
}
