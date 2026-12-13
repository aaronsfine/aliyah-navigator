# H2: unemployment benefit and registering at the Employment Service

Fetched 2026-12-13. Researcher: H2 unemployment agent. Draft task:
`content/tasks/work/btl_unemployment_benefit.yaml` (unverified). Fetched text is in
`.fetch-cache/h2-unemployment/` (gitignored); cache file names are given per source below.

## Summary

An employee who stops working (dismissal, end of contract, resignation, or unpaid leave set by the
employer) may get unemployment benefit (dmei avtala) from Bituach Leumi for a limited number of days.
Two bodies are involved: the Israeli Employment Service (Sherut HaTaasuka) registers the person as a
job seeker and confirms each month that they reported and stayed available for work; Bituach Leumi
decides eligibility and pays. The law has no special unemployment rule for olim, so an oleh needs 12
months of insured work as an employee in Israel (within the last 18) first. Before that, the
Ministry of Aliyah's dmei kiyum (months 7-12) and, after 12 months in Israel, Bituach Leumi income
support are the relevant benefits; both already have tasks.

Existing coverage: the folded candidate `btl_unemployment_eligibility` (docs/research/bituach-leumi.md)
lives as a note in `btl_income_support_after_first_year`; `moia_dmei_kiyum` and `moia_employment_center`
cover the Ministry of Aliyah side. The new task does not repeat them; it refers to income support in
its last step.

## Task candidates

### btl_unemployment_benefit: If you lose your job, register with the Employment Service and claim unemployment benefit
- Category: work
- Who it applies to: olim who work as employees (F1, F2). Self-employed work is not insured (F14).
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `employee in work_situation` and
  `18 <= age < 67` (`age_on: today`). Timing `whenever`, trigger "When you stop working as an employee":
  the limits run from leaving work, not from arrival.
