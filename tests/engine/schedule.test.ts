// Scheduling: windows, anchors, ordering, phases, overdue, cycles. Synthetic tasks only.

import { describe, expect, it } from "vitest";
import { buildChecklist, DependencyCycleError, InvalidAnswersError } from "../../src/engine";
import type { Answers, Task } from "../../src/content/types";
import { questions, task } from "./fixture-content";

const TODAY = "2026-12-09";
const build = (tasks: Task[], answers: Answers = { arrival_date: "2027-03-01", status: "status_a" }, completed?: Record<string, string>, today = TODAY) =>
  buildChecklist({ questions, tasks }, { answers, today, completed });
const item = (c: ReturnType<typeof build>, id: string) => c.items.find((i) => i.task.id === id)!;
const ids = (c: ReturnType<typeof build>) => c.items.map((i) => i.task.id);
const at = (from: number, to: number) => ({ offset_days: { from, to } });

describe("windows", () => {
  it("negative offsets resolve to dates before arrival", () => {
    const c = build([task("pre", { timing: at(-60, -14) })]);
    expect(item(c, "pre")).toMatchObject({
      phase: "before_arrival",
      window: { fromDay: -60, toDay: -14, fromDate: "2026-12-31", toDate: "2027-02-15" },
    });
  });

  it("without an arrival date: relative days only, pre-arrival tasks still listed before arrival", () => {
    const c = build([task("pre", { timing: at(-60, -14) }), task("post", { timing: at(3, 10) })], { status: "status_a" });
    expect(c.arrivalDate).toBeNull();
    expect(item(c, "pre")).toMatchObject({ phase: "before_arrival", window: { fromDay: -60, toDay: -14, fromDate: null, toDate: null } });
    expect(item(c, "post")).toMatchObject({ phase: "first_month", window: { fromDay: 3, toDay: 10, fromDate: null, toDate: null } });
  });

  it("a window crossing arrival is grouped by when it is due (its last day)", () => {
    expect(item(build([task("t", { timing: at(-10, 10) })]), "t").phase).toBe("first_month");
  });

  it.each([
    [-1, "before_arrival"], [0, "first_week"], [7, "first_week"], [8, "first_month"], [30, "first_month"],
    [31, "first_months"], [182, "first_months"], [183, "later"],
  ])("phase boundary: due on day %d -> %s", (day, phase) => {
    expect(item(build([task("t", { timing: at(day - 5, day) })]), "t").phase).toBe(phase);
  });

  it("a window of a year or more goes in long_running, whatever its priority", () => {
    expect(item(build([task("t", { timing: at(0, 364) })]), "t").phase).toBe("later");
    expect(item(build([task("t", { timing: at(0, 365) })]), "t").phase).toBe("long_running");
    expect(item(build([task("t", { timing: at(-365, 2555), priority: "critical" })]), "t").phase).toBe("long_running");
  });

  it.each([
    ["critical", 0, 90, "first_month"],
    ["critical", 0, 91, "first_months"],
    ["critical", 0, 7, "first_week"],
    ["critical", 1, 60, "first_months"],
    ["important", 0, 90, "first_months"],
  ])("an essential step opening on arrival and due by day 90 goes in first_month: %s %d-%d -> %s", (priority, from, to, phase) => {
    expect(item(build([task("t", { timing: at(from, to), priority: priority as Task["priority"] })]), "t").phase).toBe(phase);
  });

  it("long_running items keep the usual order: essential first", () => {
    const c = build([
      task("opt", { timing: at(0, 3652), priority: "optional" }),
      task("crit", { timing: at(0, 1095), priority: "critical" }),
    ]);
    expect(c.groups.find((g) => g.phase === "long_running")!.items.map((i) => i.task.id)).toEqual(["crit", "opt"]);
  });

  it("windows across month ends and leap days", () => {
    const c = build([task("t", { timing: at(30, 365) })], { arrival_date: "2028-01-31", status: "status_a" });
    expect(item(c, "t").window).toEqual({ fromDay: 30, toDay: 365, fromDate: "2028-03-01", toDate: "2029-01-30" });
  });

  it("fixed dates: placed relative to arrival when it is known", () => {
    const fixed = task("f", { timing: { anchor: "fixed_date", fixed_date: "2027-04-30", ...at(-30, 0) } });
    expect(item(build([fixed]), "f")).toMatchObject({
      phase: "first_months",
      window: { fromDate: "2027-03-31", toDate: "2027-04-30", fromDay: 30, toDay: 60 },
    });
    expect(item(build([fixed], { status: "status_a" }), "f")).toMatchObject({ phase: "unplaced", unplaced: "no_arrival_date" });
  });

  it("fixed dates relative to arrival: e.g. 30 April of the year after arrival (synthetic)", () => {
    const yearly = task("y", { timing: { anchor: "fixed_date", fixed_date: { month_day: "04-30", years_ahead: 1 }, ...at(-60, 0) } });
    expect(item(build([yearly]), "y")).toMatchObject({
      window: { fromDate: "2028-03-01", toDate: "2028-04-30", fromDay: 366, toDay: 426 },
    });
    // A September-to-August year: arrival 2027-03-01 is in the 2026/27 year, so 31 December is 2026-12-31.
    const schoolYear = task("s", { timing: { anchor: "fixed_date", fixed_date: { month_day: "12-31", year_starts: "09-01" }, ...at(0, 0) } });
    expect(item(build([schoolYear]), "s").window).toMatchObject({ fromDate: "2026-12-31", toDate: "2026-12-31" });
    // Without an arrival date the date can't be worked out.
    expect(item(build([yearly], { status: "status_a" }), "y")).toMatchObject({ phase: "unplaced", unplaced: "no_arrival_date", window: null });
  });

  it("TODO timing is listed, unplaced", () => {
    const c = build([
      task("a", { timing: { offset_days: { from: "TODO: x", to: "TODO: y" } } }),
      task("b", { timing: { anchor: "fixed_date", fixed_date: "TODO: date", ...at(0, 0) } }),
    ]);
    expect(item(c, "a")).toMatchObject({ phase: "unplaced", unplaced: "timing_todo", window: null });
    expect(item(c, "b")).toMatchObject({ phase: "unplaced", unplaced: "timing_todo", window: null });
  });

  it("hard_deadline is null while it is a TODO", () => {
    const c = build([task("a", { timing: { hard_deadline: true } }), task("b", { timing: { hard_deadline: "TODO" } })]);
    expect([item(c, "a").hardDeadline, item(c, "b").hardDeadline]).toEqual([true, null]);
  });
});

