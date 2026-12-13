# H3: Tipat Chalav and childhood vaccinations

Fetched 2026-12-13. Researcher: H3 tipat-chalav agent. Draft tasks (unverified):
`content/tasks/health/health_tipat_chalav_register.yaml` and
`content/tasks/health/health_school_vaccinations.yaml`. Fetched text is in
`.fetch-cache/h3-tipat-chalav/` (gitignored); cache file names are given per source below.

## Summary

Tipat Chalav (family health stations) give free preventive care to children from birth to 6:
routine vaccinations, growth and development checks, vision checks and parent guidance. Stations
are run by the Ministry of Health, the health funds, and the Jerusalem and Tel Aviv-Yafo
municipalities. From school age, routine vaccinations (boosters and some new vaccines) are given at
school by the school health service, with a parent's consent; missed routine vaccines are caught up
at school up to grade 9 and at district health office clinics from grade 10 to 18, free until 18.
The only olim-specific source is NBN: on arrival, parents of children under 6 should contact a
local station for an intake visit and bring the child's vaccination record; a booklet is issued at
the first visit for a child born abroad. No fetched source says whether a foreign record must be
translated.

Existing coverage: none (no task mentions vaccinations or Tipat Chalav). Related tasks:
`health_register_fund` (health fund stations serve mainly their members), `edu_register_children_school`
(the school task starts when the child is at school), `edu_daycare_subsidy_olim`. The two new tasks do
not repeat them. Pregnancy services at Tipat Chalav belong to the H3 pregnancy-and-birth topic and are
left out here.

## Task candidates

