# L6 letters, part B: work grant letters (TX-09, TX-10) and Bituach Leumi offset and garnishment letters (BL-07, BL-08, BL-09)

Fetched 2026-12-13. Researcher: L6 part B agent. Map rows: `docs/coverage/letters.md`, sections
"1. Bituach Leumi" and "2. Tax Authority". Part A (income tax and VAT) is in `l6-a.md`. Raw page
text was kept only in the session scratchpad, not in git. Everything below is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| TX-09 | `content/letters/tax_work_grant_decision.yaml` | Accepted, `unverified` (4 open notes) |
| TX-10 | `content/letters/tax_work_grant_repayment_demand.yaml` | Accepted, `unverified` (5 open notes) |
| BL-07 | none | Held back: no official marker (see below) |
| BL-08 | `content/letters/btl_garnishment_order.yaml` | Accepted, `unverified` (7 open notes) |
| BL-09 | `content/letters/btl_garnishment_cancelled.yaml` | Accepted, `unverified` (5 open notes) |

No real letter or official sample was seen for any row. Markers rest on law text (the names the
law and the regulations give the decision, the demand and the order) and on Bituach Leumi's and Kol
Zchut's names for the order and its cancellation.

## Sources read (all fetched 2026-12-13)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| LAW-WORKGRANT | he.wikisource.org, חוק להגדלת שיעור ההשתתפות בכוח העבודה ולצמצום פערים חברתיים (מענק עבודה), התשס״ח–2007 (API wikitext; whole law) | knesset | law | he | page revision 2026-09-09 |
| KZ-WORKGRANT | Kol Zchut: מענק עבודה (מענק הכנסה, מס הכנסה שלילי) (ordinary page) | kol_zchut | kol_zchut | he | 2026-07-06 |
| TAX-WG-CLAIM | gov.il הגשת בקשה למענק עבודה, web.archive.org copy 2026-07-16 | gov_tax | official | he | snapshot 2026-07-16 (page says 2026-01-06) |
| ORD-COLLECTION | he.wikisource.org, פקודת המסים (גביה) (whole ordinance) | knesset | law | he | page revision 2026-09-15 |
| REGS-COLLECTION | he.wikisource.org, תקנות המסים (גביה), תשל״ד–1974 (regs. 1-34, schedule form titles) | gov_finance | law | he | page revision 2025-05-13 |
| LAW-NI | he.wikisource.org, חוק הביטוח הלאומי [נוסח משולב] (ss. 303, 312, 359-368) | knesset | law | he | page revision 2026-11-22 |
| BTL-ACHIFA | btl.gov.il, ביצוע פעולות אכיפה- עיקולים (refetched) | btl | official | he | none shown |
| KZ-DEBT | Kol Zchut: תשלום חוב לביטוח לאומי (refetched, ordinary page) | kol_zchut | kol_zchut | he | 2026-08-06 |

Searched (titles only, not used as sources): Wikisource search lists תקנות הביטוח הלאומי (מענק
למובטל שעובד בעבודה מועדפת): Bituach Leumi's "preferred work" grant, whose name contains the words
"מענק עבודה" (used only to justify an exclude).

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| gov.il/he/service/submitting-an-online-claim-for-job-grant, check-status-for-job-grant | 403 (Cloudflare) by plain fetch and `npm run fetch-rendered`; the first read as an archive copy (2026-07-16) |
| gov.il/he/pages/work-grant-guide-2024 / -2025 | No archive copy within 12 months (latest 2025-12-10, just over); not used |
| Kol Zchut API | Cloudflare challenge (403); pages read as ordinary pages instead |
| Kol Zchut "עיקול חשבון בנק" (guessed title) | 404 |

## TX-09 Work grant decision (`tax_work_grant_decision`)

- LAW-WORKGRANT s. 9 ("קביעת זכאות"): on a claim, the director decides entitlement and amount within
  90 days of the claim or by July 15 of the following tax year, whichever is later, on data from the
  employer, the worker, the spouse (if obliged to file), the withholder and Bituach Leumi; may ask for
  more information (then within 180 days of the day the worker gives it, s. 9(a1)(1); added in L6 review); may correct the decision within 3 years for new facts or a mistake.
  s. 10 ("השגה"): a reasoned written objection within 30 days of the day the decision was delivered;
  the director may extend; reasoned written decision within 90 days of the objection or of all
  documents, else the objection is deemed accepted; no rejection without an oral hearing if asked.
  s. 11: appeal from the objection decision to the District Court where the worker lives. s. 12:
  payment in installments to the claim's bank account; under s. 12(3a) a grant of 950 NIS or less is paid in one payment, on the first payment's date (added in L6 review). s. 16(b): the right to the grant can't be
  transferred or seized (except for court-ordered support); also money paid into the bank, for 90
  days. s. 17: the chapter applies to the self-employed. s. 22: notices served under Income Tax
  Ordinance s. 238.
