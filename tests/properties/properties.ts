// T1: property tests over random answer sets (fast-check) against the real content/.
// The runs are split over several test files (shard-*.test.ts, each with its own seed) so that
// vitest runs them in parallel; together they check at least 5,000 random answer sets.
// Random answers are synthetic. Thresholds and windows are read from the content's own rules,
// never written here as real-world facts.

import { expect, it } from "vitest";
import fc from "fast-check";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import { findInternalText, internalNames, schemaFieldNames } from "../../scripts/lib/page-text";
import type { AnswerValue, Answers, ContentDocument, Question, Task } from "../../src/content/types";
import { addDays, buildChecklist, type Checklist } from "../../src/engine";
import { planChecklist, type Plan } from "../../src/app/plan";
import { renderBuiltChecklist, renderStep } from "../../src/app/render";
import { emptyState } from "../../src/app/state";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
export const content = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const fields = new Set<string>();
for (const f of readdirSync(join(root, "schema"))) schemaFieldNames(JSON.parse(readFileSync(join(root, "schema", f), "utf8")), fields);
const NAMES = internalNames([...content.questions, ...content.tasks, ...content.documents].map((x) => x.id), fields);

/** Reviewers' note texts (notes_for_review[].issue) of every task and document: one pattern, checked once per page. */
const ISSUES = new RegExp(
  [...new Set([...content.tasks, ...content.documents].flatMap((t) => (t.notes_for_review ?? []).flatMap((n) => (n.issue ? [n.issue] : []))))]
    .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|") || "(?!)",
);

type Rule = unknown;
const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const isVar = (x: unknown, name: string) => isObj(x) && x.var === name;
/** The conditions that must all hold: a top-level `and` list, or the rule itself. */
const conjuncts = (r: Rule): Rule[] => (isObj(r) && Array.isArray(r.and) ? r.and : [r]);

// ---------------------------------------------------------------- what the content itself says

/**
 * Draft obligations: the army tasks that apply only to people who are drafted. Volunteering
 * (army_volunteer_22_27), the first call-up (army_tzav_rishon_after_aliyah, which volunteers get
 * too) and lone-soldier help are not obligations and are left out. The ages come from the
 * tasks' own rules (a top-level "age <= N"); the content stops them at the largest N + 1.
 */
export const DRAFT_TASK_IDS = ["army_check_service_obligation", "army_notify_marriage_or_parenthood", "army_religious_exemption_women"];
export const DRAFT_TASK_IDS_FOUND = DRAFT_TASK_IDS.filter((id) => content.tasks.some((t) => t.id === id));
export const DRAFT_TASKS = DRAFT_TASK_IDS_FOUND.map((id) => content.tasks.find((t) => t.id === id)!)
  .map((t) => ({
    task: t,
    max: conjuncts(t.applies_if).flatMap((c) =>
      isObj(c) && Array.isArray(c["<="]) && isVar(c["<="][0], "age") && typeof c["<="][1] === "number" ? [c["<="][1] as number] : [],
    ),
  }));
export const DRAFT_STOP_AGE = Math.max(...DRAFT_TASKS.flatMap((d) => d.max)) + 1;

/** Arrival-date windows from top-level conditions: { task, from?, to? } (inclusive bounds). */
export const ARRIVAL_WINDOWS = content.tasks.flatMap((t) => {
  let from: string | undefined;
  let to: string | undefined;
  for (const c of conjuncts(t.applies_if)) {
    if (!isObj(c)) continue;
    for (const [op, args] of Object.entries(c)) {
      if (!Array.isArray(args) || args.length !== 2) continue;
      const [a, b] = args;
      const lit = isVar(a, "arrival_date") && typeof b === "string" ? b : isVar(b, "arrival_date") && typeof a === "string" ? a : null;
      if (!lit) continue;
      const arrivalFirst = isVar(a, "arrival_date");
      // Normalize to "arrival >= x" (from) or "arrival <= x" (to).
      const lower = arrivalFirst ? op === ">=" || op === ">" : op === "<=" || op === "<";
      const strict = op === ">" || op === "<";
      if (op !== ">=" && op !== ">" && op !== "<=" && op !== "<") continue;
      if (lower) from = strict ? addDays(lit, 1) : lit;
      else to = strict ? addDays(lit, -1) : lit;
    }
  }
  return from || to ? [{ task: t, from, to }] : [];
});

// ---------------------------------------------------------------- random answers

const iso = (d: Date) => d.toISOString().slice(0, 10);

