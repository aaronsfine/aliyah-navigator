// Validator for the letter catalog (content/letters/*.yaml): schema, ids, sources, reader text,
// markers and verification. Run by npm run validate next to the content validator. The sourcing
// rules are CLAUDE.md's, applied to a letter's facts (see LETTER_FACTS); the helpers are shared
// with the task and document checks (src/content/verification.ts).

import Ajv, { type ValidateFunction } from "ajv";
import addFormats from "ajv-formats";
import commonSchema from "../../schema/common.schema.json";
import letterSchema from "../../schema/letter.schema.json";
import { pastDateProblems } from "../content/past-dates";
import type { ContentFile, Localized, NoteForReview, Source } from "../content/types";
import { archiveIsRecent, isArchiveUrl, isAuthoritative, isSoftFactSource, MIN_PUBLISHERS } from "../content/verification";
import { containsPhrase, normalizeLetterText } from "./normalize";
import type { LetterType } from "./types";

export interface LetterIssue {
  level: "error" | "warning";
  file?: string;
  id?: string;
  message: string;
}

export interface LetterValidation {
  errors: LetterIssue[];
  warnings: LetterIssue[];
  letters: LetterType[];
}

/** Facts a letter has; fact_sources keys and notes_for_review facts must be among them. */
export const LETTER_FACTS = ["sender", "title", "hebrew_title", "markers", "meaning", "action", "deadline", "consequences", "respond", "contacts"] as const;
/**
 * Soft facts may rest on one law, Hebrew official or Hebrew Kol Zchut source. Hard facts
 * (deadline of any kind, including "no deadline", consequences, how to respond, contacts) need
 * two publishers, one of them law text or a Hebrew official page. Markers need an official or
 * law source (an official page or sample form that shows them).
 */
export const LETTER_SOFT_FACTS: ReadonlySet<string> = new Set(["sender", "title", "hebrew_title", "meaning", "action"]);

let compiled: ValidateFunction | undefined;
function schema(): ValidateFunction {
  if (compiled) return compiled;
  const ajv = new Ajv({ allErrors: true, strict: true, strictRequired: false, allowUnionTypes: true });
  addFormats(ajv);
  ajv.addSchema(commonSchema);
  compiled = ajv.compile(letterSchema);
  return compiled;
}

const base = (file: string) => (file.split(/[\\/]/).pop() ?? file).replace(/\.ya?ml$/i, "");

/** Every string the reader may see, with its path: every language of each text, the Hebrew title and the markers. */
function readerText(l: LetterType): [string, string][] {
  const out: [string, string][] = [];
  const loc = (path: string, v: Localized | undefined) => {
    if (v) for (const [lang, text] of Object.entries(v)) out.push([`${path}.${lang}`, text]);
  };
  for (const f of ["title", "meaning", "action", "consequences", "respond"] as const) loc(f, l[f]);
  loc("deadline.text", l.deadline.text);
  l.contacts.forEach((c, k) => loc(`contacts[${k}].name`, c.name));
  out.push(["hebrew_title", l.hebrew_title]);
  for (const [k, list] of Object.entries(l.markers) as [string, string[]][]) list.forEach((p, i) => out.push([`markers.${k}[${i}]`, p]));
  return out;
}

/** The visible field a resolved note names, if the letter shows it. */
function hasShownField(l: LetterType, field: string): boolean {
  if (field === "deadline") return !!l.deadline.text;
  if (field === "contacts") return l.contacts.length > 0;
  return field in l;
}

