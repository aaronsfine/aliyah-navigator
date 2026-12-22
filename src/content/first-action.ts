// A step's first action ("Do this: ..." on the home card, and the first line of a step's page), and which
// of its lines go under "More details". Pure; used by the app and by npm run validate, so a step can't
// ship without a first line that says what to do.

import { numbersIn } from "./brief";
import type { ContentDocument, Task } from "./types";

/** The longest first action, in words (owner: "under ~12 words"). */
export const FIRST_ACTION_WORDS = 12;
/** The most lines Do this shows; the rest go under "More details" (owner). */
export const DO_THIS_MAX = 6;

/**
 * Verbs a first action may start with. "Know", "Understand" and "Remember" are left out on purpose: they
 * are not something to do. Add a verb here when a new step needs it.
 */
const ACTION_VERBS = new Set(
  ("Add Answer Apply Ask Book Bring Buy Call Check Choose Claim Collect Compare Contact Create Decide Declare Fill File Find Gather Get Give Go " +
    "Install Keep Make Meet Notify Open Order Pack Pay Pick Prepare Read Register Report Save Send Show Sign Submit Take Tell Work Write").split(" "),
);

/** The step's own first action, or the first sentence of its first line (what comes before a colon, for "Check that you qualify: ..."). */
export function firstAction(t: Task): string {
  if (t.first_action) return t.first_action.en;
  const s = (t.brief ?? t).steps[0]?.en ?? "";
  const lead = /^Check\b[^:.]*(?=:)/.exec(s)?.[0];
  return lead ? `${lead}.` : (/^.*?[.!?](?=\s+["“]?[A-Z])/.exec(s)?.[0] ?? s);
}

/** Do this and More details, for the reader-specific lines (notes_if[].step) that apply to them. */
export function doThis(t: Task, noteSteps: readonly string[] = []): { main: string[]; more: string[] } {
  const steps = (t.brief ?? t).steps.map((s, i) => ({ text: s.en, more: t.more_details?.includes(i + 1) ?? false }));
  // Lines about the reader's own case come before general ones: when they don't fit, these give way in order.
  const over = () => steps.filter((s) => !s.more).length + noteSteps.length - DO_THIS_MAX;
  for (const n of t.more_if_full ?? []) if (over() > 0) steps[n - 1]!.more = true;
  const all = [...steps.filter((s) => !s.more).map((s) => s.text), ...noteSteps];
  return { main: all.slice(0, DO_THIS_MAX), more: [...steps.filter((s) => s.more).map((s) => s.text), ...all.slice(DO_THIS_MAX)] };
}

export function firstActionProblems(t: Task, documents: ContentDocument[]): string[] {
  const out: string[] = [];
  const line = firstAction(t);
  const where = t.first_action ? "first_action" : "the first step's first sentence";
  const words = line.split(/\s+/).filter(Boolean);
  const fix = t.first_action ? "" : ": write a first_action";
  if (!ACTION_VERBS.has(words[0] ?? "")) out.push(`${where} must start with a verb that says what to do, not "${words[0] ?? ""}"${fix} (verbs: src/content/first-action.ts)`);
  if (words.length < 3) out.push(`${where} is too short to say what to do ("${line}")${fix}`);
  if (words.length > FIRST_ACTION_WORDS) out.push(`${where} has ${words.length} words, more than ${FIRST_ACTION_WORDS}${fix}`);
  if (t.first_action) {
    const full = [t.title.en, t.summary.en, ...t.steps.map((s) => s.en), t.where?.office?.en, t.cost?.en, ...(t.notes_if ?? []).map((n) => n.text.en), ...documents.map((d) => d.how_to_obtain.en)];
    const known = new Set(full.flatMap((s) => numbersIn(s ?? "")));
    for (const n of numbersIn(line)) if (!known.has(n)) out.push(`first_action says "${n}", which is not in the full text: ${line}`);
  }
  const steps = (t.brief ?? t).steps.length;
  const more = t.more_details ?? [];
  const numbers = [...more, ...(t.more_if_full ?? [])];
  for (const n of numbers) if (n > steps) out.push(`more_details / more_if_full name line ${n}, but Do this has ${steps}`);
  if (!t.first_action && numbers.includes(1)) out.push("more_details / more_if_full would move the step's own first action (line 1) out of Do this");
  if (new Set(numbers).size !== numbers.length) out.push("more_details and more_if_full name the same line twice");
  if (steps - more.length > DO_THIS_MAX) {
    out.push(`Do this would show ${steps - more.length} lines, more than ${DO_THIS_MAX}: list the ones that change what to do, bring or when least in more_details`);
  }
  return out;
}
