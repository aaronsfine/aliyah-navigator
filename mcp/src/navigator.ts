// The Navigator's content and the logic behind each MCP tool. Pure: no MCP, no I/O except
// loadNavigator (which reads content/ once), no clock (today is passed in).
//
// Each tool function returns { text, data }: `text` is what the model reads, `data` is the same
// answer as JSON that matches the tool's outputSchema (mcp/src/schemas.ts). Problems the model
// can fix come back as a ToolProblem, which the server turns into an `isError: true` result.

import { loadContent } from "../../scripts/lib/load-content";
import { validateContent } from "../../src/content/validate";
import { isIsoDate, validateAnswers } from "../../src/content/answers";
import type { Answers, ContentDocument, Question, Source, Task } from "../../src/content/types";
import { buildChecklist, describeRule, type ChecklistItem } from "../../src/engine";
import { dayText, formatDate, timingText } from "../../src/app/format";
import { answerConflicts, isNotCovered, NOT_COVERED_TEXT, NOT_COVERED_TITLE } from "../../src/app/coverage";
import { PHASE_TITLES } from "../../src/app/render";
import { plainSourceNotes, sourceName, verificationView } from "../../src/app/verification";

export interface NavigatorContent {
  questions: Question[];
  tasks: Task[];
  documents: ContentDocument[];
}

/** Every answer carries this (owner's milestone brief: "says that it isn't official advice"). */
export const DISCLAIMER =
  "From Aliyah Navigator, an independent guide built from public sources. It isn't official or legal advice: check with the office named before you rely on it.";

/** A problem in the model's call that it can fix: the server returns it with isError: true. */
export class ToolProblem extends Error {}

/** Reads and validates content/ (the same checks as `npm run validate`); throws if it has errors. */
export function loadNavigator(contentDir: string): NavigatorContent {
  const { bundle, problems } = loadContent(contentDir);
  const errors = [...problems, ...validateContent(bundle).errors];
  if (errors.length) {
    throw new Error(`content has errors; run npm run validate\n${errors.map((e) => `  ${e.file}: ${e.message}`).join("\n")}`);
  }
  return {
    questions: bundle.questions.map((f) => f.data as Question).sort((a, b) => a.order - b.order),
    tasks: bundle.tasks.map((f) => f.data as Task),
    documents: bundle.documents.map((f) => f.data as ContentDocument),
  };
}

// ---------------------------------------------------------------- sources

export interface SourceOut {
  title: string;
  publisher: string;
  kind: Source["kind"];
  language: string;
  url: string;
  last_updated: string | null;
  fetched: string;
}

const sourceOut = (s: Source): SourceOut => ({
  title: s.title,
  publisher: sourceName(s),
  kind: s.kind,
  language: s.language,
  url: s.url,
  last_updated: s.last_updated,
  fetched: s.fetched,
});

/** Law text first, then official pages, Kol Zchut, other organizations; Hebrew before English. */
const KIND_RANK: Record<Source["kind"], number> = { law: 0, official: 1, kol_zchut: 2, organization: 3 };
function mainSource(sources: Source[]): SourceOut | null {
  const s = [...sources].sort((a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind] || Number(b.language === "he") - Number(a.language === "he"))[0];
  return s ? sourceOut(s) : null;
}

/** A link as a person reads it: Hebrew addresses decoded ("he.wikisource.org/wiki/חוק_..."), much shorter than %D7%97... */
export function readableUrl(url: string): string {
  try {
    return decodeURI(url);
  } catch {
    return url;
  }
}

const sourceLine = (s: SourceOut) => `${s.title} (${s.publisher}) ${readableUrl(s.url)}${s.last_updated ? `, updated ${formatDate(s.last_updated)}` : ""}`;

// ---------------------------------------------------------------- list_questions

export interface QuestionOut {
  id: string;
  text: string;
  help?: string;
  type: Question["type"];
  required: boolean;
  /** The person may prefer not to say: ask gently, and skipping is fine. */
  sensitive: boolean;
  options?: { value: string; label: string }[];
  /** Asked only in some situations (show_if); its answer is ignored otherwise. */
  conditional: boolean;
  /** When a conditional question is asked, as a rule over other questions' ids. */
  asked_when?: string;
}

const ANSWER_FORMAT: Record<Question["type"], string> = {
  single: "one option value",
  multi: "a list of option values",
  boolean: "true or false",
  date: "a date, YYYY-MM-DD",
  year: "a birth year, e.g. 1985",
  year_list: "a list of birth years, one per person ([] for none)",
};

