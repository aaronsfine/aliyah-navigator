// Browser entry: holds the state, saves it to localStorage, renders the screens from
// src/app/render.ts and handles their buttons. Nothing is sent anywhere.

import "@fontsource-variable/inter"; // bundled with the site: no request to a font service
// The start screen's display and board fonts (N1), bundled too: Latin only, the weights it uses.
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/share-tech-mono/latin-400.css";
import familyPersona from "../personas/family.json";
import content from "virtual:content";
import { dateYearRange } from "../src/content/answers";
import type { AnswerValue } from "../src/content/types";
import { localToday } from "../src/app/format";
import { nextQuestion, previousQuestion, readAnswer, type FormValues } from "../src/app/questions";
import { EXAMPLE_BANNER, UNREADABLE_BANNER, renderAbout, renderChecklist, renderHome, renderQuestion, renderStart, renderStep, type LastAction, type QuestionView } from "../src/app/render";
import { exampleState, landingStats } from "../src/app/landing";
import { cleanSite } from "../src/app/site";
import { NEW_SESSION, renderLetter, renderLetterType, type LetterSession } from "../src/app/letter";
import { isIsoDate } from "../src/letters/deadline";
import {
  addLetter,
  emptyState,
  markAllDone,
  markDone,
  markNotDone,
  newLetterKey,
  removeLetter,
  setAnswer,
  setLetterDone,
  setReview,
  settleYearly,
  skip,
  unskip,
  type AppState,
} from "../src/app/state";
import { createStore, type StorageLike } from "../src/app/store";

/** Today, kept current by refresh(): a tab can stay open for days. */
let today = localToday();
const site = cleanSite(__SITE__); // set at build time by vite.config.ts
const app = document.getElementById("app")!;

type Screen =
  | { name: "start" }
  | { name: "question"; id: string; view: QuestionView }
  // Simple view: "checklist" is the home (one next step); "list" All my steps; "step" one step's page.
  | { name: "checklist" }
  | { name: "list" }
  | { name: "step"; id: string }
  | { name: "about"; back: Screen }
  // L-app: "Explain a letter" (#letter) and one letter type's explanation (#letter/<id>).
  | { name: "letter" }
  | { name: "letter-type"; id: string };

/**
 * "Explain a letter" is behind a flag until the owner has tested it with real letters (owner
 * decision 2026-12-13): it shows only when the page's address has ?letters=1. Without the flag the
 * screens draw with no letter catalog (no button, no #letter screens, no saved-letters section);
 * stored letters are still read against the full catalog, so nothing saved is dropped.
 */
const lettersOn = new URLSearchParams(location.search).get("letters") === "1";
const view = lettersOn ? content : { ...content, letters: [] };
const letters = view.letters ?? [];
/** The letter being explained: this visit only, never stored (the text and photo stay in memory). */
let letterSession: LetterSession = NEW_SESSION();

/** What the last button on the home screen did, so the reader can undo it: this visit only, never stored. */
let last: LastAction | null = null;
/** Where the reader was on All my steps when they opened a step: which groups were open, and which step. */
let listPlace: { open: Map<string, boolean>; y: number; id: string } | null = null;
/** Forgets this visit's place and undo (the checklist changed under them). */
function forgetPlace(): void {
  last = null;
  listPlace = null;
}
/** A section to scroll to after the next render of the full list. */
let jumpTo: string | null = null;

/** localStorage, looked up on each use: with storage blocked, even naming it throws (the store catches that). */
const browserStorage: StorageLike = {
  getItem: (k) => localStorage.getItem(k),
  setItem: (k, v) => localStorage.setItem(k, v),
  removeItem: (k) => localStorage.removeItem(k),
};
/** Reads and writes the saved state; never saves over data it couldn't read (src/app/store.ts). */
const store = createStore(browserStorage, content);

function save(): void {
  if (example) return; // the example checklist is never saved
  store.save(state);
}

let state = store.load(today);
let screen: Screen = state.finished ? { name: "checklist" } : { name: "start" };

