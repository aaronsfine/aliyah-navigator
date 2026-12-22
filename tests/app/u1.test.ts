// The simple view (docs/simple-view.md, which replaced the U1/U2 layout): one next step with "Done"
// and "Not now", a step page in a fixed order that never hides a warning, and All my steps in a few
// groups. Uses the repository content and personas/; synthetic items say so.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { Answers, ContentDocument, Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { addDays } from "../../src/engine/dates";
import { briefProblems } from "../../src/content/brief";
import { doThis, firstAction, firstActionProblems } from "../../src/content/first-action";
import { planChecklist } from "../../src/app/plan";
import { byDeadline, GROUPS, homeView, stepGroups } from "../../src/app/home";
import { escapeHtml } from "../../src/app/html";
import { byWhen } from "../../src/app/format";
import { renderChecklist, renderHome, renderStep, shortTitle, warningsOf } from "../../src/app/render";
import { emptyState, markDone, parseState, serializeState, skip, unskip } from "../../src/app/state";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const persona = (name: string) => {
  const d = JSON.parse(readFileSync(join(root, "personas", `${name}.json`), "utf8")) as { answers: Answers; today?: string };
  return { answers: d.answers, today: d.today ?? "2026-12-09" };
};
const PERSONAS = ["family", "single_adult", "couple_2023", "minimal", "retiree"];
const stateOf = (answers: Answers) => ({ ...emptyState(), answers, finished: true });
const setup = (name: string, skipped: Record<string, string> = {}) => {
  const p = persona(name);
  const c = buildChecklist(repo, { answers: p.answers, today: p.today });
  const plan = planChecklist(c, { review: {} }, p.today);
  const home = homeView(plan, skipped, p.today);
  const arrival = typeof p.answers.arrival_date === "string" ? p.answers.arrival_date : null;
  return { p, c, plan, home, arrival, groups: stepGroups(plan, home, arrival) };
};
/** Markup without its closed <details>: what the reader sees before opening anything. */
function visible(out: string): string {
  let s = out;
  for (;;) {
    const at = [...s.matchAll(/<details\b[^>]*>/g)].filter((m) => !/\bopen\b/.test(m[0])).pop();
    if (!at) return s;
    s = s.slice(0, at.index) + s.slice(s.indexOf("</details>", at.index) + "</details>".length);
  }
}
const BRIEF = repo.tasks.filter((t) => t.brief);

