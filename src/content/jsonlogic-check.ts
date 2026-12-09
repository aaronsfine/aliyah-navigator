// Static checks for JSON Logic rules. This does NOT evaluate rules (evaluation is
// done by json-logic-js in the engine); it only walks the rule tree to catch typos,
// references to unknown questions or option values, type mismatches, and
// combinations that can never be true, before content ships.

import type { Question } from "./types";

/** Operators supported by json-logic-js that content may use. `log` is excluded on purpose. */
export const ALLOWED_OPERATORS = new Set([
  "var",
  "if", "?:", "==", "===", "!=", "!==", "!", "!!", "or", "and",
  ">", ">=", "<", "<=",
  "max", "min", "+", "-", "*", "/", "%",
  "map", "filter", "reduce", "all", "none", "some",
  "merge", "in", "cat", "substr",
]);

/** Operators that test whether an answer is missing. The engine handles skipped answers itself. */
const SKIP_TEST_OPS = new Set(["missing", "missing_some"]);
const SKIP_HANDLED =
  "the engine handles skipped and 'not sure' answers itself (it tries every possible answer and marks the task 'might apply'); " +
  "write the rule for real answers only";

const ITERATION_OPS = new Set(["map", "filter", "reduce", "all", "none", "some"]);
const EQUALITY_OPS = new Set(["==", "===", "!=", "!=="]);
const ORDER_OPS = new Set(["<", "<=", ">", ">="]);

/** What a rule variable (or an iteration item) holds. */
export type ValueKind =
  | { kind: "boolean" }
  | { kind: "date" }
  | { kind: "option"; q: Question } // a single answer, or one item of a multi answer
  | { kind: "options"; q: Question } // a multi answer (array of option values)
  | { kind: "number"; what: string } // birth year or computed age, or one item of a list of them
  | { kind: "numbers"; what: string }; // year_list answer or its computed ages

export interface RuleVar {
  name: string;
  /** The question whose answer this variable is, or is derived from. */
  question: Question;
  value: ValueKind;
  /** A computed age (or list of ages), as opposed to an answer. */
  isAge: boolean;
}

/**
 * All variables a rule may reference: one per question (its answer), plus one derived
 * age variable per year / year_list question (named by its `age_var`).
 */
export function ruleVars(questions: Iterable<Question>): Map<string, RuleVar> {
  const out = new Map<string, RuleVar>();
  for (const q of questions) {
    const add = (name: string, value: ValueKind, isAge = false) => out.set(name, { name, question: q, value, isAge });
    switch (q.type) {
      case "boolean": add(q.id, { kind: "boolean" }); break;
      case "date": add(q.id, { kind: "date" }); break;
      case "single": add(q.id, { kind: "option", q }); break;
      case "multi": add(q.id, { kind: "options", q }); break;
      case "year":
        add(q.id, { kind: "number", what: `birth year (${q.id})` });
        if (q.age_var) add(q.age_var, { kind: "number", what: `age (${q.age_var}, from ${q.id})` }, true);
        break;
      case "year_list":
        add(q.id, { kind: "numbers", what: `birth years (${q.id})` });
        if (q.age_var) add(q.age_var, { kind: "numbers", what: `ages (${q.age_var}, from ${q.id})` }, true);
        break;
    }
  }
  return out;
}

export interface RuleProblem {
  path: string;
  message: string;
}

interface Ctx {
  vars: Map<string, RuleVar>;
  /** Inside an iteration callback? */
  inIteration: boolean;
  /** Kind of the iteration item ({"var": ""}), when known. */
  item: ValueKind | undefined;
  inReduce: boolean;
  problems: RuleProblem[];
}

