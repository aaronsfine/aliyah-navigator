// Types mirroring schema/*.schema.json. The JSON Schemas are the source of truth;
// keep these in sync when the schemas change.

export type Localized = { en: string } & Record<string, string>;
export type Todo = `TODO${string}`;
export type JsonLogicRule = boolean | Record<string, unknown>;

export interface Source {
  url: string;
  title: string;
  accessed?: string;
}

export interface Verification {
  verified: boolean;
  verified_by: string | null;
  last_verified: string | null;
  sources: Source[];
}

export interface QuestionOption {
  value: string;
  label: Localized;
  exclusive?: boolean;
}

export interface Question {
  id: string;
  order: number;
  text: Localized;
  help?: Localized;
  type: "single" | "multi" | "boolean" | "date";
  required: boolean;
  sensitive: boolean;
  allow_unknown?: boolean;
  unknown_label?: Localized;
  options?: QuestionOption[];
  show_if?: JsonLogicRule;
}

export interface Timing {
  /** "arrival" | "fixed_date" | `task:${id}` */
  anchor: string;
  fixed_date?: string | Todo;
  /** Signed day offsets from the anchor; negative = before it. */
  offset_days: { from: number | Todo; to: number | Todo };
  hard_deadline: boolean | Todo;
}

export interface Task extends Verification {
  id: string;
  title: Localized;
  category: string;
  summary: Localized;
  steps: Localized[];
  applies_if: JsonLogicRule;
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
  notes_if?: { when: JsonLogicRule; text: Localized }[];
}

export interface ContentDocument extends Verification {
  id: string;
  title: Localized;
  how_to_obtain: Localized;
  apostille_needed: boolean | Todo;
  translation_needed: boolean | Todo;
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