function answerArb(q: Question, todayYear: number): fc.Arbitrary<AnswerValue> {
  const opts = q.options ?? [];
  const values = opts.map((o) => o.value);
  // Skipped answers are drawn about 1 time in 10, and 1 in 40 for the questions that are slow to
  // expand when skipped (a long multi-choice list, the children list): the engine then checks
  // every possible answer, and 5,000 runs must stay well under the two-minute test budget.
  const slow = q.type === "year_list" || (q.type === "multi" && opts.filter((o) => !o.exclusive).length > 8);
  const scale = slow ? 4 : 1;
  const skip = q.required && !(q.type === "date" && q.allow_unknown) ? [] : [{ arbitrary: fc.constant(null), weight: 1 }];
  const w = (a: fc.Arbitrary<unknown>, weight = 9) => ({ arbitrary: a, weight: weight * scale + (scale - 1) });
  switch (q.type) {
    case "single":
      return fc.oneof(w(fc.constantFrom(...values)), ...skip) as fc.Arbitrary<AnswerValue>;
    case "boolean":
      return fc.oneof(w(fc.boolean()), ...skip) as fc.Arbitrary<AnswerValue>;
    case "year":
      return fc.oneof(w(fc.integer({ min: 1930, max: todayYear })), ...skip) as fc.Arbitrary<AnswerValue>;
    case "year_list":
      return fc.oneof(w(fc.array(fc.option(fc.integer({ min: 1990, max: todayYear }), { nil: null, freq: 40 }), { maxLength: 4 })), ...skip) as fc.Arbitrary<AnswerValue>;
    case "multi": {
      const plain = opts.filter((o) => !o.exclusive).map((o) => o.value);
      const excl = opts.filter((o) => o.exclusive).map((o) => [o.value]);
      return fc.oneof(
        w(fc.subarray(plain, { minLength: 1 }), 6),
        ...(excl.length ? [w(fc.constantFrom(...excl), 3)] : []),
        ...skip,
      ) as fc.Arbitrary<AnswerValue>;
    }
    case "date":
      return fc.constant(null); // arrival_date is drawn with today below
  }
}

/** Random answers with a random today: from 400 days before arrival to 1,500 days after. */
export const caseArb = fc
  .record({
    arrival: fc.date({ min: new Date("2019-01-01T00:00:00Z"), max: new Date("2029-12-31T00:00:00Z"), noInvalidDate: true }),
    arrivalKnown: fc.boolean(),
    offset: fc.integer({ min: -400, max: 1500 }),
  })
  .chain(({ arrival, arrivalKnown, offset }) => {
    const arrivalIso = iso(arrival);
    const today = addDays(arrivalIso, offset);
    const year = Number(today.slice(0, 4));
    const rest = Object.fromEntries(content.questions.filter((q) => q.type !== "date").map((q) => [q.id, answerArb(q, year)]));
    return fc.record(rest).map((a) => ({
      today,
      answers: { ...a, arrival_date: arrivalKnown ? arrivalIso : null } as Answers,
    }));
  });

// ---------------------------------------------------------------- the properties

const unknownOption = new Map(content.questions.map((q) => [q.id, new Set((q.options ?? []).filter((o) => o.unknown).map((o) => o.value))]));

/** Every number a rule compares something with (ages included): a deliberately wide set. */
const COMPARED = (() => {
  const out = new Set<number>();
  const walk = (r: unknown): void => {
    if (Array.isArray(r)) r.forEach(walk);
    else if (isObj(r)) {
      for (const [op, args] of Object.entries(r)) {
        if (["<", "<=", ">", ">=", "=="].includes(op) && Array.isArray(args)) for (const a of args) if (typeof a === "number") out.add(a);
        walk(args);
      }
    }
  };
  for (const t of content.tasks) {
    walk(t.applies_if);
    for (const p of t.priority_if ?? []) walk(p.when);
    for (const n of t.notes_if ?? []) walk(n.when);
  }
  return out;
})();
/** A birth year gives two possible ages on a date; it is uncertain when they fall on both sides of a compared number. */
const borderline = (year: number, refDate: string) => {
  const older = Number(refDate.slice(0, 4)) - year;
  return COMPARED.has(older) || COMPARED.has(older - 1);
};

/**
 * True when the answer is skipped or "not sure", or (for a birth year or the children list) when
 * an age from it is borderline on the item's age date, or there is no arrival date to measure on.
 */