// N1: the start screen's numbers, counted once from the content bundled at build time.
const stats = landingStats(content);

/**
 * The example checklist (N1, "See an example checklist"): the family persona, moved to today. While
 * it is on screen, `state` is the example and `saved` the reader's own state; save() does nothing,
 * and controls that would change anything are disabled (EXAMPLE_ACTIONS).
 */
let example = false;
let saved: AppState | null = null;
const EXAMPLE_ACTIONS = new Set([
  "mark-done", "undo-done", "skip-step", "unskip", "review-yes", "review-all-yes", "review-handled", "review-not-needed", "review-no",
  "review-not-sure", "edit-answers", "clear", "letter-done", "letter-remove", "open-letter", "goto-question",
]);

function enterExample(): void {
  if (example) return;
  saved = state;
  state = exampleState(familyPersona, content, today);
  example = true;
  forgetPlace();
}

function leaveExample(): void {
  if (!example) return;
  example = false;
  state = saved ?? store.load(today);
  saved = null;
  forgetPlace();
}

/**
 * Brings this tab up to date before it acts: the date (a tab can stay open for days), and what
 * another tab saved or cleared. Without this, a save here would undo the other tab's change, or
 * bring back data the reader cleared there. Returns what changed.
 */
function refresh(): "nothing" | "updated" | "cleared" {
  const now = localToday();
  const newDay = now !== today;
  today = now;
  const cleared = store.cleared();
  const changed = store.changed();
  if (changed) {
    const fresh = store.load(today);
    if (example) saved = fresh;
    else state = fresh;
  }
  if (example && newDay) state = exampleState(familyPersona, content, today);
  if (cleared) {
    letterSession = NEW_SESSION();
    if (!example) return "cleared";
  }
  return changed || newDay ? "updated" : "nothing";
}

/** The start screen, with nothing of the reader's left on the page or in the address. */
function showCleared(): void {
  forgetPlace();
  history.replaceState(null, "", location.pathname + location.search);
  screen = { name: "start" };
  render();
}

/** Before a button or form acts. False when another tab cleared the data: the start screen shows instead. */
function upToDate(): boolean {
  if (refresh() !== "cleared") return true;
  showCleared();
  return false;
}

/** When the tab comes back to the front, another tab saves, or the day changes: redraw if something changed. */
function catchUp(): void {
  const r = refresh();
  if (r === "cleared") return showCleared();
  // Never redraw over something being typed; the next button press works on the fresh state.
  if (r === "nothing" || screen.name === "question" || screen.name === "letter" || screen.name === "letter-type") return;
  if (!state.finished && (screen.name === "checklist" || screen.name === "list" || screen.name === "step")) screen = { name: "start" };
  render({ newScreen: false });
}
window.addEventListener("storage", catchUp);
window.addEventListener("pageshow", catchUp);
window.addEventListener("focus", catchUp);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") catchUp();
});
window.setInterval(catchUp, 60_000);

// ------------------------------------------------------------------ rendering

/** Keeps open <details> open across a re-render of the same screen. */
function detailsKey(d: HTMLDetailsElement): string {
  const owner = d.closest("li[id], section");
  return `${owner?.id || owner?.className || ""}/${d.className}`;
}

