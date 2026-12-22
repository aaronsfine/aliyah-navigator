// "Explain a letter" (L-app): the screens for pasting or photographing an official letter, the
// types it may be, the explanation of the type the reader picks, and the letters saved to the
// checklist. Pure: HTML strings through the `html` tag. Every explanation comes from the curated
// catalog (content/letters); the letter's own text is only matched against it, never shown back as
// an explanation, and never saved. Owner decision 2026-12-13: never one settled answer. The screen
// offers at most 3 candidates ("This looks like ..." only for a good fit) and "None of these"; the explanation and the
// deadline show only after the reader picks a type.

import { formatDate } from "./format";
import { html, extLink, type Html } from "./html";
import type { AppState, SavedLetter } from "./state";
import { verificationDetails } from "./verification-details";
import { COUNTS_FROM_LABEL, letterDueDate } from "../letters/deadline";
import { leadLetter, letterCandidates, matchLetter, type LetterMatch } from "../letters/match";
import { containsPhrase, normalizeLetterText } from "../letters/normalize";
import type { LetterSender, LetterType } from "../letters/types";

/** What the letter screen holds for this visit only (never stored). */
export interface LetterSession {
  text: string;
  /** "Explain this letter" was pressed for the current text. */
  explained: boolean;
  /** A type the reader picked, "none" for "None of these", or null (not picked yet: show the candidates). */
  chosen: string | null;
  ocr: { status: "idle" | "loading" | "reading" | "done" | "error"; progress: number };
  /** The saved letter just added from this screen, for the confirmation line. */
  added: string | null;
}

export const NEW_SESSION = (): LetterSession => ({ text: "", explained: false, chosen: null, ocr: { status: "idle", progress: 0 }, added: null });

export const SENDER_NAMES: Record<LetterSender, string> = {
  btl: "Bituach Leumi (National Insurance)",
  tax_authority: "the Tax Authority",
  municipality: "your city or local council",
  water_corporation: "your water company",
  health_fund: "your health fund",
  population_authority: "the Population Authority",
  moia: "the Ministry of Aliyah and Integration",
  transport_ministry: "the Ministry of Transport",
  traffic_fines: "the traffic fines center",
  enforcement_authority: "the Enforcement and Collection Authority",
  courts: "the courts",
  bank: "your bank",
  idf: "the IDF",
  israel_post: "Israel Post",
  employer: "your employer",
};

const CONFIDENCE: Record<LetterMatch["confidence"], string> = {
  high: "Good fit",
  medium: "Possible fit",
  low: "Weak fit",
};

export const LETTER_PRIVACY = html`<p class="letter-privacy"><strong>Your letter stays on this device.</strong>
  The photo is read here, in your browser, and neither the photo nor the text is sent anywhere or
  saved. If you add a deadline to your checklist, only the type of letter and the dates are saved,
  in this browser.</p>`;

const LETTER_DISCLAIMER = html`<p class="disclaimer">General information, not legal advice. Always follow the
  dates and instructions printed on your letter, and ask the sender if anything is unclear.</p>`;

const he = (s: string): Html => html`<span lang="he" dir="rtl">${s}</span>`;

/** The due date of a saved letter: worked out from the confirmed date, or the date the reader typed. */
export function savedDue(letter: LetterType | undefined, saved: SavedLetter): string | null {
  if (letter && letter.deadline.kind === "days" && saved.from) return letterDueDate(letter, saved.from);
  return saved.due;
}

/** What a saved date is: the letter's own deadline (to respond, object or appeal), not other dates on it. */
function dueLabel(l: LetterType): string {
  return l.deadline.kind === "days" ? "last day to respond under this letter's deadline:" : "date from the letter:";
}

