# R1: dentists (Ministry of Health license)

Fetched 2026-12-10. Researcher: R1 batch A, dentist agent. Draft task:
`content/tasks/work/work_license_dentist.yaml` (unverified). Fetched text is in
`.fetch-cache/r1-dentist/` (gitignored); cache file names are given per source below.

## Summary

Practicing dentistry in Israel needs a Ministry of Health license. The license goes to someone of
good character, with dentistry studies the ministry recognizes, who passed the licensing exam (or is
exempt), and who is an Israeli citizen or holds a permanent or temporary residence permit. A dentist
who practiced lawfully abroad for at least 5 of the 7 years before asking is exempt from the exam.
Everyone else sits a two-part exam (written, then practical), held twice a year. The file is opened
with the licensing division in Jerusalem; NBN says the exam can be taken before aliyah. The Ministry
of Aliyah funds a prep course (already in `moia_licensing_exam_prep`).

## Facts

Source ids are those in the YAML (list at the end). "Law" = law or regulation text.

- F1 [applies_if] Only a licensed dentist (or one holding a temporary permit) may practice
  dentistry (ordinance secs. 2-3). The Ministry of Health is the licensing body. | sources:
  dentists_ordinance (ws_1.txt); gov_aliyah_regulated_professions (owner read, gov-il-pass-4.md);
  nbn_dentists; kz_prep_dentistry (names the MoH licensing division). Agreement: law + 3 publishers.
- F2 [applies_if / notes_if] License conditions (sec. 6(a)): good character; dentistry education;
  passed the exams set in regulations; Israeli citizen or holder of a permanent or temporary
  residence permit. No Hebrew-language condition appears in the ordinance (unlike the Physicians
  Ordinance). | sources: dentists_ordinance. NBN: the license needs oleh status or an A1 visa
  (nbn_dentists, nbn_dentists_licensing_process): consistent with the law's wording.
- F3 [steps] Education abroad counts if the studies were completed at a university or
  university-level dental school abroad that the director recognizes, with a diploma the director
  recognizes (sec. 6(b)(2)). | sources: dentists_ordinance. NBN (licensing-process page): the MoH
  does not recognize online degrees in medical or paramedical fields (NBN only).
- F4 [steps] Exemption: a dentist who practiced lawfully (under a valid foreign license) and at a
  suitable professional level in clinical dentistry abroad, and meets sec. 6(a)(1), (2) and (4), is
  exempt if they practiced at least 5 years within the 7 years before the exemption request (reg. 2).
  One request can cover one or both exams (reg. 3). | sources: dentists_exam_exemption_regs
  (ws_3.txt); nbn_dentists, nbn_dentists_licensing_process (5 of the previous 7 years). Agree.
- F5 [steps / documents] Proof of practice (reg. 3): work in a registered hospital, or in a dental
  clinic with its license for those years (where one is required), pay slips and the employer's
  confirmation or tax payments in the applicant's name, and the work-book entry where the country
  keeps a work book; the director can ask for anything else. | sources: dentists_exam_exemption_regs.
  NBN adds: employer letters with dates, official work permits, an accountant's letter (signed,
  wet ink, with dates, the word "dentist", practice registration and license numbers) for private
  practice, a clinic letter and license, and proof the license was registered without a break for
  the 5 years (with a New York example form). | sources: nbn_dentists, nbn_dentists_licensing_process,
  nbn_dentists_checklist (cache nbn_dentist_checklist.txt).
- F6 [steps] Exemption after a failed exam: anyone who sat the exam and failed gets no exemption
  (reg. 4(a)), except: both exams, if they then practiced 5 years after their last exam; the written
  exam, if they passed the practical (reg. 4(b)). | sources: dentists_exam_exemption_regs. **Conflict
  D1** with NBN (see below).
- F7 [steps] Exam application: in writing to the exam committee through the director, no later than
  30 days before the exam, with the fee receipt (reg. 3). | sources: dentists_exam_regs (ws_2.txt);
  nbn_dentists (30 days; recommends starting 3-4 months ahead; register through the MoH Department
  of Medical Professions online portal, ask *5400 for access; fees paid at a Postal Bank branch).
  Agree on 30 days.
- F8 [steps] Exam structure: stage A written theory; stage B practical (diagnosis, treatment plan,
  manual tasks), on patients or dummies (regs. 4, 7); held twice a year, at least 5 months apart
  (reg. 5). Topics of stage A and examples of stage B tasks are in the schedule. | sources:
  dentists_exam_regs; NBN: twice a year; written about 4 hours, multiple choice; practical on a
  mannequin (fillings, start of root canal, crown preparation), timed. Agree on two parts and twice
  a year.
