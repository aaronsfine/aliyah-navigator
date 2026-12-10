# V1 verification: psychologists and social workers

Fetched 2026-12-10 (earlier sources 2026-12-09). Tasks: `work_license_psychologist`,
`work_license_social_worker`. Paraphrased notes only; fetched text is in `.fetch-cache/v1-psy/`.

Result: both tasks stay `unverified`. The timing window is our placement in both (no source gives
one), and each has other single-source facts listed below.

## work_license_psychologist

| Fact | Sources | Meets the rule? | Missing |
|---|---|---|---|
| applies_if: Israeli citizen or resident with an MA+ in psychology, Israeli or found equivalent by the registration committee; extra studies within 3 years if slightly short | psychologists_law (sec. 15), moh_psy_abroad_conditions_he (criteria: MA+ in psychology following a BA in psychology; extra studies only if the shortfall is up to 30%), moh_psy_abroad_conditions_en (2024: a BA alone never qualifies), nbn_psychology_licensing | Yes: law + Hebrew official + 2 other publishers agree | - |
| timing: start up to a year before aliyah; window ends at arrival | nbn_psychology_licensing only (a recommendation) | No | A second publisher; no source gives a window. The law registers only citizens or residents, so registration itself is after aliyah. The window is our placement. |
| steps 1 (BA + MA in psychology; extra studies within 3 years) | psychologists_law sec. 15(3); MoH criteria PDFs (he 2021, en 2024); nbn | Yes | - |
| steps 2 (document list) | nbn only | No (soft fact, but NBN is an English organization page) | A Hebrew official list: the MoH guide page `https://www.gov.il/he/pages/licensing-medical-psychology` answers 403 (plain and fetch-rendered), no archive snapshot |
| steps 3 (good-standing letter sent directly by the board) | nbn only | No | Same as step 2 |
| steps 4 (apply to the registration committee; it checks the degree itself, so apply before an equivalence decision) | gov_aliyah_regulated_professions (Hebrew official, 2026-10-19); law sec. 15(2) and the MoH criteria (the committee examines foreign degrees) | Yes | - |
| documents (doc_foreign_degree_verified_copies, doc_foreign_license_good_standing) | nbn only | No | Hebrew official or law source |
| where: MoH, Psychologists' Registration Committee | psychologists_law (secs. 12-15: the committee registers; the Council advises), moh_psy_abroad_conditions_he (letterhead and text: registration committee, National Psychology Unit), nbn (contact the registration committee; documents to the MoH licensing department) | Yes, after the conflict below (resolved, law wins) | - |
| notes_if: only a specialist psychologist may give psychotherapy; BA holders only under supervision | psychologists_law secs. 9(b), 2(b) | No (hard fact, one publisher) | A second publisher. NBN's licensing and specialist pages do not say this; the 2015 MoH practice procedure (circular 36287215) lists who may practice without registration but says nothing on psychotherapy or BA holders |

Wording changed to match the sources:
- Step 1 now says a BA and an MA (or higher), both in psychology (MoH criteria 1(c) and the 2024
  English clarification; NBN says the same).
- Step 4 and `where`: "Psychologists' Council" changed to "Psychologists' Registration Committee"
  (law secs. 13-15, MoH PDFs, NBN). `where` discloses that one Ministry of Aliyah page names the
  Council.
