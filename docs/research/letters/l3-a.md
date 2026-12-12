# L3 letters, part A: traffic fines, Fines Collection Center, traffic tribunal (TF-01, TF-02, TF-03, TF-04, CT-04)

Fetched 2026-12-12. Researcher: L3 part A agent. Map rows: `docs/coverage/letters.md`, sections
"9. Traffic fines" and "11. Courts". Part B (AR-07 parking ticket, TR-01, TR-02) is in `l3-b.md`.
Raw page text was kept only in the session scratchpad, not in git. Everything below is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| TF-01 | `content/letters/traffic_fine_notice.yaml` | Accepted, `unverified` (5 open notes) |
| TF-02 | `content/letters/traffic_fine_trial_option.yaml` | Accepted, `unverified` (6 open notes) |
| TF-03 | `content/letters/fines_center_demand.yaml` | Accepted, `unverified` (6 open notes) |
| TF-04 | (none) | Merged into TF-01: not a separate letter (see below) |
| CT-04 | `content/letters/traffic_tribunal_decision.yaml` | Accepted, `unverified` (5 open notes) |

Nothing held back: every entry's markers rest on law text (the law's or the regulations' names
for the document). No sample letter was seen for any of them.

## Sources read (all fetched 2026-12-12)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| LAW-ADMIN | he.wikisource.org, חוק הפרות תעבורה מינהליות, התשפ״ד–2024 (API wikitext; ss. 1-12, 19-26, 47-48, first schedule) | knesset | law | he | page revision 2026-08-26 |
| REGS-NOTICE | he.wikisource.org, תקנות הפרות תעבורה מינהליות (הודעה על החלטה להטיל קנס), התשפ״ו–2025 (the notice form) | gov_justice | law | he | page revision 2025-10-23 |
| REGS-TRIBUNAL | he.wikisource.org, תקנות הפרות תעבורה מינהליות (סדרי הדין והמינהל בבית דין לתעבורה), התשפ״ו–2026 | gov_justice | law | he | page revision 2026-01-07 |
| LAW-CSP | he.wikisource.org, חוק סדר הדין הפלילי [נוסח משולב], התשמ״ב–1982 (ss. 221-230) | knesset | law | he | page revision 2026-08-25 |
| LAW-PENAL | he.wikisource.org, חוק העונשין, התשל״ז–1977 (ss. 67-68) | knesset | law | he | page revision 2026-10-13 |
| LAW-FINES | he.wikisource.org, חוק המרכז לגביית קנסות, אגרות והוצאות, התשנ״ה–1995 (ss. 1-8) | knesset | law | he | page revision 2026-10-29 |
| REGS-FINES | he.wikisource.org, תקנות המרכז לגביית קנסות, אגרות והוצאות, התשנ״ו–1996 (reg. 10, form titles; reg. 18) | gov_justice | law | he | page revision 2025-05-13 |
| LAW-TRIB | he.wikisource.org, חוק בתי דין מינהליים (checked for an appeal period; not cited) | knesset | law | he | page revision 2026-08-02 |
| ECA-OBJ | gov.il BlobFolder PDF Forms_objection-request-fines.pdf, the Center's form to object to its decision on a request (version 07.2024) | gov_eca | official | he | none shown |
| KZ-TRAFFIC-APPEAL | Kol Zchut: ערעור על דוח תנועה לתשלום קנס (הליך) | kol_zchut | kol_zchut | he | 2026-08-10 |
| KZ-FINES-PAY | Kol Zchut: תשלום חוב במרכז לגביית קנסות, אגרות והוצאות | kol_zchut | kol_zchut | he | 2026-07-19 |
| KZ-FINES-PLAN | Kol Zchut: בקשה לפריסה לתשלומים של חוב במרכז לגביית קנסות, אגרות והוצאות (הסדר חוב) | kol_zchut | kol_zchut | he | 2026-10-28 |
| KZ-FINES-CENTER | Kol Zchut: המרכז לגביית קנסות אגרות והוצאות (גורם ממשל) | kol_zchut | kol_zchut | he | 2026-05-20 |

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| gov.il service pages: traffic-fine, traffic-court landing page, _fines_collection_center | 403 Cloudflare. Not worked around. |
| web.archive.org copies of the Fines Center and drivers' inquiries gov.il pages (snapshots of 2026-03-13 exist) | 429 "suspected bot traffic". Not worked around. |
| www.eca.gov.il, www.police.gov.il, unicourt.justice.gov.il | Connection timeout. |
| gov.il BlobFolder brochure for debtors (link on Kol Zchut) | 404. |
| Kol Zchut pages guessed by title (בקשה להישפט, בית הדין לתעבורה, כפל קנס, ...) | 404 (no such pages). |