function isPlainObject(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** A string starting with "TODO": a placeholder the content owner has not filled in. */
export function isTodo(x: unknown): x is string {
  return typeof x === "string" && x.startsWith("TODO");
}

/** Returns the variable name of a {"var": ...} node, or undefined if not a var node. */
function varName(node: unknown): string | undefined {
  if (!isPlainObject(node) || Object.keys(node).length !== 1 || !("var" in node)) return undefined;
  const arg = node.var;
  const name = Array.isArray(arg) ? arg[0] : arg;
  if (name === undefined || name === null) return "";
  return String(name);
}

function isLiteral(x: unknown): x is string | number | boolean | null {
  return x === null || ["string", "number", "boolean"].includes(typeof x);
}

/** Collects every variable name referenced by a rule (top-level var names only, not iteration items). */
export function referencedVarNames(rule: unknown): Set<string> {
  const out = new Set<string>();
  const walk = (node: unknown, inCallback: boolean) => {
    if (Array.isArray(node)) return node.forEach((n) => walk(n, inCallback));
    if (!isPlainObject(node)) return;
    for (const [op, raw] of Object.entries(node)) {
      const args = Array.isArray(raw) ? raw : [raw];
      if (op === "var") {
        const name = varName(node);
        if (!inCallback && name) out.add(name.split(".")[0]);
        continue;
      }
      if (op === "missing" || op === "missing_some") {
        const names = op === "missing_some" ? args[1] : args;
        if (Array.isArray(names)) names.forEach((n) => typeof n === "string" && out.add(n.split(".")[0]));
        continue;
      }
      if (ITERATION_OPS.has(op)) {
        walk(args[0], inCallback);
        args.slice(1).forEach((a) => walk(a, true));
        continue;
      }
      args.forEach((a) => walk(a, inCallback));
    }
  };
  walk(rule, false);
  return out;
}

/** True if a rule uses a computed age variable. */
export function usesAge(rule: unknown, vars: Map<string, RuleVar>): boolean {
  return [...referencedVarNames(rule)].some((n) => vars.get(n)?.isAge);
}

/** Question ids a rule depends on, directly or through a derived variable such as an age. */
export function referencedQuestionIds(rule: unknown, vars: Map<string, RuleVar>): Set<string> {
  const out = new Set<string>();
  for (const name of referencedVarNames(rule)) {
    const v = vars.get(name);
    out.add(v ? v.question.id : name);
  }
  return out;
}

function checkVar(node: Record<string, unknown>, path: string, ctx: Ctx) {
  const name = varName(node) ?? "";
  if (ctx.inIteration) {
    const ok = name === "" || (ctx.inReduce && (name === "current" || name === "accumulator"));
    if (!ok) {
      ctx.problems.push({
        path,
        message: `var "${name}" inside an iteration refers to item fields, but answers are plain values; use {"var": ""}`,
      });
    }
    return;
  }
  if (name === "") {
    ctx.problems.push({ path, message: `empty var outside an iteration refers to all answers; name a question id` });
    return;
  }
  if (!ctx.vars.has(name.split(".")[0])) {
    ctx.problems.push({ path, message: `var "${name}" does not refer to a known question id or age variable` });
  }
}

/** If `node` is a var (or the iteration item), returns what it holds. */
function kindOf(node: unknown, ctx: Ctx): { value: ValueKind; isItem: boolean } | undefined {
  const name = varName(node);
  if (name === undefined) return undefined;
  if (name === "" && ctx.inIteration) return ctx.item ? { value: ctx.item, isItem: true } : undefined;
  const v = ctx.vars.get(name);
  return v ? { value: v.value, isItem: false } : undefined;
}

function describe(k: ValueKind): string {
  switch (k.kind) {
    case "option": return `question "${k.q.id}"`;
    case "options": return `question "${k.q.id}"`;
    case "number": case "numbers": return k.what;
    default: return k.kind;
  }
}

function checkLiteralAgainst(k: ValueKind, literal: unknown, path: string, ctx: Ctx) {
  if (literal === null) {
    ctx.problems.push({ path, message: `compares with null to test for a skipped answer; ${SKIP_HANDLED}` });
    return;
  }
  if (isTodo(literal)) return; // placeholder for a value the content owner fills in
  switch (k.kind) {
    case "boolean":
      if (typeof literal !== "boolean") {
        ctx.problems.push({ path, message: `boolean answer compared with ${JSON.stringify(literal)}` });
      }
      return;
    case "option": {
      const values = (k.q.options ?? []).map((o) => o.value);
      if (typeof literal !== "string" || !values.includes(literal)) {
        ctx.problems.push({
          path,
          message: `${JSON.stringify(literal)} is not an option of question "${k.q.id}" (options: ${values.join(", ")})`,
        });
      } else if (k.q.options?.find((o) => o.value === literal)?.unknown) {
        ctx.problems.push({ path, message: `"${literal}" in question "${k.q.id}" means "I don't know"; ${SKIP_HANDLED}` });
      }
      return;
    }
    case "number":
      if (typeof literal !== "number" || !Number.isFinite(literal)) {
        ctx.problems.push({
          path,
          message: `${k.what} is a number; compared with ${JSON.stringify(literal)} (use a number, or a "TODO: ..." placeholder)`,
        });
      }
      return;
    default:
      return;
  }
}

function checkComparisons(op: string, args: unknown[], path: string, ctx: Ctx) {
  if (EQUALITY_OPS.has(op) && args.length === 2) {
    for (const [a, b] of [[args[0], args[1]], [args[1], args[0]]]) {
      const ref = kindOf(a, ctx);
      if (!ref || !isLiteral(b)) continue;
      if (ref.value.kind === "options" || ref.value.kind === "numbers") {
        ctx.problems.push({
          path,
          message: `${describe(ref.value)} is a list (an array); use "in" or "some" instead of "${op}"`,
        });
        continue;
      }
      checkLiteralAgainst(ref.value, b, path, ctx);
    }
  }

  if (ORDER_OPS.has(op) && (args.length === 2 || args.length === 3)) {
    for (const a of args) {
      const ref = kindOf(a, ctx);
      if (!ref) continue;
      const k = ref.value;
      if (k.kind === "options" || k.kind === "numbers") {
        ctx.problems.push({ path, message: `${describe(k)} is a list (an array); use "some" or "all" to compare its items with "${op}"` });
      } else if (k.kind === "option" || k.kind === "boolean") {
        ctx.problems.push({ path, message: `${describe(k)} is not a number; "${op}" needs a number or a date` });
      } else if (k.kind === "number") {
        args.forEach((lit, i) => isLiteral(lit) && checkLiteralAgainst(k, lit, `${path}[${i}]`, ctx));
      }
    }
  }

  if (op === "in" && args.length === 2) {
    const [needle, haystack] = args;
    // "option" in {var: multiQuestion}; 5 in {var: listOfAges}
    const hayRef = kindOf(haystack, ctx);
    if (hayRef && isLiteral(needle)) {
      if (hayRef.value.kind === "options") checkLiteralAgainst({ kind: "option", q: hayRef.value.q }, needle, path, ctx);
      if (hayRef.value.kind === "numbers") checkLiteralAgainst({ kind: "number", what: hayRef.value.what }, needle, path, ctx);
    }
    // "a" in {var: singleQuestion} tests for a substring of the answer, not membership.
    if (hayRef && (hayRef.value.kind === "option" || hayRef.value.kind === "boolean")) {
      ctx.problems.push({
        path,
        message: `${describe(hayRef.value)} has a single answer, not a list; "in" with it on the right tests for a substring. Use "==", or {"in": [{"var": "..."}, [ ... ]]}`,
      });
    }
    // {var: singleQuestion} in ["a", "b"]
    const needleRef = kindOf(needle, ctx);
    if (needleRef && Array.isArray(haystack)) {
      haystack.forEach((lit, i) => isLiteral(lit) && checkLiteralAgainst(needleRef.value, lit, `${path}[1][${i}]`, ctx));
    }
  }
}

/** Flattens nested "and" nodes into their operands. */
function andOperands(args: unknown[]): unknown[] {
  return args.flatMap((a) => (isPlainObject(a) && Object.keys(a).length === 1 && Array.isArray(a.and) ? andOperands(a.and) : [a]));
}

/**
 * An "and" that requires an exclusive option (e.g. "neither") together with another
 * option of the same multi question can never be true: answers never combine them.
 */
function checkExclusiveConflicts(args: unknown[], path: string, ctx: Ctx) {
  const required = new Map<string, { q: Question; values: Set<string> }>();
  for (const a of andOperands(args)) {
    if (!isPlainObject(a) || Object.keys(a).length !== 1 || !Array.isArray(a.in) || a.in.length !== 2) continue;
    const [needle, haystack] = a.in;
    const ref = kindOf(haystack, ctx);
    if (!ref || ref.value.kind !== "options" || typeof needle !== "string") continue;
    const entry = required.get(ref.value.q.id) ?? { q: ref.value.q, values: new Set<string>() };
    entry.values.add(needle);
    required.set(ref.value.q.id, entry);
  }
  for (const { q, values } of required.values()) {
    if (values.size < 2) continue;
    for (const o of q.options ?? []) {
      if (!o.exclusive || !values.has(o.value)) continue;
      const others = [...values].filter((v) => v !== o.value);
      ctx.problems.push({
        path,
        message:
          `can never be true: "${o.value}" is exclusive in question "${q.id}" and cannot be selected ` +
          `together with ${others.map((v) => `"${v}"`).join(", ")}`,
      });
    }
  }
}

function walk(node: unknown, path: string, ctx: Ctx) {
  if (Array.isArray(node)) {
    node.forEach((n, i) => walk(n, `${path}[${i}]`, ctx));
    return;
  }
  if (!isPlainObject(node)) return;

  const keys = Object.keys(node);
  if (keys.length !== 1) {
    ctx.problems.push({ path, message: `a JSON Logic rule object must have exactly one operator, found ${keys.length}` });
    return;
  }
  const op = keys[0];
  const p = `${path}.${op}`;
  if (SKIP_TEST_OPS.has(op)) {
    ctx.problems.push({ path, message: `"${op}" tests for skipped answers; ${SKIP_HANDLED}` });
    return;
  }
  if (!ALLOWED_OPERATORS.has(op)) {
    ctx.problems.push({ path, message: `unknown or disallowed JSON Logic operator "${op}"` });
    return;
  }
  const raw = node[op];
  const args = Array.isArray(raw) ? raw : [raw];

  if (op === "var") return checkVar(node, path, ctx);

  if (ITERATION_OPS.has(op)) {
    walk(args[0], `${p}[0]`, ctx);
    const iterated = kindOf(args[0], ctx)?.value;
    let item: ValueKind | undefined;
    if (iterated?.kind === "options") item = { kind: "option", q: iterated.q };
    else if (iterated?.kind === "numbers") item = { kind: "number", what: `one of the ${iterated.what}` };
    const inner: Ctx = { ...ctx, inIteration: true, item, inReduce: op === "reduce" };
    args.slice(1).forEach((a, i) => walk(a, `${p}[${i + 1}]`, inner));
    return;
  }

  if (op === "and") checkExclusiveConflicts(args, p, ctx);
  checkComparisons(op, args, p, ctx);
  args.forEach((a, i) => walk(a, `${p}[${i}]`, ctx));
}

/** Statically checks a JSON Logic rule against the known questions (and their derived age variables). */
export function checkRule(rule: unknown, questions: Map<string, Question>): RuleProblem[] {
  const ctx: Ctx = {
    vars: ruleVars(questions.values()),
    inIteration: false,
    item: undefined,
    inReduce: false,
    problems: [],
  };
  if (typeof rule === "boolean") return [];
  walk(rule, "$", ctx);
  return ctx.problems;
}
