// Browser entry: holds the state, saves it to localStorage, renders the screens from
// src/app/render.ts and handles their buttons. Nothing is sent anywhere.

import "@fontsource-variable/inter"; // bundled with the site: no request to a font service
import content from "virtual:content";
import type { AnswerValue } from "../src/content/types";
import { localToday } from "../src/app/format";
import { nextQuestion, previousQuestion, readAnswer, type FormValues } from "../src/app/questions";
import { renderAbout, renderChecklist, renderHome, renderQuestion, renderStart, renderStep, ROWS_SHOWN, type QuestionView } from "../src/app/render";
import { cleanSite } from "../src/app/site";
import {
  emptyState,
  markAllDone,
  markDone,
  markNotDone,
  parseState,
  serializeState,
  setAnswer,
  setReview,
  STORAGE_KEY,
  type AppState,
} from "../src/app/state";

const today = localToday();
const site = cleanSite(__SITE__); // set at build time by vite.config.ts
const app = document.getElementById("app")!;

type Screen =
  | { name: "start" }
  | { name: "question"; id: string; view: QuestionView }
  // U1: "checklist" is the "Next up" home; "list" the full list; "step" one step's details.
  | { name: "checklist" }
  | { name: "list" }
  | { name: "step"; id: string }
  | { name: "about"; back: Screen };

/** Full-list rows expanded in place and sections showing all rows: this visit only, never stored. */
const expanded = new Set<string>();
const showAll = new Set<string>();
/** A section to scroll to after the next render of the full list. */
let jumpTo: string | null = null;

function load(): AppState {
  try {
    return parseState(localStorage.getItem(STORAGE_KEY), content, today);
  } catch {
    return emptyState(); // storage blocked or unreadable: start fresh, nothing is lost elsewhere
  }
}

function save(): void {
  try {
    localStorage.setItem(STORAGE_KEY, serializeState(state));
  } catch {
    // Storage blocked (e.g. private mode): the app still works for this visit.
  }
}

let state = load();
let screen: Screen = state.finished ? { name: "checklist" } : { name: "start" };

// ------------------------------------------------------------------ rendering

/** Keeps open <details> open across a re-render of the same screen. */
function detailsKey(d: HTMLDetailsElement): string {
  const owner = d.closest("li[id], section");
  return `${owner?.id || owner?.className || ""}/${d.className}`;
}

function render(opts: { newScreen: boolean; focus?: string } = { newScreen: true }): void {
  const open = new Set([...app.querySelectorAll("details[open]")].map((d) => detailsKey(d as HTMLDetailsElement)));
  const scroll = window.scrollY;
  const markup =
    screen.name === "start"
      ? renderStart(state, site)
      : screen.name === "question"
        ? renderQuestion(content, state, today, content.questions.find((q) => q.id === (screen as { id: string }).id)!, screen.view)
        : screen.name === "about"
          ? renderAbout(content, site)
          : screen.name === "list"
            ? renderChecklist(content, state, today, site, { expanded, showAll })
            : screen.name === "step"
              ? renderStep(content, state, today, screen.id, site)
              : renderHome(content, state, today, site, { expanded, showAll });
  app.innerHTML = markup.value;
  if (opts.newScreen) {
    window.scrollTo(0, 0);
    (app.querySelector("h1") as HTMLElement | null)?.focus();
    document.title =
      screen.name === "checklist"
        ? "Next up · Aliyah Navigator"
        : screen.name === "list"
          ? "All steps · Aliyah Navigator"
          : screen.name === "step"
            ? `${(app.querySelector("h1")?.textContent ?? "Step").trim()} · Aliyah Navigator`
            : screen.name === "about"
              ? "About · Aliyah Navigator"
              : "Aliyah Navigator";
  } else {
    for (const d of app.querySelectorAll("details")) if (open.has(detailsKey(d as HTMLDetailsElement))) (d as HTMLDetailsElement).open = true;
    window.scrollTo(0, scroll);
    if (opts.focus) (app.querySelector(opts.focus) as HTMLElement | null)?.focus();
  }
  if (jumpTo) {
    const target = document.getElementById(jumpTo);
    jumpTo = null;
    if (target) {
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
    }
  }
}

/** The step's own control: its review button, its checkbox, or (if neither) its title. */
function stepControl(liId: string): HTMLElement | null {
  const li = app.querySelector<HTMLElement>(`#${CSS.escape(liId)}`);
  return (
    li?.querySelector<HTMLElement>("button[data-action^='review-'], input[data-action='toggle-done']") ??
    li?.querySelector<HTMLElement>("[data-action='toggle-row']") ??
    li?.querySelector<HTMLElement>("h3") ??
    null
  );
}

