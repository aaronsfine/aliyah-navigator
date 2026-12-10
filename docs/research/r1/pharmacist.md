# R1: pharmacists (Ministry of Health license)

Fetched 2026-12-10. Researcher: R1 batch A, pharmacist agent. Draft task:
`content/tasks/work/work_license_pharmacist.yaml` (unverified). Fetched text is in
`.fetch-cache/r1-pharmacist/` (gitignored); cache file names are given per source below.

## Summary

Anyone who practices pharmacy in Israel needs a Ministry of Health license. An oleh with a foreign
pharmacy degree has two routes. (1) If they hold a valid foreign license and practiced lawfully for
at least 3 of the 4 years before applying (and never failed the Israeli exam), they sit only an exam
on Israeli pharmacy law and then work one year in Israel under a supervising pharmacist (two years
if they practiced only 2 to 3 of the last 3 years). (2) Otherwise they sit the full licensing exam,
held twice a year; foreign graduates who pass it still work a year under supervision before the
permanent license. The file is opened by mail with the Ministry of Health licensing division in
Jerusalem. The Ministry of Aliyah funds a prep course for the exam.

## Facts

Source ids are those in the YAML (list at the end).

- F1 [applies_if] No one may practice pharmacy without a license under the ordinance (sec. 2). |
  sources: pharmacists_ordinance
- F2 [applies_if] The Ministry of Aliyah's regulated-professions page lists pharmacists under the
  Ministry of Health. | sources: gov_aliyah_regulated_professions (owner's browser read,
  docs/research/gov-il-pass-4.md); NBN's pharmacy pages describe the same Ministry of Health route
  (nbn_pharmacy_licensing).
- F3 [applies_if / steps] License conditions in the general regulations (reg. 2(2)): age 21 or
  older; a matriculation certificate or one the Ministry of Education recognizes as equivalent; at
  least three academic years of pharmacy at a university or school the director recognizes, with a
  recognized diploma (a two-year program route also exists with extra practical work or a course and
  a pharmacy-law exam); Israeli nationality or permission to stay permanently. | sources:
  pharmacists_regs (cache ws5.txt)
- F4 [steps] The application must show identity, good character, fitness to practice and the set
  qualifications (ordinance sec. 3(a)); the director may require a licensing exam on top of the
  diploma exams (sec. 4). | sources: pharmacists_ordinance (ws1.txt)
- F5 [steps: exemption route] For a holder of a recognized foreign pharmacy degree, the conditions
  are: a foreign license or certificate required to practice there; passing an exam on pharmacy law
  set by the director; lawful practice at a suitable level for at least 3 years within the 4 years
  before applying; one year of practice in Israel supervised by a licensed pharmacist with at least
  5 years' Israeli experience who is not a relative and who recommends them (sec. 5A(a)). If they
  practiced between 2 and 3 years in the 3 years before applying, supervision is 2 years (5A(b)).
  Anyone not meeting these must sit the licensing exam (5A(c)). | sources: pharmacists_ordinance;
  NBN agrees (nbn_pharmacy_exam: valid license, 3 of 4 or 2 of 3 years, never failed, pharmacy-law
  exam twice a year with the licensing exam, two years of supervision in the 2-3 year case);
  IMAP checklist agrees on the work-history periods (nbn_imap_pharmacy_checklist).
