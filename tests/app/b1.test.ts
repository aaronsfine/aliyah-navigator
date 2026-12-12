// B1 (beta polish): grouping by due date, "To do now", last checked, mark all done, optional army
// steps, source notes, past dates, question 1, American spelling. Uses the repository content
// and personas/; answers in the inline tests are synthetic.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { Answers, ContentDocument, Question, Task, Verification } from "../../src/content/types";
import { buildChecklist, type Checklist } from "../../src/engine";
import { asksHandled, planChecklist } from "../../src/app/plan";
import { renderChecklist, renderStep } from "../../src/app/render";
import { emptyState, markAllDone } from "../../src/app/state";
import { verificationView } from "../../src/app/verification";
import { datesIn, pastDateProblems } from "../../src/content/past-dates";
import { validateContent } from "../../src/content/validate";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const TODAY = "2026-12-09";
const persona = (name: string) => JSON.parse(readFileSync(join(root, "personas", `${name}.json`), "utf8")) as { answers: Answers; today: string };
const phaseOf = (c: Checklist, id: string) => c.items.find((i) => i.task.id === id)?.phase;

describe("grouping by when a step is due", () => {
  // The placements the content owner approved for B1 (Essential steps of both test personas).
  const approved: Record<string, string> = {
    tax_purchase_tax_oleh: "long_running",
    biometric_teudat_zehut: "first_month",
    child_teudat_zehut_at_16: "first_month",
    edu_register_children_school: "first_month",
    health_register_fund: "first_month",
    housing_mortgage_eligibility_certificate: "long_running",
    moia_sal_klita: "first_months",
    report_registry_details_and_address: "first_month",
    transport_convert_license: "long_running",
    btl_child_allowance_check: "later",
    housing_arnona_oleh_discount: "long_running",
    moia_ulpan: "long_running",
    customs_release_household_shipment: "long_running",
    customs_release_imported_vehicle: "long_running",
    btl_special_old_age_benefit: "first_month",
  };

  it.each(["family", "couple_2023"])("places every Essential step as approved: %s", (name) => {
    const p = persona(name);
    const c = buildChecklist(repo, { answers: p.answers, today: p.today });
    const essential = c.items.filter((i) => i.task.priority === "critical");
    expect(essential.length).toBeGreaterThan(5);
    for (const i of essential) expect([i.task.id, i.phase]).toEqual([i.task.id, approved[i.task.id]]);
  });

  it("no window of a year or more is in the first week, and the bank account (0-7) is", () => {
    const c = buildChecklist(repo, { answers: persona("family").answers, today: TODAY });
    const firstWeek = c.groups.find((g) => g.phase === "first_week")!.items;
    for (const i of firstWeek) expect(i.window!.toDay! - i.window!.fromDay!).toBeLessThan(365);
    expect(phaseOf(c, "banking_open_account")).toBe("first_week");
  });

  it("keeps steps open for a year or more out of To do now unless they end within 60 days", () => {
    const answers = { ...persona("family").answers, arrival_date: "2026-12-01" };
    const plan = planChecklist(buildChecklist(repo, { answers, today: TODAY }), { review: {} }, TODAY);
    const now = plan.now.map((p) => p.item.task.id);
    expect(now).toContain("biometric_teudat_zehut");
    expect(now).not.toContain("moia_ulpan");
    expect(plan.groups.find((g) => g.phase === "long_running")!.items.map((p) => p.item.task.id)).toContain("moia_ulpan");
    // Ten years later, the ulpan's window ends within 60 days: now it belongs in To do now.
    const late = planChecklist(buildChecklist(repo, { answers, today: "2036-10-20" }), { review: {} }, "2036-10-20");
    expect(late.now.map((p) => p.item.task.id)).toContain("moia_ulpan");
  });

  it("shows the long section with Essential steps first", () => {
    const state = { ...emptyState(), answers: persona("family").answers, finished: true };
    const out = renderChecklist(repo, state, TODAY).value;
    expect(out).toContain('<h2 id="sec-long_running" tabindex="-1">Open for a year or more');
    const c = buildChecklist(repo, { answers: persona("family").answers, today: TODAY });
    const long = c.groups.find((g) => g.phase === "long_running")!.items.map((i) => i.task.priority);
    expect(long.indexOf("critical")).toBe(0);
    expect(long.lastIndexOf("critical")).toBeLessThan(long.indexOf("important"));
  });
});

