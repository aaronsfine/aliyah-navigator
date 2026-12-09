// The engine on the repository's own (placeholder) content: it must run for every kind
// of answer set, and placeholder rules must show as "might apply", never be dropped.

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
      expect(c.items.length + c.notApplicable.length).toBe(content.tasks.length);
      for (const i of c.items) {
        if (JSON.stringify(i.task.applies_if).includes("TODO")) expect(i).toMatchObject({ status: "maybe", maybeReason: "placeholder" });
      }
    });
  }

  it('"none" shipping drops the shipping placeholder task', () => {
    const c = buildChecklist(content, { answers: answerSets.neither, today: "2026-12-09" });
    expect(c.notApplicable).toContain("example_shipping_task");
  });
});
