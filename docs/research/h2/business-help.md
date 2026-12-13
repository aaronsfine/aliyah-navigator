# H2: Ministry of Aliyah help setting up a business

Fetched 2026-12-13. Researcher: H2 business-help agent. Draft task:
`content/tasks/work/moia_business_support.yaml` (unverified). Fetched text is in
`.fetch-cache/h2-business-help/` (gitignored); cache file names are given per source below.

## Summary

The Ministry of Aliyah and Integration has a business entrepreneurship division that helps olim open
a business or grow an existing one: an assessment of the idea, business counseling and a business
plan, courses and workshops, and loans on special terms from a ministry fund. The help is given
through business centers for olim and returning residents (Maalot), funded by the ministry and run by
outside operators (MATI centers), plus a business information line. Olim are eligible up to 10 years
from aliyah. One source (Kol Zchut, April 2026) says the counseling rights at two operators (Netanya,
Holon) ended; the other sources, one dated 2026, still describe the program. The gov.il pages that
would settle this are blocked (403).

The four existing self-employed tasks (`tax_open_business_file`, `btl_open_self_employed_file`,
`tax_annual_return_self_employed`, `work_pension_self_employed`) cover registration, Bituach Leumi,
the annual return and pension. This note adds only the ministry's help; the draft's last step points
to the registration tasks instead of repeating them. The earlier candidate `moia_business_support`
(docs/research/aliyah-ministry.md, dropped over MOIA-9) is the same task; this draft revives it as
unverified with the conflict kept open.

## Task candidates

### moia_business_support: Get business counseling for olim from the Ministry of Aliyah (optional)
- Category: work
- Who it applies to: olim up to 10 years from aliyah who want to open a business or develop one (F1, F2).
- Rule sketch: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `work_situation` includes
  `self_employed` (same rule as `tax_open_business_file`). Priority optional; window 0-3652 days from
  arrival, hard deadline (the right ends), so it shows under long_running.
- Facts:
  - F1 [applies_if] The ministry's business entrepreneurship division runs programs for olim (and
    returning residents) who want to open their own business, and helps grow existing businesses. |
    sources: moia_guide_new_immigrant_2023 (p.49), moia_2binisrael_program, nbn_small_business,
    mati_jerusalem_maalot. Agree (gov_aliyah, nbn, mati_jerusalem).
  - F2 [applies_if / timing] Eligible up to 10 years: "from aliyah" (guide table, one-time help:
    guidance, professional counseling, loan), "up to 10 years in Israel" (NBN), "up to 10 years from
    arrival in Israel" (Maalot Jerusalem). Returning residents: up to 2 years from return (Maalot
    Jerusalem; out of scope). | sources: moia_guide_new_immigrant_2023, nbn_small_business,
    mati_jerusalem_maalot. Agree on 10 years; wording of the start date differs.
  - F3 [steps] The help is given through Maalot (business centers for olim and returning residents),
    funded by the ministry; their counselors make a first assessment of the idea, accompany the
    entrepreneur from idea to opening, prepare a business plan, estimate the starting capital and the
    risk. Ask the ministry's absorption counselor or the district entrepreneurship coordinators. |
    sources: moia_guide_new_immigrant_2023 (Hebrew official). Single publisher; soft fact, may rest on
    the Hebrew official page. Maalot Jerusalem (needs-mapping meeting with a first opinion) and MATI
    Holon (mapping and first evaluation, feasibility or business model, business plan) agree.
  - F4 [steps] The program's services: information on tax, banks and transferring money to Israel;
    business model; business plan for financing; business plan for a startup; counseling and a
    mentor in entrepreneurship and tax, for new and existing businesses; enrichment workshops. |
    sources: moia_2binisrael_program (gov_aliyah, undated). Maalot Jerusalem and MATI Holon (2021)
    list the same kinds of service.
  - F5 [steps] Courses about opening, running and financing a business; Hebrew courses often, English
    ones less often (Jerusalem, Ramat Gan, Haifa, Beit Shemesh, Raanana). | sources: nbn_small_business.
    Maalot Jerusalem: workshops and courses free or subsidized. MATI Holon (2021): list of workshop
    topics. The city list is NBN only (not used in the draft).
  - F6 [steps] Loans: the division gives loans on easy terms (guide); the information line gives
    information on financing and loans on special terms from the ministry's leveraged fund for
    business entrepreneurship (2binisrael); Kol Zchut's ministry page lists loans among the
    entrepreneurship help (2025-08-14); NBN: information and guidance on securing business loans. |
    sources: moia_guide_new_immigrant_2023, moia_2binisrael_info_center, kz_moia_office,
    nbn_small_business. Agree that loans exist; no fetched source gives current terms, amounts or
    who decides.
  - F7 [where] A Maalot center, or the ministry's business information line (gives information in
    Hebrew, English, Russian, French and Spanish about Maalot counseling, workshops, loans and business
    clubs). The 2023 guide lists the division's office in Jerusalem, a national business line and four
    Maalot centers (North, Netanya and Sharon, Gush Dan and Shfela, South) with phone numbers. |
    sources: moia_guide_new_immigrant_2023, moia_2binisrael_info_center (both gov_aliyah). Single
    publisher; numbers from 2023 left out of the draft. Maalot Jerusalem is run by MATI Jerusalem
    (mati_jerusalem_maalot), which the guide's 2023 list does not name.
  - F8 [cost] Counseling free for olim up to 10 years, courses highly subsidized, up to 20 hours of
    free mentoring (NBN). Maalot Jerusalem: mapping meeting, workshops and courses free or subsidized,
    up to 20 hours of counseling free, business plan for financing at a subsidized NIS 250. MATI Holon
    (2021): up to 5 hours to set up a business, up to 20 for an existing one, free; NIS 20 a workshop;
    also up to 5 hours of household-budget counseling. | sources: nbn_small_business,
    mati_jerusalem_maalot, mati_holon_olim. NBN and Maalot Jerusalem agree on free counseling and 20
    hours; the NIS 250 is Maalot Jerusalem only; Holon is stale (see Conflicts).
  - F9 [steps] Benefits are given only after the ministry confirms eligibility. | sources:
    mati_jerusalem_maalot only. Not in the draft's reader text.
  - F10 [notes_if] Kol Zchut removed its page on business counseling for olim by the entrepreneurship
    centers in Netanya and Holon because those rights ended (page dated 2026-04-16). | sources:
    kz_business_counseling_removed. Shown as a source note.
  - F11 [notes_if, not used] Before aliyah: free counseling by email or phone while abroad, then help
    after arrival; courses and webinars abroad; a "GOLD" track for planned investments over NIS 1
    million. | sources: moia_2binisrael_pre_aliyah, moia_2binisrael_contact (gov_aliyah, undated).
    Single publisher, undated; left out of the draft (the task starts at arrival).
