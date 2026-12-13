// Testing every unknown value must stay bounded. How:
//  - only questions the rule references are expanded;
//  - each question has a finite candidate set whose size is computed before it is built
//    (boolean 2; single: its options; multi: 2^n - 1 + exclusive options; birth year:
//    a few per threshold; children: 0..MAX_ENUM_LIST_ENTRIES children);
//  - a rule with more than MAX_COMBINATIONS combinations is split at and / or / not and
//    the parts are evaluated alone; a part still over the limit is "might apply";
//  - enumeration stops as soon as both outcomes have been seen.
// So one rule costs at most MAX_COMBINATIONS evaluations per part.

import { describe, expect, it } from "vitest";
import { buildChecklist } from "../../src/engine";
import { evaluateRule, makeContext, MAX_COMBINATIONS } from "../../src/engine/rules";
import type { JsonLogicRule, Question, Task } from "../../src/content/types";
import { questions, task, tasks } from "./fixture-content";

const REF = "2027-03-01";
const timed = <T>(fn: () => T): [T, number] => {
  const t = performance.now();
  const r = fn();
  return [r, performance.now() - t];
};

// A wider questionnaire than the MVP, to stress the bound.
const wide: Question[] = [
  ...questions,
  ...Array.from({ length: 8 }, (_, i): Question => ({
    id: `extra_multi_${i}`, order: 10 + i, text: { en: "Q" }, type: "multi", required: false, sensitive: false,
    options: Array.from({ length: 8 }, (_, j) => ({ value: `o${j}`, label: { en: `o${j}` } })),
  })),
  ...Array.from({ length: 8 }, (_, i): Question => ({
    id: `extra_bool_${i}`, order: 20 + i, text: { en: "Q" }, type: "boolean", required: false, sensitive: false,
  })),
];
const allVars: JsonLogicRule[] = [
  { "==": [{ var: "has_partner" }, true] },
  { "==": [{ var: "status" }, "status_a"] },
  { in: ["goods", { var: "shipping" }] },
  { in: ["employee", { var: "work" }] },
  { ">=": [{ var: "age" }, 65] },
  { some: [{ var: "children_ages" }, { "<": [{ var: "" }, 6] }] },
  ...Array.from({ length: 8 }, (_, i) => ({ in: ["o1", { var: `extra_multi_${i}` }] })),
  ...Array.from({ length: 8 }, (_, i) => ({ "==": [{ var: `extra_bool_${i}` }, true] })),
];

describe("bounded evaluation", () => {
  it("every question skipped: the fixture checklist builds quickly, nothing dropped", () => {
    const [c, ms] = timed(() => buildChecklist({ questions, tasks }, { answers: {}, today: "2026-12-09" }));
    expect(c.notApplicable).toEqual([]);
    expect(ms).toBeLessThan(1000);
  });

  it("every question skipped, 200 tasks whose rules each use every question: still quick", () => {
    const many: Task[] = Array.from({ length: 200 }, (_, i) =>
      task(`t${i}`, { applies_if: i % 2 ? { and: allVars } : { or: allVars } }),
    );
    const [c, ms] = timed(() => buildChecklist({ questions: wide, tasks: many }, { answers: {}, today: "2026-12-09" }));
    expect(c.items.every((i) => i.status === "maybe")).toBe(true);
    expect(ms).toBeLessThan(8000); // 8 s: the full suite runs in parallel on a 4-core machine
  });

  it("a rule over the limit is refused before candidates are built", () => {
    // 40 thresholds over a skipped children list: billions of combinations. Building them
    // first used to overflow the stack; now the count is checked first.
    const rule = { some: [{ var: "children_ages" }, { in: [{ var: "" }, Array.from({ length: 40 }, (_, i) => i * 3)] }] };
    const [r, ms] = timed(() => evaluateRule(rule, makeContext(questions, {}, REF)));
    expect(r).toEqual({ result: "maybe", reason: "too_many_combinations", uncertain: ["children"] });
    expect(ms).toBeLessThan(200);
  });

  it("splitting keeps definite answers: a known 'no' decides an 'and'", () => {
    const huge = { some: [{ var: "children_ages" }, { in: [{ var: "" }, Array.from({ length: 40 }, (_, i) => i * 3)] }] };
    const ctx = makeContext(questions, { status: "status_b" }, REF);
    expect(evaluateRule({ and: [{ "==": [{ var: "status" }, "status_a"] }, huge] }, ctx)).toEqual({ result: "no", uncertain: [] });
    expect(evaluateRule({ or: [{ "==": [{ var: "status" }, "status_b"] }, huge] }, ctx)).toEqual({ result: "yes", uncertain: [] });
    expect(evaluateRule({ "!": { and: [{ "==": [{ var: "status" }, "status_a"] }, huge] } }, ctx).result).toBe("yes");
  });

  it("splitting also lets a TODO part be outvoted", () => {
    const ctx = makeContext(questions, { shipping: ["neither"] }, REF);
    const rule = { and: [{ in: ["goods", { var: "shipping" }] }, { "<": [{ var: "age" }, "TODO: threshold"] }] };
    expect(evaluateRule(rule, ctx)).toEqual({ result: "no", uncertain: [] });
    const ctx2 = makeContext(questions, { shipping: ["goods"] }, REF);
    expect(evaluateRule(rule, ctx2)).toMatchObject({ result: "maybe", reason: "placeholder" });
  });

  it("the limit is the documented constant", () => {
    expect(MAX_COMBINATIONS).toBe(20_000);
  });
});