/** "What we found": the markers found, so the reader can judge the fit themselves. */
function matchInfo(m: LetterMatch): Html {
  const found = [
    ...m.found.senderNames.map((p) => html`<li>Sender, at the top: ${he(p)}</li>`),
    ...m.found.headings.map((p) => html`<li>Title, at the top: ${he(p)}</li>`),
    ...m.found.supporting.map((p) => html`<li>Also in the letter: ${he(p)}</li>`),
    ...m.found.formNumbers.map((p) => html`<li>Form number: ${p}</li>`),
    ...m.found.citesOther.map((p) => html`<li>Also mentions another letter: ${he(p)}</li>`),
  ];
  return html`<div class="match-info">
    <p><span class="pill">${CONFIDENCE[m.confidence]}</span>
      ${m.confidence === "high"
        ? "The sender and the title at the top of your letter, and other details in it, fit this type."
        : m.confidence === "medium"
          ? "The sender and the title at the top of your letter fit this type."
          : m.found.excludedInBody.length
            ? "The title at the top fits, but your letter also has words this type of letter doesn't usually have."
            : "The title at the top fits, but we couldn't find this sender's name there."}
      ${m.found.citesOther.length ? " Your letter also mentions another kind of letter, so check that this is the letter itself and not one it refers to." : ""}</p>
    <details><summary>What we found in your letter</summary><ul>${found}</ul></details>
  </div>`;
}

function deadlineBlock(l: LetterType, today: string, session: LetterSession | null, saved: SavedLetter | undefined, finished: boolean): Html {
  const d = l.deadline;
  const text =
    d.text?.en ??
    (d.kind === "none"
      ? "This letter sets no deadline to respond."
      : d.kind === "on_letter"
        ? "The letter gives its own date. Use the date printed on it."
        : "We don't know the deadline for this letter yet. Look for a date on the letter, and ask the sender if there is none.");
  const id = `letter-add-${l.id}`;
  const form =
    d.kind === "days"
      ? html`<form class="letter-add no-print" data-letter="${l.id}" id="${id}">
          <label for="${id}-from">${COUNTS_FROM_LABEL[d.counts_from!]}</label>
          <input type="date" id="${id}-from" name="from" required max="${today}">
          <p class="meta">We count that day as day 1, so the date we give is never later than the real deadline.</p>
          <button type="submit" class="primary">Add to my checklist</button>
        </form>`
      : html`<form class="letter-add no-print" data-letter="${l.id}" id="${id}">
          <label for="${id}-due">${d.kind === "on_letter" ? "The date you must go or act, as printed on the letter" : "A deadline printed on the letter (if there is one)"}</label>
          <input type="date" id="${id}-due" name="due" ${d.kind === "on_letter" ? "required" : ""}>
          <button type="submit" class="primary">Add to my checklist</button>
        </form>`;
  const added =
    saved && session?.added === saved.key && saved.letter === l.id
      ? html`<p class="added" role="status" tabindex="-1">Added to your checklist${savedDue(l, saved) ? html`: ${dueLabel(l)} <strong>${formatDate(savedDue(l, saved)!)}</strong>` : null}.
          <a href="#">See it on your list</a></p>`
      : null;
  const notYet = html`<p class="meta">To add this letter to a checklist, first answer the questions on the start screen.</p>`;
  return html`<h3>Deadline</h3><p>${text}</p>${added ?? (finished ? form : notYet)}`;
}

