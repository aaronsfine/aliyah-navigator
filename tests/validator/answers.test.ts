import { describe, expect, it } from "vitest";
import { isIsoDate, validateAnswers } from "../../src/content/answers";
import type { Answers, Question } from "../../src/content/types";

// Synthetic questions; values are test data, not real-world facts.
const base = { text: { en: "Q" }, required: false, sensitive: false };
const questions: Question[] = [
  { ...base, id: "arrival", order: 1, type: "date", required: true, allow_unknown: true },
  { ...base, id: "status", order: 2, type: "single", required: true, options: [
    { value: "a", label: { en: "A" } }, { value: "unsure", label: { en: "?" } },
  ] },
  { ...base, id: "partner", order: 3, type: "boolean" },
  { ...base, id: "shipping", order: 4, type: "multi", options: [
    { value: "goods", label: { en: "Goods" } },
    { value: "vehicle", label: { en: "Vehicle" } },
    { value: "neither", label: { en: "Neither" }, exclusive: true },
  ] },
  { ...base, id: "birth_year", order: 5, type: "year", age_var: "age" },
  { ...base, id: "kids", order: 6, type: "year_list", age_var: "kid_ages", item_label: { en: "Child" } },
];
const today = "2026-12-09";
const check = (answers: Answers, requireComplete = false) =>
  validateAnswers(questions, answers, { today, requireComplete }).map((p) => `${p.questionId}: ${p.message}`);

describe("validateAnswers", () => {
  it("accepts a complete valid answer set", () => {
    expect(check({
      arrival: "2027-03-01", status: "a", partner: true, shipping: ["goods", "vehicle"], birth_year: 1980, kids: [2015, null],
    }, true)).toEqual([]);
  });

  it("accepts skipped (null or missing) optional answers", () => {
    expect(check({ arrival: null, status: "unsure", partner: null, shipping: null }, true)).toEqual([]);
  });

  describe("exclusive options", () => {
    it("accepts the exclusive option alone", () => {
      expect(check({ shipping: ["neither"] })).toEqual([]);
    });
    it("rejects the exclusive option combined with others, in any order", () => {
      expect(check({ shipping: ["neither", "vehicle"] })).toEqual([
        'shipping: "neither" is exclusive and cannot be combined with "vehicle"',
      ]);
      expect(check({ shipping: ["goods", "vehicle", "neither"] })).toEqual([
        'shipping: "neither" is exclusive and cannot be combined with "goods", "vehicle"',
      ]);
    });
  });

  it("rejects malformed multi answers", () => {
    expect(check({ shipping: [] })).toEqual(["shipping: no option selected; a skipped answer is null, not []"]);
    expect(check({ shipping: ["boat"] })).toEqual(['shipping: not an option: "boat"']);
    expect(check({ shipping: ["goods", "goods"] })).toEqual(["shipping: an option is selected more than once"]);
    expect(check({ shipping: "goods" })).toEqual(['shipping: expected a list of options, got "goods"']);
  });

  it("checks single, boolean and date answers", () => {
    expect(check({ status: "b", partner: "yes", arrival: "2027-02-30" })).toEqual([
      'arrival: expected a date (YYYY-MM-DD), got "2027-02-30"',
      'status: "b" is not an option',
      'partner: expected true/false, got "yes"',
    ]);
  });

  it("checks birth years: whole number, not in the future, within the sanity bound", () => {
    expect(check({ birth_year: 2026 })).toEqual([]);
    expect(check({ birth_year: 1906 })).toEqual([]);
    expect(check({ birth_year: 2027 })).toEqual(["birth_year: birth year 2027 is in the future"]);
    expect(check({ birth_year: 1905 })).toEqual(["birth_year: birth year 1905 is more than 120 years ago"]);
    expect(check({ birth_year: 1980.5 })).toEqual(["birth_year: birth year must be a whole number, got 1980.5"]);
  });

  it("checks year lists: [] means none, null entries allowed, each year checked", () => {
    expect(check({ kids: [] })).toEqual([]);
    expect(check({ kids: [null, null] })).toEqual([]);
    expect(check({ kids: [2010, 2030] })).toEqual(["kids: entry 2: birth year 2030 is in the future"]);
    expect(check({ kids: 2010 })).toEqual(["kids: expected a list of birth years, got 2010"]);
    expect(check({ kids: Array(21).fill(null) })).toEqual(["kids: more than 20 entries"]);
  });

  it("reports unknown question ids, and unanswered required questions only when asked to", () => {
    expect(check({ age_band: "x" })).toEqual(["age_band: unknown question id"]);
    expect(check({})).toEqual([]);
    // arrival allows "not decided yet", so only status is reported
    expect(check({}, true)).toEqual(["status: required question is unanswered"]);
  });
});

describe("isIsoDate", () => {
  it("accepts real dates only", () => {
    expect(["2028-02-29", "2027-12-31"].every(isIsoDate)).toBe(true);
    expect(["2027-02-29", "2027-13-01", "2027-1-01", "", null].some(isIsoDate)).toBe(false);
  });
});
