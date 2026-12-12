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
    name: "real catalog: water_disconnection_decision",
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
    name: "real overlap: objection answer that quotes the bill (reader picks)",
    expect: null,
    candidates: ["arnona_bill", "arnona_objection_answer"],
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
    name: "real overlap: an arnona bill whose rights paragraph names the manager's answer (reader picks)",
    expect: null,
    candidates: ["arnona_bill", "arnona_objection_answer"],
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
    name: "real near-miss: a bank's own notice of a restricted account (BK-02, not in the catalog)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
בנק בדיקה בע"מ, סניף בדיקה-ים
הודעה על הגבלת חשבון ולקוח לפי חוק שיקים ללא כיסוי
לכבוד פלוני בדיקה
בחשבונך סורבו עשרה שיקים מסיבת אין כיסוי מספיק בתוך שנים עשר חודשים. החשבון וההגבלה יחולו בתום 15 ימים ממשלוח הודעה זו.
לקוח מוגבל לא יפתח חשבון. ניתן לערער לבית משפט השלום.`,
  },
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
    name: "real near-miss: Execution Office warning (type held back in L4)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות האכיפה והגבייה - לשכת ההוצאה לפועל בדיקה
אזהרה
תיק הוצאה לפועל מספר TEST-9
לכבוד פלוני בדיקה
נפתח נגדך תיק לביצוע פסק דין. עליך לשלם את החוב או להגיש התנגדות תוך 30 יום.`,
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