- F6 [steps: exemption route] Extra conditions (conditions regs, 2017): the applicant never failed
  the licensing exam or another exam under sec. 4; foreign practice is proved with the pharmacy's
  license (where one is required), pay slips or an employer letter with dates and job percentage,
  or tax payments, and the work-book entry where that country has one; supervised work in Israel
  counts only in a pharmacy the director approved in advance, full-time (at least 124 hours a month,
  over up to 18 months for a 1-year requirement or up to 3 years for a 2-year requirement), with
  the supervisor present; during supervision the applicant is treated as a licensed pharmacist's
  assistant. | sources: pharmacists_license_conditions_regs (ws3.txt); NBN agrees on the work-proof
  documents (pay stubs or employer letter; adds an accountant's letter for the self-employed).
- F7 [steps: full exam] Licensing exam regulations (2013): eligible if the director is satisfied the
  sec. 3(a) conditions are met; written request at least 60 days before the exam date, approval
  at least 30 days before; held twice a year, date and place published on the Ministry of Health
  site at least 90 days ahead; written, in Hebrew and Arabic, other languages if the director sees
  a need; subjects: pharmaceutical sciences, pharmacy law, basic sciences in pharmacy, disease
  processes and drug therapy, pharmacology; pass mark 60%; results within 45 days; a candidate who
  failed may view the exam; appeal allowed for scores of 50-59, filed within 10 days of viewing;
  retakes allowed, but the director may refuse after 10 failures or 10 years since the end of
  studies (whichever comes first). | sources: pharmacists_exam_regs (ws2.txt); NBN (twice a
  year, syllabus online, appeal); Ministry of Health exam request form (moh_exam_request_form,
  gov_bakasha_rok.txt): languages offered Hebrew, Arabic, English, Spanish, French, Russian;
  requests for a translated exam or accommodations by 60 days before; the form has boxes for the
  full pharmacy exam and the pharmacy-law exam; it is sent to the head of the medical professions
  licensing division, 39 Yirmiyahu St., P.O.B. 1176, Jerusalem 9101002.
- F8 [steps] Foreign graduates and olim who pass the exam get a temporary license and work one more
  year under supervision; graduates who did their internship in Israel get a permanent license.
  Eligibility to sit the exam comes after an internship or after meeting the olim criteria. | sources:
  knesset_aliyah_committee_2025_02_04 (deputy head of the Ministry of Health licensing division,
  knesset_5828441.txt); NBN agrees that a year of practice in Israel is needed for the permanent
  license (nbn_pharmacy_licensing, nbn_pharmacy_exam).
- F9 [steps / documents] General regulations reg. 2(3): the application comes with the
  health-professions questionnaire, a certified copy or photocopy of the education and training
  certificates, and a citizenship certificate or an Interior Ministry status certificate. | sources:
  pharmacists_regs. NBN/IMAP list in detail: questionnaire (English is fine, name also in Hebrew
  letters, an Israeli address and phone), exam request form, ID or passport copy, diploma (or
  dean's letter), dates of studies, a letter that studies were in person, transcript with course
  descriptions, internship (960 hours) or at least a year's work as a pharmacist, valid license,
  clinical-work confirmations, good-standing letter sent directly by the board, passport photos,
  high-school diploma; two copies of each (verified copy plus photocopy); verification by notary +
  apostille, an Israeli notary, or an Israeli consulate. | sources: nbn_pharmacy_licensing,
  nbn_imap_pharmacy_checklist (single publisher for the detailed list).
- F10 [steps] An Israel Police record confirmation is needed for the permanent license, not the
  temporary one; without it the licensing division asks the police itself. | sources:
  nbn_pharmacy_licensing (single source).
- F11 [where] Ministry of Health, medical professions licensing division, 39 Yirmiyahu St.,
  Jerusalem (P.O.B. 1176, 9101002); documents by registered mail. | sources: moh_exam_request_form
  (gov_health, Hebrew official), nbn_pharmacy_licensing (street address with postcode 9446724),
  nbn_imap_pharmacy_checklist (P.O.B. 1176, 9101002). See conflict P1.
- F12 [cost] License fee: NIS 520 for a license without time limit, NIS 477 for a temporary
  license or its renewal (Health Fees Regulations, second schedule item 7, amounts as updated in
  March 2026; the fee order says the fee is paid when the license is issued). | sources:
  health_fees_regs (ws6_health_fees.txt, fees_extract.txt); the fee order itself (ws4.txt) only
  points to those regulations. Single publisher.
- F13 [notes_if] No Hebrew exam is required for a pharmacist license (committee chair, Feb 2025);
  a Ministry of Health official stressed that pharmacists must communicate clearly in Hebrew, and
  hospital pharmacy managers said internship approvals require proper Hebrew. NBN strongly advises
  ulpan and mentions an occasional Ministry of Aliyah medical ulpan. The ordinance and the
  regulations read list no Hebrew condition. | sources: knesset_aliyah_committee_2025_02_04,
  nbn_pharmacy_hebrew, pharmacists_ordinance, pharmacists_regs.
- F14 [notes_if] The Ministry of Aliyah funds a free prep course for olim who arrived in the last
  10 years and were told by the Ministry of Health to sit the exam; twice a year, about 6 months;
  70+ in its internal exam adds a protective grade to the government exam score; possible help with
  living costs and travel; referral via the branch employment coordinator. | sources:
  kz_prep_pharmacy (kz_prep_pharmacy.txt). Already covered by `moia_licensing_exam_prep`.
- F15 [timing] The exam can be taken before aliyah (IMAP checklist) or as a tourist with an
  affidavit (NBN; the Ministry's tourist affidavit PDF loaded but its Hebrew text could not be
  extracted). The license itself needs Israeli nationality or permanent residence (F3). No source
  gives a time window; -365 to 365 days from arrival is our placement.

## Agreement

| fact | sources | meets the rule? |
|---|---|---|
| applies_if | ordinance sec. 2 (knesset law) + regs reg. 2 (gov_health law) + gov_aliyah page + NBN | yes |
| timing | IMAP/NBN only for "before aliyah"; window is our placement | no |
| steps: exemption route conditions | law (5A, conditions regs) + NBN | yes |
| steps: full exam details | exam regs (law) + MoH form + NBN | yes |
| steps: temporary license then a year of supervision after the exam | Knesset protocol (MoH official) + NBN | yes for a soft fact (but no law text read says it for the exam route) |
| steps: file-opening details (two copies, verification options, police record) | NBN/IMAP only (regs 2(3) gives the core list) | partly |
| steps: translation | no source found | gap |
| documents | regs 2(3) (education certificates), conditions regs 2 (work proof), NBN/IMAP (good standing) | partly: good standing is NBN only |
| where | MoH form (gov_health, he, official) + NBN/IMAP | not yet: conflict P1 with the regulations open |
| cost | Health Fees Regulations only | no (single publisher) |
| notes_if (Hebrew) | Knesset protocol + NBN; law silent | no (no law/official page states it) |

## Conflicts

- **P1 (open): where the license application goes.** The general Pharmacists Regulations (reg.
  2(3), last amended 1981 for this part; Wikisource revision 2025-11-27) say the application is
  filed through the district physician where the applicant lives. NBN's licensing page (updated
  2026-12-07) and the IMAP checklist (2026-05-20) say to send documents by registered mail to the
  licensing division at 39 Yirmiyahu St., Jerusalem; the Ministry of Health exam request form
  (undated) is addressed there too. Law text would win, but the regulation looks out of date
  against current practice and the form covers only the exam request. Left open for the owner;
  the task shows the Jerusalem address.
- **P2 (not a conflict, recorded):** postcodes differ: 9446724 (NBN, street address) vs 9101002
  (MoH form and IMAP, with P.O.B. 1176). Different addressing (street vs P.O. box); the task gives
  no postcode.
- **P3 (open, outside this task): MoIA document refund window.** NBN's pharmacy exam page (updated
  2025-08-25) says the translation/notarization refund is retroactive only for 2 years before the
  aliyah date. Not checked against `moia_license_docs_refund`; noted for its owner.
