# Education

Fetched 2026-12-09. Researcher: education topic agent.

## Summary
Every child living in Israel aged 3 to 18 falls under the Compulsory Education Law, and public
kindergarten and school are free from age 3 (registration itself costs nothing; schools may
charge capped parent fees). The law gives olim a specific deadline: a child of compulsory age who
arrives as an oleh must be registered with the local education authority (the municipality's
education department) within 30 days of aliyah. Registration is not tied to the January to
February registration season. Once in school, new oleh pupils get at least 6 weekly hours of
Hebrew as a second language, an education fee (sal klita) paid through the school, adapted
Meitzav tests, and bagrut accommodations for 10 years from aliyah or until age 23 (whichever is
later). Olim parents with children under about 3 in a recognised daycare (maon) or family daycare can get
the subsidy at grade 3 without an income test for up to 2 years from aliyah, if both parents
are in a full-time ulpan or registered as job seekers. For higher education, the Student
Authority pays tuition for olim starting within 36 months of status: BA/mechina before age 27,
MA/retraining before 30.

## Task candidates

### edu_register_children_school: Register your children with the municipality's education department
- Category: education
- Who it applies to: olim (incl. ezrach oleh and katin chozer) with children of compulsory age,
  i.e. aged 3 to 17 at the start of the school year (F1, F2). The law applies whatever the
  child's status in the population registry (F1).
- Rule sketch: `children_ages` contains any value in 3..17 (age counted per F2: the age reached
  by 31 December of the school year, so use `age_on` with a 31 December anchor, not arrival).
  Timing: due within 30 days of `arrival_date` (hard deadline, law). Applies to every arrival
  date, not only those in the January to February registration season.
- Facts:
  - F1 [applies_if] Compulsory education covers every "child" (aged 3 to 13 at the start of the
    school year) and "youth" (14 to 17); it is 15 years: 3 of kindergarten (ages 3 to 5) and
    grades 1 to 12. It applies to every child living in Israel regardless of registry status.
    | value: ages 3 to 17 | sources: S5 (law, sec. 1), S1, S2, S3
  - F2 [applies_if] For this law, a person counts as having reached an age at the start of the
    school year if they reach it before 31 December of that school year. | value: age by 31 Dec |
    sources: S5 (sec. 11); S1 and S2 express the same thing as calendar birth-year cohorts
    (e.g. grade 1 for 2026/27 = born 1.1.2020 to 31.12.2020); S27 (NBN, 2022) instead says the
    cut-off follows the Hebrew date 1 Tevet. See Conflicts C1.
  - F3 [timing] A compulsory-age child or youth who came to Israel as an oleh must be registered
    within 30 days of the day of aliyah. A child who moves between local authorities must also be
    registered within 30 days of the move. Either parent may register; then the other is exempt.
    | value: 30 days from aliyah (legal deadline) | sources: S5 (sec. 3(b)(3), 3(b)(4)) only
  - F4 [timing] Outside the season, at least one registration office of every local authority
    must be open at least once a week all year for kindergarten and school registration.
    | sources: S1, S2. Tel Aviv: newcomers and returning residents register through an online
    request to the Education Service Center (S30); Tel Aviv English pages say first-time
    entrants to the city's system register in January, and that someone who just arrived can
    come to the Education Service Center with passports and an arnona bill or rental contract (S29).
  - F5 [steps] Choose the stream (state or state-religious) when registering; placement follows
    the authority's registration zones with priority to the nearest school; parents are told
    the placement before the summer holiday and may ask the authority to change it.
    Most authorities offer online registration, but only for residents already in their system;
    anyone not yet registered with the authority must register in person. | sources: S1, S2, S26
    (NBN: first registration of olim and new residents must be done in person), S29
  - F6 [steps] New oleh pupils are placed in a class by chronological age; an exception may be
    asked only for pupils starting grade 11 or 12, together with parents and pupil.
    | sources: S10 (2025/26 circular; the 2024/25 version S11 allowed it for grade 11 only)
  - F7 [documents] Parent ID with the appendix (sefach) listing the child; arnona bill in the
    parent's name, or a rental contract; a de-registration form from the previous authority if
    moving; single parents: affidavit on address and custody document. Children without an
    Israeli ID may register with a passport or birth certificate; a child with no ID at all is
    placed only after living in Israel over 3 months. | sources: S1, S2. Per organization:
    Tel Aviv (S30) asks for both parents' ID with updated appendix, an arnona bill matching the
    ID address, the de-registration form, details of all children in education, last 2 report
    cards for grade 7 and up, and for renters the contract pages showing parties, a term of at
    least 12 months and signatures (a future contract starting within 3 months is accepted);
    Tel Aviv English (S29) adds the Teudat Oleh (needed for Hebrew help) and grades from the
    school abroad for grades 2 to 6. NBN (S26) says passport numbers are accepted instead of a
    Mispar Zehut and that the rental contract must be for a full year.
  - F8 [cost] Registration is free and no advance fee may be charged; the authority may not
    make registration conditional on unrelated payments (e.g. arnona). | sources: S1, S2, S3,
    S5 (sec. 6: free education in official institutions for those under compulsory education)
  - F9 [where] The local education authority (municipality education department). Tel Aviv:
    Education Service Center (*3013 municipal line per S28 footer), online request form (S30).
    Jerusalem: unfetchable (see Unfetchable).
