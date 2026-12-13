# L4 letters, part B: Execution Office restriction, bring-in and means letters; special restricted customer; Fines Center installment decision (EX-04, EX-05, EX-07, BK-04, TF-05)

Fetched 2026-12-12. Researcher: L4 part B agent. Map rows: `docs/coverage/letters.md`, sections
"10. Enforcement and Collection Authority", "12. Banks" and "9. Traffic fines". Part A (EX-01,
EX-02, EX-03 warnings, EX-06 garnishment) is in `l4-a.md`. Raw page text was kept only in the
session scratchpad, not in git. Everything below is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| EX-04 | `content/letters/execution_restriction_notice.yaml` | Accepted, `unverified` (6 open notes) |
| BK-04 | (none) | Merged into EX-04: the same letter (see below) |
| EX-05 | `content/letters/execution_arrest_warning.yaml` | Accepted, `unverified` (5 open notes) |
| EX-07 | `content/letters/execution_means_investigation.yaml` | Accepted, `unverified` (5 open notes) |
| TF-05 | `content/letters/fines_center_installment_decision.yaml` | Accepted, `unverified` (5 open notes) |

Nothing held back: every entry's markers rest on law text (the names of the regulations' forms
and the law's section titles). No printed sample of any of these letters was seen.

## Sources read (all fetched 2026-12-12)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| LAW-EXEC | he.wikisource.org, חוק ההוצאה לפועל, התשכ״ז–1967 (API wikitext; ss. 7, 7C, 66A-66D, 67-68, 69יא-69יג, 70-71) | knesset | law | he | page revision 2026-10-29 |
| REGS-EXEC | he.wikisource.org, תקנות ההוצאה לפועל, התש״ם–1979 (regs. 12A, 22A-22C, 110-114A; first schedule form titles 5, 10ו, 20, 22, 25, 29) | gov_justice | law | he | page revision 2026-10-28 |
| LAW-CHECKS | he.wikisource.org, חוק שיקים ללא כיסוי, התשמ״א–1981 (ss. 3-3C, 4, 10) | knesset | law | he | page revision 2026-09-03 |
| LAW-FINES | he.wikisource.org, חוק המרכז לגביית קנסות, אגרות והוצאות (ss. 5B, 5C, 7A); read in L3 | knesset | law | he | page revision 2026-10-29 |
| REGS-FINES | he.wikisource.org, תקנות המרכז לגביית קנסות, אגרות והוצאות (regs. 16-18, form list); read in L3 | gov_justice | law | he | page revision 2025-05-13 |
| BOI-RESTRICT | boi.org.il, restricted accounts and customers guide (plain fetch) | boi | official | he | 2024-09-09 |
| ECA-RESTR | gov.il service page, creditors' request for restrictions (web.archive.org copy 2026-03-14) | gov_eca | official | he | snapshot 2026-03-14 |
| ECA-SUBPOENA | gov.il service page, creditors' request for a bring-in order (web.archive.org copy 2026-03-14) | gov_eca | official | he | snapshot 2026-03-14 |
| ECA-MEANS | gov.il service page, means investigation (web.archive.org copy 2026-03-13; only the contact box and page date 27.11.2024 are readable, the rest loads by script) | gov_eca | official | he | snapshot 2026-03-13 |
| ECA-OBJ | gov.il BlobFolder PDF, the Fines Center's objection form (version 07.2024); read in L3 | gov_eca | official | he | none shown |
| KZ-EX-RESTRICT | Kol Zchut: הגבלת חייב בהוצאה לפועל כלקוח מוגבל מיוחד | kol_zchut | kol_zchut | he | 2026-04-20 |
| KZ-MEANS-BEFORE | Kol Zchut: חקירת יכולת של חייב בהוצאה לפועל לפני הטלת הגבלה | kol_zchut | kol_zchut | he | 2026-03-25 |
| KZ-CANCEL-RESTR | Kol Zchut: בקשה לביטול הגבלה שהטיל רשם ההוצאה לפועל | kol_zchut | kol_zchut | he | 2026-04-23 |
| KZ-EX-APPEAL | Kol Zchut: ערעור על החלטות רשם בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-26 |
| KZ-EX-ARREST | Kol Zchut: צו הבאה נגד חייב בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-04-13 |
| KZ-CANCEL-ARREST | Kol Zchut: בקשה לביטול צו הבאה של חייב בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-04-16 |
| KZ-MEANS | Kol Zchut: חקירת יכולת בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-23 |
| KZ-CANCEL-EX | Kol Zchut: בקשה לביטול החלטה או צו של רשם ההוצאה לפועל שניתנו ללא שמיעת הצד הנפגע (checked; not cited) | kol_zchut | kol_zchut | he | 2026-04-18 |
| KZ-FINES-PLAN | Kol Zchut: בקשה לפריסה לתשלומים של חוב במרכז לגביית קנסות (הסדר חוב) | kol_zchut | kol_zchut | he | 2026-10-28 |

