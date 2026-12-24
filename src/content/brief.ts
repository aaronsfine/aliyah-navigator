// Checks a step's short version (task.brief, notes_if[].warning) against its full text: every number
// in it (an amount, a day count, a phone or form number) must be in the full text too, so shortening
// can't add or change one. Wording still needs a person's eye.

import type { ContentDocument, Task } from "./types";

/** "NIS 50,000", "2-3 months", "052-7000-101" -> 50000, 2, 3, 052, 7000, 101. */
export const numbersIn = (s: string): string[] => [...s.matchAll(/\d+(?:,\d{3})*(?:\.\d+)?/g)].map((m) => m[0].replace(/,/g, ""));

export function briefProblems(t: Task, documents: ContentDocument[]): string[] {
  const out: string[] = [];
  const notes = t.notes_if ?? [];
  if (!t.brief) return notes.some((n) => n.warning || n.step) ? ["notes_if.warning and notes_if.step are only shown with a brief: add one, or remove them"] : out;
  // A yearly step's short title gets the year too (src/engine/checklist.ts, 1b2).
  if (t.timing.anchor === "birthday") out.push("brief is not supported on a birthday step (the year in its title would be lost)");
  const full = [t.title.en, t.summary.en, ...t.steps.map((s) => s.en), t.where?.office?.en, t.cost?.en, ...notes.map((n) => n.text.en), ...documents.map((d) => d.how_to_obtain.en)];
  const known = new Set(full.flatMap((s) => numbersIn(s ?? "")));
  const b = t.brief;
  const short = [b.title, b.warning, ...b.steps, b.where, ...b.bring].flatMap((x) => (x ? [x.en] : []));
  for (const s of short) for (const n of numbersIn(s)) if (!known.has(n)) out.push(`brief says "${n}", which is not in the full text: ${s}`);
  for (const n of notes) {
    const own = new Set(numbersIn(n.text.en));
    for (const field of ["warning", "step"] as const) {
      const short = n[field];
      if (!short) continue;
      if (n.source_note) out.push(`notes_if.${field} on a source_note: write the disagreement in brief.warning`);
      for (const x of numbersIn(short.en)) if (!own.has(x)) out.push(`notes_if.${field} says "${x}", which is not in its note: ${short.en}`);
    }
  }
  return out;
}
