# L6 letters, part A: income tax and VAT letters (TX-03, TX-04, TX-05, TX-08, TX-11)

Fetched 2026-12-13. Researcher: L6 part A agent. Map rows: `docs/coverage/letters.md`, section
"2. Tax Authority". Part B (work grant, Bituach Leumi offset and garnishment) is in `l6-b.md`. Raw
page text was kept only in the session scratchpad and `.fetch-cache/`, not in git. Everything below
is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| TX-04 | `content/letters/income_tax_assessment_notice.yaml` | Accepted, `unverified` (7 open notes) |
| TX-08 | (same entry) | Covered by TX-04: the refund "decision" is the same notice of assessment (see below) |
| TX-03 | none | Held back: no official name or sample for the demand to file |
| TX-05 | none | Held back: no official source names the income tax booklet, and Bituach Leumi's booklet has the same name |
| TX-11 | none | Held back: no official name or sample for any VAT reminder or fine notice |

## Sources read (all fetched 2026-12-13)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| LAW-ITO | he.wikisource.org, פקודת מס הכנסה [נוסח חדש] (API wikitext; ss. 131-134A, 145-160A, 174-180, 183-191) | knesset | law | he | page revision 2026-09-06 |
| LAW-VAT | he.wikisource.org, חוק מס ערך מוסף, התשל״ו–1975 (ss. 67, 76-83, 94-96) | knesset | law | he | page revision 2026-07-09 |
| REGS-ADV | he.wikisource.org, תקנות מס הכנסה (קביעת מקדמות על פי מחזור), התשמ״ב–1982 | gov_finance | law | he | not recorded |
| REGS-REFUND | he.wikisource.org, תקנות מס הכנסה (החזר מס יתר) (stub page only) | gov_finance | law | he | not used |
| REGS-VAT | he.wikisource.org, תקנות מס ערך מוסף (searched for booklet and voucher wording; none) | gov_finance | law | he | not used |
| ITC-1301 | gov.il, דיווח ותשלום - דוח מס שנתי 2025 ליחידים ... (טופס 1301), web.archive.org copy 2026-05-17 (raw HTML, the collapsed sections included) | gov_tax | official | he | page says 2026-03-12 |
| ITC-135 | gov.il, בקשה להחזר מס - דו"ח מקוצר ... (טופס 135), web.archive.org copy 2026-01-14 | gov_tax | official | he | page says 2025-08-04 |
| ITC-ADV | gov.il, דיווח ותשלום מקדמות מס הכנסה באופן מקוון, web.archive.org copy 2026-01-27 | gov_tax | official | he | page says 2024-05-13 |
| ITC-VATPAY | gov.il, דיווח ותשלום של דוחות מע"מ, web.archive.org copy 2026-03-26 | gov_tax | official | he | page says 2025-02-09 |
| KZ-ANNUAL | Kol Zchut, הגשת דו"ח שנתי למס הכנסה (API wikitext) | kol_zchut | kol_zchut | he | revision 2026-04-26 |
| KZ-REFUND | Kol Zchut, החזר מס הכנסה (API wikitext) | kol_zchut | kol_zchut | he | revision 2026-03-17 |
| KZ-ADVANCE | Kol Zchut, תשלום מקדמות של עסק עצמאי למס הכנסה (API wikitext) | kol_zchut | kol_zchut | he | revision 2026-04-29 |
| KZ-VAT | Kol Zchut, הגשת דו"חות תקופתיים ותשלום מס ערך מוסף (API wikitext) | kol_zchut | kol_zchut | he | revision 2026-08-23 |

No English counterparts were looked for: the law and the Tax Authority pages used are Hebrew.

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| gov.il service pages for form 1301, form 135, advance payments, VAT payments | 403 to plain fetch and to `npm run fetch-rendered` (Cloudflare; not worked around). Read from web.archive.org copies within 12 months. |
| gov.il guides "income-tax-guide-open-business" and "income-tax-guide-knowyourright" | Only web.archive.org copies from 2023-11 and 2024-02 exist (older than 12 months); not used |
| gov.il form 2216a PDF (request to cancel or reduce advances) | Fetched directly (200), but its text is in a font that does not extract; not used |
| State Comptroller report 2017-68a-201 (advances) | Fetched; text did not extract usefully; not used |
| Wikisource "תקנות בית משפט (ערעור בענייני מס הכנסה)" | Guessed title missing; the appeal period to the District Court was not read |
| Kol Zchut page on income tax objections | None exists (Kol Zchut search lists only real estate and work grant pages) |
| A real income tax notice of assessment, demand to file, booklet or VAT fine notice | None published by the Tax Authority; search found only private firms' and news pages (not fetched, not used) |