- notes_if: the law limits psychologists ("a psychologist may not give psychotherapy unless a
  specialist"); it does not bar everyone else, and NBN says psychotherapy is not itself a licensed
  profession. Text now says "As a psychologist, you may give psychotherapy only once you are
  registered as a specialist."

Other observations (not used as facts):
- The Hebrew criteria PDF (2021-04-12) gives the committee's address in Tel Aviv; the English one
  (2024-04-02) gives 39 Yirmiyahu St, Jerusalem, as does NBN for mailing. The task shows no address.
- The English PDF is newer and adds points the Hebrew lacks: APA or CPA accreditation as an
  alternative to Ministry of Education recognition criteria, 36 annual hours under the old format,
  and that a BA alone never qualifies.
- NBN mentions reimbursement of up to NIS 4,000 for notary/translation costs (covered by the
  Ministry of Aliyah refund task, not here).

## work_license_social_worker

| Fact | Sources | Meets the rule? | Missing |
|---|---|---|---|
| applies_if: may not work before registration; foreign degree counts if the minister recognizes it, or the foreign diploma allows work/registration there | social_workers_law secs. 3, 9; molsa_sw_registration (archive of the gov.il service page: graduates in Israel and abroad may practice only once registered; foreign degree if the minister recognized the program after consulting the council); nbn_social_work | Yes | - |
| timing: 0-365 days after arrival | none | No | No source gives a window. molsa_sw_registration: olim may email documents before aliyah for an in-principle approval; registration after an Israeli ID and the originals. Owner decision whether the window should start before arrival. |
| steps 1 (application, criminal-record consent, fieldwork form per placement) | molsa_sw_registration; sw_registration_regs reg. 1 (form 1, form 2 consent); nbn | Yes | - |
| steps 2 (documents to bring) | molsa_sw_registration (ID with addendum or passport with visa; oleh certificate; diploma, course list, fieldwork places and hours, official curriculum, CV; notarized copies and translations; English needs no translation; foreign criminal record if not in Israel for 7 years); sw_registration_regs reg. 1 (degree original or copy, ID or passport copy); nbn | Mostly. The "about 850 hours" figure is NBN only (open note) | A second source for 850 hours |
| steps 3 (processing time) | nbn (2-4 weeks known universities, about 4 months others) vs molsa_sw_registration (several months for foreign graduates; longer if the program is not yet recognized) | No: conflict, not settled by law text (open note) | Law text or a current official page |
| documents (doc_foreign_degree_verified_copies) | molsa_sw_registration, sw_registration_regs, nbn | Yes | - |
| cost: NIS 303 | sw_registration_regs reg. 8 (NIS 303, amounts as of May 2026, indexed every May 1) vs molsa_sw_registration and nbn (NIS 280) | Yes, resolved (law wins), disclosed in `cost` | - |

Wording changed to match the sources:
- Step 1: added the fieldwork form for each placement (registration page).
- Step 2: added the oleh certificate, the official curriculum, a CV, the rule for non-English
  documents (notarized Hebrew translation) and the foreign criminal-record certificate for those
  not living in Israel in the past 7 years (registration page). "A copy of your diploma notarized
  in Israel" became "copies must be notarized": the registration page asks for a notary's
  signature but does not say an Israeli one.
- Cost: NIS 280 became NIS 303, updated every May, with a note that some pages still show NIS 280.

## New sources

| id | URL | Publisher | Kind | Lang | Last updated | Fetched |
|---|---|---|---|---|---|---|
| moh_psy_abroad_conditions_he | https://www.gov.il/BlobFolder/guide/licensing-medical-psychology/he/subjects_medical-professions-licensing_files_Psyc_abroad.pdf | gov_health | official | he | 2021-04-12 | 2026-12-10 (single plain request; other language: the EN PDF below) |
| moh_psy_abroad_conditions_en | https://www.gov.il/BlobFolder/guide/licensing-medical-psychology/en/subjects_medical-professions-licensing_files_Psyc-conditions-for-registration-of-overseas-students_abroad_EN.pdf | gov_health | official | en | 2024-04-02 | 2026-12-10 |
| sw_registration_regs | https://he.wikisource.org/wiki/תקנות_העובדים_הסוציאליים_(כללים_בדבר_דרכי_רישום_בפנקס_העובדים_הסוציאליים) | gov_welfare | law | he | 2026-05-27 (Wikisource edit; amounts as of May 2026) | 2026-12-10 |
| molsa_sw_registration | https://web.archive.org/web/20260314042209/https://www.gov.il/he/service/registration-of-social-workers-new (archived_from https://www.gov.il/he/service/registration-of-social-workers-new) | gov_welfare | official | he | 2026-03-14 (snapshot; page says updated 2025-10-19) | 2026-12-10 |

Re-read (fetched date moved to 2026-12-10): psychologists_law (last edit 2026-10-22),
social_workers_law (2026-03-09), nbn_psychology_licensing (2026-06-29).

Read but not used: MoH circular 36287215 (2015-06-15, "practice exclusivity procedure",
https://www.gov.il/BlobFolder/policy/36287215-psyc/he/files_circulars_psyc_36287215_psyc.pdf;
old, not on these facts); NBN "Recognition as a Specialist" page (no date; specialist recognition
through the Psychologists' Council after registration, not about psychotherapy); Psychologists
(Registration Details) Regulations on Wikisource (register fields only).

## Conflicts

- PSY-WHERE: who registers psychologists. Law secs. 13-15, MoH criteria PDFs and NBN: the
  registration committee. Ministry of Aliyah regulated-professions page (2026-10-19, as read in
  gov-il-pass-2): the Psychologists' Council. Law wins; resolved in the task.
- SW-FEE: registration fee. Regulations reg. 8 (amounts as of May 2026): NIS 303. gov.il service
  page (archive 2026-03-14, page updated 2025-10-19) and NBN (2026-05-12): NIS 280. Law wins;
  resolved in the task. Web search snippets suggest the live gov.il page now shows NIS 303 (not
  fetched; 403).
- SW-TIME: processing time for foreign graduates. NBN (2026-05-12): 2-4 weeks for well-known
  universities, about 4 months for others. gov.il service page (2025-10-19): several months, longer
  if the program is not yet recognized. No law text; left open.

## Unfetchable

- https://www.gov.il/he/pages/licensing-medical-psychology (the old /departments/guides/ URL
  redirects here): 403 in plain fetch and fetch-rendered; no archive snapshot. Would upgrade
  `work_license_psychologist` steps 2-3 and documents.
- https://www.gov.il/he/service/registration-of-social-workers-new: 403 live (plain and
  fetch-rendered); read from the 2026-03-14 archive snapshot instead.
- web.archive.org CDX has no snapshots of the MoH psychology guide's BlobFolder files.
