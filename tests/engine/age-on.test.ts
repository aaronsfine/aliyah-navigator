// age_on: which date ages are computed on. Synthetic tasks; the threshold 18 is test data.

import { describe, expect, it } from "vitest";
import { buildChecklist } from "../../src/engine";
import { validateContent } from "../../src/content/validate";
import type { Answers, Task } from "../../src/content/types";
import { asBundle, questions, task } from "./fixture-content";

const under18 = { "<": [{ var: "age" }, 18] };
const TODAY = "2026-12-09";
// Born 2009: on 2026-12-09 aged 16 or 17; on 2027-03-01 aged 17 or 18; in 2028 aged 18 or 19.
const answers: Answers = { arrival_date: "2027-03-01", status: "status_a", birth_year: 2009 };
const run = (tasks: Task[], a: Answers = answers) => buildChecklist({ questions, tasks }, { answers: a, today: TODAY });
const find = (c: ReturnType<typeof run>, id: string) =>
  c.items.find((i) => i.task.id === id) ?? c.excluded.find((e) => e.task.id === id);

describe("age_on", () => {
  it("defaults to the arrival date", () => {
    const c = run([task("t", { applies_if: under18 })]);
    expect(find(c, "t")).toMatchObject({ status: "maybe", ageOn: "arrival", ageReferenceDate: "2027-03-01" });
  });

  it("today", () => {
    const c = run([task("t", { applies_if: under18, age_on: "today" })]);
    expect(find(c, "t")).toMatchObject({ status: "applies", ageOn: "today", ageReferenceDate: TODAY });
  });

  it("window_start: the day the task's window opens", () => {
    const c = run([task("t", { applies_if: under18, age_on: "window_start", timing: { offset_days: { from: 400, to: 430 } } })]);
    expect(c.notApplicable).toEqual(["t"]);
    expect(find(c, "t")).toMatchObject({ ageOn: "window_start", ageReferenceDate: "2028-04-04" });
  });

  it("window_start through a task anchor", () => {
    const c = run([
      task("base", { timing: { offset_days: { from: 300, to: 310 } } }),
      task("t", { applies_if: under18, age_on: "window_start", timing: { anchor: "task:base", offset_days: { from: 100, to: 120 } } }),
    ]);
    expect(find(c, "t")).toMatchObject({ ageReferenceDate: "2028-04-04" });
    expect(c.notApplicable).toEqual(["t"]);
  });

  it("without an arrival date, today stands in for arrival", () => {
    const noArrival = { ...answers, arrival_date: null };
    const a = run([task("t", { applies_if: under18 })], noArrival);
    expect(find(a, "t")).toMatchObject({ status: "applies", ageReferenceDate: TODAY, ageReferenceFallback: "arrival_unknown" });
    const w = run([task("t", { applies_if: under18, age_on: "window_start", timing: { offset_days: { from: 400, to: 430 } } })], noArrival);
    expect(find(w, "t")).toMatchObject({ ageReferenceDate: "2028-01-13", ageReferenceFallback: "arrival_unknown" });
  });

  it("window_start falls back to arrival when the window can't be placed", () => {
    const c = run([
      task("gone", { applies_if: false }),
      task("t", { applies_if: under18, age_on: "window_start", timing: { anchor: "task:gone", offset_days: { from: 400, to: 430 } } }),
      task("u", { applies_if: under18, age_on: "window_start", timing: { offset_days: { from: "TODO", to: "TODO" } } }),
    ]);
    for (const id of ["t", "u"]) {
      expect(find(c, id), id).toMatchObject({ status: "maybe", ageReferenceDate: "2027-03-01", ageReferenceFallback: "window_start_unknown" });
    }
  });

  it("applies to notes_if too", () => {
    const c = run([task("t", { age_on: "today", notes_if: [{ when: under18, text: { en: "n" } }] })]);
    expect(find(c, "t")).toMatchObject({ notes: [{ text: { en: "n" }, status: "applies" }] });
  });

  it("validator: allowed values only, and only when a rule uses an age", () => {
    const b = asBundle();
    const add = (data: object) => b.tasks.push({ file: `tasks/x/${(data as Task).id}.yaml`, data });
    add(task("ok", { applies_if: under18, age_on: "window_start" }));
    add(task("ok_note", { age_on: "today", notes_if: [{ when: under18, text: { en: "n" } }] }));
    add(task("useless", { applies_if: { in: ["goods", { var: "shipping" }] }, age_on: "today" }));
    add(task("by_year_only", { applies_if: { "<": [{ var: "birth_year" }, 2000] }, age_on: "today" }));
    add({ ...task("bad_value"), applies_if: under18, age_on: "birthday" });
    const errs = validateContent(b).errors.map((e) => `${e.id}: ${e.message}`);
    expect(errs.filter((e) => e.startsWith("ok"))).toEqual([]);
    expect(errs).toContain("useless: age_on has no effect: neither applies_if, notes_if nor priority_if uses an age variable");
    expect(errs).toContain("by_year_only: age_on has no effect: neither applies_if, notes_if nor priority_if uses an age variable");
    expect(errs.join("\n")).toMatch(/bad_value: schema: \/age_on must be equal to one of the allowed values/);
  });
});