export function listQuestions(content: NavigatorContent): { text: string; data: { questions: QuestionOut[]; disclaimer: string } } {
  const questions = content.questions.map((q): QuestionOut => ({
    id: q.id,
    text: q.text.en,
    ...(q.help ? { help: q.help.en } : {}),
    type: q.type,
    required: q.required,
    sensitive: q.sensitive,
    ...(q.options ? { options: q.options.map((o) => ({ value: o.value, label: o.label.en })) } : {}),
    conditional: q.show_if !== undefined,
    ...(q.show_if !== undefined ? { asked_when: describeRule(q.show_if) } : {}),
  }));
  const byId = new Map(content.questions.map((q) => [q.id, q]));
  const lines = questions.map((q) => {
    const opts = q.options ? `\n   Options: ${q.options.map((o) => `${o.value} (${o.label})`).join("; ")}` : "";
    const required = q.required ? (byId.get(q.id)?.allow_unknown ? "required (not decided yet is fine: leave it out)" : "required") : "optional";
    const flags = [required, q.sensitive ? "sensitive: skipping is fine" : "", q.asked_when ? `asked only when ${q.asked_when}` : ""]
      .filter(Boolean)
      .join(", ");
    return `- ${q.id}: ${q.text}${q.help ? ` (${q.help})` : ""}\n   Answer: ${ANSWER_FORMAT[q.type]}; ${flags}.${opts}`;
  });
  const text = [
    `Aliyah Navigator asks ${questions.length} questions. Pass the answers you know to build_checklist (question id -> value); leave out what you don't know, and those steps show as "might apply".`,
    "",
    ...lines,
    "",
    "Questions carry no facts of their own: the sources come with each step.",
    DISCLAIMER,
  ].join("\n");
  return { text, data: { questions, disclaimer: DISCLAIMER } };
}

// ---------------------------------------------------------------- build_checklist

export interface StepSummary {
  /** Pass to get_step. A step timed from a child's birthday has one item per child, and a yearly step one per year: "<task>@<year>". */
  id: string;
  task_id: string;
  title: string;
  section: string;
  /** "Deadline", "Suggested time", "Timing not confirmed" or "When". */
  timing_kind: string;
  when: string;
  from_date: string | null;
  to_date: string | null;
  /** The window ended before today and the step isn't marked done. */
  passed: boolean;
  /** "might apply": depends on questions that weren't answered. */
  applies: "yes" | "might";
  depends_on: string[];
  /** Notes that apply to this person ("might": depends on answers not given). */
  notes: { text: string; applies: "yes" | "might" }[];
  verification: Task["verification"];
  sources_label: string;
  main_source: SourceOut | null;
}

export interface ChecklistOut {
  today: string;
  arrival_date: string | null;
  sections: { section: string; steps: StepSummary[] }[];
  step_count: number;
  disclaimer: string;
}

/** Turns answer problems into one message the model can act on: what's wrong and what's valid. */
function answerProblemsText(content: NavigatorContent, problems: { questionId: string; message: string }[]): string {
  const byId = new Map(content.questions.map((q) => [q.id, q]));
  const lines = problems.map((p) => {
    const q = byId.get(p.questionId);
    const valid = q?.options
      ? ` Valid values: ${q.options.map((o) => o.value).join(", ")}.`
      : q
        ? /expected/i.test(p.message) ? "" : ` Expected ${ANSWER_FORMAT[q.type]}.`
        : " Call list_questions for the valid ids.";
    return `- ${p.questionId}: ${p.message}.${valid}`;
  });
  return `Some answers aren't valid, so no checklist was built. Fix these and call build_checklist again:\n${lines.join("\n")}`;
}

/** A question as the person would recognize it, with its id for the next call: "When did you arrive ... (arrival_date)". */
function questionName(content: NavigatorContent, id: string): string {
  const q = content.questions.find((x) => x.id === id);
  // The question itself, without any sentence after it ("Are you moving with children? Add each ...").
  const text = q ? q.text.en.split("?")[0]!.trim() : id;
  return `${text} (${id})`;
}

