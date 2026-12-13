// The app's screens as HTML (escaped by html``). Pure: state and content in, markup out.
// Buttons carry data-action attributes; web/main.ts handles them.

import { MAX_AGE_YEARS } from "../content/answers";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import { referencedQuestionIds, ruleVars } from "../content/jsonlogic-check";
import type { ContentDocument, Question, Task } from "../content/types";
import { buildChecklist, describeAnswer, type Checklist, type ChecklistItem, type Phase } from "../engine";
import { extLink, html, type Html } from "./html";
import { endsText, formatDate, relativeDays, timingText } from "./format";
import { asksHandled, planChecklist, type Plan, type PlannedItem } from "./plan";
import { dayCount, homeView, type HomeView } from "./home";
import { canSkip, visibleQuestions } from "./questions";
import type { AppState } from "./state";
import type { LandingStats } from "./landing";
import { NO_SITE, issuesUrl, reportUrl, type SiteInfo } from "./site";
import { plainSourceNotes, sourceName, verificationView } from "./verification";
import type { Verification } from "../content/types";
import { verificationDetails } from "./verification-details";
import { savedLettersSection } from "./letter";
import type { LetterType } from "../letters/types";

export interface AppContent {
  questions: Question[];
  tasks: Task[];
  documents: ContentDocument[];
  /** The letter catalog ("Explain a letter"); absent in content that has none. */
  letters?: LetterType[];
}

/** The privacy card; with data saved, it ends with "Clear my data" (U2: not in the top action row). */
const privacy = (withClear: boolean) => html`
  <section class="privacy" aria-labelledby="privacy-title">
    <h2 id="privacy-title">Your privacy</h2>
    <p>Your answers stay on this device. They are saved in this browser so you can come back later,
    and they are never sent anywhere: this site has no accounts, no analytics and no cookies, and
    it doesn't load anything from other sites.</p>
    <p>Personal questions are optional; you can skip any question that isn't required.
    <strong>Clear my data</strong> removes everything this site saved in this browser.</p>
    ${withClear ? html`<p class="no-print"><button type="button" class="danger" data-action="clear">Clear my data</button></p>` : null}
  </section>`;

const DISCLAIMER = html`<p class="disclaimer">A planning aid, not official advice. Rules change: check each step with
  the office that handles it. Each step lists its sources and when they were last checked.</p>`;

// ---------------------------------------------------------------- start

/** Links at the bottom of the start screen, the checklist and the About page. */
function siteFooter(site: SiteInfo, onAbout = false): Html {
  return html`<footer class="site-footer no-print">
    ${onAbout ? html`<a href="#">Back</a>` : html`<a href="#about">About this site</a>`}
    ${site.repo ? html` · ${extLink(issuesUrl(site.repo), "Report a problem or suggest a change")}` : null}
  </footer>`;
}

/** A number on the "Now serving" board: four digits, like a queue display (0116). */
const boardDigits = (n: number) => String(n).padStart(4, "0");

/** The three "windows" (how it works) on the start screen. */
const WINDOWS: [string, string][] = [
  ["Answer a few questions", "Your status, your arrival date, your family and your work. Skip anything personal you'd rather not answer."],
  ["Get your dated checklist", "What's due this week, this month and later, with real deadlines kept apart from suggestions."],
  ["Check the sources", "Every step links to the pages it comes from. Where sources disagree, we say so."],
];

/**
 * The start screen (N1, "Take a number"; docs/specs/n1-take-a-number.html). First-time visitors
 * see it on arrival; returning visitors reach it from "Start over" on Next up. Every number on it is
 * counted from the content (landingStats); the ticket's date is today's.
 */
export function renderStart(state: AppState, site: SiteInfo, stats: LandingStats, today: string): Html {
  const started = Object.keys(state.answers).length > 0;
  const buttons = state.finished
    ? html`<button type="button" class="take" data-action="show-checklist">See my checklist</button>
           <button type="button" class="example" data-action="edit-answers">Change my answers</button>`
    : html`<button type="button" class="take" data-action="start">${started ? "Continue your answers" : "Take a number"}</button>
           <button type="button" class="example" data-action="example">See an example checklist</button>`;
  return html`
    <div class="landing">
      <header class="landing-bar">
        <div class="brand"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="17" cy="17" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 17l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="brand-name">Aliyah Navigator</span></div>
        <div class="landing-nav">
          <nav aria-label="About this site" class="landing-links"><a href="#how">How it works</a>
          <a href="#about">About and sources</a></nav>
          <p class="board"><span class="board-label">Now serving</span> <span class="board-number" aria-hidden="true">${boardDigits(stats.steps)}</span><span class="visually-hidden">${stats.steps}</span> <span class="board-label">steps</span></p>
        </div>
      </header>
      <div class="landing-hero">
        <div class="landing-copy">
          <p class="kicker">For new olim · Free · No account</p>
          <h1 tabindex="-1">Skip the line.</h1>
          <p class="landing-lead">Answer up to ${stats.questions} questions and get the steps of your aliyah paperwork in
          order: when to do it, where to go, what to bring, and the sources behind each step.</p>
          <div class="landing-buttons no-print">${buttons}</div>
          <p class="landing-privacy">Your answers stay on your device. Nothing is sent anywhere.</p>
          ${started ? html`<p class="landing-over no-print"><button type="button" class="link" data-action="clear">Clear and start over</button> removes your answers and progress from this browser.</p>` : null}
        </div>
        <div class="ticket-wrap" aria-hidden="true">
          <div class="ticket">
            <div class="ticket-card">
              <div class="ticket-top"><span>Your ticket</span><span>${formatDate(today)}</span></div>
              <div class="ticket-number">${stats.areas}</div>
              <div class="ticket-caption">Life areas covered</div>
              <div class="ticket-rule"></div>
              <dl class="ticket-rows">
                <div><dt>Counter</dt><dd>All of them, in order</dd></div>
                <div><dt>Estimated wait</dt><dd>None</dd></div>
                <div><dt>Bring</dt><dd>We'll tell you, per step</dd></div>
              </dl>
            </div>
            <div class="ticket-notch left"></div>
            <div class="ticket-notch right"></div>
            <div class="stamp"><div class="stamp-inner"><span>Sources</span><strong>${stats.sources}</strong><span>Cited</span></div></div>
          </div>
        </div>
      </div>
      <p class="visually-hidden">This guide has ${stats.steps} steps in ${stats.areas} life areas, built from ${stats.sources} cited source pages.</p>
      <section class="windows" id="how" aria-labelledby="how-title" tabindex="-1">
        <h2 id="how-title">Three windows, no waiting</h2>
        <ol class="window-list">
          ${WINDOWS.map(([title, text], i) => html`<li class="window"><p class="window-label">Window ${i + 1}</p>
            <div class="window-body"><h3>${title}</h3><p>${text}</p></div></li>`)}
        </ol>
      </section>
      <footer class="landing-foot">
        ${DISCLAIMER}
        <p class="landing-credit">Made by Aaron Fine</p>
        ${siteFooter(site)}
      </footer>
    </div>`;
}