- F9 [steps] Language: the written exam is in Hebrew or, as far as possible, in a language that
  enough candidates (a number the committee approves) ask for (reg. 6). NBN: the exam can be taken
  in English. Consistent.
- F10 [steps] Results: pass is 60% in each stage; passing stage A is needed to sit stage B (reg. 13);
  stage-B results are sent within 30 days (reg. 14). | sources: dentists_exam_regs. NBN: you must get
  confirmation of passing the written part before the practical. Agree.
- F11 [steps] Practical timing: a candidate who passed stage A is examined in stage B within 30 days
  of notice of the result (reg. 13(d)). NBN: about a month after the written part, and the second
  part can be taken at a later session. **Conflict D2** (left out of the reader text).
- F12 [steps] Retakes and prep courses: a failed stage can be retaken; after three consecutive
  failures in a stage, only after finishing a recognized prep course with at least 60 (reg. 15).
  A recognized prep-course score of 60+ is a protective grade, counted if the candidate scores at
  least 50 in that stage (reg. 17). | sources: dentists_exam_regs. Prep-course funding and the
  three providers recognized by the MoH (Hadassah / Hebrew University dental school, Jerusalem; the
  continuing-education institute in Haifa; the college of health and behavior sciences, Ramat Gan):
  kz_prep_dentistry (cache kz_prep_dentistry.txt).
- F13 [steps] Appeal: a candidate who failed can appeal in writing to the MoH director general within
  30 days; an appeal committee decides within 30 days, finally (reg. 16). | sources: dentists_exam_regs;
  NBN links an MoH appeal page (gov.il, unfetchable). 
- F14 [steps] File opening: health-professions questionnaire with the name also in Hebrew letters,
  an Israeli address and mobile number (may be friends' or family's); copies, never originals;
  certificate of good standing sent directly by the licensing body; ID or passport copy, 2 photos;
  exam request form; some documents valid one year only. Copies are certified by apostille after
  notarization (recommended), an Israeli notary, or an Israeli consulate. Tourists sitting the exam
  send an MoH affidavit. | sources: nbn_dentists_licensing_process, nbn_dentists_checklist,
  nbn_dentists (NBN only).
- F15 [where] MoH licensing division (Division of Medical Professions), 39 Yirmiyahu St., P.O.B.
  1176, Jerusalem 9101002; call center *5400. | sources: nbn_dentists_checklist (address);
  moh_tourist_statement (English footer: Division of Medical Professions, 39 Yirmiyahu St.,
  Jerusalem, *5400; cache gov_tourist_statement.txt); nbn_dentists (*5400); kz_prep_dentistry
  (licensing division, no address). The MoH dentistry exemption PDF (2016) has the same street
  address in its footer (gov_files_dent_2016.txt). Two publishers (nbn, gov_health) agree; the MoH
  form was readable only in its English footer.
- F16 [cost] Health Fees Regulations, second schedule (marked "updated to March 2026" on
  Wikisource; amounts change each 1 March by the index, reg. 2): dentist license NIS 520; temporary
  permit and each renewal NIS 473; specialist title NIS 477 (item 9); licensing exam and retake:
  written NIS 414, practical (or practical with oral) NIS 848, oral alone NIS 118 (item 10). Fee
  orders: the exam fee is paid before each exam by a date the director sets. | sources:
  health_fees_regs (ws_6.txt); fee orders ws_4.txt, ws_5.txt (same publisher). NBN: paid at a Postal
  Bank branch, no amounts. Single publisher for the amounts.
- F17 [notes_if] Temporary permit up to 6 months, at the director's discretion, while the licensing
  procedure is not complete; renewable (sec. 21). Decision on a license request within 6 months of
  filing (sec. 22); objection to an appeals committee within 30 days of the decision (sec. 22A).
  | sources: dentists_ordinance (law only). NBN: after passing both parts and making aliyah, a
  temporary license; the permanent license after a full year of work in Israel with it (NBN only;
  not found in the law text read). NBN: specialty recognition through the Dental Scientific Council
  only after the Israeli license; MoIA refunds up to NIS 500 of exam fees within 10 years of aliyah
  (two exams if no MoIA prep course); NIS 4,000 notarization/translation refund (already in
  `moia_license_docs_refund`); moderate-sedation certification for dentists with 10+ sedations in
  the 2 years before aliyah (not used).

## Status per fact (CLAUDE.md rule)

| fact | sources | meets the rule? |
|---|---|---|
| applies_if | law (knesset) + gov_aliyah + nbn + kol_zchut | yes |
| timing | law (residence) + NBN (exam before aliyah) | no: no source gives a time; window is our placement |
| steps | law for exemption, exam, retakes, appeal; NBN only for file opening, portal, format details | no: NBN-only parts; D2 open (D1 resolved law_wins) |
| documents | NBN list; exemption regs for proofs of practice | no: list is NBN only |
| where | nbn + gov_health (form footer) | two publishers agree, but the MoH form was read only in its footer; kept as an open note |
| cost | health fees regs only | no: single publisher |
| notes_if | ordinance (law) for permit / decision time; NBN for one-year rule, A1, specialty, refund | no: single source per claim |