## TX-04 and TX-08: notice of assessment (`income_tax_assessment_notice`)

- LAW-ITO s. 145(a)(1): a filed return is the filer's own assessment (self-assessment), and the
  assessing officer sends a notice of the tax due under it, which counts as a notice of assessment
  under s. 149. s. 145(a)(2): within four years after the end of the tax year in which the return
  was filed, the officer may confirm it or set the income by best judgment if there is reason to
  think the return is wrong; (2a) arithmetic corrections; (3) limited corrections within six months
  keep it a self-assessment. s. 145(b): someone who did not file may be assessed by best judgment.
- s. 149 (title "הודעת שומה לנישום"): everyone assessed is served, by hand or registered mail, a
  notice giving the taxable income, the tax payable and their rights under s. 150 or 153.
- s. 150(a): objection ("הודעת השגה") in writing with exact reasons within 30 days of service of
  the notice; the officer may extend for absence abroad, illness or another reasonable cause.
  s. 150(b): a non-filer assessed under s. 145(b) objects only by filing the return (unless not
  obliged or unable). s. 150A: the person who made the assessment doesn't decide the objection.
  s. 151: the officer may ask for documents and call witnesses. s. 152: agreement leads to a
  corrected assessment and a notice; otherwise a written order ("צו") confirming, raising or lowering
  it; deemed accepted if not decided within four years from the end of the year the return was filed
  or one year from the objection, whichever later (five years for s. 145(b) assessments).
  s. 153: appeal against the order to the District Court. s. 184: payment within 15 days of the
  corrected notice ("הודעת שומה מתוקנת") or the order.
- s. 183 (title "תשלום לאחר הודעת שומה"): the remaining tax is paid within 15 days of delivery of the
  notice; if an objection was filed, the undisputed part.
- Refunds: s. 159A(b): after a return based on proper books or documents, within 90 days of filing or
  by July 31 of the next year, whichever later; s. 159A(a): index-linking plus 4% a year. s. 160(a):
  after an assessment, within a year of the assessment that set the overpayment or two years after
  the end of the year the tax was paid, whichever later, if the return was filed within six years.
  s. 160(c): the refund decision can be appealed like an assessment. KZ-REFUND agrees on all of this
  and adds the six-year window to ask.
- ITC-1301 ("further handling of the return"): once the return is taken in, a notice of assessment
  listing the income and the tax calculation is mailed; a refund goes to the reported bank account;
  tax due is paid within 15 days of delivery of the notice, at the latest by the date on the notice,
  to avoid interest and index-linking. Header shows "רשות המסים בישראל".
- ITC-135 ("further handling"): after a complete request, a notice of assessment is sent to the
  address in the Population Registry; it can be printed from the personal area; the refund goes to
  the bank account given if entitlement is found. This is why TX-08 is the same letter as TX-04.
- KZ-ANNUAL: after the return is taken in, filers get a notice of assessment by mail; underpaid
  advances are charged, refunds paid to the bank account; the four-year check (agrees with s. 145).
  Call center *4954 (also on KZ-VAT and ITC-ADV).
- Deadline shown: 15 days from delivery to pay (law s. 183 and ITC-1301; hard), with the 30 days to
  object (law s. 150(a) only; open note) in the same text.