### health_tipat_chalav_register: Register your young children at a Tipat Chalav station
- Category: health. Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and some
  `children_ages < 6` (`age_on: arrival`). Timing: arrival, 0-30 days (our reading of NBN "upon
  arrival"), not a hard deadline. Priority important.
- Facts:
  - F1 [applies_if] Stations serve children from birth to 6. | moh_tipat_chalav, kz_tipat_chalav,
    maccabi_tipat_chalav, nbn_tipat_chalav. Agree: 4 publishers incl. Hebrew official.
  - F2 [applies_if/timing] Olim with babies or children under 6 should contact the local station on
    arrival to set an intake appointment. | nbn_tipat_chalav only. Single source.
  - F3 [where] Operators: Ministry of Health, health funds, Jerusalem and Tel Aviv-Yafo municipalities.
    MoH stations serve everyone regardless of fund; municipal ones serve their residents; fund
    stations mainly their own members (Kol Zchut: only members, except where an arrangement exists).
    | moh_tipat_chalav, kz_tipat_chalav. Agree. Maccabi: assignment by address; with no Maccabi
    station in town, ask your medical center which partner station serves you; choose the nearest
    station (per-fund rule, recorded for Maccabi only).
  - F4 [steps] Find a station with the MoH finder; some stations take online bookings; Maccabi:
    app, website, *3555 or the station. | moh_tipat_chalav, kz_tipat_chalav, maccabi_tipat_chalav.
  - F5 [steps] Bring the child's vaccination record for assessment. | nbn_tipat_chalav only. MoH lists
    the vaccination booklet and medical documents among things to bring to visits (moh_tipat_chalav,
    about newborns).
  - F6 [steps] Israeli booklet: given on the first vaccine (Kol Zchut); for a child born abroad, issued
    at the first Tipat Chalav visit (NBN only). Bring it to every vaccination. | kz_child_vaccines,
    nbn_child_vaccinations, moh_immunization_record.
  - F7 [steps] Services: vaccines per the MoH routine program, growth and development follow-up,
    routine and medical checks, vision check, guidance; new: free dental check and fluoride from first
    tooth to 6 at about 70 stations (*6362) (not put in the task). | moh_tipat_chalav, kz_tipat_chalav,
    maccabi_tipat_chalav, nbn_tipat_chalav, law_nhi (Third Addendum s.1(1)). Agree.
  - F8 [steps] Routine schedule at Tipat Chalav: birth, 1, 2, 4, 6, 12, 18, 24 months (hepatitis B,
    5-in-1, rotavirus, pneumococcus, MMRV, hepatitis A; RSV at birth for most babies); later doses at
    school. | moh_schedule_table (dated 2026-11-09; also a measles-outbreak notice bringing a second
    dose forward, not put in the task); NBN's older table broadly agrees (18 months, 2-3 years).
    The law's list of routine vaccines (Third Addendum s.1(4)(a)) matches the diseases.
  - F9 [steps] Vaccination is not compulsory; parental consent is needed; MoH strongly recommends the
    schedule. | kz_child_vaccines, nbn_child_vaccinations ("not required by law"). Agree.
  - F10 [notes_if] *5400 nurses' line (ext. 1 then 9), Sun-Thu 16:00-21:00, Fri 08:00-13:00, from
    abroad 08-6241010. | moh_tipat_chalav (hours), kz_tipat_chalav (*5400, no hours).
  - F11 [notes_if] National vaccine register from 15 March 2025; parents see children's vaccines to 18 in
    the gov.il personal area or the fund's; print in Hebrew or English; earlier data may be partial.
    | moh_immunization_record, moh_schedule; the MoH procedure gov_mk_proc confirms the law and start
    date (one publisher).
  - F12 [notes_if] Not given at Tipat Chalav: flu (from 6 months, free, at the fund), meningococcal B
    (paid, referral, fund). | moh_outside_tipat_chalav, moh_schedule. One publisher.
  - F13 [cost] Free (MoH, Kol Zchut, Maccabi) vs the law's note that primary preventive services are
    given with a patient payment (family health station fee). Cost left out of the task; see Conflicts.

### health_school_vaccinations: Give the school nurse the vaccination record and catch up
- Category: health. Rule: oleh statuses and some `6 <= children_ages <= 17` (`age_on: arrival`).
  Timing: arrival, 0-90 days (our reading of "as soon as possible"), not hard. Priority important.
- Facts:
  - F14 [applies_if] School health services (incl. vaccines) for pupils in grades 1-9, given by the
    Ministry of Health. | law_nhi (s.21A, Third Addendum s.1(7)), kz_school_vaccines. Agree.
  - F15 [steps] Health statement at the start of the year, online with your ID on the MoE portal or on
    paper; vaccines need parental consent. | moh_school_vaccines, moe_school_vaccines, kz_school_vaccines.
    Agree: 3 publishers.
  - F16 [steps] Notice about two weeks before; send the booklet to the nurse; report past reactions;
    objections in the health statement or in advance; parent need not be present. | moh_school_vaccines,
    kz_school_vaccines. Agree.
  - F17 [steps/where/cost] Catch-up: through grade 9 at school, free; grade 10 to 18 at district health
    office clinics, free, book via *5400; from 18 (special education 21) a fee. | moh_catch_up,
    moh_school_vaccines (one publisher); kz_school_vaccines confirms catch-up in all grades by age and
    special education to 21, and no charge to parents for school health services.
  - F18 [timing] Catch up as soon as possible. | moh_catch_up only.
  - F19 [notes_if] Fever of 38+ postpones the vaccine; lost booklet: vaccine still given, restoring has
    a fee. | moh_school_vaccines, moh_immunization_record (one publisher).
  - F20 [notes_if, not used] School grades: MoH: MMRV grade 1; Tdap-IPV grade 2 (grade 1 in the
    South and North districts); flu grades 2-4; HPV grades 7 and 8 (both in 8 in Ashkelon and Safed);
    Tdap grade 8. MoE: flu grade 4 only listed besides grade 2, HPV grade 8. Law: HPV for girls in
    grade 8. Left out of reader text; see Conflicts.
- Agreement: F14-F16 agree across 2+ publishers incl. law or Hebrew official. Single publisher: F17
  (*5400 booking, fee from 18), F18, F19.

## Documents

None new. A future `doc_child_vaccination_record_abroad` (how to obtain: from the child's doctor
abroad; apostille/translation: unknown, no source) could be shared by both tasks once a source says
whether translation is needed.

## Questions needed

None. `children` (year_list, `children_ages`) and `aliyah_basis` are enough.

## Conflicts

- Cost of Tipat Chalav: free at all stations (moh_tipat_chalav 2026-06-17; kz_tipat_chalav 2025-07-07;
  maccabi_tipat_chalav 2026-01-20) vs "given with a patient payment (family health station fee)"
  (law_nhi, Third Addendum note to s.1, Wikisource revision 2026-09-09). Maccabi's MMRV page (seen
  only in search results, not fetched) mentions a Tipat Chalav fee funding the first dose, which
  suggests the fee is paid by the fund, not the parent. Open; no cost shown.
- Vaccinating without the booklet: "by law a child cannot be vaccinated without it"
  (nbn_child_vaccinations, undated, published 2021) vs "the vaccine can be given without it; the data
  is in the computer system" (moh_immunization_record 2026-11-05). Open (NBN undated); neither claim
  is shown.