- Facts:
  - F1 [applies_if] Insured for unemployment: a resident or temporary resident, aged 18 up to the
    maximum age, who is an employee whose employer must pay contributions (law s.158). The maximum age
    is 67 for everyone born from May 1942 (law, table A1 part B). Benefit is paid from 20 (s.160(a));
    exceptions from 18 for discharged soldiers, sole earners and others (s.160(b)-(d)). | sources:
    national_insurance_law, btl_unemployment_eligibility (resident or temporary resident, 20 to 67, under-20
    exceptions), kz_unemployment (20-67, list of under-20 cases), taasuka_unemployment_info (20-67).
    Agree: 4 publishers.
  - F2 [applies_if] No olim-specific rule in the unemployment chapter (ss.158-177) and none on BTL's olim
    index page; the general rule applies. | sources: national_insurance_law, btl_olim_index (our reading of
    an absence).
  - F3 [notes_if / hard] Qualifying period: 12 calendar months with unemployment contributions paid,
    for one or more days of the month, within the 18 months immediately before the determining date (the
    1st of the month the unemployment started) (s.161(a), s.158). BTL: 12 months as an employee in the
    18 before first registering at the Employment Service; months not necessarily in a row or with one
    employer; only months from 18 to 67 count; one day counts as a month. | sources: national_insurance_law,
    btl_unemployment_eligibility, kz_unemployment. Agree. NBN disagrees (BTL-2, see Conflicts).
  - F4 [notes_if] Months that count without contributions: up to 6 months of regular army service, reserve
    duty, mourning days, paid sick days (s.161(c)); BTL adds national service (with conditions), employer-
    paid first two months of unpaid leave, paid vacation days, work-injury / maternity / pregnancy
    benefits, pay in lieu of notice. The 18 months can be extended for training (12 months), illness (6),
    maternity leave, other absences (1) (s.162(a)). | sources: national_insurance_law,
    btl_unemployment_extra_months. Agree on the parts shown (army, reserve, sick days).
  - F5 [notes_if] Work abroad counts only for an Israeli employer under a contract signed in Israel; work
    in Austria, the Netherlands or Sweden may count under unemployment treaties. An employee of a
    non-resident employer may qualify by paying their own contributions. | sources:
    btl_unemployment_eligibility, btl_unemployment_extra_months (one publisher: btl). Single source.
  - F6 [steps] Register online with the Employment Service soon after stopping work, even after a
    resignation; then go to the bureau for your town within 14 days, or benefit is counted only from the
    day you come in (Kol Zchut: exceptionally back to registration, at most 21 days). Online registration
    is completed by the physical visit (Employment Service). | sources: btl_unemployment_eligibility,
    btl_unemployment_claim, kz_unemployment, kz_online_registration, taasuka_unemployment_info,
    taasuka_register_guide. Agree: 3 publishers (BTL, Kol Zchut, Employment Service). NBN agrees on
    registering at the local office first.
  - F7 [steps] Benefit is counted from the day of registration with the Employment Service
    (retroactively to the online registration if the bureau visit is within 14 days). | sources:
    taasuka_register_guide, taasuka_unemployment_info, kz_unemployment, kz_online_registration,
    nbn_unemployment_procedures. Agree.
  - F8 [steps] Registration needs an up-to-date CV file; registration uses email, phone and ID issue
    date; instructions arrive by email within 2 days. | sources: taasuka_register_guide (also the login
    page, tsk_bureauregister); kz_online_registration (email within 2 days). CV: Employment Service only
    (Hebrew official, soft fact).
  - F9 [steps] Claim online with BTL after registering, or register and claim together in one combined
    form through the national login. | sources: btl_unemployment_claim, kz_unemployment,
    kz_unemployment_claim. Agree.
  - F10 [steps / documents] Documents: employer's form 100 wage report, or an employer letter on period and
    pay, or pay slips for 12 of the last 18 months (BTL also requires the last 6 months' slips); employer's
    signed, stamped letter with the date and reason work ended; proof for a justified resignation; for
    employer-set unpaid leave of 30+ days, a letter with the expected period and remaining vacation days;
    plus situational items (IDF discharge papers, pension slip, pay slips if working part time). |
    sources: btl_unemployment_claim, kz_unemployment_claim. Agree, except the 6-slip requirement (BTL
    only). NBN lists an employer letter and 12 months' slips.
  - F11 [notes_if / hard] File the claim within 12 months of first reporting to the bureau; a later claim
    is paid only for the 12 months before filing. | sources: btl_unemployment_claim, kz_unemployment_claim.
    Agree.
  - F12 [notes_if / hard] Registration deadline: the law does not count up to 3 months between the last
    day of work and the determining date (s.162(b)). Kol Zchut turns this into: register within 3 months
    of stopping work if you have 12-15 qualifying months, 4 months with 16, 5 with 17, 6 with 18+. |
    sources: national_insurance_law (3 months), kz_unemployment (3-6). The 4-6 month figures are Kol Zchut
    only (they follow arithmetically from the rule but no second publisher states them). The task shows
    only the 3 months.
  - F13 [notes_if / hard] Start of payment: dismissal, end of contract, employer-set unpaid leave (30
    days minimum) or employer-initiated early retirement: from the first day reported. Resignation
    without justification: no pay for the first 90 days from stopping work (s.166(b)). Unpaid leave at the
    worker's own initiative: no benefit (BTL: from 2 July 2021). Unused vacation days are deducted first.
    Refusing suitable work: no pay for 90 days from the refusal (s.166(d)) and 30 days off the total
    (BTL, Kol Zchut). | sources: national_insurance_law, btl_unemployment_reasons, btl_unemployment_period,
    kz_unemployment, nbn_unemployment_procedures (90 days after resigning). Agree.
  - F14 [notes_if / applies_if] Self-employed, controlling shareholders of small companies, kibbutz
    members, soldiers in service, students not working as employees are not insured (BTL). Kol Zchut:
    some service providers listed in a BTL order (lecturers with 3-month contracts, performers, tour guides)
    can qualify; business income while claiming is deducted. | sources: btl_unemployment_eligibility,
    kz_unemployment_self_employed. Agree that the self-employed are generally not insured; exceptions
    Kol Zchut only.
  - F15 [notes_if / hard] Waiting days: no benefit for the first 5 days of unemployment in each period
    of 4 consecutive months from the determining date (s.172). Kol Zchut adds that these days are not
    deducted from the maximum. | sources: national_insurance_law, kz_unemployment. Agree. No BTL page read
    states it.
  - F16 [notes_if] Maximum days by age and dependents (up to 2 dependents / 3+): under 25: 50/138;
    25-28: 67/138; 28-35: 100/138; 35-45: 138/175; 45+: 175/175; used within 12 months from the 1st of
    the month of first reporting. Women 57-67 born from 1960: up to 300 days in 18 months. Repeat claims
    under 40 within 4 years: total capped at 180%. | sources: btl_unemployment_period (table), kz_unemployment
    (12-month use window), nbn_unemployment_procedures (175 for 45+, 138 for 35-45). Table BTL only in full.
  - F17 [steps] Reporting: usually once a week; 50 and over once a month (Kol Zchut, Employment Service
    procedure 02.01.01, NBN). A digital track for suitable claimants replaces visits with online tasks
    (Employment Service, Kol Zchut). Missed visits for illness (medical certificate), reserve duty (form
    3010), mourning (death certificate) are excused with proof; photo ID at the bureau. | sources:
    kz_reporting, taasuka_reporting, taasuka_digital_track, kz_online_registration, nbn_unemployment_procedures.
    Agree.
  - F18 [steps] When the maximum days are used up and there is still no work, check income support. |
    sources: btl_unemployment_period, kz_unemployment. Agree.
  - F19 [notes_if] The Employment Service has separate tracks for job seekers with and without an academic
    degree; a foreign degree must be officially recognized (via the Ministry of Aliyah for aliyah after
    January 2025); register first and start recognition early. | sources: nbn_unemployment_procedures only.
- Agreement: F1, F3, F6, F7, F9, F11, F13, F15, F17, F18 agree across 2+ publishers incl. law or Hebrew
  official. F2 is our reading of an absence. Single source: F5 (BTL), F8 CV (Employment Service), F10
  six slips (BTL), F12 4-6 months (Kol Zchut), F14 exceptions (Kol Zchut), F16 table (BTL), F19 (NBN).
- Problems: amounts (daily rate tiers, 2026 maximum NIS 550.76 a day for the first 125 days on BTL's
  amount page) were not put in the task; they change every year and were not cross-checked. The
  timing is `whenever`, so the hard limits (14 days, 3 months, 12 months) are in steps and notes only.

Not made into tasks: grants for working in preferred jobs, the low-wage grant for the unemployed
(s.176a), unemployment for discharged soldiers, summer-dismissal rules, repeat claims (details in notes
for review only), appeals (12 months to the labor court, Kol Zchut).

## Documents

None new. The claim documents (employer letter, pay slips, form 100) are listed in the steps; no
existing `content/documents` item fits. A future `doc_employer_termination_letter` could be shared
with an employee-rights task (H2 "employee rights" topic).

## Questions needed

None required. `work_situation` (employee) and `birth_year` are enough. The earlier proposal
`employer_location` (israeli / foreign_remote / none; docs/research/bituach-leumi.md) would let the task
warn remote workers for foreign employers (F5); not added.

## Conflicts

- BTL-2 (existing). Qualifying period: 12 calendar months with contributions in the last 18, a partial
  month counts (law s.161, Wikisource revision 2026-11-22; BTL eligibility page, no date; Kol Zchut
  2026-10-21) vs "at least 12 months consecutively or, if not consecutive, 300 days out of the previous
  year and a half" (NBN Unemployment Procedures, modified 2026-09-14, re-read today: unchanged). Law
  wins; the task names NBN's wording in the visible note (resolved, `law_wins`).
- Not a conflict, but a change: the BTL eligibility page was recorded on 2026-12-09
  (docs/research/bituach-leumi.md F5) as giving the 3-to-6-month registration limit; today's copy does
  not show it (only Kol Zchut does). Recorded as single source.
- Wording difference: BTL counts the 18 months back from first registration at the Employment Service;
  the law from the determining date (1st of the month the unemployment started); Kol Zchut from the 1st
  of the month of first registration, or from stopping work if registered within 3 months. These agree
  once s.162(b) is applied.

## Hebrew vs English

- BTL's English eligibility page (linked from the Hebrew page's translation slot in earlier research,
  `.../English Homepage/Benefits/Unemployment Insurance/Pages/Conditionsofeligibility.aspx`) returns 404.
