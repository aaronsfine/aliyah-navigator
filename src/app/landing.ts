// N1: the "Take a number" start screen (docs/specs/n1-take-a-number.html). Pure: its numbers are
// counted from the content bundled at build time, and the example checklist is the family persona
// (personas/family.json) moved to today. Nothing here reads the clock or storage.

import type { Answers } from "../content/types";
import { addDays, daysBetween } from "../engine/dates";
import { emptyState, parseState, serializeState, type AppState } from "./state";
import type { AppContent } from "./render";

export interface LandingStats {
  /** Every step in the guide (content tasks). */
  steps: number;
  /** Distinct source pages cited by the steps and documents. */
  sources: number;
  /** Life areas the steps cover (task categories). */
  areas: number;
  /** Questions in the questionnaire (the most anyone is asked; most skip some). */
  questions: number;
}

export function landingStats(content: AppContent): LandingStats {
  const items = [...content.tasks, ...content.documents];
  return {
    steps: content.tasks.length,
    sources: new Set(items.flatMap((i) => i.sources.map((s) => s.url))).size,
    areas: new Set(content.tasks.map((t) => t.category)).size,
    questions: content.questions.length,
  };
}

/** A persona file (personas/*.json): its own "today" and answers. */
export interface PersonaFile {
  today?: string;
  answers: Answers;
}

/**
 * The example checklist's state: the persona's answers with every date answer moved by the same
 * number of days as today is from the persona's own "today", so the example family is always as far
 * from arrival as it was written (arriving in a few months), never already past every step. Read
 * back through parseState like stored data, so an answer that no longer fits the content is dropped.
 * Never saved.
 */
export function exampleState(persona: PersonaFile, content: AppContent, today: string): AppState {
  const shift = persona.today ? daysBetween(persona.today, today) : 0;
  const answers: Answers = {};
  for (const [id, v] of Object.entries(persona.answers)) {
    answers[id] = typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? addDays(v, shift) : v;
  }
  const raw = serializeState({ ...emptyState(), answers, finished: true });
  return parseState(raw, content, today);
}