## Conflicts

- **D1 (resolved, law_wins, shown in steps).** Exemption after a failed exam. Exemption regs
  reg. 4(b) (gov_health, Wikisource rev. 2025-05-13): still possible after 5 years of practice since
  the last exam (both parts) or for the written part after passing the practical. NBN dentists page
  (2026-07-01) and licensing-process page (2025-10-19): a failed exam makes the dentist automatically
  ineligible. Law wins; the step names NBN's line.
- **D2 (open).** Practical-exam timing. Exam regs reg. 13(d): within 30 days of notice of passing the
  written part. NBN licensing-process page (2025-10-19) and dentists page: about a month later, and
  it can be taken at a later session. Not a deadline the reader needs; left out of the reader text.
- **D3 (not a conflict, open as single source).** Temporary license: law allows a temporary permit
  of up to 6 months, renewable; NBN says a temporary license comes first and the permanent one after
  a full year of work. Both are shown in notes_if; the one-year rule is NBN only.

## Existing tasks vs these sources

- `work_license_allied_health` (dentist is in its applies_if): its steps say pharmacy and dentistry
  candidates "sit the government licensing exams". That is incomplete for dentists: the exemption
  regs exempt dentists with 5 of the last 7 years of practice abroad (F4). Its summary (MoH license)
  agrees. With `work_license_dentist` in place, dentist could be dropped from its applies_if and title
  (owner's file; not changed here).
- `moia_licensing_exam_prep`: the dentistry voucher (NIS 7,000 / 80%), the online request and the
  10-year window match kz_prep_dentistry as re-read on 2026-12-10 (page still dated 2025-08-13).
  Its first step ("get confirmation from your licensing authority that you are entitled to sit its
  exam") matches Kol Zchut's condition (MoH notice that you must sit the exam). Nothing contradicts.

## Unfetchable / unreadable

- https://www.gov.il/he/pages/licensing-medical-dentistry (and /en/, and the redirect target of the
  old health.gov.il page `dent_license_abroad.aspx`: /he/departments/guides/licensing-medical-dentistry):
  403. Would give the MoH licensing route, documents and translation rules → steps, documents.
- https://www.gov.il/he/service/payment_for_an_examination_in_dentistry: not fetched (gov.il HTML,
  403 expected). Would confirm the fee and payment method → cost.
- https://www.gov.il/en/pages/medical-professions-licensing-arar (appeal process, linked by NBN):
  not fetched (gov.il HTML).
- gov.il BlobFolder PDFs fetched (200, one plain request each) but Hebrew text not extractable
  (font encoding); only English footers read:
  - .../dynamiccollectorresultitem/professions-licensing-files-tourist-statement/.../tourist-statement.pdf
    (affidavit for tourists; PDF dated 2024-06-17, form dated 15/11/2020) → used for `where` only.
  - .../guide/licensing-medical-dentistry/he/subjects_medical-professions-licensing_files_dent_2016.pdf
    (2016, appears to be the exemption regulations as published; same text read on Wikisource).
  - .../guide/licensing-medical-dentistry/he/..._dent_arar_Dentistry.pdf (2020-12-14, exam appeal
    notice from the Dental Health Division).
  - .../policy/dent-time/he/..._dent_time.pdf (2026-09-06, Dental Health Division; per search
    snippet about extra exam time).
  - .../dynamiccollectorresultitem/professions-licensing-files-syl_dent/he/..._syl_dent.pdf (2014
    reading list; stale, not used).
- web.archive.org CDX searches with a regex filter timed out (504); a plain prefix search found no
  dentistry PDFs beyond the tourist statement.
- Wikisource API rate-limited once (retried after a pause).
- No IMAP dentistry page was found; no Hebrew Kol Zchut page on dentist licensing itself was found.

## Sources

