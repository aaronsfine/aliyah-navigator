// The neutral verification label: "Based on N sources · last checked DATE", plus what the
// details view lists. N counts publishers, not pages: two pages from one organization are one
// source (CLAUDE.md, verification rules).

import type { NoteForReview, Source, Verification } from "../content/types";
import { formatDate } from "./format";

export interface VerificationView {
  /** Distinct publishers. */
  sourceCount: number;
  pageCount: number;
  /** last_verified if a person checked it, otherwise the latest date a source was fetched. */
  lastChecked: string | null;
  label: string;
  /** One calm sentence on what the level means. */
  levelText: string;
  sources: Source[];
  notes: NoteForReview[];
  /** Some review note records sources that disagree. */
  hasConflict: boolean;
  /** Sources disagree on the timing (the date shown is the earliest unless a rule settled it). */
  timingDiffers: boolean;
}

const LEVEL_TEXT: Record<Verification["verification"], string> = {
  unverified: "Not every fact here is confirmed by two independent sources yet. The Source notes say what is still open.",
  source_checked: "Each fact here was checked against at least two independent sources, including an official Hebrew page or the law.",
  human_verified: "Each fact here was checked by a person.",
};

/**
 * Review notes that record sources disagreeing (the content's wording: "sources disagree",
 * "conflict", "differs"). Notes with several values are not always conflicts: many list
 * single-source facts.
 */
const CONFLICT_RE = /\b(disagree|conflicts?|differs?|law vs)\b/i;

export function verificationView(v: Verification): VerificationView {
  const publishers = new Set(v.sources.map((s) => s.publisher));
  const fetched = v.sources.map((s) => s.fetched).sort();
  const lastChecked = v.last_verified ?? fetched[fetched.length - 1] ?? null;
  const n = publishers.size;
  const label =
    n === 0
      ? "No sources yet"
      : `Based on ${n} source${n === 1 ? "" : "s"}${lastChecked ? ` · last checked ${formatDate(lastChecked)}` : ""}`;
  const notes = v.notes_for_review ?? [];
  return {
    sourceCount: n,
    pageCount: v.sources.length,
    lastChecked,
    label,
    levelText: LEVEL_TEXT[v.verification],
    sources: [...v.sources].sort((a, b) => a.publisher.localeCompare(b.publisher) || a.title.localeCompare(b.title)),
    notes,
    hasConflict: notes.some((n) => CONFLICT_RE.test(n.issue)),
    timingDiffers: notes.some((n) => n.fact === "timing" && CONFLICT_RE.test(n.issue)),
  };
}

const FACT_NAMES: Record<string, string> = {
  applies_if: "Who this applies to",
  timing: "Timing",
  cost: "Cost",
  where: "Where",
  documents: "Documents",
  steps: "Steps",
  notes_if: "Notes",
  how_to_obtain: "How to get it",
  apostille_needed: "Apostille",
  translation_needed: "Translation",
};

export const factName = (fact: string): string => FACT_NAMES[fact] ?? fact;

const LANGUAGES: Record<string, string> = { he: "Hebrew", en: "English", ru: "Russian", fr: "French", es: "Spanish" };
export const languageName = (code: string): string => LANGUAGES[code] ?? code;

/** The site a source is on, e.g. "gov.il" or "kolzchut.org.il". */
export function siteOf(s: Source): string {
  try {
    return new URL(s.archived_from ?? s.url).hostname.replace(/^www\./, "");
  } catch {
    return s.publisher;
  }
}

// ------------------------------------------------------------- plain source notes (B1.1)
// The reader sees review notes as plain sentences built from their values and sources, never the
// reviewers' working text (issue), which carries internal ids and shorthand.

/** How a publisher is named to the reader. */
const PUBLISHER_NAMES: Record<string, string> = {
  knesset: "the law",
  kol_zchut: "Kol Zchut",
  nbn: "NBN",
  jewish_agency: "the Jewish Agency",
  gov_aliyah: "the Ministry of Aliyah",
  gov_population: "the Population Authority",
  gov_tax: "the Tax Authority",
  gov_transport: "the Ministry of Transport",
  gov_education: "the Ministry of Education",
  gov_health: "the Ministry of Health",
  gov_housing: "the Ministry of Construction and Housing",
  gov_labor: "the Ministry of Labor",
  gov_welfare: "the Ministry of Welfare",
  gov_justice: "the Ministry of Justice",
  gov_finance: "the Ministry of Finance",
  gov_capital_market: "the Capital Market, Insurance and Savings Authority",
  gov_isa: "the Israel Securities Authority",
  mda: "Magen David Adom",
  home_front_command: "the Home Front Command",
  btl: "Bituach Leumi",
  idf: "the IDF",
  tel_aviv_muni: "the Tel Aviv-Yafo municipality",
  jerusalem_muni: "the Jerusalem municipality",
  boi: "the Bank of Israel",
  israel_bar: "the Israel Bar",
  shivat_zion: "Shivat Zion",
  easy_aliyah: "Easy Aliyah",
  clalit: "Clalit",
  maccabi: "Maccabi",
  meuhedet: "Meuhedet",
  leumit: "Leumit",
  leumi: "Bank Leumi",
  nite: "the National Institute for Testing and Evaluation",
  yad_lolim: "Yad L'Olim",
  bluewhite_finance: "Blue & White Finance",
  gov_taasuka: "the Employment Service",
  irs: "the IRS",
  fincen: "FinCEN",
  us_congress: "US law",
  us_embassy: "the US Embassy",
  us_state: "the State Department",
  canada_ircc: "IRCC",
  canada_parliament: "Canadian law",
  gov_rabbinical_courts: "the rabbinical courts",
  itim: "ITIM",
  gov_religious_services: "the Ministry of Religious Services",
  rishon_lezion_religious_council: "the Rishon LeZion Religious Council",
};

