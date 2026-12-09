# Work: degrees and regulated professions

Fetched 2026-12-09. Researcher: work (degrees and licensing) agent.

## Summary
An oleh who wants an Israeli employer (especially the public sector) to count a foreign academic
degree has it evaluated ("shkilat to'ar"). Since 1 January 2025 olim apply to the Ministry of Aliyah
and Integration (MoIA); people who made aliyah before that still apply to the Ministry of Education.
Anyone in a regulated profession needs an Israeli licence or registration from the profession's own
authority (Ministry of Health for doctors, nurses, psychologists and other health professions; the
Israel Bar; the Engineers and Architects Registrar; the CPA Council; the Social Workers Registrar;
the Ministry of Education for teachers). Most routes need verified copies of diplomas, transcripts,
licences and experience letters, and many need an Israeli exam and proof of Hebrew. MoIA runs or
funds licensing-exam prep courses for olim within 10 years of aliyah. Employment centres, vouchers
for general retraining, unemployment and self-employment are in aliyah-ministry.md, bituach-leumi.md
and tax.md and are not repeated here.

## Task candidates

### work_degree_evaluation: Have a foreign academic degree evaluated (shkilat to'ar)
- Category: work
- Who it applies to: olim (incl. ezrach oleh and katin chozer, see F2 caveat) with an academic degree
  from outside Israel who need an official equivalence, typically for public-sector rank and pay;
  some employers in the private sector also ask for it (S4).
- Rule sketch: proposed `has_foreign_degree` in {yes, not_sure}; which authority depends on the
  aliyah date: `arrival_date` >= 2025-01-01 → MoIA; earlier → Ministry of Education. Recommended, not
  a deadline.
- Facts:
  - F1 [applies_if] The evaluation exists mainly to set public-sector rank and salary; Israeli degrees
    need no evaluation. | sources: S1, S4, S6 (2017, stale on other points)
  - F2 [applies_if] Olim whose aliyah is on or after 1 January 2025 apply to MoIA; those who made
    aliyah earlier stay with the Ministry of Education. Based on government decision 2104 of
    4 August 2024, sec. 3. The MoIA unit does not serve returning residents. | value: 2025-01-01 |
    sources: S1, S2, S3, S4
  - F3 [where] MoIA: online only, through the MoIA personal area on gov.il. Ministry of Education
    (pre-2025 olim): its own online system on the students portal; public-sector candidates send an
    employer/HR confirmation through a gov.il form. | sources: S1 (both routes), S2 (both links),
    S42 (MoE online system only)
  - F4 [timing] MoIA: decision expected within 45 working days of submission. | value: 45 working
    days | sources: S1 (single source)
  - F5 [documents] Documents must be certified true copies ("neeman lamakor"): by an Israeli lawyer, or
    free of charge by a MoIA absorption adviser. Separate transcripts are needed from every institution
    that contributed credits; anyone who started university after August 2000 must also show a high
    school diploma. | sources: S1; S4 (Ministry of Education official: MoIA absorption coordinators in
    local authorities were authorised to stamp true copies)
  - F6 [documents] Translation: see Conflicts C1. NBN says English documents need no translation for
    the Ministry of Education and that English, Arabic, Ukrainian and Russian are exempt; the Ministry
    of Education official told the Knesset (Jan 2025) that no notarised translation is required for
    English, Russian and Ukrainian; the current Ministry of Education teachers page still says a Hebrew
    translation signed by an Israeli notary is needed, with free help from MoIA. | sources: S1, S4, S2
  - F7 [notes_if] Online degrees: the Ministry of Health does not recognise online degrees in medical
    or paramedical fields; professional doctorates (e.g. DPT, OTD) are treated as master's degrees by
    the Ministry of Education. | sources: S1, S21 (both nbn: single publisher)
  - F8 [steps] Appeal (Ministry of Education route): appeal a rejection within 45 days through the
    online system, with reasons and documents; decision within 90 days (may be extended); missing
    documents must be supplied within 30 days; decision is final, then Labour Court. In force from
    19 March 2025. | value: 45 days to appeal | sources: S5 (procedure text; single source)
- Agreement: F2 agreed by nbn, gov_education, knesset (three publishers). F3 nbn + gov_education. F5
  nbn + knesset (partly). F4, F7, F8 single source.
- Problems: the MoIA service page and FAQ (gov.il) are unfetchable, so the MoIA document list, fees
  and the 45-day figure cannot be confirmed. Knesset protocols (Jan 2025) report a backlog of about
  10,600 pending Ministry of Education requests and waits of about 18 months; content should not
  promise a time for pre-2025 olim. Whether ezrach oleh / katin chozer count as "olim" for the MoIA
  unit is not stated in any fetched source (they are olim under MoIA rules generally, S7 sec. 5.1).

### moia_licensing_exam_prep: MoIA prep course for a professional licensing exam
- Category: work
- Who it applies to: olim who studied a regulated profession abroad and have been told by the
  licensing authority that they must sit the Israeli licensing exam.
- Rule sketch: proposed `regulated_profession` in {physician, dentist, pharmacist, veterinarian,
  accountant, lawyer}; within 10 years of `arrival_date`; age at least 17 at request.
- Facts:
  - F1 [applies_if] Eligible: oleh, ezrach oleh, katin chozer and child of oleh, if 17+ when applying
    and 15+ when they got oleh status. Returning residents only for ministry-organised prep courses,
    not the voucher. | sources: S7 sec. 5.1 (procedure text)
  - F2 [timing] Window: up to 10 years from receiving oleh status; approval for a course only once in
    that period. | value: 10 years | sources: S7 sec. 5.2-5.3, S10, S11, S12, S13, S14
  - F3 [applies_if] Acceptance to a licensing prep course depends on the licensing authority confirming
    that the person is entitled to sit its exam. | sources: S7 sec. 7.3.4, S10, S11, S12
  - F4 [steps] Ask the employment coordinator at the local MoIA branch for a referral and to check
    living-cost and travel support during the course; dentistry vouchers can also be requested online
    in the personal area. | sources: S10, S11, S12, S13, S14 (all kol_zchut)
  - F5 [notes_if] Courses exist for general medicine, CPA, pharmacy, Israeli law (Dinei Yisrael),
    veterinary medicine and dentistry. Medicine and pharmacy: twice a year, about 6 months, in a
    hospital, free; an internal exam score of 70+ adds a 10-point "protective grade" to the government
    exam (medicine). CPA and law: twice a year in the Tel Aviv area, first sub-course free, then NIS 2
    per study hour; opening depends on enrolment. | sources: S15 (list), S10, S11, S12, S13
  - F6 [cost] Dentistry: a voucher for a theory or practical prep course, up to NIS 7,000 and at most
    80% of the cost. The same cap appears in the procedure for vouchers in general. | value: NIS 7,000 /
    80% | sources: S14, S7 sec. 8.2.1