describe("the home screen", () => {
  it.each(PERSONAS)("shows the open step with the earliest deadline: %s", (name) => {
    const { p, plan, home } = setup(name);
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(home.hero).not.toBeNull();
    // No open step in "To do now" or a dated phase ends before it.
    const open = [...plan.now, ...plan.groups.filter((g) => !["long_running", "whenever", "unplaced"].includes(g.phase)).flatMap((g) => g.items)];
    for (const o of open) expect(byDeadline(home.hero!.item, o.item), o.item.task.id).toBeLessThanOrEqual(0);
    expect(out).toContain(`<h2 id="sec-hero" tabindex="-1">${escapeHtml(shortTitle(home.hero!.item.task))}</h2>`);
  });

  it.each(PERSONAS)("has one step, where, what to bring, by when, two buttons and one link: %s", (name) => {
    const { p, home } = setup(name);
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    const card = out.slice(out.indexOf('class="hero"'), out.indexOf("</section>", out.indexOf('class="hero"')));
    // The card's text opens with the first action.
    const t = home.hero!.item.task;
    expect(card).toMatch(/<\/h2>\s*<p class="do-first"><strong>Do this:<\/strong> /);
    expect(card).toContain(escapeHtml(firstAction(t)));
    for (const h of ["<h3>Where</h3>", "<h3>By when</h3>"]) expect(card).toContain(h);
    expect(card.includes("<h3>Bring</h3>")).toBe((t.brief ? t.brief.bring : t.documents).length > 0);
    expect(card).toContain(byWhen(home.hero!.item, p.today).date);
    expect(card.match(/<button/g)).toHaveLength(2);
    for (const w of warningsOf(home.hero!, "home")) expect(card).toContain(escapeHtml(w));
    expect(out).toContain("See all my steps");
    expect(out).not.toMatch(/class="ring|class="progress|\d+ steps/);
  });

  it("opens every step with a short action, and validate rejects one that doesn't", () => {
    for (const t of repo.tasks) {
      const docs = repo.documents.filter((d) => t.documents.includes(d.id));
      expect(firstActionProblems(t, docs), t.id).toEqual([]);
      expect(firstAction(t).split(" ").length, t.id).toBeLessThanOrEqual(12);
    }
    const us = structuredClone(repo.tasks.find((t) => t.id === "tax_us_return_and_fbar")!);
    expect(firstAction(us)).toBe("File a US tax return by April 15.");
    expect(firstActionProblems({ ...us, first_action: { en: "File a US tax return by April 16." } }, []).join()).toContain('"16", which is not in the full text');
    expect(firstActionProblems({ ...us, first_action: { en: "Ask " + "very ".repeat(12) + "nicely." } }, []).join()).toContain("14 words, more than 12");
    delete us.first_action;
    expect(firstActionProblems(us, []).join()).toContain('must start with a verb that says what to do, not "Know": write a first_action');
  });

  it("names the step after this one in one line, with its date", () => {
    const { p, home } = setup("family");
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(home.then!.item.task.id).toBe("apply_for_aliyah");
    expect(out).toContain('<p class="then">Then: Apply for aliyah (by 30 Jan 2027)</p>');
    expect(homeView(setup("family").plan, { [home.hero!.item.task.id]: p.today }, p.today).hero!.item.task.id).toBe("apply_for_aliyah");
  });

  it("keeps settings and the full privacy text reachable but quiet", () => {
    const { p } = setup("family");
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(out.indexOf('data-action="edit-answers"')).toBeGreaterThan(out.indexOf("See all my steps"));
    expect(out.split('data-action="clear"')).toHaveLength(2);
    const row = (s: string) => s.slice(s.indexOf("quiet-actions"), s.indexOf("</p>", s.indexOf("quiet-actions"))).replace(/<[^>]*>/g, "").replace(/\s+/g, " ");
    const site = { repo: "example-owner/aliyah-navigator", version: "abc1234", contact: null };
    expect(row(renderHome(repo, stateOf(p.answers), p.today, site).value)).toMatch(/Change answers · Privacy · About · Report a problem/);
    // Clear my data is inside the privacy text, which starts closed.
    expect(out).toMatch(/<div id="privacy" class="privacy no-print" hidden>[\s\S]*never sent anywhere[\s\S]*data-action="clear"[\s\S]*<\/div>/);
  });

  it("says when dates have passed, above the step", () => {
    const { p } = setup("couple_2023");
    const out = renderHome(repo, stateOf(p.answers), p.today).value;
    expect(out.indexOf("Some dates have already passed.")).toBeGreaterThan(0);
    expect(out.indexOf("Some dates have already passed.")).toBeLessThan(out.indexOf('id="sec-hero"'));
    const f = persona("family");
    expect(renderHome(repo, stateOf(f.answers), f.today).value).not.toContain("Some dates have already passed.");
  });
});

describe("Not now", () => {
  it("moves on without marking the step done, keeps it easy to find, and can be undone", () => {
    const { p, home } = setup("family");
    const id = home.hero!.item.task.id;
    const s = skip(stateOf(p.answers), id, p.today);
    expect(s.completed).toEqual({});
    const after = setup("family", s.skipped);
    expect(after.home.hero!.item.task.id).not.toBe(id);
    expect(after.home.skipped.map((x) => x.item.task.id)).toEqual([id]);
    expect(after.groups.find((g) => g.id === "skipped")!.items.map((x) => x.item.task.id)).toEqual([id]);
    expect(renderHome(repo, s, p.today).value).toContain('data-target="sec-skipped"');
    expect(setup("family", unskip(s, id).skipped).home.hero!.item.task.id).toBe(id);
    expect(markDone(s, id, p.today).skipped).toEqual({});
  });

  it("sets a deadline that ends within 14 days aside for one day only", () => {
    const p = persona("family");
    const today = "2027-03-20"; // the 30-day deadlines of 31 March are 11 days away
    const plan = planChecklist(buildChecklist(repo, { answers: p.answers, today }), { review: {} }, today);
    const urgent = plan.now.filter((x) => x.urgent).map((x) => x.item.task.id);
    expect(urgent).toContain("report_registry_details_and_address");
    const ids = (on: string) => homeView(plan, Object.fromEntries(urgent.map((id) => [id, on])), today).skipped.map((x) => x.item.task.id);
    expect(ids(today).sort()).toEqual([...urgent].sort());
    expect(ids(addDays(today, -1))).toEqual([]);
  });

  it("is stored, and dropped when it no longer fits the content", () => {
    const { p } = setup("family");
    const s = skip(stateOf(p.answers), "apply_for_aliyah", p.today);
    expect(parseState(serializeState(s), repo, p.today).skipped).toEqual({ apply_for_aliyah: p.today });
    const bad = serializeState({ ...s, skipped: { no_such_step: p.today, apply_for_aliyah: "soon", moia_ulpan: "2099-01-01" } });
    expect(parseState(bad, repo, p.today).skipped).toEqual({});
  });
});

