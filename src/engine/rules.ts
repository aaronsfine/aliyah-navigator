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
export const MAX_COMBINATIONS = 50_000;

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

interface Candidates {
  certain: boolean;
  /** Cannot be enumerated (e.g. a date not given). */
  unbounded: boolean;
  assignments: Assignment[];
}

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
// Candidates per question

/** Every valid answer to a multi question: any non-empty set of normal options, or one exclusive option alone. */
export function allMultiAnswers(q: Question): string[][] {
  const options = q.options ?? [];
  const normal = options.filter((o) => !o.exclusive).map((o) => o.value);
  const out: string[][] = [];
  for (let mask = 1; mask < 1 << normal.length; mask++) {
    out.push(normal.filter((_, i) => mask & (1 << i)));
  }
  for (const o of options.filter((x) => x.exclusive)) out.push([o.value]);
  return out;
}

function candidatesFor(q: Question, thresholds: Set<number>, ctx: EvalContext): Candidates {
  const one = (a: Assignment): Candidates => ({ certain: true, unbounded: false, assignments: [a] });
  const many = (assignments: Assignment[]): Candidates => ({
    certain: assignments.length <= 1,
    unbounded: false,
    assignments,
  });
  const ageVar = q.age_var;

  if (ctx.hidden.has(q.id)) {
    if (q.type === "multi") return one({ [q.id]: [] });
    if (q.type === "year_list") return one({ [q.id]: [], ...(ageVar ? { [ageVar]: [] } : {}) });
    return one({ [q.id]: null, ...(ageVar ? { [ageVar]: null } : {}) });
  }

  const answer: AnswerValue = ctx.answers[q.id] ?? null;
  switch (q.type) {
    case "boolean":
      return answer === null ? many([{ [q.id]: true }, { [q.id]: false }]) : one({ [q.id]: answer });

    case "date":
      return answer === null
        ? { certain: false, unbounded: true, assignments: [{ [q.id]: null }] }
        : one({ [q.id]: answer });

    case "single": {
      const options = q.options ?? [];
      const chosen = options.find((o) => o.value === answer);
      if (chosen && !chosen.unknown) return one({ [q.id]: answer });
      return many(options.filter((o) => !o.unknown).map((o) => ({ [q.id]: o.value })));
    }

    case "multi":
      return answer === null ? many(allMultiAnswers(q).map((v) => ({ [q.id]: v }))) : one({ [q.id]: answer });

    case "year": {
      const people = peopleFor(answer as number | null, thresholds, ctx.ageReferenceDate);
      return many(people.map((p) => ({ [q.id]: p.year, ...(ageVar ? { [ageVar]: p.age } : {}) })));
    }

    case "year_list": {
      const toAssignment = (ps: Person[]): Assignment => ({
        [q.id]: ps.map((p) => p.year),
        ...(ageVar ? { [ageVar]: ps.map((p) => p.age) } : {}),
      });
      if (answer === null) {
        // Skipped: try no children, and 1..N children with any candidate birth years.
        const pool = candidatePeople(thresholds, ctx.ageReferenceDate);
        const lists: Person[][] = [];
        for (let n = 0; n <= MAX_ENUM_LIST_ENTRIES; n++) lists.push(...multisets(pool, n));
        return many(lists.map(toAssignment));
      }
      const entries = answer as (number | null)[];
      const known = entries.filter((y): y is number => y !== null);
      const missing = entries.length - known.length;
      const knownOptions = product(known.map((y) => peopleFor(y, thresholds, ctx.ageReferenceDate)));
      const missingOptions = multisets(candidatePeople(thresholds, ctx.ageReferenceDate), missing);
      const lists = knownOptions.flatMap((k) => missingOptions.map((m) => [...k, ...m]));
      return many(lists.map(toAssignment));
    }
  }
}

// ---------------------------------------------------------------------------
// Evaluation

function truthy(rule: JsonLogicRule, data: Assignment): boolean {
  return jsonLogic.truthy(jsonLogic.apply(rule as never, data));
}

/** Evaluates a rule against answers that may be skipped or uncertain. */
export function evaluateRule(rule: JsonLogicRule | undefined, ctx: EvalContext): RuleResult {
  if (rule === undefined || rule === true) return { result: "yes", uncertain: [] };
  if (rule === false) return { result: "no", uncertain: [] };
  if (containsTodo(rule)) return { result: "maybe", reason: "placeholder", uncertain: [] };

  const thresholds = numericLiterals(rule);
  const refs = [...referencedQuestionIds(rule, ctx.vars)].filter((id) => ctx.questions.has(id)).sort();
  const perQuestion = refs.map((id) => ({ id, c: candidatesFor(ctx.questions.get(id)!, thresholds, ctx) }));
  const uncertain = perQuestion.filter((p) => !p.c.certain).map((p) => p.id);

  if (perQuestion.some((p) => p.c.unbounded)) return { result: "maybe", reason: "unknown_answers", uncertain };
  const total = perQuestion.reduce((n, p) => n * p.c.assignments.length, 1);
  if (total > MAX_COMBINATIONS) return { result: "maybe", reason: "too_many_combinations", uncertain };

  let sawTrue = false;
  let sawFalse = false;
  // Odometer over the candidate lists, stopping as soon as both outcomes are seen.
  const idx = perQuestion.map(() => 0);
  try {
    for (;;) {
      const data: Assignment = {};
      perQuestion.forEach((p, i) => Object.assign(data, p.c.assignments[idx[i]]));
      if (truthy(rule, data)) sawTrue = true;
      else sawFalse = true;
      if (sawTrue && sawFalse) break;
      let i = idx.length - 1;
      while (i >= 0 && ++idx[i] === perQuestion[i].c.assignments.length) idx[i--] = 0;
      if (i < 0) break;
    }
  } catch (e) {
    return { result: "maybe", reason: "rule_error", uncertain, error: (e as Error).message };
  }

  if (sawTrue && sawFalse) return { result: "maybe", reason: "unknown_answers", uncertain };
  return { result: sawTrue ? "yes" : "no", uncertain: [] };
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
