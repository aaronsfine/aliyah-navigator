// The web app's pure modules (src/app): escaping, formatting, the verification label, stored
// state, the questionnaire, and "already here" mode. All answers and ids here are synthetic.

import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Question, Task, Verification } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { escapeHtml, extLink, html, safeUrl } from "../../src/app/html";
import { byWhen, endsText, formatDate, formatRange, localToday, relativeDays, roughSpan, timingText } from "../../src/app/format";
import { verificationView } from "../../src/app/verification";
import { emptyState, markDone, markNotDone, parseState, serializeState, setReview, STATE_VERSION } from "../../src/app/state";
import { planChecklist } from "../../src/app/plan";
import { nextQuestion, previousQuestion, readAnswer, visibleQuestions, type FormValues } from "../../src/app/questions";
import { landingStats } from "../../src/app/landing";
import { renderAbout, renderChecklist, renderQuestion, renderStart, renderStep } from "../../src/app/render";
import { cleanSite, NO_SITE, repoFromRemote, reportUrl } from "../../src/app/site";
import { content as fixture } from "../engine/fixture-content";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const TODAY = "2026-12-09";

const form = (values: Record<string, string | string[]>): FormValues => ({
  get: (n) => {
    const v = values[n];
    return v === undefined ? null : Array.isArray(v) ? (v[0] ?? null) : v;
  },
  getAll: (n) => {
    const v = values[n];
    return v === undefined ? [] : Array.isArray(v) ? v : [v];
  },
});

describe("html", () => {
  it("escapes interpolated text and keeps nested html", () => {
    const evil = `<img src=x onerror="alert(1)">`;
    expect(html`<p>${evil}</p>`.value).toBe("<p>&lt;img src=x onerror=&quot;alert(1)&quot;&gt;</p>");
    expect(html`<ul>${["a<b", html`<li>ok</li>`]}</ul>`.value).toBe("<ul>a&lt;b<li>ok</li></ul>");
    expect(escapeHtml(`'"&`)).toBe("&#39;&quot;&amp;");
  });
  it("renders only http(s) links", () => {
    expect(safeUrl("javascript:alert(1)")).toBeNull();
    expect(extLink("javascript:alert(1)", "x").value).toBe("x");
    expect(extLink("https://example.org/a?b=1&c=2", "t").value).toContain('href="https://example.org/a?b=1&amp;c=2"');
    expect(extLink("https://example.org", "t").value).toContain('rel="noopener noreferrer"');
  });
});

