// The app's screens as HTML (escaped by html``). Pure: state and content in, markup out.
// Buttons carry data-action attributes; web/main.ts handles them.

import { answerConflicts, isNotCovered, NOT_COVERED_TEXT, NOT_COVERED_TITLE, STATUS_QUESTION_ID } from "./coverage";
import { dateYearRange, MAX_AGE_YEARS } from "../content/answers";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import { doThis, firstAction } from "../content/first-action";
import { referencedQuestionIds, ruleVars } from "../content/jsonlogic-check";
import type { ContentDocument, Question, Task } from "../content/types";
import { buildChecklist, describeAnswer, type Checklist, type ChecklistItem, type Phase } from "../engine";
import { extLink, html, type Html } from "./html";
import { byWhen, formatDate, relativeDays, timingText } from "./format";
import { asksHandled, planChecklist, type Plan, type PlannedItem } from "./plan";
import { GROUPS, homeView, isSkipped, stepGroups, type GroupId, type StepGroup } from "./home";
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

/** The full privacy text, behind the short "Privacy" link on every checklist screen. */
const PRIVACY_TEXT = html`
    <p>Your answers stay on this device. They are saved in this browser so you can come back later,
    and they are never sent anywhere: this site has no accounts, no analytics and no cookies, and
    it doesn't load anything from other sites.</p>
    <p>Personal questions are optional; you can skip any question that isn't required.
    <strong>Clear my data</strong> removes everything this site saved in this browser.</p>`;

const DISCLAIMER = html`<p class="disclaimer">A planning aid, not official advice. Rules change: check each step with
  the office that handles it. Each step lists its sources and when they were last checked.</p>`;

// ---------------------------------------------------------------- start