- NBN (English only) is the only English source; it agrees with the Hebrew sources on registering first,
  the 90-day wait after resigning, weekly/monthly reporting and the 175/138-day maximums, and disagrees on
  the qualifying period (BTL-2). It does not mention the 14-day bureau visit, the combined online form,
  the 12-month claim limit or the waiting days.

## Unfetchable / dead

- https://www.btl.gov.il/English%20Homepage/Benefits/Unemployment%20Insurance/Pages/Conditionsofeligibility.aspx:
  404 (cache: btl_en_elig.html). Would have been the English pair of btl_unemployment_eligibility.
- https://www.gov.il/en/service/unemployment_benefits: gov.il HTML (Cloudflare), not tried; already in
  docs/gov-il-pages.md (row 97). Would add the official claim-service wording for `where`.
- Kol Zchut pages guessed before reading the links (הרשמה_לשירות_התעסוקה, ימי_המתנה_לפני_קבלת_דמי_אבטלה):
  404; not real pages, not cited.
- taasuka.gov.il has no olim-specific page in its Hebrew sitemap (only two olim job-fair event pages).

## Sources

- national_insurance_law: https://he.wikisource.org/wiki/חוק_הביטוח_הלאומי | חוק הביטוח הלאומי [נוסח
  משולב], התשנ״ה–1995 (ss.158-177, table A1 part B) | publisher: knesset | kind: law | lang: he |
  last_updated: 2026-11-22 (last Wikisource revision) | fetched: 2026-12-13 | translation: none |
  cache: law.txt, law_rev.json