describe("format", () => {
  it("formats dates and ranges", () => {
    expect(formatDate("2026-12-09")).toBe("9 Dec 2026");
    expect(formatRange("2027-03-01", "2027-03-31")).toBe("1 Mar – 31 Mar 2027");
    expect(formatRange("2026-12-30", "2027-01-02")).toBe("30 Dec 2026 – 2 Jan 2027");
    expect(formatRange("2027-03-01", "2027-03-01")).toBe("1 Mar 2027");
    expect(relativeDays("2026-12-09", "2026-12-12")).toBe("in 3 days");
    expect(relativeDays("2026-12-09", "2026-12-04")).toBe("5 days ago");
  });
  it("uses the local calendar date for today", () => {
    expect(localToday(new Date(2026, 11, 9, 23, 30))).toBe("2026-12-09");
  });
  it("describes timing by kind", () => {
    const c = buildChecklist(repo, { answers: { arrival_date: "2027-03-01", aliyah_basis: "oleh" }, today: TODAY });
    const tz = c.items.find((i) => i.task.id === "biometric_teudat_zehut")!;
    expect(timingText(tz)).toEqual({ when: "1 Mar – 30 May 2027", kind: "Deadline", estimated: false });
    const undated = buildChecklist(repo, { answers: { arrival_date: null, aliyah_basis: "oleh" }, today: TODAY });
    expect(timingText(undated.items.find((i) => i.task.id === "biometric_teudat_zehut")!).when).toBe(
      "from the day you arrive to about 3 months after arrival",
    );
    expect(timingText(undated.items.find((i) => i.task.id === "housing_arnona_register_payer")!).when).toBe("day 0 to day 30 after arrival");
  });

  it("shows times over 60 days as a month or a rough span (B1)", () => {
    expect(relativeDays("2026-12-09", "2027-02-07")).toBe("in 60 days");
    expect(relativeDays("2026-12-09", "2027-02-08")).toBe("in about 2 months");
    expect(relativeDays("2026-12-09", "2027-12-09")).toBe("in about 1 year");
    expect(relativeDays("2026-12-09", "2028-06-09")).toBe("in about 18 months");
    expect(relativeDays("2026-12-09", "2036-12-09")).toBe("in about 10 years");
    expect(relativeDays("2026-12-09", "2023-07-01")).toBe("about 3 years ago");
    expect(endsText("2026-12-09", "2026-12-21")).toBe("in 12 days");
    expect(endsText("2026-12-09", "2037-01-15")).toBe("Jan 2037");
    expect(roughSpan(61)).toBe("about 2 months");
    // The arrival line and the "ends" note on the checklist.
    const state = { ...emptyState(), answers: { arrival_date: "2026-11-25", aliyah_basis: "oleh" as const, birth_year: 1990 }, finished: true };
    const out = renderChecklist(repo, state, TODAY).value;
    expect(out).toContain("Arrival: 25 Nov 2026 (14 days ago)");
    expect(out).toMatch(/Deadline: \d+ (Nov|Dec) 2036/); // the ulpan's 10-year window
    // Times the app computes (not facts quoted in the content, like "within 90 days of aliyah").
    const computed = [...out.matchAll(/<span class="row-date">([\s\S]*?)<\/span>/g)].map((m) => m[1]!).join("\n")
      + buildChecklist(repo, { answers: state.answers, today: TODAY }).items.map((i) => byWhen(i, TODAY).date).join("\n");
    expect(computed).toMatch(/\(in \d+ days\)/);
    expect(computed).not.toMatch(/\b(6[1-9]|[7-9]\d|\d{3,}) days\b/);
    const old = renderChecklist(repo, { ...state, answers: { ...state.answers, arrival_date: "2023-07-01" } }, TODAY).value;
    expect(old).toContain("Arrival: 1 Jul 2023 (about 3 years ago)");
  });
});

describe("verification label", () => {
  const src = (id: string, publisher: string, fetched: string) => ({
    id, url: `https://example.org/${id}`, title: id, publisher, kind: "official" as const, language: "he", last_updated: null, fetched,
  });
  const v = (over: Partial<Verification> = {}): Verification => ({
    verification: "unverified", verified_by: null, last_verified: null,
    sources: [src("a", "pub1", "2026-12-01"), src("b", "pub1", "2026-12-09"), src("c", "pub2", "2026-11-01")], ...over,
  });
  it("counts publishers, not pages, and uses the latest fetch date", () => {
    const view = verificationView(v());
    expect(view).toMatchObject({ sourceCount: 2, pageCount: 3, lastChecked: "2026-12-09" });
    expect(view.label).toBe("Based on 2 sources · last checked 9 Dec 2026");
  });
  it("prefers the person's check date, and handles no sources", () => {
    expect(verificationView(v({ verification: "human_verified", last_verified: "2027-01-05" })).label).toContain("last checked 5 Jan 2027");
    expect(verificationView(v({ sources: [] })).label).toBe("No sources yet");
  });
  it("flags conflicts by wording, not by the number of values", () => {
    const listing = { fact: "steps", issue: "single source: two facts", values: [{ value: "x", source: "a" }, { value: "y", source: "a" }] };
    expect(verificationView(v({ notes_for_review: [listing] })).hasConflict).toBe(false);
    expect(verificationView(v({ notes_for_review: [{ fact: "timing", issue: "sources disagree on the window" }] })).hasConflict).toBe(true);
  });
});