- dentists_ordinance: https://he.wikisource.org/wiki/%D7%A4%D7%A7%D7%95%D7%93%D7%AA_%D7%A8%D7%95%D7%A4%D7%90%D7%99_%D7%94%D7%A9%D7%99%D7%A0%D7%99%D7%99%D7%9D | Dentists Ordinance [New Version] 1979 | publisher: knesset | kind: law | lang: he | last_updated: 2026-03-09 (Wikisource revision) | fetched: 2026-12-10 | translation: none | cache: ws_1.txt
- dentists_exam_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%A8%D7%95%D7%A4%D7%90%D7%99_%D7%94%D7%A9%D7%99%D7%A0%D7%99%D7%99%D7%9D_(%D7%91%D7%97%D7%99%D7%A0%D7%AA_%D7%A8%D7%99%D7%A9%D7%95%D7%99) | Dentists Regulations (licensing exam) 1992 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-05-13 | fetched: 2026-12-10 | translation: none | cache: ws_2.txt
- dentists_exam_exemption_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%A8%D7%95%D7%A4%D7%90%D7%99_%D7%94%D7%A9%D7%99%D7%A0%D7%99%D7%99%D7%9D_(%D7%AA%D7%A0%D7%90%D7%99%D7%9D_%D7%9C%D7%9E%D7%AA%D7%9F_%D7%A4%D7%98%D7%95%D7%A8_%D7%9E%D7%97%D7%95%D7%91%D7%AA_%D7%91%D7%97%D7%99%D7%A0%D7%94) | Dentists Regulations (exemption conditions) 2016 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-05-13 | fetched: 2026-12-10 | translation: none | cache: ws_3.txt
- health_fees_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%90%D7%92%D7%A8%D7%95%D7%AA_%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA | Health Fees Regulations 1989 | publisher: gov_health | kind: law | lang: he | last_updated: 2026-08-12 (amounts marked as of March 2026) | fetched: 2026-12-10 | translation: none | cache: ws_6.txt (fee orders: ws_4.txt exam fee order, rev. 2025-12-25; ws_5.txt license fee order, rev. 2025-12-25; not cited separately)
- moh_tourist_statement: https://www.gov.il/BlobFolder/dynamiccollectorresultitem/professions-licensing-files-tourist-statement/he/subjects_medical-professions-licensing_files_tourist-statement.pdf | MoH affidavit for exam candidates as tourists | publisher: gov_health | kind: official | lang: he | last_updated: 2024-06-17 (PDF metadata) | fetched: 2026-12-10 | translation: none | cache: gov_tourist_statement.pdf/.txt | notes: only the English footer is readable
- gov_aliyah_regulated_professions: https://www.gov.il/he/pages/regulated_professions | publisher: gov_aliyah | kind: official | lang: he | last_updated: 2026-10-19 | fetched: 2026-12-10 (owner's browser read, docs/research/gov-il-pass-4.md)
- nbn_dentists: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/dentists-2/ | Dentists | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-01 | fetched: 2026-12-10 | translation: none | cache: nbn_dentists-2.txt
- nbn_dentists_licensing_process: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/licensing-process/ | Licensing Process (dentists) | publisher: nbn | kind: organization | lang: en | last_updated: 2025-10-19 | fetched: 2026-12-10 | translation: none | cache: nbn_licensing-process.txt
- nbn_dentists_checklist: https://www.nbn.org.il/wp-content/uploads/2025/06/Document-Checklist_Dentists.pdf | Required Documents - Dentistry | publisher: nbn | kind: organization | lang: en | last_updated: 2025-06-17 (PDF metadata) | fetched: 2026-12-10 | translation: none | cache: nbn_dentist_checklist.txt
- kz_prep_dentistry: https://www.kolzchut.org.il/he/%D7%A7%D7%95%D7%A8%D7%A1_%D7%94%D7%9B%D7%A0%D7%94_%D7%9C%D7%A2%D7%95%D7%9C%D7%99%D7%9D_%D7%9C%D7%A7%D7%A8%D7%90%D7%AA_%D7%91%D7%97%D7%99%D7%A0%D7%AA_%D7%94%D7%A8%D7%99%D7%A9%D7%95%D7%99_%D7%94%D7%9E%D7%9E%D7%A9%D7%9C%D7%AA%D7%99%D7%AA_%D7%91%D7%A8%D7%A4%D7%95%D7%90%D7%AA_%D7%A9%D7%99%D7%A0%D7%99%D7%99%D7%9D | prep course for the dentistry licensing exam | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-13 | fetched: 2026-12-10 (re-read) | translation: an Arabic version exists (kolzchut.org.il/ar/...) | cache: kz_prep_dentistry.txt
- Read, not cited in the task: Kol Zchut "online information on licensing in various professions on the MoIA site" (last updated 2026-07-27; cache kz_moia_licensing_info.txt): says only that MoIA runs a free multilingual licensing-information site.

## Owner decisions needed

1. Whether to remove `dentist` from `work_license_allied_health` (title, applies_if, the pharmacy and
   dentistry step) now that a dentist task exists; otherwise a dentist sees two license tasks, one
   of which omits the exemption.
2. Whether the NBN-only statement that the permanent license follows one year on a temporary license
   should stay in the reader text (now shown with NBN named and "ask the ministry").