- Agreement: F1, F2 agree across gov_aliyah, NBN and Maalot Jerusalem. F3, F4, F7 are gov_aliyah only
  (F3 and F4 are soft facts on a Hebrew official source). F6 has three publishers that loans exist but
  no terms. F8: two publishers (NBN, Maalot Jerusalem) on free counseling and 20 hours; NIS 250 single.
  F10 conflicts with the rest (MOIA-9).
- Problems: Maalot Jerusalem (`mati_jerusalem`) and MATI Holon (`mati_holon`) are not yet publisher
  ids with a reader name (tests/app/publisher-names.test.ts), so the draft YAML does not cite them;
  their facts are in notes_for_review. The 2023 guide is three years old. The 2binisrael site shows
  no dates (its footer mentions 2020).

Not made into tasks:
- The general state-guaranteed loan funds for small and medium businesses (Accountant General with
  the Small and Medium Business Agency) and the agency's Maof counseling and "Yozmim Esek" course:
  open to everyone, not olim-specific (sba_state_guaranteed_loan, sba_maof, sba_yozmim_course;
  kz_business_portal lists them). Could be a later general "business help" note.
- The Jewish Agency's business center, listed by Kol Zchut's portal for olim: its page was not fetched.
- The ministry's startup track (preferential loans, subsidized business plan for tech entrepreneurs):
  seen only as a gov.il search result; unfetchable.
- Customs exemption on machines and equipment for an oleh's business (guide p.48, up to USD 36,000 in
  2023, within 3 years): belongs to the customs area; not researched further.

## Documents

None. Maalot Jerusalem says the ministry must confirm eligibility first; no source lists documents to
bring. `doc_teudat_oleh` may fit once a source says so.

## Questions needed

None. `work_situation: self_employed` is the closest; nothing asks whether someone plans to open a
business. If the owner wants employees or people not working who plan a business to see this, a
`plans_business` boolean would be needed (not proposed for now).

## Conflicts

- MOIA-9 (existing, update proposed). Whether the ministry's business counseling for olim continues.
  Kol Zchut (kz_business_counseling_removed, 2026-04-16): the page on counseling by the Netanya and
  Holon entrepreneurship centers was removed because the rights ended. Against: NBN (2026-06-04): free
  counseling, courses, loan guidance, 20 hours of mentoring for olim up to 10 years; Maalot Jerusalem
  (2026-01-17): the program with 20 free hours; the ministry's guide (2023) and undated business site.
  Newer wins would favor NBN (2026-06-04), but the Kol Zchut page may be about those two operators
  only (a tender change), so it is not clearly the same rule. Left open; the draft shows a source note.