export function buildChecklistTool(content: NavigatorContent, answers: Answers, today: string): { text: string; data: ChecklistOut } {
  if (!isIsoDate(today)) throw new ToolProblem(`"today" must be a real date such as 2027-03-01 (YYYY-MM-DD), got "${today}". Leave it out to use today's date.`);
  const problems = validateAnswers(content.questions, answers, { today });
  if (problems.length) throw new ToolProblem(answerProblemsText(content, problems));
  const c = buildChecklist(content, { answers, today });
  const summary = (i: ChecklistItem): StepSummary => {
    const t = timingText(i);
    const v = verificationView(i.task);
    return {
      // Birthday and yearly steps' items carry "<task>@<year>" as their task id (src/engine/checklist.ts).
      id: i.task.id,
      task_id: i.task.id.split("@")[0]!,
      title: i.task.title.en,
      section: PHASE_TITLES[i.phase],
      timing_kind: t.kind,
      when: t.estimated ? `${t.when} (estimated)` : t.when,
      from_date: i.window?.fromDate ?? null,
      to_date: i.window?.toDate ?? null,
      passed: i.overdue,
      applies: i.status === "applies" ? "yes" : "might",
      depends_on: i.uncertainQuestions,
      // Source notes stay with get_step; these are about the person's situation.
      notes: i.notes.filter((n) => !n.sourceNote).map((n) => ({ text: n.text.en, applies: n.status === "applies" ? "yes" : "might" })),
      verification: i.verification,
      sources_label: v.label,
      main_source: mainSource(i.task.sources),
    };
  };
  const sections = c.groups.map((g) => ({ section: PHASE_TITLES[g.phase], steps: g.items.map(summary) }));
  const data: ChecklistOut = {
    today,
    arrival_date: c.arrivalDate,
    sections,
    step_count: sections.reduce((n, s) => n + s.steps.length, 0),
    disclaimer: DISCLAIMER,
  };
  const stepLine = (s: StepSummary) =>
    [
      `- ${s.title} [id: ${s.id}]`,
      `   ${s.timing_kind}: ${s.when}${s.passed ? " (this window has passed)" : ""}`,
      ...(s.applies === "might"
        ? [`   Might apply: depends on ${s.depends_on.map((q) => questionName(content, q)).join("; ") || "details not given yet"}`]
        : []),
      ...s.notes.map((n) => `   Note${n.applies === "might" ? " (might apply)" : ""}: ${n.text}`),
      `   ${s.sources_label}${s.main_source ? `. Main source: ${sourceLine(s.main_source)}` : ""}`,
    ].join("\n");
  const text = [
    `Checklist as of ${formatDate(today)} (today unless a date was given)${c.arrivalDate ? `, arrival ${formatDate(c.arrivalDate)}` : ", arrival date not given (dates are counted from arrival)"}: ${data.step_count} steps.`,
    "Call get_step with an id for what to do, where, cost, documents and all sources.",
    ...(isNotCovered(answers) ? [`${NOT_COVERED_TITLE}. ${NOT_COVERED_TEXT}`] : []),
    ...answerConflicts(answers).map((x) => `Check these answers: ${x.text} (${x.questionIds.join(", ")})`),
    ...sections.flatMap((s) => ["", `## ${s.section}`, ...s.steps.map(stepLine)]),
    "",
    DISCLAIMER,
  ].join("\n");
  return { text, data };
}

// ---------------------------------------------------------------- get_step

export interface DocumentOut {
  id: string;
  title: string;
  how_to_obtain: string;
  apostille_needed: string;
  translation_needed: string;
  verification: ContentDocument["verification"];
  sources: SourceOut[];
}

export interface StepOut {
  id: string;
  title: string;
  summary: string;
  steps: string[];
  timing: string;
  where: { office?: string; online_url?: string; appointment_required?: string } | null;
  cost: string | null;
  notes: string[];
  documents: DocumentOut[];
  verification: Task["verification"];
  verification_meaning: string;
  last_checked: string | null;
  sources_label: string;
  source_notes: string[];
  sources: SourceOut[];
  disclaimer: string;
}

/** A document fact as words: true -> "yes", a TODO -> "not known yet", not_applicable -> "not applicable". */
const known = (v: unknown): string =>
  v === true ? "yes" : v === false ? "no" : typeof v === "string" && v.startsWith("TODO") ? "not known yet" : String(v).replace(/_/g, " ");
const endStop = (t: string) => (/[.!?]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);

