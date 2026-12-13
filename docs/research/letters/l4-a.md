# L4 letters, part A: Execution Office warnings and garnishment (EX-01, EX-02, EX-03, EX-06)

Fetched 2026-12-12. Researcher: L4 part A agent. Map rows: `docs/coverage/letters.md`, section
"10. Enforcement and Collection Authority". Part B (EX-04 restriction notice, EX-05 bring-in
warning, EX-07 means-investigation summons, BK-04, TF-05) is in `l4-b.md`. Raw page text was kept
only in the session scratchpad, not in git. Everything below is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| EX-01 | `content/letters/execution_warning.yaml` | Accepted, `unverified` (4 open notes, 1 resolved: LET-30) |
| EX-02 | (none) | Merged into EX-01: the same printed form (see below) |
| EX-03 | `content/letters/execution_warning_fixed_sum.yaml` | Accepted, `unverified` (3 open notes) |
| EX-06 | `content/letters/execution_garnishment.yaml` | Accepted, `unverified` (5 open notes) |

Nothing held back: every entry's markers rest on law text (the titles of the forms in the
Execution Regulations' first schedule, and the regulations' own names for the notices), with the
Authority's own forms 214 and 218 for the sender line. No printed sample of any of these letters
was seen.

## Sources read (all fetched 2026-12-12)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| LAW-EXEC | he.wikisource.org, חוק ההוצאה לפועל, תשכ״ז–1967 (raw wikitext; ss. 7-7B, 19, 21-22, 34-48, 81A-81A3) | knesset | law | he | page revision 2026-10-29 |
| REGS-EXEC | he.wikisource.org, תקנות ההוצאה לפועל, תש״ם–1979 (regs 9, 12-14, 26-27, 38-46, 62-63, 71-74, 105-109, 109א-109יב; list of forms in the first schedule) | gov_justice | law | he | page revision 2026-10-28 |
| ECA-218 | gov.il BlobFolder Forms_form218.docx: the Authority's objection form for check and fixed-sum files, with its explanation page | gov_eca | official | he | none shown |
| ECA-214 | gov.il BlobFolder Forms_form214.docx: the Authority's request to cancel, stay or renew proceedings and restrictions, with its explanation page | gov_eca | official | he | none shown |
| KZ-AZHARA | Kol Zchut: אזהרה לחייב בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-08-31 |
| KZ-SERVICE | Kol Zchut: המצאה (מסירת מסמך רשמי לנמען) במסגרת הליכי הוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-22 |
| KZ-EX-JUDGMENT | Kol Zchut: מדריך לחייב שנפתח נגדו תיק לביצוע פסק דין כספי בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-30 |
| KZ-EX-NOTE | Kol Zchut: התנגדות לביצוע שטר בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-04-09 |
| KZ-NOTE-GUIDE | Kol Zchut: מדריך לחייב שנפתח נגדו תיק לביצוע שטר או המחאה (צ'ק) בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-04-09 |
| KZ-EX-FIXED | Kol Zchut: התנגדות לתביעה על סכום קצוב בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-25 |
| KZ-FIXED-GUIDE | Kol Zchut: מדריך לחייב שנפתח נגדו תיק תביעה על סכום קצוב בהוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-24 |
| KZ-EX-GARNISH | Kol Zchut: מדריך לחייב בהוצאה לפועל שיש עיקולים עליו או על רכושו | kol_zchut | kol_zchut | he | 2026-04-21 |
| KZ-CANCEL | Kol Zchut: בקשה לביטול החלטה או צו של רשם ההוצאה לפועל שניתנו ללא שמיעת הצד הנפגע | kol_zchut | kol_zchut | he | 2026-04-18 |

Kol Zchut dates are the pages' own "last updated" dates (Kol Zchut's API answered with a Cloudflare
challenge and was not used).

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| gov.il Enforcement and Collection Authority pages: the debtors' guide (execution_debtors_guide), the warning-delivery procedure, the service pages for objections and for cancelling garnishments | 403 Cloudflare. Not worked around. The archive's availability check offers only a 2023 snapshot of the debtors' guide (older than 12 months); the CDX search returned nothing. |
| Kol Zchut API (revision dates) | Cloudflare challenge. Not worked around. |
| Kol Zchut: ערעור על צו עיקול נכסים של חייב בהוצאה לפועל הנמצאים אצל צד שלישי | A redirect to the general page on appeals against registrar decisions; not followed (not needed). |

## Per letter

### EX-01 and EX-02 The warning (`execution_warning`)

