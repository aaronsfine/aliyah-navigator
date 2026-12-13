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
import { byDeadline, dayCount, homeView } from "../../src/app/home";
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
  it.each(["family", "couple_2023", "minimal", "retiree"])("shows the open step with the earliest deadline as the hero, and counts: %s", (name) => {
    const p = persona(name);
    const c = buildChecklist(repo, { answers: p.answers, today: p.today });
    const plan = planChecklist(c, { review: {} }, p.today);
    const home = homeView(plan);
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    if (home.hero) {
      // No open step in "To do now" or a dated phase ends before the hero.
      const open = [...plan.now, ...plan.groups.filter((g) => !["long_running", "whenever", "unplaced"].includes(g.phase)).flatMap((g) => g.items)];
      for (const o of open) expect(byDeadline(home.hero.item, o.item), o.item.task.id).toBeLessThanOrEqual(0);
      const order = [home.hero, ...home.comingUp];
      for (let k = 1; k < order.length; k++) expect(byDeadline(order[k - 1]!.item, order[k]!.item)).toBeLessThanOrEqual(0);
      expect(out).toContain(`<h2 id="sec-hero" tabindex="-1">${escapeHtml(home.hero.item.task.title.en)}</h2>`);
    }
    // Progress counts dated steps only; the button counts every step, and the line under the day
    // count adds them up (U2).
    expect(home.total).toBe(c.items.filter((i) => i.phase !== "whenever" && i.phase !== "unplaced").length);
    expect(home.all).toBe(c.items.length);
    expect(home.total + home.whenever + home.unplaced).toBe(c.items.length);
    expect(out).toContain(`aria-label="${home.done} of ${home.total} steps with a date done"`);
    expect(out).toContain("steps with a date done</p>");
    expect(out).toContain(`All ${c.items.length} steps`);
    expect(out).toMatch(new RegExp(`${c.items.length} steps(:|, all with a date)`));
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

// U2: synthetic items (fake ids), only the fields byDeadline reads.
describe("byDeadline (U2: Next up is the earliest deadline, Essential breaking ties)", () => {
  const item = (id: string, priority: string, toDate: string | null, fromDate = "2026-01-01") =>
    ({ task: { id, priority }, window: toDate ? { fromDate, toDate, fromDay: 0, toDay: 1 } : null }) as unknown as Parameters<typeof byDeadline>[0];
  const sort = (xs: ReturnType<typeof item>[]) => [...xs].sort(byDeadline).map((x) => x.task.id);

  it("puts the earliest last day first, whatever the start", () => {
    expect(sort([item("fake_late", "critical", "2027-02-03", "2026-10-01"), item("fake_soon", "important", "2026-12-31", "2026-12-20")])).toEqual(["fake_soon", "fake_late"]);
  });
  it("puts Essential first on the same day, then Important, then Optional", () => {
    expect(sort([item("fake_opt", "optional", "2027-01-10"), item("fake_imp", "important", "2027-01-10"), item("fake_ess", "critical", "2027-01-10")])).toEqual(["fake_ess", "fake_imp", "fake_opt"]);
  });
  it("compares arrival-day offsets when there are no dates (no arrival date yet)", () => {
    const byDay = (id: string, priority: string, toDay: number) => ({ task: { id, priority }, window: { fromDay: 0, toDay } }) as unknown as Parameters<typeof byDeadline>[0];
    expect([byDay("fake_d90", "critical", 90), byDay("fake_d7", "optional", 7), byDay("fake_d7e", "critical", 7)].sort(byDeadline).map((x) => x.task.id)).toEqual(["fake_d7e", "fake_d7", "fake_d90"]);
  });
  it("puts a step with no last day after every dated one", () => {
    expect(sort([item("fake_none", "critical", null), item("fake_dated", "optional", "2030-01-01")])).toEqual(["fake_dated", "fake_none"]);
  });
});

describe("the home screen's layout (U2)", () => {
  const p = persona("family");
  const out = renderHome(repo, stateOf(p.answers), p.today).value;
  it("has Clear my data in the privacy card, not in the top action row", () => {
    const toolbar = out.slice(out.indexOf('class="buttons toolbar'), out.indexOf("</div>", out.indexOf('class="buttons toolbar')));
    expect(toolbar).not.toContain('data-action="clear"');
    const privacy = out.slice(out.indexOf('class="privacy"'), out.indexOf("</section>", out.indexOf('class="privacy"')));
    expect(privacy).toContain('data-action="clear"');
    expect(out.split('data-action="clear"').length - 1).toBe(1);
  });
  it("puts Next up and Coming up in the main column and the other cards in the side column", () => {
    const main = out.indexOf('class="home-main"');
    const side = out.indexOf('class="home-side"');
    expect(main).toBeGreaterThan(-1);
    expect(out.indexOf('id="sec-hero"')).toBeGreaterThan(main);
    expect(out.indexOf('id="sec-hero"')).toBeLessThan(side);
    for (const id of ["sec-norush", "sec-whenever-line", "sec-unplaced-line"]) if (out.includes(`id="${id}"`)) expect(out.indexOf(`id="${id}"`), id).toBeGreaterThan(side);
  });
  it("marks the hero's description for the 3-line clamp and keeps the Bring list and Details", () => {
    const hero = out.slice(out.indexOf('class="hero"'), out.indexOf("</section>", out.indexOf('class="hero"')));
    expect(hero).toContain('class="hero-summary"');
    expect(hero).toContain(">Details</a>");
  });
  it("keeps the Bring list on a hero that has documents", () => {
    const q = persona("single_adult"); // its hero, the aliyah application, has documents
    const o = renderHome(repo, stateOf(q.answers), q.today).value;
    const hero = o.slice(o.indexOf('class="hero"'), o.indexOf("</section>", o.indexOf('class="hero"')));
    expect(hero).toContain('class="hero-summary"');
    expect(hero).toContain('<ul class="bring">');
  });
});
