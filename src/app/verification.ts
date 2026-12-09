// The neutral verification label: "Based on N sources · last checked DATE", plus what the
// details view lists. N counts publishers, not pages: two pages from one organization are one
// source (CLAUDE.md, verification rules).

import type { NoteForReview, Source, Verification } from "../content/types";
import { formatDate } from "./format";

export interface VerificationView {
  /** Distinct publishers. */
  sourceCount: number;
  pageCount: number;
  /** last_verified if a person checked it, otherwise the latest date a source was fetched. */
  lastChecked: string | null;
  label: string;
  /** One calm sentence on what the level means. */
  levelText: string;
  sources: Source[];
  notes: NoteForReview[];
  /** Some review note records sources that disagree. */
  hasConflict: boolean;
  /** Sources disagree on the timing (the date shown is the earliest unless a rule settled it). */
  timingDiffers: boolean;
}

const LEVEL_TEXT: Record<Verification["verification"], string> = {
  unverified: "Not every fact here is confirmed by two independent sources yet. The review notes say what is still open.",
  source_checked: "Each fact here was checked against at least two independent sources, including an official Hebrew page or the law.",
  human_verified: "Each fact here was checked by a person.",
};

/**
 * Review notes that record sources disagreeing (the content's wording: "sources disagree",
 * "conflict", "differs"). Notes with several values are not always conflicts: many list
 * single-source facts.
 */
const CONFLICT_RE = /\b(disagree|conflicts?|differs?|law vs)\b/i;

export function verificationView(v: Verification): VerificationView {
  const publishers = new Set(v.sources.map((s) => s.publisher));
  const fetched = v.sources.map((s) => s.fetched).sort();
  const lastChecked = v.last_verified ?? fetched[fetched.length - 1] ?? null;
  const n = publishers.size;
  const label =
    n === 0
      ? "No sources yet"
      : `Based on ${n} source${n === 1 ? "" : "s"}${lastChecked ? ` · last checked ${formatDate(lastChecked)}` : ""}`;
  const notes = v.notes_for_review ?? [];
  return {
    sourceCount: n,
    pageCount: v.sources.length,
    lastChecked,
    label,
    levelText: LEVEL_TEXT[v.verification],
    sources: [...v.sources].sort((a, b) => a.publisher.localeCompare(b.publisher) || a.title.localeCompare(b.title)),
    notes,
    hasConflict: notes.some((n) => CONFLICT_RE.test(n.issue)),
    timingDiffers: notes.some((n) => n.fact === "timing" && CONFLICT_RE.test(n.issue)),
  };
}

const FACT_NAMES: Record<string, string> = {
  applies_if: "Who this applies to",
  timing: "Timing",
  cost: "Cost",
  where: "Where",
  documents: "Documents",
  steps: "Steps",
  notes_if: "Notes",
  how_to_obtain: "How to get it",
  apostille_needed: "Apostille",
  translation_needed: "Translation",
};

export const factName = (fact: string): string => FACT_NAMES[fact] ?? fact;

const LANGUAGES: Record<string, string> = { he: "Hebrew", en: "English", ru: "Russian", fr: "French", es: "Spanish" };
export const languageName = (code: string): string => LANGUAGES[code] ?? code;

/** The site a source is on, e.g. "gov.il" or "kolzchut.org.il". */
export function siteOf(s: Source): string {
  try {
    return new URL(s.archived_from ?? s.url).hostname.replace(/^www\./, "");
  } catch {
    return s.publisher;
  }
}