describe("stored state", () => {
  it("round-trips, and drops what no longer fits the content", () => {
    const s = { ...emptyState(), answers: { arrival_date: "2026-09-01", aliyah_basis: "oleh" }, completed: { biometric_teudat_zehut: "2026-10-01" } };
    expect(parseState(serializeState(s), repo, TODAY)).toEqual(s);
    const bad = JSON.stringify({
      version: STATE_VERSION,
      answers: { arrival_date: "not a date", aliyah_basis: "oleh", no_such_question: 1, birth_year: 3000 },
      completed: { no_such_task: "2026-10-01", biometric_teudat_zehut: "yesterday" },
      review: { biometric_teudat_zehut: "maybe", banking_open_account: "no" },
      currentQuestion: "no_such_question",
      finished: true,
    });
    expect(parseState(bad, repo, TODAY)).toEqual({
      ...emptyState(), answers: { aliyah_basis: "oleh" }, review: { banking_open_account: "no" }, finished: true,
    });
  });
  it("gives an empty state for missing, broken or foreign data", () => {
    for (const raw of [null, "", "{", "[]", JSON.stringify({ version: 99, answers: {} })]) expect(parseState(raw, repo, TODAY)).toEqual(emptyState());
  });
  it("keeps done and review answers exclusive", () => {
    let s = setReview(emptyState(), "x", "no");
    s = markDone(s, "x", "2026-10-01");
    expect(s).toMatchObject({ completed: { x: "2026-10-01" }, review: {} });
    s = setReview(s, "x", "not_sure");
    expect(s).toMatchObject({ completed: {}, review: { x: "not_sure" } });
    expect(markNotDone(s, "x")).toMatchObject({ completed: {}, review: {} });
  });
});

describe("already here mode", () => {
  // Arrived three months before "today": early windows have passed.
  const answers = { arrival_date: "2026-09-01", aliyah_basis: "oleh" as const, birth_year: 1990 };
  const build = (completed: Record<string, string> = {}) => buildChecklist(repo, { answers, today: TODAY, completed });

  it("asks about passed windows instead of showing them as overdue or urgent", () => {
    const c = build();
    const plan = planChecklist(c, { review: {} }, TODAY);
    const passed = c.items.filter((i) => i.overdue).map((i) => i.task.id);
    expect(passed).toContain("biometric_teudat_zehut");
    expect(plan.review.map((p) => p.item.task.id).sort()).toEqual([...passed].sort());
    expect([...plan.now, ...plan.groups.flatMap((g) => g.items)].some((p) => p.passed && p.review === null)).toBe(false);
    for (const p of [...plan.review, ...plan.missed]) expect(p.urgent).toBe(false);
    // Every item appears exactly once.
    const all = [...plan.review, ...plan.missed, ...plan.now, ...plan.groups.flatMap((g) => g.items), ...plan.done];
    expect(all.map((p) => p.item.task.id).sort()).toEqual(c.items.map((i) => i.task.id).sort());
  });

  it("yes marks it done, no makes it missed, not sure keeps it open", () => {
    const yes = planChecklist(build({ biometric_teudat_zehut: "2026-11-30" }), { review: {} }, TODAY);
    expect(yes.done.map((p) => p.item.task.id)).toEqual(["biometric_teudat_zehut"]);
    const no = planChecklist(build(), { review: { biometric_teudat_zehut: "no" } }, TODAY);
    expect(no.missed.map((p) => p.item.task.id)).toEqual(["biometric_teudat_zehut"]);
    const unsure = planChecklist(build(), { review: { biometric_teudat_zehut: "not_sure" } }, TODAY);
    const open = unsure.groups.flatMap((g) => g.items).find((p) => p.item.task.id === "biometric_teudat_zehut");
    expect(open).toMatchObject({ passed: true, review: "not_sure", urgent: false });
  });

  it("marks only open deadline or essential tasks ending soon as urgent", () => {
    const plan = planChecklist(buildChecklist(repo, { answers: { ...answers, arrival_date: "2026-09-15" }, today: TODAY }), { review: {} }, TODAY);
    // Arrival 2026-09-15: the 90-day Teudat Zehut deadline ends 2026-12-14, inside the 14 days.
    expect(plan.now.find((p) => p.item.task.id === "biometric_teudat_zehut")?.urgent).toBe(true);
    const urgent = plan.now.filter((p) => p.urgent);
    expect(urgent.length).toBeGreaterThan(0);
    for (const p of urgent) {
      expect(p.item.window!.fromDate! <= "2026-12-23").toBe(true);
      expect(p.item.window!.toDate! >= TODAY && p.item.window!.toDate! <= "2026-12-23").toBe(true);
      expect(p.item.hardDeadline === true || p.item.task.priority === "critical").toBe(true);
    }
    // Urgent items come first in "now".
    expect(plan.now.slice(0, urgent.length).every((p) => p.urgent)).toBe(true);
  });

  it("renders a calm question and never the word OVERDUE", () => {
    const state = { ...emptyState(), answers, finished: true, review: { banking_open_account: "no" as const } };
    const out = renderChecklist(repo, state, TODAY).value;
    expect(out).toContain("Did you already do these?");
    expect(out).toContain("Did you do this?");
    expect(out).toContain("You may have missed this.");
    expect(out).toContain("What to do now:");
    expect(out).not.toMatch(/overdue/i);
    expect(out).toMatch(/Based on \d+ sources? · last checked/);
  });
});