- Counseling hours (proposed MOIA-x, minor). Up to 20 hours (NBN 2026-06-04; Maalot Jerusalem
  2026-01-17) vs up to 5 hours to set up a business and 20 for an existing one (MATI Holon, page
  modified 2021-07-21). Newer wins: 20 hours. Not a deadline. The draft does not show hours.

## Hebrew vs English

- No English official page was read (gov.il en pages 403). NBN's English page agrees with the Hebrew
  guide on 10 years and the kinds of help, names MATI rather than Maalot, and links to mati.org.il.
- MATI Holon's English page (2021) is older than its Hebrew-language site's olim program and gives
  hours that differ from the newer sources.

## Unfetchable / dead

- https://www.gov.il/he/service/business-centers-new-immigrants-and-returning-residents (Maalot centers
  service page): 403 in plain fetch and fetch-rendered; archive snapshots 2025-06-09 and 2025-09-13,
  more than 12 months old. Would settle MOIA-9, eligibility, cost (a NIS 250 self-payment is in the
  search snippet), centers. Upgrades `moia_business_support` (applies_if, timing, where, cost).
- https://www.gov.il/en/service/business-centers-new-immigrants-and-returning-residents: 403; archive
  only a 2025-01 403.
- https://www.gov.il/he/service/establishing-startup-new-immigrants-returning-residents (startup track):
  403; archive 2025-09 (too old). Would allow a startup note or task.
- https://www.gov.il/he/service/new-immigrants-returning-residents-business-info-center (business
  information line): 403. Upgrades `where`.
- https://www.gov.il/he/departments/units/business_and_tax (the division's unit page): 403.
- https://www.startup-israel.org.il/he/ (startup site named in the guide): no response.
- Kol Zchut pages guessed by title (state-guaranteed loan, Maof counseling, Jewish Agency business
  help) returned 404; not real page names, not cited.

## Sources