describe("All my steps", () => {
  it.each(PERSONAS)("has every step in exactly one group, and one row: %s", (name) => {
    const { p, c, groups } = setup(name);
    expect(groups.flatMap((g) => g.items.map((x) => x.item.task.id)).sort()).toEqual(c.items.map((i) => i.task.id).sort());
    const out = renderChecklist(repo, stateOf(p.answers), p.today).value;
    for (const i of c.items) expect(out.split(`id="item-${i.task.id}"`), i.task.id).toHaveLength(2);
  });

  it.each(PERSONAS)("opens only the group of the next step: %s", (name) => {
    const { p, home, groups } = setup(name);
    const current = groups.filter((g) => g.current);
    expect(current).toHaveLength(1);
    expect(current[0]!.items).toContain(home.hero);
    const out = renderChecklist(repo, stateOf(p.answers), p.today).value;
    expect([...out.matchAll(/<details class="group g-(\w+)" open>/g)].map((m) => m[1])).toEqual([current[0]!.id]);
  });

  it("shows a title and a date per row, and the full text only in print", () => {
    const { p, c } = setup("family");
    const out = renderChecklist(repo, stateOf(p.answers), p.today).value;
    const withCost = c.items.find((i) => i.task.cost && i.task.where?.office)!;
    const from = out.indexOf(`id="item-${withCost.task.id}"`);
    const row = out.slice(from, out.indexOf("\n  </li>", from));
    const print = row.indexOf('class="print-only"');
    expect(row.slice(0, print)).toContain(byWhen(withCost, p.today).short);
    expect(row.slice(0, print)).not.toContain(escapeHtml(withCost.task.summary.en));
    for (const x of ['<ol class="steps">', "<strong>Where:</strong>", "<strong>Cost:</strong>", escapeHtml(withCost.task.summary.en)]) expect(row.slice(print)).toContain(x);
  });

  it("keeps the note on a passed step answered Not sure, whatever its group", () => {
    const p = persona("couple_2023");
    const plain = setup("couple_2023");
    const asked = plain.plan.review.find((x) => x.item.window && !renderStep(repo, stateOf(p.answers), p.today, x.item.task.id).value.includes('data-action="review-handled"'))!;
    const out = renderChecklist(repo, { ...stateOf(p.answers), review: { [asked.item.task.id]: "not_sure" as const } }, p.today).value;
    const from = out.indexOf(`id="item-${asked.item.task.id}"`);
    expect(out.slice(from, out.indexOf("\n  </li>", from))).toContain("You weren't sure whether you did this.");
  });

  it("puts steps that end on arrival day before the flight, and undated ones in the open group", () => {
    const { groups } = setup("family");
    const ids = (g: string) => groups.find((x) => x.id === g)!.items.map((x) => x.item.task.id);
    expect(ids("before")).toEqual(expect.arrayContaining(["health_bring_medications", "banking_transfer_funds_from_abroad", "apply_for_aliyah"]));
    expect(ids("week")).toEqual(expect.arrayContaining(["receive_arrival_documents", "banking_open_account"]));
    // No date yet: last in the group the reader is in, never a group of its own.
    expect(ids("before").at(-1)).toBe("customs_prepare_vehicle_import");
    expect(groups.find((x) => x.id === "before")!.current).toBe(true);
    expect(Object.keys(GROUPS)).toEqual(["check", "skipped", "before", "week", "month", "later", "conditional", "done"]);
    expect(Object.values(GROUPS)).toEqual(expect.arrayContaining(["Before you fly", "First week", "First month", "Later", "Only if it applies to you"]));
  });
});

