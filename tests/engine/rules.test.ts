// Each rule shape, with known, skipped, "not sure", hidden and uncertain-age answers.
// Questions come from the synthetic fixture; thresholds here are test data.

import { describe, expect, it } from "vitest";
import { evaluateRule, hiddenQuestions, makeContext, MAX_ENUM_LIST_ENTRIES, allMultiAnswers } from "../../src/engine/rules";
import type { Answers, JsonLogicRule, Question } from "../../src/content/types";
import { questions } from "./fixture-content";

const REF = "2027-03-01";
const ev = (rule: JsonLogicRule, answers: Answers, hidden = new Set<string>()) =>
  evaluateRule(rule, makeContext(questions, answers, REF, hidden));
const result = (rule: JsonLogicRule, answers: Answers) => ev(rule, answers).result;

const partner = { "==": [{ var: "has_partner" }, true] };
const statusA = { "==": [{ var: "status" }, "status_a"] };
const statusIn = { in: [{ var: "status" }, ["status_a", "status_b"]] };
const goods = { in: ["goods", { var: "shipping" }] };
const neither = { in: ["neither", { var: "shipping" }] };
const over65 = { ">=": [{ var: "age" }, 65] };
const childUnder6 = { some: [{ var: "children_ages" }, { "<": [{ var: "" }, 6] }] };
const allChildrenUnder6 = { all: [{ var: "children_ages" }, { "<": [{ var: "" }, 6] }] };

describe("literal rules", () => {
  it("true / false", () => {
    expect(result(true, {})).toBe("yes");
    expect(result(false, {})).toBe("no");
  });
});

describe("known answers", () => {
  it.each<[string, JsonLogicRule, Answers, string]>([
    ["== boolean", partner, { has_partner: true }, "yes"],
    ["== boolean false", partner, { has_partner: false }, "no"],
    ["! boolean", { "!": { var: "has_partner" } }, { has_partner: false }, "yes"],
    ["== single", statusA, { status: "status_a" }, "yes"],
    ["== single other", statusA, { status: "status_b" }, "no"],
    ["single in list", statusIn, { status: "status_b" }, "yes"],
    ["in multi", goods, { shipping: ["goods", "vehicle"] }, "yes"],
    ["in multi, not selected", goods, { shipping: ["vehicle"] }, "no"],
    ["exclusive option", neither, { shipping: ["neither"] }, "yes"],
    ["age >=", over65, { birth_year: 1950 }, "yes"],
    ["age >=, younger", over65, { birth_year: 1980 }, "no"],
    ["between", { "<=": [18, { var: "age" }, 26] }, { birth_year: 2004 }, "yes"],
    ["birth year directly", { "<": [{ var: "birth_year" }, 1990] }, { birth_year: 1985 }, "yes"],
    ["some child", childUnder6, { children: [2010, 2023] }, "yes"],
    ["some child, none", childUnder6, { children: [2010, 2012] }, "no"],
    ["some child, no children", childUnder6, { children: [] }, "no"],
    ["all children", allChildrenUnder6, { children: [2023, 2024] }, "yes"],
    ["and", { and: [statusA, partner] }, { status: "status_a", has_partner: true }, "yes"],
    ["or", { or: [statusA, partner] }, { status: "status_b", has_partner: true }, "yes"],
    ["if", { if: [partner, statusA, false] }, { status: "status_a", has_partner: true }, "yes"],
    ["nested", { and: [{ or: [goods, neither] }, { "!": partner }] }, { shipping: ["neither"], has_partner: false }, "yes"],
  ])("%s", (_name, rule, answers, expected) => {
    expect(ev(rule, answers)).toMatchObject({ result: expected, uncertain: [] });
  });
});

