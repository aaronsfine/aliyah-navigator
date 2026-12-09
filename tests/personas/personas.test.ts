// Persona fixtures: answers -> expected checklist (task ids, order, status, phases).
// Runs against the SYNTHETIC test content in tests/engine/fixture-content.ts; the
// expected orders were worked out by hand from the ordering rule
// (prerequisites first, then priority, then window start, then id).

import { describe, expect, it } from "vitest";
import { buildChecklist, type Checklist } from "../../src/engine";
import type { Answers } from "../../src/content/types";
import { validateContent } from "../../src/content/validate";
import { asBundle, content } from "../engine/fixture-content";
import { FIXTURE_TODAY as TODAY, fixturePersonas as P } from "./fixture-personas";

const run = (answers: Answers, completed?: Record<string, string>) => buildChecklist(content, { answers, today: TODAY, completed });
const ids = (c: Checklist) => c.items.map((i) => i.task.id);
const maybes = (c: Checklist) => Object.fromEntries(c.items.filter((i) => i.status === "maybe").map((i) => [i.task.id, i.uncertainQuestions]));
const phases = (c: Checklist) => Object.fromEntries(c.groups.map((g) => [g.phase, g.items.map((i) => i.task.id)]));

describe("persona fixtures", () => {
  it("the synthetic fixture is valid content", () => {
    expect(validateContent(asBundle()).errors).toEqual([]);
  });

  it("single adult", () => {
    const c = run(P.single_adult);
    expect(ids(c)).toEqual(["prep_docs", "register", "bank", "employee", "health_fund", "status_a_only", "later_review"]);
    expect(maybes(c)).toEqual({});
    expect(phases(c)).toEqual({
      before_arrival: ["prep_docs"],
      first_week: ["register"],
      first_month: ["bank", "employee", "health_fund", "status_a_only"],
      later: ["later_review"],
    });
    expect(c.warnings).toEqual([]);
  });

  it("family with children (one child's birth year not given)", () => {
    const c = run(P.family);
    expect(ids(c)).toEqual([
      "prep_docs", "register", "shipping_goods", "partner_docs", "bank", "employee", "health_fund",
      "status_a_only", "young_children", "any_children", "later_review",
    ]);
    // The 2022 child is under the (test) threshold whatever the missing year is, so this is certain.
    expect(maybes(c)).toEqual({});
    expect(phases(c)).toEqual({
      before_arrival: ["prep_docs", "partner_docs"],
      first_week: ["register"],
      first_month: ["bank", "employee", "health_fund", "status_a_only"],
      // Grouped by when they are due: shipping_goods opens 90 days before arrival but is due on day 60.
      first_months: ["shipping_goods", "young_children", "any_children"],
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
    const c = run(P.retiree);
    expect(ids(c)).toEqual([
      "prep_docs", "register", "shipping_goods", "partner_docs", "bank", "health_fund", "senior", "retired", "later_review",
    ]);
    expect(maybes(c)).toEqual({});
    expect(c.items.find((i) => i.task.id === "shipping_goods")!.notes).toEqual([]);
    expect(c.notApplicable).toContain("status_a_only");
  });

  it("student", () => {
    const c = run(P.student);
    expect(ids(c)).toEqual([
      "prep_docs", "register", "bank", "health_fund", "status_a_only", "student", "young_adult", "later_review",
    ]);
    expect(maybes(c)).toEqual({});
  });

  it("self-employed, arrival not decided, status not sure", () => {
    const c = run(P.self_employed);
    expect(ids(c)).toEqual([
      "prep_docs", "register", "self_employed", "bank", "health_fund", "status_a_only", "annual_report", "later_review",
    ]);
    expect(maybes(c)).toEqual({ status_a_only: ["status"] });
    expect(c.ageReferenceDate).toBe(TODAY);
    expect(phases(c)).toEqual({
      before_arrival: ["prep_docs"],
      first_week: ["register"],
      first_month: ["self_employed", "bank", "health_fund", "status_a_only"],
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
    const c = run(P.minimal);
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
