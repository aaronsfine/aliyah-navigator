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
  // L1: fictional letters for the real catalog (content/letters), one per entry.
  {
    name: "real catalog: btl_debt_balance_notice",
    expect: "btl_debt_balance_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
לכבוד: פלוני בדיקה, ת"ז AB-12-CD-34
הנדון: הודעה על יתרת חוב
לפי רישומינו קיים חוב בדמי ביטוח על שמך.`,
  },
  {
    name: "real catalog: btl_payment_demand",
    expect: "btl_payment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
הביטוח הלאומי
לכבוד: אלמוני בדיקה, ת"ז XY-98-ZW
הנדון: דרישת תשלום
טרם הוסדר חוב בדמי ביטוח, כולל קנסות והפרשי הצמדה.`,
  },
  {
    name: "real catalog: btl_debt_reminder",
    expect: "btl_debt_reminder",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
לכבוד: פלונית בדיקה, ת"ז QQ-11-RR
הנדון: תזכורת
עדיין קיימת יתרת חוב בדמי ביטוח.`,
  },
  {
    name: "real catalog: btl_benefit_claim_decision",
    expect: "btl_benefit_claim_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
לכבוד: פלוני בדיקה, ת"ז MN-45-OP
פקיד התביעות החליט: תביעתך לקצבת ילדים אושרה.
אם אינך מסכים, ועדת התביעות יכולה לבחון אותה שוב.`,
  },
  {
    name: "real catalog: btl_overpaid_benefit_repayment",
    expect: "btl_overpaid_benefit_repayment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
הביטוח הלאומי
לכבוד: אלמונית בדיקה, ת"ז KL-77-MN
הנדון: חוב בקצבאות
נמצא תשלום יתר של קצבה ששולמה לך בטעות.`,
  },
  {
    name: "real catalog: arnona_bill",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - אגף הגבייה
הודעת תשלום ארנונה כללית לתקופת בדיקה
לכבוד: פלוני בדיקה, ת"ז AB12-CD34
נכס: רחוב הבדיקה 0, שטח בדיקה
ניתן להגיש השגה כמפורט בגב ההודעה.`,
  },
  {
    name: "real catalog: arnona_oleh_discount_decision",
    expect: "arnona_oleh_discount_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הנדון: הנחה בארנונה
לכבוד: אלמונית בדיקה, ת"ז XY-00-ZZ
בקשתך התקבלה על סמך תעודת עולה שצורפה.`,
  },
  {
    name: "real catalog: arnona_first_demand",
    expect: "arnona_first_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת הגבייה
מכתב דרישה ראשון
לכבוד: פלוני בדיקה, ת"ז 9Q9Q-9Q9Q
נמצא חוב ארנונה פתוח בנכס בדיקה.`,
  },
  {
    name: "real catalog: arnona_demand_immediate",
    expect: "arnona_demand_immediate",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת הגבייה
דרישה לתשלום מיידי
לכבוד: פלוני בדיקה, ת"ז K1-L2-M3
חוב ארנונה בנכס בדיקה טרם שולם לפי פקודת המסים.`,
  },
  {
    name: "real catalog near-miss: a private company's payment demand (no official sender)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת בדיקה בע"מ
הנדון: דרישת תשלום
לכבוד: פלוני בדיקה, ת"ז ZZ-ZZ-ZZ`,
  },
  // L1 near-misses and overlaps (review round 1): other city charges, other discounts, other
  // Bituach Leumi letters, and the order rules between related letters.
  {
    name: "real near-miss: a city parking fine (not arnona)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום קנס
דוח חניה מספר AB-12
לכבוד: פלוני בדיקה`,
  },
  {
    name: "real near-miss: a city water bill (not arnona)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום
צריכת מים לתקופת בדיקה`,
  },
  {
    name: "real near-miss: a betterment levy debt (not arnona)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת הגבייה
דרישה לתשלום חוב
היטל השבחה בנכס בדיקה`,
  },
  {
    name: "real near-miss: an arnona discount for disability (not the oleh discount)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הנחה בארנונה
בקשתך להנחה לנכים אושרה. ת"ז QQ-QQ`,
  },
  {
    name: "real near-miss: a Bituach Leumi reminder to send claim documents",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
תזכורת
טרם התקבלו המסמכים לתביעתך. נבקשך להמציא מסמכים חסרים.`,
  },
  {
    name: "real near-miss: a Bituach Leumi request for missing claim documents",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
פקיד התביעות
נבקשך להמציא מסמכים חסרים לתביעתך`,
  },
  {
    name: "real near-miss: the Tax Authority's advance-payment booklet",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס הכנסה
פנקס מקדמות
עבור: פלוני בדיקה`,
  },
  {
    name: "real near-miss: a decision with no arnona discount",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הנחה בארנונה
היעדר הנחה: הבקשה לא אושרה. תעודת עולה`,
  },
  {
    name: "real overlap: an arnona bill that says to pay at once stays the bill",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום ארנונה כללית
יש לשלם מיד את יתרת החוב`,
  },
  {
    name: "real overlap: a reminder that mentions a coming demand is read as the demand",
    expect: "btl_payment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
תזכורת
יתרת חוב בדמי ביטוח, לפני משלוח דרישת תשלום`,
  },
  {
    name: "real near-miss: an arnona discount for a lone soldier (not olim)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הנחה בארנונה
חייל בודד: ההנחה ניתנה. ת"ז RR-RR`,
  },
  {
    name: "real near-miss: the claims officer asks for documents (no decision)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
פקיד התביעות
נא לשלוח את המסמכים הבאים כדי שנוכל לטפל בבקשתך`,
  },
  {
    name: "real overlap: a combined water and arnona bill heading without the word arnona alone",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום
חיובי מים וארנונה לתקופת בדיקה`,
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