- btl_unemployment_eligibility: https://www.btl.gov.il/benefits/Unemployment/Pages/zakaut.aspx | תנאי
  הזכאות - אבטלה | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched:
  2026-12-13 | translation: English page 404 | cache: btl_zakaut
- btl_unemployment_claim: https://www.btl.gov.il/benefits/Unemployment/Pages/submit.aspx | איך מגישים
  תביעה? | btl | official | he | none shown | 2026-12-13 | none | cache: btl_submit
- btl_unemployment_reasons: https://www.btl.gov.il/benefits/Unemployment/Pages/nesibothafsakatavoda.aspx |
  סיבות להפסקת עבודה והשפעתן על דמי האבטלה | btl | official | he | none shown | 2026-12-13 | none |
  cache: btl_nesibot
- btl_unemployment_period: https://www.btl.gov.il/benefits/Unemployment/Pages/tkufat_zakaut.aspx | כמה זמן
  אפשר לקבל דמי אבטלה? | btl | official | he | none shown (figures from 01.01.2026) | 2026-12-13 | none |
  cache: btl_tkufat
- btl_unemployment_extra_months: https://www.btl.gov.il/benefits/Unemployment/Pages/DaysHaxhsharaAvt.aspx |
  חודשים נוספים שיכולים להיכלל בתקופת האכשרה | btl | official | he | none shown | 2026-12-13 | none |
  cache: btl_hachshara
- btl_unemployment_amount (not cited in the task): https://www.btl.gov.il/benefits/Unemployment/Pages/sum.aspx
  | סכום הקצבה | btl | official | he | none shown | 2026-12-13 | cache: btl_sum
- btl_unpaid_leave (not cited): https://www.btl.gov.il/benefits/Unemployment/Pages/avthlat.aspx | עובד
  בחופשה ללא תשלום | btl | official | he | none shown | 2026-12-13 | cache: btl_avthlat
- btl_olim_index: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/default.aspx | עולים חדשים | btl |
  official | he | none shown | 2026-12-13 | cache: btl_olim_index (menu mention of unemployment only)
- kz_unemployment: https://www.kolzchut.org.il/he/דמי_אבטלה | דמי אבטלה | kol_zchut | kol_zchut | he |
  2026-10-21 | 2026-12-13 | none | cache: kz_avtala
- kz_unemployment_claim: https://www.kolzchut.org.il/he/הגשת_תביעה_לדמי_אבטלה | הגשת תביעה לדמי אבטלה |
  kol_zchut | he | 2026-09-10 | 2026-12-13 | cache: kz_claim
- kz_online_registration: https://www.kolzchut.org.il/he/רישום_ראשוני_ללשכת_התעסוקה_באופן_מקוון_(באינטרנט) |
  kol_zchut | he | 2026-10-06 | 2026-12-13 | cache: kz_online_reg