## Per letter

### TF-01 Notice of a decision to impose a fine (`traffic_fine_notice`)

- LAW-ADMIN: an inspector (a police officer, or a city or other public employee authorized as an
  inspector) who has reasonable grounds may fine a person for a listed traffic violation (s. 2);
  the notice is on a form the Minister sets and gives the person's name and address, the facts, place
  and time, the provision, the fine and how and by when to pay, penalty points, the right to see the
  material, the option to pay, object or appeal and the periods, and the inspector's number (s. 4(a));
  a camera-based notice attaches the photo or says how to get it (s. 4(b)). Delivery: in person,
  to the digital address, or by registered mail to the registry address, counting as delivered 15
  days after mailing unless the person shows it did not reach them for reasons outside their control;
  for parking-type violations it may be stuck on the car (s. 5). Objection to the authorized official
  within 30 days of delivery, 90 if the reason is that someone else drove (s. 8(a)); a late objection
  may be heard (s. 8(b)); decision within 45 days; if no decision comes the fine stands; payment then
  due 30 days after a rejection (s. 8(c)); no objection after an appeal (s. 8(d)). Payment within 90
  days of delivery unless objected or appealed (s. 9(a)); paying makes the decision final (s. 9(b)); a
  cancelled fine already paid is refunded (s. 9(c)); unpaid and no objection/appeal in time: final
  (s. 9(d)). Late addition 30 percent, plus interest and late charges; an SMS before the due date
  where a mobile number is known (s. 10). Collection by the Fines Collection Center; a city's
  inspectors' fines go to the city and are collected under the Taxes (Collection) Ordinance (s. 11).
  Appeal (arar) to the traffic tribunal within 90 days of delivery, or 30 days from the objection
  decision (s. 19(b)). Start date: postponed to 2026-02-08 (note under s. 47(a)); fines of 100-500
  shekels from the start date, 750-1,500 shekels and regulation 54 violations six months later
  (s. 47(c)); violations committed before the start date keep the old rules (s. 48(a)).
- Double fine (s. 3(c)): a non-parking violation with a fine of 500 shekels or more, preceded by three
  traffic violations or offenses (not parking) in the three consecutive years before, is doubled;
  conditions on the earlier ones (500+ and a final decision; or an older offense paid, convicted, or
  not contested in time); not for car rental companies.
- REGS-NOTICE: the form's title is "notice of a decision to impose a fine under s. 4 of the
  Administrative Traffic Violations Law"; its items include the violator's details, vehicle number,
  inspector number, facts, place, time, provisions, fine, **whether a double fine was imposed**, the
  90-day payment period and last date, payment methods, points, photo, right of inspection, and the
  three options (pay; object within 30/90 days; appeal within 90 days or 30 after an objection
  decision), with a footnote on the late addition, interest and late charges.
- KZ-TRAFFIC-APPEAL (2026-08-10): from 2026-02-08 some violations can be appealed to an online
  traffic tribunal without asking to be tried; a notice under the new system is headed with this
  title and says that objection or appeal is possible; objection goes to the issuer (police: the
  national drivers' inquiries center; city: per the notice or its website; Airports Authority: its
  website); 30/90 days; decision within 45 days; appeal within 90 days, or 30 after a rejected
  objection, online on the Ministry of Justice's tribunals site (open a case, choose the kind of
  ticket, give the number and reasons, attach the ticket, ID and documents); service centers;
  call center *2317; the tribunal usually decides on the papers; outcomes (confirm, change, cancel,
  return); it cannot change the amount but can change the violation and spread payment; appeal to
  the Magistrate's Court for traffic matters; until 2026-08-08 only fines up to 500 and no speeding,
  from then also higher fines and speeding; city parking tickets cannot go to the tribunal; you can
  appeal after paying if still in time; double-fine example (500 doubled to 1,000); drivers'
  inquiries center *9666.