- HPV: NBN says it is a paid vaccine for girls 9+ (stale) vs MoH: free at school in grades 7-8 for
  girls and boys, catch-up free to 26 vs law: HPV for girls in grade 8. Not in the tasks.
- School flu grades: MoH grades 2-4 vs MoE grades 2 and 4. Not in the tasks.

## Hebrew vs English

- me.health.gov.il has English versions (the school-vaccines page was fetched in English: a schedule
  list); the Hebrew pages carry the dates and detail used here.
- NBN (English) is the only olim-specific source. Its vaccination page is undated (published 2021)
  and partly stale (HPV, chicken pox paid doses, its table).

## Unfetchable / dead

- https://www.gov.il/he/service/completion-of-vaccines: 403 (plain fetch, gov_completion.html); the
  only archive snapshot (2025-05-04) is over 12 months old. Would upgrade the catch-up facts of
  `health_school_vaccinations` (second source for *5400 booking and the fee from 18).
- https://www.gov.il/he/service/vaccination-records-recovery and
  https://www.gov.il/he/service/family-health-centers-call-center: gov.il HTML, not tried (README
  rule 6). Would upgrade the booklet note and the *5400 hours in `health_tipat_chalav_register`.
- https://www.gov.il/he/Departments/DynamicCollectors/vaccine-guidelines-db: gov.il HTML (vaccine guide
  index), not tried. A chapter on immigrant children's records, if any, would settle the translation gap.
- https://healthinstitutions.health.gov.il/TipotChalav: JavaScript app (station finder), no content
  in a plain fetch; not needed as a fact source.
- https://www.health.gov.il/Subjects/pregnancy/Childbirth/Vaccination_of_infants/Pages/vaccines_babies.aspx
  (linked from Kol Zchut): 404 (moh_infants.html).
- https://apps.education.gov.il/Mankal/Horaa.aspx?siduri=481 (MoE circular on school health): 503.
- Kol Zchut guessed titles (טיפת_חלב, חיסונים_לילדים, ...): 404; real titles found in the sitemap.

## Sources

- law_nhi: https://he.wikisource.org/wiki/חוק_ביטוח_בריאות_ממלכתי | חוק ביטוח בריאות ממלכתי (s.21A,
  s.69, Third Addendum s.1(1), (4), (7) and note) | knesset | law | he | 2026-09-09 (last Wikisource
  revision) | 2026-12-13 | cache: ws_nhi, ws_nhi_rev.json
- moh_tipat_chalav: https://me.health.gov.il/parenting/raising-children/infant-and-child-development/tipat-halav/tipat-halav/
  | טיפת חלב | gov_health | official | he | 2026-06-17 | 2026-12-13 | cache: me_tipat
- moh_schedule: https://me.health.gov.il/parenting/raising-children/immunization-schedule/immunization-schedule/
  | תוכנית חיסוני השגרה | gov_health | official | he | 2026-06-23 | 2026-12-13 | cache: me_schedule
- moh_schedule_table: https://me.health.gov.il/parenting/raising-children/immunization-schedule/babies-immunization-schedule/
  | טבלת חיסוני השגרה | gov_health | official | he | 2026-11-09 | 2026-12-13 | cache: me_babies
- moh_immunization_record: https://me.health.gov.il/parenting/raising-children/immunization-schedule/immunization-record/
  | פנקס חיסונים | gov_health | official | he | 2026-11-05 | 2026-12-13 | cache: me_record
- moh_outside_tipat_chalav: https://me.health.gov.il/parenting/raising-children/immunization-schedule/vaccines-out-of-tipat-halav/
  | gov_health | official | he | 2026-11-02 | 2026-12-13 | cache: me_outside
- moh_catch_up: https://me.health.gov.il/parenting/raising-children/immunization-schedule/routine-vaccinations-completion/
  | השלמת חיסוני השגרה | gov_health | official | he | 2026-03-19 | 2026-12-13 | cache: me_catchup
- moh_school_vaccines: https://me.health.gov.il/parenting/raising-children/immunization-schedule/vaccine-schedule-6-to-18-years/
  (reached from the old health.gov.il school-vaccines URL by redirect) | חיסונים לילדים בבית הספר |
  gov_health | official | he | none shown | 2026-12-13 | translation: /en/ same path (me_school_en) |
  cache: moh_school
- moh_faq (not cited): .../immunization-schedule/child-immunization-faq/ | gov_health | he | cache: me_faq
- gov_mk_proc (not cited in YAML): https://www.gov.il/BlobFolder/policy/mk-16032025/he/files_regulation_mk_mk-16032025.pdf
  | נוהל הצגת מידע לאדם בדבר חיסונים הכלולים במאגר החיסונים הלאומי | gov_health | law (procedure) |
  he | 2025-03-16 (in the file name) | 2026-12-13 (direct fetch, 200) | cache: gov_mk.pdf/.txt