function isUnknown(answers: Answers, qid: string, refDate: string, fallback: boolean): boolean {
  const q = content.questions.find((x) => x.id === qid);
  const a = answers[qid] ?? null;
  if (a === null) return true;
  if (q?.type === "year" || q?.type === "year_list") {
    if (fallback || answers.arrival_date == null) return true;
    const years = (Array.isArray(a) ? a : [a]) as (number | null)[];
    return years.some((y) => y === null || borderline(y, refDate));
  }
  if (typeof a === "string") return unknownOption.get(qid)?.has(a) ?? false;
  if (Array.isArray(a)) return a.some((v) => v === null || (typeof v === "string" && (unknownOption.get(qid)?.has(v) ?? false)));
  return false;
}

const sections = (plan: Plan) => [
  ...plan.review,
  ...plan.missed,
  ...plan.now,
  ...plan.groups.flatMap((g) => g.items),
  ...plan.done,
];

/** Every broken property for one case, as readable lines (empty when all hold). */
export function caseProblems({ answers, today }: { answers: Answers; today: string }, render: boolean): string[] {
  const bad: string[] = [];
  const c: Checklist = buildChecklist(content, { answers, today });
  const plan = planChecklist(c, { review: {} }, today);
  const shown = new Set(c.items.map((i) => i.task.id));

  // Nothing whose window has passed is in "To do now".
  for (const p of plan.now) {
    const end = p.item.window?.toDate;
    if (end != null && end < today) bad.push(`${p.item.task.id}: window ended ${end} but it is in To do now`);
  }

  // No draft obligation at or above the age where the content's rule stops it.
  const birth = answers.birth_year;
  const arrival = answers.arrival_date;
  if (typeof birth === "number" && typeof arrival === "string") {
    const youngest = Number(arrival.slice(0, 4)) - birth - 1;
    if (youngest >= DRAFT_STOP_AGE) for (const d of DRAFT_TASKS) if (shown.has(d.task.id)) bad.push(`${d.task.id}: shown at age ${youngest}+`);
  }

  // No step outside its arrival-date window.
  if (typeof arrival === "string") {
    for (const w of ARRIVAL_WINDOWS) {
      const outside = (w.from !== undefined && arrival < w.from) || (w.to !== undefined && arrival > w.to);
      if (outside && shown.has(w.task.id)) bad.push(`${w.task.id}: shown for arrival ${arrival}, outside ${w.from ?? ""}..${w.to ?? ""}`);
    }
  }

  // Every shown step has a source; every item is in exactly one section (Essential included).
  for (const i of c.items) if (!(i.task.sources.length > 0)) bad.push(`${i.task.id}: no source`);
  const count = new Map<unknown, number>();
  for (const p of sections(plan)) count.set(p.item, (count.get(p.item) ?? 0) + 1);
  for (const i of c.items) if (count.get(i) !== 1) bad.push(`${i.task.id} (${i.task.priority}): in ${count.get(i) ?? 0} sections`);
  if (count.size !== c.items.length) bad.push(`sections hold ${count.size} items, the checklist ${c.items.length}`);

  // "Might apply" only when an answer it depends on is not known.
  for (const i of c.items) {
    if (i.status === "maybe" && !i.uncertainQuestions.some((q) => isUnknown(answers, q, i.ageReferenceDate, i.ageReferenceFallback !== undefined))) {
      bad.push(`${i.task.id}: might apply (${i.maybeReason}) with every answer known: ${i.uncertainQuestions.join(", ")}`);
    }
  }

  if (render) {
    const state = { ...emptyState(), answers, finished: true };
    // The list, and five of the steps' own pages (a different part of the list for each day).
    const from = Number(today.replace(/-/g, "")) % Math.max(1, c.items.length);
    const steps = [0, 1, 2, 3, 4].map((k) => c.items[(from + k) % c.items.length]).filter((i) => i !== undefined);
    const markup = [renderBuiltChecklist(content, c, state, today).value, ...steps.map((i) => renderStep(content, state, today, i.task.id, undefined, c).value)].join(" ");
    const text = markup.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    for (const f of findInternalText(text, NAMES)) bad.push(`rendered page: ${f}`);
    const leaked = ISSUES.exec(text);
    if (leaked) bad.push(`review note text shown: ${leaked[0]}`);
  }
  return bad;
}

/** One shard: `runs` random cases from `seed`. Every case is also rendered. */
export function propertyShard(seed: number, runs: number): void {
  it(`random answer sets hold every property (seed ${seed}, ${runs} runs)`, () => {
    fc.assert(fc.property(caseArb, (k) => {
      expect(caseProblems(k, true)).toEqual([]);
    }), { seed, numRuns: runs });
  }, 300_000);
}