- LAW-EXEC s. 7: once an execution request is filed, the office's manager serves the debtor a
  warning to comply with the judgment, or pay in the set installments, or ask for a payment order,
  within 20 days of service (other periods for evictions); a copy of the judgment and of any payment
  order goes with it (s. 7(a)). The warning must tell the debtor in plain language that if they
  can't pay they must appear for a means investigation within 21 days (or another date in the
  warning) with listed documents, and that a debtor who neither pays nor appears is treated as
  evading payment, with information orders, restrictions (chapter 6-1), the register of evading
  debtors, and bring-in and arrest (s. 7(a1)). Service as for court papers, or digitally (s. 7(b));
  restrictions, registration and arrest need full service or an appearance (s. 7(c)); any request
  the debtor files counts as full service that day (s. 7(c1)); refusing to accept counts as full
  service (s. 7(d)); no execution before service and the end of the period, unless the registrar
  allows it (s. 7(e)).
- LAW-EXEC s. 7A: a debtor who can't pay files, within 20 days of the warning or another date in
  it, a request for payment terms with a reasoned statement of finances backed by documents and a
  waiver of confidentiality; the debtor pays what they offered until a decision. s. 7A1: payment
  orders up to 3 years (debts to 100,000 shekels) or 4 (above), extendable by up to 3 more. s. 19:
  an "I paid" claim; the debtor bears the proof. s. 81A: checks, promissory notes and bills of
  exchange can be enforced like a judgment; the debtor may object with an affidavit, which stays
  execution and sends the matter to court; 30 days from the warning (s. 81A(c1)).
- REGS-EXEC reg. 12(a): the warning is form 2; for a fixed-sum claim, form 2A. reg. 12(b): the
  judgment, order, note or mortgage deed is attached. reg. 12A(a): a means investigation at the
  office of the debtor's choice; (e)(3) no need to appear if an "I paid" claim was filed within
  21 days and not rejected; (e)(4) nor while a timely objection to a note or fixed-sum claim is
  pending. reg. 12B: a payment-order request filed within 21 days counts as appearing. reg. 105:
  the note warning is also form 2, with the note's full details. reg. 106: objection within 30
  days, at the office of filing or the office next to the competent court, with an affidavit and
  documents; reg. 108: a timely objection stays execution and the case goes to court as a summary
  claim; reg. 109: late objections need a request for more time.
- ECA-218: the Authority's objection form for check and fixed-sum files: 30 days from receiving
  the warning; a timely objection with an affidavit stays proceedings (subject to the registrar's
  decision); a late one doesn't, and a stay is asked separately; filed in the personal area, by
  online form or fax, by mail, or at the office; decisions by email or text if registered, otherwise
  by mail within 45 days; automated line *35592 or 073-2055000. Its header prints "לשכת ההוצאה
  לפועל ב" and mentions "רשות האכיפה והגביה".
- KZ-AZHARA: what the warning shows (the office, the file number, instructions, the attached
  judgment or note, a payment slip, a payment order); 21 days for a means investigation, 30 in
  fixed-sum and pledge files; service to a family member or stuck on the door; refusal counts.
  KZ-SERVICE: warnings go by registered mail with delivery confirmation; 20 days for a payment-order
  request, 21 for a means investigation, 30 to object to a note or fixed-sum claim; full and
  partial service.
- KZ-EX-JUDGMENT: the judgment itself is challenged only in court (appeal, or cancelling a judgment
  given without defense); "I paid" within 21 days spares the means investigation; a file paid
  through the office closes within days; paying in full within 30 days avoids collection steps;
  payment orders within 20 days. KZ-EX-NOTE: grounds for objecting to a check (no consideration,
  forgery, theft, no signature, faulty endorsement, a security check); form 218; affidavit; ways to
  file; *35592 for appointments. KZ-NOTE-GUIDE: 30 days for an objection, and also 30 days for an
  "I paid" claim and for a payment-order request in note files (see LET-30).
- **EX-02 merged:** the regulations use form 2 for both judgment and note files (regs 12(a) and
  105), so the printed heading is the same; any other marker would be a guess about the form's
  text. One entry explains both, with the 30 days to object for check and note files.
- Markers: heading "אזהרה" (form 2's title) with a topic group from the words the law says the
  warning carries; excludes are other letters' headings only (form 2A; the garnishment entry's
  headings; part B's restriction, means-investigation and bring-in headings; the arrest warning,
  form 29).

### EX-03 The fixed-sum warning (`execution_warning_fixed_sum`)