- **P4 (to check): temporary license.** The old general regulations (reg. 3) allow a temporary
  pharmacist license of up to 6 months, renewable; the conditions regulations say that during the
  supervised year the applicant counts as a licensed pharmacist's assistant; NBN and the Ministry
  of Health official in the Knesset speak of a "temporary license" for the supervised year. These
  can all be true at once; the task says you work under supervision on a temporary license and
  leaves the term out.

## Gaps

- Translation rule for Ministry of Health pharmacy files: no fetched source states one.
- Exam fee: not found in the Health Fees Regulations or the ordinance; NBN only mentions the
  Ministry of Aliyah refund of up to NIS 500.
- Age 21 (reg. 2(2)(a)): from the old general regulations; no other source mentions it, and the
  2002 Freedom of Occupation (age, residence) amending law, which touched the ordinance, was not
  read. Left out of reader text.
- How long the ministry takes to answer a file: no source.
- Kol Zchut has no Hebrew page on pharmacist licensing (only the prep-course page).

## Unfetchable / not used

- https://www.gov.il/he/pages/licensing-medical-pharmacy (Ministry of Health pharmacist licensing
  guide; NBN links its English version with chapterIndex=4): 403 to a single plain request, not
  tried further (README rule 6). Would give a Hebrew official second source for the documents,
  translation, timing and the file-opening steps. -> work_license_pharmacist.