/** The timing in general terms (dates for one person come from build_checklist). */
function generalTiming(task: Task, content: NavigatorContent): string {
  const tm = task.timing;
  if (tm.anchor === "whenever") return `Whenever it applies: ${tm.trigger?.en ?? "each time it comes up"}.`;
  const kind = tm.hard_deadline === true ? "Deadline" : tm.hard_deadline === false ? "Suggested time" : "Timing not confirmed";
  const off = tm.offset_days;
  const from = typeof off?.from === "number" ? off.from : null;
  const to = typeof off?.to === "number" ? off.to : null;
  let when: string;
  if (tm.anchor === "arrival" && from !== null && to !== null) when = from === to ? dayText(from) : `from ${dayText(from)} to ${dayText(to)}`;
  else if (tm.anchor.startsWith("task:")) {
    const anchor = content.tasks.find((t) => t.id === tm.anchor.slice(5));
    when = `timed from the step "${anchor?.title.en ?? tm.anchor.slice(5)}"`;
  } else if (tm.anchor === "birthday" && tm.birthday) when = `timed from the year a child turns ${tm.birthday.age}`;
  else if (tm.anchor === "fixed_date") when = "on fixed calendar dates";
  else when = "not known yet";
  return `${kind}: ${when}.${tm.estimate ? ` Estimated: ${tm.estimate.en}` : ""} build_checklist gives the dates for a person's answers.`;
}