- LAW-EXEC s. 81A1: a claim for a fixed sum under an explicit contract or undertaking with written
  proof, or under an express provision of law, up to 75,000 shekels on the day of filing, can be
  enforced like a judgment (a). The creditor must first serve a notice of intent by registered mail
  (b1); refusal counts (b2); the request may be filed only from 30 days and up to a year after the
  notice, with the claim, the supporting documents and the notice (c). The defendant may object,
  including on the ground that the claim doesn't qualify, within 30 days of the warning, with an
  affidavit and documents; an objection stays execution and the claim goes to court (d). Section 7
  applies, with 30 days (e). A claim that doesn't qualify is sent to court (f).
- REGS-EXEC reg. 109ו: the warning is form 2A ("אזהרה בתיק לביצוע תביעה על סכום קצוב"), with a
  copy of the claim and documents. reg. 109ח: the objection (form 19ג in the regulations) with an
  affidavit and documents. reg. 109ט: the claim then proceeds in court under summary procedure.
  reg. 109י: late objections and stays. reg. 109יב: 30 days for the means investigation and the
  payment-order request in these files.
- ECA-218: as above (the same form covers "שטר או תובענה"). KZ-EX-FIXED: the 75,000-shekel ceiling;
  30 days; grounds on the merits (contract canceled, already paid) and technical (over the ceiling,
  not a simple sum); objection to part or all; form 218; affidavit; ways to file. KZ-FIXED-GUIDE:
  30 days for objection, "I paid" and a payment-order request; paying within 30 days avoids
  collection steps.
- Markers: the heading is form 2A's title only. "תביעה על סכום קצוב" alone is not a heading: later
  letters in the same file may name the file type. Excludes: part B's headings and the garnishment
  headings.

### EX-06 Garnishment (`execution_garnishment`)

- LAW-EXEC: movables may be garnished and sold, sale only 14 days after the seizure if the debt is
  unpaid (s. 21(a)(3)); protected household items (s. 22(a): food for 30 days, furniture, clothes,
  beds, kitchen items, medical equipment and medicines, among others); land garnished by
  registration, after which nothing but paying off a mortgage may be registered without the court's
  permission (s. 34); sale possible 30 days after registration (s. 36); a home only with reasonable
  alternative housing and after a hearing (s. 38); garnishment of all assets or a specific asset
  held by a third party (s. 43); the third party reports within 10 days, and the order covers assets
  that reach them within three months (ss. 44-45); banks and pension funds (ss. 45A-45B); the third
  party hands the assets to the office as ordered (s. 47) or may be made to pay (s. 48).
- REGS-EXEC: registry notice of a garnishment by registration is form 11, with a copy to the debtor
  (reg. 43(b)); the seizure report, copied to the debtor or left where the goods were (reg. 46);
  land garnishment order form 12 (reg. 62) and a notice to the debtor by registered mail stating
  the effects and the 30 days (reg. 63); third-party notices on forms 14 and 15 (reg. 73) with a
  10-day answer (reg. 74); a request to cancel or change a decision made without hearing the person
  harmed, within 7 days of learning of it (reg. 27(b)); cancellation requests are copied to the
  creditor within 3 days (reg. 44A).
- ECA-214: the form to cancel, stay or renew proceedings and restrictions; options for a bank
  account and salary garnishment; ways to submit; decision by mail within 45 days unless registered
  for email or text; *35592 or 073-2055000.
- KZ-EX-GARNISH: the kinds of garnishment; form 214 per kind, with the documents (three months of
  bank statements, an account-ownership confirmation, a court decision); the registrar generally
  cancels bank, salary and car garnishments once there is a monthly payment order and the first
  payment was made, an arrangement with the creditor, or a court decision; protected property;
  third-party owners; appeals; legal aid; check garnishments in the personal area or at *35592.
  KZ-CANCEL: 7 days from learning of the decision; affidavits in some cases.
- Gap: no source says which document the debtor receives for a bank or salary garnishment (the
  notice goes to the bank or employer). The entry lists the notices the regulations do send.
- Markers: the form titles (11, 12, 14, 15) and the regulations' own words for the notice and the
  report; topic words (the office, the creditor, the judgment debt) keep out garnishments by
  Bituach Leumi, cities or the Fines Collection Center, which collect without the office.

## Conflicts

- LET-30 (`docs/content-conflicts.md`): payment-order and "I paid" periods in check files: 20 and
  21 days (law and regulations) vs 30 (Kol Zchut's check-file guide). Law wins; shown in
  `execution_warning` "How to respond".
- Not a conflict: the law's 20 days to pay or ask for a payment order and its 21 days to appear for
  a means investigation are different steps; the deadline text shows both.