- **TF-04 merged:** the double fine is printed in the same notice (form item 13), so a separate
  catalog entry would always tie with TF-01. The meaning text explains it instead.
- Gaps (open notes): no real notice; printed sender; phone numbers on Kol Zchut only; consequences
  on law only; where to file an objection on Kol Zchut only; the phase-in not shown.
- Markers: heading = the law's and form's title. Supporting phrases are form items. Sender names:
  the bodies that issue fines (law and Kol Zchut). Excludes: parking phrases and bylaw words (a city
  parking ticket, AR-07, even if issued under this law, s. 5(a)(4)); the Fines Center demand headings
  (TF-03 quotes the fine); "העורר"/"העוררת" (the appellant, only in tribunal papers, CT-04).

### TF-02 Fine with the option to stand trial (`traffic_fine_trial_option`)

- LAW-CSP: a fine offense is a brerat mishpat offense (s. 228(a)); a police officer, an authorized
  person or a city employee may hand a "notice to pay a fine" on a set form naming the offense and
  the fine (s. 228(b)); with aggravating circumstances a summons to trial instead (s. 228(c)). Pay
  within 90 days of delivery, unless within 30 days a cancellation request went to the prosecutor
  (90 days for a traffic offense where the owner shows who drove), or within 90 days the person
  notified a wish to be tried; after a cancellation request, 30 days from the prosecutor's answer to
  ask to be tried (s. 229(a)); the prosecutor's decision is final. Late payment: late addition,
  interest and late charges under Penal Law s. 67 (s. 229(b)); late requests may be heard (s. 229(e));
  waiver of late additions on written request with an affidavit (s. 229(f)-(g)); paying = treated as
  pleading guilty, convicted and sentence served (s. 229(h)); not paying and not asking in time =
  treated as convicted and fined the amount (s. 229(h2)); a summons within a year of asking to be
  tried; a court fine is not lower than the ticket's unless special circumstances (s. 230). Time
  limits for sending a notice: one year; four months for camera-based traffic offenses (s. 225A).
- LAW-PENAL s. 67: late addition of 30 percent, plus interest and late charges.
- LAW-ADMIN s. 2, s. 48(a): listed violations now go the administrative way unless aggravating
  circumstances; violations before the start date keep these rules.
- KZ-TRAFFIC-APPEAL: for other offenses you can still go to the issuer or ask to be tried in the
  traffic court. KZ-FINES-PAY: police traffic fines (reports or option-to-stand-trial fines) are paid
  at the Fines Collection Center; *35592.
- Gaps: the notice form's regulations were not fetched (so the printed heading and how to notify a
  wish to be tried are not confirmed); deadlines on law only.
- Markers: heading = the law's name ("הודעת תשלום קנס") and section title ("ברירת משפט"); topic =
  traffic words, so a city's other fines under the same procedure (and parking) do not match; the
  part B parking entry uses the same heading with parking words as topic, and this entry excludes
  parking-offense phrases, bylaw words and "העמדת רכב" so the two do not tie. Also excludes the TF-01
  headings, the TF-03 headings, and (L3 review) a court summons by the court's name and "כתב
  אישום" only: a ticket's instructions may say a summons will follow. Police parking tickets have
  no entry (gap).

### TF-03 Fines Collection Center demand (`fines_center_demand`)

- LAW-FINES: no collection step before a demand is sent, by regular mail and by formal delivery at
  the same time, stating the date to pay (s. 5(a)); a further demand is mentioned (s. 5(b)-(c));
  where a debtor confirmed viewing an online demand after strong digital identification it counts as
  delivered, once regulations are in force (s. 5D); interest and late charges on late debts (s. 2A);
  collection as if a tax under the Taxes (Collection) Ordinance (s. 3(b)), including liens on a car
  parked in public (s. 3(f)); collection costs on the debtor (s. 4); installments or postponement on
  request (s. 5B), waiver of interest and late additions (s. 5C); restrictions (passport, leaving the
  country, restricted bank customer, credit cards, founding companies) through the registrar after a
  hearing, if the debt is unpaid a year after full delivery of the demand, no plan was asked for or
  kept, and the debts exceed 5,000 shekels (s. 7A); exit delay if the debtor may leave to frustrate
  collection (s. 8).