describe("timing anchored to another task", () => {
  const reg = task("reg", { timing: at(0, 7) });
  const follow = task("follow", { timing: { anchor: "task:reg", ...at(0, 14) } });

  it("opens with the anchor's window and closes `to` days after the anchor's closes", () => {
    expect(item(build([reg, follow]), "follow").window).toEqual({
      fromDay: 0, toDay: 21, fromDate: "2027-03-01", toDate: "2027-03-22",
    });
  });

  it("chains", () => {
    const third = task("third", { timing: { anchor: "task:follow", ...at(5, 5) } });
    expect(item(build([third, follow, reg]), "third").window).toMatchObject({ fromDay: 5, toDay: 26 });
  });

  it("counts from the completion date once the anchor is checked off", () => {
    const c = build([reg, follow], undefined, { reg: "2027-03-05" });
    expect(item(c, "follow").window).toEqual({ fromDay: 4, toDay: 18, fromDate: "2027-03-05", toDate: "2027-03-19" });
    expect(item(c, "reg").completedOn).toBe("2027-03-05");
  });

  it("is unplaced when the anchor does not apply, or cannot be placed", () => {
    const notMe = task("reg", { applies_if: false });
    expect(item(build([notMe, follow]), "follow")).toMatchObject({ phase: "unplaced", unplaced: "anchor_not_on_list" });
    const todo = task("reg", { timing: { offset_days: { from: "TODO", to: "TODO" } } });
    expect(item(build([todo, follow]), "follow")).toMatchObject({ phase: "unplaced", unplaced: "anchor_unplaced" });
  });
});

describe("ordering", () => {
  it("requires orders tasks without implying timing", () => {
    // "early" opens before "late" but needs it done first.
    const c = build([task("early", { timing: at(0, 5), requires: ["late"] }), task("late", { timing: at(10, 20) })]);
    expect(ids(c)).toEqual(["late", "early"]);
    expect(item(c, "early").window).toMatchObject({ fromDay: 0, toDay: 5 });
    expect(item(c, "early").after).toEqual(["late"]);
    expect(c.warnings).toEqual(['"early" (first_week) needs "late" first, but "late" is scheduled later (first_month)']);
  });

  it("is stable: priority, then window start, then id", () => {
    const c = build([
      task("c_opt", { priority: "optional", timing: at(-5, 0) }),
      task("b_imp", { priority: "important", timing: at(3, 9) }),
      task("a_imp", { priority: "important", timing: at(3, 9) }),
      task("z_imp", { priority: "important", timing: at(1, 9) }),
      task("y_crit", { priority: "critical", timing: at(20, 30) }),
      task("x_todo", { priority: "TODO: priority", timing: at(-50, 0) }),
      task("w_unplaced", { priority: "important", timing: { offset_days: { from: "TODO", to: "TODO" } } }),
    ]);
    expect(ids(c)).toEqual(["y_crit", "z_imp", "a_imp", "b_imp", "w_unplaced", "c_opt", "x_todo"]);
    // Input order does not matter.
    expect(ids(build([...c.items.map((i) => i.task)].reverse()))).toEqual(ids(c));
  });

  it("prerequisites that do not apply are ignored", () => {
    const c = build([task("a", { requires: ["gone"] }), task("gone", { applies_if: false })]);
    expect(ids(c)).toEqual(["a"]);
    expect(item(c, "a").after).toEqual([]);
    expect(c.notApplicable).toEqual(["gone"]);
  });

  it("rejects a requires cycle", () => {
    expect(() => build([task("a", { requires: ["b"] }), task("b", { requires: ["a"] })])).toThrow(DependencyCycleError);
  });

  it("rejects a cycle mixing requires and anchors", () => {
    const tasks = [
      task("a", { requires: ["b"] }),
      task("b", { timing: { anchor: "task:c", ...at(0, 1) } }),
      task("c", { requires: ["a"] }),
    ];
    expect(() => build(tasks)).toThrow(/dependency cycle among tasks: a, b, c/);
  });

  it("rejects an anchor-only cycle", () => {
    const tasks = [
      task("a", { timing: { anchor: "task:b", ...at(0, 1) } }),
      task("b", { timing: { anchor: "task:a", ...at(0, 1) } }),
    ];
    expect(() => build(tasks)).toThrow(DependencyCycleError);
  });
});