/** Up to 5 ids that look like the one asked for (for the error message). */
function similarIds(content: NavigatorContent, id: string): string[] {
  const parts = id.toLowerCase().split(/[^a-z0-9]+/).filter((p) => p.length > 2);
  return content.tasks
    .map((t) => ({ id: t.id, n: parts.filter((p) => t.id.includes(p)).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 5)
    .map((x) => x.id);
}

export function getStep(content: NavigatorContent, id: string): { text: string; data: StepOut } {
  // Items of a birthday step are "<task>@<year>": the details are the task's.
  const taskId = id.trim().split("@")[0]!;
  const task = content.tasks.find((t) => t.id === taskId);
  if (!task) {
    const like = similarIds(content, taskId);
    throw new ToolProblem(
      `No step with id "${id}". Use an id from build_checklist or search_steps${like.length ? `; similar ids: ${like.join(", ")}` : ""}.`,
    );
  }
  const v = verificationView(task);
  const notes = plainSourceNotes(task);
  const docs = task.documents.map((d) => content.documents.find((x) => x.id === d)).filter((d): d is ContentDocument => !!d);
  const data: StepOut = {
    id: task.id,
    title: task.title.en,
    summary: task.summary.en,
    steps: task.steps.map((s) => s.en),
    timing: generalTiming(task, content),
    where: task.where
      ? {
          ...(task.where.office ? { office: task.where.office.en } : {}),
          ...(task.where.online_url ? { online_url: task.where.online_url } : {}),
          ...(task.where.appointment_required !== undefined ? { appointment_required: known(task.where.appointment_required) } : {}),
        }
      : null,
    cost: task.cost?.en ?? null,
    // notes_if notes depend on answers; source notes are listed under source_notes instead.
    notes: (task.notes_if ?? []).filter((n) => !n.source_note).map((n) => n.text.en),
    documents: docs.map((d) => ({
      id: d.id,
      title: d.title.en,
      how_to_obtain: d.how_to_obtain.en,
      apostille_needed: known(d.apostille_needed),
      translation_needed: d.translation_needed === "depends" && d.translation_condition ? `depends: ${d.translation_condition.en}` : known(d.translation_needed),
      verification: d.verification,
      sources: d.sources.map(sourceOut),
    })),
    verification: task.verification,
    verification_meaning: v.levelText,
    last_checked: v.lastChecked,
    sources_label: v.label,
    source_notes: [
      ...notes.lines.map((l) => `${l.fact}: ${l.text}`),
      ...(task.notes_if ?? []).filter((n) => n.source_note).map((n) => n.text.en),
      ...(notes.gaps ? [`${notes.gaps} more point${notes.gaps === 1 ? " is" : "s are"} still being checked.`] : []),
    ],
    sources: v.sources.map(sourceOut),
    disclaimer: DISCLAIMER,
  };
  const w = data.where;
  const text = [
    `# ${data.title} [id: ${data.id}]`,
    data.summary,
    "",
    data.timing,
    ...(data.steps.length ? ["", "What to do:", ...data.steps.map((s, i) => `${i + 1}. ${s}`)] : []),
    ...(w ? ["", `Where: ${[w.office, w.online_url, w.appointment_required ? `appointment needed: ${w.appointment_required}` : ""].filter(Boolean).join("; ")}`] : []),
    ...(data.cost ? [`Cost: ${data.cost}`] : []),
    ...(data.notes.length
      ? ["", "Notes that apply only in some situations (build_checklist shows which apply to a person; don't assume they apply):", ...data.notes.map((n) => `- ${n}`)]
      : []),
    ...(data.documents.length
      ? [
          "",
          "Documents to bring:",
          ...data.documents.map(
            (d) => `- ${d.title}: ${endStop(d.how_to_obtain)} Apostille: ${endStop(d.apostille_needed)} Translation: ${endStop(d.translation_needed)}`,
          ),
        ]
      : []),
    "",
    `How well this is checked: ${data.verification_meaning} ${data.sources_label}.`,
    ...(data.source_notes.length ? ["Source notes:", ...data.source_notes.map((n) => `- ${n}`)] : []),
    "",
    "Sources:",
    ...data.sources.map((s) => `- ${sourceLine(s)}, fetched ${formatDate(s.fetched)}`),
    "",
    DISCLAIMER,
  ].join("\n");
  return { text, data };
}

// ---------------------------------------------------------------- search_steps

export interface SearchHit {
  id: string;
  title: string;
  summary: string;
  verification: Task["verification"];
  sources_label: string;
  main_source: SourceOut | null;
}

const STOP = new Set(["a", "an", "the", "to", "of", "in", "on", "for", "and", "or", "my", "i", "do", "how", "what", "is", "it", "get", "with", "after", "when"]);

/** Lowercase words, letters and digits only (Hebrew included). */
export const searchWords = (s: string): string[] =>
  s
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length > 1 && !STOP.has(w));

export const MAX_RESULTS = 10;

export function searchSteps(content: NavigatorContent, query: string): { text: string; data: { query: string; results: SearchHit[]; disclaimer: string } } {
  const q = [...new Set(searchWords(query))];
  if (!q.length) throw new ToolProblem(`The query "${query}" has no words to search for (words of 2 or more letters, other than "the", "of" and the like). Try a few words such as "driver's license" or "health fund".`);
  const docTitle = new Map(content.documents.map((d) => [d.id, d.title.en]));
  // Weighted fields: a word in the title counts most.
  const scored = content.tasks.map((t) => {
    const fields: [string, number][] = [
      [t.title.en, 5],
      [t.summary.en, 3],
      [t.category, 2],
      [t.documents.map((d) => docTitle.get(d) ?? "").join(" "), 2],
      [[...t.steps.map((s) => s.en), t.where?.office?.en ?? "", t.cost?.en ?? ""].join(" "), 1],
      [t.sources.map((s) => s.title).join(" "), 1],
    ];
    let score = 0;
    let matched = 0;
    for (const w of q) {
      let best = 0;
      for (const [text, weight] of fields) {
        const words = searchWords(text);
        // A word matches a whole word, or the start of a longer one ("licens" -> "license").
        if (words.some((x) => x === w || (w.length >= 4 && x.startsWith(w)))) best = Math.max(best, weight);
      }
      if (best) matched++;
      score += best;
    }
    // Steps matching more of the query's words rank first.
    return { t, score: matched * 100 + score };
  });
  const hits = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.t.id.localeCompare(b.t.id))
    .slice(0, MAX_RESULTS)
    .map(({ t }): SearchHit => ({
      id: t.id,
      title: t.title.en,
      summary: t.summary.en,
      verification: t.verification,
      sources_label: verificationView(t).label,
      main_source: mainSource(t.sources),
    }));
  const text = hits.length
    ? [
        `${hits.length} step${hits.length === 1 ? "" : "s"} match "${query}" (best first). Call get_step with an id for details. Whether a step applies to a person, and when, comes from build_checklist.`,
        ...hits.map((h) => `- ${h.title} [id: ${h.id}]\n   ${h.summary}\n   ${h.sources_label}${h.main_source ? `. Main source: ${sourceLine(h.main_source)}` : ""}`),
        "",
        DISCLAIMER,
      ].join("\n")
    : `No step matches "${query}". Try other words (the content is in English), or build_checklist for everything that applies to a person.\n\n${DISCLAIMER}`;
  return { text, data: { query, results: hits, disclaimer: DISCLAIMER } };
}
