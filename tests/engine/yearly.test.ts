// Yearly steps (timing.repeat "yearly", owner decision 2026-12-13): one item per year, from the
// first due date after arrival up to the next one still to come. Synthetic tasks only.

import { describe, expect, it } from "vitest";
import { buildChecklist, YEARLY_ITEMS } from "../../src/engine";
import type { Answers, Task } from "../../src/content/types";
import { questions, task } from "./fixture-content";

const yearly = (id: string): Task => ({
  ...task(id),
  timing: { anchor: "fixed_date", fixed_date: { month_day: "04-15", year_starts: "04-16" }, offset_days: { from: -104, to: 0 }, hard_deadline: true, repeat: "yearly" },
});
const build = (arrival: string | null, today: string, completed?: Record<string, string>) =>
  buildChecklist({ questions, tasks: [yearly("ret")] }, { answers: { arrival_date: arrival, status: "status_a" } as unknown as Answers, today, completed });
const ids = (c: ReturnType<typeof build>) => c.items.map((i) => i.task.id);

describe("yearly steps", () => {
  it("someone arriving later this year gets the first due date after arrival only", () => {
    const c = build("2027-03-01", "2026-12-13");
    expect(ids(c)).toEqual(["ret@2027"]);
    expect(c.items[0]!.window).toMatchObject({ toDate: "2027-04-15" });
    expect(c.items[0]!.task.title.en).toContain("(due 2027)");
  });
  it("someone already here gets each year since arrival, up to the next one to come", () => {
    const c = build("2024-09-01", "2026-12-13");
    expect(ids(c)).toEqual(["ret@2025", "ret@2026", "ret@2027"]);
    expect(c.items.find((i) => i.task.id === "ret@2027")!.overdue).toBe(false);
    expect(c.items.find((i) => i.task.id === "ret@2026")!.overdue).toBe(true);
  });
  it("on the due date itself, that year is the latest; the next year comes the day after", () => {
    expect(ids(build("2025-01-01", "2026-04-15")).at(-1)).toBe("ret@2026");
    expect(ids(build("2025-01-01", "2026-04-16")).at(-1)).toBe("ret@2027");
  });
  it(`shows at most ${YEARLY_ITEMS} years, the latest`, () => {
    const c = build("2010-01-01", "2026-12-13");
    expect(ids(c)).toEqual(["ret@2024", "ret@2025", "ret@2026", "ret@2027"].slice(-YEARLY_ITEMS));
  });
  it("each year is marked done on its own", () => {
    const c = build("2024-09-01", "2026-12-13", { "ret@2025": "2025-04-01" });
    expect(c.items.map((i) => i.completedOn)).toEqual(["2025-04-01", null, null]);
  });
  it("a date stored under the plain id (before yearly steps) counts for the first year only", () => {
    const c = build("2024-09-01", "2026-12-13", { ret: "2025-04-10" });
    expect(c.items.map((i) => i.completedOn)).toEqual(["2025-04-10", null, null]);
  });
  it("a window that opens on 1 January opens on 1 January in a leap year too", () => {
    const c = build("2023-06-01", "2026-12-13");
    expect(c.items.find((i) => i.task.id === "ret@2024")!.window).toMatchObject({ fromDate: "2024-01-01", toDate: "2024-04-15" });
    expect(c.items.find((i) => i.task.id === "ret@2025")!.window).toMatchObject({ fromDate: "2025-01-01", toDate: "2025-04-15" });
  });
  it("without an arrival date it stays one undated item", () => {
    const c = build(null, "2026-12-13");
    expect(ids(c)).toEqual(["ret"]);
    expect(c.items[0]!.unplaced).toBe("no_arrival_date");
  });
  it("rejects a stored done date for an unknown year id format", () => {
    expect(() => build("2024-09-01", "2026-12-13", { "ret@unknown": "2025-04-01" })).toThrow();
  });
});
