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
  it("a business opened from July has its first deadline the next year (owner decision 2026-12-24)", () => {
    expect(show(id, { ...me, arrival_date: "2027-06-30" })).toEqual(["2027 2027-07-01..2027-12-31"]);
    expect(show(id, { ...me, arrival_date: "2027-07-01" })).toEqual(["2028 2028-07-01..2028-12-31"]);
    expect(show(id, { ...me, arrival_date: "2026-08-10" })).toEqual(["2027 2027-07-01..2027-12-31"]);
  });
  it("uses the day the business was opened once it is given; until then no deadline is dropped", () => {
    const from = (arrival_date: string, opened?: string) =>
      buildChecklist(repo, { answers: { aliyah_basis: "oleh", ...me, arrival_date } as Answers, today: TODAY, completed: opened ? { tax_open_business_file: opened } : {} })
        .items.map((i) => i.task.id).filter((x) => x.startsWith(id));
    expect(from("2026-03-10")).toEqual([`${id}@2026`]);
    expect(from("2026-03-10", "2026-06-30")).toEqual([`${id}@2026`]);
    expect(from("2026-03-10", "2026-07-01")).toEqual([`${id}@2027`]);
    expect(from("2024-03-10", "2025-09-01")).toEqual([`${id}@2026`]);
    expect(from("2026-08-10", "2026-02-01")).toEqual([`${id}@2026`]); // opened before aliyah
  });
  it("the age still belongs to its own year when the first year moves on", () => {
    expect(show(id, { ...me, birth_year: 2006, arrival_date: "2026-08-10" })).toEqual(["2027 2027-07-01..2027-12-31"]);
    expect(show(id, { ...me, birth_year: 2007, arrival_date: "2026-08-10" })).toEqual([]);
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

describe("a child who turns 3 only in the coming school year, arriving after the winter season (owner decision 2026-12-24)", () => {
  const id = "edu_ask_register_turning_3";
  const on = (children: (number | null)[], arrival_date: string | null, today = TODAY) => items(id, { children, arrival_date }, today);
  it("shows with no date and no deadline", () => {
    const [i] = on([2024], "2027-04-10");
    expect(i).toMatchObject({ status: "applies", window: null, unplaced: "timing_todo", hardDeadline: false, overdue: false });
  });
  it("only for arrivals after the season and before the school year", () => {
    const shown = (d: string) => on([2024], d).length === 1;
    expect(["2027-02-08", "2027-02-09", "2027-08-31", "2027-09-01"].map(shown)).toEqual([false, true, true, false]);
  });
  it("only for that age: a child of 3 has the 30-day step, a younger one has a season to come", () => {
    expect([2022, 2023, 2024, 2025].map((y) => on([y], "2027-04-10").length)).toEqual([0, 0, 1, 0]);
    expect(items("edu_register_children_school", { children: [2023], arrival_date: "2027-04-10" })).toHaveLength(1);
    expect(items("edu_register_children_school", { children: [2024], arrival_date: "2027-04-10" })).toHaveLength(0);
  });
  it("shows for the younger child next to an older one", () => {
    expect(on([2018, 2024], "2027-04-10")).toHaveLength(1);
  });
  it("leaves the list when that school year starts, unless it was done", () => {
    expect(on([2024], "2027-04-10", "2027-08-31")).toHaveLength(1);
    expect(on([2024], "2027-04-10", "2027-09-01")).toHaveLength(0);
    const done = buildChecklist(repo, { answers: { aliyah_basis: "oleh", children: [2024], arrival_date: "2027-04-10" } as Answers, today: "2027-09-01", completed: { [id]: "2027-05-01" } });
    expect(done.items.find((i) => i.task.id === id)?.completedOn).toBe("2027-05-01");
  });
  it("might apply while arrival is undecided, and never without a child that age", () => {
    expect(on([2024], null)[0]).toMatchObject({ status: "maybe", uncertainQuestions: ["arrival_date"] });
    expect(on([], null)).toHaveLength(0);
    expect(on([2015], null)).toHaveLength(0);
  });
});
