// Synthetic letters for the matcher (L-test). TEST FIXTURES ONLY: never shown to readers and never
// bundled into the app. Every letter is fictional: made-up names, ID numbers in a format no real
// Israeli ID has (letters mixed in), and "TEST" in its header. `expect` names the one catalog entry
// the letter must match, or null for a near-miss that must match none.

export interface LetterFixture {
  name: string;
  /** The one catalog entry it must match, or null: it must match no entry with confidence. */
  expect: string | null;
  /** "synthetic": tests/letters/fixtures/synthetic-catalog.ts; "real": content/letters. */
  catalog: "synthetic" | "real";
  text: string;
}

export const LETTER_FIXTURES: LetterFixture[] = [
  {
    name: "payment demand, full letter",
    expect: "fake_payment_demand",
    catalog: "synthetic",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לבדיקה לאומית
טופס BD-901
לכבוד: פלוני בדיקה, ת"ז 12AB-34CD
הנדון: דרישת תשלום בדיקה
נמצא כי קיים חוב בדיקה פתוח על שמך.`,
  },
  {
    name: "payment reminder (a near relative of the demand)",
    expect: "fake_payment_reminder",
    catalog: "synthetic",
    text: `TEST
המוסד לבדיקה לאומית
הנדון: תזכורת בדיקה
לפני דרישת תשלום בדיקה, נבקש לסגור חוב בדיקה פתוח. ת"ז XX-000-YY`,
  },
  {
    name: "court claim, with niqqud and a maqaf",
    expect: "fake_court_claim",
    catalog: "synthetic",
    text: `TEST
בֵּית־מִשְׁפָּט בדיקה
כְּתַב תְּבִיעָה בדיקה
נתבעת: אלמונית בדיקה, ת"ז AB12CD34
מצורפת הזמנה לדיון בדיקה.`,
  },
  {
    name: "municipal assessment, OCR-like noise and final-letter mix-ups",
    expect: "fake_tax_assessment",
    catalog: "synthetic",
    text: `TEST | עירית   בדיקה ||
.. בהודעת שומה בדיקה ,, טופס sh-42
משלם: פלוני בדיקה ת"ז 9Z9Z9Z9Z`,
  },
  {
    name: "court claim with only the sender and heading (medium confidence)",
    expect: "fake_court_claim",
    catalog: "synthetic",
    text: `TEST
בית משפט בדיקה
כתב תביעה בדיקה
נתבע: פלוני בדיקה, ת"ז K1-K2-K3`,
  },
  // Near-misses: none may match with confidence.
  {
    name: "a lawyer's letter that says מכתב תביעה (the court claim's heading, with a prefix)",
    expect: null,
    catalog: "synthetic",
    text: `TEST
משרד עורכי דין בדיקה
מכתב תביעה בדיקה לפני הגשה לבית משפט בדיקה. ת"ז QQ-11-QQ`,
  },
  {
    name: "a municipal assessment whose objection was received (excluded phrase)",
    expect: null,
    catalog: "synthetic",
    text: `TEST
עיריית בדיקה
הודעת שומה בדיקה: השגה בדיקה התקבלה ותיבחן. ת"ז 00X00X00`,
  },
  {
    name: "the right sender with an unknown heading",
    expect: null,
    catalog: "synthetic",
    text: `TEST
המוסד לבדיקה לאומית
הנדון: אישור בדיקה על תשלום. ת"ז ZZ-ZZ`,
  },
  {
    name: "a heading with no sender (letterhead did not scan): low confidence only",
    expect: null,
    catalog: "synthetic",
    text: `TEST
הנדון: דרישת תשלום בדיקה`,
  },
  { name: "English text", expect: null, catalog: "synthetic", text: "TEST This is a fictional letter in English about a payment." },
  { name: "empty text", expect: null, catalog: "synthetic", text: "" },
];