describe("last checked", () => {
  it("is the newest fetch date of the step's own sources, not the build date", () => {
    // Synthetic sources with different fetch dates.
    const src = (id: string, publisher: string, fetched: string) => ({
      id, url: `https://example.org/${id}`, title: id, publisher, kind: "organization" as const, language: "en", last_updated: null, fetched,
    });
    const v: Verification = {
      verification: "unverified", verified_by: null, last_verified: null,
      sources: [src("a", "A", "2026-03-02"), src("b", "B", "2026-10-15"), src("c", "B", "2026-07-01")],
      fact_sources: {}, notes_for_review: [],
    } as unknown as Verification;
    expect(verificationView(v).label).toBe("Based on 2 sources · last checked 15 Oct 2026");
  });
});

describe("mark all passed steps as done", () => {
  const answers = { arrival_date: "2023-07-01", aliyah_basis: "oleh" as const, birth_year: 1985 };

  it("marks every given step done with its own date and keeps the others", () => {
    const s = markAllDone({ ...emptyState(), review: { a: "no" } }, [{ id: "x", date: "2023-09-29" }, { id: "y", date: "2023-07-31" }]);
    expect(s.completed).toEqual({ x: "2023-09-29", y: "2023-07-31" });
    expect(s.review).toEqual({ a: "no" });
  });

  it("offers one button for the whole section and keeps Yes / No / Not sure on each step", () => {
    const state = { ...emptyState(), answers, finished: true };
    const out = renderChecklist(repo, state, TODAY).value;
    const plan = planChecklist(buildChecklist(repo, { answers, today: TODAY }), state, TODAY);
    expect(plan.review.length).toBeGreaterThan(1);
    expect(out).toContain(`mark all ${plan.review.length} as done`);
    const light = plan.review.filter((p) => asksHandled(p.item)).length;
    expect(light).toBeGreaterThan(0);
    expect(out.match(/data-action="review-yes"/g)?.length).toBe(plan.review.length - light);
    expect(out.match(/data-action="review-handled"/g)?.length).toBe(light);
    expect(out.match(/data-action="review-not-sure"/g)?.length).toBe(plan.review.length);
    const all = markAllDone(
      state,
      plan.review.map((p) => ({ id: p.item.task.id, date: p.item.window!.toDate!, handled: asksHandled(p.item) })),
    );
    const after = planChecklist(buildChecklist(repo, { answers, today: TODAY, completed: all.completed }), all, TODAY);
    expect(after.review).toEqual([]);
    // Optional steps are "handled" (no date), the others done on their window's last day.
    for (const p of plan.review) {
      if (asksHandled(p.item)) expect([all.review[p.item.task.id], all.completed[p.item.task.id]]).toEqual(["handled", undefined]);
      else expect(all.completed[p.item.task.id]).toBe(p.item.window!.toDate);
    }
  });
});

