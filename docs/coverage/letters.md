# "Explain this letter": scope and catalog map (L0)

Owner's item L0 (2026-12-12; `docs/backlog.md` item 23). Owner decisions and provisional answers
are in `docs/blockers.md` under "L0 decisions".

Built 2026-12-12 for item L0. This is a map, not catalog entries: it lists which senders and
letter types the catalog could cover, what a fetched source says about each, and a priority
order. Facts in the tables come only from the pages under "Sources read" (all fetched
2026-12-12). Where no fetched page covers something, the cell says **not sourced**. Nothing here
is reader-facing text yet, and every deadline below must still pass the hard-fact rule (two
publishers, one law text or Hebrew official) before it goes into an entry.

## How to read the tables

- **Id**: proposed working id (sender prefix + number).
- **Hebrew name**: the name or heading as the fetched source gives it (a short label, not prose).
- **Trigger**: what causes the letter, per the source.
- **Deadline / appeal period stated?**: only whether a fetched source states one, the figure,
  and which source. Full rules are not collected yet.
- **Markers**: what a fetched source says the letter contains or looks like (useful for
  matching a photo or pasted text). "Reply form" means a form number for the reader's answer,
  not a marker printed on the letter. **No official sample was found for any letter type**: no
  fetched page shows a specimen letter. Where a type has no marker either, the cell says so.
- **Score = R + C + A** (1-9). R, reach among olim (1-3), and C, cost of ignoring it (1-3), are
  judgments, as in `docs/coverage/topics.md`. A counts independent publishers (as defined in
  `docs/research/WRITING.md`) among the fetched sources that describe this letter (0-3); several
  Kol Zchut pages count as one. Search-result snippets do not count.
- Source keys (KZ-..., BTL-..., etc.) are listed under "Sources read".

## Senders (15)

| Sender | Letter types | Fetched sources |
|---|---|---|
| Bituach Leumi (National Insurance Institute) | 9 | KZ, BTL |
| Tax Authority (income tax, VAT, land taxation, customs) | 10 (+ TX-07, from the employer) | KZ only (gov.il unreadable) |
| Municipality (arnona, parking, education) | 10 | KZ, Tel Aviv municipality |
| Water corporation | 3 | KZ |
| Health funds (Clalit, Maccabi, Meuhedet, Leumit) | 3 | KZ, Leumit (no letters described) |
| Population and Immigration Authority | 2 | none readable |
| Ministry of Aliyah and Integration | 2 | KZ, BTL |
| Ministry of Transport (licensing) | 2 | KZ |
| Traffic fines (Israel Police, municipal, Fines Collection Center) | 5 | KZ |
| Enforcement and Collection Authority (Execution Office) | 7 | KZ, BOI (one row) |
| Courts | 4 | KZ |
| Banks and Bank of Israel | 4 | BOI, KZ (one row) |
| IDF (draft office) | 2 | NBN |
| Israel Postal Company | 1 | KZ (Israel Post site unreadable) |
| Employer (Tax Authority form) | 1 | KZ |

