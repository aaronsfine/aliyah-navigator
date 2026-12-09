// Static checks for JSON Logic rules. This does NOT evaluate rules (evaluation is
// done by json-logic-js in the engine); it only walks the rule tree to catch typos
// and references to unknown questions or option values before content ships.

import type { Question } from "./types";

/** Operators supported by json-logic-js that content may use. `log` is excluded on purpose. */
export const ALLOWED_OPERATORS = new Set([
  "var", "missing", "missing_some",
  "if", "?:", "==", "===", "!=", "!==", "!", "!!", "or", "and",
  ">", ">=", "<", "<=",
  "max", "min", "+", "-", "*", "/", "%",
  "map", "filter", "reduce", "all", "none", "some",
  "merge", "in", "cat", "substr",
]);

const ITERATION_OPS = new Set(["map", "filter", "reduce", "all", "none", "some"]);
const EQUALITY_OPS = new Set(["==", "===", "!=", "!=="]);

export interface RuleProblem {
  path: string;
  message: string;
}

interface Ctx {
  questions: Map<string, Question>;
  /** Inside an iteration callback: the question whose answer array is being iterated. */
  itemOf: string | null;
  inReduce: boolean;
  problems: RuleProblem[];
}

function isPlainObject(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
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

/** Collects every question id referenced by a rule (top-level var names only). */
export function referencedQuestionIds(rule: unknown): Set<string> {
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

function checkVar(node: Record<string, unknown>, path: string, ctx: Ctx) {
  const name = varName(node) ?? "";
  if (ctx.itemOf !== null) {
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
  const qid = name.split(".")[0];
  if (!ctx.questions.has(qid)) {
    ctx.problems.push({ path, message: `var "${name}" does not refer to a known question id` });
  }
}

/** If `node` is a var (or the iteration item), returns the question it refers to. */
function questionOf(node: unknown, ctx: Ctx): { q: Question; isItem: boolean } | undefined {
  const name = varName(node);
  if (name === undefined) return undefined;
  if (name === "" && ctx.itemOf) {
    const q = ctx.questions.get(ctx.itemOf);
    return q ? { q, isItem: true } : undefined;
  }
  const q = ctx.questions.get(name.split(".")[0]);
  return q ? { q, isItem: false } : undefined;
}

function checkLiteralAgainst(q: Question, literal: unknown, path: string, ctx: Ctx) {
  if (literal === null) return; // comparing to null = "skipped/unanswered" check; always fine
  if (q.type === "boolean") {
    if (typeof literal !== "boolean") {
      ctx.problems.push({ path, message: `question "${q.id}" is boolean; compared with ${JSON.stringify(literal)}` });
    }
    return;
  }
  if ((q.type === "single" || q.type === "multi") && q.options) {
    const values = q.options.map((o) => o.value);
    if (typeof literal !== "string" || !values.includes(literal)) {
      ctx.problems.push({
        path,
        message: `${JSON.stringify(literal)} is not an option of question "${q.id}" (options: ${values.join(", ")})`,
      });
    }
  }
}

function checkComparisons(op: string, args: unknown[], path: string, ctx: Ctx) {
  if (EQUALITY_OPS.has(op) && args.length === 2) {
    for (const [a, b] of [[args[0], args[1]], [args[1], args[0]]]) {
      const ref = questionOf(a, ctx);
      if (!ref || !isLiteral(b)) continue;
      if (ref.q.type === "multi" && !ref.isItem) {
        ctx.problems.push({
          path,
          message: `question "${ref.q.id}" is multi-select (an array); use "in" or "some" instead of "${op}"`,
        });
        continue;
      }
      checkLiteralAgainst(ref.q, b, path, ctx);
    }
  }
  if (op === "in" && args.length === 2) {
    const [needle, haystack] = args;
    // "option" in {var: multiQuestion}
    const hayRef = questionOf(haystack, ctx);
    if (hayRef && hayRef.q.type === "multi" && !hayRef.isItem && isLiteral(needle)) {
      checkLiteralAgainst(hayRef.q, needle, path, ctx);
    }
    // {var: singleQuestion} in ["a", "b"]
    const needleRef = questionOf(needle, ctx);
    if (needleRef && Array.isArray(haystack)) {
      haystack.forEach((lit, i) => isLiteral(lit) && checkLiteralAgainst(needleRef.q, lit, `${path}[1][${i}]`, ctx));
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
  if (!ALLOWED_OPERATORS.has(op)) {
    ctx.problems.push({ path, message: `unknown or disallowed JSON Logic operator "${op}"` });
    return;
  }
  const raw = node[op];
  const args = Array.isArray(raw) ? raw : [raw];

  if (op === "var") return checkVar(node, path, ctx);

  if (op === "missing" || op === "missing_some") {
    const names = op === "missing_some" ? args[1] : args;
    if (Array.isArray(names)) {
      names.forEach((n) => {
        if (typeof n === "string" && !ctx.questions.has(n.split(".")[0])) {
          ctx.problems.push({ path: p, message: `"${n}" in ${op} does not refer to a known question id` });
        }
      });
    }
    return;
  }

  if (ITERATION_OPS.has(op)) {
    walk(args[0], `${p}[0]`, ctx);
    const iterated = varName(args[0]);
    const q = iterated ? ctx.questions.get(iterated.split(".")[0]) : undefined;
    const inner: Ctx = { ...ctx, itemOf: q?.id ?? "__unknown__", inReduce: op === "reduce" };
    args.slice(1).forEach((a, i) => walk(a, `${p}[${i + 1}]`, inner));
    return;
  }

  checkComparisons(op, args, p, ctx);
  args.forEach((a, i) => walk(a, `${p}[${i}]`, ctx));
}

/** Statically checks a JSON Logic rule against the known questions. */
export function checkRule(rule: unknown, questions: Map<string, Question>): RuleProblem[] {
  const ctx: Ctx = { questions, itemOf: null, inReduce: false, problems: [] };
  if (typeof rule === "boolean") return [];
  walk(rule, "$", ctx);
  return ctx.problems;
}
