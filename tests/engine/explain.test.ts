import { describe, expect, it } from "vitest";
import { describeAnswer, describeRule } from "../../src/engine/explain";
import { questions } from "./fixture-content";

const q = (id: string) => questions.find((x) => x.id === id)!;

describe("describeRule", () => {
  it.each<[unknown, string]>([
    [true, "always"],
    [false, "never"],
    [{ "==": [{ var: "has_partner" }, true] }, "has_partner is yes"],
    [{ "!=": [{ var: "status" }, "status_a"] }, 'status is not "status_a"'],
    [{ in: ["goods", { var: "shipping" }] }, 'shipping includes "goods"'],
    [{ in: [{ var: "status" }, ["status_a", "status_b"]] }, 'status is one of "status_a", "status_b"'],
    [{ ">=": [{ var: "age" }, 65] }, "age ≥ 65"],
    [{ "<=": [18, { var: "age" }, 26] }, "18 ≤ age ≤ 26"],
    [{ "<": [{ var: "age" }, "TODO: x"] }, "age < [TODO: x]"],
    [{ some: [{ var: "children_ages" }, { "<": [{ var: "" }, 6] }] }, "any of children_ages has it < 6"],
    [{ all: [{ var: "children_ages" }, { ">": [{ var: "" }, 1] }] }, "every one of children_ages has it > 1"],
    [{ and: [{ "!": { var: "has_partner" } }, { or: [{ var: "a" }, { var: "b" }] }] }, "not has_partner and (a or b)"],
    [{ if: [{ var: "a" }, true, false] }, "if a then yes, otherwise no"],
  ])("%j", (rule, text) => {
    expect(describeRule(rule)).toBe(text);
  });
});

describe("describeAnswer", () => {
  const ref = "2027-03-01";
  it.each<[string, unknown, string]>([
    ["has_partner", true, "yes"],
    ["has_partner", null, "skipped"],
    ["arrival_date", null, "not decided"],
    ["status", "unsure", "Not sure"],
    ["shipping", ["goods", "vehicle"], "Goods, Vehicle"],
    ["birth_year", 1962, "1962 (age 64 or 65 on 2027-03-01)"],
    ["children", [], "none"],
    ["children", [2022, null], "2022 (age 4 or 5), birth year not given — ages on 2027-03-01"],
  ])("%s = %j", (id, answer, text) => {
    expect(describeAnswer(q(id), answer as never, ref)).toBe(text);
  });
  it("hidden questions", () => {
    expect(describeAnswer(q("has_partner"), true, ref, true)).toBe("not asked");
  });
});