describe("army steps are optional when the age of arrival means you are not drafted", () => {
  const prio = (age: number | null, id: string) => {
    const birth_year = age === null ? null : 2027 - age;
    const answers: Answers = { arrival_date: "2027-03-01", aliyah_basis: "oleh", birth_year, sex: "male", marital_status: "no_partner", children: [], parents_in_israel: "no" };
    return buildChecklist(repo, { answers, today: TODAY }).items.find((i) => i.task.id === id)?.task.priority;
  };
  it.each(["army_tzav_rishon_after_aliyah", "army_lone_soldier_recognition"])("%s", (id) => {
    expect(prio(19, id)).toBe("important");
    expect(prio(24, id)).toBe("optional");
  });
  it("shows the Optional tag", () => {
    const answers: Answers = { arrival_date: "2027-03-01", aliyah_basis: "oleh", birth_year: 2003, sex: "male", parents_in_israel: "no" };
    const out = renderChecklist(repo, { ...emptyState(), answers, finished: true }, TODAY).value;
    const card = out.slice(out.indexOf('id="item-army_tzav_rishon_after_aliyah"'));
    expect(card.slice(0, card.indexOf("</li>"))).toContain('<span class="tag tag-optional">Optional</span>');
  });
});

describe("instructions first, source notes collapsed", () => {
  const answers = { arrival_date: "2027-03-01", aliyah_basis: "oleh" as const, birth_year: 1985 };
  // U1: a step's details view has everything its card had.
  const card = (id: string) => renderStep(repo, { ...emptyState(), answers, finished: true }, TODAY, id).value;

  it("puts What to do before the notes, and source disagreements in a closed Source notes", () => {
    const c = card("travel_first_three_months");
    expect(c.indexOf("<h2>What to do</h2>")).toBeGreaterThan(0);
    expect(c.indexOf("<h2>What to do</h2>")).toBeLessThan(c.indexOf('<details class="source-notes">'));
    const notes = c.slice(c.indexOf('<details class="source-notes">'));
    expect(notes).toContain("<summary>Source notes</summary>");
    expect(notes).toContain("We follow the law.");
    expect(notes).toContain("temporary relief");
    // Outside Source notes, only a short pointer about the date (a deadline conflict stays visible).
    // The step's own text, before the documents (a document may mention the same rule).
    const before = c.slice(0, c.indexOf("<h2>What to bring</h2>") > 0 ? c.indexOf("<h2>What to bring</h2>") : c.indexOf('<details class="source-notes">'));
    expect(before).toContain("Sources differ on this date; see Source notes.");
    expect(before).not.toContain("temporary relief");
    expect(before.indexOf('<p class="summary">')).toBeLessThan(before.indexOf("<h2>What to do</h2>"));
  });

  it("keeps notes that are not about the sources visible", () => {
    const c = card("moia_ulpan");
    const visible = c.slice(0, c.indexOf('<details class="source-notes">') >= 0 ? c.indexOf('<details class="source-notes">') : undefined);
    expect(visible).toContain("Start as early as you can.");
  });
});

describe("past dates in the content", () => {
  it("finds dates in the forms the content uses", () => {
    expect(datesIn("until 30 September 2026, or September 30, 2026; updated November 2026; 2026-01-01").map((d) => d.lastDay)).toEqual([
      "2026-09-30", "2026-09-30", "2026-11-30", "2026-01-01",
    ]);
  });

  it("flags a past date unless it is listed as historical, and a listed date that is gone", () => {
    const item = { summary: { en: "Relief until 30 September 2026; rule since 1 January 2026; ends 31 December 2026." }, historical_dates: ["1 January 2026", "1 May 2020"] };
    const msgs = pastDateProblems(item, TODAY).map((p) => p.message);
    expect(msgs).toHaveLength(2);
    expect(msgs[0]).toMatch(/^summary\.en mentions 30 September 2026, which is before today/);
    expect(msgs[1]).toBe('historical_dates lists "1 May 2020", which is not in the text');
    // Sources and review notes are records, not text the reader is told.
    expect(pastDateProblems({ sources: [{ title: "Page of 1 January 2020" }], notes_for_review: [{ issue: "2020-01-01" }] } as { historical_dates?: string[] }, TODAY)).toEqual([]);
  });

  it("the repository content has no undeclared past dates today, and the check is a warning", () => {
    const r = validateContent(bundle, { today: TODAY });
    expect(r.stats.pastDates).toBe(0);
    const later = validateContent(bundle, { today: "2027-01-05" });
    expect(later.errors).toEqual([]);
    // After 31 December 2026 the relief's later end date has passed too, and is flagged.
    expect(later.warnings.map((w) => w.message).join("\n")).toMatch(/past date: .*31 December 2026/);
  });

  it("the exit-approval relief text no longer reads as current", () => {
    const doc = repo.documents.find((d) => d.id === "doc_exit_approval")!;
    expect(doc.how_to_obtain.en).toContain("the earlier one has passed");
    expect(doc.how_to_obtain.en).toContain("Plan on needing the exit approval");
  });
});

