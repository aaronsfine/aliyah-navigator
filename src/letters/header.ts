// Splits a letter's text (pasted, or from OCR) into its header and its body (owner decision
// 2026-12-13, option (a)): a sender's name and a letter's title count only in the header, so a
// letter that cites another letter in its body ("further to the payment demand ...") is not read as
// that letter. Pure.
//
// The header is:
// - the top lines: from the first line down to the first line that reads as the body (a greeting
//   such as "שלום רב" or "א.ג.נ.", a sentence: 3 or more words ending in a period (not on a
//   recipient or party line), or 6 or more ending in a comma, a line of more than 20 words, or the
//   first of two lines that run on into each other: 6+ words each, no closing punctuation or digits,
//   the second not a party, "field: value" or catalog-title line), at most 10 lines, and ending with the
//   subject line if one comes first;
// - the subject line ("הנדון", or "בנדון:" with a colon) among the top lines or right after the
//   greeting that ends them, with the next line when the subject word stands alone on its line.
// A title counts only at the start of a header line or of a part of one (after " - ", "|" or ":",
// or after the subject word), after at most a few title openers such as "הודעה על" or "זימון"
// (src/letters/match.ts), so a title cited mid-sentence never counts. Party words other than
// "לכבוד", "לידי" and "העתק" mark a party line only with a colon ("החייב: ...", not "החייב קיבל ..."). A line of 3+ words ending
// in a colon introduces a list and is body.
// Party lines of up to 10 words may end in a period ("לכבוד פלוני, רח' ... 3, עיר.").
// A sender's name counts only on header lines that don't address or name someone else: "לכבוד",
// "אל", "העתק" and party lines ("הזוכה:", "החייב:", "המחזיק:", ...) name the recipient or a party,
// so a city named as the third party or creditor is not the letter's sender.
// Text pasted as one long line has no line structure: its first 15 words are the top lines, and the
// subject is the 12 words after the subject word.

import { normalizeLetterText } from "./normalize";

export interface LetterParts {
  /** Normalized header text (top lines and subject line). */
  header: string;
  /** The header without the lines that address or name someone else (where a sender can be). */
  senderArea: string;
  /** Normalized text of everything else. */
  body: string;
  /** Normalized text of the whole letter. */
  all: string;
  /**
   * Where a title can be: each header line's parts (split at " - ", "|" and ":"), normalized, with
   * the subject word taken off the subject line. A title counts only at the start of one of these.
   */
  titleStarts: string[];
  /** One long pasted line: titles count anywhere in its header words. */
  flat: boolean;
}

const TOP_MAX_LINES = 10;
const FLAT_TOP_WORDS = 15;
const FLAT_SUBJECT_WORDS = 12;

const SUBJECT_WORDS = new Set(["הנדון", "בנדון", "נדון", "הנידון", "בנידון"].map(normalizeLetterText));
/** These open a subject line on their own; the others ("בנדון זה" is also "in this matter") need a colon. */
const SUBJECT_ALONE = new Set(["הנדון", "הנידון"].map(normalizeLetterText));

/** Greetings that open a letter's body ("א.ג.נ." normalizes to "א ג נ"; "אגנ" when OCR drops the dots). */
const GREETINGS = [
  "שלום רב",
  "שלום",
  "א.ג.נ",
  "ג.נ",
  "אגנ",
  "אדון נכבד",
  "אדוני הנכבד",
  "אדוני",
  "גברת נכבדה",
  "גבירתי",
  "לקוח יקר",
  "לקוחה יקרה",
  "לקוחות יקרים",
  "מבוטח יקר",
  "מבוטחת יקרה",
  "תושב יקר",
  "תושבת יקרה",
  "תושבים יקרים",
  "חייב נכבד",
  "נישום נכבד",
  "dear",
].map(normalizeLetterText);

const words = (normalized: string): string[] => (normalized ? normalized.split(" ") : []);

function isGreeting(n: string): boolean {
  return GREETINGS.some((g) => n === g || n.startsWith(`${g} `));
}

/** Header lines that name the recipient or a party, not the sender (normalized first words). */
const OTHER_PARTY = [
  "לכבוד", "אל", "לידי", "העתק", "העתקים", "המחזיק", "המחזיקה", "הצד השלישי", "צד שלישי",
  "הזוכה", "הזוכים", "החייב", "החייבת", "החייבים", "התובע", "התובעת", "התובעים", "הנתבע",
  "הנתבעת", "הנתבעים", "המבקש", "המבקשת", "המשיב", "המשיבה", "הנישום", "הנישומה", "המבוטח",
  "המבוטחת", "הלקוח", "הלקוחה", "בעל החשבון", "בעלת החשבון", "המען", "כתובת", "נמען",
].map(normalizeLetterText);