/** Links at the bottom of the start screen, the checklist and the About page. */
function siteFooter(site: SiteInfo, onAbout = false): Html {
  return html`<footer class="site-footer no-print">
    ${onAbout ? html`<a href="#">Back</a>` : html`<a href="#about">About this site</a>`}
    ${site.repo ? html` ${extLink(issuesUrl(site.repo), "Report a problem or suggest a change")}` : null}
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
 * see it on arrival; returning visitors reach it from "Start screen" on All my steps. Every number on it is
 * counted from the content (landingStats); the ticket's date is today's.
 */
export function renderStart(state: AppState, site: SiteInfo, stats: LandingStats, today: string): Html {
  const started = Object.keys(state.answers).length > 0;
  const buttons = state.finished
    ? html`<button type="button" class="take" data-action="show-checklist">See my next step</button>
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
        <label class="field">Date <input type="date" name="v" min="${dateYearRange(today).min}-01-01" max="${dateYearRange(today).max}-12-31" value="${typeof a === "string" ? a : ""}"></label>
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
          <button type="submit" class="primary">${isLast ? "See my next step" : "Next"}</button>
          ${canSkip(q) ? html`<button type="button" data-action="skip">${state.answers[q.id] == null ? "Skip this question" : "Remove my answer"}</button>` : null}
          ${index > 0 ? html`<button type="button" data-action="back">Back</button>` : null}
        </div>
        ${state.finished ? html`<p><button type="button" class="link" data-action="show-checklist">Back to my next step</button></p>` : null}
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

interface Ctx {
  content: AppContent;
  state: AppState;
  today: string;
  checklist: Checklist;
  titleOf: (itemId: string) => string;
  docs: Map<string, ContentDocument>;
  site: SiteInfo;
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
function sourceNotesBox(v: Verification, notes: Html[], open = false): Html | null {
  const plain = plainSourceNotes(v);
  if (!notes.length && !plain.lines.length && !plain.gaps) return null;
  return html`<details class="source-notes" ${open ? html`open` : null}>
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

/**
 * A step that a legal deadline is counted from ("task:<id>" anchor) or starts from (timing.first_due):
 * Done needs the day it was really done, or the deadline would move to the day the button was pressed.
 * No date is filled in.
 */
function doneOnField(p: PlannedItem, ctx: Ctx): Html | null {
  const id = p.item.task.id;
  const open = ctx.checklist.items.filter((i) => i.hardDeadline === true && !i.completedOn);
  const next = open.find((i) => i.task.timing.anchor === `task:${id}`) ?? open.find((i) => i.task.timing.first_due?.task === id);
  if (!next) return null;
  return html`<div class="done-on no-print"><label class="field">If you've done this, on what date?
      <input type="date" name="done-on" min="${dateYearRange(ctx.today).min}-01-01" max="${ctx.today}"></label>
    <p class="hint">The deadline for “${ctx.titleOf(next.task.id)}” ${next.task.timing.first_due ? "depends on" : "is counted from"} it.</p>
    <p class="error" role="alert" hidden>Enter the date you did this. It can't be later than today.</p></div>`;
}

function reviewBox(p: PlannedItem, ctx: Ctx): Html | null {
  const today = ctx.today;
  const id = p.item.task.id;
  const end = p.item.window?.toDate;
  if (!p.passed || !end) return null;
  if (asksHandled(p.item)) return handledBox(p, end);
  // "Yes" counts it done on the window's last day; "I've done it now" (after "no") on today.
  const buttons = (yes: string, doneOn: string) => html`${doneOnField(p, ctx)}<div class="buttons no-print">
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

/** What just happened on the screen, so it can be undone; kept by web/main.ts for this visit, never stored. */
export interface LastAction {
  kind: "done" | "skipped";
  id: string;
}
export interface HomeOptions {
  last?: LastAction | null;
}

const stepHref = (id: string) => `#step/${encodeURIComponent(id)}`;

function docsOf(t: Task, ctx: Ctx): ContentDocument[] {
  return t.documents.map((d) => ctx.docs.get(d)).filter((d): d is ContentDocument => Boolean(d));
}

const isFinished = (p: PlannedItem) => p.review === "handled" || p.review === "not_needed";
const isDone = (p: PlannedItem) => Boolean(p.item.completedOn) || isFinished(p);

/** A step's title in the simple view: the short one when it has one. */
export const shortTitle = (t: Task): string => t.brief?.title.en ?? t.title.en;

const tagsOf = (p: PlannedItem): string[] =>
  [PRIORITY_TAG[p.item.task.priority] ?? null, p.urgent ? "Due soon" : null].filter((x): x is string => Boolean(x));
const tagLine = (p: PlannedItem): Html | null => {
  const tags = tagsOf(p);
  return tags.length ? html`<p class="tags">${tags.map((x) => html`<span class="tag tag-${x.toLowerCase().replace(/ /g, "-")}">${x}</span>`)}</p>` : null;
};

const noteLine = (n: ChecklistItem["notes"][number]) =>
  html`<li>${n.status === "maybe" ? html`<em>If this applies to you:</em> ` : null}${n.text.en}</li>`;

const SOURCES_DIFFER = "Sources differ on the date for this step. Check it with the office before you rely on it.";

/** A step that has no short version yet says so, and hides nothing: its notes, cost and summary stay open. */
function beforeYouStart(i: ChecklistItem): boolean {
  return !i.task.brief && (Boolean(i.task.more_details) || i.notes.some((n) => !n.sourceNote) || Boolean(i.task.cost));
}

/**
 * What must never be hidden, one plain sentence each: sources that disagree on the date, the short
 * version's own warning, and the notes for this reader that could cost a deadline, money or a right.
 * `where` changes only how a step with no short version points at its full text.
 */
export function warningsOf(p: PlannedItem, where: "home" | "step"): string[] {
  const i = p.item;
  if (isDone(p)) return [];
  const notes = (i.task.brief ? i.notes : []).flatMap((n) => (n.warning ? [`${n.status === "maybe" ? "If this applies to you: " : ""}${n.warning.en}`] : []));
  return [
    verificationView(i.task).timingDiffers ? SOURCES_DIFFER : null,
    i.task.brief?.warning?.en ?? null,
    ...notes,
    beforeYouStart(i)
      ? where === "home"
        ? "Open this step before you act. It has details that can change what you pay, your dates or your rights."
        : `Read “Costs, limits and exceptions”${i.task.more_details ? " and “More details”" : ""} below too. ${i.task.more_details ? "They" : "It"} can change what you pay, your dates or your rights.`
      : null,
  ].filter((x): x is string => x !== null);
}

/** With a short version: the notes for this reader that change what to do, bring or when (notes_if[].step). */
const noteSteps = (i: ChecklistItem): string[] =>
  i.notes.flatMap((n) => (n.step ? [`${n.status === "maybe" ? "If this applies to you: " : ""}${n.step.en}`] : []));

const warningBox = (lines: string[]): Html | null =>
  lines.length ? html`<div class="warn"><p class="warn-label">Important</p>${lines.map((x) => html`<p>${x}</p>`)}</div>` : null;

/** The site a link opens, named so nobody takes one office's site for another's. */
const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "the website";
  }
};

function whereText(t: Task): Html {
  const link = t.where?.online_url ? extLink(t.where.online_url, `Open ${hostOf(t.where.online_url)}`) : null;
  if (t.brief) return html`${t.brief.where.en}${link ? html` ${link}` : null}`;
  if (t.where?.office || link) return html`${t.where?.office?.en ?? ""}${link ? html` ${link}` : null}`;
  return html`We don't list an office for this step. The instructions say what to do.`;
}

/** "Bring" is left out when the step lists nothing to bring. */
const bringsAnything = (t: Task, ctx: Ctx): boolean => (t.brief ? t.brief.bring.length : docsOf(t, ctx).length) > 0;
/** What to bring as a list of names: the short version's, or the documents' titles. */
function bringList(t: Task, ctx: Ctx): Html {
  const names = t.brief ? t.brief.bring.map((b) => b.en) : docsOf(t, ctx).map((d) => d.title.en);
  return html`<ul class="bring">${names.map((n) => html`<li>${n}</li>`)}</ul>`;
}

function whenText(p: PlannedItem, ctx: Ctx): Html {
  const w = byWhen(p.item, ctx.today);
  const date = isFinished(p) ? (p.review === "handled" ? "Handled" : "You didn't need this") : w.date;
  return html`<p class="when"><strong>${date}</strong></p>${w.notes.length && !isDone(p) ? html`<p class="when-notes">${w.notes.join(" ")}</p>` : null}`;
}

/** The short name of what can be done with a step now: done, not now, or the way back. */
function stepButtons(p: PlannedItem, ctx: Ctx): Html | null {
  const { task, phase } = p.item;
  // A "whenever" step comes up again, so it is never done; a passed step is answered instead (reviewBox).
  if (phase === "whenever") return null;
  if (isDone(p)) return html`<div class="buttons no-print"><button type="button" data-action="undo-done" data-id="${task.id}">Not done after all</button></div>`;
  if (p.passed && p.review === null) return null;
  const aside = isSkipped(p, ctx.state.skipped ?? {}, ctx.today);
  return html`${p.passed ? null : doneOnField(p, ctx)}<div class="buttons main-buttons no-print">
    <button type="button" class="primary" data-action="mark-done" data-id="${task.id}">Done</button>
    ${aside
      ? html`<button type="button" data-action="unskip" data-id="${task.id}">Bring this step back</button>`
      : html`<button type="button" data-action="skip-step" data-id="${task.id}">Not now</button>`}</div>`;
}

/** One document in full: flags, how to get it, and when a translation is needed. */
const documentText = (d: ContentDocument): Html => html`
  ${docFlags(d).length ? html`<p class="tags">${docFlags(d).map((f) => html`<span class="tag">${f}</span>`)}</p>` : null}
  <p>${d.how_to_obtain.en}</p>
  ${d.translation_needed === "depends" && d.translation_condition ? html`<p><strong>Translation:</strong> ${d.translation_condition.en}</p>` : null}`;

/**
 * One step (simple view), always in the same order: what must not be missed, Do this, Where, Bring,
 * By when. With a short version, the full text is in the closed "Why?"; without one, everything
 * stays open under "Costs, limits and exceptions". The sources are in the closed "Sources".
 */
function stepDetails(p: PlannedItem, ctx: Ctx): Html {
  const i = p.item;
  const t = i.task;
  const b = t.brief;
  const docs = docsOf(t, ctx);
  const plainNotes = i.notes.filter((n) => !n.sourceNote);
  const estimate = timingText(i).estimated ? html`<p>${i.dateEstimate!.en}</p>` : null;
  const notes = plainNotes.length ? html`<ul class="notes">${plainNotes.map(noteLine)}</ul>` : null;
  const cost = t.cost ? html`<h3>Cost</h3><p>${t.cost.en}</p>` : null;
  const { main, more } = doThis(t, b ? noteSteps(i) : []);
  const steps = html`<ol class="steps">${t.steps.map((s) => html`<li>${s.en}</li>`)}</ol>`;
  return html`<article class="item details${isDone(p) ? " done" : ""}" id="item-${t.id}">
    <h1 tabindex="-1">${shortTitle(t)}</h1>
    ${tagLine(p)}
    ${maybeNote(i, ctx)}
    ${warningBox(warningsOf(p, "step"))}
    ${reviewBox(p, ctx)}
    <section class="part part-do"><h2>Do this</h2>
      ${!b && t.first_action ? html`<p class="do-first"><strong>${t.first_action.en}</strong></p>` : null}
      <ol class="steps">${main.map((s) => html`<li>${s}</li>`)}</ol></section>
    <section class="part part-where"><h2>Where</h2><p>${whereText(t)}</p></section>
    ${bringsAnything(t, ctx)
      ? html`<section class="part part-bring"><h2>Bring</h2>
      ${b
        ? bringList(t, ctx)
        : html`<ul class="bring-docs">${docs.map((d) => html`<li><strong>${d.title.en}</strong>${documentText(d)}</li>`)}</ul>`}</section>`
      : null}
    <section class="part part-when"><h2>By when</h2>${whenText(p, ctx)}
      ${b ? null : estimate}
      ${i.after.length ? html`<p>Do this first:</p><ul>${i.after.map((id) => html`<li><a href="${stepHref(id)}">${ctx.titleOf(id)}</a></li>`)}</ul>` : null}</section>
    ${b
      ? null
      : html`<section class="part part-before"><h2>Costs, limits and exceptions</h2><p class="summary">${t.summary.en}</p>${notes}${cost}${currentAmounts(t)}</section>`}
    ${stepButtons(p, ctx)}
    ${more.length
      ? html`<details class="more"><summary>More details</summary>
      <div class="more-body"><ul class="steps">${more.map((s) => html`<li>${s}</li>`)}</ul></div></details>`
      : null}
    <details class="why"><summary>Why?</summary>
      <div class="more-body"><h3>Why this is on your list</h3>${whyLines(i, ctx)}
      ${b
        ? html`<h3>The full version</h3><p class="summary">${t.summary.en}</p>${steps}
          ${t.where?.office ? html`<p><strong>Where:</strong> ${t.where.office.en}</p>` : null}${estimate}
          ${notes ? html`<h3>Exceptions and extra details</h3>${notes}` : null}${cost}${currentAmounts(t)}
          ${docs.length ? html`<h3>About the papers</h3><ul class="bring-docs">${docs.map((d) => html`<li><strong>${d.title.en}</strong>${documentText(d)}</li>`)}</ul>` : null}`
        : null}</div></details>
    <details class="step-sources"><summary>Sources</summary>
      <div class="more-body">${sourceNotesBox(t, i.notes.filter((n) => n.sourceNote).map(noteLine), true)}
      ${verificationDetails(t, { open: true })}
      ${docs.length ? html`<h3>Sources for the papers</h3><ul class="bring-docs">${docs.map((d) => html`<li><strong>${d.title.en}</strong>${sourceNotesBox(d, [])}${verificationDetails(d)}</li>`)}</ul>` : null}
      ${reportLink(ctx, "step", ctx.content.tasks.find((c) => c.id === t.id.split("@")[0]) ?? t)}</div></details>
  </article>`;
}

function docFlags(d: ContentDocument): string[] {
  const flag = (v: boolean | string, yes: string, no: string, what: string) =>
    v === true || v === "yes" ? yes : v === false || v === "no" ? no : v === "not_applicable" ? null : v === "depends" ? `${what}: depends` : `${what}: not confirmed yet`;
  return [
    flag(d.apostille_needed, "Needs an apostille", "No apostille needed", "Apostille"),
    flag(d.translation_needed, "Needs a translation", "No translation needed", "Translation"),
  ].filter((x): x is string => Boolean(x));
}

/** Every paper the reader's steps ask for, in one closed list at the end of All my steps. */
function documentsSection(ctx: Ctx): Html | null {
  const list = ctx.checklist.documents.map((d) => ({ ...d, doc: ctx.docs.get(d.id) })).filter((d) => d.doc);
  if (!list.length) return null;
  return html`<section class="documents" aria-labelledby="documents-title"><details class="group g-documents">
    <summary><h2 id="documents-title">All the papers you need</h2></summary>
    <ul class="items">${list.map(({ doc, taskIds }) => {
      const d = doc!;
      return html`<li class="item doc" id="doc-${d.id}">
        <h3>${d.title.en}</h3>
        ${documentText(d)}
        <p class="meta">Needed for: ${taskIds.map((id, k) => html`${k ? ", " : ""}<a href="${stepHref(id)}">${ctx.titleOf(id)}</a>`)}</p>
        ${sourceNotesBox(d, [])}
        ${verificationDetails(d)}
        ${reportLink(ctx, "document", d)}</li>`;
    })}</ul></details></section>`;
}

/** Everything one checklist screen needs: the checklist, its plan and the shared rendering context. */
function prepare(content: AppContent, state: AppState, today: string, site: SiteInfo, built?: Checklist) {
  const checklist = built ?? buildChecklist(content, { answers: state.answers, today, completed: state.completed });
  const titles = new Map(checklist.items.map((i) => [i.task.id, shortTitle(i.task)]));
  const ctx: Ctx = {
    content,
    state,
    today,
    checklist,
    titleOf: (id) => titles.get(id) ?? id,
    docs: new Map(content.documents.map((d) => [d.id, d])),
    site,
  };
  const plan = planChecklist(checklist, state, today);
  const arrival = state.answers[ARRIVAL_QUESTION_ID];
  return { checklist, ctx, plan, home: homeView(plan, state.skipped ?? {}, today), arrival: typeof arrival === "string" ? arrival : null };
}

function arrivalLine(arrival: string | null, today: string): Html {
  return html`<p class="meta">Today: ${formatDate(today)}. Arrival: ${arrival ? `${formatDate(arrival)} (${relativeDays(today, arrival)})` : "not decided yet"}.</p>`;
}

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Current amounts: <official page>" for a step whose amounts change every year (owner, 2026-12-13). */
function currentAmounts(t: Task): Html | null {
  const s = t.current_amounts ? t.sources.find((x) => x.id === t.current_amounts!.source) : undefined;
  return s ? html`<p class="current-amounts">These amounts change. For the current ${t.current_amounts!.what?.en ?? "ones"}, see ${extLink(s.url, upperFirst(sourceName(s)))}${s.language === "he" ? " (in Hebrew)" : ""}.</p>` : null;
}

/**
 * The quiet end of every checklist screen: one row of links and one line of disclaimer. "Privacy" opens
 * the full text in place (web/main.ts), with Clear my data in it.
 */
function quietFoot(site: SiteInfo): Html {
  return html`<footer class="quiet">
    <p class="quiet-actions no-print"><button type="button" class="link" data-action="edit-answers">Change answers</button> ·
      <button type="button" class="link" data-action="privacy" aria-expanded="false" aria-controls="privacy">Privacy</button> ·
      <a href="#about">About</a>${site.repo ? html` · ${extLink(issuesUrl(site.repo), "Report a problem")}` : null}</p>
    <div id="privacy" class="privacy no-print" hidden>${PRIVACY_TEXT}
      <p><button type="button" data-action="clear">Clear my data</button></p></div>
    <p class="disclaimer">Not official advice: check each step with its office.</p></footer>`;
}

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

/**
 * Above every screen while the saved data can't be read (src/app/store.ts): nothing is saved over it
 * until the reader chooses to.
 */
export const UNREADABLE_BANNER = html`<aside class="example-banner no-print" aria-labelledby="unreadable-title">
  <p id="unreadable-title"><strong>We couldn't read the answers saved in this browser.</strong> We haven't changed
  or deleted them. Until you choose to replace them, nothing you do here is saved.</p>
  <p class="buttons"><button type="button" data-action="replace-unreadable">Replace them and start saving again</button></p>
</aside>`;

/** "Then: Apply for aliyah (by 30 Jan 2027)": the step after this one, in one quiet line. */
function thenLine(p: PlannedItem | null): Html | null {
  if (!p) return null;
  const end = p.item.window?.toDate;
  const by = end ? ` (by ${formatDate(end)}${timingText(p.item).estimated ? ", estimate" : ""})` : "";
  return html`<p class="then">Then: ${shortTitle(p.item.task)}${by}${p.item.status === "maybe" ? ", if it applies to you" : ""}</p>`;
}

/** The one next step: what, where, what to bring and by when, and two buttons. */
function heroCard(p: PlannedItem, ctx: Ctx): Html {
  const t = p.item.task;
  return html`<section class="hero" aria-labelledby="sec-hero">
    <h2 id="sec-hero" tabindex="-1">${shortTitle(t)}</h2>
    <p class="do-first"><strong>Do this:</strong> ${firstAction(t)}</p>
    ${tagLine(p)}
    ${p.item.status === "maybe" ? html`<p>This might not apply to you. Open the step to check.</p>` : null}
    ${warningBox(warningsOf(p, "home"))}
    <h3>Where</h3><p>${whereText(t)}</p>
    ${bringsAnything(t, ctx) ? html`<h3>Bring</h3>${bringList(t, ctx)}` : null}
    <h3>By when</h3>${whenText(p, ctx)}
    <p class="how no-print"><a href="${stepHref(t.id)}">How to do this step</a></p>
    ${stepButtons(p, ctx)}
  </section>`;
}

const questionButton = (id: string, label: string): Html =>
  html`<button type="button" class="link" data-action="goto-question" data-q="${id}">${label}</button>`;

/** The guide has no steps for this status: said plainly, so that an empty list doesn't look like good news. */
const notCoveredCard = html`<section class="hero" aria-labelledby="sec-hero"><h2 id="sec-hero" tabindex="-1">${NOT_COVERED_TITLE}</h2>
  <p>${NOT_COVERED_TEXT}</p>
  <p class="no-print">${questionButton(STATUS_QUESTION_ID, "Change this answer")}</p></section>`;

/** Answers that contradict each other, with a way to each question. */
function conflictBox(ctx: Ctx): Html | null {
  const questions = new Map(ctx.content.questions.map((q) => [q.id, q]));
  const list = answerConflicts(ctx.state.answers);
  return list.length
    ? html`<div class="warn answer-conflict"><p class="warn-label">Two of your answers don't fit together</p>${list.map(
        (c) => html`<p>${c.text}</p><ul class="no-print">${c.questionIds.filter((id) => questions.has(id)).map((id) => html`<li>${questionButton(id, questions.get(id)!.text.en)}</li>`)}</ul>`,
      )}</div>`
    : null;
}

/** "Done: Plan your lift. Undo" after a button on this screen: a slip is one tap to fix. */
function lastLine(last: LastAction | null | undefined, ctx: Ctx): Html | null {
  if (!last) return null;
  const title = ctx.titleOf(last.id);
  return html`<p class="last-action no-print" role="status">${last.kind === "done" ? "Done" : "Set aside, not done"}: ${title}.
    <button type="button" class="link" data-action="${last.kind === "done" ? "undo-done" : "unskip"}" data-id="${last.id}">Undo</button></p>`;
}

/** The home screen (simple view): one step, and one link to the rest. */
export function renderHome(content: AppContent, state: AppState, today: string, site: SiteInfo = NO_SITE, opts: HomeOptions = {}): Html {
  const { ctx, home } = prepare(content, state, today, site);
  return html`
    <section class="checklist home">
      <h1 tabindex="-1">Your next step</h1>
      ${lastLine(opts.last, ctx)}
      ${conflictBox(ctx)}
      ${home.passed
        ? html`<p class="passed-line">Some dates have already passed. <button type="button" class="link" data-action="open-list"
            data-target="sec-check">Check those steps</button></p>`
        : null}
      ${isNotCovered(state.answers) ? notCoveredCard : home.hero
        ? heroCard(home.hero, ctx)
        : html`<section class="hero" aria-labelledby="sec-hero"><h2 id="sec-hero" tabindex="-1">${home.skipped.length ? "You set the open steps aside" : "Nothing is due soon"}</h2>
            <p>${home.skipped.length ? "Open them again when you are ready." : "Your other steps come later, or only if they apply to you."}</p></section>`}
      ${thenLine(home.then)}
      <p class="all-steps no-print"><button type="button" class="link" data-action="open-list">See all my steps</button></p>
      ${home.skipped.length ? html`<p class="all-steps no-print"><button type="button" class="link" data-action="open-list" data-target="sec-skipped">Steps I set aside</button></p>` : null}
      ${savedLettersSection(content.letters ?? [], state, today)}
      ${content.letters?.length ? html`<p class="all-steps no-print"><button type="button" class="link" data-action="open-letter">Explain a letter</button></p>` : null}
      ${quietFoot(site)}
    </section>`;
}

/** One row of All my steps: title and date, and the way in. The printout also has the full text. */
function itemRow(p: PlannedItem, ctx: Ctx, group: GroupId): Html {
  const i = p.item;
  const t = i.task;
  const docs = docsOf(t, ctx);
  const plainNotes = i.notes.filter((n) => !n.sourceNote);
  const when = byWhen(i, ctx.today).short;
  const date = isFinished(p) ? (p.review === "handled" ? "Handled" : "Didn't need it") : when;
  return html`<li class="item row${p.urgent ? " urgent" : ""}${isDone(p) ? " done" : ""}" id="item-${t.id}">
    <a class="row-link" href="${stepHref(t.id)}"><span class="row-title">${shortTitle(t)}</span>
      <span class="row-date">${date}${i.status === "maybe" && group !== "conditional" ? " · only if it applies to you" : ""}</span></a>
    ${isDone(p) ? null : reviewBox(p, ctx)}
    <div class="print-only">
      ${warningsOf(p, "home").length && t.brief ? html`<p>${warningsOf(p, "home").join(" ")}</p>` : null}
      <p class="summary">${t.summary.en}</p>
      <ol class="steps">${t.steps.map((s) => html`<li>${s.en}</li>`)}</ol>
      ${plainNotes.length ? html`<ul class="notes">${plainNotes.map(noteLine)}</ul>` : null}
      ${docs.length ? html`<p><strong>Bring:</strong> ${docs.map((d) => d.title.en).join("; ")}</p>` : null}
      ${t.where?.office ? html`<p><strong>Where:</strong> ${t.where.office.en}</p>` : null}
      ${t.cost ? html`<p><strong>Cost:</strong> ${t.cost.en}</p>` : null}
      ${verificationView(t).timingDiffers && !isDone(p) ? html`<p>${SOURCES_DIFFER}</p>` : null}
    </div>
  </li>`;
}

const GROUP_INTROS: Partial<Record<GroupId, string>> = {
  check: "The usual time for these has passed. Tell us whether you did them.",
  conditional: "Skip the ones that aren't about you.",
};

function groupSection(g: StepGroup, plan: Plan, ctx: Ctx): Html {
  const markAll =
    g.id === "check" && plan.review.length > 1
      ? html`<div class="buttons no-print"><button type="button" data-action="review-all-yes">I've dealt with these: mark all ${plan.review.length} I haven't answered as done</button></div>
          <p class="meta no-print">Optional steps are marked "handled", which says nothing about what you did. You can undo any of them later.</p>`
      : null;
  return html`<section class="phase" aria-labelledby="sec-${g.id}"><details class="group g-${g.id}" ${g.current ? html`open` : null}>
    <summary><h2 id="sec-${g.id}">${GROUPS[g.id]}</h2></summary>
    ${GROUP_INTROS[g.id] ? html`<p class="intro">${GROUP_INTROS[g.id]!}</p>` : null}
    ${markAll}
    <ul class="items">${g.items.map((p) => itemRow(p, ctx, g.id))}</ul></details></section>`;
}

/** All my steps (simple view): a few groups, titles and dates only; the current group starts open. */
export function renderChecklist(content: AppContent, state: AppState, today: string, site: SiteInfo = NO_SITE): Html {
  return renderBuiltChecklist(content, buildChecklist(content, { answers: state.answers, today, completed: state.completed }), state, today, site);
}

/** renderChecklist for a checklist already built from the same state and today (tests reuse it). */
export function renderBuiltChecklist(content: AppContent, built: Checklist, state: AppState, today: string, site: SiteInfo = NO_SITE): Html {
  const { checklist, ctx, plan, home, arrival } = prepare(content, state, today, site, built);
  const taskTitle = new Map(content.tasks.map((t) => [t.id, shortTitle(t)]));
  return html`
    <section class="checklist list">
      <p class="no-print"><a href="#" class="back-link">Back to my next step</a></p>
      <h1 tabindex="-1">All my steps</h1>
      ${arrivalLine(arrival, today)}
      ${conflictBox(ctx)}
      ${isNotCovered(state.answers) ? notCoveredCard : null}
      ${savedLettersSection(content.letters ?? [], state, today)}
      ${stepGroups(plan, home, arrival).map((g) => groupSection(g, plan, ctx))}
      ${documentsSection(ctx)}
      ${checklist.notApplicable.length
        ? html`<section class="not-applicable no-print" aria-labelledby="na-title"><details class="group g-na">
            <summary><h2 id="na-title">Not on your list</h2></summary>
            <p class="intro">${isNotCovered(state.answers) ? "This guide's steps are for a different status. We haven't checked which of them matter to you." : "Based on your answers, these don't apply to you."}</p>
            <ul>${checklist.notApplicable.map((id) => html`<li>${taskTitle.get(id) ?? id}</li>`)}</ul></details></section>`
        : null}
      <p class="list-tools no-print"><button type="button" class="link" data-action="print">Print my steps</button> · <a href="#start">Start screen</a></p>
      ${quietFoot(site)}
    </section>`;
}

/** One step's page, or a short note when the step is not on the list. */
export function renderStep(content: AppContent, state: AppState, today: string, itemId: string, site: SiteInfo = NO_SITE, built?: Checklist): Html {
  const { ctx, plan } = prepare(content, state, today, site, built);
  const all = [...plan.review, ...plan.missed, ...plan.now, ...plan.groups.flatMap((g) => g.items), ...plan.done];
  const p = all.find((x) => x.item.task.id === itemId);
  return html`
    <section class="checklist step-view">
      <p class="no-print"><a href="#" class="back-link">My next step</a> · <a href="#list" class="back-link">All my steps</a></p>
      ${p
        ? stepDetails(p, ctx)
        : html`<h1 tabindex="-1">This step isn't on your list</h1><p>It may not apply to you any more. <a href="#list">See all your steps</a>.</p>`}
      ${quietFoot(site)}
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
      service may keep ordinary access logs of visits. <strong>Clear my data</strong> (at the bottom of
      Your next step) or <strong>Clear and start over</strong> on the start screen removes everything the site saved. The example checklist on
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
