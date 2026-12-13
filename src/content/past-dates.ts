// Finds dates in an item's reader-facing text that are earlier than today, so stale text
// ("the relief runs until 30 September 2026") is noticed when the date passes. A date the item
// lists in historical_dates is meant to be in the past (a rule's start, a page's update date)
// and is not reported. Sources, review notes, fact_sources and rules (applies_if, when) are not
// scanned: they are records and logic, not text the reader is told.

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const M = `(${MONTHS.join("|")})`;
// "2026-09-30", "30 September 2026", "September 30, 2026", "September 2026".
const DATE_RE = new RegExp(`\\b(\\d{4})-(\\d{2})-(\\d{2})\\b|\\b(\\d{1,2}) ${M} (\\d{4})\\b|\\b${M} (\\d{1,2}),? (\\d{4})\\b|\\b${M} (\\d{4})\\b`, "g");

const SKIP_KEYS = new Set(["sources", "notes_for_review", "fact_sources", "historical_dates", "applies_if", "when", "show_if", "last_verified", "verified_by", "id"]);

const pad = (n: number) => String(n).padStart(2, "0");
const lastDayOfMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

export interface FoundDate {
  /** The date as written. */
  text: string;
  /** Where it is, e.g. "notes_if[1].text.en". */
  path: string;
  /** The last day the written date covers (a month means its last day), YYYY-MM-DD. */
  lastDay: string;
}

/** Every date written in a string. */
export function datesIn(s: string): Omit<FoundDate, "path">[] {
  const out: Omit<FoundDate, "path">[] = [];
  for (const m of s.matchAll(DATE_RE)) {
    let y: number, mo: number, d: number;
    if (m[1]) [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    else if (m[4]) [y, mo, d] = [Number(m[6]), MONTHS.indexOf(m[5]!) + 1, Number(m[4])];
    else if (m[7]) [y, mo, d] = [Number(m[9]), MONTHS.indexOf(m[7]!) + 1, Number(m[8])];
    else {
      [y, mo] = [Number(m[11]), MONTHS.indexOf(m[10]!) + 1];
      d = lastDayOfMonth(y, mo);
    }
    out.push({ text: m[0], lastDay: `${y}-${pad(mo)}-${pad(d)}` });
  }
  return out;
}

/** Every date in an item's reader-facing text. */
export function datesInItem(item: unknown): FoundDate[] {
  const out: FoundDate[] = [];
  const walk = (v: unknown, path: string) => {
    if (typeof v === "string") for (const d of datesIn(v)) out.push({ ...d, path });
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) if (!SKIP_KEYS.has(k)) walk(x, path ? `${path}.${k}` : k);
    }
  };
  walk(item, "");
  return out;
}

export interface PastDateProblem {
  message: string;
}

/**
 * Dates earlier than today that the item does not list in historical_dates, and listed dates
 * that no longer appear in its text.
 */
export function pastDateProblems(item: { historical_dates?: (string | { date: string; expires: true })[] }, today: string): PastDateProblem[] {
  const entries = item.historical_dates ?? [];
  // Expiry dates are recorded but not excused: they still warn once passed (owner decision 2026-12-13).
  const listed = new Set(entries.filter((h): h is string => typeof h === "string"));
  const expiring = new Set(entries.flatMap((h) => (typeof h === "string" ? [] : [h.date])));
  const found = datesInItem(item);
  const problems: PastDateProblem[] = [];
  for (const d of found) {
    if (d.lastDay < today && expiring.has(d.text)) {
      problems.push({
        message: `${d.path} mentions ${d.text}, an end date listed in historical_dates that has now passed (${today}): update the text`,
      });
    } else if (d.lastDay < today && !listed.has(d.text)) {
      problems.push({
        message: `${d.path} mentions ${d.text}, which is before today (${today}): update the text, or list the date in historical_dates if it is meant to be in the past`,
      });
    }
  }
  const written = new Set(found.map((d) => d.text));
  for (const h of [...listed, ...expiring]) {
    if (!written.has(h)) problems.push({ message: `historical_dates lists "${h}", which is not in the text` });
  }
  return problems;
}
