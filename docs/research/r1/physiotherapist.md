# Physiotherapists: Ministry of Health license (R1)

Fetched 2026-12-10. Researcher: R1 physiotherapist agent. Draft task:
`content/tasks/work/work_license_physiotherapist.yaml` (unverified).

Fetched text is in `.fetch-cache/r1-physio/` (gitignored): `law_2008.txt`,
`regs_practical_training.txt`, `regs_exam_procedures.txt`, `regs_exam_subjects.txt`, `regs_fees.txt`,
`health_fees_regs.txt`, `order_temp_cert.txt` (Wikisource wikitext via the MediaWiki API);
`tourist.pdf`, `arar.pdf`, `moe_therapist_olim.pdf`, `knesset_mmm_19535.pdf` (read as PDFs; the
Hebrew text does not extract with pdftotext, so they were read page by page);
`nbn_physio_application.doc` / `.txt`; NBN pages as `www.nbn.org.il_*.html` / `.txt`.

## Summary

Physiotherapy is one of the professions under the Regulation of Health Professions Law 2008 (shared
with occupational therapy, speech therapy, dietetics and others). To work as a physiotherapist an
oleh needs a Ministry of Health professional certificate (teudat miktzoa). The law asks for an
adult, an Israeli citizen or resident, a recognized physiotherapy degree, practical training
(960 hours, waived for people licensed abroad with a year of work there), and a pass in the
government exam. The exam can be taken before aliyah, as a tourist. What is specific to physiotherapy:
960 training hours, its own exam subjects, its own exam application form, and no Hebrew-knowledge
condition (that applies only to speech therapists, physician fellows and clinical criminologists).

## Facts

Source ids are those used in the YAML.

- F1 [applies_if] A health-professions certificate goes to a person who is an adult, an Israeli
  citizen or resident, meets the profession's education, practical-training and exam conditions, has
  not been found unfit, and has no conviction or pending charge that makes them unworthy (law sec. 8).
  | sources: law_health_professions. Agreement: the licensing requirement for physiotherapists is
  also stated by moe_therapist_olim (gov_education, he), knesset_mmm_paramedical (he) and NBN
  (nbn_allied_health_license). Meets the hard-fact rule (law + other publishers).
- F2 [applies_if] Physiotherapy conditions (law, first schedule item 2): a first degree in
  physiotherapy, or a foreign second degree in physiotherapy that the Ministry's director recognizes
  as equivalent to a first degree; practical training for the period set in regulations; and passing
  the exams the director sets. Certificate name: physiotherapist certificate. The title
  "physiotherapist" is reserved for certificate holders (third schedule; sec. 4). | sources:
  law_health_professions; knesset_mmm_paramedical (degree + government exam + certificate; notes that
  practical training is also needed); nbn_allied_health_license (exam after internship and approved
  education).
- F3 [steps] A foreign degree counts only if the institution is recognized under its own country's
  law and the director recognizes the institution, the degree and the applicant's whole course of
  study, comparing level, curriculum, volume and length with Israeli degrees; the director may
  require extra study, practical training or exams as a condition (law sec. 11). | sources:
  law_health_professions (single law source). NBN adds that the Ministry does not currently
  recognize online degrees (nbn_allied_required_docs, single source).
- F4 [steps] Practical training in physiotherapy is 960 hours (practical-training regs, reg. 2(2)),
  in a recognized institution, at 20-40 hours a week. | sources: regs_practical_training;
  nbn_allied_required_docs (960 hours). Agree. Meets the rule (law + NBN).
- F5 [steps] Exemption from practical training: a person with a foreign degree who holds the license
  needed to practice in the country where they worked, with at least one year of work experience
  there in an institution the director recognizes (reg. 7(b)). | sources: regs_practical_training;
  nbn_allied_required_docs (more than one year of work: no internship certificate needed; send
  employment verification, license and good-standing letter instead). Agree.