describe("age_on: a fixed calendar date", () => {
  // Synthetic: 31 December of a September-to-August year. Born 2009 -> exactly 17 on 2026-12-31.
  const schoolYearEnd = { month_day: "12-31", year_starts: "09-01" } as const;

  it("31 December of the September-to-August year containing arrival", () => {
    const c = run([task("t", { applies_if: under18, age_on: schoolYearEnd })]);
    // Arrival 2027-03-01 is in the Sept 2026 - Aug 2027 year: 2026-12-31. Age 17 exactly, so it applies (no maybe).
    expect(find(c, "t")).toMatchObject({ status: "applies", ageReferenceDate: "2026-12-31" });
  });

  it("years_ahead and base: today", () => {
    const c = run([task("t", { applies_if: under18, age_on: { ...schoolYearEnd, years_ahead: 1 } })]);
    expect(find(c, "t")).toMatchObject({ ageReferenceDate: "2027-12-31" });
    expect(c.notApplicable).toEqual(["t"]); // 18 on 2027-12-31
    const d = run([task("t", { applies_if: under18, age_on: { base: "today", month_day: "12-31" } })]);
    expect(find(d, "t")).toMatchObject({ ageReferenceDate: "2026-12-31", status: "applies" });
  });

  it("base: window_start", () => {
    const c = run([task("t", { applies_if: under18, age_on: { base: "window_start", month_day: "09-01", year_starts: "09-01" }, timing: { offset_days: { from: 400, to: 430 } } })]);
    // Window opens 2028-04-04, in the Sept 2027 - Aug 2028 year: 2027-09-01.
    expect(find(c, "t")).toMatchObject({ ageReferenceDate: "2027-09-01" });
  });

  it("keeps the arrival fallback when arrival is unknown", () => {
    const c = run([task("t", { applies_if: under18, age_on: schoolYearEnd })], { ...answers, arrival_date: null });
    expect(find(c, "t")).toMatchObject({ ageReferenceDate: "2026-12-31", ageReferenceFallback: "arrival_unknown" });
  });

  it("the validator rejects impossible month-days", () => {
    for (const md of ["02-29", "02-30", "04-31"]) {
      const b = asBundle();
      b.tasks.push({ file: "tasks/x/t.yaml", data: task("t", { applies_if: under18, age_on: { month_day: md } }) });
      const r = validateContent(b);
      expect(r.errors.map((e) => e.message).join("\n"), md).toMatch(/age_on: not a valid month-day/);
    }
    const b = asBundle();
    b.tasks.push({ file: "tasks/x/t.yaml", data: task("t", { applies_if: under18, age_on: { month_day: "1-5" } }) });
    const bad = validateContent(b);
    expect(bad.errors.length).toBeGreaterThan(0);
  });
});
