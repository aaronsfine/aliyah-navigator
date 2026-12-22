// "Whenever it applies" in the app: its own section, never passed, overdue, urgent or done, no
// checkbox; the repo's lease and stay-abroad steps use it (owner decision 2026-12-12).

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { Answers, ContentDocument, Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { planChecklist } from "../../src/app/plan";
import { renderChecklist, renderStep } from "../../src/app/render";
import { timingText } from "../../src/app/format";
import { emptyState } from "../../src/app/state";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const persona = (name: string) => JSON.parse(readFileSync(join(root, "personas", `${name}.json`), "utf8")) as { answers: Answers; today: string };
const WHENEVER = ["housing_rental_lease_check", "btl_report_stay_abroad"];
/** Every whenever task in the content (H2 added more); WHENEVER are the two these tests use by name. */
const ALL_WHENEVER = new Set(repo.tasks.filter((t) => t.timing.anchor === "whenever").map((t) => t.id));

describe("whenever steps in the app", () => {
  it("the lease check and the stay-abroad report are whenever steps", () => {
    for (const id of WHENEVER) expect(repo.tasks.find((t) => t.id === id)!.timing.anchor).toBe("whenever");
  });

  it.each(["couple_2023", "family"])("stay in Whenever it applies, for an old and a future arrival: %s", (name) => {
    const p = persona(name);
    for (const today of [p.today, "2036-01-01"]) {
      const plan = planChecklist(buildChecklist(repo, { answers: p.answers, today }), { review: {} }, today);
      const group = plan.groups.find((g) => g.phase === "whenever")!;
      const ids = group.items.map((x) => x.item.task.id);
      for (const id of WHENEVER) expect(ids).toContain(id);
      for (const id of ids) expect(ALL_WHENEVER.has(id), id).toBe(true);
      // Every whenever step on the list is in this section and nowhere else.
      const all = buildChecklist(repo, { answers: p.answers, today }).items.filter((i) => ALL_WHENEVER.has(i.task.id)).map((i) => i.task.id);
      expect([...ids].sort()).toEqual([...all].sort());
      for (const x of group.items) expect(x).toMatchObject({ passed: false, review: null, urgent: false });
      const elsewhere = [...plan.review, ...plan.missed, ...plan.now, ...plan.done].map((x) => x.item.task.id);
      for (const id of ids) expect(elsewhere).not.toContain(id);
    }
  });

  it("stay in their section even if stored as done or answered", () => {
    const p = persona("couple_2023");
    const completed = { housing_rental_lease_check: "2024-01-01" };
    const plan = planChecklist(buildChecklist(repo, { answers: p.answers, today: p.today, completed }), { review: { btl_report_stay_abroad: "handled" } }, p.today);
    const ids = plan.groups.find((g) => g.phase === "whenever")!.items.map((x) => x.item.task.id);
    for (const id of WHENEVER) expect(ids).toContain(id);
    expect(plan.done.map((x) => x.item.task.id)).not.toContain("housing_rental_lease_check");
    const out = renderChecklist(repo, { ...emptyState(), answers: p.answers, completed, finished: true }, p.today).value;
    const card = out.slice(out.indexOf('id="item-housing_rental_lease_check"'));
    expect(card.slice(0, card.indexOf("</li>"))).not.toMatch(/ done"|Done on /);
  });

  it("render in Only if it applies to you with the trigger, and can't be marked done", () => {
    const p = persona("family");
    const out = renderChecklist(repo, { ...emptyState(), answers: p.answers, finished: true }, p.today).value;
    const group = out.slice(out.indexOf('id="sec-conditional"'), out.indexOf("</section>", out.indexOf('id="sec-conditional"')));
    expect(group).toContain("Only if it applies to you");
    expect(group).toContain('<span class="row-date">Before you sign any lease</span>');
    for (const id of WHENEVER) {
      expect(group).toContain(`id="item-${id}"`);
      const step = renderStep(repo, { ...emptyState(), answers: p.answers, finished: true }, p.today, id).value;
      expect(step).not.toMatch(/data-action="(mark-done|undo-done|skip-step)"/);
    }
    const c = buildChecklist(repo, { answers: p.answers, today: p.today });
    expect(timingText(c.items.find((i) => i.task.id === "btl_report_stay_abroad")!)).toEqual({ when: "Before each long stay abroad", kind: "When", estimated: false });
  });
});