- F6 [steps] Exam subjects for physiotherapy: evaluation and treatment of musculoskeletal,
  neurological and cardiorespiratory problems; measurement and diagnostic tools; clinical reasoning;
  building and carrying out a treatment plan; treating people of all ages (exam-subject regs, reg. 3).
  | sources: regs_exam_subjects (single source; law text, so it satisfies the soft-fact rule).
- F7 [steps] Exam procedure (exam-procedure regs): written multiple-choice exam (reg. 10), held twice a
  year at least five months apart (reg. 5(a)); date, place and last day to apply published on the
  Ministry's site at least 90 days before (reg. 5(b)); apply in writing at least 60 days before the
  exam, and the Ministry confirms eligibility at least 30 days before (reg. 3); pass mark 60% (reg. 13);
  results within 45 days (reg. 14); a failed candidate may retake at another sitting (reg. 15).
  | sources: regs_exam_procedures; nbn_allied_health_license (twice a year, 100 multiple-choice
  questions, pass mark 60; the 100 questions is NBN only); moh_physio_exam_form (choose first or
  second sitting of the year).
- F8 [steps] Exam languages: Hebrew, Arabic, English, French, Russian or Spanish; another language
  only in exceptional cases; a non-Hebrew exam must be requested in writing at least 60 days before
  (reg. 4(a)-(b)). The Ministry's physiotherapy exam form lists the same six languages and says
  translation and accommodation (e.g. extra time) requests are due 60 days before the exam.
  | sources: regs_exam_procedures; moh_physio_exam_form. See conflict K1 (NBN lists three).
- F9 [steps] The exam can be taken as a tourist. The Ministry's affidavit (dated 2020-11-15) says the
  law requires citizenship or residence for the certificate, but the Ministry's director-general
  allowed foreign professionals to sit the government exams as tourists; a pass is then valid for
  3 years only, and if the candidate has no citizenship or residence by then they must pass again; the
  signed affidavit must reach the Ministry at least 30 days before the exam. | sources:
  moh_tourist_affidavit; nbn_allied_health_license (possible as a tourist with the affidavit, which
  NBN says must be signed by an Israeli lawyer; the lawyer is NBN only, the affidavit form itself has
  only a signature line; the 3-year validity and 30-day return are Ministry only).
- F10 [notes_if] Hebrew: the law's basic-Hebrew condition applies only to speech therapists, physician
  fellows and clinical criminologists (law sec. 8(6); exam-procedure reg. 4(c)), so physiotherapists
  do not need to prove Hebrew for the certificate. | sources: law_health_professions,
  regs_exam_procedures (two publishers: knesset + gov_health). NBN's Hebrew-knowledge page discusses
  only speech therapists (consistent).
- F11 [steps] Appeals on the exam: a candidate scoring 50-59 may appeal (reg. 16B(a); appeal procedure
  2.2). Review of the exam: request within 14 days of the results notice (reg. 16A(b)) vs register for
  the appeal day within 7 days of the results text message (procedure 2.3) (conflict K2). Appeal
  within 10 days of the review (reg. 16B(b); procedure 2.11, by email, in Hebrew, Word file);
  decision within 60 days (reg. 16B(e); procedure 3.3). | sources: regs_exam_procedures;
  moh_exam_appeal_procedure (same publisher, gov_health; the appeal procedure is dated 2019-09-03).
  NBN links to the Ministry's appeal page (unfetchable).
- F12 [steps] A decision refusing or conditioning the certificate can be challenged by a reasoned
  written objection to the profession's objections committee within 30 days (extendable 30 more for
  special reasons); the committee decides within 60 days (law sec. 12A). | sources:
  law_health_professions (single, law). Not used in the YAML (kept short).
- F13 [cost] Fees under the health-professions fee regulations: one for each exam sitting (incl.
  retakes) and one for the certificate application, with proof of payment attached to the application
  (fees regs 2-3); the amounts in the Health Fees Regulations, second schedule item 25: exam 422 NIS,
  certificate application 417 NIS, noted on Wikisource as updated to March 2026; amounts change every
  1 March with the consumer price index (reg. 2). | sources: regs_health_professions_fees,
  health_fees_regs (one publisher, gov_health). Single publisher: hard fact not met. Figure becomes
  stale on 2027-03-01.
