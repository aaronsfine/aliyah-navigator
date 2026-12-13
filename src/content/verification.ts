// Verification rules for tasks and documents.
//
// Levels:
//   unverified      default. Allowed with TODOs, single-source facts or open review notes.
//   source_checked  every hard fact present (eligibility, thresholds, deadlines, amounts,
//                   fees, offices: applies_if, timing, cost, where, notes_if; for documents
//                   all three facts) is confirmed by sources from at least two different
//                   publishers, at least one of them law text or a Hebrew official page.
//                   Soft facts (steps, documents to bring) may instead rest on one source that
//                   is law text, a Hebrew official page or a Hebrew Kol Zchut page.
//                   No TODO, no open review notes. A conflict settled under the content rules
//                   (law text wins, the most recently updated source wins, or an owner decision)
//                   and shown in a visible field is a resolved note: it stays listed but does not
//                   block.
//   human_verified  set only by the content owner (verified_by + last_verified).
//
// A web.archive.org copy counts only if its snapshot (last_updated) is within
// ARCHIVE_MAX_AGE_DAYS of the fetch date. A source whose URL is known to be dead is an
// error at every level: find a working page instead.

import type { ContentDocument, NoteForReview, Source, Task } from "./types";

export const ARCHIVE_MAX_AGE_DAYS = 365;
export const MIN_PUBLISHERS = 2;

export const TASK_FACTS = ["applies_if", "timing", "steps", "documents", "cost", "where", "notes_if"] as const;
export const DOCUMENT_FACTS = ["how_to_obtain", "apostille_needed", "translation_needed"] as const;

/**
 * Facts that may rest on a single source (see SOFT_FACT_SOURCE). Everything else is a hard
 * fact: notes_if and a document's how_to_obtain stay hard because they often carry deadlines,
 * amounts, fees or offices.
 */
export const SOFT_FACTS: ReadonlySet<string> = new Set(["steps", "documents"]);

export interface VerificationOptions {
  /** URLs the link checker found dead (docs/link-check.json). */
  deadUrls?: Set<string>;
  /** Today (YYYY-MM-DD): dates in the text before it are warned about (see past-dates.ts). */
  today?: string;
}

export function isArchiveUrl(url: string): boolean {
  try {
    return new URL(url).hostname === "web.archive.org";
  } catch {
    return false;
  }
}

/** A Hebrew official page, or law / regulation / procedure text. */
export function isAuthoritative(s: Source): boolean {
  return s.kind === "law" || (s.kind === "official" && s.language === "he");
}