/** Words that show a line refers back to another letter rather than naming this one. */
const CITING = new Set(
  ["ששלחנו", "שנשלח", "שנשלחה", "שנשלחו", "שקיבלת", "שקיבלתם", "בוטל", "בוטלה", "בוטלו", "מבוטל", "מבוטלת", "בטעות", "שולם", "שולמה"].map(normalizeLetterText),
);

/** These address someone whatever follows; the others ("החייב", "המבוטח", "אל") only with a colon. */
const ADDRESSING = new Set(["לכבוד", "לידי", "העתק", "העתקים"].map(normalizeLetterText));

/** "אל" before an addressee ("אל עיריית ...", "אל המוסד ..."), not "אל תשלם" (don't pay). */
const ADDRESSEE_WORDS = new Set(
  ["עיריית", "עירית", "המוסד", "מוסד", "לשכת", "רשות", "הרשות", "בנק", "בית", "משרד", "המועצה", "מועצה", "תאגיד", "חברת", "מר", "גב", "גברת", "פקיד", "מנהל", "הלשכה", "אגף"].map(normalizeLetterText),
);

function namesOtherParty(n: string, raw?: string): boolean {
  const w = words(n);
  if (ADDRESSING.has(w[0] ?? "")) return true;
  if (w[0] === normalizeLetterText("אל") && ADDRESSEE_WORDS.has(w[1] ?? "")) return true;
  const g = OTHER_PARTY.find((p) => n === p || n.startsWith(`${p} `));
  return !!g && (raw === undefined || /^[^:]{0,30}:/.test(raw.trim()));
}

function isSubject(n: string, raw?: string): boolean {
  const first = words(n)[0] ?? "";
  if (SUBJECT_ALONE.has(first)) return true;
  return SUBJECT_WORDS.has(first) && (raw === undefined || /^[^\s:]+\s*:/.test(raw.trim()));
}

/** True if the normalized line is a catalog title with at most a few more words (6; 3 after a one-word title). */
function isTitleLine(n: string, titles: readonly string[]): boolean {
  return titles.some((t) => (n === t || n.startsWith(`${t} `)) && words(n).length - words(t).length <= (words(t).length > 1 ? 6 : 3));
}

/** A line that reads as running text, not a letterhead or title line. Party lines ("לכבוד ...") may end in a period. */
function isBodyLine(raw: string, n: string): boolean {
  const count = words(n).length;
  const end = raw.trim();
  if (isGreeting(n) || count > 20) return true;
  if (namesOtherParty(n, raw) && count <= 10) return false;
  // "להלן המכתבים שנשלחו אליך:" introduces a list in the body.
  if (count >= 3 && /:\s*$/.test(end)) return true;
  return (count >= 3 && /\.\s*$/.test(end)) || (count >= 6 && /,\s*$/.test(end));
}

/**
 * A paragraph wrapped over several lines (OCR, text copied from a PDF): two lines in a row of 6 or
 * more words each, neither ending in punctuation, the second not a subject, party or "field: value"
 * line. The body starts there, even though no single line looks like running text. (A title line
 * followed directly by a sentence that ends on its own line is not caught: the title stays header.)
 */
function startsWrappedParagraph(lines: readonly { raw: string; n: string }[], i: number, titles: readonly string[]): boolean {
  const runsOn = (l: { raw: string; n: string } | undefined): boolean =>
    !!l && words(l.n).length >= 6 && !/[.,:;!?]\s*$/.test(l.raw.trim()) && !/\d/.test(l.raw);
  const next = lines[i + 1];
  if (!runsOn(lines[i]) || !runsOn(next)) return false;
  // A title line ("התראה לפני ביצוע ..." then the text) is not the start of a paragraph.
  if (titles.includes(lines[i]!.n)) return false;
  const n = next!.n;
  // A new title line (a catalog title and at most 6 more words, 3 after a one-word title such as
  // "אזהרה"), a subject, party or "field: value" line is not the rest of a sentence.
  return !isSubject(n, next!.raw) && !namesOtherParty(n, next!.raw) && !next!.raw.includes(":") && !isTitleLine(n, titles);
}