/** Why a resolved note does not meet its rule, or null when it does (as for tasks). */
function resolutionProblem(n: NoteForReview, l: LetterType, byId: Map<string, Source>): string | null {
  const values = n.values ?? [];
  const sources = values.map((v) => byId.get(v.source));
  if (sources.some((s) => !s)) return null; // reported as an unknown source already
  if (values.length < 2 || new Set(values.map((v) => v.source)).size < 2) return "a resolved note needs 2+ values from different sources (the conflict)";
  if (!n.shown_in || !hasShownField(l, n.shown_in)) return `shown_in names "${n.shown_in}", which this letter does not show`;
  const first = sources[0]!;
  const others = sources.filter((s) => s!.id !== first.id) as Source[];
  if (n.rule === "owner_decision" && (!n.follow || !n.reason)) return "owner_decision: give follow and reason";
  if (n.rule !== "owner_decision" && (n.follow || n.reason)) return "follow and reason are only for owner_decision";
  if (n.rule === "law_wins") {
    if (first.kind !== "law") return `law_wins: the first value's source ("${first.id}") must be law text`;
    if (others.some((s) => s.kind === "law")) return "law_wins: another value also rests on law text; the rule does not settle it";
  }
  if (n.rule === "newer_wins") {
    if (n.fact === "deadline") return "newer_wins cannot settle a deadline; show the earliest and keep the note open, unless the law settles it";
    const undated = [first, ...others].filter((s) => !s.last_updated).map((s) => s.id);
    if (undated.length) return `newer_wins: every value's source needs a last_updated date (missing: ${undated.join(", ")})`;
    const older = others.filter((s) => s.last_updated! >= first.last_updated!).map((s) => s.id);
    if (older.length) return `newer_wins: the first value's source ("${first.id}") must be updated later than ${older.join(", ")}`;
  }
  return null;
}

