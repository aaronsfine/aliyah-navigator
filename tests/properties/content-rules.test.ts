// T1: what the property tests read from the real content's rules (see properties.ts).
import { describe, expect, it } from "vitest";
import { ARRIVAL_WINDOWS, DRAFT_STOP_AGE, DRAFT_TASK_IDS, DRAFT_TASKS } from "./properties";

describe("rules the property tests rely on", () => {
  it("draft obligations stop at the age given in the backlog (22)", () => {
    // If this fails, the content and the backlog disagree: log it in docs/blockers.md.
    expect(DRAFT_TASKS.map((d) => d.task.id)).toEqual(DRAFT_TASK_IDS); // a renamed task fails here
    for (const d of DRAFT_TASKS) expect(d.max.length, d.task.id).toBeGreaterThan(0);
    expect(DRAFT_STOP_AGE).toBe(22);
  });
  it("finds the arrival-date windows", () => {
    const ids = ARRIVAL_WINDOWS.map((w) => w.task.id);
    expect(ids).toContain("tax_2026_israeli_income_exemption");
    expect(ids).toContain("tax_foreign_income_reporting");
    for (const w of ARRIVAL_WINDOWS) expect(w.from ?? w.to).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