Total: **15 senders, 65 letter types** (the employer's TX-07 sits in the Tax Authority table). Not mapped because no fetched source describes a letter:
the Israel Electric Corporation, the TV license fee, house committee (va'ad bayit) notices.

## 1. Bituach Leumi

| Id | Letter (English) | Hebrew name (as source gives it) | Trigger (per source) | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| BL-01 | Debt balance notice | הודעה על יתרת חוב | Unpaid contributions; sent by mail to people chosen by criteria (BTL-ACHIFA). Debt carries fines and indexation (KZ-DEBT) | None stated | No marker found | 3 | 3 | 2 | 8 |
| BL-02 | Demand for payment | דרישת תשלום | Unpaid debt after reminders, before legal collection (BTL-ACHIFA); a demand starts the 7-year limitation clock (KZ-BL-LIMIT) | None stated for paying; limitation 7 years (KZ-BL-LIMIT) | No marker found | 3 | 3 | 2 | 8 |
| BL-03 | Reminder | תזכורת | Follows the balance notice (BTL-ACHIFA) | None stated | No marker found | 3 | 2 | 1 | 6 |
| BL-04 | Contributions owed / payment booklet for someone not working | פנקס מקדמות (named in KZ-NONWORK as the booklet sent) | Reporting as not working; booklet sent within 3 weeks, paid quarterly (KZ-NONWORK). For olim, the health-contribution exemption is 6 months, up to 12 with dmei kiyum (BTL-OLIM-HMO) | Quarterly payment (KZ-NONWORK); no reply deadline | No marker found | 3 | 2 | 2 | 7 |
| BL-05 | Decision on a benefit claim (approval or rejection, e.g. child allowance) | הודעה כתובה (the source's term for the decision) | A claim decided by the claims officer (KZ-BL-APPEAL, KZ-CHILD) | Yes: labor-court appeal within 12 months; claims committee within 6 months (KZ-BL-APPEAL); child-allowance claim within 12 months of aliyah (KZ-CHILD) | No marker found | 3 | 3 | 1 | 7 |
| BL-06 | Demand to repay an overpaid benefit | חוב בגלל תשלום יתר (descriptive) | Benefit paid in excess (KZ-BL-DEBTCOMM) | Debt committee route; no deadline stated (KZ-BL-DEBTCOMM) | No marker found | 2 | 3 | 1 | 6 |
| BL-07 | Notice that debt is offset from a benefit | קיזוז | Arrears over a year without an arrangement (KZ-DEBT) | No; KZ-DEBT does not say a letter is sent | No marker found | 2 | 2 | 1 | 5 |
| BL-08 | Garnishment order (copy to the debtor) | צו עיקול | Unpaid debt; order to a bank, employer, etc., copy to debtor (BTL-ACHIFA) | Order valid 90 days (BTL-ACHIFA) | No marker found | 1 | 3 | 1 | 5 |
| BL-09 | Garnishment cancelled | צו לביטול העיקול | Debt settled (BTL-ACHIFA) | None | No marker found | 1 | 1 | 1 | 3 |

Residency-determination decisions (KZ-RETURN-BL, form 628) are left out: they concern returning
residents, not olim. A health-services restriction for unpaid health tax is mentioned only in a
blog found by search (not fetched, not counted): **not sourced**.

## 2. Tax Authority

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| TX-01 | Purchase tax assessment | הודעה בדבר סכום המס / הודעת שומה (מס רכישה) | Buying real estate; notice within 20 days of the declaration (KZ-PURCH) | Yes: objection 30 days, form 7013; appeal 30 days (KZ-PURCH) | Reply forms 7013, 7085 | 2 | 3 | 1 | 6 |
| TX-02 | Betterment (capital gains) tax assessment | הודעת שומה (מס שבח) | Selling real estate (KZ-SHEVACH) | Yes: objection 30 days, form 7013; appeal 30 days (KZ-SHEVACH) | Reply forms 7013, 7085 | 1 | 3 | 1 | 5 |
| TX-03 | Demand to file an annual return | דרישה של פקיד השומה (descriptive) | The assessing officer may demand a return even from people not obliged to file (KZ-ANNUAL) | Not stated | Reply form 1301 | 1 | 3 | 1 | 5 |
| TX-04 | Income tax assessment | שומה | A refund request or a return is assessed (KZ-REFUND) | Refund timing only (KZ-REFUND); appeal period **not sourced** | No marker found | 1 | 3 | 1 | 5 |
| TX-05 | Income tax advance-payment booklet (self-employed) | פנקס מקדמות | Opening a business file (KZ-ADVANCE) | Ask the office if it doesn't arrive within a month (KZ-ADVANCE) | Contains payment vouchers (KZ-ADVANCE) | 2 | 2 | 1 | 5 |
| TX-06 | Customs / import tax due on a parcel | (no heading given; payment at the post office or by app; couriers send SMS or email) | Parcel above the exemption value (KZ-IMPORT) | Not stated | Carries an import declaration number / label (KZ-IMPORT) | 3 | 1 | 1 | 5 |
| TX-07 | Annual salary certificate (Form 106, from the employer) | טופס 106 | Each employer each tax year (KZ-106) | None | Form 106 title (KZ-106) | 3 | 1 | 1 | 5 |
| TX-08 | Tax refund decision | החזר מס | Refund request on form 135 (KZ-REFUND) | Refund timing stated (KZ-REFUND) | Reply form 135 | 2 | 1 | 1 | 4 |
| TX-09 | Work grant decision | קביעה על זכאות למענק עבודה | Work-grant claim (KZ-WORKGRANT) | Yes: objection 30 days (KZ-WORKGRANT) | No marker found | 1 | 2 | 1 | 4 |
| TX-10 | Work grant repayment demand | דרישה להחזר | Grant paid above entitlement (KZ-WORKGRANT) | Yes: repay within 90 days (KZ-WORKGRANT) | No marker found | 1 | 2 | 1 | 4 |
| TX-11 | VAT notices (report reminder, late-report fine) | not sourced | VAT dealer reports monthly or bimonthly by the 15th (KZ-VAT) | Filing deadline only (KZ-VAT); letter **not sourced** | No marker found | 1 | 2 | 0 | 3 |

## 3. Municipality (arnona, parking, education)

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| AR-01 | Arnona payment notice (bill) | הודעת התשלום (TLV-APPEAL); חשבון הארנונה (KZ-ARN-OLIM) | Occupying a property | Yes: objection within 90 days of the bill (TLV-APPEAL, KZ-ARN-OLIM) | No marker found | 3 | 2 | 2 | 7 |
| AR-02 | Oleh arnona discount decision | (no heading given) | Discount request to the arnona department (KZ-ARN-OLIM) | Objection 90 days from the bill (KZ-ARN-OLIM) | No marker found | 3 | 2 | 1 | 6 |
| AR-03 | First arnona demand letter | מכתב דרישה ראשון | Unpaid arnona; starts administrative collection (KZ-ARN-LIMIT) | Not stated | No marker found | 2 | 3 | 1 | 6 |
| AR-04 | Second demand: pay immediately | מכתב נוסף עם דרישה לתשלום מיידי (descriptive) | First demand unpaid (KZ-ARN-LIMIT) | Not stated | No marker found | 2 | 3 | 1 | 6 |
| AR-05 | Warning before garnishment | התראה לפני עיקול | Seen only in a search snippet (case report): **not sourced** | Not sourced | No marker found | 2 | 3 | 0 | 5 |
| AR-06 | Arnona manager's answer to an objection | תשובת מנהל הארנונה | An objection was filed (TLV-APPEAL, KZ-ARN-OLIM) | Yes: answer due in 60 days (+30); appeal-committee appeal within 30 days (TLV-APPEAL, KZ-ARN-OLIM) | No marker found | 1 | 2 | 2 | 5 |
| AR-07 | Municipal parking ticket | דוח חניה | Parking offense (KZ-FINES-PAY, KZ-TRAFFIC-APPEAL) | Objection per the ticket's instructions; parking excluded from the traffic tribunal (KZ-TRAFFIC-APPEAL); Tel Aviv cancels resident-zone tickets from the 60 days before a permit (KZ-TLV-PARK) | Ticket number + vehicle number used to pay (KZ-FINES-PAY) | 2 | 2 | 1 | 5 |
| AR-08 | Kindergarten / school placement notice | הודעה בכתב לגבי גן הילדים שבו שובץ (descriptive) | Registration, or no registration in time (KZ-GAN) | Not stated for the placement notice | No marker found | 2 | 2 | 1 | 5 |
| AR-09 | Notice to register a child late | הודעה בכתב (to register) | Child not registered in the registration period (KZ-GAN) | Yes: register within 7 days (KZ-GAN) | No marker found | 1 | 2 | 1 | 4 |
| AR-10 | Garnishment by the municipality | עיקול | Administrative collection under the Taxes (Collection) Ordinance: **not sourced** (snippets only) | Not sourced | No marker found | 1 | 3 | 0 | 4 |

## 4. Water corporation

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| WA-01 | Warning before asking to disconnect water | התראה | 15 days after the payment due date (KZ-WATER-CUT) | Yes: 21 days to ask the company not to apply; 7 days to consent to a welfare report (KZ-WATER-CUT) | Heading also in Arabic, English, Russian and Amharic (KZ-WATER-CUT); reply form 5 | 2 | 3 | 1 | 6 |
| WA-02 | Notice of the decision to disconnect | הודעה על החלטת מנהל הרשות | Water Authority approved the disconnection (KZ-WATER-CUT) | Yes: cut possible 30 days after the notice; High Court petition within 45 days (KZ-WATER-CUT) | Same multilingual heading (KZ-WATER-CUT) | 1 | 3 | 1 | 5 |
| WA-03 | Water bill | חשבון מים | Regular billing (KZ-WATER) | Not stated | No marker found | 3 | 1 | 1 | 5 |

## 5. Health funds

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| HF-01 | Co-payment ceiling (50% lower in the first year for olim) | (no letter described) | Oleh family in its first year (KZ-CEILING) | No | No marker found | 2 | 1 | 1 | 4 |
| HF-02 | Supplementary insurance charge or debt notice | not sourced | not sourced | not sourced | No marker found | 2 | 2 | 0 | 4 |
| HF-03 | Registration confirmation / welcome letter | not sourced (Leumit's olim guide describes no letters) | not sourced | not sourced | No marker found | 3 | 1 | 0 | 4 |

## 6. Population and Immigration Authority

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| PA-01 | Appointment / ID document notices | not sourced (gov.il unreadable) | not sourced | not sourced | No marker found | 2 | 2 | 0 | 4 |
| PA-02 | Family member's status process (summons, decision) | not sourced | not sourced | not sourced | No marker found | 1 | 3 | 0 | 4 |

## 7. Ministry of Aliyah and Integration

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| MA-01 | Sal klita payments stopped (travel abroad) | (no letter described) | Leaving Israel stops payments; 14-day wait after return (KZ-SAL) | No | No marker found; a letter is not confirmed | 3 | 2 | 1 | 6 |
| MA-02 | Certificate of receiving subsistence payments (to give Bituach Leumi) | (certificate, no heading given) | Dmei kiyum paid; extends the health-contribution exemption (BTL-OLIM-HMO) | Not stated | No marker found | 2 | 2 | 1 | 5 |

## 8. Ministry of Transport (licensing office)

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| TR-01 | Driver's license renewal fee slip | הספח לתשלום האגרה | License about to expire (KZ-RENEW) | Pay before expiry; call if the license doesn't arrive in 30 days (KZ-RENEW) | No marker found | 2 | 2 | 1 | 5 |
| TR-02 | Vehicle license fee | אגרת רישוי רכב | Annual vehicle license; collected through the Fines Collection Center (KZ-FINES-PAY) | Not stated | No marker found | 2 | 2 | 1 | 5 |

## 9. Traffic fines

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| TF-01 | Fine notice (new regime from 2026-02-08) | הודעה על החלטה להטיל קנס | Traffic violation by police, municipality or Airports Authority (KZ-TRAFFIC-APPEAL) | Yes: objection 30 days (90 if someone else drove); tribunal appeal 90 days, or 30 days after an objection is refused (KZ-TRAFFIC-APPEAL) | Heading as given; states that objection or appeal is possible (KZ-TRAFFIC-APPEAL) | 2 | 2 | 1 | 5 |
| TF-02 | Fine with an option to stand trial (other offenses) | קנס ברירת משפט | Offenses outside the new regime (KZ-TRAFFIC-APPEAL, KZ-FINES-PAY) | Request to be tried; period **not sourced** | No marker found | 2 | 2 | 1 | 5 |
| TF-03 | Fines Collection Center first / second demand | דרישה ראשונה / שנייה | Unpaid fine or fee (KZ-FINES-PAY) | Not stated | File number; cash payment only of the amounts in these demands (KZ-FINES-PAY) | 2 | 2 | 1 | 5 |
| TF-04 | Double fine (covered by `traffic_fine_notice` in L3: the notice form itself states whether a double fine was imposed) | כפל קנס | Fine of 500 NIS or more with 3+ such fines in the prior 3 years (KZ-TRAFFIC-APPEAL) | Not stated | No marker found | 1 | 2 | 1 | 4 |
| TF-05 | Installment-plan decision (Fines Center) | החלטה (בבקשה לפריסה) | Request to spread payments (KZ-FINES-PLAN) | Yes: objection 30 days; handled in 45 working days (KZ-FINES-PLAN) | No marker found | 1 | 1 | 1 | 3 |

## 10. Enforcement and Collection Authority (Execution Office)

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| EX-01 | Warning: a file was opened against you | אזהרה | A creditor opened a file (judgment, check, fixed-sum claim, etc.) (KZ-AZHARA) | Yes: means investigation within 21 days (30 for fixed-sum and pledge files) (KZ-AZHARA); "I paid" claim within 21 days (KZ-EX-JUDGMENT) | Office name, file number, attached payment voucher and payment order (KZ-AZHARA); sent by registered mail with delivery confirmation (KZ-SERVICE) | 1 | 3 | 1 | 5 |
| EX-02 | Warning on a check or promissory-note file (covered by `execution_warning` in L4: the same form 2) | אזהרה (תיק שטרות) | Bounced check or note (KZ-EX-NOTE) | Yes: objection 30 days, form 218 (KZ-EX-NOTE) | Reply form 218 | 1 | 3 | 1 | 5 |
| EX-03 | Warning on a fixed-sum claim (up to 75,000 NIS) | אזהרה (תביעה על סכום קצוב) | Creditor's claim filed directly at the Execution Office (KZ-EX-FIXED) | Yes: objection 30 days, form 218 (KZ-EX-FIXED) | Reply form 218 | 1 | 3 | 1 | 5 |
| EX-04 | Notice of a restriction (e.g. special restricted bank customer, travel ban) | התראה | Debtor treated as able but evading; debt over 2,500 NIS and 6 months after the warning (KZ-EX-RESTRICT) | Yes: takes effect 30 days after service; 7 days to ask to cancel a decision made without hearing (KZ-EX-RESTRICT, KZ-MEANS) | Request form 506 (creditor side) | 1 | 3 | 2 | 6 |
| EX-05 | Warning before an arrest (bring-in) order | התראה (לפני צו הבאה) | Debtor didn't appear when summoned (KZ-EX-ARREST) | Yes: order possible 14 days after service (KZ-EX-ARREST) | No marker found | 1 | 3 | 1 | 5 |
| EX-06 | Garnishment (bank, salary, car, goods) | עיקול | Creditor's request (KZ-EX-GARNISH) | Not stated | Reply form 214 to cancel (KZ-EX-GARNISH) | 1 | 3 | 1 | 5 |
| EX-07 | Summons to a means investigation | הזמנה לחקירת יכולת | Per the warning, or a restriction notice (KZ-MEANS) | Yes: request within 30 days of a restriction notice (KZ-MEANS) | No marker found | 1 | 3 | 1 | 5 |

EX-04 counts BOI-RESTRICT as a second publisher because it describes the Execution Office's
special restriction; BOI does not describe the notice itself.

## 11. Courts

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| CT-01 | Small claim filed against you (claim + summons) | כתב תביעה (and summons to the hearing) | Someone sued in small claims, up to 39,900 NIS as of January 2026 (the ceiling changes each year; KZ-SMALL) | Yes: defense within 30 days (KZ-SMALL) | No marker found | 1 | 3 | 1 | 5 |
| CT-02 | Small claims judgment (incl. in absence) | פסק דין | Hearing held or missed (KZ-SMALL) | Yes: ask to cancel within 30 days; appeal request 30 days for cases opened from 2025-04-11 (KZ-SMALL) | No marker found | 1 | 3 | 1 | 5 |
| CT-03 | Civil claim in a Magistrate's or District Court | כתב תביעה | not sourced (gov.il service pages unreadable) | not sourced | No marker found | 1 | 3 | 0 | 4 |
| CT-04 | Traffic tribunal decision | החלטת בית הדין לתעבורה | Appeal against a fine (KZ-TRAFFIC-APPEAL) | Appeal to a Magistrate's traffic court; period not stated | No marker found | 1 | 2 | 1 | 4 |

## 12. Banks and Bank of Israel

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| BK-01 | Warning after returned checks | התראה | 5 checks returned for lack of funds (BOI-RESTRICT) | Restriction follows at 10 returned in 12 months (BOI-RESTRICT) | No marker found | 1 | 3 | 1 | 5 |
| BK-02 | Notice of a restricted account | הודעה על הגבלה | 10 returned checks in 12 months; sent within 5 business days (BOI-RESTRICT) | Yes: effective 15 days after notice; court petition within 20 days (BOI-RESTRICT) | No marker found | 1 | 3 | 1 | 5 |
| BK-03 | Aggravated restriction (from the Supervisor of Banks) | הודעת המפקח על הבנקים על הגבלה בנסיבות מחמירות (descriptive) | E.g. a second restriction within 3 years (BOI-RESTRICT) | Yes: petition 20 days from bank notice or 10 from the Supervisor's, whichever later (BOI-RESTRICT) | Sender is the Supervisor of Banks (BOI-RESTRICT) | 1 | 3 | 1 | 5 |
| BK-04 | Special restriction (by Execution Office or bankruptcy court; covered by `execution_restriction_notice` in L4: the Execution Office's own notice) | לקוח מוגבל מיוחד | See EX-04 (KZ-EX-RESTRICT, BOI-RESTRICT) | Up to 5 years (BOI-RESTRICT) | No marker found | 1 | 3 | 2 | 6 |

## 13. IDF, Israel Post

| Id | Letter (English) | Hebrew name | Trigger | Deadline / appeal stated? | Markers | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|---|
| ID-01 | First draft notice | צו ראשון (NBN: Tzav Rishon) | Eligible olim, usually 6-12 months after aliyah; not ktinim chozrim / ezrachim olim at first (NBN-TZAV) | Yes: medical questionnaire back within 14 days (NBN-TZAV) | Date, hour, draft office, personal code, medical questionnaire (NBN-TZAV); also via the Mitgaisim site, SMS, email | 2 | 3 | 1 | 6 |
| ID-02 | Enlistment date | (no heading given) | Enlistment 12-24 months after aliyah (NBN-TZAV) | Not stated | No marker found | 1 | 3 | 1 | 5 |
| IP-01 | Registered-mail notice (item waiting at the post office) | not sourced (Israel Post site unreadable) | Official documents (e.g. Execution Office) go by registered mail with delivery confirmation; refusing it can count as delivery (KZ-SERVICE) | Not stated | No marker found | 3 | 2 | 1 | 6 |

## Top 17 by score (ties at 6 included)

| Rank | Id | Letter | Score |
|---|---|---|---|
| 1 | BL-01 | Bituach Leumi debt balance notice | 8 |
| 2 | BL-02 | Bituach Leumi demand for payment | 8 |
| 3 | BL-04 | Contributions owed / payment booklet (not working; after the oleh exemption) | 7 |
| 4 | BL-05 | Bituach Leumi benefit decision | 7 |
| 5 | AR-01 | Arnona payment notice | 7 |
| 6 | BL-03 | Bituach Leumi reminder | 6 |
| 7 | AR-02 | Oleh arnona discount decision | 6 |
| 8 | AR-03 | First arnona demand letter | 6 |
| 9 | AR-04 | Second arnona demand | 6 |
| 10 | ID-01 | Tzav rishon | 6 |
| 11-17 | BL-06, TX-01, WA-01, MA-01, EX-04, BK-04, IP-01 | | 6 |

## Proposed batches

Ordered by score, then grouped so one batch's research reads one family of pages. Token
estimates are rough guesses (fetching at least two publishers per hard fact, then drafting
entries), not measurements: about 20-35k tokens per letter type where Kol Zchut and a second
open site exist; more where the second publisher is on gov.il and needs the owner's browser pass.

| Batch | Letter types | Why together | Est. tokens |
|---|---|---|---|
| L1 | BL-01, BL-02, BL-03, BL-04 (held back: markers on Kol Zchut only; see `docs/blockers.md` "L1 decisions"), BL-05, BL-06, AR-01, AR-02, AR-03, AR-04 | Highest scores; Bituach Leumi and arnona (btl.gov.il, municipal sites, KZ readable) | 250-350k |
| L2 | ID-01, IP-01, MA-01 (held back), MA-02, WA-01, WA-02, WA-03, TX-06 (held back), TX-07, AR-06 (for the two held back see `docs/blockers.md` "L2 decisions") | Score 5-6, first-year letters; NBN, KZ, municipal sites | 250-350k |
| L3 | TF-01, TF-02, TF-03, TF-04 (merged into TF-01's entry: 7 entries), AR-07, TR-01, TR-02, CT-04 | Driving: fines, parking, licenses (second publisher mostly gov.il) | 250-350k |
| L4 | EX-01, EX-02, EX-03, EX-04, EX-05, EX-06, EX-07, BK-04, TF-05 (9 types in 7 entries: EX-02 merged into EX-01, BK-04 into EX-04; all in the catalog: the six Execution Office entries, held back in L4, returned with the owner's header rule on 2026-12-13) | Execution Office family (second publisher: law text on Knesset/Nevo, or gov.il) | 250-350k |
| L5 | BK-01, BK-02, BK-03, CT-01, CT-02, CT-03, TX-01, TX-02 (all in the catalog since the owner's header rule, 2026-12-13; held back before, `docs/blockers.md` "L5 blocked") | Banks (BOI readable), courts, land taxes | 200-300k |
| L6 | TX-03, TX-04, TX-05, TX-08, TX-09, TX-10, TX-11, BL-07, BL-08, BL-09 (TX-04/TX-08, TX-09, TX-10, BL-08, BL-09 in the catalog since the owner's header rule, 2026-12-13; held back for lack of an official marker: TX-03, TX-05, TX-11, BL-07, `docs/blockers.md` "L6 rows held back") | Income tax and VAT (gov.il heavy), Bituach Leumi enforcement | 300-400k |
| L7 | AR-05, AR-08, AR-09, AR-10, HF-01, HF-02, HF-03, PA-01, PA-02, ID-02 (AR-10 in the catalog since the owner's header rule, 2026-12-13; the other nine held back for lack of an official marker, `docs/blockers.md` "L7 rows held back") | Gaps: mostly unsourced today; needs new sources or owner samples first | 250-350k |

Total roughly 1.7-2.5M tokens for all 65, before review rounds.

## Sources read (all fetched 2026-12-12)

Kol Zchut pages were read through the MediaWiki API (`https://www.kolzchut.org.il/w/he/api.php`,
`prop=extracts`); the date given is the page's last revision from the API, not a date printed on
the page. URL form: `https://www.kolzchut.org.il/he/<title with underscores>`. All Hebrew.

| Key | Page (title) | Publisher | Lang | Last revision / updated |
|---|---|---|---|---|
| KZ-AZHARA | אזהרה לחייב בהוצאה לפועל | Kol Zchut | he | 2026-08-31 |
| KZ-SERVICE | המצאה (מסירת מסמך רשמי לנמען) במסגרת הליכי הוצאה לפועל | Kol Zchut | he | 2026-03-22 |
| KZ-DEBT | תשלום חוב לביטוח לאומי | Kol Zchut | he | 2026-08-06 |
| KZ-BL-DEBTCOMM | ועדה לבחינת חובות במוסד לביטוח לאומי | Kol Zchut | he | 2025-11-09 |
| KZ-BL-LIMIT | התיישנות חוב בגין אי תשלום דמי ביטוח לאומי | Kol Zchut | he | 2026-03-17 |
| KZ-NONWORK | דמי ביטוח לאומי למי שלא עובד | Kol Zchut | he | 2026-08-10 |
| KZ-ARN-OLIM | הנחה בארנונה לעולים חדשים | Kol Zchut | he | 2025-03-02 |
| KZ-ARN | ארנונה (portal) | Kol Zchut | he | 2026-07-07 |
| KZ-ARN-LIMIT | התיישנות חוב ארנונה בחלוף 7 שנים | Kol Zchut | he | 2026-03-17 |
| KZ-TRAFFIC-APPEAL | ערעור על דוח תנועה לתשלום קנס | Kol Zchut | he | 2026-08-10 |
| KZ-FINES-PAY | תשלום חוב במרכז לגביית קנסות, אגרות והוצאות | Kol Zchut | he | 2026-07-19 |
| KZ-FINES-PLAN | בקשה לפריסה לתשלומים של חוב במרכז לגביית קנסות, אגרות והוצאות (הסדר חוב) | Kol Zchut | he | 2026-10-28 |
| KZ-EX-GARNISH | מדריך לחייב בהוצאה לפועל שיש עיקולים עליו או על רכושו | Kol Zchut | he | 2026-04-21 |
| KZ-EX-NOTE | התנגדות לביצוע שטר בהוצאה לפועל | Kol Zchut | he | 2026-04-09 |
| KZ-EX-FIXED | התנגדות לתביעה על סכום קצוב בהוצאה לפועל | Kol Zchut | he | 2026-03-25 |
| KZ-EX-JUDGMENT | מדריך לחייב שנפתח נגדו תיק לביצוע פסק דין כספי בהוצאה לפועל | Kol Zchut | he | 2026-03-30 |
| KZ-EX-RESTRICT | הגבלת חייב בהוצאה לפועל כלקוח מוגבל מיוחד | Kol Zchut | he | 2026-04-20 |
| KZ-EX-ARREST | צו הבאה נגד חייב בהוצאה לפועל | Kol Zchut | he | 2026-04-13 |
| KZ-MEANS | חקירת יכולת בהוצאה לפועל | Kol Zchut | he | 2026-03-23 |
| KZ-BL-APPEAL | ערעור על החלטת המוסד לביטוח לאומי | Kol Zchut | he | 2026-01-12 |
| KZ-CHILD | קצבת ילדים | Kol Zchut | he | 2026-09-22 |
| KZ-RETURN-BL | דמי ביטוח לאומי לתושבים חוזרים | Kol Zchut | he | 2025-03-02 |
| KZ-ABROAD | דמי ביטוח לאומי ודמי ביטוח בריאות לתושב ישראל השוהה בחו"ל | Kol Zchut | he | 2026-10-13 |
| KZ-HEALTHINS | ביטוח בריאות | Kol Zchut | he | 2026-04-12 |
| KZ-HEALTHPAY | תשלום דמי ביטוח בריאות | Kol Zchut | he | 2026-03-17 |
| KZ-RETURN-HEALTH | הצטרפות תושב חוזר לביטוח בריאות | Kol Zchut | he | 2026-03-17 |
| KZ-CEILING | הפחתה בתקרת התשלום לעולים חדשים עבור שירותי בריאות בקופות החולים | Kol Zchut | he | 2026-03-17 |
| KZ-ANNUAL | הגשת דו"ח שנתי למס הכנסה | Kol Zchut | he | 2026-04-26 |
| KZ-REFUND | החזר מס הכנסה | Kol Zchut | he | 2026-03-17 |
| KZ-106 | טופס 106 | Kol Zchut | he | 2026-10-14 |
| KZ-ADVANCE | תשלום מקדמות של עסק עצמאי למס הכנסה | Kol Zchut | he | 2026-04-29 |
| KZ-SELFTAX | תשלומי מס הכנסה המוטלים על עסק עצמאי שאינו חברה | Kol Zchut | he | 2025-04-28 |
| KZ-SELF-BL | פתיחת תיק עוסק עצמאי במוסד לביטוח לאומי | Kol Zchut | he | 2026-03-19 |
| KZ-WORKGRANT | מענק עבודה (מענק הכנסה, מס הכנסה שלילי) | Kol Zchut | he | 2026-07-06 |
| KZ-VAT | הגשת דו"חות תקופתיים ותשלום מס ערך מוסף | Kol Zchut | he | 2026-08-23 |
| KZ-PURCH | שומת מס רכישה | Kol Zchut | he | 2026-12-06 |
| KZ-SHEVACH | שומת מס שבח | Kol Zchut | he | 2026-12-09 |
| KZ-IMPORT | זכותון בנושא יבוא אישי (חבילות מחו"ל) | Kol Zchut | he | 2026-11-09 |
| KZ-WATER | חשבון מים (portal) | Kol Zchut | he | 2026-04-06 |
| KZ-WATER-CUT | ניתוק אספקת המים לצרכן ביתי בשל אי תשלום חוב | Kol Zchut | he | 2025-03-17 |
| KZ-GAN | רישום לגן ילדים | Kol Zchut | he | 2026-03-17 |
| KZ-RENEW | חידוש רישיון נהיגה | Kol Zchut | he | 2026-10-26 |
| KZ-LICENSE | המרת רישיון נהיגה זר לרישיון נהיגה ישראלי | Kol Zchut | he | 2025-08-06 |
| KZ-SMALL | הגשת תביעה קטנה | Kol Zchut | he | 2026-07-01 |
| KZ-SAL | סל קליטה | Kol Zchut | he | 2026-10-21 |
| KZ-TLV-PARK | ביטול דוחות חניה לנהג שהוציא תו חניה אזורי בתל אביב | Kol Zchut | he | 2026-03-17 |
| KZ-IDF | חיילים וחיילות בשירות חובה (צה"ל) (portal; no letter content) | Kol Zchut | he | 2026-01-19 |
| KZ-BANKS | בנקים, כרטיסי אשראי ואמצעי תשלום (portal; no letter content) | Kol Zchut | he | 2026-11-03 |

Other publishers:

| Key | URL | Publisher | Lang | Last updated shown |
|---|---|---|---|---|
| BTL-ACHIFA | https://www.btl.gov.il/Insurance/Achifa/Pages/achifa-misradit.aspx | National Insurance Institute | he | none shown |
| BTL-ACHIFA-INDEX | https://www.btl.gov.il/Insurance/Achifa/Pages/default.aspx | National Insurance Institute | he | none shown |
| BTL-OLIM-HMO | https://www.btl.gov.il/English%20Homepage/%D7%9E%D7%99%D7%93%D7%A2%20%D7%9C%D7%A7%D7%94%D7%9C%20%D7%99%D7%A2%D7%93/NewOlim/Pages/HMO_Contributions.aspx | National Insurance Institute | en | none shown (Hebrew counterpart not found) |
| BTL-OLIM | https://www.btl.gov.il/English Homepage/מידע לקהל יעד/NewOlim/Pages/default.aspx | National Insurance Institute | en | none shown (index page, no facts used) |
| BOI-RESTRICT | https://boi.org.il/information/bank-paymnts/guide/restricted_accounts | Bank of Israel | he | 2024-09-09 |
| TLV-APPEAL | https://www.tel-aviv.gov.il/Residents/Arnona/Pages/Appeal.aspx | Tel Aviv-Yafo municipality | he | none shown |
| NBN-TZAV | https://www.nbn.org.il/aliyahpedia/army-national-service/pre-draft/joining-the-israeli-army-tzav-rishon-first-notice-and-drafting/ | Nefesh B'Nefesh | en | none found (read by plain fetch; WebFetch got a truncated page) |
| NBN-BL-PAY | https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/set-up-monthly-payments/ | Nefesh B'Nefesh | en | 2026-07-02 (describes no letters) |
| NBN-BL | https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/ | Nefesh B'Nefesh | en | none shown (index) |
| LEUMIT-OLIM | https://www.leumit.co.il/en/leumit-general/new-oleh-primer-guide/ | Leumit | en | none shown (describes no letters) |

## Unreadable or not used

| URL / site | What happened |
|---|---|
| gov.il (Enforcement and Collection Authority department page; every gov.il service page, including the court "statement of defense" guides and Tax Authority, Population Authority, Transport and Police pages) | 403, Cloudflare challenge. Not worked around. Needs the owner's browser pass (as in `docs/research/gov-il-pass-*.md`). |
| https://www.israelpost.co.il/ | 403. |
| https://www.jerusalem.muni.il/he/residents/arnona/ | 403. |
| https://www.btl.gov.il/madrichimLeKahalYaad/olimChadashim/Pages/rishumLeKupatHolimVeTashlumDmeiBituach.aspx (guessed Hebrew olim page) | 419. The Russian version exists in search results; not fetched. |
| https://www.btl.gov.il/Insurance/Hovot/Pages/default.aspx (guessed) | 404. |
| btl.gov.il circular PDFs on debt limitation and collection freeze; Times of Israel blog on Bituach Leumi bills to olim; bizportal case report on an arnona pre-garnishment warning; NBN arnona page; gov.il small-claims defense guide | Seen only as search results; not fetched, not counted. Worth fetching in L1/L4/L5. |
| mitgaisim.idf.il | Home page answers 200, but no tzav rishon page was found by search; not read. |

## Catalog schema (L0)

Each letter type is one file, `content/letters/<id>.yaml`, checked by `schema/letter.schema.json`
and `src/letters/validate.ts` (run by `npm run validate`):

| Field | What it holds |
|---|---|
| `id`, `sender`, `title`, `hebrew_title`, `priority_score` | Which letter: the sender (one of the 15 above), its English name, its Hebrew name as sources give it, and its score from this map. |
| `markers` | How the matcher recognizes it: `sender_names` (one must appear), `headings` (one must appear), `supporting` phrases and `form_numbers` (each raises the confidence) and `exclude` phrases (any one rules it out). Compared after normalizing: no niqqud, punctuation or final-letter forms. |
| `meaning`, `action`, `consequences`, `respond` | What the letter is, what to do, what happens if it is ignored, and how to respond or appeal: curated text, never generated. |
| `deadline` | `kind`: `none`, `days` (with `days`, `counts_from`: `letter_date`, `delivery` or `decision`, `hard`, and the `text` shown) or `unknown` (not sourced yet). The app works out the date from a letter date the reader confirms. |
| `contacts` | Whom to contact: name, phone, https URL. |
| `verification`, `sources`, `fact_sources`, `notes_for_review` | As for tasks (`CLAUDE.md`). Facts: sender, title, hebrew_title, markers, meaning, action, deadline, consequences, respond, contacts. Hard facts (deadline, consequences, respond, contacts) need two publishers, one of them law text or a Hebrew official page; markers need an official source or official sample form before `source_checked`. |

When no letter type matches, the app says so plainly and points to the sender's contacts (L-app).

## Open questions for the owner

1. **Scope: olim-specific or everyone?** Many high-cost letters (Execution Office, courts, bank
   restrictions) reach any resident and are rare for new olim. Keep them, or limit the catalog to
   letters a first-years oleh commonly gets (Bituach Leumi, arnona, tzav rishon, water, fines)?
2. **Private senders.** Include banks, health funds' supplementary insurance, the employer's Form
   106, couriers' customs messages, water corporations? Their letters differ by company.
3. **Identifying markers.** No official specimen letter was found for any type. Matching would rest
   on headings and terms the sources name. Will the owner provide redacted real letters as samples
   (they would stay out of git, like `.fetch-cache/`)? (Matching runs fully in the browser: settled
   by the owner's brief.)
4. **gov.il dependence.** For Tax Authority, Population Authority, Transport, Police, courts and the
   Execution Office, the second publisher is usually gov.il or law text. Do a browser pass of
   gov.il pages per batch, or fetch law text (Knesset/Nevo) instead?
5. **Granularity.** One entry per letter (reminder vs. demand vs. balance notice) or one per family
   with variants? This map uses one per letter where a source names them separately.
6. **R scores** are judgment with no data on how many olim get each letter, as in G1. Is that
   acceptable, or is there data (NBN, Ministry) to ask for?
7. **Hebrew headings in entries.** The catalog would show short Hebrew headings (e.g. אזהרה,
   הודעה על החלטה להטיל קנס) so readers can match their letter. Confirm that short labels like
   these are fine under the "never copy text" rule.