export function validateLetters(files: ContentFile[], opts: { deadUrls?: Set<string>; today?: string } = {}): LetterValidation {
  const errors: LetterIssue[] = [];
  const warnings: LetterIssue[] = [];
  const letters: LetterType[] = [];
  const seen = new Map<string, string>();
  const dead = opts.deadUrls ?? new Set<string>();

  for (const { file, data } of files) {
    const id = data && typeof data === "object" && typeof (data as { id?: unknown }).id === "string" ? (data as { id: string }).id : undefined;
    const err = (message: string) => errors.push({ level: "error", file, id, message });
    const warn = (message: string) => warnings.push({ level: "warning", file, id, message });
    const v = schema();
    if (!v(data)) {
      for (const e of v.errors ?? []) err(`schema: ${e.instancePath || "(root)"} ${e.message}${e.params && "allowedValues" in e.params ? ` (${(e.params.allowedValues as string[]).join(", ")})` : ""}`);
      continue;
    }
    const l = data as LetterType;
    if (base(file) !== l.id) err(`file name must match id "${l.id}"`);
    if (seen.has(l.id)) err(`duplicate id (also in ${seen.get(l.id)})`);
    seen.set(l.id, file);

    // Reader text: no TODO anywhere the reader may see.
    for (const [path, text] of readerText(l)) if (/\bTODO\b/.test(text)) err(`${path} contains a TODO, which readers would see: move the gap to notes_for_review`);
    if (l.deadline.kind === "days" && l.deadline.text) {
      for (const [lang, text] of Object.entries(l.deadline.text)) {
        if (!new RegExp(`(^|\\D)${l.deadline.days}(\\D|$)`).test(text)) err(`deadline.text.${lang} does not mention the ${l.deadline.days} days it describes`);
      }
    }

    // Markers: usable after normalizing, and none both required and excluded.
    const m = l.markers;
    for (const [k, list] of Object.entries(m) as [string, string[]][]) {
      for (const phrase of list) if (k !== "form_numbers" && !normalizeLetterText(phrase)) err(`markers.${k}: "${phrase}" is empty after normalizing`);
    }
    // An exclude phrase found inside a required phrase would rule the letter out every time.
    for (const h of [...m.headings, ...m.sender_names, ...(m.topic ?? [])]) {
      for (const ex of m.exclude ?? []) if (containsPhrase(normalizeLetterText(h), ex)) err(`markers: "${h}" is required but contains the excluded "${ex}", so it could never match`);
    }

    // Sources: unique ids, archive rules, no dead links.
    const byId = new Map<string, Source>();
    for (const s of l.sources) {
      if (byId.has(s.id)) err(`duplicate source id "${s.id}"`);
      byId.set(s.id, s);
      if (isArchiveUrl(s.url)) {
        if (!s.archived_from) err(`source "${s.id}" is an archive copy: archived_from (the original URL) is required`);
        if (!s.last_updated) err(`source "${s.id}" is an archive copy: last_updated must hold the snapshot date`);
      } else if (s.archived_from) err(`source "${s.id}" has archived_from but its url is not a web.archive.org snapshot`);
      for (const url of [s.url, s.translation_url]) if (url && dead.has(url)) err(`source "${s.id}" links to a dead page (${url}); find a working source`);
    }
    const factSources = l.fact_sources ?? {};
    for (const [fact, ids] of Object.entries(factSources)) {
      if (!(LETTER_FACTS as readonly string[]).includes(fact)) err(`fact_sources: unknown fact "${fact}" (one of ${LETTER_FACTS.join(", ")})`);
      for (const sid of ids) if (!byId.has(sid)) err(`fact_sources.${fact}: unknown source "${sid}"`);
    }
    for (const n of l.notes_for_review ?? []) {
      for (const val of n.values ?? []) if (!byId.has(val.source)) err(`notes_for_review (${n.fact}): unknown source "${val.source}"`);
      if (n.resolved) {
        const problem = resolutionProblem(n, l, byId);
        if (problem) err(`notes_for_review (${n.fact}, resolved): ${problem}`);
      }
    }
    const usable = (fact: string) =>
      (factSources[fact] ?? []).map((sid) => byId.get(sid)).filter((s): s is Source => !!s && archiveIsRecent(s) && !dead.has(s.url));
    const markersSourced = usable("markers").some((s) => s.kind === "official" || s.kind === "law");
    const lawForHard = !l.deadline.hard || usable("deadline").some((s) => s.kind === "law");

    // Verification.
    if (l.verification !== "human_verified" && (l.verified_by || l.last_verified)) err("verified_by / last_verified are only for human_verified (set by the content owner)");
    if (l.verification === "human_verified") {
      if (!l.verified_by) err("human_verified requires verified_by");
      if (!l.last_verified) err("human_verified requires last_verified");
      if (!l.sources.length) err("human_verified requires at least one source");
    }
    if (l.verification === "source_checked") {
      const open = (l.notes_for_review ?? []).filter((n) => !n.resolved);
      if (open.length) err(`source_checked, but ${open.length} open note(s) for review remain; it must stay unverified`);
      if (l.deadline.kind === "unknown") err("source_checked, but the deadline is not known");
      if (!markersSourced) err("source_checked: markers need an official or law source (an official page or sample form that shows them)");
      if (!lawForHard) err("source_checked: deadline.hard is true, so fact_sources.deadline needs law text");
      for (const fact of LETTER_FACTS) {
        if (fact === "markers") continue;
        const u = usable(fact);
        if (!u.length) {
          err(`source_checked, but fact "${fact}" has no usable fact_sources`);
          continue;
        }
        if (LETTER_SOFT_FACTS.has(fact) && u.some(isSoftFactSource)) continue;
        const publishers = new Set(u.map((s) => s.publisher));
        if (publishers.size < MIN_PUBLISHERS) {
          err(`source_checked: "${fact}" needs sources from ${MIN_PUBLISHERS}+ different publishers (has ${publishers.size})${LETTER_SOFT_FACTS.has(fact) ? ", or one law text, Hebrew official or Hebrew Kol Zchut source" : ""}`);
        }
        if (!u.some(isAuthoritative)) err(`source_checked: "${fact}" needs at least one law text or Hebrew official source`);
      }
    }
    if (l.verification === "unverified") {
      if (!markersSourced) warn("markers: no official source or official sample form confirms them yet");
      warn(`unverified (${(l.notes_for_review ?? []).filter((n) => !n.resolved).length} open notes for review)`);
    }

    if (opts.today) for (const p of pastDateProblems(l, opts.today)) warn(`past date: ${p.message}`);
    letters.push(l);
  }
  return { errors, warnings, letters };
}
