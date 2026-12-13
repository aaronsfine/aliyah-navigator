// Synthetic letters for the matcher (L-test). TEST FIXTURES ONLY: never shown to readers and never
// bundled into the app. Every letter is fictional: made-up names, ID numbers in a format no real
// Israeli ID has (letters mixed in), and "TEST" in its header. `expect` names the one catalog entry
// the letter must match, or null for a near-miss that must match none.

export interface LetterFixture {
  name: string;
  /** The one catalog entry it must match, or null: no single answer. */
  expect: string | null;
  /** With expect null: the entries that fit equally well (the reader picks); absent: none may fit. */
  candidates?: string[];
  /** With expect: other entries that also fit, with less confidence (shown as alternatives). */
  alsoFits?: string[];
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
    name: "header rule: a Bituach Leumi decision whose only marker is in the body (reader picks)",
    expect: null,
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
    name: "real overlap: a city parking fine is a parking ticket, not arnona",
    expect: "municipal_parking_ticket",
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
    name: "title rule: a reminder that mentions a coming demand (the demand's title is mid-line, not a title)",
    expect: null,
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
  // L2: fictional letters for the real catalog, with near-misses.
  {
    name: "real catalog: water_disconnection_warning",
    expect: "water_disconnection_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים והביוב "מי בדיקה" בע"מ
התראה לפני ביצוע פעולת ניתוק אספקת מים
WARNING TEST
לכבוד: פלוני בדיקה, ת"ז AB-12-CD
לפי הרישומים שבידינו טרם שולם החוב לנכס בדיקה. החוב השוטף עומד על סכום בדיקה.
בכוונתנו להעביר בקשה למנהל הרשות לאישור ביצוע פעולת ניתוק אספקת מים בנכסך.
ניתן לפנות אלינו בתוך 21 ימים. נבקש את הסכמתך ליידוע המחלקה לשירותים חברתיים.`,
  },
  {
    name: "real catalog: water_disconnection_decision (caption in the header, decision words in the body)",
    expect: "water_disconnection_decision",
    catalog: "real",
    text: `TEST
התאגיד - מי בדיקה
התראה לפני ביצוע פעולת ניתוק אספקת מים
לכבוד: אלמונית בדיקה, ת"ז XY-00-ZZ
הרינו להודיעך כי ביום בדיקה החליט מנהל הרשות לקבל את המלצת הוועדה המייעצת בעניינך ולאשר ניתוק אספקת המים בנכסך.
אתה רשאי לעתור לבית המשפט הגבוה לצדק.`,
  },
  {
    name: "real catalog: water_bill",
    expect: "water_bill",
    catalog: "real",
    text: `TEST
תאגיד המים מי בדיקה
חשבון תקופתי לתקופת החיוב בדיקה
צרכן: פלוני בדיקה, מספר צרכן AB-77-CD
צריכת מים בתקופה: בדיקה מ"ק. קריאת מד נוכחית: בדיקה.
המועד האחרון לתשלום: בדיקה. ניתן לבקש בירור החשבון ולהתלונן לרשות הממשלתית למים ולביוב.`,
  },
  {
    name: "real catalog: arnona_objection_answer",
    expect: "arnona_objection_answer",
    catalog: "real",
    text: `TEST
עיריית בדיקה - מנהל הארנונה
הנדון: תשובת מנהל הארנונה להשגה
לכבוד: פלוני בדיקה, ת"ז QQ-12-RR
השגתך בעניין חיוב הארנונה לנכס בדיקה נבחנה ונדחתה.
אם אינך מסכים, ניתן להגיש ערר לוועדת הערר בתוך 30 ימים.`,
  },
  {
    name: "real catalog: salary_certificate_form_106",
    expect: "salary_certificate_form_106",
    catalog: "real",
    text: `TEST
שם המעביד: חברת בדיקה בע"מ, תיק ניכויים XX-11-YY
טופס 106 לשנת המס בדיקה
אישור על פי תקנות מס הכנסה - ניכוי ממשכורת
עובד: אלמוני בדיקה, ת"ז AA-BB-CC`,
  },
  {
    name: "real near-miss: water: warning for a non-home property (Form 7)",
    expect: null,
    catalog: "real",
    text: `TEST
תאגיד המים מי בדיקה
התראה לפני ביצוע פעולת ניתוק אספקת מים
טרם שילמת בעד שירותי מים לנכס העסק בדיקה. אתה רשאי לפנות לחברה בתוך 21 ימים.
התראה נוספת לא תישלח!`,
  },
  {
    name: "real near-miss: water: general manager's notice (Form 6)",
    expect: null,
    catalog: "real",
    text: `TEST
תאגיד המים מי בדיקה
הודעת המנהל הכללי לפי כללי תאגידי מים וביוב
החלטתי להעביר בעניינך בקשה למנהל הרשות לקבלת אישור לביצוע ניתוק אספקת המים בנכסך.
ניתן לפנות אל הוועדה המייעצת.`,
  },
  {
    name: "real near-miss: water: notice left on the door after a cut-off (Form 9)",
    expect: null,
    catalog: "real",
    text: `TEST
תאגיד המים מי בדיקה
התראה לפני ביצוע פעולת ניתוק אספקת מים
ביום בדיקה ביצענו בנכס זה פעולת ניתוק אספקת מים. חיברנו את הנכס לתקופה זמנית.
התראה נוספת לא תישלח!`,
  },
  {
    name: "real near-miss: water: bill review results",
    expect: null,
    catalog: "real",
    text: `TEST
תאגיד המים מי בדיקה
הנדון: תוצאות הבירור של החשבון התקופתי
בדקנו את מד המים ואת צריכת המים בנכס בדיקה.`,
  },
  {
    name: "real near-miss: combined local-council bill (arnona and water)",
    expect: null,
    catalog: "real",
    text: `TEST
המועצה המקומית בדיקה
הודעת תשלום - חשבון תקופתי
ארנונה כללית: בדיקה. צריכת מים: בדיקה מ"ק. מד המים: בדיקה.`,
  },
  {
    name: "real near-miss: arnona: appeals committee decision",
    expect: null,
    catalog: "real",
    text: `TEST
עיריית בדיקה
החלטת ועדת הערר לענייני ארנונה כללית
הערר על תשובת מנהל הארנונה להשגה של פלוני בדיקה נדחה.`,
  },
  {
    name: "real near-miss: water company answer to a complaint, no arnona",
    expect: null,
    catalog: "real",
    text: `TEST
תאגיד המים מי בדיקה
תשובה להשגה
פנייתך בעניין לחץ המים נבדקה.`,
  },
  {
    name: "real near-miss: city letter: principal's answer, not arnona",
    expect: null,
    catalog: "real",
    text: `TEST
עיריית בדיקה - מינהל החינוך
תשובת המנהל לבקשתך לשיבוץ בגן בדיקה.`,
  },
  {
    name: "real near-miss: Tax Authority letter asking for Form 106",
    expect: null,
    catalog: "real",
    text: `TEST
רשות המסים - פקיד השומה בדיקה
לבקשתך להחזר מס, נא לצרף טופס 106 מכל מעביד לשנת המס בדיקה.`,
  },
  {
    name: "real near-miss: Bituach Leumi letter asking for Form 106",
    expect: null,
    catalog: "real",
    text: `TEST
המוסד לביטוח לאומי
יש לשלוח אישורי העסקה: תלושי שכר או טופס 106 מהמעסיק, לגבי חוב בדיקה.`,
  },
  {
    name: "real catalog: idf_tzav_rishon",
    expect: "idf_tzav_rishon",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
צבא הגנה לישראל - לשכת הגיוס בדיקה
לכבוד: פלוני בדיקה, ת"ז AB-12-CD-34
הנדון: זימון לצו ראשון
עליך להתייצב בלשכת הגיוס ביום ובשעה המצוינים מטה.
קוד אישי לאזור האישי באתר מתגייסים: XQ-ZZ
מצורף שאלון רפואי למילוי על ידי רופא המשפחה.`,
  },
  {
    name: "real catalog: idf_tzav_rishon (2)",
    expect: "idf_tzav_rishon",
    catalog: "real",
    text: `TEST
צה"ל
זימון לצו ראשון - בדיקה
אלמונית בדיקה, ת"ז 1A2B3C4D`,
  },
  {
    name: "real near-miss: IDF warning order after missed call-ups (mentions the first order)",
    expect: null,
    catalog: "real",
    text: `TEST
צבא הגנה לישראל - לשכת הגיוס בדיקה
הנדון: צו התראה
לא התייצבת לצו ראשון במועדים שנקבעו. פלוני בדיקה, ת"ז ZZ-99-YY`,
  },
  {
    name: "real near-miss: IDF Yom HaMea call (mentions the first order)",
    expect: null,
    catalog: "real",
    text: `TEST
צה"ל - יחידת מיטב
זימון ליום המא"ה בדיקה, בהמשך לצו הראשון. ת"ז QQ1QQ2`,
  },
  {
    name: "real near-miss: first order named without any IDF sender (heading only, low at most)",
    expect: null,
    catalog: "real",
    text: `TEST
מכתב בדיקה מבית ספר בדיקה: הכנה לצו ראשון בכיתה י"א. פלוני בדיקה`,
  },
  {
    name: "real catalog: post_registered_mail_notice",
    expect: "post_registered_mail_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת דואר לישראל בע"מ
הודעת דואר רשום
לכבוד: פלוני בדיקה
ממתין לך דבר דואר רשום. שולח: מדינת ישראל
ייתכן שתחול לגבי דבר הדואר חזקת מסירה לפי דין. מספר פריט: RR-AB-CD-IL`,
  },
  {
    name: "real catalog: post_registered_mail_notice (2)",
    expect: "post_registered_mail_notice",
    catalog: "real",
    text: `TEST
חברת דואר לישראל
הודעת דואר רשום - בדיקה
שולח: עיריית בדיקה. נמען: אלמונית בדיקה`,
  },
  {
    name: "real near-miss: Israel Post notice about a parcel that owes import taxes",
    expect: null,
    catalog: "real",
    text: `TEST
דואר ישראל
הודעת דואר רשום בדיקה
חבילה מחו"ל ממתינה. יש לשלם מסי יבוא ומכס לפני האיסוף. פלוני בדיקה`,
  },
  {
    name: "real catalog: arnona_first_demand",
    expect: "arnona_first_demand",
    catalog: "real",
    text: `TEST
עיריית בדיקה - מחלקת הגבייה
הנדון: מכתב דרישה
חוב ארנונה בדיקה. מכתב זה נשלח בדואר רשום באמצעות דואר ישראל. פלוני בדיקה, ת"ז AA-BB-11`,
  },
  {
    name: "real catalog: moia_subsistence_certificate",
    expect: "moia_subsistence_certificate",
    catalog: "real",
    text: `TEST - מסמך בדיקה, לא אמיתי
משרד העלייה והקליטה
אישור על קבלת דמי קיום
מאשרים כי פלוני בדיקה, ת"ז KK-12-LL, עולה חדש, מקבל דמי קיום בחודשים בדיקה.`,
  },
  {
    name: "real catalog: moia_subsistence_certificate (2)",
    expect: "moia_subsistence_certificate",
    catalog: "real",
    text: `TEST
משרד הקליטה - סניף בדיקה
אישור על קבלת דמי קיום
אלמונית בדיקה`,
  },
  {
    name: "real near-miss: Bituach Leumi letter asking for the certificate",
    expect: null,
    catalog: "real",
    text: `TEST
המוסד לביטוח לאומי - סניף בדיקה
לכבוד פלוני בדיקה, ת"ז MM-34-NN
לקבלת פטור נוסף מדמי ביטוח בריאות נא לשלוח אישור על קבלת דמי קיום ממשרד העלייה והקליטה.`,
  },
  {
    name: "real catalog: btl_debt_reminder",
    expect: "btl_debt_reminder",
    catalog: "real",
    text: `TEST
המוסד לביטוח לאומי
הנדון: תזכורת
קיימת יתרת חוב בדמי ביטוח בריאות. אם קיבלת אישור על קבלת דמי קיום ממשרד העלייה והקליטה, פנה לסניף. פלוני בדיקה`,
  },
  {
    name: "real near-miss: Ministry of Aliyah letter about something else (absorption basket)",
    expect: null,
    catalog: "real",
    text: `TEST
משרד העלייה והקליטה
הנדון: תשלומי סל קליטה בדיקה
פלוני בדיקה, ת"ז PP-1-PP`,
  },
  {
    name: "real near-miss: IDF enlistment order that mentions the first order's results",
    expect: null,
    catalog: "real",
    text: `TEST
צבא הגנה לישראל
הנדון: צו גיוס בדיקה
בהתאם לנתוני הצו הראשון נקבע מועד גיוסך. פלוני בדיקה, ת"ז RR-5-SS`,
  },
  {
    name: "real near-miss: IDF arrest order after missed first orders",
    expect: null,
    catalog: "real",
    text: `TEST
צה"ל - לשכת הגיוס בדיקה
פקודת מעצר בדיקה: לא התייצבת לצו ראשון. אלמונית בדיקה`,
  },
  {
    name: "title rule: objection answer that quotes the bill (its own title starts the line)",
    expect: "arnona_objection_answer",
    catalog: "real",
    text: `TEST
עיריית בדיקה - מנהל הארנונה
תשובת מנהל הארנונה להשגה על הודעת התשלום לשנת בדיקה
ניתן להגיש ערר לוועדת הערר. ארנונה כללית.`,
  },
  // L2 review: other letters from the same senders must not be read as these.
  {
    name: "real near-miss: a water company's last warning before collection",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים מי בדיקה
התראה אחרונה לפני נקיטת הליכי גבייה
חשבון תקופתי שלא שולם. צריכת מים בנכס בדיקה`,
  },
  {
    name: "real near-miss: a water company's updated charge after a household-size change",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים מי בדיקה
הודעת חיוב מעודכנת
עדכון מספר הנפשות בנכס. חשבון תקופתי הבא יחושב מחדש. מים`,
  },
  {
    name: "real near-miss: a payslip that mentions Form 106",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המעסיק: חברת בדיקה
תלוש שכר לחודש בדיקה
טופס 106 יופק בסוף שנת המס. מס הכנסה`,
  },
  {
    name: "real near-miss: an employer's letter about Form 161 at the end of a job",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המעביד: חברת בדיקה
טופס 161 - הודעה על פרישה
מצורף גם טופס 106 לשנת המס`,
  },
  {
    name: "real near-miss: an employer asking for Form 101",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המעסיק: חברת בדיקה
נא למלא טופס 101
טופס 106 יישלח בסוף השנה`,
  },
  {
    name: "real near-miss: medical-profile results after the first order",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
צבא הגנה לישראל - לשכת הגיוס
תוצאות הבדיקה הרפואית בצו ראשון
פרופיל רפואי: בדיקה`,
  },
  {
    name: "real near-miss: a reserve call-up that mentions the first order",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
צה"ל
צו קריאה למילואים
פרטיך עודכנו בצו ראשון. פלוני בדיקה`,
  },
  {
    name: "real near-miss: an invitation to an arnona appeals-committee hearing",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
זימון לדיון בערר
הערר על תשובת מנהל הארנונה לשנת בדיקה. ארנונה`,
  },
  {
    name: "real overlap: an arnona bill that explains the right to appeal the manager's answer",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום ארנונה כללית
ניתן להגיש השגה. על תשובת המנהל ניתן לערור לוועדת הערר.`,
  },
  // L2 review round 2: real letters that use words other letters' excludes once caught.
  {
    name: "real catalog: a first order that mentions the medical profile and test results",
    expect: "idf_tzav_rishon",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
צה"ל - לשכת הגיוס
זימון לצו ראשון
ביום זה ייקבע הפרופיל הרפואי שלך. יש להביא תוצאות בדיקות ושאלון רפואי.
יש להשלים מראש את השלמת שאלון אימות נתונים. פלוני בדיקה`,
  },
  {
    name: "real catalog: a first order worded 'you are invited to the first order'",
    expect: "idf_tzav_rishon",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
צבא הגנה לישראל
הנך מוזמן לצו הראשון בלשכת הגיוס בדיקה
שאלון רפואי`,
  },
  {
    name: "real catalog: a water bill with the household count and a collection warning",
    expect: "water_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים מי בדיקה
חשבון תקופתי לתקופת החיוב בדיקה
מספר הנפשות הרשומות בנכס: בדיקה. צריכת מים בדיקה.
אי תשלום עלול להוביל לפעולות אכיפה וגבייה.`,
  },
  {
    name: "header rule: an arnona bill whose rights paragraph names the manager's answer (the title decides)",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום
ארנונה כללית לשנת בדיקה. אפשר לערער על תשובת מנהל הארנונה. ועדת הערר תדון בכך.`,
  },
  // L3 part A (traffic fines, Fines Collection Center, traffic tribunal).
  {
    name: "real catalog: traffic_fine_notice",
    expect: "traffic_fine_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל - אגף התנועה
הודעה על החלטה להטיל קנס לפי סעיף 4 לחוק הפרות תעבורה מינהליות
שם המפר: פלוני בדיקה, ת"ז AB-12-CD
הפרת התעבורה: נסיעה בנתיב תחבורה ציבורית.
שיעור הקנס: 500 ש"ח. האם הוטל כפל קנס: לא.
יש לשלם תוך 90 ימים, או להגיש השגה או ערר.
זכות עיון: אתה זכאי לעיין בחומר הנוגע להפרה.`,
  },
  {
    name: "real catalog: traffic_fine_notice (2)",
    expect: "traffic_fine_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה-ים
הודעה על החלטה להטיל קנס
לכבוד פלוני בדיקה
הפרת תעבורה: רכיבה על קורקינט חשמלי במדרכה. הקנס: 250 ש"ח.
באפשרותך לשלם, להגיש השגה בתוך 30 ימים או להגיש ערר לבית הדין לתעבורה בתוך 90 ימים.
על קנס שלא שולם במועד תיווסף תוספת פיגור.`,
  },
  {
    name: "real catalog: traffic_fine_trial_option",
    expect: "traffic_fine_trial_option",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל
הודעת תשלום קנס - ברירת משפט
לכבוד פלוני בדיקה, ת"ז XY-00-ZZ
עבירה על תקנה 28 לתקנות התעבורה. סכום הקנס: 250 ש"ח.
אם ברצונך להישפט, עליך להודיע על כך תוך 90 יום מיום ההמצאה.
ניתן להגיש בקשה לביטול לתובע תוך 30 יום.`,
  },
  {
    name: "real catalog: traffic_fine_trial_option (2)",
    expect: "traffic_fine_trial_option",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מועצה מקומית בדיקה
הודעת תשלום קנס
הנמען: פלונית בדיקה
עבירת תעבורה לפי פקודת התעבורה, שבוצעה לפני תחילת ההסדר החדש.
לתשלום הקנס או לבקשה להישפט - ראו בגב ההודעה.`,
  },
  {
    name: "real catalog: fines_center_demand",
    expect: "fines_center_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - המרכז לגביית קנסות, אגרות והוצאות
דרישה לתשלום חוב
לכבוד פלוני בדיקה, מספר תיק: TEST-AB-12
על פי רישומינו קיים חוב בגין קנס שלא שולם במועדו, בתוספת ריבית שקלית ודמי פיגורים.
עליך לשלם את החוב עד ליום הנקוב בדרישה זו.`,
  },
  {
    name: "real catalog: fines_center_demand (2)",
    expect: "fines_center_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
דרישה נוספת לתשלום חוב
הנמען: פלונית בדיקה
טרם שולם החוב בגין אגרה. אם החוב לא ישולם עד המועד הנקוב, יינקטו הליכי גבייה.`,
  },
  {
    name: "real catalog: traffic_tribunal_decision",
    expect: "traffic_tribunal_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
ערר מספר TEST-AB-7
העורר: פלוני בדיקה
המשיבה: משטרת ישראל
החלטה
לאחר עיון בכתב הערר ובכתב התשובה, הערר נדחה וההחלטה להטיל קנס בעינה עומדת.`,
  },
  {
    name: "real catalog: traffic_tribunal_decision (2)",
    expect: "traffic_tribunal_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית דין לתעבורה (מקוון)
החלטה בערר
העוררת: פלונית בדיקה נגד עיריית בדיקה-ים
הערר מתקבל. ההחלטה להטיל קנס מבוטלת.`,
  },
  {
    // Not one of the traffic-fine entries: it goes to the parking entry (AR-07, part B).
    name: "real near-miss: city parking ticket goes to the parking entry, not a traffic fine",
    expect: "municipal_parking_ticket",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה-ים - אגף החניה
הודעת תשלום קנס - דוח חניה
לכבוד פלוני בדיקה, מספר רכב: TEST-12
עבירה על חוק עזר לבדיקה-ים (העמדת רכב וחנייתו): חניה במקום אסור.
ניתן להגיש בקשה לביטול או בקשה להישפט.`,
  },
  {
    name: "real overlap: a Fines Center installment decision is now in the catalog",
    expect: "fines_center_installment_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות, אגרות והוצאות
החלטה בבקשה לפריסת חוב
לכבוד פלוני בדיקה
בקשתך לפריסת החוב לתשלומים התקבלה. התשלום הראשון ייגבה בחודש הבא.
ניתן להגיש השגה על החלטת המרכז תוך 30 ימים.`,
  },
  {
    name: "real near-miss: court summons for a traffic offense",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום לתעבורה בדיקה
הזמנה לדין
הנאשם: פלוני בדיקה
הנך מוזמן להתייצב לדיון בכתב האישום בעבירה לפי פקודת התעבורה.
אם לא תתייצב, ניתן יהיה לדון בהיעדרך.`,
  },
  {
    name: "real near-miss: traffic tribunal invitation to a hearing",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
הזמנה לדיון
ערר מספר TEST-AB-8, העורר: פלוני בדיקה
החלטה: הדיון בערר יתקיים באמצעים טכנולוגיים.`,
  },
  {
    name: "real near-miss: city parking ticket under the new law (heading of the fine notice)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה-ים
הודעה על החלטה להטיל קנס - דוח חניה
לכבוד פלוני בדיקה, מספר רכב: TEST-34
הפרת חניה: העמדת רכב במקום אסור. הקנס: 100 ש"ח.`,
  },
  {
    name: "real catalog: fines_center_demand (3), a demand that lists a parking fine",
    expect: "fines_center_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות, אגרות והוצאות
דרישה לתשלום חוב
לכבוד פלונית בדיקה
פירוט החוב: דוח חניה של עיריית בדיקה-ים, הודעת תשלום קנס שלא שולמה.
יש לשלם עד המועד הנקוב.`,
  },
  // L3 part B (parking ticket, license fees).
  {
    name: "real catalog: municipal_parking_ticket",
    expect: "municipal_parking_ticket",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה-שם
אגף החניה
הודעת תשלום קנס
מספר דוח: AB-12-CD
לכבוד פלוני בדיקה
מספר רכב: 12-AB-34
ביום 01/01 בשעה 10:15 הועמד הרכב בניגוד להוראות התמרור, בחניה אסורה ברחוב הבדיקה.
סכום הקנס: 100 ש"ח. יש לשלם תוך 90 ימים.
ניתן להגיש בקשה לביטול תוך 30 ימים או בקשה להישפט תוך 90 ימים.`,
  },
  {
    name: "real catalog: municipal_parking_ticket (2)",
    expect: "municipal_parking_ticket",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
העירייה - מחלקת פיקוח
הודעת תשלום הקנס - דו"ח חנייה
הנמען: פלונית בדיקה
העבירה: העמדת רכב במקום אסור.
אי תשלום במועד יגרור תוספת פיגור.`,
  },
  {
    name: "real catalog: license_renewal_fee_slip",
    expect: "license_renewal_fee_slip",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד התחבורה והבטיחות בדרכים
אגף הרישוי
בתוקף עד 01/01
שם: פלוני בדיקה
מען: רחוב הבדיקה 1
דרגות: B
היתרים והגבלות:
הסכום לתשלום: 000 ש"ח
קבלת מידע על תחנות הצילום באתר האינטרנט`,
  },
  {
    name: "real catalog: license_renewal_fee_slip (2)",
    expect: "license_renewal_fee_slip",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד התחבורה
ספח לתשלום אגרת רישיון נהיגה
לכבוד פלונית בדיקה
רישיון הנהיגה שלך עומד לפוג. לאחר התשלום יישלח רישיון נהיגה זמני.`,
  },
  {
    name: "real catalog: vehicle_license_fee",
    expect: "vehicle_license_fee",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד התחבורה והבטיחות בדרכים
חידוש רישיון רכב
בעל הרכב: פלוני בדיקה
מספר רכב: 12-AB-34
תוקף רישיון הרכב: 01/01
הסכום לתשלום: 000 ש"ח
לאחר התשלום יש לבצע מבחן כשירות (טסט) באחד ממכוני הרישוי.`,
  },
  {
    name: "real catalog: vehicle_license_fee (2)",
    expect: "vehicle_license_fee",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות הרישוי
הודעה על אגרת הרישוי השנתית לרכב שבבעלותך
לכבוד פלונית בדיקה`,
  },
  {
    name: "real near-miss: police traffic fine (not a parking ticket); it is traffic_fine_trial_option",
    expect: "traffic_fine_trial_option",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל - אגף התנועה
הודעת תשלום קנס - ברירת משפט
לכבוד פלוני בדיקה
עבירה לפי תקנות התעבורה: נהיגה ללא חגורת בטיחות.
ניתן להגיש בקשה להישפט.`,
  },
  {
    name: "real near-miss: Fines Collection Center demand for a parking fine and a vehicle license fee; it is fines_center_demand",
    expect: "fines_center_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות, אגרות והוצאות
דרישה לתשלום חוב
לכבוד פלוני בדיקה
החוב כולל דוח חניה של עיריית בדיקה-שם (הודעת תשלום קנס) ואגרת רישוי רכב שלא שולמה.
לחוב נוספו תוספת פיגורים וריבית שקלית.`,
  },
  {
    name: "real near-miss: arnona bill; it is arnona_bill",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה-שם, אגף הגבייה
הודעת תשלום ארנונה כללית לשנת הבדיקה
לכבוד פלונית בדיקה
חניה מקורה: 12 מ"ר`,
  },
  {
    name: "real near-miss: parking permit approval",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה-שם
אגף החניה
הנדון: אישור תו חניה אזורי
לכבוד פלוני בדיקה
בקשתך לתו חניה אושרה. דוחות חניה שניתנו ב-60 הימים שלפני הוצאת התו יבוטלו.`,
  },
  // L3 review: summonses, hearing invitations and new-regime parking notices.
  {
    name: "real near-miss: a traffic-court summons after asking to be tried",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום לתעבורה בדיקה
הזמנה לדין
משטרת ישראל
בעקבות בקשתך להישפט על הודעת תשלום קנס, עבירת תעבורה לפי תקנות התעבורה. הנאשם: פלוני בדיקה`,
  },
  {
    name: "real near-miss: a court summons in a trial-option file",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל
בית המשפט לתעבורה בדיקה
הזמנה למשפט
תיק ברירת משפט. עבירת תעבורה. פלוני בדיקה`,
  },
  {
    name: "real near-miss: the traffic tribunal's invitation to a hearing",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
זימון לדיון בערר
העורר: פלוני בדיקה. החלטה: הדיון יתקיים במועד שייקבע.`,
  },
  {
    name: "real catalog: a tribunal decision that quotes the notice's wording",
    expect: "traffic_tribunal_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
החלטה בערר
העורר טען כי לא ידע שעליו להגיש השגה ולא קיבל זכות עיון. הערר נדחה. המשיבה: משטרת ישראל`,
  },
  {
    name: "real catalog: an Airports Authority new-regime parking notice",
    expect: "traffic_fine_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות שדות התעופה
הודעה על החלטה להטיל קנס
חניה במקום אסור. חוק הפרות תעבורה מינהליות. ניתן להגיש השגה.`,
  },
  {
    name: "real catalog: a new-regime notice worded 'ההחלטה'",
    expect: "traffic_fine_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל
הודעה על ההחלטה להטיל קנס
הפרת תעבורה: מהירות. כפל קנס: לא.`,
  },
  {
    name: "real catalog: a city ticket for sidewalk parking under the Traffic Regulations",
    expect: "municipal_parking_ticket",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום קנס
חניה על המדרכה בניגוד לתקנות התעבורה. מספר רכב: בדיקה`,
  },
  {
    name: "real near-miss: a license renewal letter asking for medical tests",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד התחבורה
חידוש רישיון נהיגה
לפני החידוש יש לבצע בדיקות רפואיות ולהחזיר את טופס הבדיקות הרפואיות.`,
  },
  {
    name: "real catalog: Fines Center demand naming the vehicle license fee (short name)",
    expect: "fines_center_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
דרישה לתשלום חוב
אגרת רישוי רכב שלא שולמה. פלוני בדיקה`,
  },
  // L3 review round 2: tickets whose instructions mention a summons or a parking lot.
  {
    name: "real catalog: a police ticket saying a summons will follow a request to be tried",
    expect: "traffic_fine_trial_option",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל
הודעת תשלום קנס
עבירת תעבורה לפי תקנות התעבורה. ניתן להגיש בקשה להישפט, ותישלח אליך הזמנה למשפט.`,
  },
  {
    name: "real catalog: a seat-belt ticket from a mall parking lot",
    expect: "traffic_fine_trial_option",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל
הודעת תשלום קנס
עבירת תעבורה: חגורת בטיחות. מקום: בחניה של קניון בדיקה.`,
  },
  {
    name: "real catalog: a city parking ticket saying a summons will follow",
    expect: "municipal_parking_ticket",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום קנס
דוח חניה. בקשה להישפט: תישלח אליך הזמנה לדין.`,
  },
  {
    name: "real catalog: a tribunal decision that postpones the hearing",
    expect: "traffic_tribunal_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
החלטה בערר
העורר: פלוני בדיקה. המשיבה: משטרת ישראל. מועד הדיון נקבע מחדש.`,
  },
  // L4 part A (Execution Office warnings, garnishment).
  // Near-misses.
  {
    name: "real near-miss: a Bituach Leumi garnishment order",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
צו עיקול
אל פלוני בדיקה. בשל חוב בדמי ביטוח הוטל עיקול על חשבון הבנק שלך לפי פקודת המסים (גבייה).
הודעת עיקול נשלחה לבנק.`,
  },
  {
    name: "real near-miss: a court judgment that says it can be enforced",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בדוגמה
פסק דין
התובע: חברת בדיקה בע"מ. הנתבע: פלוני בדיקה.
הנתבע ישלם לתובע 3,000 ש"ח בתוך 30 ימים. אזהרה: אם לא ישולם הסכום, ניתן יהיה לבצע את פסק הדין בהוצאה לפועל.`,
  },
  {
    name: "real near-miss: an arnona demand that threatens a garnishment (the arnona entry)",
    expect: "arnona_first_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית דוגמה - אגף הגבייה
דרישה לתשלום חוב
אל פלוני בדיקה. חוב ארנונה בסך 1,500 ש"ח טרם שולם. אזהרה: אם החוב לא ישולם, יינקטו הליכי גבייה לפי פקודת המסים (גבייה), לרבות הודעת עיקול.`,
  },
  // L4 part B (restriction, bring-in warning, means investigation, Fines Center installment decision).
  {
    name: "real catalog: fines_center_installment_decision",
    expect: "fines_center_installment_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - המרכז לגביית קנסות, אגרות והוצאות
לכבוד פלוני בדיקה
החלטה בבקשה לפריסת חוב
בקשתך לפריסת החוב התקבלה. החוב ייפרס ל-12 תשלומים חודשיים, החל מהחודש הבא.
אם לא תעמוד בתשלומים, הפריסה תבוטל ותתווסף תוספת פיגורים.
ניתן להגיש השגה בתוך 30 ימים או בקשה לעיון חוזר אם התגלו עובדות חדשות.`,
  },
  {
    name: "real catalog: fines_center_installment_decision (2)",
    expect: "fines_center_installment_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
החלטה
הנדון: בקשה לדחיית מועד התשלום של קנס
לאחר עיון בבקשה ובמסמכים שצורפו, הבקשה לדחיית מועד תשלום נדחתה, מאחר שלא הוכחו נסיבות אישיות מיוחדות.
לבירורים: פלונית בדיקה, מוקד המידע.`,
  },
  // Near-misses.
  {
    name: "real near-miss: Fines Collection Center demand that mentions installment requests; it is fines_center_demand",
    expect: "fines_center_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - המרכז לגביית קנסות, אגרות והוצאות
דרישה לתשלום חוב
לכבוד פלונית בדיקה
עליך לשלם את החוב עד המועד הנקוב. לחוב מתווספת תוספת פיגורים.
אם אינך יכול לשלם, ניתן להגיש בקשה לפריסה או לדחיית מועד תשלום; ההחלטה תישלח אליך בדואר.`,
  },
  {
    name: "real near-miss: traffic tribunal decision that spreads the fine into installments; it is traffic_tribunal_decision",
    expect: "traffic_tribunal_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
החלטה בערר
העורר: פלוני בדיקה
המשיבה: משטרת ישראל
הערר נדחה. הקנס ישולם בפריסה ל-6 תשלומים. הגבייה תתבצע באמצעות המרכז לגביית קנסות.`,
  },
  {
    name: "real near-miss: Fines Collection Center summons to an investigation (its form 12, no Execution Office sender)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - המרכז לגביית קנסות, אגרות והוצאות
הזמנה לחקירה
לכבוד פלוני בדיקה
הנך מוזמן לחקירת יכולת לפני הרשם לענייני המרכז בעניין חוב קנסות.`,
  },
  // L4 review: Execution Office letters that name another letter of the same file.
  {
    name: "real near-miss: a Fines Center garnishment under the Authority's letterhead",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - המרכז לגביית קנסות
הודעת עיקול
לפי חוק ההוצאה לפועל ותקנות המרכז. פלוני בדיקה`,
  },
  // L4 review round 2: letters with the file lines every Execution Office letter has.
  {
    name: "real near-miss: a Fines Center letter titled 'warning' under the Authority letterhead",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - המרכז לגביית קנסות, אגרות והוצאות
אזהרה
פסק הדין. מספר תיק: AB-CD. שובר תשלום מצורף.`,
  },
  {
    name: "header rule: Execution Office warning (type held back in L4)",    expect: "execution_warning",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - לשכת ההוצאה לפועל בדיקה
אזהרה
תיק הוצאה לפועל מספר TEST-9
לכבוד פלוני בדיקה
נפתח נגדך תיק לביצוע פסק דין. עליך לשלם את החוב או להגיש התנגדות תוך 30 יום.`,
  },
  // L5 part A (bank check restrictions).
  // Near-misses: other letters about checks, restrictions or bank accounts.
  {
    name: "header rule: Execution Office restriction warning that cites the checks law (no entry)",    expect: "execution_restriction_notice",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - לשכת ההוצאה לפועל בדוגמה
תיק מספר 12-345-67
התראה על הטלת הגבלה
החייב: פלוני בדיקה
רשם ההוצאה לפועל החליט להגביל אותך כלקוח מוגבל מיוחד לפי חוק שיקים ללא כיסוי. ההגבלה תיכנס לתוקף בתום 30 ימים מיום המצאת ההתראה, ובנק ישראל יעודכן על כך.
בתקופת ההגבלה לא תוכל למשוך שיקים, וחשבונך יהיה חשבון מוגבל.`,
  },
  {
    name: "near-miss: a bank account statement listing a returned check",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ - סניף 12
דף חשבון עו"ש לחודש ינואר 2027
בעל החשבון: פלוני בדיקה. מספר חשבון 12-3456
05/01 החזרת שיק 118 - אין כיסוי מספיק 1,500.00
07/01 עמלת החזרת שיק 20.00
יתרה לסוף התקופה: -2,350.00. מסגרת אשראי: 3,000.00`,
  },
  {
    name: "near-miss: a bank's overdraft letter warning that checks may be returned",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - סניף הדוגמה
לכבוד פלונית בדיקה
הנדון: חריגה ממסגרת האשראי בחשבון
יתרת החשבון חורגת מהמסגרת שאושרה. אם לא תסדירי את החריגה, ייתכן שהבנק יסרב לפרוע שיקים והוראות קבע, ושיקים שיסורבו מחמת אין כיסוי מספיק עלולים להביא להגבלת החשבון לפי חוק שיקים ללא כיסוי.
הבנק רשאי להגביל את הפעילות בכרטיס האשראי.`,
  },
  {
    name: "near-miss: Bituach Leumi demand after the reader's check bounced (the BTL entry)",
    expect: "btl_payment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - סניף בדיקה
לכבוד פלוני בדיקה
דרישת תשלום
השיק ששלחת לתשלום דמי ביטוח חזר מסיבת אין כיסוי מספיק. יתרת החוב בדמי ביטוח, כולל הפרשי הצמדה וקנסות: 1,840 ש"ח.
אם החוב לא ישולם, ננקוט הליכי גבייה.`,
  },
  {
    name: "near-miss: a credit-data notice that lists bank restrictions (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - מאגר נתוני אשראי
לכבוד פלוני בדיקה
הנדון: הודעה על הכללת נתונים במאגר נתוני האשראי
בהתאם לחוק נתוני אשראי, נתונים עליך ייכללו במאגר, ובהם מידע על הגבלות לפי חוק שיקים ללא כיסוי (חשבון מוגבל, לקוח מוגבל, הגבלה בנסיבות מחמירות) אם הוטלו.
באפשרותך לעיין בנתונים ולבקש לתקנם.`,
  },
  {
    name: "near-miss: the bank's same-day deposit notice for a check (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה
הודעה בדבר הצורך בהפקדת כספים בחשבון
לקוח יקר, שיק 215 על סך 900 ש"ח הוצג לפירעון ואין בחשבון יתרה מספקת. כדי למנוע את סירוב השיק יש להפקיד כספים עד השעה 13:30 היום. שיק שיסורב ייכלל במניין השיקים לפי חוק שיקים ללא כיסוי.`,
  },
  // Adversarial: letters that name these headings in passing.
  {
    name: "adversarial: a bank's annual banking ID statement listing restriction fields (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ
תעודת זהות בנקאית לשנת 2026
בעל החשבון: פלוני בדיקה, חשבון 3-4567
שיקים שסורבו ב-12 החודשים האחרונים: 0
חשבון מוגבל: לא. לקוח מוגבל בנסיבות מחמירות: לא.
התראה לפי חוק שיקים ללא כיסוי: לא נשלחה.`,
  },
  {
    name: "adversarial: Banking Supervision's answer to a complaint about an aggravated restriction (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - הפיקוח על הבנקים
היחידה לפניות הציבור
לכבוד פלוני בדיקה
הנדון: תשובה לפנייתך
בפנייתך טענת כי הוגבלת בנסיבות מחמירות שלא כדין. בדקנו ומצאנו כי חשבונך הוגבל שנית בתוך שלוש שנים, ולכן הנך לקוח מוגבל חמור. הודעת המפקח על ההגבלה נשלחה אליך כדין. באפשרותך לפנות לבית משפט השלום.`,
  },
  {
    name: "adversarial: a lawyer's demand letter for a bounced check (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד עורכי דין בדיקה
לכבוד פלוני בדיקה
הנדון: התראה לפני נקיטת הליכים - שיק שסורב
מרשתי קיבלה ממך שיק על סך 3,000 ש"ח שסורב מחמת אין כיסוי מספיק בבנק בדיקה. אם לא תשלם תוך 7 ימים, נגיש את השיק לביצוע בלשכת ההוצאה לפועל.
לידיעתך, שיקים שסורבו עלולים להביא להגבלת חשבונך לפי חוק שיקים ללא כיסוי.`,
  },
  {
    name: "adversarial: Execution Office warning on a check file that quotes the bank's notice (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדוגמה
אזהרה
החייב: פלונית בדיקה. תיק 98-765-43
הזוכה הגיש לביצוע שיק שסורב מחמת אין כיסוי מספיק. לבקשה צורפה הודעה על הגבלה שקיבלת מהבנק לפי חוק שיקים ללא כיסוי.
באפשרותך להגיש התנגדות בתוך 30 ימים.`,
  },
  // L5 part B (courts, land taxes).
  {
    name: "near-miss: a traffic court summons (criminal) is not a civil claim",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום לתעבורה בבדיקה
תת"ע TEST-5-6
מדינת ישראל נגד הנאשם: פלוני בדיקה
הזמנה לדין
הנך מוזמן להתייצב לדיון בכתב אישום שהוגש נגדך בגין עבירת תנועה.`,
  },
  {
    name: "near-miss: a traffic tribunal decision",
    expect: "traffic_tribunal_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין לתעבורה
ערר מספר TEST-CD-8
העורר: פלוני בדיקה
המשיבה: משטרת ישראל
החלטה בערר
הערר נדחה וההחלטה להטיל קנס עומדת בעינה. על החלטה זו ניתן לערער לבית משפט השלום לתעבורה.`,
  },
  {
    name: "header rule: an Execution Office warning quoting a small claims judgment",    expect: "execution_warning",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
מדינת ישראל - רשות האכיפה והגבייה
לשכת ההוצאה לפועל בבדיקה
תיק TEST-9-9
אזהרה
הזוכה פתח נגדך תיק לביצוע פסק דין שניתן בבית המשפט לתביעות קטנות בבדיקה בהעדר הגנה (ת"ק TEST-21-43).
עליך לשלם את החוב או להגיש בקשה בתוך 20 ימים.`,
  },
  {
    name: "near-miss: an arnona objection answer",
    expect: "arnona_objection_answer",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מנהל הארנונה
הנדון: תשובה להשגה
לכבוד: פלוני בדיקה
השגתך בעניין חיוב הארנונה נבחנה ונדחתה. ניתן להגיש ערר לוועדת הערר בתוך 30 ימים, ועל החלטתה ניתן לערער לבית המשפט לעניינים מנהליים.`,
  },
  {
    name: "header rule: a Bituach Leumi decision that mentions a labor court claim, marker in the body (reader picks)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
לכבוד: פלוני בדיקה
פקיד התביעות החליט: תביעתך לדמי אבטלה נדחתה.
אם אינך מסכים, ניתן להגיש כתב תביעה לבית הדין האזורי לעבודה בתוך 12 חודשים.`,
  },
  // L5 review: letters that quote these titles (court judgments and decisions, lawyers, Execution Office, bank and tax letters).
  {
    name: "real near-miss: Magistrate's court judgment (regular civil)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בתל אביב
ת"א AB-05-26
התובע: פלוני בדיקה
הנתבע: אלמוני בדיקה
פסק דין
ביום 1.5.2026 הגיש התובע כתב תביעה נגד הנתבע לתשלום ארבעים אלף ש"ח. הנתבע הגיש כתב הגנה.
לאחר שמיעת הראיות, התביעה מתקבלת. הנתבע ישלם לתובע את הסכום והוצאות משפט.
ניתן היום בהעדר הצדדים.`,
  },
  {
    name: "real near-miss: Pre-suit demand letter threatening small claim",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לכבוד אלמוני בדיקה
הנדון: התראה לפני נקיטת הליכים
אם לא תשיב לי את סכום הפיקדון בסך 4,000 ש"ח תוך 14 ימים, אגיש נגדך כתב תביעה לבית המשפט לתביעות קטנות ללא התראה נוספת.
בכבוד רב, פלוני בדיקה`,
  },
  {
    name: "real near-miss: Lawyer letter threatening Magistrate's claim",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד עורכי דין בדיקה
לכבוד אלמוני בדיקה
הנדון: מכתב התראה
מרשתי תגיש נגדך כתב תביעה לבית משפט השלום, ותחויב בהוצאות. ככל שתבחר להתגונן תידרש להגיש כתב הגנה.`,
  },
  {
    name: "real near-miss: Labor court claim",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין האזורי לעבודה בתל אביב
כתב תביעה
התובע: פלוני בדיקה  הנתבעת: חברת בדיקה בע"מ
הזמנה לדין: עליך להגיש כתב הגנה תוך 30 יום.`,
  },
  {
    name: "real near-miss: Family court claim (part of Magistrate's)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום לענייני משפחה בבדיקה
תמ"ש 1-1-26
כתב תביעה למזונות
התובעת: פלונית בדיקה  הנתבע: אלמוני בדיקה
הזמנה לדין`,
  },
  {
    name: "real near-miss: Execution Office (no article) quoting small claims judgment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
הוצאה לפועל - לשכת הוצאה לפועל בדיקה
אזהרה
הזוכה: פלוני בדיקה  החייב: אלמוני בדיקה
הוגשה בקשה לביצוע פסק דין של בית המשפט לתביעות קטנות שניתן בהעדר הגנה נגד הנתבע.`,
  },
  {
    name: "real near-miss: Execution Office special-restricted decision with dates",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדיקה
החלטה: הודעה על הגבלה - לקוח מוגבל מיוחד
החייב הוכרז לקוח מוגבל מיוחד. תחילת ההגבלה: 1.2.2027. בנק ישראל יעודכן. חוק שיקים ללא כיסוי.`,
  },
  {
    name: "real near-miss: Court decision delaying a check restriction",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
ב"ש 1-1-27  המבקש: פלוני בדיקה  המשיב: בנק בדיקה בע"מ
החלטה
המבקש הגיש ערעור לפי סעיף 10 לחוק שיקים ללא כיסוי על הודעה על הגבלה שקיבל מהבנק. אני מורה על עיכוב תחילת ההגבלה עד להחלטה בערעור.`,
  },
  {
    name: "real near-miss: KYC restriction letter from bank",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ - סניף 12
הודעה על הגבלת חשבון
בהעדר מסמכי זיהוי מעודכנים, הבנק יגביל את הפעילות בחשבונך. תחילת ההגבלה: 1.3.2027. ההגבלה תוסר עם המצאת המסמכים.`,
  },
  {
    name: "real near-miss: Real-estate tax objection decision (שומה בהשגה)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מיסוי מקרקעין תל אביב
הודעת שומה בהשגה
מס שבח - המוכר: פלוני בדיקה
לאחר דיון בהשגתך, נקבעה שומה בסך חמישים אלף ש"ח. רשאי אתה לערור לוועדת ערר תוך 30 יום.`,
  },
  {
    name: "real near-miss: Income tax assessment mentioning betterment tax",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - משרד השומה בדיקה
הודעת שומה לשנת המס 2025 (שומה לפי מיטב השפיטה)
בהכנסותיך נכלל רווח ממכירת דירה שחויב במס שבח במיסוי מקרקעין. ניתן להגיש השגה תוך 30 יום.`,
  },
  {
    name: "real near-miss: Appeals committee decision (real estate)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ועדת ערר לפי חוק מיסוי מקרקעין שליד בית המשפט המחוזי
המערער: פלוני בדיקה  המשיב: מנהל מיסוי מקרקעין
פסק דין
הערר על הודעת שומה במס רכישה נדחה.`,
  },
  {
    name: "real near-miss: Lawyer letter to buyer about purchase tax",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד עורכי דין בדיקה
לכבוד פלוני בדיקה
הנדון: מס רכישה - רכישת דירה ברחוב הבדיקה
קיבלנו ממיסוי מקרקעין הודעת שומה על מס הרכישה. מצ"ב העתק. אנא העבר את התשלום עד 15 יום.`,
  },
  {
    name: "real near-miss: Bank statement/annual report mentioning restriction notice dates",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - סניף 7
דוח שנתי מרוכז
הודעה על הגבלה: לא נשלחה. תקופת ההגבלה: אין.`,
  },
  {
    name: "real near-miss: Labor court judgment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין האזורי לעבודה בבדיקה
פסק דין
התובע הגיש כתב תביעה. הנתבעת תשלם. ניתן להגיש בקשת רשות ערעור.`,
  },
  {
    name: "real near-miss: Magistrate's judgment 'without defense' in civil",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
פסק דין בהעדר הגנה
הנתבע לא הגיש כתב הגנה במועד. על פי כתב התביעה הנתבע ישלם. בקשה לביטול תוגש תוך 30 יום.`,
  },
  {
    name: "real near-miss: Execution Office 'אזהרה' on Magistrate's judgment (no article)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
הוצאה לפועל בדיקה
אזהרה בתיק פסק דין
בית משפט השלום בבדיקה - פסק דין שניתן נגד הנתבע בתביעה. הוגש כתב תביעה ...`,
  },
  {
    name: "real near-miss: Restricted notice from Execution Office worded without 'התראה'",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה
הודעה על הגבלה - לקוח מוגבל מיוחד
תקופת ההגבלה: 5 שנים. בנק ישראל. חוק שיקים ללא כיסוי.`,
  },
  {
    name: "real near-miss: Supervisor's answer to complaint naming notice",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - הפיקוח על הבנקים - פניות הציבור
הנדון: תלונתך בעניין הודעת המפקח על הגבלה
בדקנו את טענתך שלפיה אינך לקוח מוגבל חמור. הבנק פעל כדין.`,
  },
  // L5 review round 2: the reviewer's probes, with the outcome now given.
  {
    name: "real near-miss: civil claim by a guarantor naming 'החייב' the principal debtor (L5 review N3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
כתב תביעה
התובע: בנק בדיקה בע"מ  הנתבע: אלמוני בדיקה (ערב)
הנתבע ערב לחוב של החייב העיקרי, פלוני בדיקה. הסעד המבוקש: 50,000 ש"ח. סוג התביעה: כספית.`,
  },
  {
    name: "real near-miss: civil summons warning of 'פסק דין בהעדר הגנה' (L5 review N5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
הזמנה לדין
הנתבע: אלמוני בדיקה  התובע: פלוני בדיקה
עליך להגיש כתב הגנה תוך 60 ימים. אם לא תגיש כתב הגנה, רשאי התובע לבקש פסק דין בהעדר הגנה.`,
  },
  {
    name: "real near-miss: checks-law notice: footer mentions הוצאה לפועל (L5 review N7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף 12
הודעה על הגבלה
לפי חוק שיקים ללא כיסוי, החשבון מוגבל. תחילת ההגבלה: 1.3.2027. תקופת ההגבלה: שנה.
מחזיק בשיק שסורב רשאי לפנות להוצאה לפועל או להגיש תביעה. (נוסח: הוצאה לפועל)`,
  },
  {
    name: "real near-miss: lawyer demand letter quoting 'הודעה על הגבלה' + checks law with dates (not a bank) (L5 review W1)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד עורכי דין בדיקה
לכבוד אלמוני בדיקה
הנדון: הודעה על הגבלה שקיבל מרשי מהבנק
מרשי קיבל מהבנק הודעה על הגבלה לפי חוק שיקים ללא כיסוי, בשל השיק שלך. תחילת ההגבלה 1.3.2027. אנו דורשים פיצוי.`,
  },
  {
    name: "real near-miss: bank letter lifting a restriction after mistake (L5 review W2)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה, סניף 12
הודעה על ביטול הודעה על הגבלה
הבנק מצא כי נפלה טעות. ההגבלה לפי חוק שיקים ללא כיסוי בוטלה. תחילת ההגבלה שנקבעה בטלה.`,
  },
  {
    name: "real near-miss: BoI status certificate (L5 review W3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - מדור חשבונות מוגבלים
אישור מצב הגבלות
לקוח מוגבל חמור: לא. הודעת המפקח על הגבלה: לא נשלחה. חוק שיקים ללא כיסוי.`,
  },
  {
    name: "real near-miss: credit report listing restriction (L5 review W4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
דוח אשראי - לשכת אשראי בדיקה
נתונים מהבנק: הודעה על הגבלה מיום 1.1.2025, חוק שיקים ללא כיסוי, תקופת ההגבלה שנה. סניף 12.`,
  },
  {
    name: "real near-miss: district court civil appeal judgment (L5 review W5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט המחוזי בבדיקה
ע"א 1-01-27  המערער: פלוני בדיקה  המשיב: אלמוני בדיקה
פסק דין
הערעור על פסק הדין של בית משפט השלום (כתב תביעה שהגיש התובע נגד הנתבע) נדחה.`,
  },
  {
    name: "real near-miss: District court ruling on small claims permission to appeal (L5 review W6)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט המחוזי בבדיקה
רת"ק 1-01-27 המבקש: אלמוני בדיקה המשיב: פלוני בדיקה
החלטה
בקשת רשות ערעור על פסק דין של בית המשפט לתביעות קטנות. הבקשה נדחית. הנתבע ישלם הוצאות משפט.`,
  },
  {
    name: "real near-miss: small claims hearing notice (not a summons) after defense filed (L5 review W7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בבדיקה
הודעה על מועד דיון
התובע: פלוני בדיקה הנתבע: אלמוני בדיקה
הדיון בכתב תביעה זה נקבע ליום 1.3.2027.`,
  },
  {
    name: "real near-miss: counterclaim served on the claimant in small claims (L5 review W8)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בבדיקה
כתב הגנה וכתב תביעה שכנגד
הנתבע: אלמוני בדיקה  התובע: פלוני בדיקה
התובע רשאי להשיב לתביעה שכנגד תוך 30 יום.`,
  },
  {
    name: "real near-miss: municipal betterment levy (היטל השבחה) assessment (L5 review W9)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - הוועדה המקומית לתכנון ובנייה
הודעת שומה - היטל השבחה
חוק התכנון והבנייה. ניתן להגיש ערר לוועדת ערר או לבקש שמאי מכריע.`,
  },
  {
    name: "real near-miss: Supreme Court leave to appeal decision real estate (L5 review W11)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט העליון
ע"א 1/27 המערער: פלוני בדיקה נגד מנהל מיסוי מקרקעין
פסק דין: ערעור על החלטת ועדת הערר בעניין מס שבח.`,
  },
  {
    name: "real near-miss: small claims court decision requiring the plaintiff to respond, quoting the defense (L5 review W12)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בבדיקה
החלטה
התובע: פלוני בדיקה  הנתבע: אלמוני בדיקה
הוגש כתב הגנה. התובע יגיב תוך 10 ימים. ניתנה היום.`,
  },
  {
    name: "real near-miss: Bank letter: restriction for KYC naming checks law in passing (L5 review W13)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה, סניף 4
הודעה על הגבלת חשבון
בשל אי המצאת מסמכים, החשבון יוגבל. אין לבלבל עם הגבלה לפי חוק שיקים ללא כיסוי. תחילת ההגבלה 1.3.2027.`,
  },
  {
    name: "real near-miss: Labor court claim against employer (reader is employer) (L5 review W14)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית הדין האזורי לעבודה בבדיקה
כתב תביעה
התובע: פלוני בדיקה  הנתבעת: אלמונית בדיקה
עליך להגיש כתב הגנה תוך 30 יום. בית משפט השלום אינו מוסמך.`,
  },
  {
    name: "header rule: Execution Office letter written as 'ההוצאה לפועל' only (L5 review W15)",    expect: "execution_warning",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
מערכת ההוצאה לפועל בדיקה
אזהרה
פסק דין של בית המשפט לתביעות קטנות. רשות ערעור לא הוגשה. הנתבע לשלם.`,
  },
  {
    name: "real near-miss: Magistrate's judgment closing 'ניתן והודע היום במעמד הצדדים' (L5 review R1)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
ת"א 1234-05-26
התובע: פלוני בדיקה  הנתבע: אלמוני בדיקה
פסק דין
התובע הגיש כתב תביעה. הנתבע הגיש כתב הגנה. התביעה מתקבלת והנתבע ישלם הוצאות משפט.
ניתן והודע היום 1.2.2027 במעמד הצדדים.`,
  },
  {
    name: "real near-miss: Magistrate's judgment closing 'ניתן ביום' (L5 review R2)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
התובע: פלוני בדיקה  הנתבע: אלמוני בדיקה
פסק דין
בכתב תביעה שהגיש התובע נטען כי הנתבע חב לו כסף. התביעה נדחית.
ניתן ביום 1.2.2027, בהעדר הצדדים.`,
  },
  {
    name: "real near-miss: District court judgment on small-claims leave to appeal (L5 review R3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט המחוזי בבדיקה
רת"ק 1-01-27  המבקש: אלמוני בדיקה  המשיב: פלוני בדיקה
פסק דין
לפניי בקשת רשות ערעור על פסק הדין של בית המשפט לתביעות קטנות בבדיקה. הבקשה נדחית. המבקש ישלם הוצאות משפט.
ניתן היום 1.3.2027.`,
  },
  {
    name: "real near-miss: District court decision 'פסק דינו של בית משפט לתביעות קטנות' (L5 review R4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט המחוזי בבדיקה
החלטה
בקשת רשות ערעור על פסק דין שנתן בית משפט לתביעות קטנות. המבקש: אלמוני בדיקה. הבקשה נדחית.`,
  },
  {
    name: "real near-miss: creditor lawyer letter after small-claims judgment (L5 review R5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד עורכי דין בדיקה
לכבוד אלמוני בדיקה
הנדון: תשלום לפי פסק דין
ביום 1.2.2027 ניתן נגדך פסק דין בבית המשפט לתביעות קטנות. המועד להגשת בקשת רשות ערעור חלף. אם לא תשלם תוך 7 ימים נפתח תיק בהוצאה לפועל.`,
  },
  {
    name: "real near-miss: bank cancellation 'ביטול הודעה על הגבלה' (L5 review R6)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף 12
הנדון: ביטול הודעה על הגבלה
הבנק מצא כי אחד השיקים שסורבו נכלל בטעות. לפי חוק שיקים ללא כיסוי ההגבלה בטלה, ואינך לקוח מוגבל.`,
  },
  {
    name: "real near-miss: same-day deposit notice mentioning checks law (L5 review R7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - הודעה
שיק שהוצג לפירעון בחשבונך אינו מכוסה. לפי חוק שיקים ללא כיסוי, ניתן להפקיד עד השעה 13:30. אם השיק יסורב הוא ייכלל במניין השיקים שסורבו לצורך הודעה על הגבלה.`,
  },
  // L6 part A fixtures (income_tax_assessment_notice and near misses). Fictional letters only.
  {
    name: "L6 objection decision (order under s. 152(b))",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה תל אביב 3
החלטה בהשגה - צו לפי סעיף 152(ב) לפקודת מס הכנסה
הודעת השומה מיום 1.2.2026 מתוקנת כך שההכנסה החייבת 150,000 ש"ח. רשאי אתה לערער לבית המשפט המחוזי.`,
  },
  {
    name: "L6 amended notice after agreement in objection",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מס הכנסה - פקיד השומה נתניה
הודעת שומה מתוקנת בעקבות הסכם בהשגה
ההכנסה החייבת לשנת המס 2024: 90,000 ש"ח.`,
  },
  {
    name: "L6 VAT best-judgment assessment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס ערך מוסף, משרד אזורי בדיקה
הודעת השומה
לפי סעיף 77 לחוק מס ערך מוסף נקבע חישוב המס המגיע: מס עסקאות 10,000 ש"ח, מס תשומות 2,000 ש"ח.`,
  },
  {
    name: "header rule: L6 purchase tax assessment",    expect: "purchase_tax_assessment",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מיסוי מקרקעין רחובות
הודעת שומה
מס רכישה: הרוכש פלוני בדיקה. חישוב המס לפי חוק מיסוי מקרקעין. סכום המס 30,000 ש"ח.`,
  },
  {
    name: "header rule: L6 betterment tax assessment (no 'מיסוי מקרקעין')",    expect: "betterment_tax_assessment",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מנהל מיסוי מקרקעין
הודעת שומה - מס שבח
המוכר: פלוני בדיקה. שומה עצמית התקבלה. חישוב המס מצורף.`,
  },
  {
    name: "L6 accountant letter quoting the notice",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד רואי חשבון בדיקה
לכבוד פלוני בדיקה
קיבלנו את הודעת השומה שהוציא לך פקיד השומה לשנת המס 2025. ההכנסה החייבת שנקבעה תואמת את הדוח. נא לשלם את יתרת המס.`,
  },
  {
    name: "L6 Form 106 from employer (mentions tax year)",
    expect: "salary_certificate_form_106",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת בדיקה בע"מ - המעסיק
טופס 106 לשנת המס 2025
אישור על משכורת וניכוי. מס הכנסה שנוכה: 5,000 ש"ח. ההכנסה החייבת: 60,000 ש"ח.`,
  },
  {
    name: "L6 demand to file an annual return (held back) naming the later assessment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה פתח תקווה
דרישה להגשת דוח שנתי (טופס 1301) לשנת המס 2025
הנך נדרש להגיש דוח לפי סעיף 131(א)(6) לפקודת מס הכנסה. לאחר הגשת הדוח תישלח אליך הודעת שומה.`,
  },
  {
    name: "L6 advance-payment booklet cover (held back)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס הכנסה
פנקס מקדמות לשנת המס 2026
שיעור המקדמות: 5% ממחזור העסקאות. יש לשלם עד ה-15 בכל חודש.`,
  },
  {
    name: "L6 bank letter about a tax refund deposit",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ
הודעה על זיכוי חשבון
התקבל החזר מס מרשות המסים בסך 1,200 ש"ח לחשבונך.`,
  },
  {
    name: "L6 Bituach Leumi debt notice mentioning income tax assessment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על חוב בדמי ביטוח
דמי הביטוח חושבו לפי ההכנסה החייבת שבהודעת השומה של מס הכנסה לשנת 2024.`,
  },
  {
    name: "L6 Tax Authority collection notice citing the assessment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מחלקת גבייה
דרישת תשלום לפי פקודת המסים (גבייה)
חוב מס הכנסה לפי הודעת השומה לשנת 2023 טרם שולם. יש לשלם תוך 30 יום אחרת יינקטו הליכי גבייה.`,
  },
  {
    name: "L6 VAT late-report fine notice (held back)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מע"מ בדיקה
הודעה על קנס פיגורים
לא הגשת דוח תקופתי במועד. נקבע קנס על איחור בהגשת דו"ח לפי סעיף 94 לחוק מס ערך מוסף.`,
  },
  {
    name: "L6 accountant letter without an office name (known residual)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
פלוני בדיקה, רו"ח
לכבוד אלמוני בדיקה
מצורפת הודעת השומה שקיבלת מפקיד השומה. ההכנסה החייבת נקבעה לפי הדוח.`,
  },
  {
    name: "L6 Bituach Leumi letter quoting the notice (no prefix)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על חיוב דמי ביטוח לעצמאי
דמי הביטוח חושבו לפי הודעת השומה של מס הכנסה לשנת 2024: ההכנסה החייבת 100,000 ש"ח.`,
  },
  {
    name: "L6 demand to file quoting assessment contents",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה אשדוד
הנדון: דרישה להגשת דוח לשנת המס 2025 (טופס 1301)
לפי סעיף 131(א)(6) לפקודת מס הכנסה עליך להגיש דוח. אם לא תגיש, ייקבע לך חישוב המס לפי מיטב השפיטה.`,
  },
  {
    name: "L6 Tax Authority offset of a refund against a debt",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מס הכנסה
הודעה על קיזוז החזר מס
החזר המס לשנת 2024 קוזז כנגד חוב מס קיים בתיקך.`,
  },
  {
    name: "L6 accountant letter naming the assessing officer unprefixed",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
פלוני בדיקה, רו"ח
לכבוד אלמוני בדיקה
הודעת השומה שהוציא פקיד השומה תל אביב התקבלה. ההכנסה החייבת נקבעה לפי הדוח, ויש לשלם את יתרת המס.`,
  },
  {
    name: "L6 tax advisor letter",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
אלמונית בדיקה, יועצת מס - יועץ מס מוסמך בדיקה
הנדון: הודעת שומה לשנת המס 2024
פקיד השומה קבע הכנסה חייבת גבוהה מהדוח. מומלץ להגיש השגה.`,
  },
  {
    name: "L6 arnona bill",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - אגף הארנונה
הודעת תשלום ארנונה
חשבון הארנונה לשנת 2026 לנכס ברחוב בדיקה.`,
  },
  // L6 part B (work grant decision and repayment demand; Bituach Leumi garnishment order and cancellation). Fictional letters.
  {
    name: "real near-miss: decision on an objection quotes the grant decision (no single answer) [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
הנדון: החלטה בהשגה על קביעת זכאות למענק עבודה
לאחר שעיינתי בהשגתך, החלטתי לקבל את ההשגה בחלקה. ניתן לערער לבית המשפט המחוזי.`,
  },
  {
    name: "real catalog: Bituach Leumi overpaid benefit (must stay btl_overpaid) [L6]",
    expect: "btl_overpaid_benefit_repayment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הנדון: חוב בקצבאות - תשלום יתר
שולמה לך גמלה שלא כדין. אין לכך קשר למענק עבודה.`,
  },
  {
    name: "real near-miss: refund decision [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים
החזר מס לשנת 2024
בקשתך להחזר מס (טופס 135) נבדקה, ויוחזרו לך 1,200 ש"ח.`,
  },
  {
    name: "real near-miss: annual return demand [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
דרישה להגשת דוח שנתי
עליך להגיש דוח לשנת המס 2024 על גבי טופס 1301.`,
  },
  {
    name: "header rule: BTL preferred-work grant decision, marker in the body (reader picks) [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
קביעת זכאות למענק עבודה מועדפת
פקיד התביעות החליט כי אתה זכאי. המענק ידווח לרשות המסים.`,
  },
  {
    name: "header rule: municipal arnona garnishment (Form 9, no BTL) [L6; the L7 entry is held back]",    expect: "arnona_garnishment_order",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת גבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
בגין חוב ארנונה. פקיד הגבייה: פלוני בדיקה. על פי פקודת המסים (גביה).`,
  },
  {
    name: "header rule: Execution Office garnishment [L6]",    expect: "execution_garnishment",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדיקה
הודעת עיקול
תיק הוצאה לפועל מספר בדיקה. הזוכה: חברת בדיקה. עיקול על נכס מסוים שבידי צד שלישי.`,
  },
  {
    name: "real near-miss: bank letter: a BTL garnishment was received [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ
לקוח נכבד,
הודעה על קבלת צו עיקול
ברצוננו להודיעך כי התקבל בבנק צו עיקול מאת המוסד לביטוח לאומי על חשבונך. לבירורים פנה לביטוח לאומי.`,
  },
  {
    name: "real near-miss: bank letter quotes full title, no collector named [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה
התקבל אצלנו צו עיקול נכסי החייב הנמצאים בידי צד שלישי מאת ביטוח לאומי. היתרה בחשבונך עוקלה.`,
  },
  {
    name: "real near-miss: employer letter: salary garnishment from BTL [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת בדיקה בע"מ - משאבי אנוש
לעובד פלוני בדיקה
קיבלנו צו עיקול שכר מהמוסד לביטוח לאומי, ולכן ינוכה סכום ממשכורתך.`,
  },
  {
    name: "real catalog: BTL debt balance notice mentioning future garnishments [L6]",
    expect: "btl_debt_balance_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על יתרת חוב
קיימת יתרת חוב בדמי ביטוח. אם החוב לא ישולם, ננקוט הליכי גבייה לרבות צו עיקול.`,
  },
  {
    name: "real near-miss: Tax Authority garnishment (Form 9, Tax Authority) [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
חוב מס הכנסה. פקיד הגבייה.`,
  },
  {
    name: "real near-miss: BTL offset notice (no entry) [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על קיזוז
החוב בדמי ביטוח יקוזז מקצבת הילדים המשולמת לך.`,
  },
  {
    name: "real near-miss: Execution Office cancellation [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
צו לביטול עיקול
תיק הוצאה לפועל. הזוכה: חברת בדיקה.`,
  },
  {
    name: "real near-miss: Fines center garnishment [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות אגרות והוצאות
צו עיקול
חוב קנס. צד שלישי.`,
  },
  {
    name: "real catalog: BTL claims decision mentioning garnishment protection [L6]",
    expect: "btl_benefit_claim_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
פקיד התביעות
הוחלט לאשר את תביעתך. הגמלה אינה ניתנת לעיקול.`,
  },
  // L6 review round 1: the reviewer's probes, with the outcome now given.
  {
    name: "real near-miss: objection decision phrased 'ההחלטה בהשגתך' (L6 review R1)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה תל אביב 1
הנדון: ההחלטה בהשגתך על הודעת השומה לשנת המס 2024
לאחר בחינת השגתך הוחלט לקבלה בחלקה. ההכנסה החייבת תעמוד על 100,000 ש"ח. רשאי אתה לערער לבית המשפט המחוזי.`,
  },
  {
    name: "real near-miss: order under 152(b) titled 'צו שומה' (L6 review R2)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה חיפה
צו שומה לפי סעיף 152(ב) לפקודת מס הכנסה
השגתך על הודעת השומה לשנת המס 2023 נדחתה. ההכנסה החייבת נקבעה ל-200,000 ש"ח.`,
  },
  {
    name: "real near-miss: VAT assessment, 'מע'מ' only (L6 review R3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מע"מ ירושלים
הודעת שומה לפי מיטב השפיטה
חישוב המס: מס עסקאות 12,000 ש"ח. יתרת המס לתשלום: 12,000 ש"ח. ניתן להגיש השגה.`,
  },
  {
    name: "real near-miss: BTL self-employed final assessment, 'הביטוח הלאומי' letterhead naming income tax (L6 review R4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח הלאומי - סניף בדיקה
שומה סופית לעצמאי לשנת 2024
דמי הביטוח חושבו לפי ההכנסה החייבת בהודעת השומה של מס הכנסה. יתרת חוב: 1,500 ש"ח.`,
  },
  {
    name: "real near-miss: accountant letter spelled out 'רואה חשבון' (L6 review R5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
פלוני בדיקה - רואה חשבון
לכבוד אלמוני בדיקה
הנדון: הודעת השומה מפקיד השומה לשנת המס 2025
ההכנסה החייבת שנקבעה גבוהה מהדוח. מומלץ להגיש השגה תוך 30 יום.`,
  },
  {
    name: "real near-miss: Tax Authority collection: demand quoting assessment and taxable income (L6 review R6)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס הכנסה, מחלקת גבייה
התראה לפני נקיטת הליכי גבייה
לפי הודעת השומה לשנת המס 2023 (הכנסה חייבת 90,000 ש"ח) נותרה יתרת המס לתשלום בסך 3,000 ש"ח. אם לא תשלם יוטל עיקול.`,
  },
  {
    name: "real near-miss: income tax collection garnishment order citing the assessment (L6 review R7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס הכנסה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה), פקיד הגבייה. חוב מס לפי הודעת השומה, הכנסה חייבת לשנת 2023.`,
  },
  {
    name: "real near-miss: refund offset notice quoting assessment (L6 review R8)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מס הכנסה
הודעה על קיזוז
החזר המס שנקבע בהודעת השומה לשנת המס 2024 (חישוב המס מצורף) קוזז כנגד חוב קיים.`,
  },
  {
    name: "real near-miss: request to file a 135 / documents before assessment (L6 review R9)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה רמת גן
בקשה להמצאת מסמכים
לצורך עריכת הודעת שומה לשנת המס 2024 וחישוב המס, נא להמציא טופס 106 ואישורי ניכוי.`,
  },
  {
    name: "real near-miss: work grant objection decision 'ההחלטה בהשגתך' (L6 review R10)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
הנדון: ההחלטה בהשגתך על קביעת הזכאות למענק עבודה לשנת 2024
השגתך נדחתה. ניתן לערער לבית המשפט המחוזי.`,
  },
  {
    name: "real near-miss: work grant documents request (L6 review R11)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
לצורך קביעת זכאותך למענק עבודה לשנת המס 2025 נא להמציא תלושי שכר לחודשים ינואר-דצמבר תוך 30 יום.`,
  },
  {
    name: "real near-miss: work grant re-determination with excess (decision correction) (L6 review R12)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
תיקון קביעת זכאות למענק עבודה לשנת 2023
לאחר בדיקה נמצא כי שולם לך מענק עבודה ביתר. סכום היתר: 800 ש"ח. דרישה להחזר תישלח בנפרד.`,
  },
  {
    name: "real catalog: BTL income support decision mentioning work grant and Tax Authority (L6 review R13)",
    expect: "btl_benefit_claim_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד התביעות
החלטה: קביעת זכאות לגמלת הבטחת הכנסה
לפי נתוני רשות המסים קיבלת מענק עבודה, שאינו נחשב הכנסה. הוחלט כי את זכאית.`,
  },
  {
    name: "real near-miss: work grant rejection mentioning 'הודעת שומה' for income data (false neg ok) (L6 review R15)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת זכאות למענק עבודה לשנת 2024
לפי הודעת השומה שלך הכנסתך עולה על התקרה ולכן אינך זכאי.`,
  },
  {
    name: "real near-miss: municipal garnishment under Taxes Collection, exempting BTL benefits (L6 review R16)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת גבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה), פקיד הגבייה של העירייה מורה לעקל. העיקול לא יחול על גמלאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: Execution Office garnishment mentioning BTL (L6 review R17)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - לשכת ההוצאה לפועל
צו עיקול נכסים בידי צד שלישי
החייב: פלוני בדיקה. הזוכה: המוסד לביטוח לאומי. לפי חוק ההוצאה לפועל.`,
  },
  {
    name: "real near-miss: bank letter: BTL garnishment received (L6 review R18)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ
הודעה ללקוח על עיקול בחשבון
התקבל בבנק צו לעיקול נכסים מאת המוסד לביטוח לאומי, פקיד הגבייה. הסכום עוקל.`,
  },
  {
    name: "real near-miss: BTL payment plan approval mentioning cancellation (L6 review R20)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - מחלקת ביטוח וגבייה
אישור הסדר תשלומים
הסדר התשלומים לחוב בדמי ביטוח אושר. לאחר תשלום השובר הראשון תישלח הוראת ביטול עיקול לצד השלישי.`,
  },
  {
    name: "real near-miss: Execution Office cancellation mentioning BTL (L6 review R23)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדיקה
צו ביטול עיקול
בתיק שבו הזוכה הוא המוסד לביטוח לאומי, העיקול בוטל.`,
  },
  {
    name: "real near-miss: employer letter quoting BTL cancellation (L6 review R24)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת בדיקה בע"מ - מחלקת שכר
התקבל צו לביטול העיקול מהמוסד לביטוח לאומי. החל מהמשכורת הבאה לא ינוכה סכום.`,
  },
  {
    name: "real catalog: BTL overpaid benefit repayment mentioning garnishment (L6 review R25)",
    expect: "btl_overpaid_benefit_repayment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על חוב בקצבאות - תשלום יתר
שולמה לך קצבה ביתר. אם לא תשלם יוטל צו לעיקול נכסים על ידי פקיד הגבייה.`,
  },
  {
    name: "real near-miss: Tax Authority work grant: BTL 'עבודה מועדפת' excluded (L6 review R26)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
קביעת זכאות למענק עבודה מועדפת - רשות המסים מסרה נתונים
הוחלט כי אתה זכאי.`,
  },
  {
    name: "real near-miss: Arnona objection answer mentioning taxable assessment (L6 review R27)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
`,
  },
  {
    name: "real near-miss: fines center demand mentioning garnishment (L6 review R28)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות, אגרות והוצאות
דרישה לתשלום
אם לא תשלם, יוטל צו לעיקול נכסים לפי פקודת המסים (גבייה), פקיד הגבייה.`,
  },
  {
    name: "real near-miss: Income tax: notice of assessment for an advance (מקדמות) - not an assessment (L6 review R29)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס הכנסה
הודעה על קביעת מקדמות לשנת המס 2026
לפי חישוב המס בשומה האחרונה, הודעת השומה לשנת 2024, נקבע שיעור מקדמות 6%.`,
  },
  {
    name: "real near-miss: notice naming its representative 'מייצג: ... רו'ח' (L6 review F1)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה תל אביב 4
הודעת שומה לשנת המס 2025
הנישום: פלוני בדיקה. מייצג: אלמוני בדיקה רו"ח.
הכנסה חייבת: 150,000 ש"ח. יתרת המס לתשלום: 3,000 ש"ח. ניתן להגיש השגה לפי סעיף 150.`,
  },
  {
    name: "real near-miss: notice with 'הכנסה חייבת' only as table 'סה'כ הכנסה' (no topic words) (L6 review F3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
פקיד שומה חולון
הודעת שומה לשנת 2025
סה"כ הכנסות: 80,000. מס מחושב: 4,000. החזר: 600 ש"ח.`,
  },
  {
    name: "real near-miss: work grant decision with 'החלטה' heading only (L6 review F7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
הודעה על החלטה בתביעה למענק עבודה לשנת 2025
הוחלט כי הינך זכאי. סכום המענק 3,500 ש"ח.`,
  },
  {
    name: "real near-miss: repayment demand: 'דרישה להשבת' wording (L6 review F8)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
דרישה להשבת מענק עבודה ששולם ביתר
עליך להשיב 900 ש"ח בתוספת הפרשי הצמדה תוך 90 יום.`,
  },
  {
    name: "real near-miss: BTL order with 'צו עיקול' heading only (L6 review F9)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
הודעה על צו עיקול
הוטל צו עיקול על חשבונך בבנק בגין חוב בדמי ביטוח לפי פקודת המסים (גבייה).`,
  },
  {
    name: "real near-miss: BTL cancellation phrased 'ביטול עיקול' (L6 review F10)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על ביטול עיקול
העיקול שהוטל בגין חוב בדמי ביטוח בוטל.`,
  },
  {
    name: "real near-miss: accountant 'רואת חשבון' naming פקיד השומה (L6 review R31)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
אלמונית בדיקה, רואת חשבון
לכבוד פלוני בדיקה
פקיד השומה שלח לך הודעת שומה לשנת המס 2025. ההכנסה החייבת שנקבעה תואמת את הדוח.`,
  },
  {
    name: "real near-miss: Tax Authority VAT refund 'מע'מ' with 'שומה עצמית' (L6 review R32)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מע"מ חיפה
הודעת השומה על הדוח התקופתי
הדוח שהגשת נחשב שומה עצמית. יתרת המס: 0.`,
  },
  {
    name: "real near-miss: Tax Authority garnishment under Ordinance listing exempt BTL allowances (L6 review R34)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מחלקת גבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
פקיד הגבייה, לפי פקודת המסים (גבייה). אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: work grant claim received ack (L6 review R35)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
אישור קבלת תביעה לקבלת מענק עבודה
התביעה תיבדק לצורך קביעת הזכאות.`,
  },
  // L6 review round 2: the reviewer's probes, with the outcome now given.
  {
    name: "real near-miss: assessment listing BTL allowance as income 'המוסד לביטוח לאומי' (L6 review 2 N7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה באר שבע
הודעת שומה לשנת המס 2025
ההכנסה החייבת כוללת דמי לידה ששולמו על ידי המוסד לביטוח לאומי. חישוב המס מצורף.`,
  },
  {
    name: "real near-miss: assessment with word 'רוח' (rauch normalizes to it) (L6 review 2 N8)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה אשדוד
הודעת שומה לשנת המס 2025
הכנסה חייבת: 70,000. ממצא: הכנסות מאנרגיית רוח שלא דווחו. יתרת המס לתשלום: 900.`,
  },
  {
    name: "real near-miss: bank notice of BTL cancellation 'הבנק קיבל צו לביטול העיקול' (L6 review 2 W2)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ
הודעה ללקוח
הבנק קיבל מהמוסד לביטוח לאומי צו לביטול העיקול. היתרה שוחררה.`,
  },
  {
    name: "real near-miss: municipality cancellation citing BTL benefits (L6 review 2 W3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת גבייה
צו ביטול עיקול
העיקול שהוטל לפי פקודת המסים (גבייה) בוטל. יש להעביר קצבאות ביטוח לאומי לחשבון החייב.`,
  },
  {
    name: "real near-miss: Tax Authority collection cancellation mentioning BTL (L6 review 2 W4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד הגבייה
צו לביטול עיקול
העיקול בוטל. העתק: המוסד לביטוח לאומי.`,
  },
  {
    name: "real near-miss: BTL garnishment order to a third party for a benefits overpayment (not contributions) (L6 review 2 W5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
חוב בגין גמלה ששולמה ביתר. לפי פקודת המסים (גבייה).`,
  },
  {
    name: "real near-miss: BTL 'הודעה על כוונה' to garnish (warning, no order yet) (L6 review 2 W6)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על כוונה להטיל צו לעיקול נכסים
חוב בדמי ביטוח לא שולם. אם לא תשלם תוך 14 יום, פקיד הגבייה יטיל עיקול.`,
  },
  {
    name: "real near-miss: work grant: BTL notice of grant counted as income (L6 review 2 W7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
החלטה בתביעה לדמי אבטלה
לפי קביעת זכאות למענק עבודה מרשות המסים, המענק אינו נחשב הכנסה.`,
  },
  {
    name: "real near-miss: Tax Authority: 'הודעה על קביעת זכאות' for a disabled person's tax credit (not grant) mentioning grant (L6 review 2 W8)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת זכאות לנקודות זיכוי לעולה חדש
הזכאות אינה משפיעה על מענק עבודה.`,
  },
  {
    name: "real near-miss: assessment for 'מס הכנסה' on BTL letterhead quoted by employer 'מחלקת שכר' (L6 review 2 W10)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת בדיקה בע"מ - מחלקת שכר
מצורפת הודעת השומה שקיבלת מפקיד השומה. ההכנסה החייבת לפי טופס 106.`,
  },
  {
    name: "real near-miss: lawyer letter 'עו'ד' quoting assessment (L6 review 2 W11)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
פלוני בדיקה, עו"ד
לכבוד אלמוני בדיקה
הנדון: הודעת השומה של מס הכנסה לשנת המס 2024. ההכנסה החייבת שנקבעה שגויה; נגיש השגה בשמך.`,
  },
  {
    name: "real near-miss: Real-estate tax via 'מיסוי מקרקעין' abbreviation missing: 'שומת מס שבח' spelled 'שבח מקרקעין' (L6 review 2 W12)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - משרד אזורי מקרקעין
הודעת שומה לפי חוק מיסוי מקרקעין
ההכנסה החייבת. השבח: 300,000.`,
  },
  {
    name: "real near-miss: BTL self-employed advances 'הודעה על דמי ביטוח' with 'שומה' and 'הכנסה חייבת' (L6 review 2 W13)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח הלאומי - סניף בדיקה
הודעת שומה סופית לעצמאי לשנת 2024
דמי הביטוח חושבו לפי ההכנסה החייבת ממס הכנסה. יתרת חוב 800.`,
  },
  {
    name: "real near-miss: Arnona letter mentioning 'צו לעיקול נכסים' and 'דמי ביטוח' (none) (L6 review 2 W14)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עירית בדיקה - אגף הגבייה
צו לעיקול נכסים
חוב ארנונה. פקיד הגבייה. אין לעקל דמי ביטוח לאומי.`,
  },
  {
    name: "real near-miss: water corp order 'תאגיד המים' under Ordinance (L6 review 2 W15)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים בדיקה בע"מ
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה), פקיד הגבייה של התאגיד. חוב בגין צריכת מים.`,
  },
  {
    name: "real near-miss: Tax Authority order spelled 'רשות המיסים' exempting BTL allowances (L6 review 2 V1)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המיסים - פקיד הגבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה). אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: local council 'מועצה מקומית' (no ה) order exempting BTL allowances (L6 review 2 V2)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מועצה מקומית בדיקה - מחלקת גבייה
צו לעיקול נכסים
פקיד הגבייה. אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: lawyer 'עורכת דין' letter quoting assessment (L6 review 2 V3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
אלמונית בדיקה, עורכת דין
הנדון: הודעת השומה לשנת המס 2024. ההכנסה החייבת שנקבעה שגויה.`,
  },
  {
    name: "real near-miss: lawyer 'ב'כ' / 'בא כוחך' quoting assessment (L6 review 2 V4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד בדיקה ושות'
הנדון: הודעת שומה ממס הכנסה לשנת המס 2024
כבא כוחך, בדקנו את ההכנסה החייבת. נגיש השגה.`,
  },
  {
    name: "real near-miss: municipality cancellation spelled 'עיריית' citing BTL (L6 review 2 V5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת גבייה
צו לביטול עיקול
העיקול בוטל. אין לעכב קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: BTL 'התראה לפני עיקול' quoting the order title (L6 review 2 V6)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
התראה לפני הטלת צו לעיקול נכסים
חוב בדמי ביטוח. אם לא ישולם תוך 14 יום, יוטל עיקול.`,
  },
  // L6 review round 3: the reviewer's probes that don't need a held-back entry, with the outcome now given.
  {
    name: "real near-miss: income-tax order 'פקיד שומה' (no ה) exempting BTL allowances (L6 review 3 A1)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מס הכנסה - פקיד שומה חיפה, מחלקת גבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
פקיד הגבייה. אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: regional council 'המועצה האיזורית' order (L6 review 3 A2)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המועצה האיזורית בדיקה
צו לעיקול נכסים
פקיד הגבייה. אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: water corporation order (L6 review 3 A3)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים בדיקה בע"מ
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה). פקיד הגבייה. אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: Fines Center order (L6 review 3 A4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות, אגרות והוצאות
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
פקיד הגבייה. אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: Fines Center cancellation (L6 review 3 A5)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
צו לביטול עיקול
פקיד הגבייה. קצבאות ביטוח לאומי ישוחררו. העתק לחייב.`,
  },
  {
    name: "real near-miss: bank notice 'התקבל אצלנו' of BTL order (L6 review 3 A6)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - סניף 999
לכבוד בעל החשבון
התקבל אצלנו צו עיקול נכסי החייב הנמצאים בידי צד שלישי מאת המוסד לביטוח לאומי, בגין חוב בדמי ביטוח.`,
  },
  {
    name: "real near-miss: BTL refusal of request to cancel (L6 review 3 A7)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
הנדון: בקשתך לצו לביטול עיקול
בקשתך נדחתה. העיקול נשאר בתוקף עד לתשלום החוב בדמי ביטוח.`,
  },
  {
    name: "real near-miss: real estate notice 'מס השבח' / 'מסוי מקרקעין' ktiv haser (L6 review 3 A8)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד שומה מקרקעין
הודעת שומה לפי חוק מסוי מקרקעין
שומה עצמית שהגשת. מס השבח לתשלום.`,
  },
  {
    name: "real near-miss: annual-return receipt 'הודעת שומה תישלח' (L6 review 3 A9)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מס הכנסה - פקיד שומה ירושלים 1
אישור קבלת הדוח השנתי לשנת המס 2024 (שומה עצמית)
הודעת שומה תישלח אליך לאחר בדיקת הדוח.`,
  },
  {
    name: "real near-miss: objection decision 'החלטת פקיד השומה בהשגה' (L6 review 3 A10)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מס הכנסה - פקיד שומה תל אביב 1
החלטת פקיד השומה בהשגה על הודעת השומה לשנת המס 2023
ההכנסה החייבת נקבעה מחדש.`,
  },
  {
    name: "real near-miss: lawyer letter 'עו'ד' + 'לקוחתנו' (L6 review 3 A11)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
כהן ושות' - עו"ד
הנדון: הודעת השומה ללקוחתנו לשנת המס 2024. ההכנסה החייבת שנקבעה שגויה. פקיד השומה טעה.`,
  },
  {
    name: "real near-miss: accountants plural 'רואי חשבון' + 'מרשתנו' (L6 review 3 A12)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לוי את כהן, רואי חשבון
הנדון: הודעת שומה ממרשתנו - פקיד השומה. ההכנסה החייבת. נגיש השגה.`,
  },
  {
    name: "real near-miss: lawyer 'ב'כ הנישום' (L6 review 3 A13)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ב"כ הנישום
הנדון: הודעת השומה מאת פקיד השומה לשנת המס 2024. ההכנסה החייבת שגויה.`,
  },
  {
    name: "real near-miss: work grant claim ack 'קביעת הזכאות תישלח' (L6 review 3 A14)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
תביעתך למענק עבודה לשנת 2024 התקבלה. קביעת הזכאות תישלח אליך בהמשך.`,
  },
  {
    name: "real near-miss: work grant objection decision 'החלטת פקיד השומה בהשגה' (L6 review 3 A15)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מענק עבודה
החלטת פקיד השומה בהשגה שהגשת על קביעת הזכאות למענק עבודה. ההשגה נדחתה.`,
  },
  {
    name: "real near-miss: tax refund letter 'הדרישה להחזר מס' mentions work grant (L6 review 3 A16)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד שומה ירושלים
הדרישה להחזר מס לשנת 2024 התקבלה. אין בכך כדי לפגוע בזכאותך למענק עבודה.`,
  },
  {
    name: "real near-miss: new-immigrant exemption 'קביעת זכאות' mentions work grant (L6 review 3 A17)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת זכאות לפטור לעולה חדש. החלטה זו אינה משפיעה על מענק עבודה.`,
  },
  {
    name: "real near-miss: reminder/newsletter about work grant (L6 review 3 A18)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
תזכורת: ניתן להגיש תביעה לקבלת מענק עבודה. קביעת הזכאות נעשית לפי ההכנסה.`,
  },
  {
    name: "real near-miss: BTL general letter: 'ביטוח לאומי' + quotes order title in rights leaflet (L6 review 3 A19)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
זכויותיך: אם יוטל עליך צו לעיקול נכסים, תוכל לבקש הסדר. חוב בדמי ביטוח.`,
  },
  {
    name: "real near-miss: BTL debt balance notice mentioning prior order cancelled 'הוראת ביטול עיקול נשלחה' (L6 review 3 A20)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
יתרת חוב בדמי ביטוח. הוראת ביטול עיקול נשלחה לבנק ביום 1.1.2026. נותר חוב.`,
  },
  {
    name: "real near-miss: municipality assessment of arnona 'הודעת שומה' with 'חישוב המס' (L6 review 3 A21)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מנהל הארנונה
הודעת שומה לארנונה לשנת 2026
חישוב המס לפי שטח הנכס.`,
  },
  {
    name: "real near-miss: order 'רשות המסים' typo 'רשות המיסים והמכס' with BTL (L6 review 3 A22)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המיסים והמכס - פקיד גבייה
צו לעיקול נכסי החייב. אין לעקל קצבאות ביטוח לאומי.`,
  },
  {
    name: "real near-miss: cancellation from 'פקיד שומה' (no ה) without 'מס הכנסה' (L6 review 3 A23)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
פקיד שומה חיפה - גבייה
צו לביטול עיקול. קצבאות ביטוח לאומי ישוחררו. הצד השלישי.`,
  },
  {
    name: "real near-miss: VAT spelled 'מע'מ' variant 'מעמ' and 'שומת מס' (L6 review 3 A24)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - משרד מעמ חיפה
הודעת שומה. חישוב המס לתקופה.`,
  },
  {
    name: "real near-miss: BTL overpaid benefit order 'שולמה ביתר' (no ש prefix) (L6 review 3 A25)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו לעיקול נכסים בגין קצבה שולמה ביתר. החייב.`,
  },
  // Final re-review: garnishment orders, cancellations and Execution Office documents that cite a bill or demand (no garnishment entry is in the catalog), and real demands that warn of an order.
  {
    name: "real near-miss: A1 BTL order to bank, 'הורה פקיד הגבייה', 'נא לעכב', recites דרישת תשלום (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - מחלקת גבייה
אל: בנק בדיקה בע"מ
צו עיקול
לפי פקודת המסים (גבייה) הורה פקיד הגבייה על עיקול כספי החייב פלוני בדיקה, בגין חוב בדמי ביטוח שלא שולם לאחר דרישת תשלום. נא לעכב כספים עד לסך 8,000 ש"ח.`,
  },
  {
    name: "real near-miss: A2 BTL order to employer, 'לעכב כספים', recites דרישת חוב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ביטוח לאומי
אל: המעסיק חברת בדיקה בע"מ
צו עיקול
החייב לא שילם חוב בדמי ביטוח ולא נענה לדרישת חוב. עליכם לעכב כספים המגיעים לו ממשכורתו ולהעבירם לנו.`,
  },
  {
    name: "real near-miss: A3 BTL order headed 'צו עיקול' recites 'תזכורת' + יתרת חוב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
לכבוד בנק בדיקה
צו עיקול
לאחר תזכורת ששלחנו לחייב, יתרת חוב בדמי ביטוח לא שולמה. הורה פקיד הגבייה לעכב את הכספים בחשבון.`,
  },
  {
    name: "real near-miss: A4 BTL order for overpaid benefit, 'צו עיקול', 'תשלומי יתר' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
אל: בנק בדיקה
צו עיקול
חוב בגין תשלומי יתר של קצבה ששולמה בטעות. הורה פקיד הגבייה על עיכוב כספים בחשבון החייב.`,
  },
  {
    name: "real near-miss: A5 BTL order 'הודעה על הטלת עיקול' with 'הודעה על יתרת חוב' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על הטלת עיקול
בהמשך להודעה על יתרת חוב בדמי ביטוח, הוטל עיקול על חשבון הבנק שלך.`,
  },
  {
    name: "real near-miss: A6 City order 'צו עיקול' to bank, recites מכתב דרישה (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - אגף הגבייה
אל: בנק בדיקה בע"מ
צו עיקול
חוב ארנונה של החייב פלוני בדיקה לא שולם למרות מכתב דרישה. הורה פקיד הגבייה לעכב כספים בחשבון. פקודת המסים (גבייה).`,
  },
  {
    name: "real near-miss: A7 City order 'צו עיקול', recites דרישה לתשלום מיידי (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
אל: בנק בדיקה
צו עיקול
חוב ארנונה לא שולם גם לאחר דרישה לתשלום מיידי. נא לעכב את כספי החייב עד לסך 4,000 ש"ח.`,
  },
  {
    name: "header rule: A8 City order with exact form-9 title reciting הודעת התשלום (arnona_bill) (final re-review)",    expect: "arnona_garnishment_order",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
חוב ארנונה כללית לפי הודעת התשלום לשנת 2026 לא שולם.`,
  },
  {
    name: "real near-miss: A9 City order 'צו עיקול' reciting 'חשבון הארנונה' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
אל: בנק בדיקה
צו עיקול
חשבון הארנונה של החייב לא שולם. נא לעכב כספים.`,
  },
  {
    name: "real near-miss: A10 Fines Center order 'צו עיקול' to bank recites דרישת תשלום (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
אל: בנק בדיקה
צו עיקול
קנס שלא שולם לאחר דרישת תשלום ותוספת פיגורים. נא לעכב כספים בחשבון החייב.`,
  },
  {
    name: "real near-miss: A11 Fines Center vehicle seizure order recites דרישה לתשלום חוב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
צו עיקול רכב
לאחר דרישה לתשלום חוב שלא נענתה, הוחלט לעכב את רכב החייב. קנס ותוספת פיגורים.`,
  },
  {
    name: "real near-miss: A12 City parking-fine order with form-9 title reciting הודעת תשלום קנס (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - אגף החניה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
קנס חניה לפי הודעת תשלום קנס (דוח חניה 123) לא שולם.`,
  },
  {
    name: "real near-miss: A13 Water corp order with form-9 title reciting החשבון התקופתי (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים בדיקה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
חוב בגין צריכת מים לפי החשבון התקופתי לא שולם. מועד אחרון לתשלום חלף.`,
  },
  {
    name: "real near-miss: A14 Water corp order 'צו עיקול' after disconnection warning (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים בדיקה
צו עיקול
לאחר התראה לפני ביצוע פעולת ניתוק אספקת מים, החוב השוטף לא שולם. נא לעכב כספים.`,
  },
  {
    name: "real near-miss: A15 Traffic-fine (police) order with form-9 title reciting ברירת משפט (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משטרת ישראל
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
קנס לפי הודעת תשלום קנס (ברירת משפט) לפי פקודת התעבורה לא שולם.`,
  },
  {
    name: "real near-miss: B1 BTL release 'שחרור עיקול' recites דרישת תשלום (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על שחרור עיקול
החוב בדמי ביטוח נשוא דרישת התשלום שולם. העיקול שוחרר.`,
  },
  {
    name: "real near-miss: B2 BTL 'הסרת עיקול' recites תזכורת (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הסרת עיקול
בהמשך לתזכורת, יתרת חוב בדמי ביטוח שולמה. העיקול מבוטל והוסר מחשבונך.`,
  },
  {
    name: "real near-miss: B3 City 'ביטול הצו' recites מכתב דרישה (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
ביטול הצו
חוב ארנונה נשוא מכתב דרישה שולם. העיקול שהוטל על חשבונך מבוטל.`,
  },
  {
    name: "real near-miss: B4 City 'שחרור עיקול' recites דרישה לתשלום מיידי (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
שחרור עיקול
לאחר דרישה לתשלום מיידי שולם חוב הארנונה. העיקול שוחרר.`,
  },
  {
    name: "real near-miss: B5 Fines Center 'הסרת עיקול' recites דרישה לתשלום חוב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
הודעה על הסרת עיקול
החוב נשוא דרישה לתשלום חוב שולם. הקנס ותוספת פיגורים שולמו. העיקול הוסר מן החשבון.`,
  },
  {
    name: "real near-miss: C1 Execution 'אזהרה' (prefixed בהוצאה לפועל), arnona creditor, דרישה בכתב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מדינת ישראל - מערכת האכיפה
אזהרה
הזוכה: עיריית בדיקה. החייב: פלוני בדיקה.
נפתח נגדך תיק בהוצאה לפועל בגין חוב ארנונה, לאחר דרישה בכתב שלא נענתה.`,
  },
  {
    name: "real near-miss: C2 collection lawyer letter for BTL? (lawyer quotes דרישת תשלום) (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
משרד עו"ד בדיקה, בשם המוסד לביטוח לאומי
מכתב התראה
בהמשך לדרישת תשלום שנשלחה אליך, חוב בדמי ביטוח טרם שולם. אם לא ישולם תוך 7 ימים, נפעל לעיקול נכסיך.`,
  },
  {
    name: "real near-miss: C3 Execution 'אזהרה' for fines center (רשות האכיפה only) (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה
אזהרה
המרכז לגביית קנסות - דרישה לתשלום חוב לא נענתה; תיק נפתח בהוצאה-לפועל? לא. תוספת פיגורים.`,
  },
  {
    name: "real catalog: C4 private collection agency for city, 'חברת גבייה' (final re-review)",
    expect: "arnona_first_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת הגבייה בדיקה בע"מ מטעם עיריית בדיקה
מכתב דרישה
חוב ארנונה בסך 3,000 ש"ח. פקודת המסים (גבייה).`,
  },
  {
    name: "real near-miss: D1 bank notice: account seized, recites BTL דרישת חוב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ
הודעה ללקוח על עיקול
התקבלה בבנק הודעה מביטוח לאומי על עיקול בגין דרישת חוב בדמי ביטוח. הכספים עוכבו.`,
  },
  {
    name: "real near-miss: D2 employer notice: salary seized by BTL after תזכורת (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
חברת בדיקה בע"מ - משאבי אנוש
הודעה לעובד
קיבלנו מהמוסד לביטוח לאומי הוראה לעכב חלק ממשכורתך, לאחר תזכורת על יתרת חוב בדמי ביטוח.`,
  },
  {
    name: "header rule: E1 real BTL demand warning 'עיקול נכסים בידי צד שלישי' (final re-review)",    expect: "btl_payment_demand",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
דרישת תשלום
חוב בדמי ביטוח 3,000 ש"ח. אם לא ישולם, ננקוט הליכי גבייה לרבות עיקול נכסים בידי צד שלישי.`,
  },
  {
    name: "real catalog: E2 real BTL demand warning 'צו עיקול' (allowed) (final re-review)",
    expect: "btl_payment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
דרישת תשלום
חוב בדמי ביטוח 3,000 ש"ח. אם לא ישולם, יוצא צו עיקול.`,
  },
  {
    name: "real catalog: E3 real arnona first demand warning 'צו לעיקול' (final re-review)",
    expect: "arnona_first_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
מכתב דרישה
חוב ארנונה 2,000 ש"ח. אם לא ישולם תוך 30 יום, יוטל צו לעיקול נכסים לפי פקודת המסים (גבייה).`,
  },
  {
    name: "real catalog: E4 real arnona immediate demand warning 'עיקול' (final re-review)",
    expect: "arnona_demand_immediate",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
דרישה לתשלום מיידי
חוב ארנונה טרם שולם. אם לא תשלם מיד, נטיל עיקול על נכסיך.`,
  },
  {
    name: "header rule: E5 real fines demand mentioning 'עקול' (ktiv haser) (final re-review)",    expect: "fines_center_demand",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
דרישה לתשלום חוב
קנס ותוספת פיגורים. אם לא ישולם, יינקטו הליכי עקול.`,
  },
  {
    name: "real catalog: E6 real BTL reminder 'צו עיקול' (final re-review)",
    expect: "btl_debt_reminder",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ביטוח לאומי
תזכורת
יתרת חוב בדמי ביטוח 1,200 ש"ח. אי תשלום יביא להוצאת צו עיקול.`,
  },
  {
    name: "real catalog: E7 real overpayment letter, 'עיקול' (final re-review)",
    expect: "btl_overpaid_benefit_repayment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
תשלום יתר
שולמה לך קצבה בטעות. אם הסכום לא יוחזר, ייתכן עיקול.`,
  },
  {
    name: "real catalog: E8 real arnona bill (final re-review)",
    expect: "arnona_bill",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעת תשלום
ארנונה כללית לשנת 2027.`,
  },
  {
    name: "real near-miss: F1 Execution Office warning, fines-center creditor, no excluded names (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מערכת האכיפה - אזהרה
הזוכה: המרכז לגביית קנסות. בקשה לביצוע הוגשה בהוצאה לפועל.
החוב: קנס ותוספת פיגורים לפי דרישה לתשלום חוב שלא שולמה.`,
  },
  {
    name: "real near-miss: F2 notice to debtor of order, 'הודעה לחייב על עיקול', city, recites מכתב דרישה (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
הודעה לחייב על הטלת עיקול
חוב ארנונה לא שולם לאחר מכתב דרישה. הוטל עיקול על חשבונך בבנק בדיקה.`,
  },
  {
    name: "header rule: F3 City order exact T9 + 'תשובה להשגה' recital (final re-review)",    expect: "arnona_garnishment_order",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
חוב ארנונה. השגה נדחתה בתשובה להשגה מיום 1.1.2027.`,
  },
  {
    name: "real near-miss: F4 Fines Center order exact T9 + 'החלטה' on פריסת חוב (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
בעקבות החלטה לבטל את פריסת החוב בשל אי תשלום, החוב בסך 5,000 ש"ח.`,
  },
  {
    name: "real near-miss: F5 City exact T9 + 'הודעה על החלטה להטיל קנס' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
קנס לפי הודעה על החלטה להטיל קנס, חוק הפרות תעבורה מינהליות.`,
  },
  {
    name: "real near-miss: F6 Water corp exact T9 + disconnection decision recital (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
תאגיד המים בדיקה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
בהמשך להחלטת מנהל הרשות על ניתוק אספקת המים, החוב לא שולם.`,
  },
  {
    name: "real near-miss: F7 City order 'צו עיקול' + 'הנחה בארנונה' cancelled (עולה) (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
צו עיקול
הנחה בארנונה לעולה חדש בוטלה והחוב לא שולם. נא לעכב כספים.`,
  },
  {
    name: "header rule: F8 BTL exact T9 (control); the order's title decides (final re-review)",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
דרישת תשלום. חוב בדמי ביטוח.`,
  },
  {
    name: "real near-miss: F9 City order 'צו עיקול' 'בהתאם לסעיף 7 לפקודת המסים (גבייה)' recites מכתב דרישה (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
צו עיקול
בהתאם לסעיף 7 לפקודת המסים (גבייה), ולאחר מכתב דרישה, מעוקלים כספי החייב בחשבונו. חוב ארנונה.`,
  },
  {
    name: "real near-miss: B1x BTL release 'שחרור עיקול' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
שחרור עיקול
החוב בדמי ביטוח שבדרישת תשלום מיום 1.1.2027 שולם. העיקול שוחרר.`,
  },
  {
    name: "real near-miss: B2x Fines Center release 'שחרור עיקול' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
שחרור עיקול
הקנס נשוא דרישה לתשלום חוב שולם. העיקול שוחרר.`,
  },
  // Returned from docs/research/letters/drafts/l4 with the header rule (2026-12-13).
  {
    name: "real catalog: execution_warning",
    expect: "execution_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה
לשכת ההוצאה לפועל בדוגמה
תיק מספר 12-345-67
אזהרה
אל: פלוני בדיקה
הוגשה נגדך בקשת ביצוע של פסק דין. עליך לשלם את החוב הפסוק לפי השובר המצורף בתוך 20 ימים מיום המצאת האזהרה, או להגיש בקשה לצו תשלומים.
אם אין ביכולתך לשלם, עליך להתייצב לחקירת יכולת בלשכת ההוצאה לפועל בתוך 21 ימים.`,
  },
  {
    name: "real catalog: execution_warning (2) a check file",
    expect: "execution_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדוגמה
אזהרה
החייב: פלוני בדיקה. תיק הוצאה לפועל 98-765-43
הזוכה הגיש בקשה לביצוע שטר (שיק). פרטי השטר מצורפים.
באפשרותך להגיש התנגדות בתוך 30 ימים מיום המצאת האזהרה.`,
  },
  {
    name: "real catalog: execution_warning_fixed_sum",
    expect: "execution_warning_fixed_sum",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - לשכת ההוצאה לפועל בדוגמה
אזהרה בתיק לביצוע תביעה על סכום קצוב
הנתבע: פלוני בדיקה. מספר תיק 11-222-33
מצורף העתק כתב התביעה והמסמכים התומכים בו. באפשרותך להגיש התנגדות בצירוף תצהיר בתוך 30 ימים מיום המצאת האזהרה.
אם אין ביכולתך לשלם, באפשרותך להגיש בקשה לצו תשלומים או להתייצב לחקירת יכולת.`,
  },
  {
    name: "real catalog: execution_warning_fixed_sum (2) quotes the creditor's earlier notice",
    expect: "execution_warning_fixed_sum",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדוגמה
אזהרה בתיק לביצוע תביעה על סכום קצוב
אל פלוני בדיקה
התובע צירף לבקשה את ההתראה ששלח אליך בדואר רשום ואת כתב התביעה. סכום התביעה: 4,200 ש"ח.
יש לך 30 ימים מיום המצאת האזהרה להגיש התנגדות.`,
  },
  {
    name: "real catalog: execution_garnishment",
    expect: "execution_garnishment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה
לשכת ההוצאה לפועל בדוגמה
הודעה בדבר עיקול נכס שהעברתו טעונה רישום
החייב: פלוני בדיקה. תיק הוצאה לפועל 44-555-66
לבקשת הזוכה ציווה רשם ההוצאה לפועל על עיקול הרכב שמספרו 12-345-67 ברישום בלבד.`,
  },
  {
    name: "header rule: a land lien that mentions the earlier warning (reader picks)",    expect: "execution_garnishment",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדוגמה
הודעה על העיקול
החייב: פלוני בדיקה. לאחר שהומצאה לך אזהרה ולא שילמת את החוב הפסוק, נרשם עיקול על המקרקעין הרשומים על שמך.
אם החוב לא ישולם בתוך 30 ימים מיום רישום העיקול, ייתכן שהמקרקעין יוצאו למכירה.`,
  },
  {
    name: "header rule: a means summons that warns and names the debt (reader picks)",    expect: "execution_means_investigation",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדוגמה
הזמנה לחקירת יכולת
החייב: פלוני בדיקה. עליך להתייצב לחקירת יכולת בפני רשם ההוצאה לפועל בתאריך הנקוב.
אזהרה: אם לא תתייצב, יראו אותך כחייב המשתמט מתשלום החוב הפסוק.`,
  },
  {
    name: "real near-miss: a restriction notice that mentions the warning (part B's entry)",
    expect: "execution_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדוגמה
התראה על הטלת הגבלה
החייב: פלוני בדיקה. האזהרה הומצאה לך ולא שילמת את החוב הפסוק ולא התייצבת לחקירת יכולת.
רשם ההוצאה לפועל שוקל להטיל עליך הגבלה של עיכוב יציאה מן הארץ.`,
  },
  {
    name: "real catalog: execution_restriction_notice",
    expect: "execution_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - לשכת ההוצאה לפועל בדיקה-ים
תיק מס' AB-12-CD
לכבוד פלוני בדיקה
התראה על הטלת הגבלה
הנך מתבקש לדעת כי רשם ההוצאה לפועל הטיל עליך הגבלה: עיכוב יציאה מן הארץ, הגבלה כלקוח מוגבל מיוחד.
ההגבלה תיכנס לתוקף בתום 30 ימים מיום המצאת התראה זו, אלא אם כן ייפרע החוב או שתתייצב לחקירת יכולת.
יראו אותך כבעל יכולת המשתמט מתשלום חובותיו.`,
  },
  {
    name: "real catalog: execution_restriction_notice (2)",
    expect: "execution_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
התראה בדבר הגבלה
חייב: פלונית בדיקה
הוחלט להגביל אותך מקבל דרכון ישראלי ומשימוש בכרטיס חיוב.
בעבר הומצאה לך אזהרה בתיק זה ולא פעלת לפיה; החוב הפסוק טרם שולם.
ניתן להתייצב לחקירת יכולת בלשכה שבה מתנהל התיק.`,
  },
  {
    name: "real catalog: execution_arrest_warning",
    expect: "execution_arrest_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מדינת ישראל - רשות האכיפה והגבייה
לשכת ההוצאה לפועל בדיקה-ים
התראה בדבר הבאה
לכבוד פלוני בדיקה
הואיל ולא התייצבת לחקירת יכולת שאליה הוזמנת, הורה רשם ההוצאה לפועל על הבאתך.
צו ההבאה יועבר לביצוע משטרת ישראל ויבוצע לא לפני 14 ימים מיום המצאת התראה זו, אלא אם כן ייפרע החוב.`,
  },
  {
    name: "real catalog: execution_arrest_warning (2)",
    expect: "execution_arrest_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
התראה בדבר הבאה
החייבת פלונית בדיקה לא הופיעה לבירור לאחר שהומצאה לה הזמנה לבירור.
אם לא תפרעי את החוב או לא תינתן החלטה אחרת, ניתן יהיה לבצע צו הבאה.
יראו אותך כבעל יכולת המשתמט מתשלום חובותיו וניתן יהיה להטיל עליך הגבלות.`,
  },
  {
    name: "real catalog: execution_means_investigation",
    expect: "execution_means_investigation",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה
לשכת ההוצאה לפועל בדיקה-ים
הזמנה לחקירה
לכבוד פלוני בדיקה
רשם ההוצאה לפועל ציווה על חקירת יכולת בעניינך. עליך להתייצב לפני רשם ההוצאה לפועל ביום ובשעה הנקובים מטה.
עליך להביא את המסמכים המפורטים ולמלא שאלון וכתב ויתור על סודיות.
אם לא תתייצב, יראו אותך כבעל יכולת המשתמט מתשלום חובותיו וניתן יהיה לנקוט נגדך בהליכי הבאה ומאסר.`,
  },
  {
    name: "header rule: execution_means_investigation (2)",    expect: "execution_means_investigation",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
הזמנה לחקירת יכולת
החייב: פלוני בדיקה
הנך מוזמן לחקירת יכולת בלשכה המקורית בשעות קבלת הקהל. בעקבות החקירה יינתן צו תשלומים.
בתיק זה הומצאה לך אזהרה בעבר.`,
  },
  {
    name: "real near-miss: Execution Office first warning that names restrictions and a bring-in order; not part B's entries",
    expect: "execution_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה
לשכת ההוצאה לפועל בדיקה-ים
אזהרה
לכבוד פלוני בדיקה
נפתח נגדך תיק לביצוע פסק דין. עליך לשלם את החוב הפסוק בתוך 20 ימים, או להגיש בקשה לצו תשלומים.
אם אין ביכולתך לשלם, עליך להתייצב לחקירת יכולת בתוך 21 ימים.
אם לא תעשה כן יראו אותך כבעל יכולת המשתמט מתשלום חובותיו, ניתן יהיה להטיל עליך הגבלות כגון עיכוב יציאה מן הארץ והגבלה כלקוח מוגבל מיוחד, ולנקוט נגדך הליכי צו הבאה ומאסר.`,
  },
  {
    name: "real near-miss: Execution Office bank garnishment notice that mentions a means investigation; not part B's entries",
    expect: "execution_garnishment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדיקה-ים
הודעה על העיקול
החייב: פלוני בדיקה
הוטל עיקול על כספים בחשבונך בבנק בדיקה לטובת הזוכה בתיק הוצאה לפועל זה.
ניתן להגיש בקשה לביטול העיקול. אם אינך יכול לשלם, באפשרותך לבקש חקירת יכולת.`,
  },
  {
    name: "title rule: a first warning that says a garnishment notice may follow (its own title)",
    expect: "execution_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
אזהרה
החוב הפסוק לפי פסק הדין. אם לא תשלם, הזוכה רשאי לבקש שתישלח הודעת עיקול לבנק. פלוני בדיקה`,
  },
  {
    name: "header rule: a first warning that names the means summons (reader picks)",    expect: "execution_warning",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
אזהרה
החוב הפסוק לפי פסק הדין. ניתן לבקש חקירת יכולת; אחרת תישלח אליך הזמנה לחקירת יכולת.`,
  },
  {
    name: "header rule: a means summons that names the restriction notice (reader picks)",    expect: "execution_means_investigation",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
הזמנה לחקירת יכולת
בעקבות התראה על הטלת הגבלה שנשלחה אליך, הנך מוזמן לחקירת יכולת.`,
  },
  {
    name: "header rule: a bring-in warning that names the restriction notice",    expect: "execution_arrest_warning",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל
התראה בדבר הבאה
לאחר התראה על הטלת הגבלה, ניתן צו הבאה. משטרת ישראל.`,
  },
  {
    name: "header rule: a means summons with a file number that also says 'warning' (reader picks)",    expect: "execution_means_investigation",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדיקה
הזמנה לחקירת יכולת
מספר תיק: AB-CD. הזוכה: פלוני בדיקה. אזהרה: אם לא תתייצב לחקירת יכולת, יראו אותך כחייב המשתמט.`,
  },
  {
    name: "header rule: a means summons quoting the fixed-sum warning's title",    expect: "execution_means_investigation",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
לשכת ההוצאה לפועל בדיקה
הזמנה לחקירת יכולת
מספר תיק: AB-CD. הזוכה: פלוני בדיקה. לאחר שהומצאה לך אזהרה בתיק לביצוע תביעה על סכום קצוב, עליך להתייצב לחקירת יכולת.`,
  },
  // Returned from docs/research/letters/drafts/l5 with the header rule (2026-12-13).
  {
    name: "real overlap: a bank's own notice of a restricted account (BK-02, in the catalog since L5)",
    expect: "bank_restricted_account_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף בדיקה-ים
הודעה על הגבלת חשבון ולקוח לפי חוק שיקים ללא כיסוי
לכבוד פלוני בדיקה
בחשבונך סורבו עשרה שיקים מסיבת אין כיסוי מספיק בתוך שנים עשר חודשים. החשבון וההגבלה יחולו בתום 15 ימים ממשלוח הודעה זו.
לקוח מוגבל לא יפתח חשבון. ניתן לערער לבית משפט השלום.`,
  },
  {
    name: "real catalog: bank_returned_checks_warning",
    expect: "bank_returned_checks_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה לישראל בע"מ
סניף 123 - רחוב הדוגמה 1, עיר בדיקה
לכבוד: פלוני בדיקה
חשבון מס' 123-4567
תאריך משלוח: 05/01/2027
הנדון: התראה לפי חוק שיקים ללא כיסוי, התשמ"א-1981
הננו להודיעך כי הבנק סירב לפרוע חמישה שיקים שנמשכו על החשבון שבנדון, מהסיבה "אין כיסוי מספיק".
אם יסורבו במשך 12 חודשים עשרה שיקים או יותר, יוטלו על החשבון ובעליו הגבלות למשך שנה אחת.
פרטי השיקים: שיק 101 על סך 450 ש"ח, שיק 102 על סך 1,200 ש"ח, שיק 104, שיק 107, שיק 110.
פרטים בכתב או בעל פה ניתן לקבל במחלקת העו"ש בסניף.`,
  },
  {
    name: "real catalog: bank_returned_checks_warning (2) short heading, digits, quotes the law",
    expect: "bank_returned_checks_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - סניף מרכז העיר (מס' 45)
פלונית בדיקה, רחוב הניסוי 3, עיר בדיקה
מספר חשבון: 45-678-90
התראה
לקוח נכבד, עד היום סורבו 5 שיקים בחשבונך מחמת אין כיסוי מספיק.
לפי סעיף 2(א) לחוק, חשבון יהיה מוגבל (להלן - חשבון מוגבל) ובעליו יהיה מוגבל (להלן - לקוח מוגבל) אם סורבו במשך שנים עשר חודשים עשרה שיקים או יותר.
לקוח מוגבל לא יפתח חשבון. לא ימשוך אדם שיק על חשבון מוגבל.`,
  },
  {
    name: "real catalog: bank_restricted_account_notice",
    expect: "bank_restricted_account_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף 45
לכבוד: פלוני בדיקה ואלמונית בדיקה
חשבון מספר 45-6789
יום משלוח ההודעה: 10/02/2027
הנדון: הודעה על הגבלת חשבון לפי חוק שיקים ללא כיסוי, התשמ"א-1981
הרינו להודיעכם כי בחשבון שבנדון סורבו 11 שיקים בתוך 12 חודשים, ולכן החשבון יהיה חשבון מוגבל ובעליו לקוחות מוגבלים.
תאריך תחילת ההגבלה: 25/02/2027. תאריך סיום ההגבלה: 24/02/2028.
פרטי השיקים שסורבו: מספר השיק, סכומו והתאריך שבו סורב - ראו טבלה מצורפת.
סעיף 10 לחוק: לקוח מוגבל או לקוח מוגבל חמור רשאים לבקש מבית משפט השלום שיבטל הבאת שיק במנין השיקים שסורבו. לא יהוו עילה לערעור פגם שנפל בהתראה או אי קבלת התראה, ובלבד שהבנק שלח התראה.
לסדרי הדין ראו תקנות שיקים ללא כיסוי (סדרי דין).`,
  },
  {
    name: "real catalog: bank_restricted_account_notice (2) the regulations' title, names the earlier warning",
    expect: "bank_restricted_account_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק הדואר בדיקה - סניף עיר בדיקה
אל: פלונית בדיקה, מיופת כוח בחשבון 12-345
הודעת בנק על הגבלה
בהמשך להתראה ששלחנו אליך, הננו להודיעך כי התמלאו התנאים להגבלת החשבון בשל שיקים שסורבו מחמת אין כיסוי מספיק.
תחילת ההגבלה: 01/03/2027. סיום ההגבלה: 29/02/2028. החל מתחילת ההגבלה הבנק לא יפרע שיקים שנמשכו על החשבון.
בנק ישראל רשאי לפרסם את מספרי החשבונות המוגבלים.
כל הודעה אחרת שתישלח אליך לפי החוק תוסיף על הודעת הבנק ולא תגרע ממנה.`,
  },
  {
    name: "adversarial: a restriction notice that names the earlier warning (\"further to the warning under the law\")",
    expect: "bank_restricted_account_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - סניף 9
לכבוד פלוני בדיקה, חשבון 9-8765
הודעה על הגבלה
בהמשך להתראה לפי חוק שיקים ללא כיסוי ששלחנו אליך, סורבו בחשבונך 10 שיקים ויותר. החשבון יהיה חשבון מוגבל. תחילת ההגבלה: 01/06/2027.
פרטי השיקים מצורפים.`,
  },
  {
    name: "adversarial: a warning that says a restriction notice will follow",
    expect: "bank_returned_checks_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה - סניף 9
לכבוד פלונית בדיקה, חשבון 9-1234
התראה על שיקים שסורבו
סורבו 5 שיקים בחשבונך מחמת אין כיסוי מספיק. אם יסורבו עשרה שיקים בתוך 12 חודשים, תישלח אליך הודעה על הגבלה והחשבון יוגבל לשנה.`,
  },
  {
    name: "real catalog: small_claim_filed",
    expect: "small_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט לתביעות קטנות בעיר בדיקה
ת"ק TEST-12-34
התובעת: פלונית בדיקה
נגד
הנתבע: פלוני בדיקה
הזמנה לדין
מצורף בזה העתק כתב תביעה שהוגש נגדך. הנך מוזמן להגיש כתב הגנה תוך 30 יום מיום המצאת הזמנה זו, ולהתייצב לדיון במועד שנקבע.`,
  },
  {
    name: "real catalog: small_claim_filed (2)",
    expect: "small_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
לכבוד בית משפט לתביעות קטנות בבדיקה
תיק מס' TEST-56
כתב תביעה
התובע: פלוני בדיקה, רחוב הבדיקה 1
הנתבעת: חברת בדיקה בע"מ
מקום המעשה: עיר בדיקה
הסעד המבוקש: החזר של 1,800 ש"ח בגין מוצר פגום.
נימוקי התביעה: המוצר לא סופק כפי שהובטח.`,
  },
  {
    name: "real catalog: small_claims_judgment",
    expect: "small_claims_judgment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בעיר בדיקה
ת"ק TEST-78-90
התובע: פלוני בדיקה
נגד
הנתבעת: חברת בדיקה בע"מ
פסק דין
לאחר ששמעתי את הצדדים, אני מקבל את התביעה בחלקה. הנתבעת תשלם לתובע 1,200 ש"ח והוצאות משפט בסך 300 ש"ח.
ניתן להגיש בקשת רשות ערעור לבית המשפט המחוזי בתוך 30 ימים.`,
  },
  {
    name: "real catalog: small_claims_judgment (2), given without a defense",
    expect: "small_claims_judgment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט לתביעות קטנות בבדיקה
ת"ק TEST-21-43
התובעת: פלונית בדיקה נגד הנתבע: פלוני בדיקה
פסק דין
הנתבע לא הגיש כתב הגנה במועד. לפיכך ניתן פסק דין בהעדר הגנה על יסוד כתב התביעה: הנתבע ישלם לתובעת 2,500 ש"ח.`,
  },
  {
    name: "real catalog: purchase_tax_assessment",
    expect: "purchase_tax_assessment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מיסוי מקרקעין בדיקה
מספר שומה: TEST-77
לכבוד: פלוני בדיקה (הרוכש)
הודעת שומה
לאחר בדיקת הצהרת הרוכש נערכה שומה לפי מיטב השפיטה. מס רכישה לתשלום: 12,345 ש"ח.
ניתן להגיש השגה בטופס 7013 בתוך 30 ימים מיום קבלת הודעה זו.`,
  },
  {
    name: "real catalog: purchase_tax_assessment (2), self-assessment notice",
    expect: "purchase_tax_assessment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מנהל מיסוי מקרקעין בדיקה
הודעה בדבר סכום המס
לכבוד: פלונית בדיקה
בהתאם להצהרתך (שומה עצמית), סכום מס הרכישה שהנך חייבת בו הוא 8,900 ש"ח.`,
  },
  {
    name: "real catalog: betterment_tax_assessment",
    expect: "betterment_tax_assessment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - משרד מיסוי מקרקעין בדיקה
מספר שומה: TEST-88
לכבוד: פלוני בדיקה (המוכר)
הודעת שומה
סכום השבח שנקבע: 150,000 ש"ח. מס שבח לתשלום: 37,500 ש"ח.
אם אינך מסכים, ניתן להגיש השגה בתוך 30 ימים.`,
  },
  {
    name: "real catalog: betterment_tax_assessment (2), self-assessment notice",
    expect: "betterment_tax_assessment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מיסוי מקרקעין בדיקה
הודעה בדבר סכום המס
לכבוד: פלונית בדיקה
לפי הצהרת המוכר ושומתך העצמית, מס השבח שהנך חייבת בו הוא 4,200 ש"ח.`,
  },
  {
    name: "near-miss: a purchase-tax notice that quotes the seller's betterment assessment (reader picks)",
    expect: null,
    candidates: ["purchase_tax_assessment", "betterment_tax_assessment"],
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מיסוי מקרקעין בדיקה
הודעת שומה
לכבוד: פלוני בדיקה (הרוכש)
מס רכישה לתשלום: 9,100 ש"ח. שווי המכירה נקבע כפי שנקבע בשומת מס השבח של המוכר.
ניתן להגיש השגה בטופס 7013.`,
  },
  {
    name: "real catalog: Small claims judgment, appeal wording with prefix, quotes claim",
    expect: "small_claims_judgment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט לתביעות קטנות בחיפה
ת"ק 555-01-26
התובעת: פלונית בדיקה  הנתבע: אלמוני בדיקה
פסק דין
התובעת הגישה כתב תביעה בגין נזק לרכבה. לאחר ששמעתי את הצדדים אני מקבל את התביעה.
הנתבע ישלם לתובעת 3,000 ש"ח.
הצדדים רשאים להגיש בקשה לרשות ערעור לבית המשפט המחוזי בתוך 30 יום.`,
  },
  {
    name: "header rule: Small claim summons warning of judgment without defense",    expect: "small_claim_filed",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בירושלים
הזמנה לדין
הנתבע: אלמוני בדיקה
הוגש נגדך כתב תביעה. עליך להגיש כתב הגנה תוך 30 יום. אם לא תגיש כתב הגנה, רשאי בית המשפט לתת פסק דין בהעדר הגנה.`,
  },
  {
    name: "real catalog: small claims summons signed 'ניתנה היום' by the clerk (L5 review N1)",
    expect: "small_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בבדיקה
ת"ק 1-01-27
הזמנה לדין
הנתבע: אלמוני בדיקה  התובע: פלוני בדיקה
מצורף כתב תביעה. עליך להגיש כתב הגנה תוך 30 יום מיום ההמצאה ולהתייצב לדיון ביום 1.3.2027.
ניתנה היום 5.1.2027, מזכירות בית המשפט.`,
  },
  {
    name: "real catalog: checks-law notice: 'לקוח המבקש לקבל פרטים' (L5 review N6)",
    expect: "bank_restricted_account_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף 12
הודעה על הגבלת חשבון לפי חוק שיקים ללא כיסוי
תחילת ההגבלה: 1.3.2027. סיום ההגבלה: 29.2.2028.
לקוח המבקש לקבל פרטים נוספים על השיקים שסורבו יפנה למחלקת העו"ש בסניף.`,
  },
  {
    name: "real catalog: checks-law notice quoting s.4 with 'לקוח מוגבל מיוחד' (L5 review N8)",
    expect: "bank_restricted_account_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף 12
הודעה על הגבלה
חוק שיקים ללא כיסוי סעיף 4: לקוח מוגבל, לקוח מוגבל חמור או לקוח מוגבל מיוחד לא יפתח חשבון.
תחילת ההגבלה: 1.3.2027.`,
  },
  {
    name: "real catalog: purchase tax assessment explaining appeal path (ועדת ערר, בהשגה) (L5 review N11)",
    expect: "purchase_tax_assessment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מיסוי מקרקעין בדיקה
הודעת שומה - מס רכישה
הרוכש: פלוני בדיקה. סכום המס: 80,000 ש"ח.
על שומה זו ניתן להגיש השגה תוך 30 יום. על ההחלטה בהשגה ניתן לערור לוועדת ערר.`,
  },
  {
    name: "real catalog: betterment assessment with 'ועדת ערר' in rights text (L5 review N12)",
    expect: "betterment_tax_assessment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מנהל מיסוי מקרקעין בדיקה
הודעת שומה
מס שבח - המוכר: אלמוני בדיקה.
זכויותיך: השגה תוך 30 יום; ערר לוועדת ערר תוך 30 יום מקבלת ההחלטה.`,
  },
  {
    name: "real catalog: small claims judgment with 'ניתן היום' and appeal words, given in Execution-less text (L5 review N13)",
    expect: "small_claims_judgment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט לתביעות קטנות בבדיקה
פסק דין
הנתבע ישלם לתובע 2,000 ש"ח. ניתן להגיש בקשת רשות ערעור לבית המשפט המחוזי תוך 30 יום.
ניתן היום 1.2.2027 בהעדר הצדדים.`,
  },
  {
    name: "real catalog: small claims judgment noting a judgment is enforceable at Execution Office (L5 review N14)",
    expect: "small_claims_judgment",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט לתביעות קטנות בבדיקה
פסק דין
הנתבע ישלם לתובע 2,000 ש"ח תוך 30 יום, שאם לא כן ניתן יהיה לפתוח תיק בהוצאה לפועל. רשות ערעור לבית המשפט המחוזי תוך 30 יום.`,
  },
  {
    name: "real catalog: checks warning noting holders may go to the Execution Office (L5 review N15)",
    expect: "bank_returned_checks_warning",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה, סניף 3
התראה על שיקים שסורבו
הבנק סירב לפרוע 5 שיקים. אם יסורבו 10 שיקים ב-12 חודשים החשבון יוגבל. מחזיק בשיק רשאי לפנות להוצאה לפועל.`,
  },
  {
    name: "real overlap: income tax 'הודעת שומה' from real estate tax? (שומת מס הכנסה with מיסוי מקרקעין office name) (L5 review W10)",
    expect: null,
    candidates: ["betterment_tax_assessment","purchase_tax_assessment"],
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מיסוי מקרקעין בדיקה
הודעת שומה - מס שבח ומס רכישה
המוכר: אלמוני בדיקה  הרוכש: פלוני בדיקה`,
  },
  {
    name: "real catalog: seller notice 'מס שבח ומס רכישה' (L5 review R8)",
    expect: "betterment_tax_assessment",
    alsoFits: ["purchase_tax_assessment"],
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מיסוי מקרקעין בדיקה
הודעת שומה
המוכר: אלמוני בדיקה. שומת מס שבח ומס רכישה לעסקה ברחוב הבדיקה.`,
  },
  {
    name: "real catalog: buyer notice 'מס רכישה ומס שבח' (both named) (L5 review R9)",
    expect: "purchase_tax_assessment",
    alsoFits: ["betterment_tax_assessment"],
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מיסוי מקרקעין בדיקה
הודעת שומה
הרוכש: פלוני בדיקה. שומת מס רכישה ומס שבח לעסקה.`,
  },
  {
    name: "header rule: small claims judgment given in absence after a summons quoting 'הזמנה לדין' (L5 review R10)",    expect: "small_claims_judgment",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט לתביעות קטנות בבדיקה
פסק דין
הנתבע קיבל הזמנה לדין ולא הגיש כתב הגנה. ניתן פסק דין בהעדר הגנה. ניתן להגיש בקשה לביטול תוך 30 יום.`,
  },
  // Returned from docs/research/letters/drafts/l6 with the header rule (2026-12-13).
  {
    name: "L6 assessment after a 1301 return, tax due",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מס הכנסה
פקיד השומה תל אביב 9
הודעת שומה לשנת המס 2025
לכבוד פלוני בדיקה
ההכנסה החייבת: 120,000 ש"ח. סכום המס: 18,000 ש"ח. יתרת המס לתשלום: 2,000 ש"ח.
עליך לשלם את יתרת המס תוך 15 יום. אם אתה חולק על השומה רשאי אתה להגיש השגה לפי סעיף 150 לפקודת מס הכנסה תוך 30 יום.`,
  },
  {
    name: "L6 assessment after a 135 refund request (refund)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מס הכנסה - פקיד שומה ירושלים
הודעת השומה
שם: פלונית בדיקה  שנת המס 2024
חישוב המס: הכנסה חייבת 80,000 ש"ח. נוכה במקור 9,000 ש"ח. החזר מס: 1,500 ש"ח יועבר לחשבון הבנק.`,
  },
  {
    name: "L6 best-judgment assessment for a non-filer",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה חיפה
הודעת שומה לפי מיטב השפיטה
לא הגשת דוח לשנת המס 2023. הכנסתו החייבת של הנישום נקבעה לפי מיטב שפיטתו של פקיד השומה.`,
  },
  {
    name: "L6 second positive: self-assessment confirmation wording",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
מס הכנסה - פקיד השומה באר שבע
הודעת שומה - שומה עצמית לשנת המס 2025
סכום המס לפי הדוח: 4,000 ש"ח. נוכה במקור 4,000 ש"ח. יתרת המס: 0.`,
  },
  {
    name: "real catalog: work grant decision, full [L6]",
    expect: "tax_work_grant_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
הנדון: קביעת זכאות למענק עבודה לשנת המס 2025
לכבוד פלוני בדיקה
הרינו להודיעך כי נקבע שאתה זכאי למענק עבודה. סכום המענק ישולם בתשלומים לחשבון הבנק.
אם אינך מסכים לקביעה, באפשרותך להגיש השגה בכתב בתוך 30 יום.`,
  },
  {
    name: "real catalog: work grant decision, rejection, KZ wording [L6]",
    expect: "tax_work_grant_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המיסים
הקביעה על זכאותך למענק העבודה
לאחר בדיקת תביעתך נמצא כי אינך זכאי למענק. ניתן להגיש הודעת השגה מנומקת.`,
  },
  {
    name: "real catalog: work grant decision that says a repayment demand may follow [L6]",
    expect: "tax_work_grant_decision",
    catalog: "real",
    candidates: [
      "tax_work_grant_decision",
      "tax_work_grant_repayment_demand"
    ],
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת זכאות למענק עבודה
נקבע כי אתה זכאי למענק. אם יתברר כי שולם לך יותר מהמגיע, תישלח אליך דרישה להחזר.`,
  },
  {
    name: "real catalog: BTL garnishment order, debtor's copy [L6]",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
צו עיקול נכסי החייב הנמצאים בידי צד שלישי על פי סעיפים 7 עד 7ב לפקודת המסים (גביה)
לכבוד: בנק בדיקה בע"מ (הצד השלישי)   העתק: פלוני בדיקה (החייב)
הואיל והחייב לא שילם חוב בדמי ביטוח, הנני מורה לעקל כספים של החייב.
פקיד גבייה`,
  },
  {
    name: "real catalog: BTL garnishment, BTL page wording [L6]",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ביטוח לאומי - אגף הגבייה
צו לעיקול נכסים
העתק לחייב. על פי פקודת המסים (גביה) הנכם מתבקשים לעכב כספי החייב.`,
  },
  {
    name: "header rule: BTL garnishment order mentions earlier demand [L6]",    expect: "btl_garnishment_order",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
צו לעיקול נכסים
לאחר שנשלחה לחייב דרישת תשלום ולא שולם החוב בדמי ביטוח, מורה פקיד הגבייה לעקל.`,
  },
  {
    name: "real catalog: BTL cancellation quotes the order title [L6]",
    expect: "btl_garnishment_cancelled",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
צו לביטול העיקול
הנני מורה על ביטול צו עיקול נכסי החייב הנמצאים בידי צד שלישי שנשלח אליכם. העתק: פלוני בדיקה.
פקיד הגבייה`,
  },
  {
    name: "real catalog: BTL cancellation, KZ wording [L6]",
    expect: "btl_garnishment_cancelled",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ביטוח לאומי
הוראת ביטול עיקול
בעקבות הסדר תשלומים שנחתם, בוטל העיקול.`,
  },
  {
    name: "header rule: BTL payment demand warning of a garnishment order [L6]",    expect: "btl_payment_demand",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
דרישת תשלום
חוב בדמי ביטוח טרם שולם. אם לא ישולם, רשאי פקיד הגבייה לשלוח צו לעיקול נכסים לפי פקודת המסים.`,
  },
  {
    name: "header rule: bank: BTL cancellation received [L6]",    expect: null,    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה
התקבל צו לביטול העיקול מאת המוסד לביטוח לאומי והעיקול בחשבונך הוסר.`,
  },
  {
    name: "real catalog: work grant decision approving, plausible wording w/o objection word (L6 review R14)",
    expect: "tax_work_grant_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מענק עבודה
הודעה על קביעת זכאות למענק עבודה לשנת 2025
נמצאת זכאי. סכום המענק: 4,200 ש"ח ישולם ב-4 תשלומים.`,
  },
  {
    name: "real catalog: BTL garnishment order that explains cancellation (L6 review R19)",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה). חוב בדמי ביטוח. עם הסדרת החוב יישלח צו לביטול העיקול לכל הגורמים.`,
  },
  {
    name: "header rule: BTL debt reminder threatening a garnishment (L6 review R21)",    expect: "btl_debt_reminder",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
תזכורת: חוב בדמי ביטוח
אם החוב לא ישולם, פקיד הגבייה יוציא צו לעיקול נכסים לפי פקודת המסים (גבייה).`,
  },
  {
    name: "header rule: BTL debt balance notice mentioning an existing garnishment (L6 review R22)",    expect: "btl_debt_balance_notice",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
הודעה על יתרת חוב
יתרת חוב בדמי ביטוח 5,000 ש"ח. בגין החוב הוטל צו לעיקול נכסים על ידי פקיד הגבייה.`,
  },
  {
    name: "real catalog: Tax Authority letter: assessment by agreement 'שומה בהסכם' (L6 review R30)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - פקיד השומה פתח תקווה
הודעת שומה בהסכם לשנת המס 2024 לפי סעיף 145
ההכנסה החייבת לפי ההסכם: 110,000 ש"ח. יתרת המס לתשלום תוך 15 יום.`,
  },
  {
    name: "real catalog: notice with 'ההכנסה החייבת במס' (L6 review F2)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
מס הכנסה - פקיד שומה ירושלים 3
הודעת שומה לפי סעיף 145(א)(2)
סך ההכנסה החייבת במס: 95,000 ש"ח. סכום המס: 9,000 ש"ח.`,
  },
  {
    name: "real catalog: refund decision with 'מס הכנסה' and 'החזר מס' and 'שומה' only (L6 review F4)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מס הכנסה
הודעת שומה - החזר מס לשנת המס 2023
חישוב המס מצורף. סכום ההחזר 2,100 ש"ח יועבר לחשבונך.`,
  },
  {
    name: "real catalog: notice that mentions 'ביטוח לאומי' deduction line (L6 review F5)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה נתניה
הודעת שומה לשנת המס 2025
הכנסה חייבת 70,000. ניכוי דמי ביטוח לאומי: 3,000. חישוב המס מצורף.`,
  },
  {
    name: "real catalog: notice that mentions the 'מוסד לביטוח לאומי' (as a payer of allowances) (L6 review F6)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה נתניה
הודעת שומה לשנת המס 2025
הכנסה חייבת 70,000 כולל דמי אבטלה מהמוסד לביטוח לאומי. חישוב המס מצורף.`,
  },
  {
    name: "real catalog: BTL garnishment order copy saying how to ask cancellation (L6 review R33)",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
העתק: צו לעיקול נכסים לפי פקודת המסים (גבייה)
פקיד הגבייה הורה לבנק לעקל. לאחר תשלום החוב תישלח הוראת ביטול עיקול.`,
  },
  {
    name: "real catalog: assessment with loss-offset line 'קיזוז הפסדים' (L6 review 2 N1)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה תל אביב 1
הודעת שומה לשנת המס 2025
הכנסה חייבת לפני קיזוז הפסדים: 120,000. קיזוז הפסד מועבר: 20,000. ההכנסה החייבת: 100,000. חישוב המס מצורף.`,
  },
  {
    name: "real catalog: assessment warning 'יינקטו הליכי גבייה' (L6 review 2 N2)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה חיפה
הודעת שומה לשנת המס 2025
ההכנסה החייבת: 90,000. יתרת המס לתשלום: 2,000 ש"ח. אם היתרה לא תשולם במועד יינקטו הליכי גבייה.`,
  },
  {
    name: "real catalog: assessment rights text naming 'פקודת המסים (גבייה)' (L6 review 2 N3)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה ירושלים
הודעת שומה לשנת המס 2024
הכנסה חייבת: 80,000. יתרת המס לתשלום: 1,000 ש"ח. סכום שלא ישולם ייגבה לפי פקודת המסים (גבייה).`,
  },
  {
    name: "real catalog: assessment rights text 'פקיד השומה רשאי להוציא צו שומה' (L6 review 2 N4)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה נתניה
הודעת שומה לשנת המס 2025 לפי מיטב השפיטה
ההכנסה החייבת: 140,000. אם תגיש השגה ולא יושג הסכם, רשאי פקיד השומה להוציא צו שומה.`,
  },
  {
    name: "real catalog: assessment with refund offset against debt 'קיזוז' (L6 review 2 N5)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה רמת גן
הודעת שומה - החזר מס לשנת המס 2024
ההכנסה החייבת: 60,000. החזר מס: 1,800 ש"ח. ההחזר יועבר לחשבונך לאחר קיזוז חובות קודמים, אם יש.`,
  },
  {
    name: "real catalog: assessment noting next year's advance rate 'שיעור המקדמות' (L6 review 2 N6)",
    expect: "income_tax_assessment_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - פקיד השומה פתח תקווה
הודעת שומה לשנת המס 2024
הכנסה חייבת: 200,000. יתרת המס: 5,000. שיעור המקדמות לשנת 2026 עודכן בהתאם.`,
  },
  {
    name: "real catalog: BTL order to employer: 'לאחר ניכוי מס הכנסה' (L6 review 2 N9)",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
לפי פקודת המסים (גבייה), בגין חוב בדמי ביטוח, יש לעקל משכר החייב לאחר ניכוי מס הכנסה ודמי ביטוח.`,
  },
  {
    name: "real catalog: BTL order listing tax refunds from 'רשות המסים' as attachable (L6 review 2 N10)",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו לעיקול נכסי החייב
חוב בדמי ביטוח. הצד השלישי יעקל כספים המגיעים לחייב, לרבות החזרים מרשות המסים.`,
  },
  {
    name: "real catalog: BTL order naming the bank branch with 'בנק' and 'לקוח' (L6 review 2 N11)",
    expect: "btl_garnishment_order",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
אל: בנק בדיקה בע"מ, סניף 999. החייב, לקוח הבנק, חייב דמי ביטוח. עליכם לעקל את יתרות החשבון.`,
  },
  {
    name: "real catalog: BTL cancellation 'בוטל לאחר תשלום החוב במלואו' (L6 review 2 N12)",
    expect: "btl_garnishment_cancelled",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
צו לביטול עיקול
העיקול שהוטל בגין חוב בדמי ביטוח בוטל לאחר תשלום החוב במלואו. העתק לצד השלישי.`,
  },
  {
    name: "real catalog: BTL cancellation 'עם הסדרת החוב' (past) (L6 review 2 N13)",
    expect: "btl_garnishment_cancelled",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
צו לביטול העיקול
עם הסדרת החוב בדמי ביטוח, העיקול שהוטל אצל הצד השלישי מבוטל. העתק לחייב.`,
  },
  {
    name: "real catalog: BTL cancellation sent 'נשלח' plus 'העתק ישלח' to bank (L6 review 2 N14)",
    expect: "btl_garnishment_cancelled",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי - פקיד הגבייה
הוראת ביטול עיקול
העיקול בגין חוב בדמי ביטוח בוטל. העתק הוראה זו ישלח לצד השלישי.`,
  },
  {
    name: "real catalog: work grant decision closing line 'לקבלת מידע נוסף' (L6 review 2 N15)",
    expect: "tax_work_grant_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל - מענק עבודה
הודעה על קביעת זכאות למענק עבודה לשנת 2025
הוחלט כי הינך זכאי. סכום המענק: 3,000 ש"ח. לקבלת מידע נוסף פנה למוקד.`,
  },
  {
    name: "real catalog: work grant decision rights text 'ניתן להגיש השגה ולהמציא מסמכים' (L6 review 2 N16)",
    expect: "tax_work_grant_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת הזכאות למענק עבודה לשנת 2025
נמצא כי אינך זכאי. ניתן להגיש השגה תוך 60 יום ולהמציא מסמכים התומכים בה.`,
  },
  {
    name: "real catalog: work grant decision: claim 'תיבדק' in rights text (L6 review 2 N17)",
    expect: "tax_work_grant_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת זכאותך למענק עבודה לשנת 2024
סכום המענק: 2,000 ש"ח. השגה שתוגש תיבדק תוך 180 יום.`,
  },
  {
    name: "header rule: BTL debt reminder that says garnishment cancelled 'צו לביטול עיקול' will follow (no future verb) (L6 review 2 W1)",    expect: "btl_debt_reminder",    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
תזכורת: חוב בדמי ביטוח
רק בתשלום מלוא החוב יוצא צו לביטול עיקול.`,
  },
  {
    name: "real catalog: work grant decision with repayment line 'דרישה להחזר' (should tie or decision) (L6 review 2 W9)",
    expect: "tax_work_grant_repayment_demand",
    alsoFits: ["tax_work_grant_decision"],
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
קביעת זכאות למענק עבודה לשנת 2023 - דרישה להחזר
נמצא כי שולם לך מענק עבודה שלא היה מגיע לך. הסכום: 500 ש"ח בתוספת הפרשי הצמדה.`,
  },
  // Returned from docs/research/letters/drafts/l7 with the header rule (2026-12-13).
  // L7 (2026-12-13): arnona_garnishment_order (AR-10) and adversarial probes. Fictional letters.
  {
    "name": "L7 G1 city order to bank, copy to debtor",
    "expect": "arnona_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה - אגף הגבייה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי על פי סעיפים 7 עד 7ב לפקודת המסים (גביה)\nלכבוד: בנק בדיקה בע\"מ, סניף 900\nהעתק: פלוני בדיקה\nהחייב חייב לעירייה חוב ארנונה בסך 4,250 ש\"ח. הנכם מצווים לעקל את כספי החייב המצויים בידיכם.\nפקיד הגבייה"
  },
  {
    "name": "L7 G2 local council order to employer, no supporting",
    "expect": "arnona_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמועצה המקומית בדיקה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nלכבוד: חברת בדיקה בע\"מ (המעסיק)\nבגין חוב בארנונה של החייב פלונית בדיקה, יש לעקל את משכורתה המגיעה ממכם."
  },
  {
    "name": "L7 G3 ktiv haser, עירית + עקול",
    "expect": "arnona_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעירית בדיקה\nצו עקול נכסי החייב הנמצאים בידי צד שלישי\nהחוב: ארנונה לשנים 2025-2026. פקיד הגביה."
  },
  {
    "name": "L7 G4 regional council, צד ג",
    "expect": "arnona_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמועצה האזורית בדיקה\nצו עיקול נכסי החייב הנמצאים בידי צד ג'\nחוב ארנונה של אלמוני בדיקה. חברת כרטיסי אשראי בדיקה מתבקשת לעקל."
  },
  {
    "name": "L7 A1 cancellation of a city garnishment",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהודעה על ביטול צו עיקול\nבהמשך לצו עיקול נכסי החייב הנמצאים בידי צד שלישי בגין חוב ארנונה, החוב הוסדר והעיקול מבוטל."
  },
  {
    "name": "L7 A2 Tax Authority form 9, no arnona",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nרשות המסים בישראל\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי על פי פקודת המסים (גביה)\nחוב מס הכנסה של החייב פלוני בדיקה."
  },
  {
    "name": "L7 A3 Tax Authority form 9 that mentions arnona in passing",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nרשות המסים - פקיד גבייה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nהחוב: מס הכנסה. אין לכלול בעיקול כספים שהועברו לתשלום ארנונה לעיריית בדיקה."
  },
  {
    "name": "header rule: L7 A4 Bituach Leumi form 9 mentioning a city",    "expect": "btl_garnishment_order",    "catalog": "real",    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמוסד לביטוח לאומי - פקיד הגבייה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב דמי ביטוח לאומי. החייב מתגורר בעיריית בדיקה ומשלם ארנונה."
  },
  {
    "name": "L7 A5 water corporation order",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nתאגיד המים בדיקה בע\"מ (בבעלות עיריית בדיקה)\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב בגין צריכת מים. החשבון אינו כולל ארנונה."
  },
  {
    "name": "L7 A6 Execution Office garnishment on a city's arnona claim",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nתיק הוצאה לפועל 1-2-AB\nהזוכה: עיריית בדיקה  החייב: פלוני בדיקה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי - חוב ארנונה פסוק."
  },
  {
    "name": "L7 A7 city warning before garnishment quoting the title",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה - מחלקת הגבייה\nהתראה לפני עיקול\nאם חוב הארנונה לא ישולם תוך 15 ימים, יוטל צו עיקול נכסי החייב הנמצאים בידי צד שלישי."
  },
  {
    "name": "L7 A8 city: intends to seize",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהעירייה\nהודעה על כוונה לעקל\nחוב ארנונה פתוח. בכוונתנו להוציא צו עיקול נכסי החייב הנמצאים בידי צד שלישי."
  },
  {
    "name": "header rule: L7 A9 bank's notice to customer quoting the city's order",    "expect": null,    "catalog": "real",    "text": "TEST - מכתב בדיקה, לא אמיתי\nבנק בדיקה בע\"מ\nלקוח יקר, התקבל בבנק צו עיקול נכסי החייב הנמצאים בידי צד שלישי מאת עיריית בדיקה בגין חוב ארנונה. הכספים בחשבונך עוקלו."
  },
  {
    "name": "L7 A10 city first demand letter (not the order)",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nמכתב דרישה\nחוב ארנונה בסך 2,000 ש\"ח. אם לא ישולם, העירייה תפעל לפי פקודת המסים (גביה), לרבות עיקול."
  },
  {
    "name": "L7 A11 city immediate-payment demand mentioning garnishment",
    "expect": "arnona_demand_immediate",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nדרישה לתשלום מיידי\nחוב הארנונה טרם שולם. אחרת יוטלו עיקולים על חשבון הבנק."
  },
  {
    "name": "header rule: L7 A12 city order that also mentions the earlier written demand",    "expect": "arnona_garnishment_order",    "catalog": "real",    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nלאחר שנשלחה לחייב דרישה בכתב לתשלום חוב הארנונה ולא שולם, הנכם מצווים לעקל. פקודת המסים (גביה)."
  },
  {
    "name": "L7 A13 city garnishment for a parking fine debt",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב בגין דוח חניה וארנונה."
  },
  {
    "name": "L7 A14 city garnishment for betterment levy",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב היטל השבחה. החוב אינו חוב ארנונה."
  },
  {
    "name": "L7 A15 city vehicle seizure notice (other form)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהודעה בדבר עיקול נכס שהעברתו טעונה רישום\nחוב ארנונה. רכב מספר AB-CD."
  },
  {
    "name": "header rule: L7 A16 city notice on seized property (s. 7A(5)) quoting the order",    "expect": null,    "catalog": "real",    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה - פקיד הגבייה\nהודעה לחייב על נכס שעוקל\nבעקבות צו עיקול נכסי החייב הנמצאים בידי צד שלישי בגין חוב ארנונה, הודיע הבנק כי עוקלו 1,200 ש\"ח."
  },
  {
    "name": "L7 A17 Fines Center garnishment naming a city",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמרכז לגביית קנסות, אגרות והוצאות\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nהחוב: קנס שהטילה עיריית בדיקה. ארנונה אינה כלולה."
  },
  {
    "name": "L7 A18 city arnona bill mentioning garnishment rights",
    "expect": "arnona_bill",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהודעת תשלום ארנונה לשנת 2027\nאי תשלום עלול להוביל לצו עיקול. ניתן להגיש השגה."
  },
  {
    "name": "header rule: L7 A19 Bituach Leumi order without any city",    "expect": "btl_garnishment_order",    "catalog": "real",    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמוסד לביטוח לאומי\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nדמי ביטוח."
  },
  {
    "name": "L7 A20 the order without a sender name (low only)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב ארנונה. פקודת המסים (גביה)."
  },
  {
    "name": "L7 A21 cancellation, ktiv haser",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nביטול העקול\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי בגין ארנונה - בוטל."
  },
  {
    "name": "L7 A22 debtor's request to lift the order",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nלכבוד עיריית בדיקה, מחלקת הגבייה\nהנדון: בקשה להסרת עיקול\nקיבלתי צו עיקול נכסי החייב הנמצאים בידי צד שלישי בגין חוב ארנונה, אך החוב כבר שולם."
  },
  {
    "name": "L7 A23 city receipt after paying under the order",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nקבלה על תשלום\nהתקבל תשלום חוב ארנונה בעקבות צו עיקול נכסי החייב הנמצאים בידי צד שלישי."
  },
  {
    "name": "L7 A24 administrative court petition against the order",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nבית המשפט לעניינים מנהליים בבדיקה\nעתירה מנהלית\nהעותר: פלוני בדיקה  המשיבה: עיריית בדיקה\nהעותר מבקש לבטל את צו עיקול נכסי החייב הנמצאים בידי צד שלישי שהוצא בגין ארנונה."
  },
  {
    "name": "L7 A25 Execution Office warning without 'לשכת'",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהוצאה לפועל בדיקה\nאזהרה\nהזוכה: עיריית בדיקה. צו עיקול נכסי החייב הנמצאים בידי צד שלישי. חוב ארנונה."
  },
  {
    "name": "L7 A26 city confirms the debt was settled",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמועצה המקומית בדיקה\nהחוב הוסדר במלואו. צו עיקול נכסי החייב הנמצאים בידי צד שלישי בגין חוב ארנונה יבוטל."
  },
  {
    "name": "L7 A27 Tax Authority order, other spelling רשות המיסים",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nרשות המיסים\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nמס ערך מוסף. העסק פועל בנכס שבגינו משולמת ארנונה."
  },
  {
    "name": "header rule: L7 A28 city's arnona discount decision mentioning a past garnishment (weak: the body names a garnishment, so the reader picks from the list)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהנחה בארנונה\nאושרה לך הנחה כי אתה עולה חדש. בעבר הוצא נגדך צו עיקול נכסי החייב הנמצאים בידי צד שלישי."
  },
  {
    "name": "L7 A29 arnona objection answer mentioning the order",
    "expect": "arnona_objection_answer",
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה - מנהל הארנונה\nתשובה להשגה\nהשגתך על חיוב הארנונה נדחתה. אין בהגשת ההשגה כדי לעכב את צו עיקול נכסי החייב הנמצאים בידי צד שלישי."
  },
  {
    "name": "L7 A30 employer's letter to employee quoting the city's order (low only)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nחברת בדיקה בע\"מ - משאבי אנוש\nלעובד פלוני בדיקה: קיבלנו צו עיקול נכסי החייב הנמצאים בידי צד שלישי מעיריית בדיקה בגין חוב ארנונה, ונעקל משכרך."
  },
  {
    "name": "L7 A31 council letter with only 'צו עיקול' (no form title)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמועצה המקומית בדיקה\nצו עיקול\nחוב ארנונה."
  },
  {
    "name": "L7 A32 sender only 'המועצה' (low)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדיקה, לא אמיתי\nהמועצה\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב ארנונה."
  },
  // Returned from docs/research/letters/drafts/fixtures-kept-then-held.ts.txt (2026-12-13).
  {
    name: "real catalog: bank_aggravated_restriction_notice",
    expect: "bank_aggravated_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - הפיקוח על הבנקים
מדור חשבונות מוגבלים, ת"ד 780 ירושלים
לכבוד: פלוני בדיקה, מספר זהות 123-456-78
תאריך משלוח ההודעה: 15/03/2027
הנדון: הודעת המפקח על הבנקים על הגבלה בנסיבות מחמירות
חשבונך מס' 12-345 בבנק בדיקה, סניף 67, הוגבל בשנית בתוך שלוש שנים מתום תקופת הגבלה קודמת, ולכן הנך לקוח מוגבל חמור לפי סעיף 3 לחוק שיקים ללא כיסוי.
כל חשבונותיך יוגבלו לתקופה של שנתיים. תאריך תחילת ההגבלה: 01/04/2027. תאריך סיום ההגבלה: 31/03/2029.
בנק ישראל רשאי לפרסם את שמך, אלא אם הגשת ערעור לבית משפט השלום והודעת לבנק ישראל על כך בדואר רשום, בצירוף העתק, תוך 60 ימים מיום משלוח הודעה זו.`,
  },
  {
    name: "real catalog: bank_aggravated_restriction_notice (2) to a joint owner, names the bank's notice",
    expect: "bank_aggravated_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל
המפקח על הבנקים
אל: אלמונית בדיקה, שותפה בחשבון 34-567 בבנק בדיקה
הודעת מפקח על הגבלה - חשבון משותף
שותפך לחשבון, פלוני בדיקה, הוא לקוח מוגבל חמור, בעקבות הודעה על הגבלה שנשלחה אליו מהבנק. לכן החשבון המשותף יוגבל במשיכת שיקים בלבד.
את רשאית לפתוח חשבון אחר. תאריכי תחילה וסיום של ההגבלה: 01/05/2027 - 30/04/2029.`,
  },
  {
    name: "real catalog: civil_claim_filed",
    expect: "civil_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בעיר בדיקה
ת"א TEST-11-22
התובע: פלוני בדיקה
נגד
הנתבעת: פלונית בדיקה
כתב תביעה
סוג התביעה: כספית. הסעד המבוקש: 60,000 ש"ח.
תמצית הטענות: הנתבעת לא שילמה עבור עבודות שבוצעו.
הזמנה לדין: הנך מוזמן להגיש כתב הגנה בתוך המועד הקבוע בתקנות.`,
  },
  {
    name: "real catalog: civil_claim_filed (2), district court",
    expect: "civil_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית המשפט המחוזי בבדיקה
ת"א TEST-33-44
התובעת: חברת בדיקה בע"מ
נגד
הנתבע: פלוני בדיקה
הזמנה לדין
הואיל והתובעת הגישה נגדך כתב תביעה, הנך מוזמן להגיש כתב הגנה בתוך שישים ימים מיום שהומצאה לך הזמנה זו.`,
  },
  {
    name: "real catalog: civil claim summons signed 'ניתנה היום' (L5 review N2)",
    expect: "civil_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
ת"א 1-01-27
הזמנה לדין
הנתבע: אלמוני בדיקה  התובע: פלוני בדיקה
הוגש נגדך כתב תביעה. עליך להגיש כתב הגנה תוך 60 ימים מיום שהומצאה לך הזמנה זו.
ניתנה היום 5.1.2027, מזכיר בית המשפט.`,
  },
  {
    name: "real catalog: civil claim mentioning a prior Execution Office file (L5 review N4)",
    expect: "civil_claim_filed",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בית משפט השלום בבדיקה
כתב תביעה
התובעת: חברת בדיקה בע"מ  הנתבע: אלמוני בדיקה
בעבר נפתח נגד הנתבע תיק בהוצאה לפועל שנסגר. הסעד המבוקש: 20,000 ש"ח. עליך להגיש כתב הגנה.`,
  },
  {
    name: "real catalog: aggravated notice: 'המבקש לערער' wording (L5 review N9)",
    expect: "bank_aggravated_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - המפקח על הבנקים
הודעת המפקח על הגבלה
הנך לקוח מוגבל חמור לפי חוק שיקים ללא כיסוי. תחילת ההגבלה 1.4.2027, לתקופה של שנתיים.
לקוח המבקש לערער יגיש ערעור לבית משפט השלום ויודיע לבנק ישראל בדואר רשום תוך 60 ימים.`,
  },
  {
    name: "real catalog: aggravated notice: 'פנייתך' in a contact line (L5 review N10)",
    expect: "bank_aggravated_restriction_notice",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק ישראל - הפיקוח על הבנקים
הודעה על הגבלה בנסיבות מחמירות
הנך לקוח מוגבל חמור. תחילת ההגבלה 1.4.2027.
לבירורים ניתן לפנות למדור חשבונות מוגבלים; פנייתך תיענה תוך 14 ימים.`,
  },
  {
    name: "real catalog: work grant repayment demand [L6]",
    expect: "tax_work_grant_repayment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
הנדון: דרישה להחזר מענק עבודה ששולם ביתר
בהתאם לקביעת זכאותך נמצא כי שולם לך סכום העולה על סכום המענק. עליך להחזיר את סכום היתר בתוספת הפרשי הצמדה בתוך 90 ימים.`,
  },
  {
    name: "real catalog: repayment demand mentions Bituach Leumi data and 'תשלום יתר' [L6]",
    expect: "tax_work_grant_repayment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים
תשלום ביתר של מענק עבודה
לפי נתונים שהתקבלו מהמוסד לביטוח לאומי, נמצא תשלום יתר. הדרישה להחזר: יש לשלם את סכום היתר.`,
  },
  {
    name: "real catalog: repayment demand with 'שובר מצורף בנפרד' (L6 review 2 N18)",
    expect: "tax_work_grant_repayment_demand",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
דרישה להחזר מענק עבודה ששולם ביתר
סכום היתר: 700 ש"ח בתוספת הפרשי הצמדה. שובר לתשלום מצורף בנפרד.`,
  },
  {
    name: "header rule: repayment demand warning 'תישלח אליך התראה' if unpaid (L6 review 3 N1)",    expect: null,    catalog: "real",    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים בישראל
דרישה להחזר מענק עבודה ששולם ביתר. סכום היתר: 1,000 בתוספת הפרשי הצמדה. אם לא ישולם, תישלח אליך התראה.`,
  },
  // Header-rule review round 1 (2026-12-13): the reviewer's fictional problem letters, at their results.
  {
    "name": "header-rule review: A1 city collection notice, wrapped body cites the bill",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nהודעה לחייב\nבהמשך להודעת תשלום ארנונה כללית ששלחנו אליך\nבחודש שעבר טרם שולם החוב והעירייה תפעל\nלגבייתו לפי פקודת המסים"
  },
  {
    "name": "header-rule review: A2 BTL letter, wrapped body cites the payment demand",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nסניף בדיקה\nעדכון בעניין תיק הגבייה\nלאחר דרישת תשלום ששלחנו אליך החוב בדמי ביטוח\nשולם במלואו ואין צורך בפעולה נוספת מצידך\nתודה"
  },
  {
    "name": "header-rule review: A3 fines center installment letter, wrapped body cites demand",
    "expect": "fines_center_installment_decision",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמרכז לגביית קנסות\nהחלטה בבקשה להסדר תשלומים\nבקשתך לפריסת החוב שבדרישה לתשלום חוב אושרה\nהקנס ותוספת הפיגורים ישולמו ב-10 תשלומים"
  },
  {
    "name": "header-rule review: A4 water corp payment confirmation wrapped, cites periodic bill",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nתאגיד המים בדיקה\nאישור תשלום\nקיבלנו את תשלומך עבור החשבון התקופתי\nצריכת מים לתקופה הקודמת שולמה במלואה"
  },
  {
    "name": "header-rule review: A5 city reply to oleh, wrapped body cites the oleh discount",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nמחלקת הגבייה\nתשובה לפנייתך\nבקשתך להנחה בארנונה לעולה חדש התקבלה ונמצאת\nבבדיקה נעדכן אותך בהמשך"
  },
  {
    "name": "header-rule review: B1 arnona first demand; body: 'after this a garnishment order may follow'",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nהנדון: מכתב דרישה - חוב ארנונה\nשלום רב,\nחוב ארנונה לא שולם. אם לא ישולם, יוטל צו עיקול נכסי החייב הנמצאים בידי צד שלישי. פקודת המסים."
  },
  {
    "name": "header-rule review: B2 BTL demand; body mentions a future third-party order",
    "expect": "btl_payment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nהנדון: דרישת תשלום\nשלום רב,\nחוב בדמי ביטוח 2,000 ש\"ח. אם לא תשלם, יוטל צו לעיקול נכסים בבנק."
  },
  {
    "name": "header-rule review: B3 arnona bill whose body says a demand letter will follow if unpaid",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nהודעת תשלום ארנונה כללית\nשלום רב,\nאם החוב לא ישולם במועד יישלח אליך מכתב דרישה."
  },
  {
    "name": "header-rule review: B4 BTL garnishment cancellation; body recites the original order title",
    "expect": "btl_garnishment_cancelled",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nאל: בנק בדיקה בע\"מ\nהנדון: צו לביטול העיקול\nשלום רב,\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי שהוצא בעניין פלוני בדיקה בגין חוב בדמי ביטוח מבוטל."
  },
  {
    "name": "header-rule review: B5 execution warning; body cites the court judgment of a small claims court",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה\nשלום רב,\nהוגשה בקשה לביצוע פסק דין של בית משפט לתביעות קטנות נגדך. החוב הפסוק ישולם תוך 30 יום."
  },
  {
    "name": "header-rule review: B6 tax assessment notice; body cites the work grant repayment demand",
    "expect": "income_tax_assessment_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים - פקיד השומה בדיקה\nהנדון: הודעת שומה\nשלום רב,\nההכנסה החייבת שלך חושבה מחדש. הדרישה להחזר מענק עבודה תישלח בנפרד."
  },
  {
    "name": "header-rule review: C1 lawyer letter to the city (לכבוד on its own line, city on next)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nמשרד בדיקה ושות'\nלכבוד\nעיריית בדיקה - מנהל הארנונה\nהנדון: השגה על חיוב ארנונה\nשלום רב,\nמרשנו משיג על חיוב הארנונה לנכס."
  },
  {
    "name": "header-rule review: C2 private lawyer pre-execution warning naming the Execution Office in header",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nמשרד עורכי דין בדיקה\nאזהרה לפני פתיחת תיק בלשכת ההוצאה לפועל\nשלום רב,\nלפי פסק הדין שניתן נגדך, אם לא תשלם תוך 7 ימים נפתח תיק."
  },
  {
    "name": "header-rule review: C3 Execution Office warning; creditor on its own line after הזוכה:",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה\nהזוכה:\nעיריית בדיקה\nהחייב: פלוני בדיקה\nהוגשה בקשה לביצוע פסק דין."
  },
  {
    "name": "header-rule review: C4 bank letter with העתק line naming BTL, heading 'התראה'",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בע\"מ\nהתראה\nהעתק:\nהמוסד לביטוח לאומי\nשלום רב,\nהחשבון בחריגה מהמסגרת."
  },
  {
    "name": "header-rule review: C5 water corp letter to the city (cc) citing nothing",
    "expect": "water_bill",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nתאגיד המים בדיקה\nהחשבון התקופתי\nהעתק: עיריית בדיקה\nצריכת מים לתקופה."
  },
  {
    "name": "header-rule review: C6 city garnishment order to a bank, reader copy",
    "expect": "arnona_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאל: בנק בדיקה בע\"מ (המחזיק)\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב ארנונה של פלוני בדיקה. פקודת המסים (גבייה)."
  },
  {
    "name": "header-rule review: C7 BTL order to a bank, reader copy",
    "expect": "btl_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nאל: בנק בדיקה בע\"מ\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב בדמי ביטוח של פלוני בדיקה. פקיד גבייה. פקודת המסים."
  },
  {
    "name": "header-rule review: C8 BTL order, the bank named on a line 'בנק בדיקה' without אל:",
    "expect": "btl_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nבנק בדיקה בע\"מ - סניף 99\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב בדמי ביטוח. פקיד גבייה. פקודת המסים."
  },
  {
    "name": "header-rule review: C9 BTL debt balance; second line 'לכבוד עיריית בדיקה' as employer",
    "expect": "btl_debt_balance_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nלכבוד עיריית בדיקה - מחלקת שכר\nהודעה על יתרת חוב\nחוב בדמי ביטוח."
  },
  {
    "name": "header-rule review: D1 letterhead over 11 short lines, title on line 13, no הנדון",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית\nבדיקה\nאגף\nהגבייה\nרח' בדיקה 1\nת\"ד 12\nטל 03-555\nפקס 03-556\nתאריך 1/1/27\nלכבוד\nפלוני בדיקה\nרח' בדוי 3\nהודעת תשלום\nארנונה כללית לשנת 2027"
  },
  {
    "name": "header-rule review: D2 title and body on one line, ending in period",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nדרישת תשלום - חוב בדמי ביטוח בסך 2,000 ש\"ח.\nנא לשלם תוך 30 יום."
  },
  {
    "name": "header-rule review: D3 one long pasted line",
    "expect": "btl_payment_demand",
    "catalog": "real",
    "text": "TEST מכתב בדוי המוסד לביטוח לאומי סניף בדיקה דרישת תשלום שלום רב חוב בדמי ביטוח בסך 2,000 ש\"ח טרם שולם ועליך לשלם אותו בתוך 30 יום מיום קבלת מכתב זה אחרת ננקוט הליכי גבייה לפי פקודת המסים ונטיל עיקול"
  },
  {
    "name": "header-rule review: D4 one long line: letterhead and address eat the first 15 words",
    "expect": null,
    "catalog": "real",
    "text": "TEST מכתב בדוי המוסד לביטוח לאומי סניף בדיקה רחוב בדוי 1 עיר בדיקה לכבוד פלוני בדיקה רחוב בדוי 3 דרישת תשלום שלום רב חוב בדמי ביטוח בסך 2,000 ש\"ח טרם שולם ועליך לשלם אותו בתוך 30 יום אחרת נטיל עיקול"
  },
  {
    "name": "header-rule review: D5 one long line: other letter cited within first 15 words",
    "expect": null,
    "catalog": "real",
    "text": "TEST מכתב בדוי עיריית בדיקה אגף הגבייה שלום רב בהמשך להודעת תשלום ארנונה כללית ששלחנו טרם שולם החוב ולכן העירייה תפעל לגבייתו לפי פקודת המסים כולל הטלת עיקול על חשבון הבנק שלך בקרוב מאוד"
  },
  {
    "name": "header-rule review: D6 subject word alone, subject on next line",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nלכבוד פלוני בדיקה\nהנדון:\nמכתב דרישה - חוב ארנונה\nשלום רב,\nחוב ארנונה לא שולם."
  },
  {
    "name": "header-rule review: D7 address line ends with a period, title on next line",
    "expect": "btl_payment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nלכבוד פלוני בדיקה, רח' בדוי 3, עיר בדיקה.\nדרישת תשלום\nחוב בדמי ביטוח."
  },
  {
    "name": "header-rule review: D8 letterhead line ending in period",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה - אגף הגבייה.\nהודעת תשלום\nארנונה כללית לשנת 2027"
  },
  {
    "name": "header-rule review: D9 OCR merged letterhead and title on one line (miss: the title is mid-line)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה אגף הגבייה הודעת תשלום ארנונה כללית\nסכום לתשלום 500"
  },
  {
    "name": "header-rule review: D10 OCR 'הנדון' with OCR noise ('הנדוו')",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nלכבוד פלוני בדיקה\nשלום רב,\nהנדוו: מכתב דרישה חוב ארנונה\nחוב ארנונה לא שולם."
  },
  {
    "name": "header-rule review: E1 BTL garnishment order headed with the short title",
    "expect": "btl_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nצו לעיקול נכסים\nחוב בדמי ביטוח. פקיד גבייה. הצד השלישי יעכב את הכספים."
  },
  {
    "name": "header-rule review: E2 Execution Office fixed-sum warning",
    "expect": "execution_warning_fixed_sum",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה בתיק לביצוע תביעה על סכום קצוב\nהחייב: פלוני בדיקה."
  },
  {
    "name": "header-rule review: E3 Execution restriction notice",
    "expect": "execution_restriction_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהתראה על הטלת הגבלה\nהחייב: פלוני בדיקה. הגבלות על רישיון נהיגה ויציאה מהארץ."
  },
  {
    "name": "header-rule review: E4 Bank warning on returned checks",
    "expect": "bank_returned_checks_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בע\"מ\nהתראה על שיקים שסורבו\nהבנק סירב לפרוע חמישה שיקים מחשבונך."
  },
  {
    "name": "header-rule review: E5 Small claim filed",
    "expect": "small_claim_filed",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבית משפט לתביעות קטנות בבדיקה\nכתב תביעה\nהתובע: פלוני בדיקה. הנתבע: אלמוני בדיקה. עליך להגיש כתב הגנה."
  },
  {
    "name": "header-rule review: E6 Civil claim filed, court in recipient-style line",
    "expect": "civil_claim_filed",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלכבוד בית משפט השלום בבדיקה\nכתב תביעה\nהתובע: פלוני בדיקה. הנתבע: אלמוני בדיקה. סוג התביעה: כספית."
  },
  {
    "name": "header-rule review: E7 small claims judgment",
    "expect": "small_claims_judgment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבית משפט לתביעות קטנות בבדיקה\nפסק דין\nהנתבע ישלם לתובע 3,000 ש\"ח. ניתן להגיש בקשת רשות ערעור."
  },
  {
    "name": "header-rule review: E8 Execution warning (generic)",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה\nהוגשה בקשה לביצוע פסק דין נגדך."
  },
  {
    "name": "header-rule review: E9 bank letter 'התראה' about an overdraft (not checks)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בע\"מ\nהתראה\nחשבונך חרג ממסגרת האשראי."
  },
  {
    "name": "header-rule review: E10 water disconnection warning",
    "expect": "water_disconnection_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nתאגיד המים בדיקה\nהתראה לפני ביצוע פעולת ניתוק אספקת מים\nחוב בגין צריכת מים."
  },
  {
    "name": "header-rule review: E11 BTL 'תזכורת' to submit a form (no debt) but body says 'אין לך חוב'",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nתזכורת\nשלום רב,\nנא להגיש טופס. אין לך חוב."
  },
  {
    "name": "header-rule review: E12 tax work grant repayment demand",
    "expect": "tax_work_grant_repayment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nדרישה להחזר מענק עבודה\nסכום היתר ששולם לך במענק עבודה."
  },
  {
    "name": "header-rule review: E13 purchase tax assessment",
    "expect": "purchase_tax_assessment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים - מיסוי מקרקעין בדיקה\nהודעת שומה\nמס רכישה על הדירה."
  },
  {
    "name": "header-rule review: E14 betterment levy from city (hetel, not mas shevach)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה - הוועדה המקומית לתכנון ובניה\nשומת היטל השבחה\nהיטל השבחה על הנכס."
  },
  {
    "name": "header-rule review: F1 city letter: header has both demand titles",
    "expect": "arnona_demand_immediate",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nהנדון: מכתב דרישה - דרישה לתשלום מיידי של חוב ארנונה\nשלום רב,\nפקודת המסים."
  },
  {
    "name": "header-rule review: F2 Execution 'אזהרה' with a city as creditor on the same line",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה\nהזוכה: עיריית בדיקה; חוב ארנונה לפי פסק דין."
  },
  {
    "name": "header-rule review: F3 BTL demand whose header has 'תזכורת' too",
    "expect": "btl_payment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nתזכורת - דרישת תשלום\nחוב בדמי ביטוח 2,000 ש\"ח."
  },
  {
    "name": "header-rule review: G1 wrapped OCR: city letter cites the bill without prefix",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nעדכון חשבון\nהודעת תשלום ארנונה כללית ששלחנו אליך בחודש\nשעבר בוטלה ותישלח הודעה מתוקנת בהמשך"
  },
  {
    "name": "header-rule review: G2 wrapped OCR: city letter says the garnishment was lifted",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nעדכון לחייב\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי שנשלח\nלבנק בעניין חוב ארנונה אינו בתוקף עוד ואין צורך בפעולה"
  },
  {
    "name": "header-rule review: G3 wrapped OCR: BTL says debt settled, wrapped line cites 'הודעה על יתרת חוב'",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nעדכון\nבהמשך להודעה על יתרת חוב ששלחנו אליך החוב\nבדמי ביטוח הוסדר ואין עליך חוב נוסף"
  },
  {
    "name": "header-rule review: G4 wrapped OCR: Execution Office letter about closing a file citing the warning",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהודעה על סגירת תיק\nהתיק נסגר לאחר תשלום החוב הפסוק לפי פסק הדין\nהאזהרה שנשלחה אליך אינה בתוקף עוד"
  },
  {
    "name": "header-rule review: G5 wrapped OCR: same G4 but 'אזהרה' on a wrapped line start",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהודעה על סגירת תיק\nהתיק נסגר לאחר תשלום החוב הפסוק לפי פסק הדין ולכן\nאזהרה שנשלחה אליך בעבר אינה בתוקף עוד"
  },
  {
    "name": "header-rule review: G6 wrapped OCR: arnona answer letter citing the demand in wrap",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה - מנהל הארנונה\nתשובה להשגה\nלאחר מכתב דרישה ששלחנו הגשת השגה על חיוב הארנונה\nההשגה נדחתה וניתן לערור לוועדת הערר"
  },
  {
    "name": "header-rule review: G7 BTL 'תזכורת' for a missing document, body mentions 'החוב' is zero",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nתזכורת\nטרם התקבל אישור לימודים. אין עליך חוב בגין זה."
  },
  // Header-rule review round 2 (2026-12-13): the reviewer's fictional letters, at their results.
  {
    "name": "header-rule review round 2: W1 short second line: city says paid after a demand (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nעדכון לגבי החוב שלך\nנשלח אליך מכתב דרישה בעניין הארנונה בחודש\nשעבר והחוב שולם\nאין צורך בפעולה נוספת"
  },
  {
    "name": "header-rule review round 2: W2 digits in wrapped lines: BTL demand cancelled (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nסניף בדיקה\nעדכון בתיק הגבייה\nדרישת תשלום שנשלחה אליך ביום 3.4.2026 בוטלה\nוהחוב בסך 1,200 ש\"ח נמחק מהמערכת שלנו\nאין צורך לשלם"
  },
  {
    "name": "header-rule review round 2: W3 colon on the second line: water corp query result (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nתאגיד המים בדיקה\nמחלקת שירות לקוחות\nבעקבות פנייתך בדקנו את החשבון התקופתי ששלחנו\nלהלן התוצאה: נמצאה טעות בקריאת מד המים\nהחיוב יתוקן"
  },
  {
    "name": "header-rule review round 2: W4 second line starts with a title: city retracts a demand (lead: none)",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nמחלקת הגבייה\nאנו מבקשים להודיע לך כי בשל תקלה במערכת נשלח\nמכתב דרישה שאינו נכון ויש להתעלם ממנו לגמרי\nחוב הארנונה שלך שולם במלואו"
  },
  {
    "name": "header-rule review round 2: W5 narrow OCR column (4-5 word lines): direct debit approved (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nהודעה לתושב\nברצוננו לעדכן כי הוראת\nהקבע לתשלום הארנונה אושרה\nומעתה לא תקבל הודעת\nתשלום בדואר אלא במייל"
  },
  {
    "name": "header-rule review round 2: W6 date in the first wrapped line: city debt settled (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nבהמשך למכתב דרישה מיום 1.2.2026 ששלחנו אליך\nאנו מאשרים כי חוב הארנונה הוסדר במלואו ואין יתרה\nתודה"
  },
  {
    "name": "header-rule review round 2: W7 wrapped BTL text, second line has an amount: reminder settled (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nמחלקת גבייה\nהתזכורת ששלחנו אליך לפני חודש בעניין דמי ביטוח\nתזכורת זו בטלה כי שילמת 450 ש\"ח\nתודה"
  },
  {
    "name": "header-rule review round 2: W8 Execution Office closing letter, wrapped with file number (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nמספר תיק 12-3456-78\nהודעה על סגירת תיק\nהאזהרה שנשלחה אליך לפי פסק הדין בתיק 12-3456-78\nבוטלה והתיק נסגר כי החוב שולם\nבברכה"
  },
  {
    "name": "header-rule review round 2: W9 wrapped tax letter: grant demand withdrawn (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nמענק עבודה\nאנו מודיעים כי בעקבות בדיקה נוספת בוטלה\nדרישה להחזר מענק עבודה לשנת 2025 ששלחנו\nאין עליך חוב"
  },
  {
    "name": "header-rule review round 2: L1 two long letterhead lines, then the real title: BTL debt balance (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי מינהלת הגבייה הארצית סניף בדיקה\nאגף גבייה מעסיקים עצמאים ומי שאינם עובדים\nהודעה על יתרת חוב\nשלום רב,\nיתרת החוב שלך בדמי ביטוח היא 900 ש\"ח."
  },
  {
    "name": "header-rule review round 2: L2 long title then run-on line: water disconnection warning (lead: water_disconnection_warning)",
    "expect": "water_disconnection_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nתאגיד המים בדיקה\nהתראה לפני ביצוע פעולת ניתוק אספקת מים\nלפי הכללים אנו מודיעים לך כי אם החוב השוטף לא ישולם\nתוך 21 ימים נבקש לנתק את אספקת המים לנכס."
  },
  {
    "name": "header-rule review round 2: L3 long title then run-on lines: BTL garnishment order (lead: btl_garnishment_order)",
    "expect": "btl_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nאל בנק בדיקה בעמ\nצו עיקול נכסי החייב הנמצאים בידי צד שלישי\nהואיל והחייב פלוני בדיקה חייב למוסד דמי ביטוח\nהנך נדרש לעקל את כל הכספים המגיעים לחייב ממך\nלפי פקודת המסים גבייה."
  },
  {
    "name": "header-rule review round 2: L4 long title then run-on: Execution registered-asset garnishment (lead: execution_garnishment)",
    "expect": "execution_garnishment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהודעה בדבר עיקול נכס שהעברתו טעונה רישום\nהרשם הורה על עיקול הרכב הרשום על שמך לטובת הזוכה\nאין להעביר את הרכב או למכור אותו כל עוד העיקול בתוקף"
  },
  {
    "name": "header-rule review round 2: L5 long title then run-on: bank supervisor aggravated restriction (lead: none)",
    "expect": "bank_aggravated_restriction_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק ישראל - הפיקוח על הבנקים\nהודעת המפקח על הבנקים על הגבלה\nבהתאם לחוק שיקים ללא כיסוי אתה לקוח מוגבל חמור\nולא תוכל לפתוח חשבון בכל בנק בתקופת ההגבלה"
  },
  {
    "name": "header-rule review round 2: L6 long title then run-on: Execution fixed-sum warning (lead: execution_warning_fixed_sum)",
    "expect": "execution_warning_fixed_sum",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות האכיפה והגבייה - לשכת ההוצאה לפועל בדיקה\nאזהרה בתיק לביצוע תביעה על סכום קצוב\nהוגשה נגדך תובענה על סכום קצוב ואתה רשאי להגיש התנגדות\nבצירוף תצהיר בתוך המועד הקבוע"
  },
  {
    "name": "header-rule review round 2: L7 two long letterhead lines then subject: arnona first demand (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה אגף הכנסות העירייה מחלקת גבייה וארנונה\nמרכז שירות לתושב בניין העירייה הראשי קומה שנייה\nהנדון: מכתב דרישה - חוב ארנונה\nשלום רב,\nחוב הארנונה לא שולם."
  },
  {
    "name": "header-rule review round 2: P1 'אל' meaning don't: BTL says ignore the demand (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nהודעה למבוטח\nאל תשלם את דרישת תשלום שנשלחה אליך בטעות.\nהחוב בוטל."
  },
  {
    "name": "header-rule review round 2: P2 'המבוטח' sentence: reminder already paid (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nעדכון\nהמבוטח קיבל תזכורת על חוב והחוב שולם.\nהתיק סגור."
  },
  {
    "name": "header-rule review round 2: P3 'הלקוח' sentence: bank rejects appeal on restriction (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בעמ\nסניף בדיקה\nהלקוח ערער על הודעה על הגבלה שקיבל.\nלפי חוק שיקים ללא כיסוי הערעור נדחה."
  },
  {
    "name": "header-rule review round 2: P4 'החייב' sentence: Execution Office file closed (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nעדכון בתיק\nהחייב קיבל אזהרה ושילם את מלוא החוב.\nלכן ביצוע פסק הדין הסתיים."
  },
  {
    "name": "header-rule review round 2: P5 'כתובת' line with a title: city address change confirmation (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nכתובת למשלוח הודעת תשלום עודכנה.\nחשבון הארנונה יישלח לכתובת החדשה."
  },
  {
    "name": "header-rule review round 2: S1 body line starts with 'בנדון': demand cancelled (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nשלום רב,\nקיבלנו את פנייתך בעניין חוב הארנונה.\nבנדון זה, מכתב דרישה ששלחנו בעבר בוטל\nואין עליך חוב."
  },
  {
    "name": "header-rule review round 2: S2 body line starts with 'לנדון': BTL reminder void (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nשלום רב,\nבדקנו את חשבונך.\nלנדון תזכורת שקיבלת על חוב בדמי ביטוח, היא נשלחה בטעות."
  },
  {
    "name": "header-rule review round 2: X1 debt balance notice listing earlier letters under a colon line (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nהודעה על יתרת חוב\nלהלן המכתבים שנשלחו אליך בעבר:\nדרישת תשלום מיום 1.2.2026\nתזכורת מיום 1.3.2026\nשלום רב,\nיתרת החוב בדמי ביטוח היא 900 ש\"ח."
  },
  {
    "name": "header-rule review round 2: X2 arnona bill with a late fee word in the body (lead: arnona_bill)",
    "expect": "arnona_bill",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nהודעת תשלום ארנונה כללית\nשלום רב,\nתשלום אחרי המועד יחויב בהפרשי הצמדה ולא בקנס."
  },
  {
    "name": "header-rule review round 2: X3 water bill with arnona in the body (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nתאגיד המים בדיקה\nהחשבון התקופתי\nשלום רב,\nצריכת המים לתקופה 40 מ\"ק. חשבון זה אינו כולל ארנונה."
  },
  {
    "name": "header-rule review round 2: X4 Execution warning with Fines Center named in body (lead: none)",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה\nשלום רב,\nהוגשה בקשה לביצוע פסק דין נגדך. אין קשר לחוב במרכז לגביית קנסות."
  },
  {
    "name": "header-rule review round 2: X5 BTL claims officer letter (benefit) titled תזכורת, debt word (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nתזכורת\nשלום רב,\nפקיד התביעות מבקש להמציא מסמכים חסרים לתביעתך. אם לא יומצאו, ייווצר חוב."
  },
  {
    "name": "header-rule review round 2: F1 one long line, demand cited in first 15 words, debt cleared (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה שלום רב מכתב דרישה ששלחנו אליך בטעות בוטל ואין עליך כל חוב ארנונה לשנה זו ואנו מתנצלים על אי הנוחות שנגרמה לך ונשמח לעמוד לשירותך בכל שאלה נוספת בעניין זה בטלפון המוקד"
  },
  {
    "name": "header-rule review round 2: R1 city garnishment order to bank (lead: arnona_garnishment_order)",
    "expect": "arnona_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאל: בנק בדיקה בעמ\nהנדון: צו עיקול נכסי החייב הנמצאים בידי צד שלישי\nלפי פקודת המסים (גבייה), חוב ארנונה של החייב פלוני בדיקה.\nפקיד הגבייה"
  },
  {
    "name": "header-rule review round 2: R2 bank aggravated (supervisor) with date line (lead: bank_aggravated_restriction_notice)",
    "expect": "bank_aggravated_restriction_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק ישראל\nהפיקוח על הבנקים - מדור חשבונות מוגבלים\nתאריך 1.11.2026\nהודעה על הגבלה בנסיבות מחמירות\nשלום רב,\nלפי חוק שיקים ללא כיסוי הוגבלת כלקוח מוגבל חמור. תחילת ההגבלה 1.12.2026."
  },
  {
    "name": "header-rule review round 2: R3 bank restricted account notice (lead: bank_restricted_account_notice)",
    "expect": "bank_restricted_account_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בעמ\nסניף בדיקה\nהודעה על הגבלת החשבון\nשלום רב,\nלפי חוק שיקים ללא כיסוי החשבון הוגבל. תחילת ההגבלה 1.12.2026. פרטי השיקים מצורפים."
  },
  {
    "name": "header-rule review round 2: R4 bank returned checks warning (lead: bank_returned_checks_warning)",
    "expect": "bank_returned_checks_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בעמ\nסניף בדיקה\nהתראה על שיקים שסורבו\nשלום רב,\nהבנק סירב לפרוע 5 שיקים שנמשכו על החשבון בשל אין כיסוי מספיק. אם יסורבו עשרה שיקים תוך 12 חודשים החשבון יוגבל."
  },
  {
    "name": "header-rule review round 2: R5 betterment tax assessment (lead: betterment_tax_assessment)",
    "expect": "betterment_tax_assessment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים - מיסוי מקרקעין בדיקה\nהודעת שומה\nשלום רב,\nלפי חוק מיסוי מקרקעין נקבע מס שבח על מכירת הדירה. סכום השבח שונה מהשומה העצמית של המוכר."
  },
  {
    "name": "header-rule review round 2: R6 BTL garnishment cancelled (lead: btl_garnishment_cancelled)",
    "expect": "btl_garnishment_cancelled",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nאל: בנק בדיקה בעמ\nהעתק: פלוני בדיקה\nהנדון: צו לביטול העיקול\nהעיקול שהוטל על חשבון החייב בגין דמי ביטוח מבוטל. פקיד הגבייה"
  },
  {
    "name": "header-rule review round 2: R7 BTL garnishment order (lead: btl_garnishment_order)",
    "expect": "btl_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nאל: בנק בדיקה בעמ\nהנדון: צו לעיקול נכסים\nלפי פקודת המסים (גבייה), בגין חוב בדמי ביטוח של החייב פלוני בדיקה, הצד השלישי יעקל את הכספים."
  },
  {
    "name": "header-rule review round 2: R8 civil claim filed (lead: civil_claim_filed)",
    "expect": "civil_claim_filed",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבית משפט השלום בבדיקה\nכתב תביעה\nהתובע: פלוני בדיקה\nהנתבע: אלמוני בדיקה\nסוג התביעה: כספית\nתמצית הטענות: הנתבע לא שילם."
  },
  {
    "name": "header-rule review round 2: R9 Execution arrest warning (lead: execution_arrest_warning)",
    "expect": "execution_arrest_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nמספר תיק 12-3456-78\nהתראה בדבר הבאה\nשלום רב,\nלא התייצבת לחקירת יכולת. אם לא תתייצב יוצא צו הבאה."
  },
  {
    "name": "header-rule review round 2: R10 Execution garnishment notice (lead: execution_garnishment)",
    "expect": "execution_garnishment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהודעת עיקול\nשלום רב,\nלבקשת הזוכה הוטל עיקול על חשבונך בבנק בתיק הוצאה לפועל 12-3456-78."
  },
  {
    "name": "header-rule review round 2: R11 Execution means investigation (lead: execution_means_investigation)",
    "expect": "execution_means_investigation",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהזמנה לחקירת יכולת\nשלום רב,\nהנך מוזמן לחקירת יכולת. יש למלא את השאלון ולצרף כתב ויתור על סודיות."
  },
  {
    "name": "header-rule review round 2: R12 Execution restriction notice (lead: execution_restriction_notice)",
    "expect": "execution_restriction_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהתראה על הטלת הגבלה\nשלום רב,\nהזוכה ביקש עיכוב יציאה מן הארץ ומניעת דרכון ישראלי."
  },
  {
    "name": "header-rule review round 2: R13 Execution warning (lead: execution_warning)",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה\nשלום רב,\nהוגשה בקשת ביצוע של פסק הדין נגדך. עליך לשלם את החוב הפסוק או להגיש התנגדות."
  },
  {
    "name": "header-rule review round 2: R14 Execution fixed-sum warning (lead: execution_warning_fixed_sum)",
    "expect": "execution_warning_fixed_sum",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nאזהרה בתיק לביצוע תביעה על סכום קצוב\nשלום רב,\nניתן להגיש התנגדות בצירוף תצהיר."
  },
  {
    "name": "header-rule review round 2: R15 income tax assessment (lead: income_tax_assessment_notice)",
    "expect": "income_tax_assessment_notice",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nפקיד השומה בדיקה\nהודעת שומה לשנת המס 2025\nשלום רב,\nההכנסה החייבת שלך נקבעה לפי מיטב השפיטה. ניתן להגיש השגה."
  },
  {
    "name": "header-rule review round 2: R16 purchase tax assessment (lead: purchase_tax_assessment)",
    "expect": "purchase_tax_assessment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nמיסוי מקרקעין בדיקה\nהודעת שומה\nשלום רב,\nלפי חוק מיסוי מקרקעין נקבע מס רכישה על הדירה שקנית, שונה מהצהרת הרוכש."
  },
  {
    "name": "header-rule review round 2: R17 small claim filed (lead: small_claim_filed)",
    "expect": "small_claim_filed",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבית משפט לתביעות קטנות בבדיקה\nכתב תביעה\nהתובע: פלוני בדיקה\nהנתבע: אלמוני בדיקה\nעליך להגיש כתב הגנה."
  },
  {
    "name": "header-rule review round 2: R18 small claims judgment (lead: small_claims_judgment)",
    "expect": "small_claims_judgment",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבית משפט לתביעות קטנות בבדיקה\nפסק דין\nהתובע: פלוני בדיקה\nהנתבע: אלמוני בדיקה\nהנתבע ישלם הוצאות משפט. ניתן להגיש בקשה לרשות ערעור."
  },
  {
    "name": "header-rule review round 2: R19 tax work grant decision (lead: tax_work_grant_decision)",
    "expect": "tax_work_grant_decision",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nקביעת זכאות למענק עבודה לשנת 2025\nשלום רב,\nסכום המענק שנקבע לך הוא 3,000 ש\"ח. ניתן להגיש השגה."
  },
  {
    "name": "header-rule review round 2: R20 tax work grant repayment demand (lead: tax_work_grant_repayment_demand)",
    "expect": "tax_work_grant_repayment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nדרישה להחזר מענק עבודה\nשלום רב,\nשולם לך סכום היתר במענק עבודה. יש להחזירו עם הפרשי הצמדה."
  },
  {
    "name": "header-rule review round 2: N1 Execution: cancellation of a garnishment notice (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהנדון: ביטול הודעת עיקול\nשלום רב,\nהעיקול שהוטל על חשבונך לטובת הזוכה בוטל."
  },
  {
    "name": "header-rule review round 2: N2 lawyer pre-suit letter naming a claim and the court in subject (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nמשרד בדיקה ושות\nלכבוד פלוני בדיקה\nהנדון: דרישה לפני הגשת כתב תביעה לבית משפט השלום\nשלום רב,\nאם לא תשלם תוגש תביעה ותצטרך להגיש כתב הגנה."
  },
  {
    "name": "header-rule review round 2: N3 bank: warning about returned checks but only 2 checks (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nבנק בדיקה בעמ\nהתראה\nשלום רב,\nשני שיקים שנמשכו על חשבונך סורבו."
  },
  {
    "name": "header-rule review round 2: N4 city garnishment ORDER cancellation, title words in subject (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאל: בנק בדיקה בעמ\nהנדון: הודעה על הסרת צו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב הארנונה שולם."
  },
  {
    "name": "header-rule review round 2: N5 tax: assessment decision on objection (החלטה בהשגה) in subject (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nפקיד השומה בדיקה\nהנדון: הודעת שומה - החלטה בהשגה\nשלום רב,\nההכנסה החייבת נקבעה מחדש."
  },
  // Header-rule review round 3 (2026-12-13): the reviewer's fictional letters, at their results.
  {
    "name": "header-rule review round 3: T1 BTL: wrapped line starts with the title, digits; body gives דמי ביטוח (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nסניף בדיקה\nדרישת תשלום שנשלחה אליך ביום 3.4.2026 בוטלה\nוהחוב בדמי ביטוח בסך 1,200 ש\"ח נמחק\nאין צורך לשלם"
  },
  {
    "name": "header-rule review round 3: T2 BTL: opener 'בעניין' then title, sentence without period (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nבעניין דרישת תשלום ששלחנו אליך בחודש שעבר\nהחוב בדמי ביטוח שולם במלואו ואין צורך בפעולה"
  },
  {
    "name": "header-rule review round 3: T3 city: ' - ' then title in a sentence line (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nעדכון חשוב - מכתב דרישה ששלחנו אליך בוטל\nחוב הארנונה שולם לפי פקודת המסים"
  },
  {
    "name": "header-rule review round 3: T4 city: 'הודעה על' opener + title in a cancellation (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nהודעה על ביטול צו עיקול נכסי החייב הנמצאים בידי צד שלישי\nחוב הארנונה שולם. פקיד הגבייה"
  },
  {
    "name": "header-rule review round 3: T5 city: opener 'על' + title inside a short sentence (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nמחלקת הגבייה\nעל מכתב דרישה ששלחנו אין צורך להשיב\nחוב ארנונה אינו קיים"
  },
  {
    "name": "header-rule review round 3: T6 Execution: 'הודעה על' + 'הודעת עיקול'?? cancellation line (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהודעת עיקול שנשלחה אליך בטעות מבוטלת\nתיק הוצאה לפועל נסגר והזוכה קיבל את כספו"
  },
  {
    "name": "header-rule review round 3: T7 tax: wrapped line starting with the repayment title (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nרשות המסים בישראל\nדרישה להחזר מענק עבודה ששלחנו בטעות בוטלה\nאין עליך חוב והפרשי הצמדה לא יחושבו"
  },
  {
    "name": "header-rule review round 3: C1 'בנדון:' right after greeting citing old demand (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nשלום רב,\nבנדון: מכתב דרישה ששלחנו בעבר, החוב שולם ואין צורך בפעולה.\nחוב ארנונה סגור לפי פקודת המסים."
  },
  {
    "name": "header-rule review round 3: C2 'הנדון' sentence right after greeting (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nשלום רב,\nהנדון תזכורת על חוב בדמי ביטוח, שנשלחה אליך בטעות ויש להתעלם ממנה."
  },
  {
    "name": "header-rule review round 3: C3 real subject after greeting (positive) (lead: arnona_first_demand)",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nאגף הגבייה\nשלום רב,\nהנדון: מכתב דרישה - חוב ארנונה\nחוב הארנונה לא שולם לפי פקודת המסים."
  },
  {
    "name": "header-rule review round 3: P1 'המבוטח:' then a title-led sentence (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nהמבוטח: דרישת תשלום שנשלחה אליך בוטלה.\nהחוב בדמי ביטוח נמחק."
  },
  {
    "name": "header-rule review round 3: P2 'לכבוד' line then a title at start of next part (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nלכבוד פלוני בדיקה - תזכורת על חוב בדמי ביטוח בוטלה\nהיתרה אפס"
  },
  {
    "name": "header-rule review round 3: P3 a company writes TO the city ('אל' no colon), quoting the bill title (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nחברת בדיקה בעמ\nאל עיריית בדיקה אגף הגבייה\nהנדון: הודעת תשלום ארנונה כללית לנכס - בקשה לתיקון\nשלום רב,\nאנו מגישים השגה על החיוב."
  },
  {
    "name": "header-rule review round 3: P4 resident writes TO BTL ('אל' no colon) quoting the demand (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nפלוני בדיקה\nאל המוסד לביטוח לאומי סניף בדיקה\nהנדון: דרישת תשלום - בקשה להסדר\nשלום רב,\nאבקש לפרוס את החוב בדמי ביטוח."
  },
  {
    "name": "header-rule review round 3: P5 resident writes TO the Execution Office quoting a warning (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nפלוני בדיקה\nאל לשכת ההוצאה לפועל בדיקה\nהנדון: אזהרה בתיק - בקשה לעיכוב\nשלום רב,\nאני מבקש לעכב את ביצוע פסק הדין עד להחלטה על ההתנגדות."
  },
  {
    "name": "header-rule review round 3: P6 lawyer to the court quoting a claim (courts: sender anywhere in header) (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nמשרד בדיקה ושות\nלכבוד בית משפט השלום בבדיקה\nהנדון: כתב הגנה לכתב תביעה\nהנתבע מגיש כתב הגנה. התובע לא הוכיח את טענותיו."
  },
  {
    "name": "header-rule review round 3: F1 flat, no greeting: title near top, debt cleared (lead: none)",
    "expect": "btl_payment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי סניף בדיקה עדכון דרישת תשלום ששלחנו בוטלה כי החוב בדמי ביטוח שולם במלואו ואין יותר צורך בתשלום נוסף ואנו מודים לך על שיתוף הפעולה בעניין זה ונשמח לעזור"
  },
  {
    "name": "header-rule review round 3: F2 flat positive (lead: arnona_first_demand)",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה אגף הגבייה הנדון מכתב דרישה חוב ארנונה שלום רב חוב הארנונה שלך לא שולם במועד ולכן לפי פקודת המסים אנו דורשים לשלם אותו בתוך שלושים יום מקבלת מכתב זה"
  },
  {
    "name": "header-rule review round 3: R1 title after a sender on the same line (lead: btl_payment_demand)",
    "expect": "btl_payment_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי - דרישת תשלום\nשלום רב,\nחוב בדמי ביטוח לא שולם."
  },
  {
    "name": "header-rule review round 3: R2 title after date on the same line (lead: execution_warning)",
    "expect": "execution_warning",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\n1.12.2026 אזהרה\nשלום רב,\nהוגשה בקשת ביצוע של פסק הדין."
  },
  {
    "name": "header-rule review round 3: R3 title with prefix word 'נושא:' (lead: arnona_first_demand)",
    "expect": "arnona_first_demand",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nעיריית בדיקה\nנושא: מכתב דרישה\nשלום רב,\nחוב ארנונה לא שולם לפי פקודת המסים."
  },
  {
    "name": "header-rule review round 3: R4 BTL garnishment order, title with 'הנדון:' after greeting (lead: btl_garnishment_order)",
    "expect": "btl_garnishment_order",
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nהמוסד לביטוח לאומי\nאל: בנק בדיקה בעמ\nשלום רב,\nהנדון: צו עיקול נכסי החייב הנמצאים בידי צד שלישי\nלפי פקודת המסים, חוב בדמי ביטוח של החייב."
  },
  {
    "name": "header-rule review round 3: R5 means investigation with 'הנך מוזמן' opener (lead: none)",
    "expect": null,
    "catalog": "real",
    "text": "TEST - מכתב בדוי, לא אמיתי\nלשכת ההוצאה לפועל בדיקה\nהנך מוזמן לחקירת יכולת\nשלום רב,\nיש למלא שאלון. מספר תיק 12-3456-78."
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