/** The explanation of one letter type, entirely from the catalog. */
export function letterCard(l: LetterType, today: string, opts: { match?: LetterMatch; chosenByReader?: boolean; session?: LetterSession; saved?: SavedLetter; finished?: boolean }): Html {
  return html`<article class="letter-card" aria-labelledby="letter-card-title">
    <p class="hero-label">${SENDER_NAMES[l.sender]}</p>
    <h2 id="letter-card-title" tabindex="-1">${l.title.en}</h2>
    <p class="meta">In Hebrew: ${he(l.hebrew_title)}</p>
    ${opts.chosenByReader ? html`<p class="meta">You chose this type.</p>` : null}
    ${opts.match ? matchInfo(opts.match) : null}
    <h3>What it is</h3><p>${l.meaning.en}</p>
    <h3>What to do</h3><p>${l.action.en}</p>
    ${deadlineBlock(l, today, opts.session ?? null, opts.saved, opts.finished ?? true)}
    <h3>If you ignore it</h3><p>${l.consequences.en}</p>
    <h3>How to respond or appeal</h3><p>${l.respond.en}</p>
    <h3>Contacts</h3>
    <ul class="contacts">${l.contacts.map(
      (c) => html`<li>${c.url ? extLink(c.url, c.name.en) : c.name.en}${c.phone ? html`: <a href="tel:${c.phone.replace(/[^*0-9+]/g, "")}">${c.phone}</a>` : null}</li>`,
    )}</ul>
    ${verificationDetails(l, { levelText: "This explanation is a draft: not every fact in it is confirmed by two independent sources yet. Follow what your letter says." })}
    ${LETTER_DISCLAIMER}
  </article>`;
}

/** Every letter type, grouped by sender, as buttons (for "Choose the type yourself"). */
function chooser(letters: readonly LetterType[], except: string | null): Html {
  const bySender = new Map<LetterSender, LetterType[]>();
  for (const l of letters) if (l.id !== except) bySender.set(l.sender, [...(bySender.get(l.sender) ?? []), l]);
  return html`<details class="letter-chooser"><summary>Choose the type yourself</summary>
    ${[...bySender].map(
      ([s, ls]) => html`<h3>${SENDER_NAMES[s][0]!.toUpperCase() + SENDER_NAMES[s].slice(1)}</h3>
        <ul class="choose-list">${ls.map((l) => html`<li><button type="button" class="link" data-action="letter-choose" data-id="${l.id}">${l.title.en}</button></li>`)}</ul>`,
    )}
  </details>`;
}

/** Senders whose name appears in the text, with their contacts (for "we couldn't tell"). */
function sendersFound(text: string, letters: readonly LetterType[]): { sender: LetterSender; contacts: LetterType["contacts"] }[] {
  const t = normalizeLetterText(text);
  const out = new Map<LetterSender, LetterType["contacts"]>();
  for (const l of letters) {
    if (out.has(l.sender)) continue;
    if (l.markers.sender_names.some((p) => containsPhrase(t, p))) out.set(l.sender, l.contacts);
  }
  return [...out].map(([sender, contacts]) => ({ sender, contacts }));
}

function noMatch(text: string, letters: readonly LetterType[], pickedNone: boolean): Html {
  const senders = sendersFound(text, letters);
  return html`<section class="letter-none" aria-labelledby="letter-none-title">
    <h2 id="letter-none-title" tabindex="-1">${pickedNone ? "This letter isn't one we know yet" : "We couldn't tell which letter this is"}</h2>
    <p>We only explain letters we have written up from official sources, and this one doesn't match
    any of them${pickedNone ? "" : " closely enough"}. We won't guess.</p>
    ${senders.length
      ? html`<p>It looks like it's from ${senders.map((s, i) => html`${i ? " or " : ""}${SENDER_NAMES[s.sender]}`)}. Ask them what the letter means and whether you need to do anything:</p>
          <ul class="contacts">${senders.flatMap((s) =>
            s.contacts.map((c) => html`<li>${c.url ? extLink(c.url, c.name.en) : c.name.en}${c.phone ? html`: <a href="tel:${c.phone.replace(/[^*0-9+]/g, "")}">${c.phone}</a>` : null}</li>`),
          )}</ul>`
      : html`<p>Look for the sender's name and phone number at the top or bottom of the letter, and ask
          them what it means and whether you need to do anything. Keep the letter and the envelope.</p>`}
  </section>`;
}

