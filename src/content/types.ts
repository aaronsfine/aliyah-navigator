// Types mirroring schema/*.schema.json. The JSON Schemas are the source of truth;
// keep these in sync when the schemas change.

export type Localized = { en: string } & Record<string, string>;
export type Todo = `TODO${string}`;
export type JsonLogicRule = boolean | Record<string, unknown>;

export type SourceKind = "official" | "law" | "kol_zchut" | "organization";

export interface Source {
  id: string;
  url: string;
  title: string;
  /** Organization that published the page. Pages from one publisher count as one source. */
  publisher: string;
  kind: SourceKind;
  language: string;
  /** Last-updated date shown on the page; for an archive copy, the snapshot date. */
  last_updated: string | null;
  fetched: string;
  /** The same page in the other language (Hebrew/English). */
  translation_url?: string;
  /** Original URL when `url` is a web.archive.org snapshot. */
  archived_from?: string;
}

export type VerificationLevel = "unverified" | "source_checked" | "human_verified";

export interface NoteForReview {
  fact: string;
  issue: string;
  /** For a resolved note, the first value is the one shown. */
  values?: { value: string; source: string }[];
  /** A conflict settled by `rule` and disclosed in `shown_in`: listed, but no longer blocking. */
  resolved?: boolean;
  rule?: ResolutionRule;
  shown_in?: "summary" | "steps" | "cost" | "where" | "notes_if" | "how_to_obtain";
  /** law_wins between two law texts: the first value's statute overrides the other's regulation. */
  law_order?: "statute_over_regulation";
  /** owner_decision: the reader's name for what we follow ("the regulations"), as the visible note names it. */
  follow?: string;
  /** owner_decision: the one-line reason from the decision ("which are the binding text"). */
  reason?: string;
}

/**
 * law_wins: law text beats every other source. newer_wins: the most recently updated source.
 * owner_decision: the content owner chose the shown value.
 */
export type ResolutionRule = "law_wins" | "newer_wins" | "owner_decision";

export interface Verification {
  /** human_verified is set only by the content owner. */
  verification: VerificationLevel;
  verified_by: string | null;
  last_verified: string | null;
  sources: Source[];
  /** Fact name -> ids of sources confirming it. */
  fact_sources?: Record<string, string[]>;
  notes_for_review?: NoteForReview[];
}

export interface QuestionOption {
  value: string;
  label: Localized;
  /** Multi only: the heading the option is listed under; grouped questions get a search box. */
  group?: Localized;
  exclusive?: boolean;
  /** Single only: choosing this means "I don't know" (e.g. "Not sure"). Rules cannot test for it. */
  unknown?: boolean;
}

export type QuestionType = "single" | "multi" | "boolean" | "date" | "year" | "year_list";

export interface Question {
  id: string;
  order: number;
  text: Localized;
  help?: Localized;
  type: QuestionType;
  required: boolean;
  sensitive: boolean;
  allow_unknown?: boolean;
  unknown_label?: Localized;
  options?: QuestionOption[];
  /** year / year_list only: name of the derived variable holding the computed age(s). */
  age_var?: string;
  /** year_list only: label for one entry, e.g. "Child". */
  item_label?: Localized;
  show_if?: JsonLogicRule;
}

/**
 * One answer, by question type:
 * single: option value; multi: non-empty array of option values; boolean; date: "YYYY-MM-DD";
 * year: birth year; year_list: one entry per person, birth year or null if not given ([] = none).
 * null = skipped / not decided. A missing key is treated as null.
 */
export type AnswerValue = string | string[] | boolean | number | (number | null)[] | null;
export type Answers = Record<string, AnswerValue | undefined>;

export interface Timing {
  /**
   * "arrival" | "fixed_date" | "birthday" | "whenever" | `task:${id}`. "whenever": no date; the
   * step applies each time `trigger` comes up (before any lease, before a stay abroad). It has no
   * offset_days or hard_deadline, goes in the "whenever" phase, and is never passed or overdue.
   */
  anchor: string;
  /** anchor "whenever" only: when the step applies, shown instead of dates. */
  trigger?: Localized;
  /**
   * anchor "birthday": one item per birth year in a year_list answer (e.g. children), timed
   * from 1 January of the year that person reaches `age` (only birth years are asked). People
   * who reach the age before the age-reference year are left out; tasks for them use the
   * arrival anchor.
   */
  birthday?: { question: string; age: number };
  /**
   * A date, or a calendar date relative to the arrival date: the first `month_day` on or after
   * the start of the yearly period (from `year_starts`) containing arrival, plus `years_ahead`
   * years. E.g. { month_day: "04-30", years_ahead: 1 } = 30 April of the year after arrival.
   */
  fixed_date?: string | ArrivalRelativeDate | Todo;
  /**
   * "yearly" (owner decision 2026-12-13): the step comes back every year by the same date, e.g. a
   * yearly tax return due every April 15. Only with anchor "fixed_date" and a `month_day` date. The
   * checklist has one item per year (`<task>@<year of the due date>`) from the first one after
   * arrival up to the next one still to come (at most YEARLY_ITEMS, the latest ones).
   */
  repeat?: "yearly";
  /**
   * repeat "yearly" only: the first year counted is one in which `task` was done by `by` ("MM-DD").
   * Until it is marked done, the arrival date stands in for the day it was done.
   */
  first_due?: { task: string; by: string };
  /** Signed day offsets from the anchor; negative = before it. Absent only for "whenever". */
  offset_days?: { from: number | Todo; to: number | Todo };
  /** Absent only for "whenever". */
  hard_deadline?: boolean | Todo;
  /**
   * Set when the dates are an estimate, not this year's real dates (e.g. last year's season
   * repeated): says what they are based on. The window is then shown as estimated.
   */
  estimate?: Localized;
}

