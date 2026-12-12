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
