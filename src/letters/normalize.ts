// Text normalization for matching letters (pasted text or OCR output) against catalog markers.
// Pure. Hebrew: maqaf, paseq and sof pasuq separate words; niqqud and cantillation marks are
// removed; final letters become regular letters (OCR often confuses them); geresh, gershayim and
// quotes are dropped; everything else that is not a letter or digit becomes a space, and runs of
// spaces collapse.

const FINALS: Record<string, string> = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };

export function normalizeLetterText(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[־׀׃]/g, " ") // maqaf, paseq, sof pasuq
    .replace(/[֑-ׇ]/g, "") // niqqud and cantillation
    .replace(/[ךםןףץ]/g, (c) => FINALS[c]!)
    .replace(/["'׳״‘’“”]/g, "") // quotes, geresh, gershayim
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}


/**
 * True if the phrase appears in the normalized text as whole words, exactly. No Hebrew prefix is
 * added: an optional prefix makes "מכתב" (a letter) contain "כתב" (as in a court claim), so a
 * marker lists each prefixed form it needs as printed (e.g. both "הודעה" and "בהודעה").
 */
export function containsPhrase(normalizedText: string, phrase: string): boolean {
  const p = normalizeLetterText(phrase);
  if (!p) return false;
  return ` ${normalizedText} `.includes(` ${p} `);
}