/** The types the letter may be, each with what fits and a button to choose it. */
function candidateList(candidates: readonly LetterMatch[], lead: string | null): Html {
  return html`<ul class="candidate-list">${candidates.map(
    (m) => html`<li class="candidate${m.letter.id === lead ? " lead" : ""}">
      <h3 class="row-title">${m.letter.title.en}</h3>
      <p class="meta">From ${SENDER_NAMES[m.letter.sender]} · In Hebrew: ${he(m.letter.hebrew_title)}</p>
      ${matchInfo(m)}
      <p><button type="button" class="${m.letter.id === lead ? "primary" : ""}" data-action="letter-choose" data-id="${m.letter.id}" aria-label="This is my letter: ${m.letter.title.en}">This is my letter</button></p>
    </li>`,
  )}</ul>`;
}

/** The letter screen: the input, then (after "Explain") the types it may be, then the chosen type's explanation or an honest "no match". */
export function renderLetter(letters: readonly LetterType[], state: AppState, today: string, session: LetterSession): Html {
  const ocr = session.ocr;
  const ocrText =
    ocr.status === "loading"
      ? "Getting the text reader ready on this device…"
      : ocr.status === "reading"
        ? `Reading the letter on this device… ${Math.round(ocr.progress * 100)}%`
        : ocr.status === "done"
          ? "Done. Check the text below, fix anything that was misread, then press Explain this letter."
          : ocr.status === "error"
            ? "We couldn't read that photo. Try a sharper photo in good light, or paste the text."
            : "";
  let result: Html | null = null;
  if (session.explained && !session.text.trim()) {
    result = html`<p class="letter-result" role="status">Paste the letter's text in the box, or take a photo of it, then press Explain this letter.</p>`;
  } else if (session.explained) {
    const matches = matchLetter(session.text, letters);
    const candidates = letterCandidates(matches);
    const chosen = session.chosen && session.chosen !== "none" ? letters.find((l) => l.id === session.chosen) : undefined;
    const saved = session.added ? (state.letters ?? []).find((s) => s.key === session.added) : undefined;
    if (chosen) {
      const others = candidates.filter((m) => m.letter.id !== chosen.id);
      result = html`<section class="letter-result" aria-label="Result">
        ${letterCard(chosen, today, {
          match: matches.find((m) => m.letter.id === chosen.id),
          chosenByReader: true,
          session,
          saved,
          finished: state.finished,
        })}
        <section class="letter-others no-print" aria-labelledby="letter-others-title">
          <h2 id="letter-others-title">Not this letter?</h2>
          ${others.length ? candidateList(others, null) : null}
          ${chooser(letters, chosen.id)}
          <p><button type="button" data-action="letter-choose" data-id="none">None of these</button></p>
        </section>
      </section>`;
    } else if (session.chosen === "none" || !candidates.length) {
      result = html`<section class="letter-result" aria-label="Result">
        ${noMatch(session.text, letters, session.chosen === "none")}
        <section class="letter-others no-print" aria-labelledby="letter-others-title">
          <h2 id="letter-others-title">${candidates.length ? "Or is it one of these?" : "Know which letter it is?"}</h2>
          ${candidates.length ? candidateList(candidates, null) : null}
          ${chooser(letters, null)}
        </section>
      </section>`;
    } else {
      const lead = leadLetter(matches);
      result = html`<section class="letter-result letter-candidates" aria-labelledby="letter-candidates-title">
        <h2 id="letter-candidates-title" tabindex="-1">${lead ? html`This looks like: ${lead.letter.title.en}` : "It could be one of these"}</h2>
        <p>We compared the sender and the title at the top of your letter with the letters we know.
        Check that ${candidates.length > 1 ? "one of these is" : "this is"} your letter: the explanation and the deadline show once you choose.</p>
        ${candidateList(candidates, lead?.letter.id ?? null)}
        <p><button type="button" data-action="letter-choose" data-id="none">None of these</button></p>
        ${chooser(letters, null)}
      </section>`;
    }
  }
  return html`
    <section class="checklist letter-view">
      <p class="no-print"><a href="#" class="back-link">${state.finished ? "My next step" : "Back"}</a></p>
      <h1 tabindex="-1">Explain a letter</h1>
      <p>Got an official letter in Hebrew? Take a photo or paste its text, and we'll tell you who sent
      it, what it means, what to do and by when, if it's a letter we know.</p>
      ${LETTER_PRIVACY}
      <form id="letter-form" class="letter-form no-print">
        <label class="file-button" for="letter-photo">Take or choose a photo of the letter</label>
        <input type="file" id="letter-photo" name="photo" accept="image/*" class="visually-hidden-file">
        <p class="ocr-status meta" role="status" aria-live="polite">${ocrText}</p>
        <label for="letter-text">The letter's text</label>
        <textarea id="letter-text" name="text" rows="8" lang="he" dir="auto" spellcheck="false">${session.text}</textarea>
        <div class="buttons">
          <button type="submit" class="primary">Explain this letter</button>
          ${session.text || session.explained ? html`<button type="button" data-action="letter-reset">Start over</button>` : null}
        </div>
      </form>
      ${result}
    </section>`;
}

