# V1 verification: physicians and nurses

Fetched 2026-12-10 (today's date for this pass). Covers `work_license_physician` and
`work_license_nurse`. Rule applied: CLAUDE.md "Content and verification rules". Both tasks stay
`unverified`; this file says, per fact, what backs it and what is missing.

Publishers: regulations made by the Minister of Health are counted as `gov_health`, so the nursing
circular and the nursing regulations are one publisher (as the physicians' exemption regulations
already were). NBN and IMAP pages are one publisher (`nbn`).

## Sources read in this pass

| id | URL | publisher | kind | lang | last updated | fetched | used for |
|---|---|---|---|---|---|---|---|
| physicians_ordinance | https://he.wikisource.org/wiki/%D7%A4%D7%A7%D7%95%D7%93%D7%AA_%D7%94%D7%A8%D7%95%D7%A4%D7%90%D7%99%D7%9D | knesset | law | he | 2026-03-09 | 2026-12-10 (re-read) | physician |
| physicians_exam_exemption_regs | https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%A8%D7%95%D7%A4%D7%90%D7%99%D7%9D_(%D7%AA%D7%A0%D7%90%D7%99%D7%9D_%D7%9C%D7%9E%D7%AA%D7%9F_%D7%A4%D7%98%D7%95%D7%A8_%D7%9E%D7%97%D7%95%D7%91%D7%AA_%D7%91%D7%97%D7%99%D7%A0%D7%94) | gov_health | law | he | 2025-05-13 | 2026-12-10 (re-read) | physician |
| nbn_physicians_exam | https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/physician/physicians-exam/ | nbn | organization | en | 2024-11-22 (kept; the page itself now shows no date) | 2026-12-10 (re-read) | physician |
| nbn_limited_permits | https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/physician/limited-permits/ | nbn | organization | en | 2024-01-17 | 2026-12-10 (re-read) | physician |
| **nbn_imap_medical_licensing** (new) | https://www.imap.org.il/licensing-process/medical-licensing/ | nbn | organization | en | none shown | 2026-12-10 | physician |
| **nbn_imap_physician_checklist** (new) | https://www.imap.org.il/wp-content/uploads/2026/05/Document-Checklist_Physicians_Digital.pdf | nbn | organization | en | 2026-05-20 (PDF metadata; upload folder 2026/05) | 2026-12-10 | physician |
| moh_circular_251_2026 | https://www.gov.il/BlobFolder/policy/nd251-2026/he/files_circulars_nd_nd251-2026.pdf | gov_health | law (procedure) | he | 2026-03-22 | 2026-12-10 (re-read; single plain request) | nurse |
| **nursing_hospital_regs** (new) | https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%91%D7%A8%D7%99%D7%90%D7%95%D7%AA_%D7%94%D7%A2%D7%9D_(%D7%A2%D7%95%D7%A1%D7%A7%D7%99%D7%9D_%D7%91%D7%A1%D7%99%D7%A2%D7%95%D7%93_%D7%91%D7%91%D7%AA%D7%99_%D7%97%D7%95%D7%9C%D7%99%D7%9D) | gov_health | law | he | 2026-02-19 (Wikisource edit) | 2026-12-10 | nurse |
| nbn_nursing | https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/nurse/ | nbn | organization | en | 2026-08-12 | 2026-12-10 (re-read) | both |
| nbn_nursing_exam_prereqs | https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/licensing-exam/ | nbn | organization | en | 2026-03-25 | 2026-12-10 (re-read) | nurse |
| nbn_nursing_checklist | https://www.imap.org.il/wp-content/uploads/2025/11/Document-Checklist_Nursing-19-11-25.pdf | nbn | organization | en | 2025-11-19 | 2026-12-09 (not re-read) | both |

No other-language version was found for any of them.

Read but not used:
- Kol Zchut, preparation course for olim before the medicine licensing exam (he; last updated
  2025-08-13): about the Ministry of Aliyah course only; it sends readers to the Ministry of Health
  licensing division for licensing conditions and gives no address, documents or timing.
- Ministry of Aliyah user manual for employers of oleh doctors (gov.il BlobFolder
  `service/aliyah-for-healthcare/fr/aliyah-for-healthcare-user-manual.pdf`, Feb. 2026, fetched with
  a single plain request): about employment subsidies, not licensing.
- Knesset Health Committee protocol 284 (2024-12-29, fs.knesset.gov.il 25_ptv_5449092.doc): about
  the four allied health professions, not doctors or nurses.
- No Hebrew Kol Zchut page on licensing of doctors or nurses was found (site-restricted searches).

## work_license_physician

| fact | what it says | sources | meets the rule? | missing |
|---|---|---|---|---|
| applies_if | olim; a license needs good character, recognized studies and internship, the exam unless exempt, citizenship or permanent residence, basic Hebrew | Ordinance sec. 4 (law, knesset); exemption regs (law); NBN exam, limited-permit and IMAP pages | yes: law + NBN agree | nothing |
| timing | file can be opened before aliyah (IMAP recommends 1-2 years before; can also be done after); permanent license after aliyah | permanent license after aliyah: Ordinance sec. 4 (citizenship or permanent residence) + IMAP; before aliyah: IMAP only | no | a second publisher for "before aliyah" (a Ministry of Health page); the -365..365 window is our placement, no source gives a time |
| steps: studies and staj | recognized diploma and internship; USMLE Step 1 + 2 CK counts as the pre-staj exam | Ordinance 4(b)(2); regs reg. 4 | yes (law) | |
| steps: exemption | four routes, any one enough (reg. 2(a)(1)-(4)): specialist title approved without exams; foreign specialist title approved without an exam condition; 10 years of clinical practice with 6 months' supervised work in Israel and positive evaluations; USMLE Step 1 + 2 CK; no exemption after failing the exam | regs reg. 2, 5; NBN agrees on USMLE | yes (law) | |
| steps: file opening | professional-status portal, questionnaire, certified copies by registered mail, email or a MedEx event, no originals; good standing sent directly by the board | IMAP page and checklist (nbn) | no | law text or a Hebrew official / Kol Zchut page (Ministry of Health pages are 403) |
| steps: translation | check with the ministry | conflict C2 (both nbn) | no | a Ministry of Health or law source for the translation rule |
| steps: temporary permit | up to a year, renewable | Ordinance sec. 19 | yes (law) | |
| documents | degree copies, good standing | IMAP page and checklist, NBN nursing page | no | any law, Hebrew official or Hebrew Kol Zchut source |
| where | Ministry of Health, licensing division, 39 Yirmiyahu St., Jerusalem (IMAP: P.O.B. 1176, 9101002) | IMAP page, IMAP checklist, NBN nursing page (all nbn) | no | a second publisher, e.g. the gov.il limited-permit or licensing pages (403) |
| notes_if | non-residents only a limited permit, e.g. invited by a hospital | Ordinance sec. 19A; NBN limited permits | yes: law + NBN agree | nothing |

Changes: step 2 rewritten (see P1); step 3 now says "by registered mail, by email, in person, or at an IMAP
MedEx event" (the current IMAP page; "in person" was not on it). The `nbn_imap_licensing` source
(https://www.imap.org.il/licensing-process/) is now only a hub page with none of these facts, so this
task cites the sub-page `nbn_imap_medical_licensing` instead. Three other files still cite the hub
page under the old id: `doc_foreign_degree_verified_copies`, `doc_foreign_license_good_standing`,
`moia_license_docs_refund` (not changed here).

## work_license_nurse

| fact | what it says | sources | meets the rule? | missing |
|---|---|---|---|---|
| applies_if | olim, 18+, oleh certificate, matriculation, nursing studies, 10-year / 18-month conditions | circular 251/2026 (procedure); nursing regs reg. 5 (18+, citizen or resident, basic Hebrew): both gov_health | no: one publisher | a non-Ministry-of-Health source (e.g. Kol Zchut) stating the conditions; NBN states none of them. Also whether ezrach oleh and katin chozer count (circular: citizens with aliyah status under Ministry of Aliyah rules) |
| timing | apply within 10 years of end of studies or last nursing work; can open file before aliyah | circular only; "before aliyah" NBN only | no | a second publisher for each; window is our placement. NBN's 10-year figure is the exam-fee refund from the aliyah date, a different rule |
| steps: conditions, 10-year limit, exam | | circular (procedure) | yes (procedure text) | |
| steps: extra courses | the Chief Nurse may require special exams, internship or training | regs reg. 11; NBN | yes (law) | |
| steps: certified copies | | regs reg. 12; NBN | yes (law) | |
| steps: portal before aliyah; short health-system course | | NBN only | no | law, Hebrew official or Hebrew Kol Zchut source |
| steps: full-year condition | | conflict C3, resolved law_wins (circular shown) | resolved | |
| documents | degree copies, good standing, experience letters, oleh certificate | regs reg. 12 (training documents, proof of citizenship or residence); circular (employer letter, oleh certificate); NBN page and checklist | partly | the foreign license / good-standing letter rests on NBN only |
| notes_if | exam languages; Hebrew proof within 3 years; temporary permit until then; retake if not proven; accepted proofs | languages and 3 years: circular + NBN agree; retake: circular only; proofs: resolved law_wins | no | a second publisher for "sit the exam again" (NBN only says the temporary license lasts up to 3 years) |

No reader-visible text changed in the nurse task.

## Conflicts

- **P1, corrected in review (2026-12-10): not a conflict.** The pass first read USMLE as one joint condition of the 10-year route. In the cached regulation, USMLE is item (4) of reg. 2(a), at the same level as items (1)-(3), and any one item is enough; the 6 months and the evaluations belong to item (3) only. NBN is right.
- **C2 (unchanged, still open).** Translation for Ministry of Health files: IMAP medical-licensing page
  (nbn, undated, fetched 2026-12-10) says documents not in Hebrew or English are translated into
  Hebrew and notarized; NBN "Physicians Exam" (re-read 2026-12-10) and the Ministry questionnaire in
  the NBN nursing checklist say documents not in Hebrew or Arabic are translated into Hebrew by a
  qualified translator (in Israel). Same publisher; no Ministry of Health text read. The NBN nursing
  page adds a third reading for nurses (submissions in Hebrew or English if the originals are in
  English); not used in the nurse task.
- **C3 (unchanged, resolved law_wins).** Nursing full-year condition and Hebrew proof list; re-read,
  both sides still say the same. The circular's appendix lists six proofs; the sixth (a pre-aliyah
  medical Hebrew course, level Gimel or above, score 70+) is now in the note's value.

## Unfetchable

- gov.il HTML pages answer 403 to a plain fetch; per docs/research/README.md rule 6 they are not
  tried headless, and their archive snapshots are empty shells:
  - https://www.gov.il/he/service/limited-permit (limited permit for non-resident doctors; would
    give a second publisher for `where` and the documents) → work_license_physician
  - https://www.gov.il/he/service/licensing-medical-my-portal (professional-status portal) →
    work_license_physician, work_license_nurse (steps, before aliyah)
  - https://www.gov.il/he/departments/dynamiccollectors/medical-professions-licensing-files
    (licensing division file index) → work_license_physician (translation rule, C2)
  - pages already listed in docs/research/work.md (medicine-licensing landing page, nursing_unit).
- web.archive.org CDX for gov.il/BlobFolder/service/aliyah-for-healthcare/: no captures since 2025.
- WebFetch cannot reach web.archive.org; CDX queries were made with curl.
- https://hymc.org.il/_Uploads/dbsAttachedFiles/moh-recognition(1).pdf: a 2019 Ministry of Health
  notice on recognition of foreign medical schools, hosted by a hospital; text not extractable here
  and too old to use. Not used.