- Markers: heading "הודעת שומה" (ss. 149, 183; ITC-1301, ITC-135) and "הודעת השומה" (the form with
  the article, as in s. 145 and VAT Law s. 77(c)). Sender names: "פקיד השומה" / "פקיד שומה" (law),
  "רשות המסים (בישראל)" (ITC page headers), "רשות המיסים" (KZ spelling), "מס הכנסה". Topic, required
  because VAT and real estate notices share the heading: taxable income wording from s. 149
  ("הכנסה חייבת", "ההכנסה החייבת", "הכנסתו החייבת"), "שומה עצמית" (s. 145), "חישוב המס" (ITC-1301).
  Supporting: law terms (שנת המס, השגה, הודעת השגה, sections 149/150, יתרת המס, מיטב השפיטה...).
  Excludes: the objection outcome (s. 152 names, "הודעת שומה מתוקנת" from s. 184), VAT words (VAT Law
  "מס ערך מוסף", "מס תשומות"), real estate tax words (the held-back L5 drafts' sender and topics),
  and the letterheads of letters that quote the notice (Bituach Leumi's name, accountants' and
  lawyers' offices, "רו"ח", "יועץ מס"), added after the probe.

## Held back

### TX-03 Demand to file an annual return

- LAW-ITO s. 131(a)(6): anyone the assessing officer demands it from must file, even if not otherwise
  obliged. s. 132: filing dates (April 30; May 31 for double-entry books and online filers).
  s. 188: a monthly fine for late filing. KZ-ANNUAL repeats the power and the general deadlines.
- No source gives the demand letter's title, a form number printed on it, or a reply period. The only
  marker the coverage map had is "reply form 1301", which every annual-return letter, accountant's
  reminder and the assessment's own page mention. Not added (rule: no official marker, no entry).
- What would unblock it: a redacted real demand letter, or a Tax Authority page that names it.

### TX-05 Income tax advance-payment booklet

- KZ-ADVANCE: after opening a file, a booklet of payment vouchers is mailed; report turnover and pay
  by the 15th for the previous month (bimonthly only if the booklet allows it); online until the 19th
  at 18:30; ask the assessing office if no booklet arrives within a month. LAW-ITO s. 175: advances on
  the 15th (10% scheme, or by turnover under s. 175(b)); s. 180: exemption or reduction.
  REGS-ADV: the taxpayer is told to pay by turnover by a notice from the Commissioner (no booklet
  named). ITC-ADV: online payment page (reports by the 19th at 18:30 count as on time).
- No official page or law names the booklet ("פנקס מקדמות" is Kol Zchut's term only), and Bituach
  Leumi sends its own "פנקס מקדמות" (BL-04, found in search on btl.gov.il), so the heading alone
  would mix the two. Not added.

### TX-11 VAT notices (report reminder, late-report fine)

- LAW-VAT s. 67 (periodic report), s. 76 (tax set when no report is filed; cancelled by filing the
  report), s. 77 (best-judgment assessment; the notice gives reasons), s. 82 (objection in 30 days),
  s. 94 ("קנס על איחור בהגשת דו״ח": a fine for each two weeks of delay), s. 96 (late payment).
  KZ-VAT: reports by the 15th (online by the 19th); late reports bring a fixed fine, late-payment
  fines and index-linking, set by computer; reasoned requests to cancel are possible.
- No source names or shows a VAT reminder or fine notice, so there is no marker. Not added. A VAT
  assessment notice (s. 77) is a different letter; it is excluded from the income tax entry.

## Probe (2026-12-13, full catalog incl. part B's new entries on disk)

27 fictional letters in the session scratchpad (`probes.ts`; 24 of them in `fixtures.ts` for
`tests/letters/fixtures/letters.ts`, leaving out the three whose expected answer is a part B entry):
4 positives (after a return with tax due, after a refund request, a non-filer's best-judgment
assessment, a self-assessment with nothing due); near misses (objection order, amended notice after
agreement, VAT assessment, purchase and betterment tax assessments, demand to file, advance booklet,
VAT fine notice, bank refund deposit, refund offset, Tax Authority collection demand); quoting letters
(two accountant letters, a tax advisor, two Bituach Leumi letters); other entries (Form 106, work
grant decision and repayment demand, Bituach Leumi garnishment order, arnona bill). Result: every
positive gives `income_tax_assessment_notice` with high confidence, every other letter gives its own
entry or no confident answer. Before the last round, an accountant's letter naming the notice and the
taxable income was read as the notice; the letterhead excludes fixed it. Known residual (open markers
note): any other letter that names the notice and taxable income next to a Tax Authority name and
none of the excluded letterhead words would still be read as the notice, and a real notice that
names a "רו"ח" representative gets no answer.
