// Matches a letter's text (pasted, or from OCR on the device) against the letter catalog. Pure and
// deterministic: the result only says which catalog entries fit and how well; every explanation the
// reader sees comes from the catalog entry itself, never from the text.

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
   */
  confidence: MatchConfidence;
  /** The markers found, to show the reader what was matched. */
  found: { senderNames: string[]; headings: string[]; topic: string[]; supporting: string[]; formNumbers: string[] };
}

const RANK: Record<MatchConfidence, number> = { high: 3, medium: 2, low: 1 };

/** Every catalog entry the text fits, best first. An entry with an excluded phrase never fits. */
export function matchLetter(text: string, letters: readonly LetterType[]): LetterMatch[] {
  const t = normalizeLetterText(text);
  const out: LetterMatch[] = [];
  for (const letter of letters) {
    const m = letter.markers;
    if ((m.exclude ?? []).some((p) => containsPhrase(t, p))) continue;
    const found = {
      senderNames: m.sender_names.filter((p) => containsPhrase(t, p)),
      headings: m.headings.filter((p) => containsPhrase(t, p)),
      topic: (m.topic ?? []).filter((p) => containsPhrase(t, p)),
      supporting: (m.supporting ?? []).filter((p) => containsPhrase(t, p)),
      formNumbers: (m.form_numbers ?? []).filter((f) => containsPhrase(t, f)),
    };
    if (!found.headings.length) continue;
    if (m.topic?.length && !found.topic.length) continue; // about something else
    const extra = found.supporting.length + found.formNumbers.length;
    const confidence: MatchConfidence = !found.senderNames.length ? "low" : extra ? "high" : "medium";
    const score = RANK[confidence] * 100 + found.headings.length * 10 + found.supporting.length * 3 + found.formNumbers.length * 5;
    out.push({ letter, score, confidence, found });
  }
  // Confidence first, so a low match never ranks above a medium one; ids break ties the same way everywhere.
  return out.sort((a, b) => RANK[b.confidence] - RANK[a.confidence] || b.score - a.score || (a.letter.id < b.letter.id ? -1 : a.letter.id > b.letter.id ? 1 : 0));
}

/**
 * The single entry the text is, or null: the best match must be medium or high, and no other
 * match may have the same confidence. Otherwise the app shows the candidates (or none) and lets the reader choose.
 */
export function bestLetter(matches: readonly LetterMatch[]): LetterMatch | null {
  const [first, second] = matches;
  if (!first || RANK[first.confidence] < RANK.medium) return null;
  // Two entries that fit equally well (same confidence) get no single answer, whatever their scores:
  // the reader sees both and picks. Scores only order the list.
  return second && second.confidence === first.confidence ? null : first;
}