// ---------------------------------------------------------------- questions

export interface QuestionView {
  /** year_list entries being edited (strings, as typed). */
  draftList?: string[];
  error?: string;
}

function questionInputs(q: Question, state: AppState, today: string, view: QuestionView): Html {
  const a = state.answers[q.id];
  const answered = q.id in state.answers;
  const thisYear = Number(today.slice(0, 4));
  switch (q.type) {
    case "single":
      return html`<div class="options">${(q.options ?? []).map(
        (o) => html`<label class="option"><input type="radio" name="v" value="${o.value}" ${a === o.value ? html`checked` : null}> ${o.label.en}</label>`,
      )}</div>`;
    case "multi": {
      const box = (o: NonNullable<Question["options"]>[number]) =>
        html`<label class="option"><input type="checkbox" name="v" value="${o.value}" ${o.exclusive ? html`data-exclusive` : null}
          ${Array.isArray(a) && (a as string[]).includes(o.value) ? html`checked` : null}> ${o.label.en}</label>`;
      const options = q.options ?? [];
      if (!options.some((o) => o.group)) return html`<div class="options">${options.map(box)}</div>`;
      // Grouped (e.g. by licensing body), with a search box that hides what doesn't match (web/main.ts).
      const groups: { name: string; items: typeof options }[] = [];
      for (const o of options.filter((x) => x.group)) {
        const g = groups.find((x) => x.name === o.group!.en);
        if (g) g.items.push(o);
        else groups.push({ name: o.group!.en, items: [o] });
      }
      return html`<div class="options grouped">
        <label class="field search no-print">Search professions <input type="search" data-filter="options" autocomplete="off" aria-describedby="filter-count"></label>
        <p class="meta" id="filter-count" aria-live="polite"></p>
        ${groups.map((g) => html`<fieldset class="option-group"><legend>${g.name}</legend>${g.items.map(box)}</fieldset>`)}
        ${options.filter((x) => !x.group).map(box)}
      </div>`;
    }
    case "boolean":
      return html`<div class="options">
        <label class="option"><input type="radio" name="v" value="true" ${a === true ? html`checked` : null}> Yes</label>
        <label class="option"><input type="radio" name="v" value="false" ${a === false ? html`checked` : null}> No</label></div>`;
    case "date":
      return html`<div class="options">
        <label class="field">Date <input type="date" name="v" value="${typeof a === "string" ? a : ""}"></label>
        ${q.allow_unknown
          ? html`<label class="option"><input type="checkbox" name="unknown" value="1" ${answered && a === null ? html`checked` : null}>
              ${q.unknown_label?.en ?? "Not decided yet"}</label>`
          : null}</div>`;
    case "year":
      return html`<label class="field">Year <input type="number" name="v" inputmode="numeric"
        min="${thisYear - MAX_AGE_YEARS}" max="${thisYear}" value="${typeof a === "number" ? a : ""}"></label>`;
    case "year_list": {
      const label = q.item_label?.en ?? "Entry";
      const list = view.draftList ?? [];
      return html`<div class="year-list">
        ${list.length
          ? html`<ol>${list.map(
              (y, i) => html`<li><label class="field">${label} ${i + 1}: birth year (optional)
                <input type="number" name="y" inputmode="numeric" min="${thisYear - MAX_AGE_YEARS}" max="${thisYear}" value="${y}"></label>
                <button type="button" data-action="remove-entry" data-index="${i}">Remove ${label.toLowerCase()} ${i + 1}</button></li>`,
            )}</ol>`
          : html`<p class="hint">None added. Choosing Next with none added means none.</p>`}
        <button type="button" data-action="add-entry">Add ${label.toLowerCase()}</button></div>`;
    }
  }
}

export function renderQuestion(content: AppContent, state: AppState, today: string, q: Question, view: QuestionView = {}): Html {
  const visible = visibleQuestions(content.questions, state.answers, today);
  const index = visible.findIndex((v) => v.id === q.id);
  const isLast = index === visible.length - 1;
  return html`
    <section class="question">
      <p class="progress">Question ${index + 1} of ${visible.length}
        <progress max="${visible.length}" value="${index + 1}" aria-hidden="true"></progress></p>
      <form id="question-form" data-q="${q.id}" novalidate>
        <fieldset aria-describedby="${q.help ? "q-help" : ""}">
          <legend><h1 id="q-title" tabindex="-1">${q.text.en}</h1></legend>
          ${q.help ? html`<p class="help" id="q-help">${q.help.en}</p>` : null}
          ${q.sensitive ? html`<p class="sensitive">Personal question: optional, and your answer stays on this device.</p>` : null}
          ${questionInputs(q, state, today, view)}
        </fieldset>
        ${view.error ? html`<p class="error" role="alert">${view.error}</p>` : null}
        <div class="buttons">
          ${index > 0 ? html`<button type="button" data-action="back">Back</button>` : null}
          ${canSkip(q) ? html`<button type="button" data-action="skip">Skip</button>` : null}
          <button type="submit" class="primary">${isLast ? "See my checklist" : "Next"}</button>
        </div>
        ${state.finished ? html`<p><button type="button" class="link" data-action="show-checklist">Back to my checklist</button></p>` : null}
      </form>
    </section>`;
}

// ---------------------------------------------------------------- checklist

export const PHASE_TITLES: Record<Phase, string> = {
  before_arrival: "Before you arrive",
  first_week: "First week after arrival",
  first_month: "First month",
  long_running: "Open for a year or more",
  first_months: "Months 2 to 6",
  later: "Later (after 6 months)",
  whenever: "Whenever it applies",
  unplaced: "Not yet scheduled",
};

/** Introductions for phase sections that need one. */
const PHASE_INTROS: Partial<Record<Phase, string>> = {
  whenever: "These have no date. Each one applies every time its situation comes up, so they stay here.",
};