- kz_reporting: https://www.kolzchut.org.il/he/התייצבות_בשירות_התעסוקה | התייצבות בשירות התעסוקה |
  kol_zchut | he | 2026-09-14 | 2026-12-13 | cache: kz_hityatzvut
- kz_unemployment_self_employed: https://www.kolzchut.org.il/he/דמי_אבטלה_לעובדים_עצמאים | kol_zchut | he |
  2025-12-02 | 2026-12-13 | cache: kz_selfemp
- kz_employment_service (not cited): https://www.kolzchut.org.il/he/שירות_התעסוקה | kol_zchut | he |
  2026-09-14 | 2026-12-13 | cache: kz_taasuka
- kz_reporting_exemption_income_support (not cited): https://www.kolzchut.org.il/he/פטור_מהתייצבות_בלשכת_התעסוקה_לצורך_קבלת_הבטחת_הכנסה
  | kol_zchut | he | 2026-09-30 | 2026-12-13 | cache: kz_ulpan_exempt | notes: income-support claimants
  in Ministry of Aliyah morning ulpan 5 days a week are exempt from reporting (relevant to
  `btl_income_support_after_first_year`, not to unemployment).
- taasuka_register_guide: https://www.taasuka.gov.il/applicants/registertolishkaguide/ | מדריך רישום
  לשירות התעסוקה | gov_taasuka (proposed) | official | he | 2026-03-08 (published) | 2026-12-13 | none |
  cache: tsk_registerguide
- taasuka_unemployment_info: https://www.taasuka.gov.il/applicants/dmeiavtala1/ | מידע לתובע דמי אבטלה |
  gov_taasuka | official | he | none shown | 2026-12-13 | cache: tsk_dmeiavtala
- taasuka_reporting: https://www.taasuka.gov.il/applicants/avtalappearance/ | תהליך התייצבות בשירות
  התעסוקה והתנהלות בעת העדרות - לתובעי אבטלה | gov_taasuka | official | he | none shown | 2026-12-13 |
  cache: tsk_avtalappearance
- taasuka_digital_track: https://www.taasuka.gov.il/applicants/digital_service/ | חדש! מסלול שירות דיגיטלי
  | gov_taasuka | official | he | none shown | 2026-12-13 | cache: tsk_digital
- taasuka_login (not cited): https://www.taasuka.gov.il/applicants/bureauregister/ | personal-area login;
  says the personal-area account is not bureau registration and bureau registration needs a CV |
  gov_taasuka | he | 2026-12-13 | cache: tsk_bureauregister. Site robots.txt allows all.
- nbn_unemployment_procedures: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/unemployment-procedures/
  | Unemployment Procedures | nbn | organization | en | 2026-09-14 (modified) | 2026-12-13 | none |
  cache: nbn_unemp_proc
- nbn_unemployment_olim (not cited): https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/unemployment-benefits-for-new-olim/
  | Unemployment Benefits for New Olim (about dmei kiyum) | nbn | en | 2026-06-01 | 2026-12-13 |
  cache: nbn_unemp_olim

## For the main session

- **New publisher id:** `gov_taasuka` = Israeli Employment Service (taasuka.gov.il), official. Add to the
  table in docs/research/WRITING.md.
- **Conflict entries:** none new. Add `btl_unemployment_benefit` to BTL-2 in docs/content-conflicts.md
  (resolved, law shown, NBN named in the visible note).
- **Follow-up edit (another file, not made):** `btl_income_support_after_first_year` has a note on
  unemployment benefit; once this task is in, that note can shrink to a pointer, and docs/gov-il-pages.md
  row 97 can list `btl_unemployment_benefit` too. The `btl_unemployment_eligibility` candidate in
  docs/research/bituach-leumi.md is superseded.
- **Owner questions (docs/blockers.md, optional):** (1) Show the 2026 daily maximum and the rate tiers
  (they change every January), or link to BTL's calculator only? (2) Should olim who work remotely for a
  foreign employer be asked (`employer_location`) so the task can warn them that such work may not count
  unless they paid contributions themselves (BTL only)?
- **Questions:** no change needed.
- **Snapshots:** persona and matrix snapshots change for this task (16 lines), but the same snapshot
  files also change for other H2 agents' new tasks, so they were not updated here (vitest -u would take
  in other agents' tasks).