- KZ-WORKGRANT: same timing for the decision; objection within 30 days of delivery, reasoned and in
  writing, to the assessing officer for the area of residence; 90-day decision; appeal to the District
  Court; seizure protection; Tax Authority phone *4954.
- TAX-WG-CLAIM: the Tax Authority checks the claim within 90 days or by July 15, whichever later;
  pays into the bank account on file; phones *4954 and 02-5656400; contact link go.gov.il/MaanakAvoda.
- Deadline: 30 days from delivery, hard (law s. 10(a), agreed by KZ-WORKGRANT).
- Markers: sender = the Tax Authority's names. Headings = law s. 9's title ("קביעת זכאות") and its
  forms; KZ's "הקביעה על זכאות". Topic = the grant's name (with prefixes), so other Tax Authority
  letters can't match. Supporting = the law's terms ("סכום המענק", "השגה", "הודעת השגה"). Exclude =
  the repayment demand's law terms ("סכום היתר", "תשלום ביתר"), the decision on an objection
  ("החלטה בהשגה" and forms; s. 10(b)), Bituach Leumi's "עבודה מועדפת" grant, and an income tax
  assessment's title ("הודעת שומה"). "דרישה להחזר" alone is not excluded: a decision that says a
  demand may follow ties with the demand instead of being read as it.

## TX-10 Work grant repayment demand (`tax_work_grant_repayment_demand`)

- LAW-WORKGRANT s. 13 ("תשלום ביתר"): the worker repays the excess ("סכום היתר") through the Tax
  Authority within 90 days of the day the director served a demand for repayment ("דרישה להחזר"),
  with index linkage from payment to repayment, plus interest if paid because of an attempt at fraud
  (s. 13(b)); the director may waive collection or linkage if just, including for financial
  hardship, but not for fraud (s. 13(c)); collected under the Taxes (Collection) Ordinance as a tax
  (s. 13(d)); offset from any sum due under the law (s. 13(e)).
- KZ-WORKGRANT: repay the difference within 90 days of receiving the demand, with index linkage.
- ORD-COLLECTION: written demand, then after 15 days a warrant to seize and sell movables (s. 4-5);
  orders seizing property held by third parties without a court (s. 7).
- Deadline: 90 days from delivery of the demand, hard (law s. 13(a), agreed by KZ-WORKGRANT).
- Open: no source says whether the demand can be objected to (s. 10 covers the s. 9 decision); the
  reader is told to write to the Tax Authority.
- Markers: sender as TX-09; headings = s. 13's terms; topic = the grant's name; supporting = linkage,
  "סכום המענק", "פקודת המסים"; exclude = objection decision terms, "עבודה מועדפת", "הודעת שומה".

## BL-07 Offset of a debt from a benefit: held back

- LAW-NI s. 312 ("קיזוז"): Bituach Leumi may offset contributions, advances and sums paid by mistake
  or unlawfully against benefits it pays; not more than half of a benefit for someone not insured
  (except child allowance); not against chapter 12 compensation without consent, nor against the
  child savings. s. 366: a benefit is cut by a quarter, a half or entirely for arrears of more than
  12, 18 or 36 months (exceptions listed). KZ-DEBT describes the s. 366 cuts under the heading
  "offset" and lists protected payments.
- Why held back: no source names a letter or notice for an offset, gives its heading or a form
  number, or says one is sent (KZ-DEBT does not; the law requires none). Any marker would be a guessed
  word ("קיזוז", a single common word that other Bituach Leumi letters use). Per the L4/L5 lessons, no
  entry. Needed: a real or sample Bituach Leumi offset notice, or a Bituach Leumi page naming it.
- Probe B14 (a fictional "הודעה על קיזוז") matches nothing.

## BL-08 Garnishment order, debtor's copy (`btl_garnishment_order`)

- LAW-NI s. 367(a): the Taxes (Collection) Ordinance (except s. 12) applies to contributions as if
  they were a tax; s. 367(b): the minister appoints collection officers; s. 367B: vehicle seizure.
  s. 303: the right to a cash benefit can't be seized (except for support); also benefit money paid
  through a bank, for 30 days from payment. s. 368: a written payment plan; while kept, the
  contributions in it count as paid for benefit rights; two missed payments let Bituach Leumi cancel it.