/** Where a step sits before a change: its list item, its neighbors and its section. */
interface StepPlace {
  liId: string | null;
  nextId: string | null;
  prevId: string | null;
  section: string | null;
  /** The checklist sections after and before the step's own section, nearest first. */
  after: string[];
  before: string[];
}

const sectionKey = (el: Element | null | undefined): string | null => {
  const sec = el?.closest("section");
  return sec ? sec.getAttribute("aria-labelledby") || sec.className || null : null;
};

/** The checklist's top-level sections, in reading order. */
const topSections = (): HTMLElement[] => [...app.querySelectorAll<HTMLElement>("section.checklist > section")];

function stepPlace(from: Element): StepPlace {
  const li = from.closest<HTMLElement>("li.item");
  const sib = (x: Element | null | undefined) => (x?.classList.contains("item") ? (x as HTMLElement).id : null);
  const keys = topSections().map((sec) => sectionKey(sec.firstElementChild ?? sec));
  const own = sectionKey(li ?? from);
  const i = own ? keys.indexOf(own) : -1;
  const valid = (k: string | null): k is string => k !== null;
  return {
    liId: li?.id || null,
    nextId: sib(li?.nextElementSibling),
    prevId: sib(li?.previousElementSibling),
    section: own,
    after: i < 0 ? [] : keys.slice(i + 1).filter(valid),
    before: i < 0 ? [] : keys.slice(0, i).reverse().filter(valid),
  };
}

/** A section's heading as a focus target: its summary when the heading is in one, else the h2. */
function sectionHeading(key: string): HTMLElement | null {
  const sec = topSections().find((x) => sectionKey(x.firstElementChild ?? x) === key);
  const h2 = sec?.querySelector<HTMLElement>("h2");
  return h2?.closest<HTMLElement>("summary") ?? (h2?.hasAttribute("tabindex") ? h2 : null);
}

/**
 * Where focus goes after a step changed in place, without moving the page: the step itself if it
 * is still in the same section; otherwise the step that took its place in that list, or the one
 * before it; otherwise the heading of its section if that is still there; otherwise (the section
 * emptied) the heading of the next section, or of the previous one; otherwise the page heading.
 * A step that moved (into the Done list, or back out of it) may now be far away, so focus never
 * follows it. render() keeps the scroll position, and
 * preventScroll keeps focus from moving the page.
 */
function keepFocus(place: StepPlace): void {
  const inPlace = (liId: string | null) => {
    const el = liId ? stepControl(liId) : null;
    // A row hidden behind "Show N more" can't take focus.
    return el && !el.closest("details:not([open])") && el.getClientRects().length > 0 && sectionKey(el) === place.section ? el : null;
  };
  const heading = [place.section, ...place.after, ...place.before]
    .map((k) => (k ? sectionHeading(k) : null))
    .find((h) => h);
  const target = inPlace(place.liId) ?? inPlace(place.nextId) ?? inPlace(place.prevId) ?? heading ?? app.querySelector<HTMLElement>("h1");
  target?.focus({ preventScroll: true });
}

/** A screen's address (U1): the home has none, the full list #list, a step #step/<id>. */
function hashOf(s: Screen): string {
  return s.name === "list" ? "#list" : s.name === "step" ? `#step/${encodeURIComponent(s.id)}` : s.name === "about" ? "#about" : "";
}

/** Gives the browser's history an entry for the new screen, so Back returns to the one before. */
function pushHash(next: Screen): void {
  const h = hashOf(next);
  if (location.hash === h || (!h && (location.hash === "" || location.hash === "#"))) return;
  history.pushState(null, "", h || location.pathname + location.search);
}

function go(next: Screen): void {
  pushHash(next);
  screen = next;
  if (next.name === "question") state = { ...state, currentQuestion: next.id };
  save();
  render();
}

// ------------------------------------------------------------------ questions

const currentForm = () => app.querySelector<HTMLFormElement>("#question-form");
const questionById = (id: string) => content.questions.find((q) => q.id === id)!;

function draftFor(id: string): string[] {
  const a = state.answers[id];
  return Array.isArray(a) ? (a as (number | null)[]).map((y) => (y === null ? "" : String(y))) : [];
}

function showQuestion(id: string): void {
  go({ name: "question", id, view: questionById(id).type === "year_list" ? { draftList: draftFor(id) } : {} });
}

function formValues(form: HTMLFormElement): FormValues {
  const fd = new FormData(form);
  return { get: (n) => (fd.get(n) as string | null) ?? null, getAll: (n) => fd.getAll(n) as string[] };
}

function afterAnswer(currentId: string, value: AnswerValue): void {
  state = setAnswer(state, currentId, value);
  const next = nextQuestion(content.questions, state.answers, today, currentId);
  if (next) showQuestion(next.id);
  else {
    state = { ...state, finished: true, currentQuestion: null };
    go({ name: "checklist" });
  }
}