function render(opts: { newScreen: boolean; focus?: string } = { newScreen: true }): void {
  const open = new Map([...app.querySelectorAll("details")].map((d) => [detailsKey(d), d.open] as const));
  const scroll = window.scrollY;
  const markup =
    screen.name === "start"
      ? renderStart(state, site, stats, today)
      : screen.name === "question"
        ? renderQuestion(view, state, today, content.questions.find((q) => q.id === (screen as { id: string }).id)!, screen.view)
        : screen.name === "about"
          ? renderAbout(view, site)
          : screen.name === "list"
            ? renderChecklist(view, state, today, site)
            : screen.name === "step"
              ? renderStep(view, state, today, screen.id, site)
              : screen.name === "letter"
                ? renderLetter(letters, state, today, letterSession)
                : screen.name === "letter-type"
                  ? renderLetterType(letters, state, today, screen.id, letterSession)
                  : renderHome(view, state, today, site, { last });
  app.innerHTML = (example ? EXAMPLE_BANNER.value : store.unreadable() ? UNREADABLE_BANNER.value : "") + markup.value;
  document.body.classList.toggle("on-landing", screen.name === "start");
  if (example) {
    for (const el of app.querySelectorAll<HTMLButtonElement | HTMLInputElement>("button[data-action], input[data-action]")) {
      if (EXAMPLE_ACTIONS.has(el.dataset.action!)) el.disabled = true;
    }
  }
  if (opts.newScreen) {
    window.scrollTo(0, 0);
    (app.querySelector("h1") as HTMLElement | null)?.focus();
    document.title =
      example && screen.name !== "about"
        ? "Example checklist · Aliyah Navigator"
        : screen.name === "checklist"
        ? "Your next step · Aliyah Navigator"
        : screen.name === "list"
          ? "All my steps · Aliyah Navigator"
          : screen.name === "step" || screen.name === "letter-type"
            ? `${(app.querySelector("h1")?.textContent ?? "Step").trim()} · Aliyah Navigator`
            : screen.name === "letter"
              ? "Explain a letter · Aliyah Navigator"
            : screen.name === "about"
              ? "About · Aliyah Navigator"
              : "Aliyah Navigator";
  } else {
    restoreOpen(open);
    window.scrollTo(0, scroll);
    if (opts.focus) (app.querySelector(opts.focus) as HTMLElement | null)?.focus();
  }
  if (screen.name === "list" && opts.newScreen) {
    if (jumpTo) {
      const group = document.getElementById(jumpTo)?.closest("details");
      if (group) {
        group.open = true;
        group.scrollIntoView({ block: "start" });
        group.querySelector("summary")?.focus({ preventScroll: true });
      }
    } else if (listPlace) {
      // Back from a step: the same groups open, at the same place, on the step just read.
      restoreOpen(listPlace.open);
      window.scrollTo(0, listPlace.y);
      const link = app.querySelector<HTMLElement>(`#${CSS.escape(`item-${listPlace.id}`)} .row-link`);
      if (link?.getClientRects().length) link.focus({ preventScroll: true });
    }
    listPlace = null;
  }
  jumpTo = null;
}

/** Puts every <details> that was on screen before back as the reader left it. */
function restoreOpen(open: Map<string, boolean>): void {
  for (const d of app.querySelectorAll("details")) d.open = open.get(detailsKey(d)) ?? d.open;
}

/** Remembers the place on All my steps before a step opens from it. */
function rememberList(id: string): void {
  listPlace = { open: new Map([...app.querySelectorAll("details")].map((d) => [detailsKey(d), d.open] as const)), y: window.scrollY, id };
}