describe("a step's page", () => {
  const all = ["<h2>Do this</h2>", "<h2>Where</h2>", "<h2>Bring</h2>", "<h2>By when</h2>", "<summary>Why?</summary>", "<summary>Sources</summary>"];

  it.each(PERSONAS)("is always in the same order, and never hides a warning, a note or a cost: %s", (name) => {
    const { p, c, plan } = setup(name);
    const planned = new Map([...plan.review, ...plan.missed, ...plan.now, ...plan.groups.flatMap((g) => g.items), ...plan.done].map((x) => [x.item.task.id, x]));
    for (const i of c.items) {
      const t = i.task;
      const out = renderStep(repo, stateOf(p.answers), p.today, t.id, undefined, c).value;
      const brings = (t.brief ? t.brief.bring : t.documents).length > 0;
      expect(out.includes("<h2>Bring</h2>"), t.id).toBe(brings);
      const order = all.filter((h) => brings || h !== "<h2>Bring</h2>");
      const at = order.map((h) => out.indexOf(h));
      expect(at.every((x, k) => x > (k ? at[k - 1]! : 0)), t.id).toBe(true);
      const seen = visible(out);
      const top = seen.slice(0, seen.indexOf("<h2>Do this</h2>"));
      for (const w of warningsOf(planned.get(t.id)!, "step")) expect(top, t.id).toContain(escapeHtml(w));
      // The whole text of a step is on its page; without a short version, none of it is hidden.
      // Only lines the author moved to More details are closed there, and the top of the page says so.
      if (!t.brief && t.more_details) expect(top, t.id).toContain("and “More details” below too");
      const details = out.slice(out.indexOf('<details class="more">'), out.indexOf('<details class="why">'));
      const moved = new Set((t.brief ? [] : (t.more_details ?? [])).map((n) => t.steps[n - 1]!.en));
      for (const x of moved) expect(details, t.id).toContain(escapeHtml(x));
      const where = t.brief ? out : seen;
      const docs = t.documents.map((d) => repo.documents.find((x) => x.id === d)!);
      const texts = [t.summary.en, ...t.steps.map((s) => s.en).filter((s) => !moved.has(s)), t.where?.office?.en, t.cost?.en, ...i.notes.filter((n) => !n.sourceNote).map((n) => n.text.en), ...docs.map((d) => d.how_to_obtain.en)];
      for (const x of texts) if (x) expect(where, `${t.id}: ${x.slice(0, 40)}`).toContain(escapeHtml(x));
    }
  }, 60_000);

  it("shows at most 6 lines in Do this, and the rest under More details, above Why?", () => {
    for (const t of repo.tasks) {
      const own = (t.notes_if ?? []).flatMap((n) => (n.step ? [n.step.en] : []));
      // With every subset of the reader-specific lines, nothing is lost and never more than 6 are shown.
      for (let mask = 0; mask < 1 << own.length; mask++) {
        const lines = own.filter((_, k) => mask & (1 << k));
        const { main, more } = doThis(t, lines);
        expect(main.length, t.id).toBeLessThanOrEqual(6);
        expect([...main, ...more].sort(), t.id).toEqual([...(t.brief ?? t).steps.map((s) => s.en), ...lines].sort());
        for (const l of lines) expect(main, t.id).toContain(l);
      }
    }
    const { p } = setup("family");
    const out = renderStep(repo, stateOf(p.answers), p.today, "apply_for_aliyah").value;
    const at = ['class="part part-do"', '<details class="more">', '<details class="why">'].map((x) => out.indexOf(x));
    expect(at[0]! > 0 && at[1]! > at[0]! && at[2]! > at[1]!).toBe(true);
    const t = structuredClone(repo.tasks.find((x) => x.id === "work_employee_rights_check")!);
    delete t.more_details;
    expect(firstActionProblems(t, []).join()).toContain("Do this would show 12 lines, more than 6");
  });

  it("keeps what changes what to do, bring or when in Do this, for the readers it applies to", () => {
    const doThis = (name: string, id: string) => {
      const p = persona(name);
      const out = renderStep(repo, stateOf(p.answers), p.today, id).value;
      return out.slice(out.indexOf("<h2>Do this</h2>"), out.indexOf("<h2>By when</h2>"));
    };
    expect(doThis("family", "banking_open_account")).toContain("one of you can come alone with a notarized power of attorney");
    expect(doThis("single_adult", "banking_open_account")).not.toContain("power of attorney");
    // Every such line of a note shown to the reader is in Do this.
    for (const name of PERSONAS) {
      for (const i of setup(name).c.items) {
        const lines = i.notes.flatMap((n) => (n.step ? [n.step.en] : []));
        if (!lines.length) continue;
        const text = doThis(name, i.task.id);
        for (const l of lines) expect(text, `${name} ${i.task.id}`).toContain(escapeHtml(l));
      }
    }
  });

  it("has the sources, the source notes and the report link", () => {
    const { p } = setup("family");
    const site = { repo: "example-owner/aliyah-navigator", version: "abc1234", contact: null };
    const out = renderStep(repo, stateOf(p.answers), p.today, "travel_first_three_months", site).value;
    for (const part of ['class="source-notes"', 'class="verification"', "Report a problem with this step", "Why this is on your list"]) expect(out).toContain(part);
  });

  it("says so for a step that isn't on the list", () => {
    expect(renderStep(repo, stateOf(persona("family").answers), "2026-12-09", "no_such_step").value).toContain("This step isn't on your list");
  });
});