- F14 [documents] NBN's list (OT/PT/speech/dietitian, same for all): 2 passport photos; Teudat Zehut
  copy with sefach (or passport copy if applying before aliyah); final diploma or completion
  certificate; certificate of study dates; internship certificate with hours (or, after more than a
  year of work, employment verification, license and good-standing letter); work-experience letters
  with dates; valid license; letter of good standing from the licensing board (sent directly to the
  Ministry, or in its sealed envelope, then no translation or notarization); the Ministry's
  health-professions questionnaire (with the name in Hebrew letters and an Israeli address and mobile
  number); the exam application form; name-change documents. Documents marked as needing verification:
  apostille after notarization (recommended), an Israeli notary, or a consulate certified copy; two
  copies of each; keep originals. Some documents are valid one year from issue. | sources:
  nbn_allied_required_docs (single publisher; English organization page). Soft fact not met.
- F15 [where] Ministry of Health, Division of Medical Professions licensing, 39 Yirmiyahu St.,
  Jerusalem (mail to P.O.B. 1176, Jerusalem 9101002 on the Ministry's forms; NBN gives
  Yermiyahu 39, Jerusalem 9446724 for registered mail of all licensing documents); call center *5400.
  | sources: moh_tourist_affidavit, moh_exam_appeal_procedure, moh_physio_exam_form (gov_health,
  Hebrew official), nbn_therapy_main (NBN; also gives 972-8-6241010 from abroad and hours). Meets the
  hard-fact rule. The two postal codes are a street code and a P.O. box code, not a conflict.
- F16 [timing] No source gives a time. Before aliyah: tourist exam (F9) and NBN's note that a
  pre-aliyah applicant sends a passport copy instead of the Teudat Zehut (F14). After aliyah: the
  certificate needs citizenship or residence (F1). The Ministry of Education guide for olim therapists
  recommends starting on arrival and applying to the Ministry of Health in parallel with degree
  recognition (moe_therapist_olim). Window -365..365 days is our placement.
- F17 [context] The Ministry of Education guide says therapists in the school system (physiotherapy,
  speech therapy, OT) need a recognized degree and the Ministry of Health certificate, and describes
  its own Hebrew course and two-year courses for school therapists. | source: moe_therapist_olim
  (undated; it still sends degree evaluation to the Ministry of Education, which NBN says has moved to
  the Ministry of Aliyah). Not in the YAML; relevant to a possible school-therapist task.
- F18 [context] NBN: olim within 7 years of aliyah get extra exam time on showing the Teudat Oleh on
  exam day (nbn_allied_required_docs, single source; under the speech-therapy heading but worded
  generally). Not in the YAML; gap.
- F19 [context] Ministry of Aliyah refunds (translation/notarization up to 4,000 NIS; exam refund) are
  on nbn_allied_health_license; they belong to `moia_license_docs_refund` / `moia_licensing_exam_prep`,
  not this task.

## Conflicts

- K1 (exam languages): regs_exam_procedures reg. 4(a) (law, he, Wikisource rev. 2025-09-29) and
  moh_physio_exam_form: Hebrew, Arabic, English, French, Russian, Spanish. nbn_allied_health_license
  (2026-02-23): currently Hebrew, English and Spanish, other languages may be available. Law wins;
  the YAML shows the six (resolved, law_wins, shown in steps). NBN's list may reflect which
  translations are actually prepared; the content owner may want to say "ask which are offered".
- K2 (deadline to ask for the exam review before an appeal): regs_exam_procedures reg. 16A(b): within
  14 days of the results notice; moh_exam_appeal_procedure 2.3 (2019): register for the appeal day
  within 7 days of the results text message. Same publisher (gov_health); the regulation is law text,
  but by the conservative deadline rule the YAML shows 7 days with the 14 noted. Open.