interface Ctx {
  content: AppContent;
  state: AppState;
  today: string;
  checklist: Checklist;
  titleOf: (itemId: string) => string;
  docs: Map<string, ContentDocument>;
  site: SiteInfo;
  view: ListView;
}

/**
 * "Report a problem" link for a step or document (only when the site knows its repository).
 * Steps pass the content task, not the checklist item: a birthday item's id and title carry a
 * child's birth year, which must not end up in a public issue.
 */
function reportLink(ctx: Ctx, kind: "step" | "document", item: { id: string; title: { en: string } } & Verification): Html | null {
  if (!ctx.site.repo) return null;
  const url = reportUrl(ctx.site.repo, { id: item.id, kind, title: item.title.en, label: verificationView(item).label }, ctx.site.version);
  return html`<p class="report no-print">${extLink(url, `Report a problem with this ${kind}`)}</p>`;
}



/**
 * The collapsed "Source notes": notes about the sources from the content (source_note), then the
 * review notes as plain sentences ("The law says X. NBN says Y. We follow the law."), then a count
 * of details still being researched. Never the reviewers' working text.
 */
function sourceNotesBox(v: Verification, notes: Html[]): Html | null {
  const plain = plainSourceNotes(v);
  if (!notes.length && !plain.lines.length && !plain.gaps) return null;
  return html`<details class="source-notes">
    <summary>Source notes</summary>
    ${notes.length || plain.lines.length
      ? html`<ul class="notes">${notes}${plain.lines.map((l) => html`<li><strong>${l.fact}:</strong> ${l.text}</li>`)}</ul>`
      : null}
    ${plain.gaps
      ? html`<p class="meta">${plain.gaps === 1 ? "One more detail" : `${plain.gaps} more details`} of this ${"how_to_obtain" in v ? "document" : "step"} still ${plain.gaps === 1 ? "needs" : "need"} a second source or more research.</p>`
      : null}
  </details>`;
}

/** "Who to ask" line for passed tasks: the task's office, or a general phrase when it has none. */
function whoToAsk(t: Task): Html {
  const office = t.where?.office?.en && !t.where.office.en.startsWith("TODO") ? t.where.office.en : null;
  const url = t.where?.online_url;
  if (!office && !url) return html`<p><strong>Who to ask:</strong> the office that handles it (see the steps below).</p>`;
  return html`<p><strong>Who to ask:</strong> ${office ?? ""}${url ? html`${office ? " · " : ""}${extLink(url, "online")}` : null}</p>`;
}

function whyLines(i: ChecklistItem, ctx: Ctx): Html {
  const qs = new Map(ctx.content.questions.map((q) => [q.id, q]));
  const hidden = new Set(ctx.checklist.hiddenQuestions);
  const describe = (id: string) => describeAnswer(qs.get(id)!, ctx.state.answers[id], i.ageReferenceDate, hidden.has(id));
  if (i.task.applies_if === true) return html`<p>This applies to everyone making aliyah.</p>`;
  const ids = [...referencedQuestionIds(i.task.applies_if, ruleVars(ctx.content.questions))].filter((id) => qs.has(id));
  return html`<p>Based on your answers:</p><ul>${ids.map((id) => html`<li>${qs.get(id)!.text.en} <em>${describe(id)}</em></li>`)}</ul>`;
}

function maybeNote(i: ChecklistItem, ctx: Ctx): Html | null {
  if (i.status !== "maybe") return null;
  if (i.maybeReason === "placeholder") return html`<p class="calm-note">This might apply to you: some details of this step are still being researched.</p>`;
  const qs = new Map(ctx.content.questions.map((q) => [q.id, q]));
  const uncertain = i.uncertainQuestions.filter((id) => qs.has(id));
  if (!uncertain.length) return html`<p class="calm-note">This might apply to you. Answering more questions will tell.</p>`;
  return html`<div class="calm-note"><p>This might apply to you. It depends on:</p><ul>${uncertain.map(
    (id) => html`<li>${qs.get(id)!.text.en}
      <button type="button" class="link no-print" data-action="goto-question" data-q="${id}">Answer this</button></li>`,
  )}</ul></div>`;
}

/** Optional and information-only steps: "Handled, or didn't need it?" (no date, no "missed"). */
function handledBox(p: PlannedItem, end: string): Html | null {
  const id = p.item.task.id;
  if (p.review === "handled" || p.review === "not_needed") return null;
  const buttons = html`<div class="buttons no-print">
    <button type="button" data-action="review-handled" data-id="${id}">Handled</button>
    <button type="button" data-action="review-not-needed" data-id="${id}">Didn't need it</button>
    ${p.review !== "not_sure" ? html`<button type="button" data-action="review-not-sure" data-id="${id}">Not sure</button>` : null}</div>`;
  return p.review === "not_sure"
    ? html`<div class="review-box unsure"><p>You weren't sure about this one. Its usual time ended on ${formatDate(end)}. It is optional: check whether it still matters to you.</p>${buttons}</div>`
    : html`<div class="review-box"><p>The usual time for this ended on ${formatDate(end)}. <strong>Handled, or didn't need it?</strong></p>${buttons}</div>`;
}

function reviewBox(p: PlannedItem, today: string): Html | null {
  const id = p.item.task.id;
  const end = p.item.window?.toDate;
  if (!p.passed || !end) return null;
  if (asksHandled(p.item)) return handledBox(p, end);
  // "Yes" counts it done on the window's last day; "I've done it now" (after "no") on today.
  const buttons = (yes: string, doneOn: string) => html`<div class="buttons no-print">
    <button type="button" data-action="review-yes" data-id="${id}" data-date="${doneOn}">${yes}</button>
    ${p.review !== "no" ? html`<button type="button" data-action="review-no" data-id="${id}">No</button>` : null}
    ${p.review !== "not_sure" ? html`<button type="button" data-action="review-not-sure" data-id="${id}">Not sure</button>` : null}</div>`;
  if (p.review === null) {
    return html`<div class="review-box"><p>The usual time for this ended on ${formatDate(end)}. <strong>Did you do this?</strong></p>${buttons("Yes", end)}</div>`;
  }
  if (p.review === "no") {
    return html`<div class="review-box missed">
      <p><strong>You may have missed this.</strong> Its usual time ended on ${formatDate(end)}${p.item.hardDeadline ? " (it had a deadline)" : ""}.</p>
      <p><strong>What to do now:</strong> ask whether you can still do it, and what it means for you that it is late.
        The steps below show what it involves.</p>
      ${whoToAsk(p.item.task)}
      ${buttons("I've done it now", today)}</div>`;
  }
  return html`<div class="review-box unsure">
    <p>You weren't sure whether you did this. Its usual time ended on ${formatDate(end)}. Check your papers, or ask.</p>
    ${whoToAsk(p.item.task)}
    ${buttons("Yes, I did it", end)}</div>`;
}