describe("settled conflicts and translation conditions", () => {
  it("labels resolved review notes and shows when a translation is needed", () => {
    const answers = { arrival_date: "2027-03-01", aliyah_basis: "oleh" as const, has_foreign_license: true };
    const state = { ...emptyState(), answers, finished: true };
    // The list, and every step's details view (U1: source notes are in the details view).
    const steps = buildChecklist(repo, { answers, today: TODAY }).items.map((i) => renderStep(repo, state, TODAY, i.task.id).value);
    const out = [renderChecklist(repo, state, TODAY).value, ...steps].join("\n");
    // Settled conflicts, in plain words (B1.1).
    expect(out).toContain("We follow the law.");
    expect(out).toContain(", the most recently updated source.");
    // TRANSPORT-3: the office list was chosen by the content owner.
    expect(out).toContain("We chose to follow the Ministry of Transport");
    expect(out).toContain("current page, which runs the licensing offices and has the most recent list.");
    expect(out).not.toContain("No rule settles this");
    expect(out).toContain("Translation: depends");
    expect(out).toContain("<strong>Translation:</strong> Only if the license is not in English");
  }, 60_000);
});

describe("publishing: report links and the About page", () => {
  // Synthetic repository name.
  const site = cleanSite({ repo: "example-owner/aliyah-navigator", version: "abc1234", contact: null });

  it("reads the repository from a git remote and drops malformed values", () => {
    expect(repoFromRemote("https://github.com/example-owner/aliyah-navigator.git")).toBe("example-owner/aliyah-navigator");
    expect(repoFromRemote("git@github.com:example-owner/aliyah-navigator.git")).toBe("example-owner/aliyah-navigator");
    expect(repoFromRemote("https://gitlab.com/a/b")).toBeNull();
    expect(cleanSite({ repo: "a/b\"><script>", version: "x y", contact: "not-an-email" })).toEqual({ repo: null, version: "dev", contact: null });
  });

  it("builds a pre-filled GitHub issue that names the step and nothing about the person", () => {
    const url = reportUrl("example-owner/aliyah-navigator", { id: "moia_ulpan", kind: "step", title: "Register for a free ulpan", label: "Based on 3 sources" }, "abc1234");
    expect(url.startsWith("https://github.com/example-owner/aliyah-navigator/issues/new?title=")).toBe(true);
    const q = new URL(url).searchParams;
    expect(q.get("title")).toBe("Problem with step: Register for a free ulpan");
    expect(q.get("body")).toContain("(`moia_ulpan`)");
    expect(q.get("body")).toContain("This issue is public.");
  });

  it("puts a report link on every step and document, with no answers in it", () => {
    const answers = { arrival_date: "2026-09-01", aliyah_basis: "oleh" as const, birth_year: 1983, children: [2016], has_foreign_license: true };
    const state = { ...emptyState(), answers, finished: true };
    const c = buildChecklist(repo, { answers, today: TODAY });
    const out = [renderChecklist(repo, state, TODAY, site).value, ...c.items.map((i) => renderStep(repo, state, TODAY, i.task.id, site, c).value)].join("\n");
    const links = [...out.matchAll(/href="(https:\/\/github\.com\/example-owner\/aliyah-navigator\/issues\/new\?[^"]+)"/g)].map((m) => m[1]!);
    expect(out.match(/Report a problem with this step/g)?.length).toBe(c.items.length);
    expect(out.match(/Report a problem with this document/g)?.length).toBe(c.documents.length);
    for (const l of links) {
      const body = decodeURIComponent(l.replace(/&amp;/g, "&"));
      expect(body, body).not.toMatch(/1983|2016|2026-09-01/);
      expect(body).not.toContain("born ");
      expect(body).not.toContain("@"); // item ids like task@2016 are never used
    }
    // Without a known repository there are no report links (local builds).
    expect(renderChecklist(repo, state, TODAY).value).not.toContain("Report a problem");
  });

  it("has an About page: not official, how verification works, and a contact", () => {
    const out = renderAbout(repo, { ...site, contact: "help@example.org" }).value;
    expect(out).toContain("Not official");
    expect(out).toContain("not run by, or connected to, any government ministry");
    expect(out).toContain("How sources and verification work");
    expect(out).toContain('href="https://github.com/example-owner/aliyah-navigator/issues"');
    expect(out).toContain('href="mailto:help@example.org"');
    expect(out).toContain("Version abc1234.");
    expect(renderStart(emptyState(), site, landingStats(repo), TODAY).value).toContain('href="#about"');
  });
});