describe("short versions", () => {
  it("cover the first 10 steps the family persona sees", () => {
    const { p, c } = setup("family");
    let skipped: Record<string, string> = {};
    const seen: Task[] = [];
    for (let k = 0; k < 10; k++) {
      const hero = homeView(planChecklist(c, { review: {} }, p.today), skipped, p.today).hero!;
      seen.push(hero.item.task);
      skipped = { ...skipped, [hero.item.task.id]: p.today };
    }
    expect(seen.filter((t) => !t.brief).map((t) => t.id)).toEqual([]);
    expect(BRIEF).toHaveLength(10);
  });

  it("have no number the full text doesn't have", () => {
    for (const t of BRIEF) expect(briefProblems(t, repo.documents.filter((d) => t.documents.includes(d.id))), t.id).toEqual([]);
    const t = structuredClone(BRIEF.find((x) => x.id === "customs_declare_cash_on_arrival")!);
    t.brief!.steps[0] = { en: "Declare NIS 60,000 or more." };
    expect(briefProblems(t, [])[0]).toContain('brief says "60000"');
    const n = structuredClone(BRIEF.find((x) => x.id === "banking_open_account")!);
    n.notes_if!.find((x) => x.step)!.step = { en: "Wait 77 days." };
    expect(briefProblems(n, repo.documents.filter((d) => n.documents.includes(d.id))).join()).toContain('notes_if.step says "77"');
  });
});

describe("By when", () => {
  // Synthetic item: only the fields byWhen reads.
  const item = (hardDeadline: boolean | null, fromDate: string, toDate: string) =>
    ({ phase: "first_month", hardDeadline, window: { fromDate, toDate, fromDay: 0, toDay: 30 } }) as unknown as Parameters<typeof byWhen>[0];
  it("tells a deadline from a suggestion, and an unconfirmed date from both", () => {
    expect(byWhen(item(true, "2026-12-01", "2026-12-31"), "2026-12-09")).toEqual({ date: "Deadline: 31 Dec 2026 (in 22 days)", notes: [], short: "Deadline: 31 Dec 2026" });
    expect(byWhen(item(false, "2027-03-01", "2027-03-31"), "2026-12-09")).toEqual({ date: "By 31 Mar 2027", notes: ["Start from 1 Mar 2027.", "This is a suggested time."], short: "By 31 Mar 2027" });
    expect(byWhen(item(null, "2026-12-01", "2026-12-31"), "2026-12-09").notes).toEqual(["We haven't confirmed this timing."]);
    expect(byWhen(item(true, "2026-10-01", "2026-11-30"), "2026-12-09").date).toBe("The deadline was 30 Nov 2026");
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