const PRIORITY_TAG: Record<string, string> = { critical: "Essential", optional: "Optional" };

/** Short labels for the full list's section chips. */
const CHIP_LABELS: Record<string, string> = {
  "sec-review": "To answer",
  "sec-missed": "Missed",
  "sec-now": "Now",
  "sec-before_arrival": "Before arrival",
  "sec-first_week": "Week 1",
  "sec-first_month": "Month 1",
  "sec-first_months": "Months 2–6",
  "sec-later": "Later",
  "sec-long_running": "Open for a year or more",
  "sec-whenever": "Whenever it applies",
  "sec-unplaced": "Not yet scheduled",
};

/** The full list shows this many rows per section, then "Show N more" (U1). */
export const ROWS_SHOWN = 3;

/** What the reader opened on the full list; kept by web/main.ts across re-renders, never stored. */
export interface ListView {
  /** Rows expanded in place (item ids). */
  expanded: ReadonlySet<string>;
  /** Sections showing all their rows (section ids such as "sec-now"). */
  showAll: ReadonlySet<string>;
}
export const NO_VIEW: ListView = { expanded: new Set(), showAll: new Set() };

const stepHref = (id: string) => `#step/${encodeURIComponent(id)}`;

function docsOf(t: Task, ctx: Ctx): ContentDocument[] {
  return t.documents.map((d) => ctx.docs.get(d)).filter((d): d is ContentDocument => Boolean(d));
}

const isFinished = (p: PlannedItem) => p.review === "handled" || p.review === "not_needed";

/** The date line: when, how long is left, done or handled, and the step's tags. */
function whenLine(p: PlannedItem, ctx: Ctx): Html {
  const i = p.item;
  const timing = timingText(i);
  const tags = [
    i.status === "maybe" ? "Might apply" : null,
    PRIORITY_TAG[i.task.priority] ?? null,
    p.urgent ? "Due soon" : null,
  ].filter((x): x is string => Boolean(x));
  return html`<p class="when"><strong>${timing.kind}:</strong> ${timing.when}${timing.estimated ? " (estimated)" : ""}
    ${isFinished(p) ? html`<span class="meta">· ${p.review === "handled" ? "handled" : "didn't need it"}</span>` : null}
    ${i.window?.toDate && !i.completedOn && !p.passed ? html`<span class="meta">· ends ${endsText(ctx.today, i.window.toDate)}</span>` : null}
    ${i.completedOn ? html`<span class="meta">· done ${formatDate(i.completedOn)}</span>` : null}
    ${tags.map((x) => html` <span class="tag tag-${x.toLowerCase().replace(/ /g, "-")}">${x}</span>`)}</p>`;
}

function checkbox(p: PlannedItem): Html | null {
  const i = p.item;
  // A "whenever" step is never checked off (it comes up again); a passed step is answered instead.
  if (i.phase === "whenever" || (p.passed && p.review === null)) return null;
  const done = Boolean(i.completedOn) || isFinished(p);
  // The label around the box is its 44px touch target.
  return html`<label class="check"><input type="checkbox" id="done-${i.task.id}" data-action="toggle-done" data-id="${i.task.id}" ${done ? html`checked` : null}
    aria-label="Done: ${i.task.title.en}"></label>`;
}

const noteLine = (n: ChecklistItem["notes"][number]) =>
  html`<li>${n.status === "maybe" ? html`<em>If this applies to you:</em> ` : null}${n.text.en}</li>`;

/**
 * One compact row of the full list (U1): checkbox, title, date line. The title expands the row in
 * place to the summary, the notes, what to bring and links to the full details. The notes are
 * inside the expanding part, never below a closed one (the U1 disclosure fix).
 */
function itemRow(p: PlannedItem, ctx: Ctx, extra = false): Html {
  const i = p.item;
  const t = i.task;
  const v = verificationView(t);
  const docs = docsOf(t, ctx);
  const done = Boolean(i.completedOn) || isFinished(p);
  const open = ctx.view.expanded.has(t.id);
  const plainNotes = i.notes.filter((n) => !n.sourceNote);
  const moreId = `more-${t.id}`;
  return html`<li class="item row${p.urgent ? " urgent" : ""}${done ? " done" : ""}${extra ? " extra" : ""}" id="item-${t.id}">
    <div class="item-head">
      ${checkbox(p)}
      <h3 tabindex="-1"><button type="button" class="row-toggle" data-action="toggle-row" data-id="${t.id}"
        aria-expanded="${open ? "true" : "false"}" aria-controls="${moreId}">${t.title.en}</button></h3>
    </div>
    ${whenLine(p, ctx)}
    ${v.timingDiffers && !i.completedOn ? html`<p class="calm-note">Sources differ on this date; see Source notes.</p>` : null}
    ${reviewBox(p, ctx.today)}
    <div class="row-more" id="${moreId}" ${open ? null : html`hidden`}>
      ${timingText(i).estimated ? html`<p class="calm-note">Estimated dates: ${i.dateEstimate!.en}</p>` : null}
      <p class="summary">${t.summary.en}</p>
      ${maybeNote(i, ctx)}
      ${plainNotes.length ? html`<ul class="notes">${plainNotes.map(noteLine)}</ul>` : null}
      ${currentAmounts(t)}
      ${docs.length ? html`<h4>Bring</h4><ul class="bring">${docs.map((d) => html`<li><a href="#doc-${d.id}">${d.title.en}</a></li>`)}</ul>` : null}
      <p class="row-links no-print"><a href="${stepHref(t.id)}">Full details</a>
        <a href="${stepHref(t.id)}">${v.pageCount} ${v.pageCount === 1 ? "source" : "sources"}</a></p>
      ${reportLink(ctx, "step", ctx.content.tasks.find((c) => c.id === t.id.split("@")[0]) ?? t)}
    </div>
    <div class="print-only">
      <ol class="steps">${t.steps.map((s) => html`<li>${s.en}</li>`)}</ol>
      ${t.where?.office ? html`<p><strong>Where:</strong> ${t.where.office.en}</p>` : null}
      ${t.cost ? html`<p><strong>Cost:</strong> ${t.cost.en}</p>` : null}
    </div>
  </li>`;
}