- Agreement: F1-F3 procedure text (gov_aliyah, 20.12.2023) + kol_zchut (2025-08). F5 kol_zchut only.
- Problems: S7 is dated 20.12.2023; Kol Zchut cites gov.il pages (employment_courses) that are
  unfetchable. NBN (S18, S21, S34) adds that MoIA refunds a licensing-exam fee up to NIS 500 within 10
  years of aliyah (two exams if no MoIA prep course was taken), and that olim may get the full cost of
  Dinei Yisrael exams refunded: nbn only.

### moia_license_docs_refund: Claim MoIA refund for notarising/translating licensing documents
- Category: work
- Who it applies to: olim below retirement age who paid an Israeli notary or consulate to verify or
  translate documents for an Israeli professional licence.
- Rule sketch: `regulated_profession` != none; after aliyah; `age` below retirement age.
- Facts:
  - F1 [cost] Refund up to NIS 4,000, only after aliyah, for costs up to 2 years before aliyah, Israeli
    notary or consulate fees only (apostille and foreign notary fees are not refunded), with receipts.
    | value: NIS 4,000 | sources: S19, S21, S27, S34, S43 (all nbn)
  - F2 [where] Local MoIA branch. | sources: S21, S19
  - F3 [applies_if] MoIA lists "participation in funding notarised translations for professional
    licensing" as a benefit. | sources: S15 (title and link only; linked PDF is dead)
- Agreement: single publisher (nbn) for every figure; kol_zchut only confirms the benefit exists.
- Problems: the MoIA PDF (358.pdf) is dead. Keep `unverified`.

