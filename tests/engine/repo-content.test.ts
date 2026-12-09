// The engine on the repository's own content: it must run for every kind of answer set,
// and rules with TODO placeholders must show as "might apply", never be dropped.

import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import { buildChecklist } from "../../src/engine";
import type { Answers, Question, Task } from "../../src/content/types";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const content = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
};

const answerSets: Record<string, Answers> = {
  minimal: { arrival_date: null, aliyah_basis: "unsure" },
  full: {
    arrival_date: "2027-03-01", aliyah_basis: "oleh", birth_year: 1980, marital_status: "married",
    children: [2015, null], work_situation: ["employee"], shipping: "household_goods", car_plan: "import_car",
  },
  neither: { arrival_date: "2027-03-01", aliyah_basis: "unsure", shipping: "none", children: [] },
};

describe("engine on repository content", () => {
  for (const [name, answers] of Object.entries(answerSets)) {
    it(`builds a checklist: ${name}`, () => {
      const c = buildChecklist(content, { answers, today: "2026-12-09" });
      // Birthday tasks become one item per birth year (`<task>@<year>`): count content tasks.
      const onList = new Set(c.items.map((i) => i.task.id.replace(/@.*$/, "")));
      expect(onList.size + c.notApplicable.length).toBe(content.tasks.length);
      for (const i of c.items) {
        if (JSON.stringify(i.task.applies_if).includes("TODO")) expect(i).toMatchObject({ status: "maybe", maybeReason: "placeholder" });
      }
    });
  }

  it('shipping "none" drops the household-shipment tasks', () => {
    const c = buildChecklist(content, { answers: answerSets.neither, today: "2026-12-09" });
    expect(c.notApplicable).toContain("customs_plan_household_shipment");
    expect(c.notApplicable).toContain("customs_release_household_shipment");
  });

  // Owner decision (C1.2): IDF policy. Only arrivals aged 18-21 are presented as drafted.
  // Birth years are synthetic; arrival 2027-07-01, so a 2007 birth year is age 19 or 20.
  const armyItems = (birth_year: number) => {
    const answers: Answers = { arrival_date: "2027-07-01", aliyah_basis: "oleh", birth_year };
    const c = buildChecklist(content, { answers, today: "2026-12-09" });
    const ids = (s: string) => c.items.filter((i) => i.status === s && i.task.id.startsWith("army_")).map((i) => i.task.id);
    return { applies: ids("applies"), maybe: ids("maybe") };
  };
  it.each([
    [2007, "army_check_service_obligation"],
    [2003, "army_volunteer_22_27"],
    [1996, "army_older_olim_info"],
  ])("army: birth year %i applies %s, and only that age item", (year, expected) => {
    const ageItems = ["army_check_service_obligation", "army_volunteer_22_27", "army_older_olim_info"];
    const { applies, maybe } = armyItems(year);
    expect(applies).toContain(expected);
    expect([...applies, ...maybe].filter((id) => ageItems.includes(id))).toEqual([expected]);
  });
  // (1999 would be 27 or 28 at arrival: the volunteer-path first call-up then "might apply".)
  it("army: nobody over 27 at arrival gets the draft-obligation task", () => {
    for (const year of [1998, 1990, 1970]) {
      const { applies, maybe } = armyItems(year);
      expect([...applies, ...maybe]).not.toContain("army_check_service_obligation");
      expect([...applies, ...maybe]).not.toContain("army_tzav_rishon_after_aliyah");
    }
  });
});