/** The details view of one step (U1): everything a step has, nothing left out. */
function stepDetails(p: PlannedItem, ctx: Ctx): Html {
  const i = p.item;
  const t = i.task;
  const v = verificationView(t);
  const docs = docsOf(t, ctx);
  const done = Boolean(i.completedOn) || isFinished(p);
  const plainNotes = i.notes.filter((n) => !n.sourceNote);
  const sourceNotes = i.notes.filter((n) => n.sourceNote);
  const box = checkbox(p);
  return html`<article class="item details${p.urgent ? " urgent" : ""}${done ? " done" : ""}" id="item-${t.id}">
    <h1 tabindex="-1">${t.title.en}</h1>
    ${whenLine(p, ctx)}
    ${v.timingDiffers && !i.completedOn ? html`<p class="calm-note">Sources differ on this date; see Source notes.</p>` : null}
    ${timingText(i).estimated ? html`<p class="calm-note">Estimated dates: ${i.dateEstimate!.en}</p>` : null}
    <p class="summary">${t.summary.en}</p>
    ${reviewBox(p, ctx.today)}
    ${maybeNote(i, ctx)}
    ${box ? html`<p class="done-toggle">${box}<span aria-hidden="true">Done</span></p>` : null}
    <h2>What to do</h2>
    <ol class="steps">${t.steps.map((s) => html`<li>${s.en}</li>`)}</ol>
    ${plainNotes.length ? html`<ul class="notes">${plainNotes.map(noteLine)}</ul>` : null}
    ${docs.length
      ? html`<h2>What to bring</h2><ul class="bring-docs">${docs.map((d) => html`<li id="doc-${d.id}"><strong>${d.title.en}</strong>
          ${docFlags(d).length ? html`<p class="tags">${docFlags(d).map((f) => html`<span class="tag">${f}</span>`)}</p>` : null}
          <p>${d.how_to_obtain.en}</p>
          ${d.translation_needed === "depends" && d.translation_condition ? html`<p><strong>Translation:</strong> ${d.translation_condition.en}</p>` : null}</li>`)}</ul>`
      : null}
    ${t.where && (t.where.office || t.where.online_url)
      ? html`<h2>Where</h2><p>${t.where.office?.en ?? ""}${t.where.online_url ? html` ${extLink(t.where.online_url, "Online")}` : null}</p>`
      : null}
    ${t.cost ? html`<h2>Cost</h2><p>${t.cost.en}</p>` : null}
    ${currentAmounts(t)}
    ${i.after.length ? html`<h2>Do this after</h2><ul>${i.after.map((id) => html`<li><a href="${stepHref(id)}">${ctx.titleOf(id)}</a></li>`)}</ul>` : null}
    <h2>Why this is on your list</h2>${whyLines(i, ctx)}
    ${sourceNotesBox(t, sourceNotes.map(noteLine))}
    ${verificationDetails(t)}
    ${reportLink(ctx, "step", ctx.content.tasks.find((c) => c.id === t.id.split("@")[0]) ?? t)}
  </article>`;
}

function section(id: string, title: string, intro: string | null, items: PlannedItem[], ctx: Ctx, actions: Html | null = null, limit = false): Html | null {
  if (!items.length) return null;
  const all = !limit || items.length <= ROWS_SHOWN || ctx.view.showAll.has(id);
  const hidden = all ? 0 : items.length - ROWS_SHOWN;
  return html`<section class="phase" aria-labelledby="${id}">
    <h2 id="${id}" tabindex="-1">${title} <span class="count">(${items.length})</span></h2>
    ${intro ? html`<p class="intro">${intro}</p>` : null}
    ${actions}
    <ul class="items">${items.map((p, k) => itemRow(p, ctx, k >= ROWS_SHOWN && !all))}</ul>
    ${hidden ? html`<p class="no-print"><button type="button" class="link show-more" data-action="show-more" data-section="${id}">Show ${hidden} more</button></p>` : null}</section>`;
}

function docFlags(d: ContentDocument): string[] {
  const flag = (v: boolean | string, yes: string, no: string, what: string) =>
    v === true || v === "yes" ? yes : v === false || v === "no" ? no : v === "not_applicable" ? null : v === "depends" ? `${what}: depends` : `${what}: not confirmed yet`;
  return [
    flag(d.apostille_needed, "Needs an apostille", "No apostille needed", "Apostille"),
    flag(d.translation_needed, "Needs a translation", "No translation needed", "Translation"),
  ].filter((x): x is string => Boolean(x));
}

function documentsSection(ctx: Ctx): Html | null {
  const list = ctx.checklist.documents.map((d) => ({ ...d, doc: ctx.docs.get(d.id) })).filter((d) => d.doc);
  if (!list.length) return null;
  return html`<section class="documents" aria-labelledby="documents-title">
    <h2 id="documents-title" tabindex="-1">Documents <span class="count">(${list.length})</span></h2>
    <ul class="items">${list.map(({ doc, taskIds }) => {
      const d = doc!;
      const flags = docFlags(d);
      return html`<li class="item doc" id="doc-${d.id}">
        <h3>${d.title.en}</h3>
        ${flags.length ? html`<p class="tags">${flags.map((f) => html`<span class="tag">${f}</span>`)}</p>` : null}
        <p>${d.how_to_obtain.en}</p>
        ${d.translation_needed === "depends" && d.translation_condition ? html`<p><strong>Translation:</strong> ${d.translation_condition.en}</p>` : null}
        <p class="meta">Needed for: ${taskIds.map((id, k) => html`${k ? ", " : ""}<a href="${stepHref(id)}">${ctx.titleOf(id)}</a>`)}</p>
        ${sourceNotesBox(d, [])}
        ${verificationDetails(d)}
        ${reportLink(ctx, "document", d)}</li>`;
    })}</ul></section>`;
}

/** Everything one checklist screen needs: the checklist, its plan and the shared rendering context. */
function prepare(content: AppContent, state: AppState, today: string, site: SiteInfo, view: ListView, built?: Checklist) {
  const checklist = built ?? buildChecklist(content, { answers: state.answers, today, completed: state.completed });
  const titles = new Map(checklist.items.map((i) => [i.task.id, i.task.title.en]));
  const ctx: Ctx = {
    content,
    state,
    today,
    checklist,
    titleOf: (id) => titles.get(id) ?? id,
    docs: new Map(content.documents.map((d) => [d.id, d])),
    site,
    view,
  };
  return { checklist, ctx, plan: planChecklist(checklist, state, today) };
}

