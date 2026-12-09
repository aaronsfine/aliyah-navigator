// Persona fixtures: answers -> expected checklist (task ids, order, status, phases).
// Runs against the SYNTHETIC test content in tests/engine/fixture-content.ts; the
// expected orders were worked out by hand from the ordering rule
// (prerequisites first, then priority, then window start, then id).

import { describe, expect, it } from "vitest";
import { buildChecklist, type Checklist } from "../../src/engine";
import type { Answers } from "../../src/content/types";
import { validateContent } from "../../src/content/validate";
import { asBundle, content } from "../engine/fixture-content";

const TODAY = "2026-12-09";
const ARRIVAL = "2027-03-01";

const run = (answers: Answers, completed?: Record<string, string>) => buildChecklist(content, { answers, today: TODAY, completed });
const ids = (c: Checklist) => c.items.map((i) => i.task.id);
const maybes = (c: Checklist) => Object.fromEntries(c.items.filter((i) => i.status === "maybe").map((i) => [i.task.id, i.uncertainQuestions]));
const phases = (c: Checklist) => Object.fromEntries(c.groups.map((g) => [g.phase, g.items.map((i) => i.task.id)]));

describe("persona fixtures", () => {
  it("the synthetic fixture is valid content", () => {
    expect(validateContent(asBundle()).errors).toEqual([]);
  });

  it("single adult", () => {
    const c = run({
      arrival_date: ARRIVAL, status: "status_a", birth_year: 1995, has_partner: false,
      children: [], work: ["employee"], shipping: ["neither"],
    });
    expect(ids(c)).toEqual(["prep_docs", "register", "bank", "employee", "health_fund", "status_a_only", "later_review"]);
    expect(maybes(c)).toEqual({});
    expect(phases(c)).toEqual({
      before_arrival: ["prep_docs"],
      first_week: ["register", "bank", "employee", "health_fund", "status_a_only"],
      later: ["later_review"],
    });
    expect(c.warnings).toEqual([]);
  });

  it("family with children (one child's birth year not given)", () => {
    const c = run({
      arrival_date: ARRIVAL, status: "status_a", birth_year: 1985, has_partner: true,
      children: [2022, 2016, null], work: ["employee"], shipping: ["goods", "vehicle"],
    });
    expect(ids(c)).toEqual([
      "prep_docs", "register", "shipping_goods", "partner_docs", "bank", "employee", "health_fund",
      "status_a_only", "young_children", "any_children", "later_review",
    ]);
    // The 2022 child is under the (test) threshold whatever the missing year is, so this is certain.
    expect(maybes(c)).toEqual({});
    expect(phases(c)).toEqual({
      before_arrival: ["prep_docs", "shipping_goods", "partner_docs"],
      first_week: ["register", "bank", "employee", "health_fund", "status_a_only"],
      first_month: ["young_children", "any_children"],
      later: ["later_review"],
    });
    const shipping = c.items.find((i) => i.task.id === "shipping_goods")!;
    expect(shipping.notes).toEqual([{ text: { en: "vehicle note" }, status: "applies" }]);
    expect(c.documents).toEqual([
      { id: "doc_a", taskIds: ["prep_docs", "register"] },
      { id: "doc_b", taskIds: ["register"] },
    ]);
  });

  it("retiree", () => {
    const c = run({
      arrival_date: ARRIVAL, status: "status_b", birth_year: 1958, has_partner: true,
      children: [], work: ["retired"], shipping: ["goods"],
    });
    expect(ids(c)).toEqual([
      "prep_docs", "register", "shipping_goods", "partner_docs", "bank", "health_fund", "senior", "retired", "later_review",
    ]);
    expect(maybes(c)).toEqual({});
    expect(c.items.find((i) => i.task.id === "shipping_goods")!.notes).toEqual([]);
    expect(c.notApplicable).toContain("status_a_only");
  });

  it("student", () => {
    const c = run({
      arrival_date: ARRIVAL, status: "status_a", birth_year: 2004, has_partner: false,
      children: [], work: ["student"], shipping: ["neither"],
    });
    expect(ids(c)).toEqual([
      "prep_docs", "register", "bank", "health_fund", "status_a_only", "student", "young_adult", "later_review",
    ]);
    expect(maybes(c)).toEqual({});
  });

  it("self-employed, arrival not decided, status not sure", () => {
    const c = run({
      arrival_date: null, status: "unsure", birth_year: 1990, has_partner: false,
      children: [], work: ["self_employed"], shipping: ["vehicle"],
    });
    expect(ids(c)).toEqual([
      "prep_docs", "register", "self_employed", "bank", "health_fund", "status_a_only", "annual_report", "later_review",
    ]);
    expect(maybes(c)).toEqual({ status_a_only: ["status"] });
    expect(c.ageReferenceDate).toBe(TODAY);
    expect(phases(c)).toEqual({
      before_arrival: ["prep_docs"],
      first_week: ["register", "self_employed", "bank", "health_fund", "status_a_only"],
      later: ["later_review"],
      unplaced: ["annual_report"],
    });
    // No arrival date: relative days are known, calendar dates are not...
    expect(c.items[0].window).toEqual({ fromDay: -60, toDay: -14, fromDate: null, toDate: null });
    // ...except for fixed dates, which cannot be placed relative to arrival.
    const annual = c.items.find((i) => i.task.id === "annual_report")!;
    expect(annual.window).toEqual({ fromDay: null, toDay: null, fromDate: "2027-03-31", toDate: "2027-04-30" });
    expect(annual.unplaced).toBe("no_arrival_date");
  });

  it("minimal answers: everything optional skipped; nothing is dropped", () => {
    const c = run({ arrival_date: null, status: "unsure" });
    expect(c.notApplicable).toEqual([]);
    expect(ids(c)).toEqual([
      "prep_docs", "register", "self_employed", "shipping_goods", "partner_docs", "bank", "employee", "health_fund",
      "status_a_only", "student", "young_children", "any_children", "young_adult", "senior", "annual_report",
      "retired", "later_review",
    ]);
    expect(maybes(c)).toEqual({
      self_employed: ["work"],
      shipping_goods: ["shipping"],
      partner_docs: ["has_partner"],
      employee: ["work"],
      status_a_only: ["status"],
      student: ["work"],
      young_children: ["children"],
      any_children: ["children"],
      young_adult: ["birth_year"],
      senior: ["birth_year"],
      annual_report: ["work"],
      retired: ["work"],
    });
    for (const i of c.items) if (i.status === "maybe") expect(i.maybeReason).toBe("unknown_answers");
  });

  it("a birth year that straddles a threshold might apply; on 31 Dec the age is exact", () => {
    // Born 1962: on 2027-03-01 aged 64 or 65; test threshold is 65.
    const mid = run({ arrival_date: "2027-03-01", status: "status_a", birth_year: 1962 });
    expect(mid.items.find((i) => i.task.id === "senior")).toMatchObject({ status: "maybe", uncertainQuestions: ["birth_year"] });
    const yearEnd = run({ arrival_date: "2027-12-31", status: "status_a", birth_year: 1962 });
    expect(yearEnd.items.find((i) => i.task.id === "senior")).toMatchObject({ status: "applies", uncertainQuestions: [] });
    const young = run({ arrival_date: "2027-12-31", status: "status_a", birth_year: 1963 });
    expect(young.notApplicable).toContain("senior");
  });
});