- https://www.gov.il/he/Departments/General/medical-professions-licensing-arar (appeal
  instructions, linked from NBN): gov.il HTML, not tried.
- https://www.gov.il/BlobFolder/dynamiccollectorresultitem/professions-licensing-files-tourist-statement/he/subjects_medical-professions-licensing_files_tourist-statement.pdf
  (tourist affidavit): loaded (PDF created 2024-06-17) but the Hebrew text has no usable text
  layer; not used.
- https://www.gov.il/BlobFolder/dynamiccollectorresultitem/professions-licensing-files-syl_pharmacy/he/subjects_medical-professions-licensing_syllabus_syl_pharmacy.pdf
  (exam syllabus, dated 15/11/2015): loaded, Hebrew text not extractable, and old; not used.
- https://www.gov.il/BlobFolder/guide/licensing-medical-pharmacy/he/subjects_medical-professions-licensing_files_rokhut23.pdf:
  loaded; it is a copy of the ordinance text (Hebrew not extractable); Wikisource used instead.
- https://www.nbn.org.il/wp-content/uploads/2023/01/Pharmacy.pdf (NBN 2023 document list): read,
  superseded by the 2026 IMAP checklist; not used.
- Wikisource fee order (צו הרוקחים (אגרות רשיון לרוקח ולעוזר רוקח), rev. 2025-12-25, ws4.txt):
  read; it only points to the Health Fees Regulations.

## Existing content vs these sources

- `work_license_allied_health` (step 2) says pharmacy olim "sit the government licensing exams".
  That is incomplete rather than wrong: under ordinance sec. 5A and the 2017 conditions regulations
  a pharmacist with a valid foreign license and 3 of the last 4 years of practice sits only the
  pharmacy-law exam and then works a year under supervision. Its summary and the rest of the step
  are consistent with these sources.
- `moia_licensing_exam_prep`: nothing about pharmacists contradicts these sources (Kol Zchut page
  re-read 2026-12-10, still dated 2025-08-14).

## Sources

