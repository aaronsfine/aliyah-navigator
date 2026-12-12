// U1 (docs/specs/u1-ui.md): the "Next up" home, the compact full list, the details view, and the
// disclosure fix (a step's notes are inside the part that expands, never below a closed one).

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { Answers, ContentDocument, Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { planChecklist } from "../../src/app/plan";
import { dayCount, homeView } from "../../src/app/home";
import { renderChecklist, renderHome, renderStep, ROWS_SHOWN } from "../../src/app/render";
import { emptyState } from "../../src/app/state";
import { escapeHtml } from "../../src/app/html";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const persona = (name: string) => JSON.parse(readFileSync(join(root, "personas", `${name}.json`), "utf8")) as { answers: Answers; today: string };
const stateOf = (answers: Answers) => ({ ...emptyState(), answers, finished: true });
/** The markup of one list row (from its <li> to its end). */
const rowOf = (out: string, id: string) => {
  const from = out.indexOf(`<li class="item row`, out.lastIndexOf(`id="item-${id}"`) - 80);
  return out.slice(from, out.indexOf("\n  </li>", from));
};

describe("the disclosure fix", () => {
  const p = persona("family");
  const out = renderChecklist(repo, stateOf(p.answers), p.today).value;
  const c = buildChecklist(repo, { answers: p.answers, today: p.today });
  const withNotes = c.items.filter((i) => i.notes.some((n) => !n.sourceNote));

  it("has steps with notes to check", () => {
    expect(withNotes.length).toBeGreaterThan(3);
  });

  it("puts every note inside the row's expanding part, which starts closed", () => {
    for (const i of withNotes) {
      const row = rowOf(out, i.task.id);
      const more = row.indexOf('class="row-more"');
      expect(more, i.task.id).toBeGreaterThan(0);
      expect(row.slice(more, more + 120), i.task.id).toContain("hidden");
      expect(row.indexOf('<ul class="notes">'), i.task.id).toBeGreaterThan(more);
      expect(row, i.task.id).toContain('aria-expanded="false"');
    }
  });

  it("opens the row when it is expanded", () => {
    const id = withNotes[0]!.task.id;
    const open = renderChecklist(repo, stateOf(p.answers), p.today, undefined, { expanded: new Set([id]), showAll: new Set() }).value;
    const row = rowOf(open, id);
    expect(row).toContain('aria-expanded="true"');
    expect(row.slice(row.indexOf('class="row-more"'), row.indexOf('class="row-more"') + 120)).not.toContain("hidden");
  });
});

describe("rows on the home screen and in print", () => {
  it("expands a passed step's row on the home screen", () => {
    const p = persona("couple_2023");
    const plan = planChecklist(buildChecklist(repo, { answers: p.answers, today: p.today }), { review: {} }, p.today);
    const id = plan.review[0]!.item.task.id;
    const out = renderHome(repo, stateOf(p.answers), p.today, undefined, { expanded: new Set([id]), showAll: new Set() }).value;
    const row = rowOf(out, id);
    expect(row).toContain('aria-expanded="true"');
    expect(row.slice(row.indexOf('class="row-more"'), row.indexOf('class="row-more"') + 120)).not.toContain("hidden");
  });

  it("gives every row a print block with its steps, where and cost", () => {
    const p = persona("family");
    const c = buildChecklist(repo, { answers: p.answers, today: p.today });
    const out = renderChecklist(repo, stateOf(p.answers), p.today).value;
    const withCost = c.items.find((i) => i.task.cost && i.task.where?.office)!;
    const row = rowOf(out, withCost.task.id);
    const print = row.slice(row.indexOf('class="print-only"'));
    expect(print).toContain('<ol class="steps">');
    expect(print).toContain("<strong>Where:</strong>");
    expect(print).toContain("<strong>Cost:</strong>");
  });
});

describe("the full list", () => {
  const p = persona("family");
  const c = buildChecklist(repo, { answers: p.answers, today: p.today });
  const out = renderChecklist(repo, stateOf(p.answers), p.today).value;

  it("has every step exactly once", () => {
    for (const i of c.items) expect(out.split(`id="item-${i.task.id}"`).length - 1, i.task.id).toBe(1);
  });

  it(`shows ${ROWS_SHOWN} rows per section, then Show N more`, () => {
    const plan = planChecklist(c, { review: {} }, p.today);
    const big = plan.groups.find((g) => g.items.length > ROWS_SHOWN)!;
    expect(out).toContain(`data-section="sec-${big.phase}">Show ${big.items.length - ROWS_SHOWN} more</button>`);
    const all = renderChecklist(repo, stateOf(p.answers), p.today, undefined, { expanded: new Set(), showAll: new Set([`sec-${big.phase}`]) }).value;
    expect(all).not.toContain(`data-section="sec-${big.phase}">Show`);
  });

  it("has a chip for each section, with its count", () => {
    expect(out).toMatch(/data-target="sec-now">Now <span class="count">\d+<\/span>/);
    expect(out).toContain('data-target="sec-whenever">Whenever it applies');
  });
});

describe("the details view", () => {
  it("has everything: steps, bring, where, why, source notes, sources and the report link", () => {
    const p = persona("family");
    const site = { repo: "example-owner/aliyah-navigator", version: "abc1234", contact: null };
    const out = renderStep(repo, stateOf(p.answers), p.today, "travel_first_three_months", site).value;
    for (const part of ["<h2>What to do</h2>", "<h2>Why this is on your list</h2>", 'class="source-notes"', 'class="verification"', "Report a problem with this step"]) {
      expect(out).toContain(part);
    }
  });

  it("says so for a step that isn't on the list", () => {
    expect(renderStep(repo, stateOf(persona("family").answers), "2026-12-09", "no_such_step").value).toContain("This step isn't on your list");
  });
});

describe("the home screen", () => {
  it.each(["family", "couple_2023", "minimal"])("shows the first open step as the hero, and counts: %s", (name) => {
    const p = persona(name);
    const c = buildChecklist(repo, { answers: p.answers, today: p.today });
    const plan = planChecklist(c, { review: {} }, p.today);
    const home = homeView(plan);
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    if (home.hero) {
      expect(home.hero.item.task.id).toBe((plan.now[0] ?? plan.groups.find((g) => !["long_running", "whenever", "unplaced"].includes(g.phase))!.items[0])!.item.task.id);
      expect(out).toContain(`<h2 id="sec-hero" tabindex="-1">${escapeHtml(home.hero.item.task.title.en)}</h2>`);
    }
    expect(home.total).toBe(c.items.filter((i) => i.phase !== "whenever").length);
    expect(out).toContain(`aria-label="${home.done} of ${home.total} steps done"`);
    expect(out).toContain(`All ${c.items.length} steps`);
    expect(home.comingUp.length).toBeLessThanOrEqual(3);
    if (home.whenever) expect(out).toContain('data-target="sec-whenever"');
  });

  it("counts the days", () => {
    expect(dayCount("2026-12-09", "2026-12-04")).toBe("Day 6 in Israel");
    expect(dayCount("2026-12-09", "2026-12-09")).toBe("Day 1 in Israel");
    expect(dayCount("2026-12-09", "2026-12-10")).toBe("Arriving tomorrow");
    expect(dayCount("2026-12-09", "2027-01-12")).toBe("Arriving in 34 days");
    expect(dayCount("2026-12-09", null)).toBeNull();
  });

  it("shows 3 passed steps, then Show N more, and keeps Mark all", () => {
    const p = persona("couple_2023");
    const plan = planChecklist(buildChecklist(repo, { answers: p.answers, today: p.today }), { review: {} }, p.today);
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(plan.review.length).toBeGreaterThan(3);
    expect(out).toContain(`data-section="sec-review">Show ${plan.review.length - 3} more</button>`);
    expect(out).toContain(`mark all ${plan.review.length} as done`);
  });

  it("names the whenever steps' situations, only those on the list", () => {
    const p = persona("retiree");
    const c = buildChecklist(repo, { answers: p.answers, today: p.today });
    const ids = c.items.filter((i) => i.phase === "whenever").map((i) => i.task.id);
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(out.includes("before you sign any lease")).toBe(ids.includes("housing_rental_lease_check"));
    if (ids.length === 1) expect(out).toContain("1 step has no date: it applies each time its situation comes up");
  });

  it("asks about passed steps above the hero", () => {
    const p = persona("couple_2023");
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(out.indexOf("Did you already do these?")).toBeGreaterThan(0);
    expect(out.indexOf("Did you already do these?")).toBeLessThan(out.indexOf('id="sec-hero"'));
  });
});