- Agreement: F1, F8 law + kol_zchut. F3 law only (no second publisher found that states the 30
  days; Kol Zchut and NBN don't mention it). F5, F7 kol_zchut + nbn + tel_aviv_muni (per organization).
- Problems: F3 is single-source (law); it's the strongest fact on this topic but no secondary
  page repeats it. The 30-day rule is our only source for timing; no source says what happens
  if a family arrives without a permanent address.

### edu_register_next_year: Register for the next school year in the winter registration season
- Category: education
- Who it applies to: olim whose children will enter kindergarten (age 3), move up between
  kindergarten levels, or enter grade 1, and whoever arrives before the season; registration
  for kindergarten must be repeated each year (Tel Aviv, S28).
- Rule sketch: `children_ages` (age by 31 Dec of the next school year) in 3..6, or 12/15 for
  secondary transitions; window is a fixed calendar date each year.
- Facts:
  - F1 [timing] Kindergarten and grade-1 registration for 2026/27 ran 19.01.2026 to 08.02.2026;
    each authority publishes places and dates within that period, at least 6 days, 2 of them
    with afternoon hours. | sources: S1, S2 (both updated 2026-01-01), S13 (MoE circular of
    01.01.2026). Tel Aviv EN: January to February for kindergarten and grade 1, assignments in
    June, appeal answers June to July (S29); Tel Aviv EN kindergarten page says January to March (S28).
  - F2 [timing] The 2027/28 (Tashpach) booklets are published (S16, S17), and the kindergarten
    booklet shows dates around 9 and 29 of a month in 2027, but its Hebrew text could not be
    extracted, so the 2027 window is a gap. | sources: S17 (partly unreadable)
    2026-12-24: the Registration Regulations 1959, reg. 5, set the season at 20 days from 1 Shevat of
    the year before. 2026/27 fits (1 Shevat 5786 = 19.01.2026; the circular ends it on 21 Shevat). By
    our own calendar calculation 1 Shevat 5787 = 9 January 2027 and 21 Shevat = 29 January 2027, the
    days visible in the booklet. Not applied yet: open question in docs/blockers.md.
  - F3 [timing] Secondary (grade 7 / grade 10) registration starts a week before Passover in
    the year before; exact days are set by each authority. | sources: S3 (single source)
  - F4 [applies_if] Parents of 3 to 5 year olds who want to keep the child at home or in an
    unrecognised private kindergarten need an exemption from the law. | sources: S1, S16
  - F5 [steps] Parents who did not register on time get a written notice to register within 7
    days; otherwise the authority places the child in the nearest kindergarten. | sources: S1
- Agreement: F1 kol_zchut + gov_education circular + tel_aviv_muni. F3, F5 single source.
- Problems: 2027 dates not readable (stale for anyone using this checklist now); Tel Aviv's two
  English pages disagree on whether the season runs into March (per-municipality page wording,
  not dated).

### edu_ask_register_turning_3: Ask how to register a child who turns 3 only in the coming school year
- Added 2026-12-24 (owner decision on the audit of 2026-12-23).
- Who it applies to: olim with a child who reaches 3 only by 31 December of the coming school year (F2
  above), arriving after the winter season (F1 of edu_register_next_year) and before that year starts.
  Not covered by edu_register_children_school (the 30-day clause, F3, is for a child already of
  compulsory age) nor by a season still to come.
- Facts used: F1, F2, F4, F7, F8 of edu_register_children_school (S1, S5); the season from S1 and S13.
- F1 [steps] After the season too, one registration office of each local authority must be open at least
  once a week all year for kindergarten registration. | sources: Registration Regulations 1959, reg.
  6(c) (https://he.wikisource.org/wiki/תקנות_לימוד_חובה_וחינוך_ממלכתי_(רישום), law, page
  revision 2025-11-30, fetched 2026-12-24); S1
- **Open question:** by when is such a child registered, and does anything differ from a normal late
  registration? No fetched source says. The step gives no date and tells the reader to ask. Would settle it: the Ministry of
  Education's registration circular (S13) or booklet (S16) read in full by a person, or a
  municipality's page on late or mid-year registration.

### edu_hebrew_support_school: Check that your child gets oleh Hebrew hours at school
- Category: education
- Who it applies to: oleh pupils and "ezrach oleh" pupils (born abroad to an Israeli parent and
  otherwise eligible under the Law of Return) within the year windows in F2. Katin chozer is
  covered via the ezrach oleh definition where the definition fits (our reading of S10).
- Rule sketch: `children_ages` 3..17 and `arrival_date` within roughly 1 to 2 calendar years
  (window depends on school level and is set per school year, F2). Informational check with the
  school, not a filing.
- Facts:
  - F1 [steps] Every new oleh pupil must study Hebrew as a second language at least 6 hours a
    week, with a trained teacher, in fixed lessons and with a personal work plan given to pupil
    and parents at the start of the year; hours must not replace subjects like PE, art, math.
    | sources: S10, S11 (procedure), S6 (kol_zchut)
  - F2 [applies_if] Eligibility is set by aliyah date per school year. 2025/26 circular (S10),
    olim not from Ethiopia/Bnei Menashe: early childhood and primary: arrived after 1.1.2025;
    middle school: after 1.1.2024; high school: after 1.1.2024 (new), plus 1 weekly hour for
    those who arrived 1.1.2021 to 31.12.2023. Kol Zchut (S6, updated 2025-08-24) still shows the
    2024/25 dates (after 1.1.2024 / 1.1.2023 / 1.1.2023, veterans 2020 to 2022), which match the
    older circular S11. | sources: S10 vs S6, S11 (see Conflicts C2)
  - F3 [steps] Allocation is automatic for olim if the pupil is correctly recorded at the
    school; for an ezrach oleh pupil the district olim instructor must update the system.
    | sources: S10, S11 (single publisher)
  - F4 [steps] NBN says oleh hours often start only after the autumn holidays and the number
    depends on municipality and school size; some municipalities run a city ulpan for children.
    | sources: S27 (2022)
  - F5 [steps] Extra programs after ulpan eligibility ends (e.g. Yael for grades 1 to 6, run with
    MoIA, 6 weekly hours, olim since 1.1.2019 in groups of at least 5). Ask the school.
    | sources: S10, S6
  - F6 [where] School management; then MoE Olim Pupils Division 073-3931543; MoE public line
    *6552. | sources: S8, S10, S14
- Agreement: F1 gov_education + kol_zchut. F2 conflict (date windows rolled forward).
- Problems: no 2026/27 (Tashpaz) olim circular found; the windows roll every year, so the task
  should not hard-code dates. Mid-year arrivals: S11 said no retroactive allocation after
  30.10.24 (a school-side cut-off; effect on late arrivals unclear).

### edu_sal_klita_school: Education fee (sal klita) for oleh pupils
- Category: education
- Who it applies to: new oleh pupils in primary and secondary school.
- Rule sketch: `children_ages` 6..17 and recent `arrival_date`; informational (paid via school).
- Facts:
  - F1 [steps] Paid automatically through the local authority/school owner to the school, for
    books, equipment, culture basket and trips; the school must tell parents in writing what it
    was used for and parents sign; any balance left after parents already paid goes back to the
    parents. | sources: S10, S15, S7
  - F2 [cost] Amounts depend on aliyah date, level and country of origin. S10 (2025/26) gives
    for Ethiopia/Bnei Menashe olim arriving 1.9.2024 to 31.8.2025: 626 / 907 / 1,125 NIS
    (primary / middle / high); the table for other countries did not come through in our copy.
    Kol Zchut (S7, updated 2025-03-02) gives for olim from other countries arriving 1.9.2023 to
    31.8.2024: 626 / 907 / 1,125 NIS. Pupils arriving during the year from 1 October get a
    pro-rated amount later. | sources: S10, S7
- Agreement: F1 gov_education + kol_zchut. F2 amounts stale/partial.
- Problems: amount table for non-Ethiopian olim for 2025/26 missing; Kol Zchut figures are for
  2023/24 arrivals (stale). Don't show amounts.

### edu_bagrut_accommodations: Bagrut (matriculation) accommodations for oleh pupils
- Category: education
- Who it applies to: pupils in grade 10 and up who were born abroad and made aliyah (or born
  abroad to Israeli parents and came to Israel), within 10 years of aliyah or until age 23,
  whichever is later (12 years / age 25 for olim from Ethiopia). External examinees get the same.
- Rule sketch: `children_ages` 15..17 (or own `age` <= 23 for adults sitting bagrut) and
  `arrival_date` within 10 years; informational.
- Facts:
  - F1 [applies_if] Duration as above. | value: 10 years or age 23, later of the two |
    sources: S12 (MoE standing order, sec. 9.1), S8
  - F2 [applies_if] Three levels by the grade the pupil started in Israel: A (grades 1 to 3),
    B (4 to 8), C (9 to 12). | sources: S8 (single publisher; S12 refers to the levels)
  - F3 [steps] Accommodations include 25% extra time, special oleh question papers in core
    subjects, ignoring spelling errors, questions read aloud, a bilingual dictionary; bonus
    points on regular external exams (10 for level A, 15 for B and C, 10 on English except for
    pupils from English-speaking countries); bilingual papers in Russian, Amharic, English, French,
    Spanish (levels B, C); oral exams at level C. | sources: S8, S12
  - F4 [steps] Applied automatically once the Examinations Division recognises the pupil's
    status in its olim system; complaints to the Olim Pupils Division. | sources: S8, S10
- Agreement: F1, F3 gov_education procedure + kol_zchut. F2 kol_zchut (procedure refers to it).
- Problems: none major; S8 updated 2025-03.

### edu_meitzav_adjustments (fold into edu_hebrew_support_school as a note)
- Category: education
- Facts: new oleh pupils in Israel between 1 and 3 years on 1 January of the test year may take
  Meitzav tests in an adapted class (principal's approval); their scores are excluded from class
  averages. | sources: S9 (single source, updated 2025-09-03)

### edu_special_needs_oleh: Special education for a child diagnosed before aliyah
- Category: education
- Who it applies to: oleh children who had a diagnosis or special-education placement abroad.
- Rule sketch: needs a new question (`child_special_needs`, see Questions); before or right after
  `arrival_date`.
- Facts:
  - F1 [steps] Parents with documents of a disability or special-education study abroad can
    ask the local authority where they will live to schedule an eligibility and placement
    committee; scheduling requires proof of residence; the committee can be held online before
    aliyah if needed. | sources: S10 (single source)
  - F2 [documents] Valid assessments in Hebrew or English; other languages translated and
    certified by a notary. | sources: S10
  - F3 [timing] For new olim without a prior diagnosis, a referral to the committee normally
    comes only from the third year after aliyah, after language and adjustment factors are ruled
    out; exceptions via the district olim instructors. | sources: S10
- Agreement: single source (MoE circular, a procedure text).
- Problems: needs a second publisher.

### edu_daycare_subsidy_olim: Apply for the daycare (maon/mishpachton) subsidy as olim
- Category: family
- Who it applies to: oleh parents with a child in a recognised daycare or family daycare (aged
  under 2 years 9 months on 1 September), who on the opening of the school year are no more than
  2 years from aliyah, if both parents are each in ulpan at least 24 hours a week or registered as
  job seekers (Employment Service or MoIA). Otherwise the normal income-based rules apply.
- Rule sketch: `children_ages` contains 0..2; `arrival_date` within 2 years of 1 September;
  proposed `in_ulpan_or_job_seeker` or derived from `work_situation` not_working (both parents,
  needs `has_partner`).
- Facts:
  - F1 [applies_if] Olim eligibility conditions as above; they get grade 3 regardless of
    income; they may ask for the income test if it gives more. Parents not eligible get grade 12
    (no subsidy). | sources: S19, S18
  - F2 [applies_if] General subsidy conditions: child in a recognised (labour-ministry-symbol)
    framework at least 5 days a week until 16:00; from 2026/27 no subsidy if a parent has not
    settled his status with the IDF (declared draft evader etc.). | sources: S18
  - F3 [steps] Register the child online (Parents Employment Encouragement Division); then
    submit the online subsidy request (national login) for each child; it is mandatory as part
    of registration even if no subsidy is wanted. Oleh status is taken from NII data; if missing,
    attach the Teudat Oleh. Report changes within 30 days. | sources: S18, S19, S20
  - F4 [timing] Registration for 2026/27 was 15.02.2026 to 08.03.2026; for a child entering
    mid-month, subsidy for that month only if entering by the 15th. | sources: S20, S18
  - F5 [cost] Subsidy roughly 400 to 2,500 NIS a month by grade; daycare may charge a
    registration fee up to 133 NIS. | sources: S18, S20
  - F6 [where] Parents Employment Encouragement Division, *3080. | sources: S18, S19
- Agreement: all kol_zchut only; the official support tests (gov.il PDF) and gov.il pages are
  unfetchable.
- Problems: single publisher; needs the support-tests PDF via archive (not found in this run).

### moia_student_authority (additions to aliyah-ministry.md)
- Category: education. Existing task in aliyah-ministry.md; add only:
- Facts:
  - F1 [applies_if] Eligible: olim, children of olim, ezrach oleh, katin chozer accepted to an
    institution recognised by the Authority and living in Israel throughout the studies.
    | sources: S21, S24
  - F2 [timing] Start within 36 months of status, not counting army (incl. up to 1 year keva),
    national service, hesder yeshiva (4 years); NBN also excludes MASA. Naale graduates who became
    olim: within 12 months of finishing the program, and within 36 months of the later of status
    change or program end. | sources: S21, S24 (MASA single source: S24)
  - F3 [applies_if] Age at start: BA, practical engineer or certificate before 27; MA or
    retraining before 30; TAKA candidates by the age of the track after it; academics doing TAKA
    only up to 32; special academic aliyah program up to 35. NBN: turning the age after starting
    does not matter. | sources: S21, S24, S25 (mechina before 27th birthday)
  - F4 [applies_if] Academic conditions: Israeli bagrut, a recognised foreign high-school
    diploma, or a recognised Israeli mechina certificate (BA); recognised first degree (MA). Open
    University without bagrut: only after 18 credits. | sources: S21 (single source)
  - F5 [timing] Funding counts only from the aliyah date. | sources: S24 (single source)
  - F6 [steps] Open a preliminary account with the Authority before aliyah (NBN recommendation);
    olim liable for army service who study before enlisting need a deferral approval from the
    end of their first year. | sources: S24 (account), S21 (deferral)
  - F7 [cost] Up to 100% of standard tuition per year of the standard program length; one extra
    year for required supplementary courses; Hebrew/English language studies up to 4,500 NIS;
    not covered: registration fees, psychometric and entrance exams, repeating courses.
    Graduate standard 16,490 NIS/year (NBN). Up to 2 academic years of break allowed; tell the
    Authority within 2 weeks of stopping. | sources: S21, S24
- Agreement: F1 to F3 kol_zchut + nbn. Others single source.

### edu_mechinat_olim: Pre-academic program (Mechinat Olim / TAKA) if your diploma is not bagrut-equivalent
- Category: education
- Who it applies to: young olim without a bagrut-equivalent diploma wanting a Hebrew-language BA.
- Rule sketch: `age` < 27; within 36 months of `arrival_date`; `work_situation` student or
  proposed `plans_to_study`.
- Facts:
  - F1 [applies_if] Free Mechinat Olim through the Student Authority requires: Hebrew at about
    ulpan bet level (5-month ulpan), start before the 27th birthday, within 3 years of aliyah;
    the Authority then funds both mechina and BA. | sources: S25 (NBN), S21 (age and TAKA rules)
  - F2 [applies_if] Some diplomas count as equivalent and usually exempt the student (NBN
    lists UK GCSE + 3 A-levels, Canadian OSSD/CEGEP, US 4 AP exams, all in certain subjects);
    English-language BA programs and some institutions admit on SAT/ACT/psychometric scores. Check
    with the institution first. | sources: S25 (single source)
  - F3 [steps] Mechinot Olim start with a compulsory summer ulpan. | sources: S25
- Agreement: F1 nbn + kol_zchut (age). F2, F3 single source.
- Problems: no official MoIA/Student Authority page fetched (gov.il).

### edu_psychometric_olim: Psychometric exam in your language plus a Hebrew test (YAEL)
- Category: education
- Who it applies to: olim applying to Israeli universities that require the psychometric exam.
- Facts:
  - F1 [steps] The exam is offered in Hebrew, Arabic, Russian, French and a combined
    English version (for native English speakers, or anyone more at home in English than the
    other languages); non-Hebrew versions are not held on every date or in every area.
    Those taking it in a language other than Hebrew also take YAEL (Hebrew proficiency).
    | sources: S31, S32 (single publisher: NITE)
  - F2 [documents] Register with an Israeli ID number (or the number from the Teudat Oleh);
    bring the original ID/passport to the exam. Scores are valid at least 7 years.
    | sources: S31
- Agreement: single publisher (NITE). NITE is the exam body itself, but not in WRITING.md's list:
  propose publisher id `nite`, kind official.

## Documents
- **Teudat Zehut with appendix (sefach)** listing the child: needed for school, kindergarten and
  daycare registration (S1, S2, S30). Can be downloaded digitally from the Population Authority
  site (S1). Covered by the status-ids topic.
- **Proof of address**: arnona bill in the parent's name, or a rental contract (Tel Aviv: at
  least 12 months; future contract within 3 months OK) (S1, S2, S26, S30).
- **Teudat Oleh**: Tel Aviv asks for it to arrange Hebrew help (S29); attach to the daycare
  subsidy request if NII lacks the oleh status (S19).
- **School records from abroad**: Tel Aviv asks for grades for grades 2 to 6 (S29) and the last 2
  report cards for grade 7 and up (S30). Apostille/translation: no source states a requirement
  for school records. For special-education assessments: Hebrew or English, others translated
  and notarised (S10).
- **High-school diploma / degree** for the Student Authority: original diploma and transcripts
  (S24); prior education certificates (S21). Recognition of foreign school certificates
  (equivalence) for children: the MoE parents portal has a section "אישורי השכלה מחו"ל" (S14) but
  its text did not render; gap.

## Questions needed
- `child_special_needs` (boolean per family, sensitive: yes): a child with a diagnosis or
  special-education placement abroad. Needed by edu_special_needs_oleh (S10). Should have "Not sure".
- `in_ulpan_or_job_seeker` (single: both_parents, one_parent, neither, not_sure; sensitive: no):
  daycare subsidy grade 3 for olim (S19). Could partly derive from `work_situation`, but the rule
  needs both parents.
- `plans_to_study` (already proposed in aliyah-ministry.md) also drives edu_mechinat_olim and
  edu_psychometric_olim.
- `children` birth years are enough for school ages if the engine can compute age as of 31
  December of the school year (F2 of edu_register_children_school); otherwise ages near a
  boundary are "might apply".

## Conflicts
- C1: Age cut-off for school year. Law (S5 sec. 11, Wikisource copy, page edited 2026-06-18):
  age counts if reached before 31 December of the school year; Kol Zchut (S1, S2, 2026-01-01)
  and MoE circular (S13) use calendar birth years (1 Jan to 31 Dec). NBN (S27, 2022-03-01) says
  the cut-off is the Hebrew date 1 Tevet. Law wins (and agrees with KZ/MoE); NBN is outdated.
- C2: Oleh Hebrew-hours eligibility dates. MoE circular 2025/26 (S10, published 2025-09-30):
  primary after 1.1.2025, middle and high after 1.1.2024. Kol Zchut (S6, updated 2025-08-24):
  primary after 1.1.2024, middle and high after 1.1.2023 (matches the 2024/25 circular S11).
  The procedure text, most recent, wins; KZ has not rolled forward. Note: windows change every year.
- C3: Kindergarten fees. Kol Zchut (S1): public kindergarten registration is free; law makes
  compulsory education free from age 3 (S5). NBN (S26, undated): mentions a 400 to 450 NIS
  annual fee for Gan Chova. Tel Aviv (S28): no payment for gan itself, but insurance 49 NIS and
  culture basket/extra studies about 670 NIS a year. Not strictly the same rule (registration fee
  vs parent payments); per-municipality parent payments are not conflicts. NBN's figure looks stale.

## Hebrew vs English
- Kol Zchut: no English versions (English content removed in 2023); Russian/Arabic exist for most pages.
- Tel Aviv: the English pages (S28, S29) are FAQ style, undated, and mix years ("this year" fees,
  "January to March" vs "January to February"); the Hebrew forms page (S30) has the current,
  detailed document list for new residents, which the English page lacks (e.g. de-registration
  form, report cards for grade 7+, 12-month lease rule).
- MoE parents portal: Hebrew only fetched. Its parent information leaflets exist in English,
  Spanish, French and Russian (meyda.education.gov.il/files/Prh/Parents/SocietyFamilyCommunity/english.pdf,
  linked from S6); not read.
- NBN school pages (S26, S27) are English-only and at least partly stale (2022; Hebrew-date
  cut-off; Gan Chova fee).

## Unfetchable / dead
- gov.il HTML (blocked by policy; would upgrade the tasks named):
  - https://www.gov.il/he/pages/daycare-subsidie and https://www.gov.il/he/service/daycare-center-parents-request-degree-of-subsidy (edu_daycare_subsidy_olim)
  - https://www.gov.il/he/service/daycare-registration (edu_daycare_subsidy_olim)
  - https://www.gov.il/he/pages/tuition-daycare-and-supervised-nurseries (edu_daycare_subsidy_olim, amounts)
  - https://www.gov.il/en/departments/Units/students_authority_maya and https://www.gov.il/en/service/online_application_administration_assistance_for_immigrant_students (moia_student_authority, edu_mechinat_olim)
  - https://www.gov.il/en/service/personal-educational-consultation-new-immigrants (edu_mechinat_olim)
  - https://www.gov.il/he/service/renew_id_appendix (document: sefach; edu_register_children_school)
- gov.il PDFs (archive snapshot not looked up in this run; try CDX): 
  https://www.gov.il/BlobFolder/guide/daycare-subsidie/he/daycare_daycare-sub_appendix-4-support-tests.pdf (support tests, edu_daycare_subsidy_olim);
  https://www.gov.il/BlobFolder/guide/preparatory_programs_students/en/taka%20en.pdf (TAKA, edu_mechinat_olim).
- jerusalem.muni.il: 403 bot challenge on https://www.jerusalem.muni.il/he/residents/education/;
  every archived snapshot of its education pages (educational-registration, kindergardens,
  firstgraderegistration, english-overseas) is also a 403. Would add Jerusalem per-municipality
  facts to edu_register_children_school and edu_register_next_year.
- MoE registration booklets for 2027/28 (meyda.education.gov.il/files/MinhalPedagogy/amchi/rishumganeytaspah.pdf,
  rishumyesoditashpah.pdf): fetched (200) but Hebrew text not extractable (font encoding); needs
  a human read. Would fix the 2027 dates in edu_register_next_year.
- Tel Aviv PDF "דף רישום ושיבוץ לבתי ספר יסודיים.pdf": fetched, text not extractable, and refers to 2023 (stale).
- MoE parents portal accordions (S14, S16): collapsed sections (foreign certificates, definitions,
  registration ages) did not render even with clicking; content gap.
- Nevo: not used (robots.txt disallows). The Compulsory Education Law was read on Wikisource
  instead, so no fact lost its law source.
- No dead links found among the sources below.

## Future work: returning residents (out of scope for v1)
- A returning-resident pupil is one absent from the Israeli school system for at least 4
  consecutive school years (grades 1 to 12); hours are not automatic: the principal asks for them
  with an Interior Ministry entry/exit printout; 1 weekly hour (2025/26: returned from 1.1.2025
  primary, 1.1.2024 secondary) (S10). Separate bagrut rules (standing order 0251, not fetched).
  Kol Zchut has a separate daycare subsidy page for returning residents (not read in detail).

## Sources
- S1: https://www.kolzchut.org.il/he/רישום_לגן_ילדים | רישום לגן ילדים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-01-01 | fetched: 2026-12-09 | translation: none (ar, ru exist) | notes: dates are for 2026/27
- S2: https://www.kolzchut.org.il/he/רישום_לבית_ספר_יסודי | רישום לבית ספר יסודי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-01-01 | fetched: 2026-12-09 | translation: none | notes:
- S3: https://www.kolzchut.org.il/he/רישום_לבית_ספר_על-יסודי | רישום לבית ספר על-יסודי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-09-15 | fetched: 2026-12-09 | translation: none | notes:
- S4: https://www.kolzchut.org.il/he/חוק_לימוד_חובה | חוק לימוד חובה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2024-08-26 | fetched: 2026-12-09 | translation: none | notes: index page only (links to law and regulations)
- S5: https://he.wikisource.org/wiki/חוק_לימוד_חובה | חוק לימוד חובה, תש"ט-1949 | publisher: knesset | kind: law | lang: he | last_updated: 2026-06-18 (page edit) | fetched: 2026-12-09 | translation: none | notes: secs. 1, 3, 6, 11 used; replaces Nevo
- S6: https://www.kolzchut.org.il/he/הוראת_העברית_כשפה_שנייה_והקצאת_שעות_לתלמידים_עולים_חדשים | הוראת העברית כשפה שנייה והקצאת שעות לתלמידים עולים חדשים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-24 | fetched: 2026-12-09 | translation: none | notes: date windows one year behind S10
- S7: https://www.kolzchut.org.il/he/אגרת_חינוך_(סל_קליטה)_לתלמידים_עולים_חדשים | אגרת חינוך (סל קליטה) לתלמידים עולים חדשים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: amounts stale
- S8: https://www.kolzchut.org.il/he/התאמות_בבחינות_הבגרות_לתלמידים_עולים | התאמות בבחינות הבגרות לתלמידים עולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes:
- S9: https://www.kolzchut.org.il/he/התאמות_לתלמידים_עולים_חדשים_במבחני_המיצ"ב | התאמות לתלמידים עולים חדשים במבחני המיצ"ב | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-09-03 | fetched: 2026-12-09 | translation: none | notes:
- S10: https://apps.education.gov.il/Mankal/Hodaa.aspx?siduri=358 | חוזר מנכ"ל: קליטה ושילוב של תלמידים עולים ושל תלמידים תושבים חוזרים בשנת הלימודים תשפ"ו | publisher: gov_education | kind: law (procedure) | lang: he | last_updated: 2025-09-30 | fetched: 2026-12-09 | translation: none | notes: newest found; no 2026/27 version located
- S11: https://apps.education.gov.il/Mankal/Hodaa.aspx?siduri=331 | same title, תשפ"ה | publisher: gov_education | kind: law (procedure) | lang: he | last_updated: 2024-11-07 | fetched: 2026-12-09 | translation: none | notes: superseded by S10
- S12: https://apps.education.gov.il/Mankal/horaa.aspx?siduri=83 | הוראת קבע: זכויות של תלמידים עולים הנבחנים בבחינות הבגרות | publisher: gov_education | kind: law (procedure) | lang: he | last_updated: 2018-01-01 (in force) | fetched: 2026-12-09 | translation: none | notes: S10 cites a 20.2.2020 replacement of standing order 0045; check it's the same text
- S13: https://apps.education.gov.il/Mankal/Hodaa.aspx?siduri=361 | חוזר מנכ"ל: רישום לגני ילדים ולבתי ספר יסודיים לשנת הלימודים תשפ"ז | publisher: gov_education | kind: law (procedure) | lang: he | last_updated: 2026-01-01 | fetched: 2026-12-09 | translation: none | notes: no olim-specific rules found
- S14: https://parents.education.gov.il/prhnet/gov-education/studies/newcomers-rights (redirects to /gov-education/unique-response/olim/newcomers-rights) | קליטת תלמידים עולים חדשים ותושבים חוזרים | publisher: gov_education | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: rendered; accordion sections not readable
- S15: https://parents.education.gov.il/prhnet/gov-education/studies/absorption_basket | סל קליטה לתלמידים עולים חדשים | publisher: gov_education | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes:
- S16: https://parents.education.gov.il/prhnet/gov-education/kindergarten/registration | רישום לגן ולבית ספר | publisher: gov_education | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: links to 2027/28 booklets
- S17: https://meyda.education.gov.il/files/MinhalPedagogy/amchi/rishumganeytaspah.pdf | חוברת רישום והעברה לגני ילדים תשפ"ח | publisher: gov_education | kind: official | lang: he | last_updated: none readable | fetched: 2026-12-09 | translation: none | notes: text not extractable
- S18: https://www.kolzchut.org.il/he/השתתפות_בשכר_לימוד_למעונות_יום_ומשפחתונים_(סבסוד_שכר_לימוד) | השתתפות בשכר לימוד למעונות יום ומשפחתונים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-12-09 | fetched: 2026-12-09 | translation: none | notes:
- S19: https://www.kolzchut.org.il/he/סיוע_להורים_שהם_עולים_חדשים_במימון_מעונות_יום_ומשפחתונים | סיוע להורים שהם עולים חדשים במימון מעונות יום ומשפחתונים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-11-11 | fetched: 2026-12-09 | translation: none | notes:
- S20: https://www.kolzchut.org.il/he/רישום_למעון_יום_מוכר | רישום למעון יום מוכר | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-12-09 | fetched: 2026-12-09 | translation: none | notes: dates for 2026/27
- S21: https://www.kolzchut.org.il/he/מימון_שכר_לימוד_לסטודנטים_עולים | מימון שכר לימוד לסטודנטים עולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-10 | fetched: 2026-12-09 | translation: none | notes: same as aliyah-ministry S13
- S22: https://www.kolzchut.org.il/he/המינהל_לסטודנטים_עולים | המינהל לסטודנטים עולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-08 | fetched: 2026-12-09 | translation: none | notes: same as aliyah-ministry S12
- S23: https://www.kolzchut.org.il/he/סטודנטים_עולים | סטודנטים עולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-13 | fetched: 2026-12-09 | translation: none | notes: portal index
- S24: https://www.nbn.org.il/life-in-israel/education/higher-education/applying-for-assistance-from-the-student-authority/ | Student Authority Tuition Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-10 (shown; page modified 2026-11-16) | fetched: 2026-12-09 | translation: none | notes:
- S25: https://www.nbn.org.il/life-in-israel/education/higher-education/university-mechina/ | Mechinat Olim and Bagrut Equivalency | publisher: nbn | kind: organization | lang: en | last_updated: 2026-08 | fetched: 2026-12-09 | translation: none | notes:
- S26: https://www.nbn.org.il/life-in-israel/education/child-and-teen/school-registration/ | School Registration | publisher: nbn | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: some figures look stale
- S27: https://www.nbn.org.il/life-in-israel/education/child-and-teen/olehs-guide-to-navigating-the-israeli-school-system/ | Oleh's Guide to Navigating the Israeli School System | publisher: nbn | kind: organization | lang: en | last_updated: 2022-03-01 | fetched: 2026-12-09 | translation: none | notes: stale (Hebrew-date cut-off)
- S28: https://www.tel-aviv.gov.il/en/Live/Education/Pages/Kindergartens.aspx | Kindergartens | publisher: tel_aviv_muni | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: Hebrew equivalent not found | notes: rendered
- S29: https://www.tel-aviv.gov.il/en/Live/Education/Pages/ElementarySchools.aspx | Elementary Schools | publisher: tel_aviv_muni | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none found | notes: rendered
- S30: https://www.tel-aviv.gov.il/Residents/Education/Pages/EducationForms.aspx | פניות, טפסים ומסמכי רישום למסגרות חינוך | publisher: tel_aviv_muni | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: rendered
- S31: https://www.nite.org.il/two-domain-psychometric-entrance-test/registration-procedures/ | מידע לנרשמים לבחינה הפסיכומטרית | publisher: nite (proposed) | kind: official | lang: he | last_updated: 2026-08-05 | fetched: 2026-12-09 | translation: not checked | notes:
- S32: https://www.nite.org.il/other-tests/hebrew-proficiency-tests/ | בחינות ידע בעברית | publisher: nite (proposed) | kind: official | lang: he | last_updated: 2023-07-06 | fetched: 2026-12-09 | translation: not checked | notes:
- S33: https://www.kolzchut.org.il/he/תלמידים_עולים_ותושבים_חוזרים | תלמידים עולים ותושבים חוזרים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-09-15 | fetched: 2026-12-09 | translation: none | notes: portal index