describe("questionnaire", () => {
  it("skips questions hidden by show_if and walks back and forth", () => {
    const qs = fixture.questions;
    const first = nextQuestion(qs, {}, TODAY, null)!;
    expect(first.id).toBe([...qs].sort((a, b) => a.order - b.order)[0]!.id);
    const visible = visibleQuestions(qs, {}, TODAY).map((q) => q.id);
    const second = nextQuestion(qs, {}, TODAY, first.id)!;
    expect(second.id).toBe(visible[1]);
    expect(previousQuestion(qs, {}, TODAY, second.id)!.id).toBe(first.id);
    expect(previousQuestion(qs, {}, TODAY, first.id)).toBeNull();
  });
  it("hides child questions when there are no children (repository content)", () => {
    const ids = (a: Record<string, unknown>) => visibleQuestions(repo.questions, a as never, TODAY).map((q) => q.id);
    expect(ids({ children: [] })).not.toContain("child_special_needs");
    expect(ids({ children: [2016] })).toContain("child_special_needs");
  });
  it("reads each answer type and explains what is wrong", () => {
    const q = (id: string) => repo.questions.find((x) => x.id === id)!;
    expect(readAnswer(q("arrival_date"), form({ v: "2027-03-01" }), TODAY)).toEqual({ ok: true, value: "2027-03-01" });
    expect(readAnswer(q("arrival_date"), form({ unknown: "1" }), TODAY)).toEqual({ ok: true, value: null });
    expect(readAnswer(q("arrival_date"), form({}), TODAY)).toMatchObject({ ok: false });
    expect(readAnswer(q("birth_year"), form({ v: "1985" }), TODAY)).toEqual({ ok: true, value: 1985 });
    expect(readAnswer(q("birth_year"), form({ v: "3000" }), TODAY)).toMatchObject({ ok: false, message: expect.stringContaining("between") });
    expect(readAnswer(q("children"), form({ y: ["2016", ""] }), TODAY)).toEqual({ ok: true, value: [2016, null] });
    expect(readAnswer(q("children"), form({}), TODAY)).toEqual({ ok: true, value: [] });
    expect(readAnswer(q("children"), form({ y: ["abc"] }), TODAY)).toMatchObject({ ok: false });
    expect(readAnswer(q("has_foreign_license"), form({ v: "false" }), TODAY)).toEqual({ ok: true, value: false });
    expect(readAnswer(q("work_situation"), form({ v: ["employee", "not_working"] }), TODAY)).toMatchObject({ ok: false });
    expect(readAnswer(q("aliyah_basis"), form({ v: "oleh" }), TODAY)).toEqual({ ok: true, value: "oleh" });
  });
  it("offers Skip only on optional questions, and says personal questions stay on the device", () => {
    const required = renderQuestion(repo, emptyState(), TODAY, repo.questions.find((q) => q.id === "aliyah_basis")!).value;
    expect(required).not.toContain('data-action="skip"');
    const optional = renderQuestion(repo, emptyState(), TODAY, repo.questions.find((q) => q.id === "children")!).value;
    expect(optional).toContain('data-action="skip"');
    expect(optional).toContain("stays on this device");
  });
  it("shows the privacy line on the start screen", () => {
    expect(renderStart(emptyState(), NO_SITE, landingStats(repo), TODAY).value).toContain("Nothing is sent anywhere.");
  });
});