/** One letter type's explanation on its own (from a saved letter's "What this letter means"). */
export function renderLetterType(letters: readonly LetterType[], state: AppState, today: string, id: string, session: LetterSession): Html {
  const l = letters.find((x) => x.id === id);
  const saved = session.added ? (state.letters ?? []).find((s) => s.key === session.added) : undefined;
  return html`
    <section class="checklist letter-view">
      <p class="no-print"><a href="#" class="back-link">${state.finished ? "My next step" : "Back"}</a> · <a href="#letter" class="back-link">Explain a letter</a></p>
      ${l
        ? html`<h1 tabindex="-1" class="visually-hidden">${l.title.en}</h1>${letterCard(l, today, { session, saved, finished: state.finished })}`
        : html`<h1 tabindex="-1">We don't know this letter type</h1><p><a href="#letter">Explain a letter</a></p>`}
    </section>`;
}

/** "Letters you're dealing with", on Next up and the full list (only when some are saved). */
export function savedLettersSection(letters: readonly LetterType[], state: AppState, today: string): Html | null {
  const saved = state.letters ?? [];
  if (!saved.length) return null;
  const byId = new Map(letters.map((l) => [l.id, l]));
  const rows = saved
    .map((s) => ({ s, l: byId.get(s.letter), due: savedDue(byId.get(s.letter), s) }))
    .filter((r) => r.l)
    .sort((a, b) => Number(!!a.s.done) - Number(!!b.s.done) || (a.due ?? "9999").localeCompare(b.due ?? "9999") || a.s.key.localeCompare(b.s.key));
  // Saved letters of types not in this catalog (or with the letters flag off: no catalog) aren't shown.
  if (!rows.length) return null;
  return html`<section class="saved-letters" aria-labelledby="sec-letters">
    <h2 id="sec-letters" tabindex="-1">Letters you're dealing with</h2>
    <ul class="up-list">${rows.map(({ s, l, due }) => {
      const id = `letter-${s.key}`;
      return html`<li class="item letter-row${s.done ? " done" : ""}" id="${id}">
        <label class="check"><input type="checkbox" data-action="letter-done" data-key="${s.key}" ${s.done ? "checked" : ""} aria-label="Done: ${l!.title.en}"></label>
        <div>
          <p class="row-title">${l!.title.en}</p>
          <p class="meta">${due
            ? html`${dueLabel(l!)[0]!.toUpperCase() + dueLabel(l!).slice(1)} <strong>${formatDate(due)}</strong>${due < today && !s.done ? " (this date has passed: check with the sender)" : ""}`
            : "No date saved: follow the letter"}${s.from ? html` · counted from ${formatDate(s.from)}` : null}</p>
          <p class="row-links"><a href="#letter/${encodeURIComponent(l!.id)}">What this letter means</a>
            <button type="button" class="link" data-action="letter-remove" data-key="${s.key}">Remove</button></p>
        </div>
      </li>`;
    })}</ul>
  </section>`;
}