Kol Zchut pages were read through its MediaWiki API (`prop=extracts`); dates are the last revision.

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| gov.il service pages imposition_of_restrictions, ability_investigation, subpoena | 403 Cloudflare to a plain fetch and to `npm run fetch-rendered` (403 page). Not worked around. Read from web.archive.org copies of 2026-03 instead. |
| gov.il execution_debtors_guide | 301; archive copies only from 2022-2023 (over 12 months). Not used. |
| Kol Zchut pages guessed by title (עיכוב יציאה מהארץ של חייב בהוצאה לפועל, בקשה לביטול החלטה שניתנה במעמד צד אחד בהוצאה לפועל, הגבלות על חייב בהוצאה לפועל) | No such pages. |
| Text of the regulations' forms 5, 20, 22 | Wikisource has only the form titles; the form bodies are not on the page. |

## BK-04: one letter with EX-04

- LAW-CHECKS s. 3C: a debtor whom the Execution Office registrar restricts under s. 66A(3) of the
  Execution Law (or under s. 69ד for a debtor of limited means), or whom the Fines Center's registrar
  restricts, or a bankrupt, or a get refuser restricted by a rabbinical court, is a "special
  restricted customer"; such a customer is treated like a customer restricted in aggravated
  circumstances (all accounts restricted, joint accounts included; no checks on any account; no new
  account), but the Supervisor of Banks need not send the account holder the notice that s. 3A(b)
  requires for aggravated restrictions. The restriction lasts as the authority set, at most five
  years, or one year if none was set.
- BOI-RESTRICT: banks notify ordinary restrictions; the Supervisor notifies aggravated and special
  ones, except the Execution Office's special restrictions, whose notices the Execution Office sends
  itself. Information on special restrictions comes from whoever imposed them; the Bank of Israel
  publishes the restricted accounts (not the names) with the end date. Restrictions go to credit
  data: shown during the restriction and three years after. Banks may refuse credit. A registrar can
  forbid even a debit card.
- So the letter the reader gets for an Execution Office special restriction is the Execution
  Office's warning (form 5), which EX-04 explains. BK-04 has no entry of its own. A special
  restriction from the Fines Center's registrar, a bankruptcy court or a rabbinical court is not
  covered (no sample; the Bank of Israel says the Supervisor notifies those).

## Per letter

### EX-04 Warning that a restriction was imposed (`execution_restriction_notice`)

- LAW-EXEC s. 66A: if the conditions of s. 66B hold and the registrar is persuaded it is justified
  (weighing the harm to the debtor and other collection steps), the registrar may impose one or
  more of: no Israeli passport or travel document (get, hold, renew), except one valid only for
  returning to Israel; a delay of leaving the country (both not if travel is needed for the health
  of the debtor or a dependent family member); special restricted customer under the checks law; no
  use of a charge card; no founding of, or interest in, a corporation. Item (6) (the driving-license
  restriction) is marked deleted. s. 66A1: the card restriction does not cover a card that works
  only against a credit balance, or one loaded only with non-seizable benefits.
- s. 66B conditions: brought or came before the registrar and shown to be able but evading, debt
  over 500 shekels; or a child-support debt (not one Bituach Leumi collects); or able but evading
  under ss. 7C, 67(d), 69יא(d) or 69יג(d) and either six months since full service of the warning
  with debts over 2,500 shekels, or a year with over 500.
