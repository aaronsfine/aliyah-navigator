// Audit 2026-12-23, #2 and #3: a yearly step is decided again for each year, with that year's ages.
// The first part uses synthetic tasks; the second the real content's own two steps.

import { describe, expect, it } from "vitest";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import { buildChecklist } from "../../src/engine";
import type { Answers, Question, Task } from "../../src/content/types";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const repo = { questions: bundle.questions.map((f) => f.data as Question), tasks: bundle.tasks.map((f) => f.data as Task) };
const TODAY = "2026-12-23";
const items = (id: string, answers: Record<string, unknown>, today = TODAY) =>
  buildChecklist(repo, { answers: { aliyah_basis: "oleh", ...answers } as Answers, today }).items.filter((i) => i.task.id.split("@")[0] === id);
const show = (...a: Parameters<typeof items>) => items(...a).map((i) => `${i.task.id.split("@")[1]} ${i.window?.fromDate}..${i.window?.toDate}`);

describe("self-employed pension: 31 December of each tax year (#2)", () => {
  const id = "work_pension_self_employed";
  const me = { work_situation: ["self_employed"], birth_year: 1985 };
  it("shows this year's deadline to someone who arrived in an earlier year", () => {
    expect(show(id, { ...me, arrival_date: "2025-03-10" })).toEqual(["2025 2025-07-01..2025-12-31", "2026 2026-07-01..2026-12-31"]);
    expect(items(id, { ...me, arrival_date: "2025-03-10" }).at(-1)).toMatchObject({ overdue: false, hardDeadline: true });
  });
  it("starts with the arrival year", () => {
    expect(show(id, { ...me, arrival_date: "2027-03-10" })).toEqual(["2027 2027-07-01..2027-12-31"]);
  });
  it("uses the age at the end of each tax year (21 or over)", () => {
    expect(show(id, { ...me, birth_year: 2005, arrival_date: "2024-03-10" })).toEqual(["2026 2026-07-01..2026-12-31"]);
    expect(show(id, { ...me, birth_year: 2006, arrival_date: "2024-03-10" })).toEqual([]);
  });
});

describe("registration for the next school year: every winter, by that year's ages (#3)", () => {
  const id = "edu_register_next_year";
  it("a child who reaches 3 a year later gets the next season", () => {
    expect(show(id, { children: [2024], arrival_date: "2026-06-20" })).toEqual(["2027 2027-01-19..2027-02-08"]);
  });
  it("kindergarten comes back every year: the last season and the next one", () => {
    expect(show(id, { children: [2022], arrival_date: "2024-10-01" })).toEqual(["2026 2026-01-19..2026-02-08", "2027 2027-01-19..2027-02-08"]);
  });
  it("arriving after the season: that season (its steps say what to do then) and the one after arrival", () => {
    expect(show(id, { children: [2023], arrival_date: "2026-08-20" })).toEqual(["2026 2026-01-19..2026-02-08", "2027 2027-01-19..2027-02-08"]);
    expect(show(id, { children: [2024], arrival_date: "2027-07-05" })).toEqual(["2027 2027-01-19..2027-02-08", "2028 2028-01-19..2028-02-08"]);
  });
  it("stops after grade 1", () => {
    expect(show(id, { children: [2020], arrival_date: "2024-10-01" })).toEqual(["2026 2026-01-19..2026-02-08"]);
    expect(show(id, { children: [2018], arrival_date: "2025-10-01" })).toEqual([]);
  });
  it("two seasons on one list can be told apart", () => {
    const titles = items(id, { children: [2022], arrival_date: "2024-10-01" }).map((i) => i.task.brief!.title.en);
    expect(new Set(titles).size).toBe(2);
  });
  it("without an arrival date it stays one undated item", () => {
    expect(items(id, { children: [2022] }).map((i) => i.task.id)).toEqual([id]);
  });
  it("a step no year needs is listed as not applying, once", () => {
    const c = buildChecklist(repo, { answers: { aliyah_basis: "oleh", children: [], arrival_date: "2026-06-20" } as Answers, today: TODAY });
    expect(c.notApplicable.filter((x) => x.startsWith(id))).toEqual([id]);
  });
});