describe("question 1 and spelling", () => {
  it("asks about arrival in a way that works before and after arriving", () => {
    expect(repo.questions.find((q) => q.id === "arrival_date")!.text.en).toBe("When did you arrive, or when do you plan to?");
  });

  it("uses American spelling in every text the reader sees", () => {
    const BRITISH = /\b(licence|licences|centre|centres|travelling|programmes?|organis\w+|recognis\w+|counsell\w+|enrolment|metres?|cheque|defence|offence|colour|labour|notaris\w+|subsidis\w+|instalments?|enquir\w+|towards|practis(e|ed))\b/i;
    // Reader-facing text: everything except source entries (titles and publishers are the real pages').
    const texts: string[] = [];
    const walk = (v: unknown, key = "") => {
      if (key === "sources") return;
      if (typeof v === "string") texts.push(v);
      else if (Array.isArray(v)) v.forEach((x) => walk(x));
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, k);
    };
    for (const f of [...bundle.questions, ...bundle.tasks, ...bundle.documents]) walk(f.data);
    const state = { ...emptyState(), answers: persona("family").answers, finished: true };
    // The rendered page, minus links and source titles (the real pages' own titles).
    let page = renderChecklist(repo, state, TODAY).value.replace(/https?:\/\/[^"\s]+/g, "");
    const titles = [...new Set(repo.tasks.concat(repo.documents as never[]).flatMap((i) => i.sources.map((x) => x.title)))];
    for (const t of titles.sort((a, b) => b.length - a.length)) page = page.split(t.replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/"/g, "&quot;")).join("").split(t).join("");
    texts.push(page);
    const hits = texts.flatMap((t) => (t.match(new RegExp(BRITISH, "gi")) ?? []).filter((w) => !/https?:/.test(w)));
    expect(hits).toEqual([]);
  });
});

describe("B1.1: plain text for readers", () => {
  // Synthetic answer sets that between them show most steps (rendered without a repository: no report links).
  const states = [
    persona("family").answers,
    persona("couple_2023").answers,
    persona("retiree").answers,
    { arrival_date: "2027-03-01", aliyah_basis: "ezrach_oleh", birth_year: 2006, sex: "male", parents_in_israel: "no", has_foreign_license: true },
    { arrival_date: null, aliyah_basis: "unsure" },
  ].map((answers) => renderChecklist(repo, { ...emptyState(), answers: answers as Answers, finished: true }, TODAY).value);

  it("shows no TODO anywhere", () => {
    for (const out of states) expect(out).not.toMatch(/TODO/);
  });

  it("writes Source notes without internal ids or rule tags", () => {
    const INTERNAL = /\b[A-Z]{2,9}-\d+\b|\(?(law|newer) wins\)?|law_wins|newer_wins|owner_decision|\bC\d\b|\bC1\.\d|gov-il pass|single source:|\bMoIA\b|\bEO\b|\bKC\b/;
    let boxes = 0;
    for (const out of states) {
      for (const m of out.matchAll(/<details class="source-notes">([\s\S]*?)<\/details>/g)) {
        boxes++;
        expect(m[1]).not.toMatch(INTERNAL);
      }
      // The reviewers' working notes are not on the page at all.
      expect(out).not.toContain('class="review-notes"');
    }
    expect(boxes).toBeGreaterThan(50);
  });
});