/** The step's own control: its review button, or its link. */
function stepControl(liId: string): HTMLElement | null {
  const li = app.querySelector<HTMLElement>(`#${CSS.escape(liId)}`);
  return (
    li?.querySelector<HTMLElement>("button[data-action^='review-']") ??
    li?.querySelector<HTMLElement>(".row-link") ??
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
    // A row in a closed group can't take focus.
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
  if (s.name === "letter") return "#letter";
  if (s.name === "letter-type") return `#letter/${encodeURIComponent(s.id)}`;
  if (s.name === "checklist" && example) return "#example";
  // The start screen has its own address only for someone who has a checklist (Start over).
  if (s.name === "start" && state.finished) return "#start";
  return s.name === "list" ? "#list" : s.name === "step" ? `#step/${encodeURIComponent(s.id)}` : s.name === "about" ? "#about" : "";
}

/** Gives the browser's history an entry for the new screen, so Back returns to the one before. */
function pushHash(next: Screen): void {
  const h = hashOf(next);
  if (location.hash === h || (!h && (location.hash === "" || location.hash === "#"))) return;
  history.pushState(null, "", h || location.pathname + location.search);
}

function go(next: Screen): void {
  last = null;
  if (next.name !== "step") listPlace = null;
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
  state = settleYearly(setAnswer(state, currentId, value), content.tasks);
  const next = nextQuestion(content.questions, state.answers, today, currentId);
  if (next) showQuestion(next.id);
  else {
    state = { ...state, finished: true, currentQuestion: null };
    go({ name: "checklist" });
  }
}

/**
 * The day a step was done: `usual`, or for a step that a legal deadline is counted from, the date in
 * its own field. Null when that date is missing or in the future (the field then says so).
 */
function doneOn(btn: HTMLElement, usual: string): string | null {
  const box = btn.closest(".buttons")?.previousElementSibling;
  const input = box?.classList.contains("done-on") ? box.querySelector<HTMLInputElement>('input[name="done-on"]') : null;
  if (!input) return usual;
  const { min } = dateYearRange(today);
  if (isIsoDate(input.value) && input.value <= today && Number(input.value.slice(0, 4)) >= min) return input.value;
  box!.querySelector<HTMLElement>(".error")!.hidden = false;
  input.focus();
  return null;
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
  if (!upToDate()) return;
  const form = e.target as HTMLFormElement;
  if (form.id === "question-form") submitQuestion(form);
  else if (form.id === "letter-form") explainLetter(form);
  else if (form.classList.contains("letter-add")) addLetterToChecklist(form);
});

// ------------------------------------------------------------------ letters (L-app)

/** Matches the text in the box against the catalog and shows the result (nothing leaves the page). */
function explainLetter(form: HTMLFormElement): void {
  const text = (form.querySelector<HTMLTextAreaElement>("#letter-text")?.value ?? "").slice(0, 20_000);
  letterSession = { ...letterSession, text, explained: true, chosen: null, added: null };
  render({ newScreen: false, focus: "#letter-card-title, #letter-none-title, #letter-candidates-title" });
}

/** "Add to my checklist": saves the letter type and the dates only. */
function addLetterToChecklist(form: HTMLFormElement): void {
  const id = form.dataset.letter!;
  const letter = letters.find((l) => l.id === id);
  if (!letter) return;
  const value = (name: string) => form.querySelector<HTMLInputElement>(`input[name="${name}"]`)?.value ?? "";
  const from = value("from");
  const due = value("due");
  if (letter.deadline.kind === "days" && (!isIsoDate(from) || from > today)) {
    form.querySelector<HTMLInputElement>('input[name="from"]')?.focus();
    return;
  }
  const key = newLetterKey(state, today);
  state = addLetter(state, {
    key,
    letter: id,
    from: letter.deadline.kind === "days" ? from : null,
    due: letter.deadline.kind !== "days" && isIsoDate(due) ? due : null,
    done: null,
  });
  save();
  letterSession = { ...letterSession, added: key };
  render({ newScreen: false, focus: ".added" });
}

/** A photo of the letter: read on this device (src/app's OCR module is loaded only now). */
async function readPhoto(input: HTMLInputElement): Promise<void> {
  const file = input.files?.[0];
  if (!file) return;
  const status = (s: LetterSession["ocr"]) => {
    const stageChanged = s.status !== letterSession.ocr.status;
    letterSession = { ...letterSession, ocr: s };
    // The status line is a live region: change it only when the stage changes, not every percent.
    const el = app.querySelector(".ocr-status");
    if (el && stageChanged) el.textContent = s.status === "loading" ? "Getting the text reader ready on this device…" : "Reading the letter on this device…";
  };
  try {
    const { readLetterImage } = await import("./ocr");
    const text = await readLetterImage(file, (st, p) => status({ status: st, progress: p }));
    letterSession = { ...letterSession, text: text.trim(), explained: false, chosen: null, added: null, ocr: { status: "done", progress: 1 } };
  } catch {
    letterSession = { ...letterSession, ocr: { status: "error", progress: 0 } };
  }
  input.value = "";
  if (screen.name === "letter") render({ newScreen: false, focus: "#letter-text" });
}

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
  // The letter's text: kept in memory only, so choosing a type or a re-render keeps the edits.
  if (el instanceof HTMLTextAreaElement && el.id === "letter-text") letterSession = { ...letterSession, text: el.value.slice(0, 20_000) };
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
  if (el.id === "letter-photo") {
    void readPhoto(el);
    return;
  }
  if (example && EXAMPLE_ACTIONS.has(el.dataset.action ?? "")) return;
  if (el.dataset.action === "letter-done") {
    if (!upToDate()) return;
    const key = el.dataset.key!;
    state = setLetterDone(state, key, el.checked ? today : null);
    save();
    render({ newScreen: false, focus: `[data-action="letter-done"][data-key="${CSS.escape(key)}"]` });
    return;
  }
});