- tad_bcg / tad_itui (not cited): MoH vaccine guide chapters (BCG, March 2024: BCG for children up to 4
  from high-TB countries, by birth country of child and parents; timing, April 2012). Clinical, left
  out. cache: tad_bcg, tad_itui. gov_mch.pdf (2023 wartime newborn procedure): not relevant.
- moe_school_vaccines: https://parents.education.gov.il/prhnet/gov-education/rights/healthy-lifestyle/vaccinations
  | חיסונים ובדיקות סינון במערכת החינוך | gov_education | official | he | none shown | 2026-12-13 |
  cache: moe_vacc
- kz_tipat_chalav: https://www.kolzchut.org.il/he/תחנות_לבריאות_המשפחה_(טיפות_חלב) | kol_zchut | he |
  2025-07-07 | 2026-12-13 | cache: kz_tipat
- kz_child_vaccines: https://www.kolzchut.org.il/he/חיסונים_לתינוקות_וילדים | kol_zchut | he | 2026-07-07
  | 2026-12-13 | cache: kz_vacc_kids
- kz_school_vaccines: https://www.kolzchut.org.il/he/חיסונים_לתלמידי_בית_ספר | kol_zchut | he |
  2025-04-30 | 2026-12-13 | cache: kz_vacc_school
- maccabi_tipat_chalav: https://www.maccabi4u.co.il/eligibilites/2680/ | טיפת חלב - תנאי הזכאות |
  maccabi | organization | he | 2026-01-20 | 2026-12-13 | cache: mac_tipat
- nbn_tipat_chalav: https://www.nbn.org.il/life-in-israel/healthcare-in-israel/child-healthcare/tipat-chalav/
  | Tipat Chalav | nbn | organization | en | 2026-07-02 (modified) | 2026-12-13 | cache: nbn_tipat
- nbn_child_vaccinations: https://www.nbn.org.il/life-in-israel/healthcare-in-israel/child-healthcare/childhood-vaccinations-flu-shots/
  | Childhood Vaccinations, Flu Shots | nbn | organization | en | none shown (published 2021-07-26) |
  2026-12-13 | cache: nbn_vacc
- ta_vacc (not cited): https://www.tel-aviv.gov.il/Residents/HealthAndSocial/Pages/Vaccination.aspx |
  tel_aviv_muni | he | an escort who is not a parent needs a power of attorney; wait about 15 minutes
  after a vaccine | cache: ta_vacc. Clalit, Meuhedet and Leumit station pages were not found.

## For the main session

- **New publisher ids:** none (gov_health, gov_education, knesset, kol_zchut, maccabi, nbn exist).
- **Conflict entries (docs/content-conflicts.md), prefix TC-:**
  - TC-1 Tipat Chalav cost: free (MoH, Kol Zchut, Maccabi) vs patient payment per the NHI Law Third
    Addendum note. Open; `health_tipat_chalav_register` shows no cost.
  - TC-2 Vaccinating without the booklet: NBN (undated) "not allowed by law" vs MoH (2026-11-05)
    "allowed, data in the computer system". Open; neither shown in task 1; task 2 shows MoH's rule.
  - TC-3 HPV and school flu grades: NBN (stale), MoE, law and MoH differ. Not in reader text.
- **Owner questions:** (1) Show "free" for Tipat Chalav despite the law's fee note (TC-1)? (2) Is a
  translation of the foreign vaccination record needed? No source says; ask NBN or a station, or read
  the gov.il vaccine guide in a browser. (3) Should children aged 5 at arrival who start grade 1 get
  the Tipat Chalav task, the school task, or both (birth-year ages overlap)?
- **gov-il pages to add to docs/gov-il-pages.md:** completion-of-vaccines, vaccination-records-recovery,
  family-health-centers-call-center, vaccine-guidelines-db (tasks: both new ones).
- **Questions:** no change needed.
- **Snapshots:** persona and matrix snapshots will change for the two new tasks; not updated here
  (only `npm run validate` was run, as instructed).

## Owner decision 2026-12-13 (H3 #6)

Both vaccination steps say: bring the record, and ask the station (or the school nurse) whether it
needs a translation.

- TODO: a source on whether a foreign vaccination record must be translated or certified (the
  Ministry of Health's vaccine guide or catch-up pages on gov.il, read in a browser, or NBN or a
  station). Research notes only; never in reader text.