/** Enough on its own for a soft fact: law text, a Hebrew official page or a Hebrew Kol Zchut page. */
export function isSoftFactSource(s: Source): boolean {
  return isAuthoritative(s) || (s.kind === "kol_zchut" && s.language === "he");
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** False for an archive copy that is too old (or undated) to count as evidence. */
export function archiveIsRecent(s: Source): boolean {
  if (!isArchiveUrl(s.url)) return true;
  return s.last_updated !== null && daysBetween(s.last_updated, s.fetched) <= ARCHIVE_MAX_AGE_DAYS;
}

/** The facts an item actually has (each needs sources to be source_checked). */
export function presentFacts(kind: "task" | "document", item: Task | ContentDocument): string[] {
  if (kind === "document") {
    const d = item as ContentDocument;
    return DOCUMENT_FACTS.filter((f) => f === "how_to_obtain" || d[f] !== "not_applicable");
  }
  const t = item as Task;
  return TASK_FACTS.filter((f) => {
    if (f === "documents") return t.documents.length > 0;
    if (f === "notes_if") return (t.notes_if ?? []).length > 0;
    if (f === "cost" || f === "where") return t[f] !== undefined;
    return true;
  });
}

/** Notes that still block source_checked. */
export const openNotes = (notes: NoteForReview[] | undefined): NoteForReview[] => (notes ?? []).filter((n) => !n.resolved);

/** True when the item has the visible field a resolved note points to. */
function hasVisibleField(item: Task | ContentDocument, field: NonNullable<NoteForReview["shown_in"]>): boolean {
  const v = (item as unknown as Record<string, unknown>)[field];
  if (Array.isArray(v)) return v.length > 0;
  return v !== undefined && v !== null;
}

/** Why a resolved note does not meet its rule, or null when it does. */
function resolutionProblem(n: NoteForReview, item: Task | ContentDocument, byId: Map<string, Source>): string | null {
  const values = n.values ?? [];
  const sources = values.map((v) => byId.get(v.source));
  if (sources.some((s) => !s)) return null; // reported as an unknown source already
  const ids = new Set(values.map((v) => v.source));
  if (values.length < 2 || ids.size < 2) return "a resolved note needs 2+ values from different sources (the conflict)";
  if (!n.shown_in || !hasVisibleField(item, n.shown_in)) return `shown_in names "${n.shown_in}", which this item does not have`;
  const first = sources[0]!;
  const others = sources.filter((s) => s!.id !== first.id) as Source[];
  if (n.rule === "owner_decision" && (!n.follow || !n.reason)) {
    return "owner_decision: give follow (what we follow, as the visible note names it) and reason (the decision's one-line reason)";
  }
  if (n.rule !== "owner_decision" && (n.follow || n.reason)) return "follow and reason are only for owner_decision";
  if (n.law_order && n.rule !== "law_wins") return "law_order is only for law_wins";
  if (n.rule === "law_wins") {
    if (first.kind !== "law") return `law_wins: the first value's source ("${first.id}") must be law text`;
    if (others.some((s) => s.kind === "law") && n.law_order !== "statute_over_regulation") {
      return "law_wins: another value also rests on law text; the rule does not settle it (unless law_order says the statute overrides the regulation)";
    }
  }
  if (n.rule === "newer_wins") {
    const t = item as Task;
    if (n.fact === "timing" && t.timing?.hard_deadline === true) {
      return "newer_wins cannot settle a deadline; show the earliest date and keep the note open, unless the law settles it";
    }
    const undated = [first, ...others].filter((s) => !s.last_updated).map((s) => s.id);
    if (undated.length) return `newer_wins: every value's source needs a last_updated date (missing: ${undated.join(", ")})`;
    const older = others.filter((s) => s.last_updated! >= first.last_updated!).map((s) => s.id);
    if (older.length) return `newer_wins: the first value's source ("${first.id}") must be updated later than ${older.join(", ")}`;
  }
  return null;
}

export interface VerificationProblem {
  level: "error" | "warning";
  message: string;
}

export function checkItemVerification(
  kind: "task" | "document",
  item: Task | ContentDocument,
  todos: number,
  opts: VerificationOptions = {},
): VerificationProblem[] {
  const out: VerificationProblem[] = [];
  const err = (message: string) => out.push({ level: "error", message });
  const dead = opts.deadUrls ?? new Set<string>();

  // Sources: unique ids, archive rules, no dead links (any level).
  const byId = new Map<string, Source>();
  for (const s of item.sources) {
    if (byId.has(s.id)) err(`duplicate source id "${s.id}"`);
    byId.set(s.id, s);
    if (isArchiveUrl(s.url)) {
      if (!s.archived_from) err(`source "${s.id}" is an archive copy: archived_from (the original URL) is required`);
      if (!s.last_updated) err(`source "${s.id}" is an archive copy: last_updated must hold the snapshot date`);
    } else if (s.archived_from) {
      err(`source "${s.id}" has archived_from but its url is not a web.archive.org snapshot`);
    }
    for (const url of [s.url, s.translation_url]) {
      if (url && dead.has(url)) err(`source "${s.id}" links to a dead page (${url}); find a working source`);
    }
  }

  // fact_sources and notes_for_review must point at real sources and real facts.
  const facts = presentFacts(kind, item);
  const factSources = item.fact_sources ?? {};
  for (const [fact, ids] of Object.entries(factSources)) {
    if (!facts.includes(fact)) err(`fact_sources lists "${fact}", which this ${kind} does not have`);
    for (const id of ids) if (!byId.has(id)) err(`fact_sources.${fact} refers to unknown source "${id}"`);
  }
  const notes = openNotes(item.notes_for_review);
  for (const n of item.notes_for_review ?? []) {
    for (const v of n.values ?? []) {
      if (!byId.has(v.source)) err(`notes_for_review (${n.fact}) refers to unknown source "${v.source}"`);
    }
    if (n.resolved) {
      const problem = resolutionProblem(n, item, byId);
      if (problem) err(`notes_for_review (${n.fact}, resolved): ${problem}`);
    }
  }
  if (kind === "document") {
    const d = item as ContentDocument;
    if (d.translation_needed === "depends" && !d.translation_condition) err(`translation_needed is depends: translation_condition is required`);
  }

  if (item.verification !== "human_verified" && (item.verified_by || item.last_verified)) {
    err(`verified_by / last_verified are only for human_verified (set by the content owner)`);
  }

  if (item.verification === "human_verified") {
    if (!item.verified_by) err(`human_verified requires verified_by`);
    if (!item.last_verified) err(`human_verified requires last_verified`);
    if (item.sources.length === 0) err(`human_verified requires at least one source`);
    if (todos) err(`human_verified but ${todos} TODO placeholder(s) remain`);
  }

  if (item.verification === "source_checked") {
    if (todos) err(`source_checked but ${todos} TODO placeholder(s) remain`);
    if (notes.length) err(`source_checked but ${notes.length} open note(s) for review remain; it must stay unverified`);
    for (const fact of facts) {
      const usable = (factSources[fact] ?? [])
        .map((id) => byId.get(id))
        .filter((s): s is Source => !!s && archiveIsRecent(s) && !dead.has(s.url));
      const publishers = new Set(usable.map((s) => s.publisher));
      if (SOFT_FACTS.has(fact) && usable.some(isSoftFactSource)) continue;
      if (publishers.size < MIN_PUBLISHERS) {
        err(
          `source_checked: "${fact}" needs sources from ${MIN_PUBLISHERS}+ different publishers ` +
            `(has ${publishers.size}${publishers.size ? `: ${[...publishers].join(", ")}` : ""})` +
            (SOFT_FACTS.has(fact) ? `, or one law text, Hebrew official or Hebrew Kol Zchut source` : ""),
        );
      }
      if (!usable.some(isAuthoritative)) {
        err(`source_checked: "${fact}" needs at least one law text or Hebrew official source`);
      }
    }
  }

  if (item.verification === "unverified") {
    const bits = [
      todos ? `${todos} TODO placeholder${todos === 1 ? "" : "s"}` : "",
      notes.length ? `${notes.length} open note${notes.length === 1 ? "" : "s"} for review` : "",
    ].filter(Boolean);
    out.push({ level: "warning", message: `unverified${bits.length ? ` (${bits.join(", ")})` : ""}` });
  }
  return out;
}