## Gaps

- How to open the licensing file for physiotherapy (portal or mail), processing time, whether a
  temporary certificate is given while waiting, and translation rules: on the Ministry's guide pages
  only (unfetchable). NBN mentions requesting a "temporary license" after the Teudat Zehut is
  submitted, but no law text found gives a temporary certificate for this case (sec. 12(b) is only for
  someone entitled to a degree not yet awarded).
- Which institutions abroad the director recognizes for the 1-year-experience exemption.
- Whether the 100-question format and the exam dates are current (NBN only; Ministry pages
  unfetchable).
- Kol Zchut: no Hebrew page on health-professions licensing for physiotherapists was found (direct
  titles 404; web search found only treatment-rights pages).

## Unfetchable / dead

- https://www.gov.il/he/departments/guides/licensing-medical-physiotherapy (and `?chapterIndex=1..4`,
  English `/en/Departments/Guides/licensing-medical-physiotherapy`): plain fetch 301 then 403;
  `npm run fetch-rendered` 403; web.archive.org copies from 2025-01 are 403 captures. Would upgrade
  steps, documents, timing (file opening, deadlines, translations).
- https://www.gov.il/he/Departments/General/medical-professions-licensing-arar (exam appeals page):
  not tried beyond the BlobFolder PDF, which loaded (moh_exam_appeal_procedure).
- https://www.gov.il/en/departments/topics/dietitians-licensing/govil-landing-page (NBN's link for the
  exam forms): gov.il HTML, not tried.
- No web.archive.org CDX entries for `www.gov.il/BlobFolder/guide/licensing-medical-physiotherapy/`.

## work_license_allied_health vs these sources (physiotherapy)

- "internship completed" before the exam: incomplete for physiotherapists licensed abroad with a year
  of work there, who are exempt from practical training (regs_practical_training reg. 7(b);
  nbn_allied_required_docs).
- Exam languages "Hebrew, English or Spanish": regulations and the Ministry form list six (K1).
- Tourist affidavit "signed before an Israeli lawyer": NBN only; the Ministry's affidavit form doesn't
  say so, and it adds a 3-year validity for a pass and a 30-day return deadline.
- Twice a year, multiple choice, pass mark 60, candidate in Israel: consistent.

## Sources