describe("overdue", () => {
  const t = task("t", { timing: at(0, 7) });
  it("flags a closed window that is not checked off", () => {
    expect(item(build([t], undefined, undefined, "2027-03-08"), "t").overdue).toBe(false);
    expect(item(build([t], undefined, undefined, "2027-03-09"), "t").overdue).toBe(true);
    expect(item(build([t], undefined, { t: "2027-03-20" }, "2027-03-30"), "t").overdue).toBe(false);
  });
  it("never flags undated tasks", () => {
    expect(item(build([t], { status: "status_a" }, undefined, "2030-01-01"), "t").overdue).toBe(false);
  });
});

describe("input checks", () => {
  it("rejects invalid answers, including an exclusive option combined with others", () => {
    expect(() => build([], { status: "status_a", shipping: ["neither", "goods"] })).toThrow(InvalidAnswersError);
    expect(() => build([], { status: "status_a", age_band: "x" })).toThrow(/age_band: unknown question id/);
  });
  it("rejects bad completion records and dates", () => {
    expect(() => build([task("t")], undefined, { nope: "2027-01-01" })).toThrow(/completed.nope: unknown task id/);
    expect(() => build([task("t")], undefined, { t: "soon" })).toThrow(/completed.t: not a date/);
    expect(() => build([], undefined, undefined, "today")).toThrow(/today must be a date/);
  });
});

describe("birthday anchor (one item per birth year)", () => {
  // Synthetic: a task for each child under 16 on arrival, timed from the year they turn 16.
  const at16 = task("id16", {
    applies_if: { some: [{ var: "children_ages" }, { "<": [{ var: "" }, 16] }] },
    timing: { anchor: "birthday", birthday: { question: "children", age: 16 }, offset_days: { from: 0, to: 364 } },
  });
  const answers = (children: (number | null)[] | undefined): Answers => ({
    arrival_date: "2027-03-01",
    status: "status_a",
    ...(children ? { children } : {}),
  });

  it("splits into one dated item per distinct birth year, whole calendar years (leap years too)", () => {
    const c = build([at16], answers([2016, 2022, 2016, 2005]));
    expect(ids(c)).toEqual(["id16@2016", "id16@2022"]);
    expect(item(c, "id16@2016")).toMatchObject({
      status: "applies",
      window: { fromDate: "2032-01-01", toDate: "2032-12-31" }, // 2032 is a leap year
    });
    expect(item(c, "id16@2022").window).toMatchObject({ fromDate: "2038-01-01", toDate: "2038-12-31" });
    expect(item(c, "id16@2016").task.title.en).toBe("id16 (born 2016)");
  });

  it("leaves out children who reach the age in or before the arrival year", () => {
    // 2011 turns 16 in 2027 (the arrival year): covered by an arrival-anchored task instead.
    expect(ids(build([at16], answers([2011, 2012])))).toEqual(["id16@2012"]);
  });

  it("an unknown birth year gives one undated item that might apply", () => {
    const c = build([at16], answers([2016, null]));
    expect(ids(c)).toContain("id16@unknown");
    expect(item(c, "id16@unknown")).toMatchObject({ status: "maybe", unplaced: "no_birth_year", window: null });
    expect(item(c, "id16@unknown").uncertainQuestions).toContain("children");
  });

  it("completion is per item; the base id and unknown ids are rejected", () => {
    const c = build([at16], answers([2016, 2022]), { "id16@2016": "2032-05-01" });
    expect(item(c, "id16@2016").completedOn).toBe("2032-05-01");
    expect(item(c, "id16@2022").completedOn).toBeNull();
    expect(() => build([at16], answers([2016]), { id16: "2032-05-01" })).toThrow(InvalidAnswersError);
    expect(() => build([at16], answers([2016]), { "id16@20xx": "2032-05-01" })).toThrow(InvalidAnswersError);
  });
});
