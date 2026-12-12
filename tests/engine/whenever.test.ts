// "Whenever it applies" steps (timing.anchor "whenever", owner decision 2026-12-12): no date,
// their own phase, never overdue. Synthetic tasks only.

import { describe, expect, it } from "vitest";
import { buildChecklist } from "../../src/engine";
import type { Answers, Task } from "../../src/content/types";
import { questions, task } from "./fixture-content";

const TODAY = "2026-12-09";
const whenever = (id: string, over: Partial<Task> = {}): Task => {
  const t = task(id, over);
  return { ...t, timing: { anchor: "whenever", trigger: { en: "Before you sign any lease" } } };
};
const build = (tasks: Task[], answers: Answers = { arrival_date: "2020-01-01", status: "status_a" }, completed?: Record<string, string>, today = TODAY) =>
  buildChecklist({ questions, tasks }, { answers, today, completed });
const item = (c: ReturnType<typeof build>, id: string) => c.items.find((i) => i.task.id === id)!;

describe("whenever steps", () => {
  it("go in the whenever phase with no window, no deadline and their trigger", () => {
    const i = item(build([whenever("w")]), "w");
    expect(i).toMatchObject({ phase: "whenever", window: null, hardDeadline: false, overdue: false, trigger: { en: "Before you sign any lease" } });
    expect(i.unplaced).toBeUndefined();
  });

  it("are never overdue, however long ago arrival was", () => {
    const c = build([whenever("w"), task("dated", { timing: { anchor: "arrival", offset_days: { from: 0, to: 30 }, hard_deadline: true } })]);
    expect(item(c, "w").overdue).toBe(false);
    expect(item(c, "dated").overdue).toBe(true);
  });

  it("ignore a stored done date (they come up again)", () => {
    expect(item(build([whenever("w")], undefined, { w: "2024-01-01" }), "w").completedOn).toBeNull();
  });

  it("work without an arrival date, and keep the might-apply status", () => {
    const c = build([whenever("w", { applies_if: { "==": [{ var: "status" }, "status_a"] } })], { status: null } as unknown as Answers);
    expect(item(c, "w")).toMatchObject({ phase: "whenever", status: "maybe" });
  });

  it("form their own group, after the dated phases and before unplaced", () => {
    const c = build([
      whenever("w"),
      task("long", { timing: { anchor: "arrival", offset_days: { from: 0, to: 400 }, hard_deadline: false } }),
      task("todo", { timing: { anchor: "arrival", offset_days: { from: "TODO: x", to: 10 }, hard_deadline: false } }),
    ]);
    expect(c.groups.map((g) => g.phase)).toEqual(["long_running", "whenever", "unplaced"]);
  });

  it("a dated task that requires a whenever step still gets its window", () => {
    const c = build([whenever("w"), task("t", { requires: ["w"] })]);
    expect(item(c, "t").window?.fromDay).toBe(0);
    expect(c.warnings).toEqual([]);
    expect(c.items.map((i) => i.task.id)).toEqual(["w", "t"]);
  });
});
