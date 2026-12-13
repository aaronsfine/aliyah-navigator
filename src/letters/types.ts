import type { HistoricalDate } from "../content/types";
// Types for the letter catalog ("Explain this letter"): content/letters/*.yaml, schema/letter.schema.json.

import type { Localized, NoteForReview, Source, VerificationLevel } from "../content/types";

export type LetterSender =
  | "btl"
  | "tax_authority"
  | "municipality"
  | "water_corporation"
  | "health_fund"
  | "population_authority"
  | "moia"
  | "transport_ministry"
  | "traffic_fines"
  | "enforcement_authority"
  | "courts"
  | "bank"
  | "idf"
  | "israel_post"
  | "employer";

export interface LetterMarkers {
  /** At least one must appear. */
  sender_names: string[];
  /** At least one must appear. */
  headings: string[];
  /** If given, at least one must also appear (the letter's subject). */
  topic?: string[];
  supporting?: string[];
  form_numbers?: string[];
  /** Any one found in the header rules the letter out; found only in the body, the match is weak. */
  exclude?: string[];
}

export interface LetterDeadline {
  /** on_letter: the letter gives its own date or time (e.g. a call-up order). */
  kind: "none" | "days" | "on_letter" | "unknown";
  days?: number;
  counts_from?: "letter_date" | "delivery" | "decision";
  hard?: boolean;
  text?: Localized;
}

export interface LetterType {
  id: string;
  sender: LetterSender;
  title: Localized;
  hebrew_title: string;
  priority_score: number;
  markers: LetterMarkers;
  meaning: Localized;
  action: Localized;
  deadline: LetterDeadline;
  consequences: Localized;
  respond: Localized;
  contacts: { name: Localized; phone?: string; url?: string }[];
  verification: VerificationLevel;
  verified_by: string | null;
  last_verified: string | null;
  sources: Source[];
  fact_sources?: Record<string, string[]>;
  notes_for_review?: NoteForReview[];
  historical_dates?: HistoricalDate[];
}