function submitQuestion(form: HTMLFormElement): void {
  const q = questionById(form.dataset.q!);
  const r = readAnswer(q, formValues(form), today);
  if (!r.ok) {
    const draftList = q.type === "year_list" ? formValues(form).getAll("y") : undefined;
    screen = { name: "question", id: q.id, view: { error: r.message, ...(draftList ? { draftList } : {}) } };
    render({ newScreen: false, focus: "#question-form input" });
    return;
  }
  afterAnswer(q.id, r.value);
}

// ------------------------------------------------------------------ events

app.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  if (form.id === "question-form") submitQuestion(form);
});

/**
 * The search box of a grouped question: hides options whose label doesn't contain the text
 * (checked ones always stay), hides groups left empty, and says how many match.
 */
function filterOptions(input: HTMLInputElement): void {
  const q = input.value.trim().toLowerCase();
  const form = input.closest("form");
  if (!form) return;
  let shown = 0;
  let total = 0;
  for (const group of form.querySelectorAll<HTMLFieldSetElement>("fieldset.option-group")) {
    let any = false;
    for (const label of group.querySelectorAll<HTMLLabelElement>("label.option")) {
      total++;
      const box = label.querySelector("input");
      const match = !q || (label.textContent ?? "").toLowerCase().includes(q) || !!box?.checked;
      label.hidden = !match;
      if (match) { shown++; any = true; }
    }
    group.hidden = !any;
  }
  const count = form.querySelector("#filter-count");
  if (count) count.textContent = q ? `${shown} of ${total} match.` : "";
}

app.addEventListener("input", (e) => {
  const el = e.target as HTMLElement;
  if (el instanceof HTMLInputElement && el.dataset.filter === "options") filterOptions(el);
});

// Enter in the search box filters; it must not submit the question.
app.addEventListener("keydown", (e) => {
  const el = e.target as HTMLElement;
  if (e.key === "Enter" && el instanceof HTMLInputElement && el.dataset.filter === "options") e.preventDefault();
});

app.addEventListener("change", (e) => {
  const el = e.target as HTMLInputElement;
  // Multi-choice: an exclusive option ("None") clears the others, and the reverse.
  if (el.type === "checkbox" && el.name === "v" && el.checked) {
    const boxes = [...(el.form?.querySelectorAll<HTMLInputElement>('input[name="v"]') ?? [])];
    for (const b of boxes) if (b !== el && (el.hasAttribute("data-exclusive") || b.hasAttribute("data-exclusive"))) b.checked = false;
  }
  // A date question: typing a date clears "not decided yet", and the reverse.
  if (el.name === "unknown" && el.checked) {
    const d = el.form?.querySelector<HTMLInputElement>('input[name="v"]');
    if (d) d.value = "";
  }
  if (el.type === "date" && el.value) {
    const u = el.form?.querySelector<HTMLInputElement>('input[name="unknown"]');
    if (u) u.checked = false;
  }
  if (el.dataset.action === "toggle-done") {
    const id = el.dataset.id!;
    const place = stepPlace(el);
    state = el.checked ? markDone(state, id, today) : markNotDone(state, id);
    save();
    if (screen.name === "step") {
      render({ newScreen: false, focus: `#done-${CSS.escape(id)}` });
      return;
    }
    render({ newScreen: false });
    keepFocus(place);
  }
});