- ORD-COLLECTION s. 7: a collection officer may order the seizure of a debtor's property held by a
  third party; it covers what is held on service and what arrives within three months; joint property:
  only the debtor's share; with a relative, no dealing in the relative's share for 21 days. s. 7A:
  the third party reports within 10 days; the officer then sends the debtor a notice on the seized
  property; for non-cash property, a delivery order can come 14 days after that notice unless the
  debtor pays or agrees, and the debtor may ask which item pays. s. 7B: cash and debts due can be
  handed over at once (even in the order itself, if not seized electronically); third party liable if
  it ignores the order. s. 7C: banks: from the branch notice or 3 business days after service at head
  office.
- REGS-COLLECTION reg. 23: an order seizing the debtor's property held by a third party is in form 9,
  titled "צו עיקול נכסי החייב הנמצאים בידי צד שלישי על פי סעיפים 7 עד 7ב לפקודת המסים (גביה)". The
  form's text is not on the page.
- BTL-ACHIFA: Bituach Leumi sends a garnishment order ("צו עיקול") to a third party that may hold the
  debtor's money, with a copy to the debtor; collection officers may send it without a court; sent to
  banks, provident funds, insurers, credit card companies, government offices, employers and
  suppliers; may also seize and sell vehicles, equipment and real estate; the order ("צו לעיקול
  נכסים") is valid 90 days from sending; the third party must answer at once and hand over money that
  arrives within 90 days of sending; cancellation (below); a third party that doesn't answer can be
  made to pay the debt.
- KZ-DEBT: a bank-account garnishment for a Bituach Leumi debt is canceled on signing an approved
  payment plan and paying the first slip; phone 08-6509911 for debts.
- Deadline: none for the debtor (no source gives one); `kind: none` with a text about the third
  party's 10 days and immediate handover of money.
- Conflict LET-85 (three months from service vs 90 days from sending): both shown.
- Markers: sender = Bituach Leumi's names (required for medium/high). Headings = form 9's title (and
  with "חייב" for "החייב") and Bituach Leumi's "צו לעיקול נכסים" / "צו לעיקול נכסי החייב"; the bare
  "צו עיקול" is not used (a bank's or employer's letter about the order uses it). Topic = the
  collection officer's titles (Ordinance s. 7; BTL-ACHIFA) or "פקודת המסים" (form 9's title), which a
  bank's or employer's notice doesn't usually name. Supporting = "דמי ביטוח", "צד שלישי", "החייב".
  Exclude = the cancellation's names ("צו לביטול העיקול" and forms; "הוראת ביטול עיקול").
  A city's or the Tax Authority's order on the same form has no Bituach Leumi name: low only. The
  Execution Office's notices use other titles (held-back L4 draft).

## BL-09 Garnishment canceled (`btl_garnishment_cancelled`)

- BTL-ACHIFA: Bituach Leumi sends an order canceling the garnishment ("צו לביטול העיקול") when the
  debt is settled in any way, the third party hands over everything, or the debt is zeroed; it goes to
  all the bodies, with a copy to the debtor. KZ-DEBT: "הוראת ביטול עיקול", sent electronically to the
  banks, after signing an approved plan and paying the first slip (LET-86). LAW-NI s. 368(c): two
  missed plan payments let Bituach Leumi cancel the plan.
- Deadline: none.
- Markers: sender = Bituach Leumi's names; headings = "צו לביטול העיקול" (BTL-ACHIFA) and forms,
  "הוראת ביטול עיקול" (KZ-DEBT). No topic: a bank's letter that names a Bituach Leumi cancellation
  order matches it (the same event; noted). An Execution Office cancellation has no Bituach Leumi
  name: low only.

## Probes (scratchpad, 29 fictional letters; 28 kept as test fixtures)

No probe gives a confident wrong single answer. Ties (reader picks): a work grant decision that
says a repayment demand may follow (decision + demand); a garnishment order that mentions an earlier
"דרישת תשלום", and a payment demand that warns of a "צו לעיקול נכסים" (order + payment demand). Low
only: a city's and the Tax Authority's form-9 orders, an Execution Office cancellation. None: an
objection decision quoting the grant decision, refund decision, annual-return demand, Execution
Office and Fines Center garnishments, a bank's and an employer's notice of a Bituach Leumi
garnishment, an offset notice. An income tax assessment that mentions the work grant decision goes
to part A's `income_tax_assessment_notice` only. Bituach Leumi's "preferred work" grant decision
stays with `btl_benefit_claim_decision`.