- pharmacists_ordinance: https://he.wikisource.org/wiki/%D7%A4%D7%A7%D7%95%D7%93%D7%AA_%D7%94%D7%A8%D7%95%D7%A7%D7%97%D7%99%D7%9D | Pharmacists Ordinance [New Version] 1981, secs. 2-5B | publisher: knesset | kind: law | lang: he | last_updated: 2026-09-15 (Wikisource revision) | fetched: 2026-12-10 | translation: none | cache: ws1.txt
- pharmacists_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A8%D7%95%D7%A7%D7%97%D7%99%D7%9D | Pharmacists Regulations, regs. 2-3 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-11-27 | fetched: 2026-12-10 | cache: ws5.txt
- pharmacists_exam_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A8%D7%95%D7%A7%D7%97%D7%99%D7%9D_(%D7%91%D7%97%D7%99%D7%A0%D7%AA_%D7%A8%D7%99%D7%A9%D7%95%D7%99) | Pharmacists Regulations (licensing exam) 2013 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-05-13 | fetched: 2026-12-10 | cache: ws2.txt
- pharmacists_license_conditions_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A8%D7%95%D7%A7%D7%97%D7%99%D7%9D_(%D7%AA%D7%A0%D7%90%D7%99%D7%9D_%D7%9C%D7%9E%D7%AA%D7%9F_%D7%A8%D7%99%D7%A9%D7%99%D7%95%D7%9F) | Pharmacists Regulations (conditions for a license) 2017 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-05-13 | fetched: 2026-12-10 | cache: ws3.txt
- health_fees_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%90%D7%92%D7%A8%D7%95%D7%AA_%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA | Health Fees Regulations 1989, second schedule item 7 (amounts as of March 2026) | publisher: gov_health | kind: law | lang: he | last_updated: 2026-08-12 | fetched: 2026-12-10 | cache: ws6_health_fees.txt, fees_extract.txt
- moh_exam_request_form: https://www.gov.il/BlobFolder/dynamiccollectorresultitem/professions-licensing-files-a2626_bakasha_rok/he/subjects_medical-professions-licensing_forms_a2626_bakasha_rok.doc | בקשה להבחן בבחינה הממשלתית ברוקחות | publisher: gov_health | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-10 (single plain request) | cache: gov_bakasha_rok.doc/.txt
- knesset_aliyah_committee_2025_02_04: https://fs.knesset.gov.il/25/Committees/25_ptv_5828441.doc | Aliyah, Absorption and Diaspora Committee, protocol 261 (pharmacy licenses for new olim) | publisher: knesset | kind: official | lang: he | last_updated: 2025-02-04 | fetched: 2026-12-10 | cache: knesset_5828441.doc/.txt
- gov_aliyah_regulated_professions: https://www.gov.il/he/pages/regulated_professions | publisher: gov_aliyah | kind: official | lang: he | last_updated: 2026-10-19 | fetched: 2026-12-10 (owner's browser read, docs/research/gov-il-pass-4.md; not fetched here)
- nbn_pharmacy_licensing: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/pharmacy/licensing-process-pharma/ | Licensing Process (Pharmacist) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-12-07 | fetched: 2026-12-10 | cache: nbn_pharmacy.html/.txt
- nbn_pharmacy_exam: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/pharmacy/licensing-exam-pharma/ | Exception from the full Licensing Exam | publisher: nbn | kind: organization | lang: en | last_updated: 2025-08-25 | fetched: 2026-12-10 | cache: nbn_pharma_exempt.html/.txt
- nbn_pharmacy_hebrew: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/pharmacy/hebrew-knowledge-pharma/ | Hebrew Knowledge | publisher: nbn | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-10 | cache: nbn_hebrew.html/.txt
- nbn_imap_pharmacy_checklist: https://www.imap.org.il/wp-content/uploads/2026/05/Document-Checklist_Pharmacy-DIGITAL.pdf | Pharmacy required documents (IMAP checklist) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-20 (PDF metadata) | fetched: 2026-12-10 | cache: imap_pharmacy_checklist.pdf/.txt
- kz_prep_pharmacy: https://www.kolzchut.org.il/he/%D7%A7%D7%95%D7%A8%D7%A1_%D7%94%D7%9B%D7%A0%D7%94_%D7%9C%D7%A2%D7%95%D7%9C%D7%99%D7%9D_%D7%9C%D7%A7%D7%A8%D7%90%D7%AA_%D7%91%D7%97%D7%99%D7%A0%D7%95%D7%AA_%D7%94%D7%A8%D7%99%D7%A9%D7%95%D7%99_%D7%94%D7%9E%D7%9E%D7%A9%D7%9C%D7%AA%D7%99%D7%95%D7%AA_%D7%91%D7%A8%D7%95%D7%A7%D7%97%D7%95%D7%AA | prep course for olim, pharmacy | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-14 | fetched: 2026-12-10 | cache: kz_prep_pharmacy.html/.txt