export type AgeBase = "arrival" | "today" | "window_start";

/**
 * A fixed calendar date relative to a base date: the first `month_day` on or after the start
 * of the yearly period (starting `year_starts`, default "01-01") that contains the base date,
 * plus `years_ahead` years. E.g. { month_day: "12-31", year_starts: "09-01" } = 31 December of
 * the September-to-August year containing the base date. The values come from the task's sources.
 */
export interface AgeOnDate {
  base?: AgeBase;
  month_day: string;
  year_starts?: string;
  years_ahead?: number;
}

export type AgeOn = AgeBase | AgeOnDate;

export interface ArrivalRelativeDate {
  month_day: string;
  year_starts?: string;
  years_ahead?: number;
}

/** The short version of a step (simple view): nothing the full text doesn't say. */
export interface Brief {
  title: Localized;
  /** What could cost a deadline, money or a right; shown near the top. */
  warning?: Localized;
  steps: Localized[];
  where: Localized;
  /** What to bring, in plain words. Empty: the step lists nothing to bring. */
  bring: Localized[];
}

export interface Task extends Verification {
  id: string;
  title: Localized;
  category: string;
  summary: Localized;
  steps: Localized[];
  /** Shown first when present; the full text then moves into the closed Why? section. */
  /** "Do this: ..." when the first step's first sentence isn't a short action (src/content/first-action.ts). */
  first_action?: Localized;
  /** Lines of Do this (1 = the first; the brief's when there is one) shown under "More details". */
  more_details?: number[];
  /** Lines that move there, in this order, only when reader-specific lines don't fit in Do this. */
  more_if_full?: number[];
  brief?: Brief;
  applies_if: JsonLogicRule;
  /** Date that ages in applies_if / notes_if are computed on. Default "arrival". */
  age_on?: AgeOn;
  /**
   * Only for people who arrive in this part of any year ("MM-DD", both days included). The step leaves
   * the list after `to` of the arrival year unless it was done. Picks readers; never shown as a date.
   */
  arrives_between?: { from: string; to: string };
  priority: "critical" | "important" | "optional" | Todo;
  timing: Timing;
  /** Ordering-only prerequisites; no timing implied. */
  requires: string[];
  documents: string[];
  where?: {
    office?: Localized;
    online_url?: string;
    appointment_required?: boolean | Todo;
  };
  cost?: Localized;
  /** source_note: about the sources (a disagreement, a gap); shown under "Source notes". */
  notes_if?: { when: JsonLogicRule; text: Localized; source_note?: boolean; warning?: Localized; step?: Localized }[];
  /** The first rule that certainly holds sets the priority (e.g. optional when not drafted). */
  priority_if?: { when: JsonLogicRule; priority: "critical" | "important" | "optional" }[];
  /** Dates in the text that are meant to be in the past (see common.schema.json). */
  historical_dates?: HistoricalDate[];
  /**
   * Amounts in the text change every year (owner decision 2026-12-13): the official page with the
   * current ones, as one of this task's sources (its id). Shown as "Current amounts: <link>".
   */
  current_amounts?: { source: string; what?: Localized };
  /** The step only informs (nothing has to be done); a passed one asks "Handled, or didn't need it?". */
  information_only?: boolean;
}

export interface ContentDocument extends Verification {
  id: string;
  /** Dates in the text that are meant to be in the past (see common.schema.json). */
  historical_dates?: HistoricalDate[];
  title: Localized;
  how_to_obtain: Localized;
  /** not_applicable: e.g. an Israeli-issued document; the fact then needs no source. */
  apostille_needed: boolean | "not_applicable" | Todo;
  /** depends: translation_condition says when a translation is needed. */
  translation_needed: "yes" | "no" | "depends" | "not_applicable" | Todo;
  translation_condition?: Localized;
}

/** A content item as loaded from disk, before validation. */
export interface ContentFile {
  file: string;
  data: unknown;
}

export interface ContentBundle {
  questions: ContentFile[];
  tasks: ContentFile[];
  documents: ContentFile[];
}

/** A date in historical_dates: a past date as written, or an end date that validate warns about once passed. */
export type HistoricalDate = string | { date: string; expires: true };
