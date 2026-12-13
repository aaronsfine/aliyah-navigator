// Matches a letter's text (pasted, or from OCR on the device) against the letter catalog. Pure and
// deterministic: the result only says which catalog entries fit and how well; every explanation the
// reader sees comes from the catalog entry itself, never from the text.
//
// Owner decision 2026-12-13: a sender's name and a title count only in the letter's header (its top
// lines and subject line, src/letters/header.ts). A title found only in the body makes no match, and
// another entry's title in the body (the letter cites another letter) lowers a high match to medium;
// an excluded phrase rules an entry out in the header and makes it a weak (never leading) match in the body.
// The app never shows one answer as settled: the reader picks the type before the explanation shows.

import { splitLetter } from "./header";
import { containsPhrase, normalizeLetterText } from "./normalize";
import type { LetterType } from "./types";

export type MatchConfidence = "high" | "medium" | "low";

export interface LetterMatch {
  letter: LetterType;
  /** Higher is better; only for ordering. */
  score: number;
  /**
   * high: sender, heading and a supporting phrase or form number found;
   * medium: sender and heading found;
   * low: the heading found without the sender's name (e.g. the letterhead did not scan well).
   * A high match is medium when the body cites another letter type's title; any match is low when
   * the body has one of the entry's excluded phrases.
   */
  confidence: MatchConfidence;
  /** The markers found, to show the reader what was matched. */
  found: { senderNames: string[]; headings: string[]; topic: string[]; supporting: string[]; formNumbers: string[]; citesOther: string[]; excludedInBody: string[] };
}

const RANK: Record<MatchConfidence, number> = { high: 3, medium: 2, low: 1 };

/** Openers that may start a title line. */
const FIRST_OPENERS = new Set(["הודעה", "הודעת", "זימון", "הזמנה", "הנך", "הנכם"].map(normalizeLetterText));
/** Words a title line may open with before the title itself. */
const TITLE_OPENERS = new Set(["הודעה", "הודעת", "על", "בדבר", "בעניין", "זימון", "הזמנה", "הנך", "הנכם", "מוזמן", "מוזמנת", "מוזמנים"].map(normalizeLetterText));

// A citation never takes a match below medium: the reader sees what else the letter names and picks.
const LOWER: Record<MatchConfidence, MatchConfidence> = { high: "medium", medium: "medium", low: "low" };

/**
 * Every catalog entry the text fits, best first. An entry with an excluded phrase in the header never
 * fits; one in the body makes the match low. Sender names count only in the header (not on recipient
 * or party lines), and headings only at the start of a header line or part of one; topic, supporting
 * phrases and form numbers count anywhere.
 */
export function matchLetter(text: string, letters: readonly LetterType[]): LetterMatch[] {
  const titles = [...new Set(letters.flatMap((l) => l.markers.headings))];
  const { header, senderArea, body, all, titleStarts, flat } = splitLetter(text, titles);
  const atStart = (p: string): boolean => {
    const q = normalizeLetterText(p);
    if (!q) return false;
    if (flat) return containsPhrase(header, p);
    return titleStarts.some((t) => {
      const w = t.split(" ");
      // The title, after at most 3 title openers ("הודעה על ...", "זימון ...", "הנך מוזמן ...").
      // Skip a date or number before the title ("1.12.2026 אזהרה").
      let k0 = 0;
      while (k0 < w.length && /^\d+$/.test(w[k0]!)) k0++;
      for (let k = k0; k <= k0 + 3 && k <= w.length; k++) {
        const rest = w.slice(k).join(" ");
        if (rest === q || rest.startsWith(`${q} `)) return true;
        // "על", "בדבר", "בעניין" only after "הודעה"/"הודעת" ("הודעה על ..."), never first.
        if (!TITLE_OPENERS.has(w[k] ?? "") || (k === k0 && !FIRST_OPENERS.has(w[k]!))) return false;
      }
      return false;
    });
  };
  // Titles of two or more words: a one-word title ("אזהרה", "תזכורת") in running text is not a citation.
  const allHeadings = titles.filter((p) => p.trim().includes(" "));
  const inBody = allHeadings.filter((p) => containsPhrase(body, p));
  const out: LetterMatch[] = [];
  for (const letter of letters) {
    const m = letter.markers;
    // An excluded phrase in the header rules the entry out; in the body it only makes the match
    // weak (a candidate, never the lead), so a body mention never hides the reader's letter.
    if ((m.exclude ?? []).some((p) => containsPhrase(header, p))) continue;
    const excludedInBody = (m.exclude ?? []).filter((p) => containsPhrase(body, p));
    const found = {
      // Court papers are addressed to the court ("לכבוד בית המשפט ..."), so a court's name counts anywhere in the header.
      senderNames: m.sender_names.filter((p) => containsPhrase(letter.sender === "courts" ? header : senderArea, p)),
      headings: m.headings.filter(atStart),
      topic: (m.topic ?? []).filter((p) => containsPhrase(all, p)),
      supporting: (m.supporting ?? []).filter((p) => containsPhrase(all, p)),
      formNumbers: (m.form_numbers ?? []).filter((f) => containsPhrase(all, f)),
      citesOther: inBody.filter((p) => !m.headings.includes(p)),
      excludedInBody,
    };
    if (!found.headings.length) continue;
    if (m.topic?.length && !found.topic.length) continue; // about something else
    const extra = found.supporting.length + found.formNumbers.length;
    const base: MatchConfidence = !found.senderNames.length ? "low" : extra ? "high" : "medium";
    const confidence: MatchConfidence = excludedInBody.length ? "low" : found.citesOther.length ? LOWER[base] : base;
    const score = RANK[confidence] * 100 + found.headings.length * 10 + found.supporting.length * 3 + found.formNumbers.length * 5 - found.citesOther.length;
    out.push({ letter, score, confidence, found });
  }
  // Confidence first, so a low match never ranks above a medium one; ids break ties the same way everywhere.
  return out.sort((a, b) => RANK[b.confidence] - RANK[a.confidence] || b.score - a.score || (a.letter.id < b.letter.id ? -1 : a.letter.id > b.letter.id ? 1 : 0));
}

/** The candidates the app offers the reader (owner decision 2026-12-13: at most 3). */
export const MAX_CANDIDATES = 3;
export function letterCandidates(matches: readonly LetterMatch[]): LetterMatch[] {
  return matches.slice(0, MAX_CANDIDATES);
}

/**
 * The entry the screen leads with ("This looks like: X"): the best match, only when it is high
 * (sender, title and more details) and nothing else is as high. A medium best match is listed
 * among the candidates without a lead ("It could be one of these").
 */
export function leadLetter(matches: readonly LetterMatch[]): LetterMatch | null {
  const best = bestLetter(matches);
  return best && best.confidence === "high" ? best : null;
}

/**
 * The best match, or null: it must be medium or
 * high, and no other match may have the same confidence. It is never shown as settled: the reader
 * confirms it or picks another before the explanation shows. With null the app lists the candidates
 * (or says it couldn't tell).
 */
export function bestLetter(matches: readonly LetterMatch[]): LetterMatch | null {
  const [first, second] = matches;
  if (!first || RANK[first.confidence] < RANK.medium) return null;
  // Two entries that fit equally well (same confidence) get no single answer, whatever their scores:
  // the reader sees both and picks. Scores only order the list.
  return second && second.confidence === first.confidence ? null : first;
}