/** True when the publisher has a reader name (a test checks every publisher in content/ has one). */
export function hasPublisherName(publisher: string): boolean {
  return Object.hasOwn(PUBLISHER_NAMES, publisher);
}

/** Publishers whose law texts are statutes, named as law itself (not "X's rules"). */
const STATUTE_PUBLISHERS = new Set(["knesset", "us_congress", "canada_parliament"]);

/** The reader's name for a source: "the law" for law text (a ministry's own rules: "the X's rules"; a Knesset record that is not law text: "the Knesset"). */
export function sourceName(s: Source): string {
  // A Knesset source that is not law text (a committee record, a research paper) is "the Knesset".
  if (s.publisher === "knesset" && s.kind !== "law") return "the Knesset";
  const name = PUBLISHER_NAMES[s.publisher] ?? s.publisher.replace(/_/g, " ");
  // A US or Canadian statute is "US law" / "Canadian law", not "US law's rules".
  // Possessive: a name ending in a plural "s" takes only an apostrophe ("the Ministry of Religious Services' rules").
  if (s.kind === "law" && !STATUTE_PUBLISHERS.has(s.publisher)) return `${name}${name.endsWith("s") ? "'" : "'s"} rules`;
  return name;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
const endStop = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);
/** "says" for one source, "say" for several or for "X's rules". */
const verb = (names: string[]) => (names.length > 1 || /rules( \(.*\))?$/.test(names[0] ?? "") ? "say" : "says");

export interface PlainNotes {
  /** One plain sentence per review note with values: [fact name, text]. */
  lines: { fact: string; text: string }[];
  /** Review notes with no values (gaps, open questions), only counted. */
  gaps: number;
}

/** The review notes of an item as plain sentences for the reader. */
export function plainSourceNotes(v: Verification): PlainNotes {
  const byId = new Map(v.sources.map((s) => [s.id, s]));
  const nameOf = (id: string) => (byId.has(id) ? sourceName(byId.get(id)!) : "one source");
  const lines: PlainNotes["lines"] = [];
  let gaps = 0;
  for (const n of v.notes_for_review ?? []) {
    const values = n.values ?? [];
    if (!values.length) {
      gaps++;
      continue;
    }
    // Sources that give the same value are named together: "Kol Zchut and the Jewish Agency say: 3 months."
    const groups: { value: string; names: string[] }[] = [];
    // Two different sources with the same reader name are told apart by the year they were last
    // updated, when the years differ ("the Ministry of Health's rules (2019)").
    const idsByName = new Map<string, Set<string>>();
    for (const x of values) idsByName.set(nameOf(x.source), (idsByName.get(nameOf(x.source)) ?? new Set()).add(x.source));
    const yearOf = (id: string) => String(byId.get(id)?.last_updated ?? "").slice(0, 4);
    const nameIn = (id: string) => {
      const name = nameOf(id);
      const ids = [...(idsByName.get(name) ?? [])];
      const years = new Set(ids.map(yearOf));
      return ids.length > 1 && years.size === ids.length && !years.has("") ? `${name} (${yearOf(id)})` : name;
    };
    for (const x of values) {
      const g = groups.find((y) => y.value === x.value) ?? groups[groups.push({ value: x.value, names: [] }) - 1]!;
      const name = nameIn(x.source);
      if (!g.names.includes(name)) g.names.push(name);
    }
    const said = groups.map((g) => `${cap(list(g.names))} ${verb(g.names)}: ${endStop(g.value)}`).join(" ");
    let text: string;
    if (values.length === 1) text = `Only ${list(groups[0]!.names)} ${verb(groups[0]!.names)}: ${endStop(values[0]!.value)} We haven't found a second source for this yet.`;
    else if (n.resolved && n.rule === "law_wins" && n.law_order === "statute_over_regulation") text = `${said} We follow the statute, which overrides the regulation.`;
    else if (n.resolved && n.rule === "law_wins") text = `${said} We follow the law.`;
    else if (n.resolved && n.rule === "newer_wins") text = `${said} We follow ${nameIn(values[0]!.source)}, the most recently updated source.`;
    else if (n.resolved && n.rule === "owner_decision") {
      text = `${said} We chose to follow ${n.follow ?? nameIn(values[0]!.source)}, ${n.reason ?? "as the content owner decided"}.`;
    }
    else text = `${said} This isn't settled yet, so check with the office before you rely on it.`;
    lines.push({ fact: factName(n.fact), text });
  }
  return { lines, gaps };
}