describe("skipped and 'not sure' answers", () => {
  it("a rule that depends on a skipped answer might apply, naming the question", () => {
    expect(ev(partner, {})).toEqual({ result: "maybe", reason: "unknown_answers", uncertain: ["has_partner"] });
    expect(ev(goods, { shipping: null })).toMatchObject({ result: "maybe", uncertain: ["shipping"] });
    expect(ev(over65, {})).toMatchObject({ result: "maybe", uncertain: ["birth_year"] });
    expect(ev(childUnder6, {})).toMatchObject({ result: "maybe", uncertain: ["children"] });
  });

  it("is still decided when the known answers settle it", () => {
    expect(ev({ and: [statusA, partner] }, { status: "status_b" })).toEqual({ result: "no", uncertain: [] });
    expect(ev({ or: [statusA, partner] }, { status: "status_a" })).toEqual({ result: "yes", uncertain: [] });
  });

  it("is decided when every possible answer agrees", () => {
    // Any valid shipping answer is either "neither" alone or excludes "neither".
    expect(result({ or: [neither, { "!": neither }] }, {})).toBe("yes");
    // An exclusive option is never combined with another one in a valid answer.
    expect(result({ and: [neither, goods] }, {})).toBe("no");
    expect(result({ "<": [{ var: "age" }, 0] }, {})).toBe("no");
  });

  it("'not sure' is tried as every other option, never as itself", () => {
    expect(ev(statusA, { status: "unsure" })).toMatchObject({ result: "maybe", uncertain: ["status"] });
    expect(result(statusIn, { status: "unsure" })).toBe("yes");
  });

  it("a child with no birth year might be any age", () => {
    expect(ev(childUnder6, { children: [2010, null] })).toMatchObject({ result: "maybe", uncertain: ["children"] });
    expect(result(childUnder6, { children: [2023, null] })).toBe("yes");
    expect(result(allChildrenUnder6, { children: [2010, null] })).toBe("no");
  });

  it(`a skipped children answer is tried with 0..${MAX_ENUM_LIST_ENTRIES} children`, () => {
    const atLeast = (n: number) => ({ ">=": [{ reduce: [{ var: "children_ages" }, { "+": [{ var: "accumulator" }, 1] }, 0] }, n] });
    expect(result(atLeast(MAX_ENUM_LIST_ENTRIES), {})).toBe("maybe");
  });

  it("the age near a threshold is uncertain from the birth year alone", () => {
    // On 2027-03-01 someone born in 1962 is 64 or 65.
    expect(ev(over65, { birth_year: 1962 })).toMatchObject({ result: "maybe", uncertain: ["birth_year"] });
    expect(result(over65, { birth_year: 1961 })).toBe("yes");
    expect(result(over65, { birth_year: 1963 })).toBe("no");
  });

  it("a skipped date cannot be enumerated: might apply", () => {
    expect(ev({ "<": [{ var: "arrival_date" }, "2027-06-01"] }, {})).toMatchObject({ result: "maybe", uncertain: ["arrival_date"] });
    expect(result({ "<": [{ var: "arrival_date" }, "2027-06-01"] }, { arrival_date: "2027-03-01" })).toBe("yes");
  });

  it("a skipped date does not hide a part that is already decided", () => {
    const early = { "<": [{ var: "arrival_date" }, "2027-06-01"] };
    expect(result({ and: [statusA, early] }, { status: "status_b" })).toBe("no");
    expect(result({ or: [statusA, early] }, { status: "status_a" })).toBe("yes");
    expect(result({ "!": { and: [statusA, early] } }, { status: "status_b" })).toBe("yes");
    // Still undecided: the whole rule's uncertainty is reported, as before.
    expect(ev({ and: [statusA, early] }, { status: "status_a" })).toMatchObject({ result: "maybe", uncertain: ["arrival_date"] });
    expect(ev({ and: [statusA, early] }, {})).toMatchObject({ result: "maybe", uncertain: ["arrival_date", "status"] });
  });
});

describe("placeholders and hidden questions", () => {
  it("a rule with a TODO might apply, whatever the answers", () => {
    expect(ev({ ">=": [{ var: "age" }, "TODO: threshold"] }, { birth_year: 1950 })).toEqual({
      result: "maybe",
      reason: "placeholder",
      uncertain: [],
    });
  });

  it("a hidden question's answer is 'not applicable', not unknown", () => {
    expect(ev(partner, {}, new Set(["has_partner"]))).toEqual({ result: "no", uncertain: [] });
    expect(ev(childUnder6, {}, new Set(["children"]))).toEqual({ result: "no", uncertain: [] });
    expect(ev(goods, { shipping: ["goods"] }, new Set(["shipping"]))).toEqual({ result: "no", uncertain: [] });
  });

  it("show_if hides a question only when it is certainly false", () => {
    const qs: Question[] = [
      ...questions,
      { id: "extra", order: 8, text: { en: "Q" }, type: "boolean", required: false, sensitive: false, show_if: partner },
    ];
    expect(hiddenQuestions(qs, { has_partner: false }, REF).has("extra")).toBe(true);
    expect(hiddenQuestions(qs, { has_partner: true }, REF).has("extra")).toBe(false);
    expect(hiddenQuestions(qs, {}, REF).has("extra")).toBe(false);
  });
});

describe("allMultiAnswers", () => {
  it("lists every non-empty set of normal options plus each exclusive option alone", () => {
    const shipping = questions.find((x) => x.id === "shipping")!;
    expect(allMultiAnswers(shipping)).toEqual([["goods"], ["vehicle"], ["goods", "vehicle"], ["neither"]]);
  });
});
