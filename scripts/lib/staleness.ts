// Staleness report (S1): every source cited in content/, oldest first, with flags. Pure; the CLI
// is scripts/staleness.ts and the tests use a synthetic fixture.

import type { Source } from "../../src/content/types";

/** A source is stale when it was fetched more than this many months before today. */
export const STALE_AFTER_MONTHS = 6;

export type StaleFlag = "fetched_over_6_months_ago" | "no_last_updated";

export interface CitingItem {
  id: string;
  verification: string;
  sources?: Source[];
}

export interface SourceRow {
  url: string;
  title: string;
  publisher: string;
  /** Oldest fetch date among the items that cite this URL. */
  fetched: string;
  /** Latest last-updated date recorded for this URL, or null when none is recorded. */
  lastUpdated: string | null;
  /** Oldest last-updated date recorded (differs from lastUpdated when items disagree). */
  oldestLastUpdated: string | null;
  /** Items whose own record of this URL has no last-updated date. */
  undatedIn: string[];
  /** Ids of the tasks and documents that cite it. */
  citedBy: string[];
  flags: StaleFlag[];
}

export interface StalenessReport {
  today: string;
  /** Fetched before this date counts as stale. */
  staleBefore: string;
  rows: SourceRow[];
  /** source_checked items that rest on at least one flagged source. */
  checkedOnFlagged: { id: string; urls: string[] }[];
}

/** The same day `months` months earlier (clamped to the month's last day). */
export function monthsBefore(iso: string, months: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const total = y * 12 + (m - 1) - months;
  const year = Math.floor(total / 12);
  const month = (total % 12) + 1;
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(Math.min(d, last)).padStart(2, "0")}`;
}

/**
 * Flags are judged on each item's own record of a source: a row is flagged when any record is
 * stale or has no last-updated date, and an item is listed when its own records are.
 */
export function stalenessReport(items: CitingItem[], today: string): StalenessReport {
  const staleBefore = monthsBefore(today, STALE_AFTER_MONTHS);
  const byUrl = new Map<string, SourceRow>();
  for (const item of items) {
    for (const s of item.sources ?? []) {
      const row = byUrl.get(s.url);
      if (!row) {
        byUrl.set(s.url, {
          url: s.url, title: s.title, publisher: s.publisher, fetched: s.fetched,
          lastUpdated: s.last_updated, oldestLastUpdated: s.last_updated,
          undatedIn: s.last_updated ? [] : [item.id], citedBy: [item.id], flags: [],
        });
        continue;
      }
      if (s.fetched < row.fetched) row.fetched = s.fetched;
      if (s.last_updated && (!row.lastUpdated || s.last_updated > row.lastUpdated)) row.lastUpdated = s.last_updated;
      if (s.last_updated && (!row.oldestLastUpdated || s.last_updated < row.oldestLastUpdated)) row.oldestLastUpdated = s.last_updated;
      if (!s.last_updated && !row.undatedIn.includes(item.id)) row.undatedIn.push(item.id);
      if (!row.citedBy.includes(item.id)) row.citedBy.push(item.id);
    }
  }
  const rows = [...byUrl.values()];
  for (const r of rows) {
    if (r.fetched < staleBefore) r.flags.push("fetched_over_6_months_ago");
    if (r.undatedIn.length) r.flags.push("no_last_updated");
    r.citedBy.sort();
    r.undatedIn.sort();
  }
  // Oldest first: by fetch date, then by last-updated date (none first), then URL.
  rows.sort((a, b) => a.fetched.localeCompare(b.fetched) || (a.lastUpdated ?? "").localeCompare(b.lastUpdated ?? "") || a.url.localeCompare(b.url));

  // An item's own records: fetched before staleBefore, or no last-updated date.
  const checkedOnFlagged = items
    .filter((i) => i.verification === "source_checked")
    .map((i) => ({ id: i.id, urls: [...new Set((i.sources ?? []).filter((s) => s.fetched < staleBefore || !s.last_updated).map((s) => s.url))] }))
    .filter((x) => x.urls.length)
    .sort((a, b) => a.id.localeCompare(b.id));
  return { today, staleBefore, rows, checkedOnFlagged };
}

const FLAG_TEXT: Record<StaleFlag, string> = {
  fetched_over_6_months_ago: "fetched over 6 months ago",
  no_last_updated: "no last-updated date",
};

/** "2026-06-29", "2024-10-10 to 2026-06-29" when items disagree, plus the items with no date. */
function updatedText(x: SourceRow): string {
  const range = !x.lastUpdated ? "none" : x.oldestLastUpdated !== x.lastUpdated ? `${x.oldestLastUpdated} to ${x.lastUpdated}` : x.lastUpdated;
  return x.lastUpdated && x.undatedIn.length ? `${range}; none in ${x.undatedIn.map((i) => `\`${i}\``).join(", ")}` : range;
}

/** Markdown for docs/staleness.md. */
export function stalenessMarkdown(r: StalenessReport): string {
  const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");
  const count = (f: StaleFlag) => r.rows.filter((x) => x.flags.includes(f)).length;
  const out = [
    "# Source staleness report",
    "",
    `Generated by \`npm run staleness\` on ${r.today}. Do not edit by hand.`,
    "",
    `- Sources: ${r.rows.length} (one row per URL, oldest fetch first).`,
    `- Fetched over ${STALE_AFTER_MONTHS} months ago (before ${r.staleBefore}): ${count("fetched_over_6_months_ago")}.`,
    `- No last-updated date recorded: ${count("no_last_updated")}.`,
    `- \`source_checked\` items resting on a flagged source: ${r.checkedOnFlagged.length}.`,
    "",
    "## `source_checked` items resting on a flagged source",
    "",
    ...(r.checkedOnFlagged.length ? r.checkedOnFlagged.map((c) => `- \`${c.id}\`: ${c.urls.map((u) => `<${u}>`).join(", ")}`) : ["None."]),
    "",
    "## Sources, oldest first",
    "",
    "| Fetched | Last updated | Flags | Publisher | Source | Cited by |",
    "|---|---|---|---|---|---|",
    ...r.rows.map(
      (x) =>
        `| ${x.fetched} | ${updatedText(x)} | ${x.flags.map((f) => FLAG_TEXT[f]).join("; ") || "ok"} | ${cell(x.publisher)} | [${cell(x.title)}](<${x.url}>) | ${x.citedBy.map((i) => `\`${i}\``).join(", ")} |`,
    ),
    "",
  ];
  return out.join("\n");
}

/** Short terminal summary: the counts, then the flagged sources oldest first (at most `limit`). */
export function stalenessSummary(r: StalenessReport, limit = 20): string {
  const flagged = r.rows.filter((x) => x.flags.length);
  const lines = [
    `${r.rows.length} sources; ${flagged.length} flagged (fetched before ${r.staleBefore} or no last-updated date).`,
    `source_checked items on a flagged source: ${r.checkedOnFlagged.length ? r.checkedOnFlagged.map((c) => c.id).join(", ") : "none"}.`,
    ...flagged.slice(0, limit).map((x) => `  ${x.fetched}  ${(x.oldestLastUpdated ?? "none").padEnd(10)}  ${x.flags.map((f) => FLAG_TEXT[f]).join("; ")}  ${x.url}`),
  ];
  if (flagged.length > limit) lines.push(`  ... and ${flagged.length - limit} more: see docs/staleness.md`);
  return lines.join("\n");
}