/** `titles`: the catalog's titles, so a title line right after a long letterhead line isn't read as wrapped text. */
export function splitLetter(text: string, titles: readonly string[] = []): LetterParts {
  const normTitles = titles.map(normalizeLetterText).filter(Boolean);
  const lines = text
    .split(/\r?\n/)
    .map((raw) => ({ raw, n: normalizeLetterText(raw) }))
    .filter((l) => l.n);
  const all = lines.map((l) => l.n).join(" ");
  const inHeader = new Set<number>();

  // One long line (or two): no line structure to go by.
  const flat = lines.length <= 2 && words(all).length > 2 * FLAT_TOP_WORDS;
  if (flat) {
    const w = words(all);
    // A greeting ends the top words ("עיריית בדיקה שלום רב מכתב דרישה ששלחנו ...").
    const greet = w.findIndex((_, k) => k > 0 && GREETINGS.some((g) => ` ${w.slice(k).join(" ")} `.startsWith(` ${g} `)));
    const topEnd = greet > 0 ? Math.min(greet, FLAT_TOP_WORDS) : FLAT_TOP_WORDS;
    const top = w.slice(0, topEnd);
    const at = w.findIndex((x) => SUBJECT_ALONE.has(x));
    // The subject only before a greeting (or right after one); a subject word deep in the text is prose.
    const subjectOk = at >= 0 && (greet < 0 || at <= greet + 3);
    const sub = subjectOk ? w.slice(at + 1, at + 1 + FLAT_SUBJECT_WORDS) : [];
    const inHead = new Set<number>([...top.keys()]);
    if (subjectOk) for (let k = at; k < at + 1 + FLAT_SUBJECT_WORDS && k < w.length; k++) inHead.add(k);
    const header = w.filter((_, k) => inHead.has(k)).join(" ");
    return { header, senderArea: header, body: w.filter((_, k) => !inHead.has(k)).join(" "), all, titleStarts: [top.join(" "), sub.join(" ")].filter(Boolean), flat: true };
  }

  let stop = lines.length; // the first line of the body
  for (let i = 0; i < lines.length && i < TOP_MAX_LINES; i++) {
    const l = lines[i]!;
    if (isSubject(l.n, l.raw)) {
      inHeader.add(i);
      stop = i + 1;
      break;
    }
    if (isBodyLine(l.raw, l.n) || startsWrappedParagraph(lines, i, normTitles)) {
      stop = i;
      break;
    }
    inHeader.add(i);
    stop = i + 1;
  }
  // The subject line: in the top lines, or right after the greeting that ends them ("שלום רב, /
  // הנדון: ..."); a subject word further down is part of the body.
  const last = stop < lines.length && isGreeting(lines[stop]!.n) ? stop + 1 : stop - 1;
  const s = lines.findIndex((l, i) => i <= last && isSubject(l.n, l.raw));
  if (s >= 0) {
    inHeader.add(s);
    // "הנדון:" alone on its line: the subject is on the next line.
    if (words(lines[s]!.n).length === 1 && s + 1 < lines.length) inHeader.add(s + 1);
  }
  const header = lines.filter((_, i) => inHeader.has(i));
  const body = lines.filter((_, i) => !inHeader.has(i)).map((l) => l.n);
  const titleStarts = lines.flatMap((l, i) => {
    if (!inHeader.has(i)) return [];
    const parts = l.raw.split(/\s+[-–—|]\s+|:/).map(normalizeLetterText).filter(Boolean);
    // On a recipient or party line the first part names the party, not a title ("לכבוד פלוני -
    // ..."); a part after it may still be one ("העתק: צו לעיקול נכסים ...").
    if (namesOtherParty(l.n, l.raw)) parts.shift();
    // Take the subject word off the subject line's first part.
    if (i === s && parts[0] && SUBJECT_WORDS.has(words(parts[0])[0]!)) parts[0] = words(parts[0]).slice(1).join(" ");
    // A part that refers back to a letter ("מכתב דרישה ששלחנו", "... שנשלחה אליך בטעות", "... בוטלה")
    // cites that letter; it isn't this letter's title.
    return parts.filter((p) => p && !words(p).some((x) => CITING.has(x)));
  });
  return {
    header: header.map((l) => l.n).join(" "),
    senderArea: header.filter((l) => !namesOtherParty(l.n, l.raw)).map((l) => l.n).join(" "),
    body: body.join(" "),
    all,
    titleStarts,
    flat: false,
  };
}