- law_health_professions: https://he.wikisource.org/wiki/%D7%97%D7%95%D7%A7_%D7%94%D7%A1%D7%93%D7%A8%D7%AA_%D7%94%D7%A2%D7%99%D7%A1%D7%95%D7%A7_%D7%91%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%95%D7%AA_%D7%94%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA | Regulation of Health Professions Law 2008 (secs. 4, 8, 11, 12A, schedules 1 and 3) | publisher: knesset | kind: law | lang: he | last_updated: 2026-03-09 (Wikisource revision) | fetched: 2026-12-10 | translation: none
- regs_practical_training: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A1%D7%93%D7%A8%D7%AA_%D7%94%D7%A2%D7%99%D7%A1%D7%95%D7%A7_%D7%91%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%95%D7%AA_%D7%94%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA_(%D7%94%D7%9B%D7%A9%D7%A8%D7%94_%D7%9E%D7%A2%D7%A9%D7%99%D7%AA) | practical-training regulations 2009 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-07-28 | fetched: 2026-12-10
- regs_exam_procedures: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A1%D7%93%D7%A8%D7%AA_%D7%94%D7%A2%D7%99%D7%A1%D7%95%D7%A7_%D7%91%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%95%D7%AA_%D7%94%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA_(%D7%A1%D7%93%D7%A8%D7%99_%D7%91%D7%97%D7%99%D7%A0%D7%95%D7%AA) | exam-procedure regulations 2009 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-09-29 | fetched: 2026-12-10
- regs_exam_subjects: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A1%D7%93%D7%A8%D7%AA_%D7%94%D7%A2%D7%99%D7%A1%D7%95%D7%A7_%D7%91%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%95%D7%AA_%D7%94%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA_(%D7%A0%D7%95%D7%A9%D7%90%D7%99_%D7%91%D7%97%D7%99%D7%A0%D7%95%D7%AA) | exam-subject regulations 2009 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-07-17 | fetched: 2026-12-10
- regs_health_professions_fees: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A1%D7%93%D7%A8%D7%AA_%D7%94%D7%A2%D7%99%D7%A1%D7%95%D7%A7_%D7%91%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%95%D7%AA_%D7%94%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA_(%D7%90%D7%92%D7%A8%D7%95%D7%AA) | fee regulations 2017 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-05-13 | fetched: 2026-12-10
- health_fees_regs: https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%90%D7%92%D7%A8%D7%95%D7%AA_%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA | Health Fees Regulations 1989, second schedule item 25 (amounts as of March 2026) | publisher: gov_health | kind: law | lang: he | last_updated: 2026-08-12 | fetched: 2026-12-10
- moh_tourist_affidavit: https://www.gov.il/BlobFolder/dynamiccollectorresultitem/professions-licensing-files-tourist-statement/he/subjects_medical-professions-licensing_files_tourist-statement.pdf | affidavit for sitting the government exams as a tourist | publisher: gov_health | kind: official | lang: he | last_updated: 2020-11-15 (date on the letter) | fetched: 2026-12-10 (direct; loaded)
- moh_exam_appeal_procedure: https://www.gov.il/BlobFolder/policy/arar/he/subjects_medical-professions-licensing_files_arar_100822.pdf | procedure for appealing government exam results (incl. physiotherapy) | publisher: gov_health | kind: law (procedure) | lang: he | last_updated: 2019-09-03 | fetched: 2026-12-10 (direct)
- moh_physio_exam_form: https://www.nbn.org.il/wp-content/uploads/2023/11/subjects_medical-professions-licensing_forms_a2624_bakasha_phis.doc | Ministry of Health form, application to sit the government physiotherapy exam (copy hosted by NBN, uploaded 2023-11) | publisher: gov_health | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-10
- nbn_allied_health_license: https://www.nbn.org.il/life-in-israel/employment/professions-index/allied-health-professions/therapy/obtaining-license/ | Obtaining a License | publisher: nbn | kind: organization | lang: en | last_updated: 2026-02-23 | fetched: 2026-12-10
- nbn_allied_required_docs: https://www.nbn.org.il/life-in-israel/employment/professions-index/allied-health-professions/therapy/ot-required-docs/ | Required Documents | publisher: nbn | kind: organization | lang: en | last_updated: 2025-07-16 | fetched: 2026-12-10
- nbn_therapy_main: https://www.nbn.org.il/life-in-israel/employment/professions-index/allied-health-professions/therapy_main/ | Occupational & Physical Therapy / Speech & Audiology / Nutrition | publisher: nbn | kind: organization | lang: en | last_updated: 2026-12-07 | fetched: 2026-12-10
- nbn_hebrew_knowledge (context only): https://www.nbn.org.il/life-in-israel/employment/professions-index/allied-health-professions/therapy/hebrew/ | Hebrew Knowledge | nbn | organization | en | 2026-10-21 | 2026-12-10
- moe_therapist_olim: https://meyda.education.gov.il/files/special/lows/therapist-olim.pdf | absorbing olim therapists from the health professions in the education system (information sheet) | publisher: gov_education | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-10
- knesset_mmm_paramedical: https://fs.knesset.gov.il/globaldocs/MMM/ab06615d-2f41-ec11-813b-00155d0824dc/2_ab06615d-2f41-ec11-813b-00155d0824dc_11_19535.pdf | education requirements for paramedical professions in various countries | publisher: knesset (Knesset Research and Information Center, counted with the Knesset as one publisher; not law) | kind: official | lang: he | last_updated: 2022-11-08 | fetched: 2026-12-10
- Not used: order_temp_cert (2009 order extending temporary certificates to 2011; historical, transitional only).