function arrivalLine(state: AppState, today: string): Html {
  const arrival = state.answers[ARRIVAL_QUESTION_ID];
  return html`<p class="meta">Today: ${formatDate(today)}. Arrival: ${typeof arrival === "string" ? `${formatDate(arrival)} (${relativeDays(today, arrival)})` : "not decided yet"}.</p>`;
}

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Current amounts: <official page>" for a step whose amounts change every year (owner, 2026-12-13). */
function currentAmounts(t: Task): Html | null {
  const s = t.current_amounts ? t.sources.find((x) => x.id === t.current_amounts!.source) : undefined;
  return s ? html`<p class="current-amounts">These amounts change. For the current ${t.current_amounts!.what?.en ?? "ones"}, see ${extLink(s.url, upperFirst(sourceName(s)))}${s.language === "he" ? " (in Hebrew)" : ""}.</p>` : null;
}

const TOOLBAR = html`<div class="buttons toolbar no-print">
  <button type="button" data-action="edit-answers">Change my answers</button>
  <button type="button" data-action="print">Print</button>
  <a class="button" href="#start">Start screen</a>
</div>`;

/**
 * Above every screen of the example checklist (N1): what it is, that nothing is saved, and the way
 * out. Its controls that would change anything are disabled by web/main.ts.
 */
export const EXAMPLE_BANNER = html`<aside class="example-banner no-print" aria-labelledby="example-title">
  <p id="example-title"><strong>Example checklist.</strong> This is a made-up family: a married couple with
  children, arriving in a few months. It's read-only, and nothing here is saved.</p>
  <p class="buttons"><button type="button" class="primary" data-action="example-take">Take a number</button>
  <button type="button" data-action="example-leave">Back to the start</button></p>
</aside>`;

function reviewSections(plan: Plan, ctx: Ctx, limit = false): Html {
  return html`${section(
    "sec-review",
    "Did you already do these?",
    "The usual time for these has passed. Tell us whether you did them, so your list shows only what still matters.",
    plan.review,
    ctx,
    plan.review.length > 1
      ? html`<div class="buttons no-print"><button type="button" data-action="review-all-yes">I've dealt with all of these: mark all ${plan.review.length} as done</button></div>
          <p class="meta no-print">Optional steps are marked "handled", which says nothing about what you did. Or answer each step below; you can uncheck any of them later.</p>`
      : null,
    limit,
  )}
  ${section("sec-missed", "You may have missed these", "Each one says what to do now.", plan.missed, ctx)}`;
}

/**
 * The progress ring on the home screen: "5/38", labeled with what it counts (dated steps: steps
 * with no date and steps not yet scheduled have nothing to be on time for), and the same in words
 * for screen readers.
 */
function ring(done: number, total: number): Html {
  const r = 22;
  const c = 2 * Math.PI * r;
  const filled = total ? (done / total) * c : 0;
  return html`<div class="ring-box"><div class="ring" role="img" aria-label="${progressLabel(done, total)}">
    <svg viewBox="0 0 52 52" aria-hidden="true" focusable="false"><circle class="ring-track" cx="26" cy="26" r="${r}"></circle>
      <circle class="ring-fill" cx="26" cy="26" r="${r}" stroke-dasharray="${filled.toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 26 26)"></circle></svg>
    <span class="ring-text" aria-hidden="true">${done}/${total}</span></div>
    <p class="ring-label" aria-hidden="true">steps with a date done</p></div>`;
}

/** What the progress ring and the full list's bar say, in words. */
export const progressLabel = (done: number, total: number) => `${done} of ${total} steps with a date done`;

/** "57 steps: 52 with a date, 2 whenever they apply, 3 not yet scheduled." Only the parts there are. */
function stepCounts(home: HomeView): string {
  const parts = [
    `${home.total} with a date`,
    home.whenever ? `${home.whenever} whenever ${home.whenever === 1 ? "it applies" : "they apply"}` : null,
    home.unplaced ? `${home.unplaced} not yet scheduled` : null,
  ].filter((x): x is string => Boolean(x));
  const rest = home.all - home.total - home.whenever - home.unplaced;
  if (rest > 0) parts.push(`${rest} done without a date`);
  return parts.length > 1 ? `${home.all} ${home.all === 1 ? "step" : "steps"}: ${parts.join(", ")}.` : `${home.all} ${home.all === 1 ? "step" : "steps"}, all with a date.`;
}

/** The hero's badge: when the step is due, or when it opens. */
function dueBadge(i: ChecklistItem, today: string): string {
  const w = i.window;
  if (w?.fromDate && w.fromDate > today) return `Opens ${endsText(today, w.fromDate)}`;
  if (w?.toDate) {
    const when = endsText(today, w.toDate);
    // A suggested time is not a deadline: say so (U2 review), as the Coming up rows do.
    if (!i.hardDeadline) return `Suggested ${/^in /.test(when) ? `within ${when.slice(3)}` : `by ${when}`}`;
    return `Deadline ${/^(in |today|tomorrow)/.test(when) ? when : `by ${when}`}`;
  }
  const t = timingText(i);
  return `${t.kind}: ${t.when}`;
}

function heroCard(p: PlannedItem, ctx: Ctx): Html {
  const i = p.item;
  const t = i.task;
  const docs = docsOf(t, ctx);
  return html`<section class="hero" aria-labelledby="sec-hero">
    <p class="hero-label">Next up</p>
    <p class="hero-badges"><span class="badge">${dueBadge(i, ctx.today)}</span>${t.priority === "critical" ? html` <span class="pill essential">Essential</span>` : null}${i.status === "maybe" ? html` <span class="pill">Might apply</span>` : null}</p>
    <h2 id="sec-hero" tabindex="-1">${t.title.en}</h2>
    <p class="hero-summary">${t.summary.en}</p>
    ${docs.length ? html`<h3>Bring</h3><ul class="bring">${docs.map((d) => html`<li>${d.title.en}</li>`)}</ul>` : null}
    <div class="buttons no-print">
      <button type="button" class="hero-done" data-action="mark-done" data-id="${t.id}">Mark done</button>
      <a class="button" href="${stepHref(t.id)}">Details</a>
    </div>
  </section>`;
}