- s. 66C: a restriction takes effect only after the office's manager mailed a warning and 30 days
  passed from its service. The warning says the registrar imposed the restriction and that it takes
  effect after 30 days unless the debt is paid, the debtor appears for a means investigation (at the
  office handling the file, or the one at the Magistrate's Court for where they live) and persuades
  the registrar they are not evading, or the registrar decides otherwise. A restriction imposed with
  the debtor present needs no warning and takes effect 30 days from imposition.
- s. 66D: paid debt cancels it; the registrar may cancel on own motion or the debtor's request, maybe
  against a guarantee; must cancel if the debtor keeps a payment order or an approved agreement; may
  re-impose if that stops, at once and without a warning; on cancellation, notices go out within 24
  hours to the bodies concerned and to both parties.
- REGS-EXEC reg. 22B: a restriction decided without the debtor present is sent with a warning on
  form 5 ("התראה על הטלת הגבלה"); after 30 days from service (or from imposition, if present), with
  no payment and no appearance, it takes effect unless the registrar decides otherwise; a
  re-imposed restriction takes effect at once with a notice. reg. 22C: once in force, notice goes to
  the bodies named in the order with the debtor's name, ID, file number and dates. reg. 12A(a1):
  where to appear under s. 66C(b).
- KZ-EX-RESTRICT: same three conditions, the creditor's request on form 506 (code 310), effect only
  after a mailed warning and 30 days, the same three ways to stop it; cancellation cases; on
  cancellation the Bank of Israel (or Interior Ministry, border police) is told; appeal pages; a
  decision made without the debtor's arguments can be challenged by a request to cancel within 7
  days of learning of it; other possible restrictions listed; contact *35592 or 073-205-5000.
- KZ-MEANS-BEFORE: a debtor who got the warning may appear for a means investigation to show they
  are not evading; request on form 400 (code 159) with questionnaire form 529, ID with appendix and
  a list of documents (car license, arnona bill, property papers, utility bills for 6 months, bank
  statements for 4 months, savings, pay slips for 3 months, tax reports), and a first payment equal
  to the proposed monthly amount, at least 150 shekels; within 30 days of the warning; at the
  office handling the file or the one near the debtor's Magistrate's Court (unlike the first
  warning's 21 days at any office).
- KZ-CANCEL-RESTR: form 214, reasons; online (code 311), email, fax, mail or in person by
  appointment; the registrar may cancel, cancel against a guarantee, or refuse; appeal only with
  permission (family matters directly); for a travel ban, ask well before the trip; one request per
  file.
- KZ-EX-APPEAL: appeal without permission to the Magistrate's Court (Family Court for family debts)
  against, among others, a travel ban (with exceptions) and passport restrictions, a bring-in order
  and arrest; 20 days (15 for family debts) from the decision if given in the appellant's presence,
  otherwise from service.
- ECA-RESTR (creditors' page): the restrictions a creditor can ask for; the same 6-month/2,500 and
  1-year/500 conditions; no fee; decision within 45 days; contact *35592.

### EX-05 Warning before a bring-in order (`execution_arrest_warning`)

- LAW-EXEC s. 69יב: if the debtor did not come to a clarification hearing, a means investigation or
  an investigator's check, the registrar may, at the creditor's request, order the debtor brought
  before a registrar, provided two months passed from full service of the warning or the summons
  (the earliest), and the debtor was warned of bring-in and arrest. (b1): the order is carried out
  only after the manager mailed a warning and 14 days passed from its service; the warning says the
  order will not be carried out before then, unless the debt is paid or the registrar decides
  otherwise. (c): the police carry it out; the debtor is brought within 24 hours, released before
  Shabbat or a rest day if not brought by then. (d)-(e): release against a guarantee to appear
  within 24 hours; a cash guarantee can be forfeited to the file.
- s. 69יג: when brought, the debtor must propose a way to pay (installments or selling assets),
  give a statement of means and sign a confidentiality waiver; the registrar may make or change a
  payment order, declare limited means, order a means investigation with the creditor, order
  documents or appearance, ask for information; refusing without reason can make the debtor
  treated as able but evading. s. 71: no bring-in or arrest of a minor or legally incompetent
  person; none against the creditor's spouse, descendant or parent except for child support.
- s. 70: an arrest order is only for child-support debts that Bituach Leumi collects (up to seven
  days; debt over 2,000 shekels); its warning (form 29) gives 14 days and the right to ask for 30
  days to get a lawyer. Not covered by this entry.
- REGS-EXEC reg. 114(a1): the warning is on form 22 ("התראה בדבר הבאה"); the order itself is form 25.
- KZ-EX-ARREST: same triggers and exemptions; the creditor's form 509 (code 60) and fee (203
  shekels for 2026); the three conditions (two months, a warning, 14 days); police carry it out
  within 90 days, bring the debtor within 24 hours to the nearest office; the rest-day rule; bail;
  forfeit; the order lapses after 6 months; what happens at the hearing; not carried out for
  soldiers in service, if harmful to health, if a child under 14 or a helpless person would be left
  alone, or if already in custody; cancellation grounds; the officer may enter a place with
  reasonable force and search for dangerous objects; not on Shabbat or rest days.
- KZ-CANCEL-ARREST: cancellation when paid, debt reduced by the amount, a guarantee given, or
  another reason shown; on form 214 (relief 62) with a sworn statement; the registrar may cancel on
  own motion or the creditor's request.
- ECA-SUBPOENA (creditors' page): the same conditions; fee 192 shekels; if approved, a warning is
  sent to the debtor and only if they don't act on it does the order go to the police; *35592.

### EX-07 Summons to a means investigation (`execution_means_investigation`)

- LAW-EXEC s. 67: the registrar may investigate the debtor's finances, assets, income and its
  sources, trips abroad, debts and expenses, on own motion or at either party's request; a debtor who
  can't pay must appear within 21 days of the warning (this is the first warning, EX-01); the
  registrar may summon the debtor and witnesses and compel documents; without the creditor, the
  creditor may ask for another investigation; public or closed; (d) not appearing on the date set
  means the debtor is treated as able but evading, and not bringing documents may too. s. 68:
  affidavit and questionnaire routes.
- REGS-EXEC reg. 110: when the registrar orders a person investigated, the manager summons them to
  appear at a set time on form 20 ("הזמנה לחקירה"), by registered mail with delivery confirmation.
  reg. 12A: a debtor who comes answers questionnaire form 21 under a declaration, signs a
  confidentiality waiver, is investigated and gets a confirmation; the registrar gives a payment
  order unless another decision is right; (d) a debtor not investigated that day for reasons not
  theirs gets a summons for a means investigation at the original office within 14 days, warning of
  arrest if they don't come. Form 10ו ("הזמנה לבדיקה בדבר יכולת") is the investigator's version
  (not covered).
- KZ-MEANS: what the investigation is and its purpose; who can start it; not coming means being
  treated as evading and restrictions; after a restriction warning, the debtor may ask for an
  investigation within 30 days; on affidavit and questionnaire; video conference with consent.

### TF-05 Fines Center decision on an installment request (`fines_center_installment_decision`)

- LAW-FINES s. 5B: the Center's manager may, at the debtor's request, spread or postpone a debt under
  published rules, or if there were reasonable causes for not paying on time or special personal
  circumstances; (a1) while spread or postponed, no late addition accrues; if payments stop and the
  arrangement is canceled, late additions are added from the last unpaid payment's date. s. 5C:
  waiver of interest and late additions. s. 7A: restrictions through the Center's registrar after a
  year, over 5,000 shekels, no request or not keeping payments; a hearing invitation first (form 24).
- REGS-FINES reg. 16: the request (form 23) gives details of means and documents; without documents
  it is not heard and the Center says so. reg. 17: a request for review if new facts or changed
  circumstances; one without them may be struck out. reg. 18: an objection to the head of the
  Enforcement and Collection Authority within 30 days of service of the decision, extendable for
  recorded reasons. Form list: no form for the decision itself.
- ECA-OBJ: the objection is under reg. 18, within 30 days of receiving the decision; by mail to the
  Center's Petah Tikva PO box, email, the online form, or by hand (Hartom St. 17, Jerusalem);
  answered within 60 days by mail; a late objection must give the reasons for the delay.
- KZ-FINES-PLAN: automatic installments for first requests under 15,000 shekels (a table of minimum
  monthly payments); otherwise a reasoned request with documents; handled within 45 working days,
  decision sent by mail; review request or objection within 30 days; no fee; late interest keeps
  growing while the request is handled; *35592; a Jerusalem reception address (HaSadna 19).

## Markers and near relatives

- All three Execution Office entries use the law's sender names (the office, its registrar, its
  manager), as part A does; "רשות האכיפה והגבייה" is only supporting, since the Fines Center prints
  it too. Each excludes the other letters' form names (5, 20, 22, 29), and part A's warning entries
  exclude them as well, so a later letter that quotes the first warning does not match it.
- The means summons heading (form 20) is generic, so the topic "חקירת יכולת" is required. The Fines
  Center's own "הזמנה לחקירה" (its form 12) has no Execution Office sender and stays at low confidence.
- TF-05's "החלטה" is generic: the topic words (spreading, postponing, a debt arrangement) are
  required, and the Center's demand and restriction forms are excluded by their names. A traffic
  tribunal decision that spreads a fine ("בפריסה") does not hit the topic words.
- The existing test fixture "real near-miss: Fines Center decision on an installment request"
  (expect null) now matches `fines_center_installment_decision`, which is the point of TF-05: its
  expectation should change to that id.

## Probe

Scratch fixtures (positives for each entry, twice; near-misses: an Execution Office first warning,
a garnishment, a bank's own restricted-account notice, a Fines Center demand, a traffic tribunal
decision, a Fines Center summons) against the full catalog: all pass.

## Review changes (L4 review rounds 1-3)

- Excludes between Execution Office letters are only other forms' full titles: a letter that
  names another letter of the same file (a warning that says a garnishment or a means summons may
  follow; a summons that names the restriction notice) fits both entries, and the app lets the
  reader pick rather than give a confident wrong answer.
- The file lines every Execution Office letter has ("מספר תיק", "תיק הוצאה לפועל", "הזוכה") are
  supporting words of every entry, so none outranks another on them.
- The restriction, bring-in and means entries do not list "רשות האכיפה והגבייה" as a sender: the
  Fines Collection Center shares that letterhead. A letter that names only the Authority matches
  these with low confidence (shown as a possible type, not an answer).