- REGS-FINES reg. 10: the demand is form 2 ("דרישה לתשלום חוב"), the further demand form 3
  ("דרישה נוספת לתשלום חוב"); form 19 is the notice of restrictions. Reg. 18: 30 days to object to
  the Center's decision on a request.
- ECA-OBJ: the Center's own form for objecting to its decision on a request: 30 days, by mail, email,
  online or by hand; answer within 60 days. Its header names the Center ("המרכז לגביית קנסות").
- KZ-FINES-PAY: what the Center collects (police traffic fines, court fines, administrative fines,
  court fees, city fines, vehicle license fees, cannabis fines, parking tickets); credit card up to
  50,000 per file, 3-18 credit installments, online or *35592 / 073-2055000; receipt by mail within
  45 days; cash at Israel Post only for the amounts in the first or second demand (or a reduced
  plan amount), with ID number; identify with ID and file number, license number, police report
  number, or parking ticket and car number; check the file is closed in the personal area.
- KZ-FINES-PLAN: first-time requests for debts under 15,000 shekels in total are allowed without
  approval at minimum monthly payments by bracket; other requests with documents; 45 working days;
  interest keeps running; objection within 30 days.
- KZ-FINES-CENTER: the Center can set collection steps, including liens and seizure of property.
- Gaps: printed wording of the forms (only their titles are on Wikisource); contact number on Kol
  Zchut only; the installment rules (published rules not fetched).
- Markers: headings = the form titles and the law's section title ("דרישת תשלום"); sender = the
  Center's name. Excludes: the Center's decisions on requests (TF-05, L4), its notice of
  restrictions, and Execution Office files. Not excluded: parking words (a demand can list a parking
  fine; part B's parking entry excludes the Center's name and demand headings instead).

### CT-04 Traffic tribunal decision (`traffic_tribunal_decision`)

- LAW-ADMIN: the tribunal may confirm, change, cancel and replace, or return the decision with
  instructions; it cannot change the scheduled amount but can change the violation; it may spread
  payment; a decision that changes or cancels must give reasons (s. 22). After an appeal, payment is
  due 30 days from the tribunal's final decision (or a court's judgment) confirming the fine, unless
  it set other terms (s. 19(d)). Appeal from a final decision to the Magistrate's Court for traffic
  matters; other decisions only with permission; for a city inspector's fine, to the local affairs
  court (or Magistrate's Court) (s. 24); an appeal does not delay payment unless ordered (s. 24(d)).
  The Administrative Tribunals Law applies in part (s. 26).
- REGS-TRIBUNAL: the decision is given soon after the appeal is heard and served on the parties
  (reg. 20); documents from the tribunal are served through the online system, or by email if the
  appellant chose so (reg. 25), with service at the sending time (or next working day after 17:00)
  (reg. 26); after a decision given because someone did not attend, 7 days to ask to cancel or
  change it (reg. 17(b)); periods count from the decision if given in the party's presence, or
  from service (reg. 36).
- KZ-TRAFFIC-APPEAL: the possible outcomes; appeal to the Magistrate's Court for traffic matters
  (no period); *2317.
- LAW-TRIB: its 45 days are for appeals to a tribunal against an authority, not from a tribunal to a
  court; no appeal period for CT-04 found. Not cited.
- Gaps: appeal period to court; whether a paper letter exists at all; phone on Kol Zchut only.
- Markers: sender = the tribunal's name (law); heading "החלטה" (regs, generic) with "החלטת בית
  הדין" and "החלטה בערר"; topic = the appellant ("העורר", "העוררת"), which a TF-01 notice never names
  (L3 review: this replaced excluding the notice's wording, which decisions can quote). Excludes
  hearing invitations ("הזמנה לדיון", "זימון לדיון").

## Conflicts

None between sources: Kol Zchut and the law agree on every period they both give. Differences are
gaps (Kol Zchut gives no period where the law does, and vice versa), recorded as open notes. No
entry in `docs/content-conflicts.md`.

## Fixture probe

Scratch fixtures (15: 9 positives, 6 near-misses incl. a parking ticket under each procedure, a
Fines Center installment decision, a court summons, an Execution Office warning, a tribunal hearing
invitation) were run against the full catalog: every positive matched exactly its entry (medium or
high), and no near-miss matched any of these four entries (the option-to-stand-trial parking ticket
goes to part B's `municipal_parking_ticket`).
