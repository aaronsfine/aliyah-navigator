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
    name: "seizure rule (no single answer): real near-miss: an arnona demand that threatens a garnishment (the arnona entry)",
    expect: null,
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
  // L5 part A (bank check restrictions).
  // Near-misses: other letters about checks, restrictions or bank accounts.
  {
    name: "near-miss: Execution Office restriction warning that cites the checks law (no entry)",
    expect: null,
    catalog: "real",
    candidates: [],
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "near-miss: an Execution Office warning quoting a small claims judgment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "near-miss: a Bituach Leumi claim decision that mentions a labor court claim",
    expect: "btl_benefit_claim_decision",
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
    name: "real near-miss: Execution Office letter written as 'ההוצאה לפועל' only (L5 review W15)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "L6 purchase tax assessment",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
רשות המסים - מיסוי מקרקעין רחובות
הודעת שומה
מס רכישה: הרוכש פלוני בדיקה. חישוב המס לפי חוק מיסוי מקרקעין. סכום המס 30,000 ש"ח.`,
  },
  {
    name: "L6 betterment tax assessment (no 'מיסוי מקרקעין')",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "real catalog: BTL preferred-work grant decision mentions the Tax Authority [L6]",
    expect: "btl_benefit_claim_decision",
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
קביעת זכאות למענק עבודה מועדפת
פקיד התביעות החליט כי אתה זכאי. המענק ידווח לרשות המסים.`,
  },
  {
    name: "real near-miss: municipal arnona garnishment (Form 9, no BTL) [L6; the L7 entry is held back]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה - מחלקת גבייה
צו עיקול נכסי החייב הנמצאים בידי צד שלישי
בגין חוב ארנונה. פקיד הגבייה: פלוני בדיקה. על פי פקודת המסים (גביה).`,
  },
  {
    name: "real near-miss: Execution Office garnishment [L6]",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "seizure rule (no single answer): real catalog: BTL debt balance notice mentioning future garnishments [L6]",
    expect: null,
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
    name: "seizure rule (no single answer): real catalog: BTL overpaid benefit repayment mentioning garnishment (L6 review R25)",
    expect: null,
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
    name: "real near-miss: A8 City order with exact form-9 title reciting הודעת התשלום (arnona_bill) (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "real near-miss: E1 real BTL demand warning 'עיקול נכסים בידי צד שלישי' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
דרישת תשלום
חוב בדמי ביטוח 3,000 ש"ח. אם לא ישולם, ננקוט הליכי גבייה לרבות עיקול נכסים בידי צד שלישי.`,
  },
  {
    name: "seizure rule (no single answer): real catalog: E2 real BTL demand warning 'צו עיקול' (allowed) (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המוסד לביטוח לאומי
דרישת תשלום
חוב בדמי ביטוח 3,000 ש"ח. אם לא ישולם, יוצא צו עיקול.`,
  },
  {
    name: "seizure rule (no single answer): real catalog: E3 real arnona first demand warning 'צו לעיקול' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
מכתב דרישה
חוב ארנונה 2,000 ש"ח. אם לא ישולם תוך 30 יום, יוטל צו לעיקול נכסים לפי פקודת המסים (גבייה).`,
  },
  {
    name: "seizure rule (no single answer): real catalog: E4 real arnona immediate demand warning 'עיקול' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
עיריית בדיקה
דרישה לתשלום מיידי
חוב ארנונה טרם שולם. אם לא תשלם מיד, נטיל עיקול על נכסיך.`,
  },
  {
    name: "real near-miss: E5 real fines demand mentioning 'עקול' (ktiv haser) (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
המרכז לגביית קנסות
דרישה לתשלום חוב
קנס ותוספת פיגורים. אם לא ישולם, יינקטו הליכי עקול.`,
  },
  {
    name: "seizure rule (no single answer): real catalog: E6 real BTL reminder 'צו עיקול' (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
ביטוח לאומי
תזכורת
יתרת חוב בדמי ביטוח 1,200 ש"ח. אי תשלום יביא להוצאת צו עיקול.`,
  },
  {
    name: "seizure rule (no single answer): real catalog: E7 real overpayment letter, 'עיקול' (final re-review)",
    expect: null,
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
    name: "real near-miss: F3 City order exact T9 + 'תשובה להשגה' recital (final re-review)",
    expect: null,
    catalog: "real",
    text: `TEST - מכתב בדיקה, לא אמיתי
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
    name: "real near-miss: F8 BTL exact T9 (control) (final re-review)",
    expect: null,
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