app.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  const place = stepPlace(btn);
  switch (action) {
    case "start": {
      const first = state.currentQuestion ?? nextQuestion(content.questions, state.answers, today, null)?.id;
      if (first) showQuestion(first);
      return;
    }
    case "edit-answers": {
      const first = nextQuestion(content.questions, state.answers, today, null);
      if (first) showQuestion(first.id);
      return;
    }
    case "goto-question":
      showQuestion(btn.dataset.q!);
      return;
    case "show-checklist":
      go({ name: "checklist" });
      return;
    case "open-list":
      jumpTo = btn.dataset.target ?? null;
      go({ name: "list" });
      return;
    case "jump": {
      const target = document.getElementById(btn.dataset.target!);
      target?.scrollIntoView({ block: "start" });
      target?.focus({ preventScroll: true });
      return;
    }
    case "toggle-row":
      if (expanded.has(id!)) expanded.delete(id!);
      else expanded.add(id!);
      render({ newScreen: false, focus: `[data-action="toggle-row"][data-id="${CSS.escape(id!)}"]` });
      return;
    case "show-more": {
      const sec = btn.dataset.section!;
      showAll.add(sec);
      // Focus the first row that was hidden, so the reader goes on from there.
      render({ newScreen: false, focus: `section[aria-labelledby="${CSS.escape(sec)}"] li.item:nth-child(${ROWS_SHOWN + 1}) [data-action="toggle-row"]` });
      return;
    }
    case "mark-done":
      state = markDone(state, id!, today);
      save();
      render({ newScreen: false, focus: "#sec-hero" });
      return;
    case "print":
      // The printout is the full list, with every row open.
      if (screen.name !== "list") go({ name: "list" });
      window.print();
      return;
    case "clear":
      if (window.confirm("Clear all your answers and progress from this browser? This can't be undone.")) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // nothing stored
        }
        // Not go(): that would save the empty state again; nothing may stay stored.
        state = emptyState();
        expanded.clear();
        showAll.clear();
        history.replaceState(null, "", location.pathname + location.search);
        screen = { name: "start" };
        render();
      }
      return;
    case "back": {
      const form = currentForm()!;
      const q = questionById(form.dataset.q!);
      const r = readAnswer(q, formValues(form), today);
      if (r.ok) state = setAnswer(state, q.id, r.value); // keep what was typed, if it is valid
      const prev = previousQuestion(content.questions, state.answers, today, q.id);
      if (prev) showQuestion(prev.id);
      return;
    }
    case "skip": {
      const form = currentForm()!;
      afterAnswer(form.dataset.q!, null);
      return;
    }
    case "add-entry":
    case "remove-entry": {
      const form = currentForm()!;
      const draftList = formValues(form).getAll("y");
      if (action === "add-entry") draftList.push("");
      else draftList.splice(Number(btn.dataset.index), 1);
      screen = { name: "question", id: form.dataset.q!, view: { draftList } };
      render({ newScreen: false, focus: action === "add-entry" ? 'input[name="y"]:last-of-type' : "[data-action=add-entry]" });
      if (action === "add-entry") [...app.querySelectorAll<HTMLInputElement>('input[name="y"]')].pop()?.focus();
      return;
    }
    case "review-yes":
      state = markDone(state, id!, btn.dataset.date!);
      break;
    case "review-all-yes": {
      // Every unanswered "Did you do this?" step, each dated like its own "Yes" button.
      // Optional and information-only steps have "Handled" instead of "Yes": they become handled.
      const items = [
        ...app.querySelectorAll<HTMLButtonElement>(
          'section[aria-labelledby="sec-review"] [data-action="review-yes"], section[aria-labelledby="sec-review"] [data-action="review-handled"]',
        ),
      ].map((b) => ({ id: b.dataset.id!, date: b.dataset.date ?? today, handled: b.dataset.action === "review-handled" }));
      if (!items.length || !window.confirm(`Mark all ${items.length} steps as done (optional ones as handled)? You can uncheck any of them later.`)) return;
      state = markAllDone(state, items);
      break;
    }
    case "review-handled":
      state = setReview(state, id!, "handled");
      break;
    case "review-not-needed":
      state = setReview(state, id!, "not_needed");
      break;
    case "review-no":
      state = setReview(state, id!, "no");
      break;
    case "review-not-sure":
      state = setReview(state, id!, "not_sure");
      break;
    default:
      return;
  }
  save();
  render({ newScreen: false });
  // Keep focus near the step just answered, without moving the page.
  keepFocus(place);
});

// Print: open the steps and the done list so the printout has them, then restore. The source
// lists stay closed (their one-line label is printed).
let closedForPrint: HTMLDetailsElement[] = [];
window.addEventListener("beforeprint", () => {
  closedForPrint = [...app.querySelectorAll<HTMLDetailsElement>(".done-list details:not([open])")];
  for (const d of closedForPrint) d.open = true;
});
window.addEventListener("afterprint", () => {
  for (const d of closedForPrint) d.open = false;
  closedForPrint = [];
});

// Screens have addresses (U1): #list, #step/<id> and #about, so links work and the browser's Back
// returns to the screen before. Other #fragments are in-page links (documents) and leave the
// screen alone.
function syncHash(): void {
  const h = location.hash;
  let next: Screen | null = null;
  if (h === "#about") next = screen.name === "about" ? null : { name: "about", back: screen };
  else if (state.finished && h === "#list") next = { name: "list" };
  else if (state.finished && h.startsWith("#step/")) next = { name: "step", id: decodeURIComponent(h.slice("#step/".length)) };
  else if (h === "" || h === "#") {
    if (screen.name === "about") next = screen.back;
    else if (screen.name === "list" || screen.name === "step") next = { name: "checklist" };
  } else if (screen.name === "about") next = screen.back;
  if (!next) return;
  if (next.name === screen.name && (next.name !== "step" || (screen as { id: string }).id === next.id)) return;
  screen = next;
  render();
}
window.addEventListener("hashchange", syncHash);

render();
syncHash();