### work_license_physician: Get an Israeli medical licence (physicians)
- Category: work
- Who it applies to: olim with a foreign medical degree who want to practise medicine.
- Rule sketch: `regulated_profession` includes physician. Can start before aliyah.
- Facts:
  - F1 [applies_if] A licence requires: good character, medical education, passing the exams set by the
    Director-General (unless exempt), Israeli citizenship or permanent residence, and basic Hebrew.
    | sources: S16 sec. 4(a) (law), S20 (citizen/resident)
  - F2 [applies_if] Foreign medical education counts if the university and diploma are recognised and a
    recognised internship (staj) was completed. | sources: S16 sec. 4(b)(2), S19
  - F3 [applies_if] Exam exemptions for doctors from abroad: specialist title approved without exams or
    foreign specialist title meeting conditions; 10 years of clinical practice plus 6 months' supervised
    work in Israel and positive clinical evaluation; or passing USMLE Step 1 and Step 2 CK. | sources:
    S17 reg. 2 (regulation), S18 (USMLE)
  - F4 [applies_if] Graduates without a foreign internship who want to do staj in Israel: USMLE Step 1
    + Step 2 CK count as the pre-staj exam. Failing the Israeli exam removes the exemption. | sources:
    S17 reg. 4-5, S18
  - F5 [steps] Open a file with the Ministry of Health licensing division (online "professional
    status" portal), fill the health-professions questionnaire, send verified copies by registered
    mail or in person; the good-standing letter must come directly from the foreign medical board;
    permanent licence issued after aliyah. A temporary permit (up to 1 year, renewable) may be issued
    while the process runs. | sources: S19, S16 sec. 19 (temporary permit)
  - F6 [where] Ministry of Health, 39 Yirmiyahu St., Jerusalem. | sources: S19, S21
  - F7 [notes_if] Non-residents can only get a limited permit, e.g. invited by a hospital. | sources:
    S16 sec. 19A, S20
- Agreement: F1-F4 law/regulation + nbn. F5 nbn + law (temporary permit only). F6 nbn only.
- Problems: translation rule conflicts (C2). MoH licensing pages are unfetchable. NBN exam page is
  from 2024-11.

### work_license_nurse: Get recognised and licensed as a nurse
- Category: work
- Who it applies to: olim (registered or practical nurses) who studied nursing abroad.
- Rule sketch: `regulated_profession` includes nurse. Time window from end of studies/work, not from
  aliyah.
- Facts:
  - F1 [applies_if] Under a 2-year temporary provision (April 2026 to 1.4.2028): age 18+, Israeli
    citizen with oleh certificate, matriculation (or recognised equivalent or degree), completed nursing
    studies, and either nursing studies finished within the last 10 years or at least 18 consecutive
    months' work as a nurse abroad within the last 10 years (employer letter). | value: 10 years /
    18 months | sources: S23 (MoH circular 251/2026; single source for the window)
  - F2 [timing] Apply to the Nursing Administration for professional recognition within 10 years of
    finishing nursing studies or 10 years of last working as a nurse abroad; later requests are not
    examined, and lapsed files cannot be reopened. Eligibility to sit the exam is also time-limited.
    | value: 10 years | sources: S23
  - F3 [steps] Open a file and upload documents in the MoH professional-status portal (possible before
    aliyah), and also send verified copies; the Nursing Administration may require extra courses;
    after approval, a short course on the Israeli health system (law, health system, emergencies) and
    then the government licensing exam. | sources: S21, S22, S24
  - F4 [notes_if] The exam can be taken in Hebrew, Arabic, English, Russian, French or Spanish. If not
    taken in Hebrew, Hebrew must be proven within 3 years of passing; until then a temporary permit;
    otherwise the exam must be retaken. Accepted proofs include ulpan level Gimel with 70+, MoIA/MoE
    medical Hebrew course with 65+, YAEL/YAELNET 65+, MoE Hebrew test 65+. | value: 3 years | sources:
    S23 (procedure), S21 (3 years; slightly different list)
  - F5 [documents] Diplomas, transcripts with hours and course descriptions, nursing licence, employer
    letters on letterhead, ID/oleh certificate (passport if pre-aliyah), name-change proof. | sources:
    S21, S24
- Agreement: F3-F5 nbn + MoH circular (partly). F1-F2 MoH circular only (procedure text, recent).
- Problems: NBN (2026-08) does not mention the 10-year window; NBN says the permanent licence needs a
  year of full-time work after a temporary licence (S21), which the circular does not say. See C3.
  Circular 252/2026 (also fetched) covers non-new-immigrant Israelis who studied abroad (5-year window);
  future-work note only.

### work_license_allied_health: Licence for other health professions (OT, physio, speech, dietitian, pharmacist, dentist)
- Category: work
- Who it applies to: olim in health professions licensed by the Ministry of Health.
- Rule sketch: `regulated_profession` in {allied_health, pharmacist, dentist}.
- Facts:
  - F1 [steps] OT, physiotherapy, speech therapy and dietetics: education approved, internship
    completed, then an exam twice a year (100 multiple-choice questions, pass mark 60; Hebrew, English,
    Spanish); candidate must be in Israel; can be taken as a tourist with an affidavit signed before an
    Israeli lawyer. | sources: S26 (single source)
  - F2 [applies_if] Licensing authorities: MoH for doctors, dentists, nurses and paramedical
    professions; Ministry of Agriculture for vets. | sources: S7 appendix 2
  - F3 [notes_if] Pharmacy and dentistry olim sit government licensing exams; MoIA prep courses exist
    (see moia_licensing_exam_prep). Recognised dental prep course providers are listed. | sources: S13,
    S14
- Agreement: mostly single source.
- Problems: MoH guide pages (gov.il) unfetchable. Content should be generic with TODOs per profession.

### work_license_psychologist: Register as a psychologist (Pinkas HaPsychologim)
- Category: work
- Who it applies to: olim with a psychology degree who want to practise.
- Rule sketch: `regulated_profession` includes psychologist.
- Facts:
  - F1 [applies_if] Registration is open to an Israeli citizen or resident with an Israeli MA (or
    higher) in psychology, a foreign degree the registration committee finds equivalent, or a foreign
    MA+ found slightly short, provided the extra studies set by the committee are finished within
    3 years. | value: 3 years | sources: S28 sec. 15 (law), S27
  - F2 [notes_if] Only a specialist psychologist may give psychotherapy; foreign BA holders may work
    only under supervision. | sources: S28 sec. 2, 9
  - F3 [documents] MoH questionnaire, ID (passport pre-aliyah), passport photos, BA and MA/PhD
    diplomas, detailed transcripts with hours/credits, syllabi, CV, good-standing letter sent directly
    by the licensing board, confirmation the doctorate was in a school of psychology. | sources: S27
  - F4 [timing] NBN suggests starting up to a year before aliyah (recommendation). | sources: S27
- Agreement: F1-F2 law + nbn. F3-F4 nbn only.
- Problems: MoH psychology pages unfetchable.

### work_license_social_worker: Register as a social worker
- Category: work
- Who it applies to: olim with a social work degree.
- Rule sketch: `regulated_profession` includes social_worker.
- Facts:
  - F1 [applies_if] Eligible: a foreign social work degree, or a foreign diploma that allows the holder
    to work or register as a social worker in that country, where the minister recognises the
    institution and degree. | sources: S29 sec. 9 (law), S43
  - F2 [cost] Registration fee NIS 280 (fees change). | value: NIS 280 | sources: S43 (single source)
  - F3 [documents] Application and criminal-record consent, ID with addendum (or passport + visa),
    proof of about 850 hours of fieldwork, diploma copy notarised in Israel, transcripts (English needs
    no translation). | sources: S43
  - F4 [timing] About 2-4 weeks for known universities, about 4 months for unknown ones. | sources: S43
  - F5 [notes_if] One cannot work as a social worker before registration. | sources: S43, S29 (register)
- Agreement: F1 law + nbn; rest nbn only.
- Problems: gov.il service page unfetchable; MOLSA page linked by NBN is dead.

### work_license_lawyer: Qualify for the Israel Bar
- Category: work
- Who it applies to: olim with a foreign law degree or foreign licence.
- Rule sketch: `regulated_profession` includes lawyer.
- Facts:
  - F1 [applies_if] Foreign legal education counts if the foreign institution is recognised by a
    Ministry of Justice-appointed official, or if licensed abroad with at least 2 years' practice.
    | sources: S30 sec. 25 (law, amended 2024), S31, S34 (see C4 on who recognises the degree)
  - F2 [steps] Dinei Yisrael exams: with under 2 years' practice, pass legal Hebrew and 6 of 8 law
    exams before starting the internship; with 2+ years, legal Hebrew first, the rest during internship.
    Exams twice a year. | sources: S31, S34, S30 sec. 37A
  - F3 [timing] Internship: 12 months; with 2+ years' foreign practice the Bar may shorten it to no
    less than 6 months. | value: 12 months | sources: S30 sec. 35, S34
  - F4 [applies_if] Final bar exam exemption: licensed abroad with 5+ years as lawyer/judge (or 7+ years
    recognised practice), with a condition of starting the internship within 10 years of aliyah.
    | value: 10 years from aliyah | sources: S30 sec. 38(a) (law), S34 (5 years only)
  - F5 [notes_if] Exam adjustments for olim who made aliyah within 7 years before the exam: extra time
    and a non-legal paper dictionary; request with form and a copy of the oleh certificate before
    registration closes. | value: 7 years | sources: S9, S32
- Agreement: F2-F3 law + Bar + nbn. F4 conflict/gap (C5). F5 kol_zchut + Bar.
- Problems: see C4, C5.

### work_license_engineer_architect: Register (and later license) as an engineer or architect
- Category: work
- Who it applies to: olim with an engineering or architecture degree.
- Rule sketch: `regulated_profession` in {engineer, architect}.
- Facts:
  - F1 [applies_if] Registration needs a degree from a foreign academic institution recognised by the
    minister. | sources: S35 sec. 9(a)(2B), S38
  - F2 [timing] Licence: after 3 years' registration and 36 months' experience; up to 2 years of
    foreign experience can count, but 1 full year must be in Israel. | value: 2 years abroad / 1 year in
    Israel | sources: S36 (registrar procedure 22.10.23), S37, S35 sec. 11, S38
  - F3 [applies_if] Licensing exam required for structural civil engineering, architecture,
    landscape architecture and chemical engineering. | sources: S36
  - F4 [documents] Notarised diploma copy, registrar questionnaire, fee, ID or oleh certificate,
    transcripts recommended. | sources: S38 (2023; stale), S36 (ID and documents for licensing)
- Agreement: F2 procedure + law + nbn. F1 law + nbn. F3 procedure only.
- Problems: NBN says foreign experience counts only if applying within one year of aliyah (C6).

### work_license_cpa: Get an Israeli CPA licence
- Category: work
- Who it applies to: olim accountants (CPAs or degree holders).
- Rule sketch: `regulated_profession` includes accountant.
- Facts:
  - F1 [applies_if] Licence requires: adult, passed exams (or exempted), at least 2 years' internship
    in Israel or abroad. | sources: S40 sec. 4 (law), S41
  - F2 [steps] Open a file at the CPA Council, request exam exemptions, register and sit remaining
    exams, then internship. | sources: S41, S11
  - F3 [cost] Exemption requests NIS 105 each, max NIS 735, waived for CPAs with 2 years' experience.
    | sources: S41 (single source)
  - F4 [notes_if] Adjusted exam conditions for eligible olim. | sources: S11
- Agreement: F1 law + nbn. F2 nbn + kol_zchut. F3 single.
- Problems: internship length C7.

### work_teaching_license: Get a teaching licence (Morim Olim)
- Category: work
- Who it applies to: olim teachers.
- Rule sketch: `regulated_profession` includes teacher.
- Facts:
  - F1 [applies_if] Teaching in Israel needs a recognised academic degree and a recognised teaching
    certificate/licence. A recognised degree that includes subject-teaching certification counts as
    both. | sources: S2, S6, S45
  - F2 [steps] (1) Meet the Ministry of Education district counsellor for immigrant teachers (bring
    ID/oleh certificate and all education documents); (2) degree evaluation (MoIA for aliyah from
    1.1.2025, otherwise MoE; see work_degree_evaluation) and recognition of the teaching certificate by
    the MoE committee; (3) the first year teaching at least a third of a position is an integration
    year counted as internship (mentor, 30-hour workshop, evaluation, Hebrew); (4) teaching licence.
    Part can be started online before aliyah. | sources: S2 (2026-27 page), S6 (2017), S45
  - F3 [documents] Teaching-certificate recognition: request form, oleh certificate, teaching
    certificate/licence, signed transcript of the teaching studies, official proof of teaching
    seniority, degree equivalence confirmation. | sources: S2, S6
  - F4 [notes_if] The committee recognises the certificate if it is recognised where studied; without a
    recognised certificate the teacher is referred to a college to complete it; without a degree, to
    complete one. | sources: S2, S6
  - F5 [notes_if] 120-hour Hebrew course in the integration year unless exempt (Israeli bagrut, Hebrew
    courses at a recognised foreign academic institution, pass at ulpan level Dalet, or pass in YAEL).
    | value: 120 hours | sources: S2, S6
  - F6 [notes_if] Foreign teaching seniority counts for salary; employer letters must show dates, hours
    and role, and must be translated into Hebrew. | sources: S2 (translation), S45 (seniority)
  - F7 [notes_if] Schools can get "incremental hours" to help place an oleh teacher: up to 8 hours in
    the first two years, available up to 6 years from aliyah (exceptions possible). | value: 6 years
    from aliyah | sources: S2, S6 (2017 booklet: 8 hours elementary, 6 high school; stale)
- Agreement: F1-F5 gov_education (two documents, one publisher) + nbn (F1, F2). F6 partly. F7
  gov_education only (S2 newer wins over S6).
- Problems: S6 is from 2017; its contacts and figures are stale. NBN says a teacher may start
  without a licence but must get it during the first year (S45); not in MoE text.


## Documents

### doc_foreign_degree_verified_copies: Foreign diplomas and transcripts, verified copies
- Used by: work_degree_evaluation, all work_license_* tasks.
- How to obtain: from the issuing institution; transcripts must list courses with hours/credits (and
  for MoH, course descriptions); one transcript per institution that gave credits. | sources: S1, S19,
  S21, S27
- Verification (apostille_needed): depends on the authority.
  - MoIA degree evaluation: certified true copy by an Israeli lawyer or free by a MoIA absorption
    adviser; apostille not mentioned. | sources: S1, S4
  - Ministry of Health (doctors, nurses, psychologists): three accepted ways: notarised copy plus
    apostille (the apostille goes on the notary's signature), copy notarised by an Israeli notary, or a
    verified copy ("imut he'etek") from an Israeli consulate. Do not send originals. | sources: S19,
    S21, S27 (all nbn); the MoH questionnaire (reproduced in S24) asks for copies authenticated by a
    licensed notary.
  - Israel Bar: originals or copies certified by an Israeli lawyer or consulate. | sources: S31, S34
  - Social workers: diploma copy notarised in Israel. | sources: S43
  - Engineers/architects: notarised copy. | sources: S38 (2023)
  - CPA Council: original licence, or copy certified by an Israeli lawyer, or notarised abroad and
    authenticated by the Israeli consul. | sources: S41
- Translation (translation_needed): see C1 (degree evaluation) and C2 (MoH). Bar: diploma and
  transcript translated into Hebrew by a notary unless in English (then a true copy). Social workers and
  psychologists: English needs no translation. Teachers (MoE): Hebrew translation signed by an Israeli
  notary, free help through MoIA. | sources: S31, S43, S27, S2
- Agreement: per-authority rules (not conflicts). Each authority's rule is mostly single source.

### doc_foreign_license_good_standing: Foreign professional licence and certificate of good standing
- Used by: physician, nurse, psychologist, lawyer, CPA tasks.
- How to obtain: from the foreign licensing board. For MoH (doctors, psychologists) the board must
  send the letter directly to the Ministry of Health; limited validity. | sources: S19, S27
- Apostille/translation: the licence copy is verified as above. | sources: S19, S21
- Agreement: nbn only for "sent directly"; Bar and CPA Council ask for proof of licence (S31, S41).

### doc_professional_experience_letters: Employer letters proving professional experience
- Used by: nurse (18-month rule), lawyer (2/5/7-year rules), CPA (2 years), engineer/architect
  (foreign experience), teacher (seniority), social worker (salary seniority).
- How to obtain: official letter on letterhead, signed, with start/end dates, hours or job percentage
  and a description of the role; self-employed write their own letter (Bar). | sources: S21, S23,
  S34, S41, S36, S2, S43
- Translation: MoE requires Hebrew translation for seniority letters. | sources: S2
- Agreement: consistent across publishers on content.

### doc_israeli_law_degree_recognition: Recognition of a foreign law degree (non-licensed graduates)
- Used by: work_license_lawyer (graduates not licensed abroad or with under 2 years' practice).
- How to obtain: see C4: Bar procedure (2023) says the Hebrew University's foreign-degree unit; the law
  as amended in 2024 gives this to an official appointed by the Justice Minister; gov.il has a service
  "request for recognition of foreign law degrees" (unfetchable). | sources: S31, S30 sec. 25, 25F
- Translation: diploma and transcript into Hebrew by a notary unless in English. | sources: S31

## Questions needed
- `regulated_profession`: multi-select, optional (Skip allowed), not sensitive. "Do you work in a
  profession that needs an Israeli licence?" Options: physician, dentist, pharmacist, nurse,
  allied_health (OT, physiotherapy, speech, dietitian and other MoH professions), psychologist,
  social_worker, lawyer, accountant (CPA), engineer, architect, teacher, veterinarian, other_regulated,
  none. Needed by every work_license_* task, moia_licensing_exam_prep and moia_license_docs_refund.
  The appendix in S7 lists the licensing body for each of these.
- `has_foreign_degree`: single (yes, no, not_sure), optional, not sensitive. "Do you have an academic
  degree from outside Israel?" Needed by work_degree_evaluation; not_sure → "might apply".
- Aliyah date vs arrival date: the MoIA/MoE split (2025-01-01) and the 10-year windows count from the
  date of oleh status, not physical arrival. If `arrival_date` is not the same as the status date for
  ezrach oleh / katin chozer, the content owner should decide whether rules can use `arrival_date`.
- Not proposed: years of foreign experience (lawyer, nurse, engineer rules). Better handled as text in
  the task than as a question.

## Conflicts
- C1 Translation for degree evaluation. A: no translation for English (and Arabic, Ukrainian,
  Russian) documents at the Ministry of Education (nbn S1, last updated 2026-02-02). B: MoE official
  to the Knesset: no notarised translation for English, Russian, Ukrainian (knesset S4, 2025-01-20).
  C: Hebrew translation signed by an Israeli notary required for degree and teaching-certificate
  evaluation (gov_education S2, 2026-27 page; same as the 2017 booklet S6). No law text. The most
  recently updated is S2, but its text looks carried over from 2017 and A and B agree with each other.
  Leave `unverified` and record in docs/content-conflicts.md; for MoIA (post-2025 olim) the rule is
  unknown (service page unfetchable).
- C2 Translation for Ministry of Health files (doctors). A: documents not in Hebrew or English must be
  translated into Hebrew and notarised (nbn/IMAP S19, no date; checklist file dated 2026-05). B:
  documents not in Hebrew or Arabic must be translated into Hebrew by a qualified translator (MoH
  questionnaire reproduced in S24, 2025-11; and nbn S18, 2024-11). Same publisher (nbn) carries both.
  No MoH page fetched. Unresolved; content should say "check with the Ministry of Health".
- C3 Nursing. A: NBN (S21, 2026-08-12): after a temporary licence one must work a full year full-time
  before the permanent licence; exam four times a year including a practical exam for olim with 3+
  years' experience. B: MoH circular 251/2026 (S23, 2026-03-22, procedure text): permanent certificate
  after passing the exam (in Hebrew, or with Hebrew proof); temporary permit only until Hebrew is
  proven; no full-year-work condition; 10-year/18-month eligibility windows NBN does not mention. Hebrew
  proof list differs (NBN accepts Hebrew bagrut 60; circular does not list it). Circular is procedure
  text and wins for the conditions it states.
- C4 Who recognises a foreign law degree. A: Hebrew University foreign-degree unit (Israel Bar S31,
  2023-09-27; nbn S34 "recognised by the HUJI law faculty"). B: an official appointed by the Justice
  Minister, with an appeals committee (Bar Association Law sec. 25(2), 25F, amendment 2024 (תשפ"ד),
  S30). Law wins; the Bar page is probably out of date. The gov.il service "foreign_degrees" (Justice
  Ministry, unfetchable) would confirm the current address.
- C5 Bar exam exemption. A: 5 years' practice abroad exempts from the final exam (nbn S34, 2026-05).
  B: law sec. 38(a): 5 years licensed lawyer/judge, or 7 years' recognised practice, and (at least for
  the last group, possibly for all) the internship must start within 10 years of aliyah (S30). Law
  wins; whether the 10-year condition covers the 5-year group needs a legal reading or the Bar's page.
- C6 Engineers' foreign experience. A: experience abroad counts if the licence application is made
  within one year of aliyah (nbn S38, 2023-05-30). B: up to 2 years of foreign experience can be
  recognised if 1 year is done in Israel, no aliyah-date window (registrar procedure S36, updated
  2023-10-22; booklet S37 2015). B is the newer official procedure and wins; drop the one-year window.
- C7 CPA internship. A: law requires at least 2 years' internship, in Israel or abroad (S40 sec. 4).
  B: NBN: every accountant needs a 6-month internship ("staj") regardless of experience; an interviewee
  says normally 24 months, reducible to 6 for experienced olim (S41, 2025-11). Not necessarily a
  contradiction (foreign years may count toward the 2), but the 6-month figure has no official source.

## Hebrew vs English
- Israel Bar: the English "Foreign Lawyers" page (S33) covers only registering to practise foreign law
  (5 years' practice, ethics exam, insurance); the Hebrew page for olim and Israelis who studied abroad
  (S31) covers full admission. An English reader would miss the olim route.
- NBN (English only) on lawyers omits the 10-year-from-aliyah condition in sec. 38(a) (C5) and still
  names the Hebrew University for degree recognition (C4).
- NBN nursing pages do not mention the 2026 MoH circular windows (C3); NBN civil engineering page
  (2023) has a one-year window the registrar procedure lacks (C6).
- MoE English teacher booklet (S6, 2017) vs current Hebrew MoE page (S2): English is outdated
  (district contacts, degree-evaluation address, incremental hours split, no MoIA route).
- NBN degree-recognition page (S1) and the MoE Hebrew teacher page (S2) agree on the 1.1.2025 split.
- Kol Zchut has no English pages (removed in 2023).

## Unfetchable / dead
gov.il HTML pages (not attempted, per brief), with the tasks they would upgrade:
- https://www.gov.il/he/service/foreign-degree-evaluation-for-new-olim (and /en/) - MoIA degree
  evaluation: documents, translation rule, timing. → work_degree_evaluation
- https://www.gov.il/en/pages/foreign-degree-evaluation-faq → work_degree_evaluation
- Government decision 2104 of 4.8.2024 (gov.il) → work_degree_evaluation (F2)
- https://www.gov.il/he/Departments/faq/regulated_professions and
  https://www.gov.il/en/pages/regulated_professions - MoIA per-profession licensing info →
  all work_license_* tasks
- https://www.gov.il/he/Departments/General/employment_courses and
  https://www.gov.il/he/Departments/General/employment_contact_details → moia_licensing_exam_prep
- https://www.gov.il/en/departments/topics/medicine-licensing/govil-landing-page and
  https://www.gov.il/he/Departments/General/medical-professions-licensing-arar (appeals) →
  work_license_physician, work_license_nurse, work_license_allied_health
- https://www.gov.il/he/departments/Units/nursing_unit → work_license_nurse
- https://www.gov.il/en/Departments/Guides/licensing-medical-occupational-therapy (and
  -physiotherapy, -speech-therapy, -nutrition) → work_license_allied_health
- https://www.gov.il/en/pages/licensing-medical-psychology → work_license_psychologist
- https://www.gov.il/he/service/registration-of-social-workers-new → work_license_social_worker
- https://www.gov.il/he/service/foreign_degrees (law degree recognition) → work_license_lawyer (C4)
- https://www.gov.il/he/service/registration-of-engineers-and-architects,
  https://www.gov.il/he/service/architects-licensing,
  https://www.gov.il/en/departments/general/licensing-for-new-immigrants →
  work_license_engineer_architect
- https://www.gov.il/he/service/register_for_exams_accountants_council → work_license_cpa
- https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents (MoIA personal
  area) → work_degree_evaluation, moia_licensing_exam_prep
Other:
- https://students.education.gov.il/towards-academic-studies/academic-degrees-evaluation: plain fetch
  returned an empty JavaScript shell; `fetch-rendered` worked but the FAQ answers are collapsed and the
  per-degree document lists are on sub-pages not fetched. → work_degree_evaluation (pre-2025 route).
- https://www.gov.il/BlobFolder/generalpage/employment_draft/he/358.pdf (MoIA funding of notarised
  translations, linked from Kol Zchut S15): web.archive.org shows 200 in 2023-06 and 404 in 2024-04;
  no snapshot within 12 months. Dead. → moia_license_docs_refund
- http://www.molsa.gov.il/CommunityInfo/SocialWorkersRegistration/Pages/SocialWorkersAbroadInstitutes.aspx
  (linked from NBN S43): no response. Dead.
- https://www.health.gov.il/English/Services/MedicalAndHealthProfessions/nursing/study/Pages/temporary_permit.aspx
  (linked from NBN S21): redirects to an error page (502). Dead.
- Israel Bar olim page (S31) links the Dinei Yisrael exam list to a local file path on a staff PC
  ("http://file/C:/Users/..."). Broken link on the Bar site.
- Israel Bar "BASIC REQUIREMENTS FOR ADMISSION" (pgId=415123) is only a link to a PDF that was not
  fetched.
Fetched gov.il PDFs with a single plain request (no archive snapshot existed): S7, S23, S25, S36, S37.

## Future work: returning residents
- MoIA prep courses: returning residents get 2 years from status, and only MoIA-organised licensing
  prep courses, not the voucher (S7 sec. 5.1-5.2).
- The MoIA degree-evaluation unit does not serve returning residents (S4).
- Engineers/architects: the oleh experience rules apply to returning residents too (S36).
- Nursing: circular 252/2026 (S25) covers Israelis who studied abroad and are not new olim (shorter,
  5-year window).

## Sources
- S1: https://www.nbn.org.il/life-in-israel/employment/degrees-and-licensing/degree-recognition/ | Degree Recognition | publisher: nbn | kind: organization | lang: en | last_updated: 2026-02-02 (page says; modified 2026-05-12) | fetched: 2026-12-09 | translation: none | notes: clear on the 1.1.2025 split; MoIA details single source
- S2: https://poh.education.gov.il/administrative/teaching-entry/jobs-candidacy-teach/new-immigrants-teach/ | קליטת עולים חדשים להוראה - תשפ"ז | publisher: gov_education | kind: official | lang: he | last_updated: none shown (titled for school year 2026-27) | fetched: 2026-12-09 | translation: none found | notes: old URL poh.education.gov.il/MerhavMinhali/... redirects here
- S3: https://fs.knesset.gov.il/25/Committees/25_ptv_5513832.doc | Aliyah Committee protocol 247, 2025-01-07, waiting times for degree evaluation | publisher: knesset | kind: official | lang: he | last_updated: 2025-01-07 | fetched: 2026-12-09 | translation: none | notes: committee protocol, not law; quotes government decision 2104
- S4: https://fs.knesset.gov.il/25/Committees/25_ptv_5926699.doc | Joint State Control / Aliyah committees protocol, 2025-01-20 | publisher: knesset | kind: official | lang: he | last_updated: 2025-01-20 | fetched: 2026-12-09 | translation: none | notes: same protocol also at 25_ptv_5926678.doc; MoE and MoIA officials' statements
- S5: https://meyda.education.gov.il/files/PortalTalmidim/appeal-proc-div-evaluation-deg.pdf | נוהל ערעור על החלטות הגף להערכת תארים | publisher: gov_education | kind: law (procedure) | lang: he | last_updated: 2025-03-19 | fetched: 2026-12-09 | translation: https://meyda.education.gov.il/files/PortalTalmidim/appeal-proc-div-evaluation-deg-eng.pdf (not fetched) | notes: MoE route only
- S6: https://meyda.education.gov.il/files/staj/MeidaonAcEnglish.pdf | Absorbing New Immigrant Teachers, information booklet | publisher: gov_education | kind: official | lang: en | last_updated: 2017-08-27 (server Last-Modified) | fetched: 2026-12-09 | translation: Hebrew version not found | notes: stale
- S7: https://www.gov.il/BlobFolder/generalpage/employment_draft/he/61161full.pdf | MoIA procedure 6.116, approval of course participation | publisher: gov_aliyah | kind: law (procedure) | lang: he | last_updated: 2023-12-20 (in force) | fetched: 2026-12-09 | translation: none | notes: single plain request; appendix 2 lists licensing bodies per profession
- S8: https://www.kolzchut.org.il/he/מידע_מקוון_על_הליך_קבלת_הרישיון_לעיסוק_במקצועות_שונים_באתר_משרד_העלייה_והקליטה | MoIA online info on licensing | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-27 | fetched: 2026-12-09 | translation: none | notes: pointer only to gov.il regulated_professions
- S9: https://www.kolzchut.org.il/he/התאמות_בבחינות_ההסמכה_של_לשכת_עורכי_הדין_לנבחנים_עולים_חדשים | Bar exam adjustments for new olim | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none
- S10: https://www.kolzchut.org.il/he/קורס_הכנה_לעולים_לקראת_בחינת_הרישוי_הממשלתית_ברפואה_כללית | prep course, general medicine | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-13 | fetched: 2026-12-09 | translation: none
- S11: https://www.kolzchut.org.il/he/קורס_הכנה_לעולים_לקראת_בחינות_מועצת_רואי_החשבון | prep course, CPA exams | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-14 | fetched: 2026-12-09 | translation: none
- S12: https://www.kolzchut.org.il/he/קורס_הכנה_לעולים_לקראת_הבחינות_בדיני_מדינת_ישראל_של_לשכת_עורכי-הדין | prep course, Dinei Yisrael | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-14 | fetched: 2026-12-09 | translation: none
- S13: https://www.kolzchut.org.il/he/קורס_הכנה_לעולים_לקראת_בחינות_הרישוי_הממשלתיות_ברוקחות | prep course, pharmacy | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-14 | fetched: 2026-12-09 | translation: none
- S14: https://www.kolzchut.org.il/he/קורס_הכנה_לעולים_לקראת_בחינת_הרישוי_הממשלתית_ברפואת_שיניים | prep voucher, dentistry | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-13 | fetched: 2026-12-09 | translation: none
- S15: https://www.kolzchut.org.il/he/עולים | Olim portal | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none | notes: lists the six prep courses; links dead 358.pdf
- S16: https://he.wikisource.org/wiki/פקודת_הרופאים | Physicians Ordinance [New Version] 1976, sec. 4, 19, 19A | publisher: knesset | kind: law | lang: he | last_updated: 2026-03-09 (Wikisource edit) | fetched: 2026-12-09 | translation: none
- S17: https://he.wikisource.org/wiki/תקנות_הרופאים_(תנאים_למתן_פטור_מחובת_בחינה) | Physicians Regulations (exemption from exam) 1988 | publisher: gov_health | kind: law | lang: he | last_updated: 2025-05-13 (Wikisource edit; amended 2025) | fetched: 2026-12-09 | translation: none
- S18: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/physician/physicians-exam/ | Physicians Exam | publisher: nbn | kind: organization | lang: en | last_updated: 2024-11-22 (modified) | fetched: 2026-12-09 | translation: none
- S19: https://www.imap.org.il/licensing-process/ | Medical Licensing - IMAP (reached via nbn.org.il/.../medical-licensing/ redirect) | publisher: nbn | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: IMAP is an NBN programme
- S20: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/physician/limited-permits/ | Limited Permits | publisher: nbn | kind: organization | lang: en | last_updated: 2024-01-17 | fetched: 2026-12-09 | translation: none
- S21: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/nurse/ | Nursing | publisher: nbn | kind: organization | lang: en | last_updated: 2026-08-12 | fetched: 2026-12-09 | translation: none
- S22: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/licensing-exam/ | Prerequisites for Taking the Licensing Exam (nursing) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-03-25 | fetched: 2026-12-09 | translation: none
- S23: https://www.gov.il/BlobFolder/policy/nd251-2026/he/files_circulars_nd_nd251-2026.pdf | MoH Nursing Administration circular 251/2026, recognition of olim nurses (temporary provision) | publisher: gov_health | kind: law (procedure) | lang: he | last_updated: 2026-03-22 | fetched: 2026-12-09 | translation: none | notes: single plain request; valid to 1.4.2028
- S24: https://www.imap.org.il/wp-content/uploads/2025/11/Document-Checklist_Nursing-19-11-25.pdf | Nursing document checklist incl. MoH questionnaire | publisher: nbn | kind: organization | lang: en | last_updated: 2025-11-19 (file name) | fetched: 2026-12-09 | translation: none
- S25: https://www.gov.il/BlobFolder/policy/nd252-2026/he/files_circulars_nd_nd252-2026.pdf | MoH circular 252/2026 (non-new-immigrant graduates abroad) | publisher: gov_health | kind: law (procedure) | lang: he | last_updated: 2026 (not read in full) | fetched: 2026-12-09 | translation: none | notes: future-work only
- S26: https://www.nbn.org.il/life-in-israel/employment/professions-index/allied-health-professions/therapy/obtaining-license/ | Obtaining a License (OT, PT, speech, dietitian) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-02-23 | fetched: 2026-12-09 | translation: none
- S27: https://www.nbn.org.il/life-in-israel/employment/professions-index/licensed-medical-professions/psychology/licensing-overview-psy/ | Psychology Licensing Overview | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-29 | fetched: 2026-12-09 | translation: none
- S28: https://he.wikisource.org/wiki/חוק_הפסיכולוגים | Psychologists Law 1977, sec. 2, 9, 15 | publisher: knesset | kind: law | lang: he | last_updated: 2026-10-22 (Wikisource edit) | fetched: 2026-12-09 | translation: none
- S29: https://he.wikisource.org/wiki/חוק_העובדים_הסוציאליים | Social Workers Law 1996, sec. 9-10 | publisher: knesset | kind: law | lang: he | last_updated: 2026-03-09 (Wikisource edit) | fetched: 2026-12-09 | translation: none
- S30: https://he.wikisource.org/wiki/חוק_לשכת_עורכי_הדין | Bar Association Law 1961, sec. 24-25F, 35, 37A, 38 | publisher: knesset | kind: law | lang: he | last_updated: 2026-08-25 (Wikisource edit) | fetched: 2026-12-09 | translation: none
- S31: https://www.israelbar.org.il/article_inner.asp?pgId=448136&catId=4965 | נוהל פתיחת תיק לבוגר משפטים/עורך דין מחו"ל | publisher: israel_bar | kind: official | lang: he | last_updated: 2023-09-27 | fetched: 2026-12-09 | translation: none (English page S33 covers a different route) | notes: index page https://www.israelbar.org.il/article.asp?catid=4965&menu=4
- S32: https://www.israelbar.biz/mitmachim_tochen/bchinot/hatamot_lebchinot/ | התאמות לבחינות | publisher: israel_bar | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: form at http://www.israelbar.org.il/uploadFiles/_7301225CJ5P.pdf (200)
- S33: https://www.israelbar.org.il/english.asp?catid=4698&menu=2 | Foreign Lawyers Registration | publisher: israel_bar | kind: official | lang: en | last_updated: items dated 2020-06-03 to 2023-11-22 | fetched: 2026-12-09 | translation: n/a
- S34: https://www.nbn.org.il/life-in-israel/employment/professions-index/law-government-nonprofit/working-as-a-lawyer-in-israel/ | Working as a Lawyer in Israel | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-17 (modified) | fetched: 2026-12-09 | translation: none
- S35: https://he.wikisource.org/wiki/חוק_המהנדסים_והאדריכלים | Engineers and Architects Law 1958, sec. 8-11B | publisher: knesset | kind: law | lang: he | last_updated: 2026-02-09 (Wikisource edit) | fetched: 2026-12-09 | translation: none
- S36: https://www.gov.il/BlobFolder/servicequestionnaire/architects-licensing/ar/licensing-procedure.pdf | נוהל רישוי (Registrar of Engineers and Architects) | publisher: gov_labor | kind: law (procedure) | lang: he | last_updated: 2023-10-22 | fetched: 2026-12-09 | translation: none | notes: single plain request; the "/ar/" path holds a Hebrew document
- S37: https://www.gov.il/BlobFolder/generalpage/educationalrequirementsarchitects/he/prof-licensure_fromregistrationtolicensing.pdf | מרישום לרישוי (architects' guide) | publisher: gov_labor | kind: official | lang: he | last_updated: 2015-03 | fetched: 2026-12-09 | translation: none | notes: stale; agrees with S36 on 2 years abroad + 1 in Israel
- S38: https://www.nbn.org.il/life-in-israel/employment/professions-index/architecture-design/engineering-civil/ | Civil Engineering | publisher: nbn | kind: organization | lang: en | last_updated: 2023-05-30 | fetched: 2026-12-09 | translation: none | notes: stale
- S39: https://www.nbn.org.il/life-in-israel/employment/professions-index/architecture-design/architecture/ | Architecture | publisher: nbn | kind: organization | lang: en | last_updated: 2026-02-02 (modified) | fetched: 2026-12-09 | translation: none | notes: two-step registration then licence
- S40: https://he.wikisource.org/wiki/חוק_רואי_חשבון | CPA Law 1955, sec. 2A, 4 | publisher: knesset | kind: law | lang: he | last_updated: 2026-01-27 (Wikisource edit) | fetched: 2026-12-09 | translation: none
- S41: https://www.nbn.org.il/life-in-israel/employment/professions-index/accounting-finance/accounting/ | Accounting | publisher: nbn | kind: organization | lang: en | last_updated: 2025-11-23 | fetched: 2026-12-09 | translation: none
- S42: https://students.education.gov.il/towards-academic-studies/academic-degrees-evaluation | הערכת תארים אקדמיים מחו"ל | publisher: gov_education | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (fetch-rendered) | translation: English sub-page academic-degrees-evaluation-2 (not fetched) | notes: links to online system and appeal procedure only
- S43: https://www.nbn.org.il/life-in-israel/employment/professions-index/social-services-mental-health/social-work/ | Social Work | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-12 | fetched: 2026-12-09 | translation: none
- S44: https://www.nbn.org.il/making-aliyah/the-aliyah-process/apostilles-authentication-of-documents/ | Apostilles & Authentication | publisher: nbn | kind: organization | lang: en | last_updated: 2026-09-17 | fetched: 2026-12-09 | translation: none | notes: aliyah documents; academic documents differ (apostille on notary signature, S27)
- S45: https://www.nbn.org.il/life-in-israel/employment/professions-index/teaching-education/teaching/ | Teaching in Elementary and High School | publisher: nbn | kind: organization | lang: en | last_updated: 2024-01-25 (page says; modified 2026-05-12) | fetched: 2026-12-09 | translation: none