/** A "Coming up" row: a date block (month and day of the due date), the title and its timing. */
function upRow(p: PlannedItem): Html {
  const i = p.item;
  const t = timingText(i);
  const due = i.window?.toDate;
  const [, m, d] = due ? due.split("-").map(Number) : [];
  const line = i.hardDeadline && due ? `Deadline: ${formatDate(due)}` : `${t.kind}: ${t.when}`;
  return html`<li class="up">
    <span class="date-block" aria-hidden="true">${due ? html`<span class="mon">${MONTH_NAMES[m! - 1]}</span><span class="day">${d}</span>` : null}</span>
    <div><a href="${stepHref(i.task.id)}">${i.task.title.en}</a>
      <p class="meta">${line}${i.task.priority === "critical" ? html` <span class="tag tag-essential">Essential</span>` : null}</p></div></li>`;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2 steps have no date: they apply each time … (before you sign any lease; before each long stay abroad)." */
function wheneverText(plan: Plan): string {
  const items = plan.groups.find((g) => g.phase === "whenever")?.items ?? [];
  const triggers = items.map((p) => p.item.trigger?.en).filter((x): x is string => Boolean(x)).map((x) => x.charAt(0).toLowerCase() + x.slice(1));
  const lead = items.length === 1 ? "1 step has no date: it applies each time its situation comes up" : `${items.length} steps have no date: they apply each time their situation comes up`;
  return triggers.length ? `${lead} (${triggers.join("; ")}).` : `${lead}.`;
}

/** One line on the home screen that leads to a section of the full list. */
function homeLine(id: string, title: string, text: string, target: string, link: string): Html {
  return html`<section class="home-line" aria-labelledby="${id}">
    <h2 id="${id}" tabindex="-1">${title}</h2>
    <p>${text} <button type="button" class="link" data-action="open-list" data-target="${target}">${link}</button></p></section>`;
}

/** The home screen (U1): "Next up". Passed steps to answer, the hero, what comes next, and lines to the rest. */
export function renderHome(content: AppContent, state: AppState, today: string, site: SiteInfo = NO_SITE, view: ListView = NO_VIEW): Html {
  const { ctx, plan } = prepare(content, state, today, site, view);
  const home = homeView(plan);
  const arrival = state.answers[ARRIVAL_QUESTION_ID];
  const day = dayCount(today, typeof arrival === "string" ? arrival : null);
  const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  // The right-hand column at 1100px and wider (U2); below that, it follows "Coming up".
  const side = [
    home.noRush ? homeLine("sec-norush", "No rush", `${count(home.noRush, "step is", "steps are")} open for a year or more.`, "sec-long_running", "See them") : null,
    home.whenever ? homeLine("sec-whenever-line", "Whenever it applies", wheneverText(plan), "sec-whenever", "See them") : null,
    home.unplaced ? homeLine("sec-unplaced-line", "Not yet scheduled", `${count(home.unplaced, "step needs", "steps need")} more answers or research before it can be dated.`, "sec-unplaced", "See them") : null,
    savedLettersSection(content.letters ?? [], state, today),
  ];
  return html`
    <section class="checklist home">
      <header class="home-head">
        <div>
          <h1 tabindex="-1">Next up</h1>
          <p class="day">${day ?? "Add your arrival date to count the days"}</p>
          ${arrivalLine(state, today)}
          <p class="meta step-counts">${stepCounts(home)}</p>
        </div>
        ${ring(home.done, home.total)}
      </header>
      ${TOOLBAR}
      ${reviewSections(plan, ctx, true)}
      <div class="home-cols">
        <div class="home-main">
      ${home.hero
        ? heroCard(home.hero, ctx)
        : html`<section class="hero quiet" aria-labelledby="sec-hero"><p class="hero-label">Next up</p>
            <h2 id="sec-hero" tabindex="-1">Nothing is due soon</h2><p>Nothing on your list is open now or coming up soon. The full list has what comes later.</p></section>`}
      ${home.comingUp.length
        ? html`<section class="coming-up" aria-labelledby="sec-coming"><h2 id="sec-coming" tabindex="-1">Coming up</h2>
            <ul class="up-list">${home.comingUp.map(upRow)}</ul></section>`
        : null}
        </div>
        ${side.some(Boolean) ? html`<div class="home-side">${side}</div>` : null}
      </div>
      <p class="all-steps no-print"><button type="button" class="primary" data-action="open-list">All ${home.all} steps</button>
        ${content.letters?.length ? html`<button type="button" data-action="open-letter">Explain a letter</button>` : null}</p>
      ${privacy(true)}
      ${DISCLAIMER}
      ${siteFooter(site)}
    </section>`;
}

/** The full list (U1): every step in its section, as compact rows, with a sticky bar of section chips. */
export function renderChecklist(content: AppContent, state: AppState, today: string, site: SiteInfo = NO_SITE, view: ListView = NO_VIEW): Html {
  return renderBuiltChecklist(content, buildChecklist(content, { answers: state.answers, today, completed: state.completed }), state, today, site, view);
}

/** renderChecklist for a checklist already built from the same state and today (tests reuse it). */
export function renderBuiltChecklist(content: AppContent, built: Checklist, state: AppState, today: string, site: SiteInfo = NO_SITE, view: ListView = NO_VIEW): Html {
  const { checklist, ctx, plan } = prepare(content, state, today, site, view, built);
  const home = homeView(plan);
  const total = checklist.items.length;
  const maybe = checklist.items.filter((i) => i.status === "maybe").length;
  const taskTitle = new Map(content.tasks.map((t) => [t.id, t.title.en]));
  const chips: [string, number][] = [
    ["sec-review", plan.review.length],
    ["sec-missed", plan.missed.length],
    ["sec-now", plan.now.length],
    ...plan.groups.map((g) => [`sec-${g.phase}`, g.items.length] as [string, number]),
  ];
  return html`
    <section class="checklist list">
      <header class="checklist-head">
        <p class="no-print"><a href="#" class="back-link">Next up</a></p>
        <h1 tabindex="-1">All steps</h1>
        ${arrivalLine(state, today)}
        <p>${total} steps: ${total - maybe} apply to you and ${maybe} might apply. ${plan.done.length} done.</p>
        ${TOOLBAR}
      </header>
      <div class="sticky-bar no-print">
        <progress max="${home.total}" value="${home.done}" aria-label="${progressLabel(home.done, home.total)}"></progress>
        <nav aria-label="Sections"><ul class="chips">${chips
          .filter(([, n]) => n > 0)
          .map(([id, n]) => html`<li><button type="button" class="chip" data-action="jump" data-target="${id}">${CHIP_LABELS[id] ?? id} <span class="count">${n}</span></button></li>`)}</ul></nav>
      </div>
      ${reviewSections(plan, ctx)}
      ${savedLettersSection(content.letters ?? [], state, today)}
      ${section("sec-now", "To do now", "Open now, or opening in the next two weeks. Anything with a deadline in the next two weeks comes first.", plan.now, ctx, null, true)}
      ${plan.groups.map((g) => section(`sec-${g.phase}`, PHASE_TITLES[g.phase], PHASE_INTROS[g.phase] ?? null, g.items, ctx, null, true))}
      ${documentsSection(ctx)}
      ${plan.done.length
        ? html`<section class="done-list" aria-labelledby="done-title"><details>
            <summary><h2 id="done-title">Done or handled <span class="count">(${plan.done.length})</span></h2></summary>
            <ul class="items">${plan.done.map((p) => itemRow(p, ctx))}</ul></details></section>`
        : null}
      ${checklist.notApplicable.length
        ? html`<section class="not-applicable no-print"><details>
            <summary><h2>Not on your list <span class="count">(${checklist.notApplicable.length})</span></h2></summary>
            <p>Based on your answers, these don't apply to you.</p>
            <ul>${checklist.notApplicable.map((id) => html`<li>${taskTitle.get(id) ?? id}</li>`)}</ul></details></section>`
        : null}
      ${privacy(true)}
      ${DISCLAIMER}
      ${siteFooter(site)}
    </section>`;
}

/** The details view of one step (U1), or a short note when the step is not on the list. */
export function renderStep(content: AppContent, state: AppState, today: string, itemId: string, site: SiteInfo = NO_SITE): Html {
  const { ctx, plan } = prepare(content, state, today, site, NO_VIEW);
  const all = [...plan.review, ...plan.missed, ...plan.now, ...plan.groups.flatMap((g) => g.items), ...plan.done];
  const p = all.find((x) => x.item.task.id === itemId);
  return html`
    <section class="checklist step-view">
      <p class="no-print"><a href="#list" class="back-link">All steps</a> · <a href="#" class="back-link">Next up</a></p>
      ${p
        ? stepDetails(p, ctx)
        : html`<h1 tabindex="-1">This step isn't on your list</h1><p>It may not apply to you any more. <a href="#list">See all your steps</a>.</p>`}
      ${TOOLBAR}
      ${DISCLAIMER}
      ${siteFooter(site)}
    </section>`;
}

// ---------------------------------------------------------------- about

export function renderAbout(content: AppContent, site: SiteInfo = NO_SITE): Html {
  const items = [...content.tasks, ...content.documents];
  const pages = new Map(items.flatMap((i) => i.sources.map((s) => [s.url, s] as const)));
  const publishers = new Set([...pages.values()].map((s) => s.publisher));
  const fetched = [...pages.values()].map((s) => s.fetched).sort();
  const lastRead = fetched[fetched.length - 1];
  return html`
    <section class="about">
      <h1 tabindex="-1">About Aliyah Navigator</h1>
      <h2>What this is</h2>
      <p>A free planning aid for people making aliyah, including ezrach oleh and katin chozer. You answer a
      few questions and get a personal checklist of the official steps after arrival: what to do, when,
      where, what to bring, and why each step is on your list.</p>
      <p>It covers ${content.tasks.length} steps and ${content.documents.length} documents, based on
      ${pages.size} pages from ${publishers.size} publishers${lastRead ? `, last read on ${formatDate(lastRead)}` : ""}.</p>

      <h2>Not official</h2>
      <p>This site is not run by, or connected to, any government ministry, the Jewish Agency or any other
      organization it quotes. It is not legal or financial advice. Rules and amounts change: always
      confirm a step with the office that handles it before you rely on it.</p>

      <h2>How sources and verification work</h2>
      <ul>
        <li>Every fact in a step (a deadline, an amount, an office, who qualifies) comes from a page that was
        actually read, listed under the step with its publisher, language, the page's own update date and the
        date it was read. Text is written in our own words.</li>
        <li>"Based on N sources" counts publishers, not pages: two pages from one organization count once.</li>
        <li>A step is marked as checked against sources only when every fact has at least two independent
        publishers that agree, one of them the law or an official Hebrew government page. Most steps are
        not there yet; their Source notes say what is still open.</li>
        <li>When sources disagree, the law wins; otherwise the most recently updated source wins, or the
        content owner decides. The other value is still shown in the Source notes, with what we follow and why.
        When sources disagree on a deadline, the earliest date is shown unless the law or the owner settles it.</li>
        <li>Steps whose usual time has passed are never shown as overdue: the checklist asks whether you did them.</li>
      </ul>

      <h2>Your privacy</h2>
      <p>Your answers are saved only in this browser and are never sent anywhere. The site has no accounts,
      no analytics and no cookies, and loads nothing from other sites. Like any website, the hosting
      service may keep ordinary access logs of visits. <strong>Clear my data</strong> (in "Your privacy" on
      Next up) or <strong>Clear and start over</strong> on the start screen removes everything the site saved. The example checklist on
      the start screen is never saved.</p>

      ${content.letters?.length
        ? html`<h2>Explain a letter</h2>
      <p>Explanations of letters come from a list of letter types we wrote up from official sources; nothing
      is made up for your letter. We compare the sender and the title at the top of your letter with
      the types we know and show the ones that fit; you choose which one is your letter before any
      explanation or deadline is shown. A photo is read by a text reader that runs in your browser, with
      its Hebrew model served from this site: the photo and the text never leave your device and are
      not saved. If you add a letter to your checklist, only its type and dates are saved, in this
      browser. If a letter doesn't match any type we know, we say so rather than guess.</p>
      <p class="meta">The text reader is Tesseract (tesseract.js, Apache License 2.0) with its Hebrew
      model packaged as @tesseract.js-data/heb (MIT License).</p>`
        : null}
      <p class="meta">The Inter, Space Grotesk and Share Tech Mono fonts are under the SIL Open Font License 1.1, and are served from this site.</p>

      <h2>Contact and corrections</h2>
      ${site.repo
        ? html`<p>Found a mistake or an outdated rule? Use "Report a problem with this step" on any step, or
          ${extLink(issuesUrl(site.repo), "open an issue on GitHub")}. Issues are public and need a GitHub
          account, so please leave out personal details.</p>`
        : html`<p>Problem reports go to the project's GitHub page once the site is published.</p>`}
      ${site.contact ? html`<p>Or write to <a href="mailto:${site.contact}">${site.contact}</a>.</p>` : null}
      <p class="meta">Version ${site.version}.</p>
      ${siteFooter(site, true)}
    </section>`;
}