app.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (example && EXAMPLE_ACTIONS.has(action!)) return; // read-only (the buttons are disabled too)
  const place = stepPlace(btn);
  if (!upToDate()) return;
  switch (action) {
    case "replace-unreadable":
      if (window.confirm("Replace the saved answers we couldn't read? This can't be undone.")) {
        store.replace(state);
        render();
      }
      return;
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
    case "example":
      enterExample();
      go({ name: "checklist" });
      return;
    case "example-leave": {
      // Not go(): leaving the example saves nothing (a first-time visitor still has nothing stored).
      leaveExample();
      const next: Screen = { name: "start" };
      pushHash(next);
      screen = next;
      render();
      return;
    }
    case "example-take": {
      leaveExample();
      if (state.finished) {
        // Someone with a checklist: the start screen, where they can see it or start over.
        go({ name: "start" });
        return;
      }
      const first = state.currentQuestion ?? nextQuestion(content.questions, state.answers, today, null)?.id;
      if (first) showQuestion(first);
      return;
    }
    case "open-list":
      jumpTo = btn.dataset.target ?? null;
      go({ name: "list" });
      return;
    case "open-letter":
      go({ name: "letter" });
      return;
    case "letter-choose":
      letterSession = { ...letterSession, chosen: id!, added: null };
      render({ newScreen: false, focus: "#letter-card-title, #letter-none-title, #letter-candidates-title" });
      return;
    case "letter-reset":
      letterSession = NEW_SESSION();
      render({ newScreen: false, focus: "#letter-text" });
      return;
    case "letter-remove":
      state = removeLetter(state, btn.dataset.key!);
      save();
      render({ newScreen: false, focus: "#sec-letters, h1" });
      return;
    case "mark-done":
    case "skip-step":
    case "undo-done":
    case "unskip": {
      const day = action === "mark-done" ? doneOn(btn, today) : today;
      if (!day) return;
      state =
        action === "mark-done" ? markDone(state, id!, day) : action === "skip-step" ? skip(state, id!, today) : action === "undo-done" ? markNotDone(state, id!) : unskip(state, id!);
      save();
      const next: LastAction | null = action === "mark-done" ? { kind: "done", id: id! } : action === "skip-step" ? { kind: "skipped", id: id! } : null;
      // "Done" or "Not now" on a step's page goes on to the next step, like on the home screen.
      if (screen.name === "step" && next) go({ name: "checklist" });
      last = next;
      render({ newScreen: false, focus: screen.name === "step" ? ".main-buttons button" : "#sec-hero" });
      if (screen.name === "checklist") window.scrollTo(0, 0);
      return;
    }
    case "privacy": {
      const box = document.getElementById("privacy")!;
      box.hidden = !box.hidden;
      btn.setAttribute("aria-expanded", String(!box.hidden));
      return;
    }
    case "print":
      // The printout is All my steps, with every group open and each step's full text.
      if (screen.name !== "list") go({ name: "list" });
      window.print();
      return;
    case "clear":
      if (window.confirm("Clear all your answers and progress from this browser? This can't be undone.")) {
        store.clear();
        // Not go(): that would save the empty state again; nothing may stay stored.
        state = emptyState();
        letterSession = NEW_SESSION();
        showCleared();
      }
      return;
    case "back": {
      const form = currentForm()!;
      const q = questionById(form.dataset.q!);
      const r = readAnswer(q, formValues(form), today);
      if (r.ok) state = settleYearly(setAnswer(state, q.id, r.value), content.tasks); // keep what was typed, if it is valid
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
    case "review-yes": {
      const day = doneOn(btn, btn.dataset.date!);
      if (!day) return;
      state = markDone(state, id!, day);
      break;
    }
    case "review-all-yes": {
      // Every unanswered "Did you do this?" step, each dated like its own "Yes" button.
      // Optional and information-only steps have "Handled" instead of "Yes": they become handled.
      const items = [
        ...app.querySelectorAll<HTMLButtonElement>(
          'section[aria-labelledby="sec-check"] .review-box:not(.missed) [data-action="review-yes"], section[aria-labelledby="sec-check"] .review-box:not(.missed) [data-action="review-handled"]',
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

// Print: open every group so the printout has all the steps, then restore. The source
// lists stay closed (their one-line label is printed).
let closedForPrint: HTMLDetailsElement[] = [];
window.addEventListener("beforeprint", () => {
  closedForPrint = [...app.querySelectorAll<HTMLDetailsElement>("details.group:not([open])")];
  for (const d of closedForPrint) d.open = true;
});
window.addEventListener("afterprint", () => {
  for (const d of closedForPrint) d.open = false;
  closedForPrint = [];
});

// Screens have addresses (U1): #list, #step/<id> and #about, so links work and the browser's Back
// returns to the screen before. Other #fragments are in-page links (documents) and leave the
// screen alone.
/** A decoded id from the address; a mangled one becomes an id that matches nothing. */
function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return "";
  }
}

function syncHash(): void {
  const h = location.hash;
  last = null;
  let next: Screen | null = null;
  // The example checklist (N1) has the address #example; its full list and steps use #list and
  // #step/<id>. Any other address of the app (the start, #about excepted) leaves it.
  const inExample = h === "#example" || h === "#list" || h.startsWith("#step/") || h === "#about";
  if (example && !inExample) {
    // Always redraw: the example's own screen may have the same name as the next one (Next up).
    leaveExample();
    screen = h === "#start" || !state.finished ? { name: "start" } : { name: "checklist" };
    render();
    return;
  } else if (h === "#example") {
    enterExample();
    next = screen.name === "checklist" ? null : { name: "checklist" };
  } else if (h === "#start") next = screen.name === "start" ? null : { name: "start" };
  else if (h === "#about") next = screen.name === "about" ? null : { name: "about", back: screen };
  else if (state.finished && h === "#list") next = { name: "list" };
  else if (state.finished && h.startsWith("#step/")) next = { name: "step", id: safeDecode(h.slice("#step/".length)) };
  else if (h === "#letter" && letters.length) next = { name: "letter" };
  else if (h.startsWith("#letter/") && letters.length) next = { name: "letter-type", id: safeDecode(h.slice("#letter/".length)) };
  else if (h === "" || h === "#") {
    if (screen.name === "about") next = screen.back;
    else if (screen.name === "start" && state.finished) next = { name: "checklist" };
    else if (screen.name === "list" || screen.name === "step" || screen.name === "letter" || screen.name === "letter-type") next = { name: state.finished ? "checklist" : "start" };
  } else if (screen.name === "about") next = screen.back;
  if (!next) {
    if (h === "#example") render(); // entered from another address: draw the example
    return;
  }
  if (next.name === screen.name && ((next.name !== "step" && next.name !== "letter-type") || (screen as { id: string }).id === next.id)) return;
  if (screen.name === "list" && next.name === "step") rememberList(next.id);
  else if (next.name !== "list" && next.name !== "step") listPlace = null;
  screen = next;
  render();
}
window.addEventListener("hashchange", syncHash);

render();
syncHash();
