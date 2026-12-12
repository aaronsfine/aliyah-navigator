// The app's screens as HTML (escaped by html``). Pure: state and content in, markup out.
// Buttons carry data-action attributes; web/main.ts handles them.

import { MAX_AGE_YEARS } from "../content/answers";
import { ARRIVAL_QUESTION_ID } from "../content/constants";
import { referencedQuestionIds, ruleVars } from "../content/jsonlogic-check";
import type { ContentDocument, Question, Task } from "../content/types";
import { buildChecklist, describeAnswer, type Checklist, type ChecklistItem, type Phase } from "../engine";
import { extLink, html, type Html } from "./html";
import { endsText, formatDate, relativeDays, timingText } from "./format";
import { asksHandled, planChecklist, type PlannedItem } from "./plan";
import { canSkip, visibleQuestions } from "./questions";
import type { AppState } from "./state";
import { NO_SITE, issuesUrl, reportUrl, type SiteInfo } from "./site";
import { languageName, plainSourceNotes, siteOf, verificationView } from "./verification";
import type { Verification } from "../content/types";

export interface AppContent {
  questions: Question[];
  tasks: Task[];
  documents: ContentDocument[];
}

const PRIVACY = html`
  <section class="privacy" aria-labelledby="privacy-title">
    <h2 id="privacy-title">Your privacy</h2>
    <p>Your answers stay on this device. They are saved in this browser so you can come back later,
    and they are never sent anywhere: this site has no accounts, no analytics and no cookies, and
    it doesn't load anything from other sites.</p>
    <p>Personal questions are optional; you can skip any question that isn't required.
    <strong>Clear my data</strong> removes everything this site saved in this browser.</p>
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

export function renderStart(state: AppState, site: SiteInfo = NO_SITE): Html {
  const started = Object.keys(state.answers).length > 0;
  return html`
    <section class="start">
      <h1 tabindex="-1">Aliyah Navigator</h1>
      <p class="lead">Answer a few questions and get a personal checklist of the official steps
      after making aliyah: what to do, when, where, and what to bring.</p>
      ${PRIVACY}
      <div class="buttons">
        ${state.finished
          ? html`<button type="button" class="primary" data-action="show-checklist">See my checklist</button>
                 <button type="button" data-action="edit-answers">Change my answers</button>`
          : html`<button type="button" class="primary" data-action="start">${started ? "Continue" : "Start"}</button>`}
        ${started ? html`<button type="button" class="danger" data-action="clear">Clear my data</button>` : null}
      </div>
      ${DISCLAIMER}
      ${siteFooter(site)}
    </section>`;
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

const PHASE_TITLES: Record<Phase, string> = {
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


function verificationDetails(v: Verification): Html {
  const view = verificationView(v);
  return html`<details class="verification">
    <summary>${view.label}</summary>
    <div class="verification-body">
      <p>${view.levelText}</p>
      ${view.sources.length
        ? html`<h4>Sources (${view.sourceCount} ${view.sourceCount === 1 ? "publisher" : "publishers"}, ${view.pageCount} ${view.pageCount === 1 ? "page" : "pages"})</h4>
          <ul class="sources">${view.sources.map(
            (s) => html`<li>${extLink(s.url, s.title)}
              <span class="meta">${siteOf(s)} · ${languageName(s.language)}${s.last_updated ? ` · page updated ${formatDate(s.last_updated)}` : ""} · read ${formatDate(s.fetched)}${s.archived_from ? " · archived copy" : ""}</span></li>`,
          )}</ul>`
        : null}
    </div>
  </details>`;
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

function itemCard(p: PlannedItem, ctx: Ctx): Html {
  const i = p.item;
  const t = i.task;
  const timing = timingText(i);
  const v = verificationView(t);
  const docs = t.documents.map((d) => ctx.docs.get(d)).filter((d): d is ContentDocument => Boolean(d));
  const tags = [
    i.status === "maybe" ? "Might apply" : null,
    PRIORITY_TAG[t.priority] ?? null,
    p.urgent ? "Due soon" : null,
  ].filter(Boolean) as string[];
  const finished = p.review === "handled" || p.review === "not_needed";
  // A "whenever" step is never checked off: it comes up again.
  const showCheckbox = i.phase !== "whenever" && !(p.passed && p.review === null);
  // The instructions come first; notes about the sources (disagreements, gaps) go in the
  // collapsed "Source notes". A timing disagreement keeps a short visible pointer (CLAUDE.md:
  // a deadline conflict needs a visible note that the date may differ).
  const plainNotes = i.notes.filter((n) => !n.sourceNote);
  const sourceNotes = i.notes.filter((n) => n.sourceNote);
  const noteLine = (n: (typeof i.notes)[number]) => html`<li>${n.status === "maybe" ? html`<em>If this applies to you:</em> ` : null}${n.text.en}</li>`;
  return html`<li class="item${p.urgent ? " urgent" : ""}${i.completedOn || finished ? " done" : ""}" id="item-${t.id}">
    <div class="item-head">
      ${showCheckbox
        ? html`<input type="checkbox" id="done-${t.id}" data-action="toggle-done" data-id="${t.id}" ${i.completedOn || finished ? html`checked` : null}
            aria-label="Done: ${t.title.en}">`
        : null}
      <h3 tabindex="-1">${t.title.en}</h3>
    </div>
    ${tags.length ? html`<p class="tags">${tags.map((x) => html`<span class="tag">${x}</span>`)}</p>` : null}
    <p class="when"><strong>${timing.kind}:</strong> ${timing.when}${timing.estimated ? " (estimated)" : ""}
      ${finished ? html`<span class="meta">· ${p.review === "handled" ? "handled" : "didn't need it"}</span>` : null}
      ${i.window?.toDate && !i.completedOn && !p.passed ? html`<span class="meta">· ends ${endsText(ctx.today, i.window.toDate)}</span>` : null}
      ${i.completedOn ? html`<span class="meta">· done ${formatDate(i.completedOn)}</span>` : null}</p>
    ${v.timingDiffers && !i.completedOn ? html`<p class="calm-note">Sources differ on this date; see Source notes.</p>` : null}
    ${timing.estimated ? html`<p class="calm-note">Estimated dates: ${i.dateEstimate!.en}</p>` : null}
    <p class="summary">${t.summary.en}</p>
    ${reviewBox(p, ctx.today)}
    ${maybeNote(i, ctx)}
    <details class="more">
      <summary>What to do${docs.length ? " and what to bring" : ""}</summary>
      <ol class="steps">${t.steps.map((s) => html`<li>${s.en}</li>`)}</ol>
      ${docs.length ? html`<h4>Bring</h4><ul>${docs.map((d) => html`<li><a href="#doc-${d.id}">${d.title.en}</a></li>`)}</ul>` : null}
      ${t.where && (t.where.office || t.where.online_url)
        ? html`<h4>Where</h4><p>${t.where.office?.en ?? ""}${t.where.online_url ? html` ${extLink(t.where.online_url, "Online")}` : null}</p>`
        : null}
      ${t.cost ? html`<h4>Cost</h4><p>${t.cost.en}</p>` : null}
      ${i.after.length ? html`<h4>Do this after</h4><ul>${i.after.map((id) => html`<li><a href="#item-${id}">${ctx.titleOf(id)}</a></li>`)}</ul>` : null}
      <h4>Why this is on your list</h4>${whyLines(i, ctx)}
    </details>
    ${plainNotes.length ? html`<ul class="notes">${plainNotes.map(noteLine)}</ul>` : null}
    ${sourceNotesBox(t, sourceNotes.map(noteLine))}
    ${verificationDetails(t)}
    ${reportLink(ctx, "step", ctx.content.tasks.find((c) => c.id === t.id.split("@")[0]) ?? t)}
  </li>`;
}

function section(id: string, title: string, intro: string | null, items: PlannedItem[], ctx: Ctx, actions: Html | null = null): Html | null {
  if (!items.length) return null;
  return html`<section class="phase" aria-labelledby="${id}">
    <h2 id="${id}" tabindex="-1">${title} <span class="count">(${items.length})</span></h2>
    ${intro ? html`<p class="intro">${intro}</p>` : null}
    ${actions}
    <ul class="items">${items.map((p) => itemCard(p, ctx))}</ul></section>`;
}

function documentsSection(ctx: Ctx): Html | null {
  const list = ctx.checklist.documents.map((d) => ({ ...d, doc: ctx.docs.get(d.id) })).filter((d) => d.doc);
  if (!list.length) return null;
  const flag = (v: boolean | string, yes: string, no: string, what: string) =>
    v === true || v === "yes" ? yes : v === false || v === "no" ? no : v === "not_applicable" ? null : v === "depends" ? `${what}: depends` : `${what}: not confirmed yet`;
  return html`<section class="documents" aria-labelledby="documents-title">
    <h2 id="documents-title" tabindex="-1">Documents <span class="count">(${list.length})</span></h2>
    <ul class="items">${list.map(({ doc, taskIds }) => {
      const d = doc!;
      const flags = [
        flag(d.apostille_needed, "Needs an apostille", "No apostille needed", "Apostille"),
        flag(d.translation_needed, "Needs a translation", "No translation needed", "Translation"),
      ].filter(Boolean);
      return html`<li class="item" id="doc-${d.id}">
        <h3>${d.title.en}</h3>
        ${flags.length ? html`<p class="tags">${flags.map((f) => html`<span class="tag">${f}</span>`)}</p>` : null}
        <p>${d.how_to_obtain.en}</p>
        ${d.translation_needed === "depends" && d.translation_condition ? html`<p><strong>Translation:</strong> ${d.translation_condition.en}</p>` : null}
        <p class="meta">Needed for: ${taskIds.map((id, k) => html`${k ? ", " : ""}<a href="#item-${id}">${ctx.titleOf(id)}</a>`)}</p>
        ${sourceNotesBox(d, [])}
        ${verificationDetails(d)}
        ${reportLink(ctx, "document", d)}</li>`;
    })}</ul></section>`;
}

export function renderChecklist(content: AppContent, state: AppState, today: string, site: SiteInfo = NO_SITE): Html {
  return renderBuiltChecklist(content, buildChecklist(content, { answers: state.answers, today, completed: state.completed }), state, today, site);
}

/** renderChecklist for a checklist already built from the same state and today (tests reuse it). */
export function renderBuiltChecklist(content: AppContent, checklist: Checklist, state: AppState, today: string, site: SiteInfo = NO_SITE): Html {
  const titles = new Map(checklist.items.map((i) => [i.task.id, i.task.title.en]));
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
  const total = checklist.items.length;
  const maybe = checklist.items.filter((i) => i.status === "maybe").length;
  const taskTitle = new Map(content.tasks.map((t) => [t.id, t.title.en]));
  return html`
    <section class="checklist">
      <header class="checklist-head">
        <h1 tabindex="-1">Your checklist</h1>
        <p>Today: ${formatDate(today)}. Arrival: ${typeof arrival === "string" ? `${formatDate(arrival)} (${relativeDays(today, arrival)})` : "not decided yet"}.</p>
        <p>${total} steps: ${total - maybe} apply to you and ${maybe} might apply. ${plan.done.length} done.</p>
        <div class="buttons no-print">
          <button type="button" data-action="edit-answers">Change my answers</button>
          <button type="button" data-action="print">Print</button>
          <button type="button" class="danger" data-action="clear">Clear my data</button>
        </div>
      </header>
      ${section(
        "sec-review",
        "Did you already do these?",
        "The usual time for these has passed. Tell us whether you did them, so your list shows only what still matters.",
        plan.review,
        ctx,
        plan.review.length > 1
          ? html`<div class="buttons no-print"><button type="button" data-action="review-all-yes">I've dealt with all of these: mark all ${plan.review.length} as done</button></div>
              <p class="meta no-print">Optional steps are marked "handled", which says nothing about what you did. Or answer each step below; you can uncheck any of them later.</p>`
          : null,
      )}
      ${section("sec-missed", "You may have missed these", "Each one says what to do now.", plan.missed, ctx)}
      ${section("sec-now", "To do now", "Open now, or opening in the next two weeks. Anything with a deadline in the next two weeks comes first.", plan.now, ctx)}
      ${plan.groups.map((g) => section(`sec-${g.phase}`, PHASE_TITLES[g.phase], PHASE_INTROS[g.phase] ?? null, g.items, ctx))}
      ${documentsSection(ctx)}
      ${plan.done.length
        ? html`<section class="done-list" aria-labelledby="done-title"><details>
            <summary><h2 id="done-title">Done or handled <span class="count">(${plan.done.length})</span></h2></summary>
            <ul class="items">${plan.done.map((p) => itemCard(p, ctx))}</ul></details></section>`
        : null}
      ${checklist.notApplicable.length
        ? html`<section class="not-applicable no-print"><details>
            <summary><h2>Not on your list <span class="count">(${checklist.notApplicable.length})</span></h2></summary>
            <p>Based on your answers, these don't apply to you.</p>
            <ul>${checklist.notApplicable.map((id) => html`<li>${taskTitle.get(id) ?? id}</li>`)}</ul></details></section>`
        : null}
      ${PRIVACY}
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
      service may keep ordinary access logs of visits. <strong>Clear my data</strong> on the start screen
      removes everything the site saved.</p>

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