- moia_guide_new_immigrant_2023: https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF
  | Guide for the New Immigrant, 9th ed. (p.49 help setting up a business; help table; p.98; contacts
  p.115) | publisher: gov_aliyah | kind: official | lang: he | last_updated: 2023-11-08 | fetched:
  2026-12-12 (owner's copy, `.fetch-cache/g1/moia-guide-2023.txt`, read 2026-12-13)
- moia_2binisrael_program: http://www.2binisrael.org.il/index.php?dir=site&page=content&cs=3033 |
  סיוע ליזמים עולים ותושבים חוזרים | publisher: gov_aliyah (the ministry's entrepreneurship site,
  listed in its guide) | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-13 |
  cache: bin_3033.*
- moia_2binisrael_info_center: http://www.2binisrael.org.il/index.php?dir=site&page=content&cs=3021 |
  מוקד מידע עסקי | gov_aliyah | official | he | none shown | 2026-12-13 | cache: bin_3021.*
- moia_2binisrael_pre_aliyah: http://www.2binisrael.org.il/index.php?dir=site&page=content&cs=3015 |
  help before aliyah | gov_aliyah | official | he | none shown | 2026-12-13 | cache: bin_3015.* | not in YAML
- moia_2binisrael_contact: http://www.2binisrael.org.il/index.php?dir=site&page=content&cs=5015 |
  counseling request | gov_aliyah | official | he | none shown | 2026-12-13 | cache: bin_5015.* | not in YAML
- moia_2binisrael_home: http://www.2binisrael.org.il/ | home | gov_aliyah | official | he | none shown
  (footer 2020) | 2026-12-13 | cache: binisrael.* | not in YAML
- nbn_small_business: https://www.nbn.org.il/life-in-israel/employment/business-entrepreneurship/running-a-small-business-in-israel/
  (redirected from the aliyahpedia URL) | Running a Small Business in Israel | nbn | organization | en |
  2026-06-04 (site metadata; published 2021-07-26) | 2026-12-13 | translation: none | cache:
  nbn_small_business.*
- mati_jerusalem_maalot: https://www.mati.org.il/%d7%9e%d7%a2%d7%9c%d7%95%d7%aa-%d7%99%d7%a8%d7%95%d7%a9%d7%9c%d7%99%d7%9d/
  | מעלו"ת ירושלים - מט"י ירושלים | publisher: mati_jerusalem (proposed) | kind: organization | lang:
  he | last_updated: 2026-01-17 (site metadata) | fetched: 2026-12-13 | cache: mati_jlm_maalot.* |
  not in YAML until the publisher id has a reader name
- mati_holon_olim: https://www.mati-holon.org.il/new-immigrants-and-returning-residents/ | New
  immigrants and returning Citizen | mati_holon (proposed) | organization | en | 2021-07-21 (site
  metadata) | 2026-12-13 | cache: mati_holon.* | stale; Kol Zchut says Holon's counseling ended
- kz_moia_office: https://www.kolzchut.org.il/he/משרד_העלייה_והקליטה | kol_zchut | he | 2025-08-14 |
  2026-12-13 | cache: kz_moia.*
- kz_business_counseling_removed: https://www.kolzchut.org.il/he/ליווי_וייעוץ_עסקי_לעולים_ותושבים_חוזרים
  | (removed page) | kol_zchut | he | 2026-04-16 | 2026-12-13 | cache: kz_removed.*
- kz_business_portal: https://www.kolzchut.org.il/he/יזמות_עסקית | portal | kol_zchut | he |
  2025-05-14 | 2026-12-13 | cache: kz_yazmut.* | not in YAML (does not list the Maalot centers)
- sba_state_guaranteed_loan: https://www.sba.org.il/hb/AidPrograms/Pages/pr10.aspx | הלוואה בערבות
  מדינה | publisher: gov_sba (proposed) | official | he | none shown | 2026-12-13 | cache: sba_pr10.* |
  not in YAML (general, not olim)
- sba_maof: https://www.sba.org.il/hb/MaofServices/Pages/default.aspx | sba_maof.* | not in YAML
- sba_yozmim_course: https://www.sba.org.il/hb/AidPrograms/Pages/pr4.aspx | sba_pr4.* | not in YAML

## What would raise the task to source_checked

- Read the gov.il Maalot service page (and the business information line page) in a browser: settles
  MOIA-9, eligibility wording, cost, current centers.
- Add `mati_jerusalem` to the reader names and cite Maalot Jerusalem for cost and the eligibility check.
- Run `npm run check-links` (2binisrael is plain http).

## For the main session

- New task: `moia_business_support` (work, optional, 0-3652 days from arrival, hard deadline: the
  right ends; long_running). Rule: olim (incl. ezrach oleh, katin chozer) with `work_situation`
  including `self_employed`. Persona `self_employed` gets it; the matrix snapshot gets it wherever
  self_employed is answered or skipped (applies/maybe). Snapshots were NOT updated: the working tree
  also has other H2 agents' new tasks and the U2 changes, so `-u` would bake in more than this task.
  Rerun `npx vitest run tests/personas tests/matrix -u` once all H2 tasks are in.
- Proposed publisher ids (add to `PUBLISHER_NAMES` in src/app/verification.ts and WRITING.md):
  `mati_jerusalem` ("MATI Jerusalem", organization); `mati_holon` ("MATI Holon", organization; stale,
  optional); `gov_sba` ("the Small and Medium Business Agency", official) if the general loans are
  ever used. Note: 2binisrael.org.il was filed as `gov_aliyah` (the ministry's own program site), so it
  adds no independence.
- docs/content-conflicts.md:
  - Update MOIA-9: "Affects: `moia_business_support` (revived as an unverified draft in H2; source
    note shown)". Add the newer values: NBN 2026-06-04; Maalot Jerusalem 2026-01-17; Kol Zchut
    2026-04-16 names only the Netanya and Holon centers.
  - New MOIA-<next> [H2]: counseling hours. Up to 20 hours (NBN 2026-06-04; Maalot Jerusalem
    2026-01-17) vs 5 hours for a new business, 20 for an existing one (MATI Holon, 2021-07-21). Shown:
    not shown (hours left out). Affects `moia_business_support`.
- docs/blockers.md / owner questions:
  1. Publish `moia_business_support` while MOIA-9 is open (with the source note), or hold it until the
     gov.il Maalot page is read? (The aliyah-ministry note said not to publish without an official
     source; the 2023 guide and the ministry's site are official but old or undated.)
  2. Should people not yet self-employed (employee, not working) who plan a business see it? That
     would need a new question.
- docs/gov-il-pages.md: add the Maalot service page (he), the business information line page and the
  startup page, each upgrading `moia_business_support`.
- docs/sources.md: no dead links among cited sources; startup-israel.org.il did not respond.
- Question changes: none.
- `npm run validate`: OK, the task warns "unverified (6 open notes for review)". `tests/validator`
  passes. `tests/app/publisher-names.test.ts` fails on other agents' publishers (irs, fincen,
  us_congress, us_embassy, gov_taasuka), not this task's.
