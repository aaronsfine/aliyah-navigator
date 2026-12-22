# Content conflicts (C1; updated in C1.1 to C1.5)

One entry per conflict: two or more sources disagreeing about the **same** rule. Compiled from the
"Conflicts" sections of the notes in `docs/research/`, `docs/research/pending-for-sources.md` and
the `notes_for_review` entries in the content YAML whose issue says the sources disagree. All
pages were fetched on 2026-12-09; the date after each source is the page's own last-updated date
(or "no date" if none is shown).

How the shown value is chosen (CLAUDE.md, `docs/research/WRITING.md`):

- Law or regulation text wins over everything.
- Otherwise the most recently updated source wins, and the conflict is still logged here.
- Deadline conflicts show the **earliest** date as the deadline, with a visible note naming the later
  date and both sources.
- Every item with an open conflict stays `unverified`, with the conflict in `notes_for_review`.
- C1.4: a conflict settled by one of the first two rules and disclosed to the reader in a visible
  field is kept in `notes_for_review` with `resolved: true`, `rule` and `shown_in`; it no longer
  blocks `source_checked`. "Newer wins" never settles a deadline; undated sources and "both are
  shown" are not rules, so those conflicts stay open.
- C1.5: an owner decision also settles a conflict (`rule: owner_decision`, shown in the app as
  "Owner decision"). It settles the conflict only: a fact the owner chose that rests on one
  publisher still fails the two-source rule.

## Resolved in content (C1.4)

Marked `resolved` in the YAML (the rule in brackets). Where the other value was not yet visible to
the reader, a short sentence was added naming it.

- Law wins: ID-1 (`travel_first_three_months`, `doc_exit_approval`), ID-3 and ID-4
  (`israeli_passport_after_first_year`), ID-7 (`child_teudat_zehut_at_16`, `_turns_16`), BTL-1
  (`btl_report_not_working`, `btl_health_exemption_extension`), BTL-2, HEALTH-1, TAX-2
  (`tax_2026_israeli_income_exemption`, `tax_annual_return_self_employed`, `doc_tax_form_116ain`),
  TRANSPORT-1, TRANSPORT-2, TRANSPORT-4, EDU-1 (`edu_register_children_school`,
  `edu_register_next_year`), EDU-2, HOUSING-2, WORK-3 (two notes), WORK-4, WORK-5, WORK-6, WORK-7, WORK-14, WORK-16, WORK-17 (V1), WORK-19, WORK-20, WORK-21 (R1),
  BANK-1 (`banking_open_account`, `doc_teudat_oleh`); WORK-26, WORK-27, WORK-29 and WORK-31 (R2).
- Newer wins: ID-6 (`biometric_teudat_zehut`, `doc_teudat_zehut_sefach`), ID-10
  (`receive_arrival_documents`, `doc_temporary_teudat_zehut`), MOIA-1, MOIA-3/4, MOIA-5, MOIA-11,
  MOIA-12, MOIA-13, WORK-12 and WORK-15 (V1), TRANSPORT-5, ARMY-8 (`army_religious_exemption_women`,
  `doc_religious_exemption_declaration`).
- Owner decision (C1.5): MOIA-10 (`moia_ulpan`), ARMY-3 (`army_older_olim_info`), ARMY-9
  (`army_check_service_obligation`), TRANSPORT-3, and the per-fund supplementary-insurance rules
  (`health_supplementary_insurance`). Owner decision (T2, 2026-12-10): WORK-1 for the teacher items; WORK-24 (D1, 2026-12-10; dietitians 2026-12-11); WORK-30 (2026-12-11); ARMY-10 (2026-12-22).
  For ARMY-3 and ARMY-9 the C1.2 decision was to show the IDF's
  line only, so the other value is not on screen; the note says so.
- Still open (C1.4 list; MOIA-10, ARMY-3, ARMY-9 and TRANSPORT-3 have since been settled by owner
  decision): ID-2, ID-5 (a legal reading, not a rule), ID-9 (undated page), MOIA-2, MOIA-6 to
  MOIA-10, BTL-3, BTL-4, HEALTH-2 to HEALTH-6, TAX-3, TAX-4, CUSTOMS-1 to CUSTOMS-6, TRANSPORT-3
  (single publisher), EDU-3, ARMY-1 to ARMY-7, ARMY-9 (owner decision, not a rule), HOUSING-1,
  WORK-2, WORK-8, WORK-9, WORK-18, WORK-22, WORK-23, WORK-25, WORK-28 (WORK-1 settled by owner decision in T2).

Per owner decision, differences between health funds, municipalities or banks are not conflicts;
they are in the last section. The ids in each entry ("Affects") are task and document ids in
`content/`. The original label in the notes (e.g. status-ids C1) is given in brackets.

## Most important conflicts

Those that change a deadline, who is eligible, or money.

1. **TAX-1. End of the 2026 Israeli-income exemption window**: resolved in C1.2. The Tax
   Authority's notice (read in a browser) extends the law's 31.12.2026 to 10.02.2027 under
   Basic Law: The Knesset s.38. Shown as an arrival-window rule, not a deadline.
2. **HEALTH-1. 90 days to register with a health fund, for people who became olim in Israel**:
   counted from the status date (law, BTL) vs from arrival (Kol Zchut). Deadline. Law shown.
3. **BTL-1. National insurance exemption for olim who don't work**: 12 months (law, BTL) vs 6 months
   extendable by 6 (Kol Zchut). Money. Law shown.
4. **ID-1. How long an oleh may travel on the foreign passport**: 3 months with an exit approval
   reusable to day 110 (PIBA procedure, Kol Zchut, Jewish Agency) vs 120 days (NBN). Deadline.
   3 months shown.
5. **TRANSPORT-1. What restarts the one year of driving on a foreign licence**: a stay abroad of 14
   consecutive days before entry, under conditions (regulation, re-read in C1.3) vs 6 months abroad
   (Ministry of Transport and Tax Authority pages, NBN). Deadline. Law shown; no reset promised.
   Resolved in C1.4 (law wins).
6. **BTL-2. Qualifying period for unemployment benefit**: 12 calendar months in the last 18, partial
   months count (law, BTL) vs 12 consecutive months or 300 days (NBN). Eligibility. Law shown.
7. **MOIA-5. Rent assistance for arrivals from 1 March 2024**: resolved in C1.3. The Housing
   Ministry page gives the 7th month for 24 months (month 30), as Kol Zchut and NBN's rights page
   do; NBN's "four years" is outdated.
8. **TAX-2. How to claim the 2026 exemption**: during the year on form 116ע or in the annual return
   (Tax Authority circular) vs only as a refund after the year (Kol Zchut). Money and timing.
   Circular shown.
9. **MOIA-10. How long olim can start a free ulpan**: 18 months from aliyah (Kol Zchut, NBN) vs
   tuition covered up to 10 years, tuition only after the first year (Ministry of Aliyah page).
   Deadline. C1.5 owner decision: 10 years shown as the current rule, with a note on the temporary
   order and the 18-month base rule.

## Status and ID documents (status-ids.md)

### ID-1. Travelling on the foreign passport after aliyah [status-ids C1]
- Values:
  - Exit approval valid until 110 days after aliyah; an Israeli document is needed after 3 months:
    PIBA procedure 3.3.0001 (`gov_population`, archive snapshot 2026-08-28).
  - 3 months: Kol Zchut (2026-01-04); Jewish Agency (English and Hebrew, no date).
  - 0 to 120 days: NBN passport page (2026-08-24).
- Shown: 3 months (written as 90 days) as the limit, with the procedure's day 110 and NBN's 120 days in
  a visible note. The procedure is official procedure text, and the deadline rule shows the
  earliest date.
- Affects: `travel_first_three_months`, `doc_exit_approval`.

### ID-2. End of the temporary relief (travel on a foreign passport without an exit approval) [status-ids C2]
- Values: through 31.12.2026 and, in another paragraph, through 30.09.2026 (NBN passport page,
  2026-08-24); through 30.09.2026 (NBN first-steps page, 2026-11-16). One publisher; no official
  page fetched.
- Shown: neither date as fact. A note gives both dates and tells the user to check with the
  Population Authority. Needs the PIBA announcement (URL not found).
- Affects: `travel_first_three_months`, `doc_exit_approval`.

### ID-3. Passport for an oleh who does not meet the 60% presence test [status-ids C3]
- Values: a 5-year passport if the oleh was in Israel 60% of the period, re-checked later (PIBA
  procedure 3.3.0001, snapshot 2026-08-28; Kol Zchut 2026-01-04) vs a 1-year passport after a full
  consecutive year (NBN, 2026-08-24).
- Shown: the procedure (official procedure text; Kol Zchut agrees).
- Affects: `israeli_passport_after_first_year`.

### ID-4. Basis of the 60% test for the first passport [status-ids C4]
- Values: 60% of the time from aliyah to the application (PIBA procedure, snapshot 2026-08-28) vs 60%
  of the first year (NBN, 2026-08-24).
- Shown: the procedure.
- Affects: `israeli_passport_after_first_year`.

### ID-5. Who is covered by the Law of Return s.4A [status-ids C5]
- Values: child, grandchild, spouse, and spouse of a child or grandchild (law text, Wikisource, edited
  2023-07-19) vs the same plus widows and widowers (Jewish Agency, English and Hebrew, no date).
- Shown: the law's wording. Search results mention a Supreme Court ruling on widows (news, not
  confirmed) and bills to remove the grandchild clause (none found passed); the content owner should
  check practice.
- Affects: `doc_law_of_return_proof`.

### ID-6. How the biometric Teudat Zehut is delivered [status-ids C6]
- Values: courier to the registered address, handed over with a code (Kol Zchut, 2026-08-24) vs
  courier in 7-10 business days and, further down the same page, pickup at a bureau within 10
  business days (NBN, 2026-07-27).
- C1.3: the Population Authority's service page (2025-04-10) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`): Israel Post registered mail to
  the registered address, handed over with the delivery code; the nearest post office if no one is
  home; the card arrives activated.
- Shown: delivery to the registered address with a code (the official page and Kol Zchut agree;
  "courier" and "Israel Post registered mail" are taken as the same delivery). NBN's pickup text is
  not followed; the items stay unverified while it is listed.
- Affects: `biometric_teudat_zehut`, `doc_teudat_zehut_sefach`, `child_teudat_zehut_at_16`,
  `child_teudat_zehut_turns_16`.

### ID-7. Which parent attends a minor's first Teudat Zehut [status-ids C7]
- Values: a parent attends only if the minor agrees to fingerprint storage (Kol Zchut, 2026-08-24)
  vs one parent always attends with a 16-17-year-old, both if the parents are not married (NBN,
  2026-07-27).
  C1.1: Population Authority procedure 2.18.0001 (2021 version, open-data copy): the minor must
  attend; a parent is needed only to consent to storing fingerprints (form MR39), not for the
  card itself.
- Shown: the procedure's rule (law-level procedure text wins; Kol Zchut agrees). NBN's rule is not
  followed. The items stay unverified because the procedure copy is from 2021 and partly outdated
  (ID-8); the current gov.il version should be checked.
- Affects: `child_teudat_zehut_at_16`, `child_teudat_zehut_turns_16`.

### ID-8. Teudat Zehut validity without stored fingerprints [status-ids C8, C1.1]
- Values: 5 years without fingerprint storage, 10 with it (procedure 2.18.0001, 2021-04-18; form
  MR41, 10/2017) vs 10 years with no such split (ID validity regulations reg. 2(a), Wikisource
  page edited 2026-03-22; Kol Zchut, 2026-08-24: 10 years either way since 2022-07-01).
- Shown: 10 years (law text wins, and it is the most recent). Not used in the new tasks; it
  shows the procedure copy is partly out of date.
- Affects: `biometric_teudat_zehut` (already shows 10 years).

### ID-10. How long the temporary Teudat Zehut is valid [C1.4]
- Values: 3 months (Population Authority service page, 2025-04-10; Kol Zchut, 2026-08-24; NBN) vs
  9 months (the Ministry of Aliyah's Hebrew Guide for the New Immigrant, 9th edition, 2023; gov.il pass 3, `docs/research/gov-il-pass-3.md`).
- Shown: 3 months (the newer official page), with a note naming the guide's 9 months.
- Affects: `receive_arrival_documents`, `doc_temporary_teudat_zehut`.

### ID-9. Teudat maavar fee [C1.3]
- Values: NIS 110 online (November-February), 145 online (March-October), 165 at the bureau, the
  same under 18 (Population Authority fee table, updated 2026-01-06, amounts as of 2026-01-01) vs
  NIS 105 / 135 / 155 (the Population Authority's teudat maavar service page, fee block undated).
  Both (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`). One publisher, so a single source either way.
- Shown: the dated fee table, with a note giving the service page's figures. Soldiers and
  national-service volunteers pay half (service page).
- Affects: `teudat_maavar_first`, `doc_teudat_maavar`.

## Ministry of Aliyah (aliyah-ministry.md)

### MOIA-1. Restarting the absorption basket after a trip abroad
- Values: visit the branch with the passport entry stamp, about 14 days' wait (Ministry of Aliyah
  booklet, `gov_aliyah`, archive snapshot 2026-10-08; Kol Zchut 2026-10-21) vs restarts
  automatically 14 days after return (NBN, 2026-03-25).
- Shown: the branch visit (official source; Kol Zchut is also the most recent). NBN's view is in the
  note.
- Affects: `moia_sal_klita`.

### MOIA-2. Katin chozer: allowed stay in Israel before status
- Values: up to 4 months per calendar year (Ministry of Aliyah booklet, snapshot 2026-10-08;
  procedure 1.001 also mentions it, but its snapshot is older than 12 months) vs less than one year
  in total (NBN, 2026-03-25).
- Shown: as a note, following the official booklet (no years-abroad question, owner decision).
- Affects: `moia_sal_klita`.

### MOIA-3. Child age band in the basket tables
- Values: 4-18 (Ministry of Aliyah booklet, 2024 figures) vs 4-17 (NBN calculator, 2026-03-18).
- C1.3: the Ministry of Aliyah's basket page (2026-11-05) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) gives 4-18.
- Shown: 4-18 (official and newest).
- Affects: `moia_sal_klita`.

### MOIA-4. Basket amounts
- Values: 2024 official figures (booklet) vs 2026 NBN figures, which are internally inconsistent
  (single person 21,194 vs 21,694; 2025 vs 2026 header). Different years, so not a true conflict.
- C1.3: the Ministry of Aliyah's 2026 table (2026-11-05) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`): single 21,694, single parent
  35,071, couple 41,359; children 0-4 12,831, 4-18 8,521, son or daughter 18-21 11,039; family of 6+
  5,918; pre-retirement and retirement-age totals. It matches NBN's 2026 table except the 18-21
  amount (NBN 11,300) and the band (MOIA-3).
- Shown: the official 2026 table, in a note; the 18-21 difference stays in `notes_for_review`.
- Affects: `moia_sal_klita`.

### MOIA-5. Rent assistance: how long, for arrivals from 1 March 2024
- Values: until month 30 after aliyah (Kol Zchut 2025-03-02; NBN rights page 2026-03-25) vs up to four
  years (NBN rent-assistance page, 2025-09-03).
- C1.3: the Housing Ministry page (2026-10-12) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`): from the 7th month after status, for 24
  months.
- Shown: **resolved**: month 7 to month 30. C1.4: the "four years" value is named again in a short
  visible note, so the resolved note discloses it.
- Not a conflict (C1.4): the 2023 guide (the Ministry of Aliyah's Hebrew Guide for the New Immigrant, 9th edition, 2023; gov.il pass 3, `docs/research/gov-il-pass-3.md`) gives the earlier rule (from month 8 to the end of
  year 5, year 6 for single parents). That is the rule for arrivals up to 29 February 2024, a
  different arrival cohort, which the task already describes; the guide is a second publisher for it.
- Affects: `housing_rent_assistance_olim`.

### MOIA-6. Dmei kiyum: late applications
- Values: not paid retroactively, apply in month 7 (NBN, 2025-07-28) vs a late application may get
  one retroactive month on the counsellor's recommendation (Kol Zchut, 2025-03-02).
- Shown: apply in month 7 (earliest; NBN is also more recent), with a note.
- Affects: `moia_dmei_kiyum`.

### MOIA-7. Dmei kiyum amounts
- Values: 1,730-4,400 NIS a month, 2021 figures (Kol Zchut, 2025-03-02) vs 1,524-4,400 NIS with
  income ceilings 2,680-4,836 (NBN, 2025-07-28, chart undated).
- Shown: amounts left out; the gov.il tables are unfetchable.
- Affects: `moia_dmei_kiyum`.

### MOIA-8. Private ulpan voucher: terms
- Values (Kol Zchut 2025-03-10 vs NBN 2025-10-28): 3 payments (40/30/30) tied to attendance and the
  final exam, claimed within a year vs 2 instalments; up to the amount paid, max 5,000 NIS, no
  copay vs a 200 NIS non-refundable copay in years 2-10; minimum hours by group size and use before,
  after or instead of ulpan aleph vs usually 200 hours, up to 12 students, and only after a public
  ulpan in the first 2 years.
- Shown: both versions, named, in the steps and notes. No official text was fetched.
- Affects: `moia_private_ulpan_voucher`.

### MOIA-9. Ministry of Aliyah business support
- Values: the business-consulting centres ended (Kol Zchut, 2026-04) vs free MATI services for olim
  up to 10 years (NBN, 2026-06).
- Shown: not built in C1 (the notes say not to publish without an official source). H2 revived it
  as an unverified draft with a source note; newer values: NBN 2026-06-04 and Maalot Jerusalem
  2026-01-17 still describe the help; Kol Zchut 2026-04-16 names only the Netanya and Holon centers
  as ended. Owner question in `docs/blockers.md` ("H2 decisions").
- Affects: `moia_business_support` (H2, unverified).

### MOIA-10. How long olim can start a free ulpan [C1.3]
- Values: 18 months from aliyah (Kol Zchut; NBN rights page) vs tuition covered up to 10 years from
  aliyah, with only the tuition exemption (no living-cost help) for those who start after the first
  year (Ministry of Aliyah ulpan page, 2026-10-20) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`). Possibly two different rights (living-cost
  support vs tuition), but no source says so.
- Shown: 18 months as the deadline (the earliest date), with a visible note giving the 10 years and
  both sources (deadline rule).
- C1.4: the 2023 guide (the Ministry of Aliyah's Hebrew Guide for the New Immigrant, 9th edition, 2023; gov.il pass 3, `docs/research/gov-il-pass-3.md`) explains the two figures: 18 months is the base rule and a temporary
  order extends it to 10 years.
- **C1.5, owner decision:** show 10 years as the current rule (the deadline), with a visible note
  that it comes from a temporary order, that the base rule is 18 months, and to start as early as
  possible. Settled (`owner_decision`). The 10 years rests on Ministry of Aliyah pages only, so the
  timing fact is single-publisher and the task stays unverified. Same publisher as the 2026 page, and no law text was fetched, so the
  deadline rule still applies and the conflict stays open; the visible note now gives the explanation.
  Owner decision needed if the 10 years should be shown as the deadline.
- Affects: `moia_ulpan`.

### MOIA-11. Income support ('nitmachim'): single parents' ages [C1.3]
- Values: aged 18-60, youngest child under 7 (Ministry of Aliyah nitmachim page, 2026-06-11)
  (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) vs 18 to retirement age, youngest child up to 7 (Kol Zchut).
- Shown: both, named, in the note.
- Affects: `moia_dmei_kiyum`.

### MOIA-12. The airport basket payment [C1.3]
- Values: loaded onto a card at the airport (Ministry of Aliyah basket page, 2026-11-05) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) vs
  part in cash at the airport and the rest by bank transfer (the Ministry's own booklet, archived
  2026-10-08, 2024 figures).
- Shown: the newer page, with the booklet's description in brackets.
- Affects: `moia_sal_klita`.

### MOIA-13. Rent-assistance service line [C1.3]
- Values: *8583 extension 3 (Housing Ministry page, 2026-10-12) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) vs *2310 (Kol Zchut) vs *5442
  (NBN).
- Shown: all three, the official line first.
- Affects: `housing_rent_assistance_olim`.

### MOIA-15. Business counseling hours [H2]
- Values: up to 20 hours (NBN 2026-06-04; Maalot Jerusalem 2026-01-17) vs 5 hours for a new
  business and 20 for an existing one (MATI Holon, 2021-07-21).
- Shown: not shown (the hours are left out).
- Affects: `moia_business_support`.

### MOIA-14. Ministry of Aliyah information center hours [H1]
- Values: Sunday-Thursday 8:30-16:00 (Kol Zchut, 2025-08-14) vs 8 am-8 pm (NBN emergency page,
  2025-06-17).
- Shown: no hours in `emergency_numbers_and_alerts`; `moia_open_file` shows 8:30-16:00. Open.
- Affects: `emergency_numbers_and_alerts`, `moia_open_file`.

## Bituach Leumi (bituach-leumi.md)

### BTL-1. National insurance exemption for olim who don't work
- Values: 12 months from aliyah (National Insurance Law s.351; BTL Hebrew olim page; BTL English
  "who is exempt" page, no dates) vs 6 months, extendable by 6 with dmei kiyum (Kol Zchut,
  2026-06-03).
- Shown: 12 months (law). Kol Zchut seems to have mixed it up with the health-insurance exemption,
  which really is 6 + 6. The conflict is kept and shown.
- C1.4: the 2023 guide (the Ministry of Aliyah's Hebrew Guide for the New Immigrant, 9th edition, 2023; gov.il pass 3, `docs/research/gov-il-pass-3.md`) also describes 6 + 6 (for the health-insurance exemption). Older
  than the law copy; unchanged, per owner instruction.
- Affects: `btl_report_not_working`, `btl_health_exemption_extension`.

### BTL-2. Unemployment qualifying period
- Values: 12 calendar months with contributions in the last 18, a partial month counts (law s.161;
  BTL, no date; Kol Zchut 2026-10-21) vs 12 consecutive months, or 300 days in 18 months (NBN,
  2026-09-14).
- Shown: the law. NBN's wording looks like an older rule.
- Affects: `btl_unemployment_benefit` (H2; resolved there as `law_wins`, NBN's wording shown in a
  note). `btl_income_support_after_first_year` now only points to that step (H2 review).

### BTL-3. Start of the 6-month health-insurance exemption
- Values: 6 months from the aliyah date (BTL olim page, no date) vs from the day oleh status was
  received (Kol Zchut, 2025-03-02). Differs only for people who got status in Israel.
- Shown: BTL (official; no law text fetched on this point).
- Affects: `btl_health_exemption_extension`.

### BTL-4. Special old-age benefit: men's age limit
- Values: first became resident above age 62 (law) vs 62 and beyond (NBN, 2026-05-09).
- Shown: the rule uses completed age 62 or more; a wording difference to check.
- Affects: `btl_special_old_age_benefit`.

### BTL-5. Returning residents: child allowance through the Ministry of Aliyah
- Values: after 2 years abroad (BTL page) vs 5+ years abroad, or katin chozer / ezrach oleh (Kol
  Zchut 2025-03-02; BTL residency page).
- Shown: nothing; returning residents are future work (owner decision).
- Affects: none in v1.

### BTL-6. When the health waiting period applies after time abroad [H1]
- Values: two years in a row with 182 or more days abroad in each, periods paid up not counted
  (National Health Insurance Law s.58) vs 18 months in a row abroad plus 12 months unpaid (Bituach
  Leumi, undated; Kol Zchut, 2026-10-13).
- Shown: the law's wording, with Bituach Leumi's named in a note. Settled by law text (`law_wins`).
- Affects: `btl_report_stay_abroad`.
- Not a conflict: NBN advises reporting any trip of a month or more; Bituach Leumi says to report
  before leaving and gives no minimum.

### DIS-1. Disabled parking card: how long it is valid, and the 60% condition [H3]
- Values: valid four years and renewed automatically; a document showing at least 60% disability is
  required (NBN, 2023-05-02) vs a permanent card is valid for life and a temporary card is renewed
  with medical documents from the last 3 months, from about 60 days before it ends (Kol Zchut,
  2026-11-09). On the conditions, the law (s.1) and Bituach Leumi make 60% one of three alternative
  conditions, which Kol Zchut follows.
- Shown: both, in a source note. Open: no law text on how long the card is valid was read.
- Affects: `btl_disability_olim` (H3, unverified).

## Health (health.md, pending-for-sources.md)

### HEALTH-1. The 90 days to register with a fund, for people who got oleh status in Israel [pending-for-sources]
- Values: 90 days from the day oleh status was received (National Health Insurance Law s.3A(b)(5);
  BTL olim registration page, no date) vs 90 days from arrival in Israel (Kol Zchut, 2025-03-02).
- Shown: the law, in a note for status changers. (bituach-leumi.md read the BTL page as counting from
  the aliyah date; the YAML follows the law text.)
- Affects: `health_register_fund`.

### HEALTH-2. When an oleh's health cover starts [health C1]
- Values: only after going to the fund and receiving the magnetic card (Kol Zchut, 2025-03-02) vs
  from the registration date (Meuhedet rights page, no date, possibly old) vs from registration,
  backdated to the aliyah date (Maccabi olim page, 2026-05-18); BTL says an oleh's first
  registration takes effect immediately (no date).
- Shown: no promise of backdated cover; the user is told to complete both steps quickly. BTL
  (official) supports "from registration". No law text fetched settles it.
- Affects: `health_activate_membership`.

### HEALTH-3. When online registration opens [health C2]
- Values: about 3 weeks after arrival (BTL olim page; Kol Zchut 2025-03-02) vs from the day of aliyah
  (Maccabi, 2026-05-18).
- Shown: BTL (official).
- Affects: `health_register_fund`.

### HEALTH-4. Leumit supplementary insurance: oleh offer
- Values: no oleh waiver in Leumit's plan rules (November 2025) vs the first 3 months of Gold/Silver
  free for new olim who join within a month (Leumit English Ramat Beit Shemesh page, no date).
- Shown: both, in a note. Leumit's own pages disagree, so this is a conflict even though per-fund
  rules are not.
- Affects: `health_supplementary_insurance`.

### HEALTH-5. Deadline to cancel a switch between funds [health C6]
- Values: by the 20th of the month before the switch (BTL; Kol Zchut) vs by the 15th (Leumit) vs up to
  ten days before (NBN, 2025-01-20). BTL and Kol Zchut also pair the last switch date with
  1 December / 20 November while their own table says 1 November.
- Shown: not used (switching is not a v1 task). BTL would win.
- Affects: none in v1.

### HEALTH-6. Returning residents: length of an "absence year"; address for waiting-period cheques [health C4, C5]
- Values: 182 days abroad in 12 months (law s.58; BTL) vs 183 days (Kol Zchut, 2026-01-15); cheques to
  the Health Insurance unit, Yafo 217 (BTL) vs the head office, Weizman 13 (Kol Zchut, 2026-01-15).
- Shown: nothing (returning residents are future work). Law and BTL would win.
- Affects: none in v1.

Not conflicts (health C7, C8): the 2-month minimum waiting period is consistent with the law; Kol
Zchut and the funds on medical records on switching are compatible in practice.

### HEALTH-7. Meuhedet's quarterly co-payment ceiling [H1]
- Values: NIS 292.57, or 146.28 for an oleh family in its first year (Ministry of Health payments
  circular 2/2026, in force from 1 April 2026) vs NIS 290 / 145 (Meuhedet's page, undated).
- Shown: the circular's figures, with Meuhedet's in a source note. Settled by procedure text
  (`law_wins`).
- Affects: `health_oleh_copay_ceiling`.

### TC-1. Is Tipat Chalav free? [H3]
- Values: free at every station (Ministry of Health, 2026-06-17; Kol Zchut, 2025-07-07; Maccabi,
  2026-01-20) vs given with a patient payment, the family health station fee (National Health
  Insurance Law, Third Addendum, note to s.1; Wikisource revision 2026-09-09). A Maccabi page seen
  only in search results suggests the fund, not the parent, pays that fee.
- Shown: no cost line, and a Source note on the disagreement (owner decision 2026-12-13, H3 #5). Still
  open (the item stays unverified).
- Affects: `health_tipat_chalav_register` (H3, unverified).

### TC-2. Can a child be vaccinated without the vaccination booklet? [H3]
- Values: no, by law (NBN, undated, published 2021) vs yes, the data is in the computer system
  (Ministry of Health, 2026-11-05).
- Shown: neither in `health_tipat_chalav_register`; the Ministry's rule in
  `health_school_vaccinations`. Open (NBN undated).
- Affects: `health_tipat_chalav_register`, `health_school_vaccinations` (H3, unverified).

### TC-3. HPV and school flu vaccine grades [H3]
- Values: HPV a paid vaccine for girls 9 and over (NBN, stale) vs free at school in grades 7-8 for
  girls and boys, catch-up free to age 26 (Ministry of Health) vs HPV for girls in grade 8 (the law).
  School flu vaccine: grades 2-4 (Ministry of Health) vs grades 2 and 4 (Ministry of Education).
- Shown: not in the reader text.
- Affects: none (H3 tasks leave these grades out).

## Tax (tax.md)

### TAX-1. End of the 2026 Israeli-income exemption window [tax C1]
- Values:
  - Until the end of tax year 2026 (31.12.2026): the 2026 olim encouragement law (`knesset`,
    2026-04-02); Tax Authority circular 07/2026 (2026-07-05); Kol Zchut credit-points page
    (2026-05-08, stale on this point).
  - Extended to 10.02.2027 by a Tax Authority notice of 28.10.2026 (an extension of temporary laws
    under the Basic Law: The Knesset): Kol Zchut exemption page (2026-11-09); Tax Authority olim sheet
    (archive snapshot 2026-11-02); NBN (2026-10-25).
- C1.2: the notice itself (gov.il pa281026-1, updated 2026-12-07, read in a browser at the owner's
  request; `docs/research/gov-il-pass-1.md`) extends the window to 10.02.2027 under section 38 of
  Basic Law: The Knesset, and the Tax Authority olim guide (2026-11-01) gives the same window. The
  Ministry of Aliyah Q&A (2026-10-20, "end of 2026") predates the notice.
- Shown: **resolved**. 10.02.2027 as the end of the arrival window, as an eligibility rule (owner
  decision: not a deadline), with a note on the extension. The later-dated official notice states
  its legal basis, so the earliest-date rule no longer applies.
- Affects: `tax_2026_israeli_income_exemption`.

### TAX-2. How to claim the 2026 exemption [tax C2]
- Values: during the year through tax coordination or lower advance payments on form 116ע, or in the
  annual return (Tax Authority circular 07/2026, 2026-07-05) vs cannot be received in advance, only
  as a refund after the tax year (Kol Zchut, 2026-11-09).
- Shown: the circular (the Tax Authority's own procedure). Kol Zchut's text seems to predate it.
- Affects: `tax_2026_israeli_income_exemption`, `tax_annual_return_self_employed`,
  `doc_tax_form_116ain`.

### TAX-3. Purchase tax for olim: must the oleh live in the apartment? [tax C3]
- Values: a home the oleh will live in, which must be their only apartment (Kol Zchut, 2026-03-31) vs
  since 15.08.2024 also an apartment the oleh won't live in, if it is their single residence (NBN
  guest article, 2026-05-10). Regulation 12A requires a residential apartment meeting the
  single-apartment test of sec. 9 of the law and says nothing about living there; sec. 9 was not
  fetched.
- Shown: no residence rule; the user is told to ask. The regulation appears to support NBN.
- Affects: `tax_purchase_tax_oleh`.

### TAX-4. Basic credit points for residents [tax C4]
- Values: 2.25 for every resident (Kol Zchut) vs men 2.5, women 2.75 (Tax Authority olim sheet) vs
  men 2.25, women 3.25 (NBN).
- Shown: not used (not an oleh task).
- Affects: none in v1.

### TAX-5. How long a tax-coordination approval takes [H2]
- Values: usually at once, up to 5 working days when the office handles it (Kol Zchut 2026-08-17)
  vs a proforma online, then an official approval by mail in one to two weeks (NBN 2023-08-09).
- Shown: Kol Zchut's (newer) with a source note; not a deadline. Open until the Tax Authority page
  (gov.il, 403) is read.
- Affects: `tax_coordination`.

Stale figures (not conflicts): NBN's credit-point value (NIS 235, and 242 "in 2024") and osek patur
cap (NIS 120,000 for 2024-2025) are older than the 2026 values (NIS 242 a month; NIS 122,833, Kol
Zchut 2026-08-17, shown with its year). Affects `tax_open_business_file`.

## Customs (customs.md)

### CUSTOMS-1. Tax-free computers and TVs per family [customs C1]
- Values: 3 computers and 3 TVs (NBN customs page, 2026-03-12; Shivat Zion, 2026-03-31) vs 3 computers
  allowed but only 2 tax-free, more than 3 need Communications Ministry approval (NBN shipping
  guide, 2025-04-28, which says it corrects the Tax Authority site's figure of 2) vs 2 computers (a
  third fully taxed) and 2 TVs (Easy Aliyah, no date).
- C1.2: the Tax Authority customs guide for olim (Hebrew, updated 2026-10-21, read in a browser at
  the owner's request) says up to 3 TVs and 3 personal computers per family.
- Shown: **resolved**: 3 TVs and 3 computers (official and most recent; agrees with NBN's customs
  page and Shivat Zion). NBN's 2025 shipping guide and Easy Aliyah are outdated.
- Affects: `customs_release_household_shipment`.

### CUSTOMS-2. Electric cars and the oleh rate [customs C2]
- Values: the general electric-car tax is 48% from January 2026, so an EV buyer won't use the oleh
  benefit (NBN import page, 2025-12-30) vs the electric-car benefit is capped at NIS 22,000, so the
  oleh 50% rate may save more (NBN buying page, 2026-11-25). One publisher.
- C1.2: the Tax Authority notice pa281026-1 shows only that the general reduction for electric cars
  is a temporary order extended to 10.02.2027; it does not compare it with the oleh rate.
- Shown: both, in a note; the buying page is newer. Still open: needs an official comparison.
- Affects: `customs_buy_car_with_oleh_benefit`, `customs_release_imported_vehicle`.

### CUSTOMS-3. Fee to transfer car ownership [customs C3]
- Values: NIS 257 at the post office, 235 online (NBN, 2026-11-25) vs NIS 235 and 222 (Shivat Zion,
  2026-05-18).
- Shown: not used in content. NBN is newer and may reflect a yearly update.
- Affects: none.

### CUSTOMS-4. Cost of a customs inspection [customs C4]
- Values: about NIS 5,500-6,000 (cost table) vs up to NIS 4,500 for a 20' or 7,500 for a 40' container
  (FAQ), both in one shipping company's guest post on NBN (2025-04-28).
- Shown: no inspection figure.
- Affects: `customs_release_household_shipment`.

### CUSTOMS-5. How many oleh-rate cars a married couple gets [C1.2]
- Values: one car between the spouses at the reduced rate (Tax Authority customs guide,
  2026-10-21) vs "one vehicle per oleh", not addressing couples (NBN import page, 2025-12-30).
- Shown: one car per couple (official and most recent).
- Affects: `customs_prepare_vehicle_import`, `customs_release_imported_vehicle`,
  `customs_buy_car_with_oleh_benefit`.

### CUSTOMS-6. Foreign driving licence needed for the car benefit [C1.2]
- Values: a licence from the last country of residence valid on the eve of aliyah (Tax Authority
  customs guide, 2026-10-21) vs a licence valid / issued at least 3 months before aliyah (NBN car
  pages; Shivat Zion). Possibly compatible (the guide may simply not mention the 3 months).
- Shown: both, advising the stricter.
- Affects: `customs_prepare_vehicle_import`, `customs_buy_car_with_oleh_benefit`.

### CUSTOMS-7. Cash limit at the Allenby crossing [H1]
- Values: 2,000 Jordanian dinars, about NIS 10,000 (Kol Zchut, 2025-03-02) vs the law's list of land
  crossings with the NIS 12,000 limit, which does not name Allenby (Prohibition on Money Laundering
  Law, 4th schedule). Kol Zchut also lists Erez where the law lists Rafah (same limit).
- Shown: the reader is told to ask customs at Allenby; Kol Zchut's figure is in a source note. Open.
- Affects: `customs_declare_cash_on_arrival`.

### CUSTOMS-8. "Above" or "at least" NIS 50,000 [H1]
- Values: NIS 50,000 or more (the law) vs above NIS 50,000 (2023 Ministry of Aliyah guide; NBN,
  2026-06-04).
- Shown: the law's wording. The note stays open because the other wording is not named where the
  reader sees it.
- Affects: `customs_declare_cash_on_arrival`.

### CUSTOMS-9. What counts as money for the declaration [H1]
- Values: cash, bank and travelers' checks, bearer securities, negotiable bills and stored-value
  payment cards (law s.1) vs cash and two kinds of check (2001 reporting regulations) vs Kol Zchut's
  reading of the cards as immediate-debit cards.
- Shown: the law's list. Open in the task (the other lists are not named where the reader sees them).
- Affects: `customs_declare_cash_on_arrival`.

### CUSTOMS-10. NBN's cash cap on aliyah flights [H1]
- Values: NBN gives NIS 1,250,000 as a cap on cash carried on an aliyah flight; no law, regulation or
  official page found gives such a cap.
- Shown: not shown.
- Affects: `customs_declare_cash_on_arrival`.

## Transport (transport.md)

### TRANSPORT-1. What restarts the one year of driving on a foreign licence [transport C1]
- Values: one year from the latest entry, counted only if 14 consecutive days abroad came before it,
  for residents who were abroad 1+ year in the prior 2 years (Transport Regulations reg. 567א,
  `gov_transport`, revised 2026-11-15); 3 consecutive months for non-residents (reg. 567) vs only
  6 full consecutive months abroad restart it (NBN, 2026-10-13). C1.2 data point: the Tax Authority
  customs guide (2026-10-21) also says one year from a "determining entry" after 6+ consecutive
  months abroad, matching NBN.
  C1.3: the Ministry of Transport's conversion page (2026-10-26) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) also says one year from the
  last entry after at least 6 consecutive months abroad. So two official pages now disagree with the
  regulation. Reg. 567א was **re-read on 2026-12-09** (Wikisource transcription; the regulation was
  last amended in 2018): a resident who was abroad for at least one continuous year in the 2 years
  before the last entry may drive on a valid foreign licence for one year from that entry, and the
  last entry is one preceded by 14 consecutive days abroad. That is what C1 recorded.
- Shown: "one year from your entry"; the regulation is in a note naming the 6-month view of the
  Ministry of Transport, the Tax Authority and NBN, and no reset is promised. Law wins.
- Affects: `transport_convert_license`.

### TRANSPORT-2. Eye test for holders of a full licence for 5+ years [transport C2]
- Values: exempt for classes 1, A, A1, A2, B (reg. 216(ג1)(1), revised 2026-11-15) vs an eye test is
  needed (NBN, 2026-10-13) vs may be needed (Kol Zchut, 2025-08-06).
- C1.3: the Ministry of Transport's page (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) describes a paid eye test (and a free photo) at the
  photo station for everyone, with no exemption mentioned.
- Shown: the regulation's exemption (law wins), with a note that the photo station may still charge
  for the test; the station visit (photo) stays.
- Affects: `transport_convert_license`.

### TRANSPORT-3. Which licensing offices do conversions [transport C3]
- Values: 10 all-class offices plus Rehovot, Petah Tikva and Ramat Gan for class B (Kol Zchut,
  2025-08-06) vs 15 offices including Be'er Sheva, Beit Shemesh, Dimona and Eilat (NBN article,
  2026-10-13) vs a list adding Carmiel, Kiryat Shmona, Ramla, Hadera and Rehovot and omitting Dimona
  (NBN branches page, 2026-05-19). No law source.
- C1.3: the Ministry of Transport's page (2026-10-26) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`): any licensing office except Beit
  She'an, Safed, Yokneam, Daliyat al-Karmel, Kiryat Arba, Ariel, Ofakim and Rahat.
- Shown: **settled** by that exclusion list (owner decision; C1.5: `owner_decision`). It is
  single-publisher, so the `where` fact needs a second publisher before the task can be checked.
- Affects: `transport_convert_license`.

### TRANSPORT-4. Driving test fee [transport C4]
- Values: control test NIS 80, full test NIS 165 from 1.4.2026 (regulation, revised 2026-11-15; Kol
  Zchut agrees on 165, 2026-04-14) vs NIS 152 (NBN, 2026-10-13).
- Shown: the regulation's figures. NBN's looks like an older fee.
- Affects: `transport_convert_license`.

### TRANSPORT-5. Proof of how long you held a licence [C1.3]
- Values: a copy of the issuing authority's confirmation of the first issue date is enough, and none
  is needed if the licence shows 5+ years (Ministry of Transport page, 2026-10-26, gov.il pass 2) vs
  an original driving-history record (NBN, 2026-10-13).
- Shown: both, the official page first.
- Affects: `doc_foreign_driving_license_history`.

Stale (transport C5): older guides gave a 3-year conversion window; the regulation and NBN give 5
years. The old Jewish Agency page is dead, so it is not a source.

## Education (education.md)

### EDU-1. Age cut-off for the school year [education C1]
- Values: age counts if reached before 31 December of the school year (Compulsory Education Law s.11,
  Wikisource, edited 2026-06-18; Kol Zchut 2026-01-01; Ministry of Education circular) vs the Hebrew
  date 1 Tevet (NBN school guide, 2022-03-01).
- Shown: the law. NBN looks outdated.
- Affects: `edu_register_children_school`, `edu_register_next_year`.

### EDU-2. Dates for extra Hebrew hours for oleh pupils [education C2]
- Values: kindergarten and primary after 1.1.2025, middle and high school after 1.1.2024, 1 weekly hour
  for 2021-2023 arrivals (Ministry of Education circular 2025/26, 2025-09-30) vs primary after
  1.1.2024, middle and high after 1.1.2023 (Kol Zchut, 2025-08-24, matching the 2024/25 circular).
- Shown: the 2025/26 circular (newest procedure text). No 2026/27 circular was found, so the windows
  may already be out of date.
- Affects: `edu_hebrew_support_school`.

### EDU-3. Kindergarten fees [education C3]
- Values: registration and compulsory education are free (law; Kol Zchut 2026-01-01) vs a 400-450 NIS
  yearly fee for compulsory kindergarten (NBN, no date). Tel Aviv-Yafo's insurance and extras
  (about 49 and 670 NIS a year) are per-municipality parent payments, not part of this conflict.
- Shown: no amount. NBN's figure looks stale.
- Affects: `edu_register_children_school`.

## Army (army.md)

### ARMY-1. Which arrivals the current service table covers [army C1]
- Values: arrivals from 1.6.2020, with a different table for May 2015 to May 2020 (IDF, 2023-11-14 and
  2025-07-01) vs one table for arrivals from 1.6.2015 (NBN, 2026-07-13).
- Shown: the IDF (the body that sets the policy, restated in 2025). Neither is law. Rarely matters
  for new olim.
- Affects: `army_check_service_obligation`.

### ARMY-2. Volunteer service for arrivals aged 22-27 [army C2]
- Values: at least 18 months (IDF, 2023-11-14) vs 18 months non-combat, 24 combat (NBN, 2026-07-13).
  Possibly compatible (combat needs an extension).
- Shown: both, as a partial conflict.
- Affects: `army_volunteer_22_27` (C1.2; before, `army_check_service_obligation`).

### ARMY-3. Arrivals aged 28 and over [army C3]
- Values: a request to volunteer is decided case by case (IDF Hebrew, 2023-11-14 and 2025-07-01) vs
  exempt and not eligible to volunteer (NBN, 2026-07-13; Shivat Zion, no date).
- Shown (owner decision, C1.2): the IDF's line only ("decided case by case"), as one
  informational item. No law decides it. C1.5: settled (`owner_decision`).
- Affects: `army_older_olim_info` (C1.2; before, `army_check_service_obligation`).

### ARMY-4. How the age of arrival is set [army C4]
- Values: from a stay of more than 4 months in a row (short breaks allowed) or 180 days in total (IDF
  English, 2023-11-14) vs from the aliyah date if under 120 days in a calendar year, reset after 12
  months away (a Masa year) or 24 months away, under IDF review (NBN, 2026-07-13). The IDF Hebrew page
  states no rule.
- Shown: unresolved; needs the IDF Hebrew rule.
- Affects: `army_check_service_obligation`.

### ARMY-5. Combat and section 16A roles [army, obligation F3]
- Values: 24 months of additional regular service as a placement condition, elite units longer (IDF,
  2023-11-14) vs single women in combat serve a full 32 months; some roles need full service or longer
  (NBN, 2026-07-13).
- Shown: both.
- Affects: `army_check_service_obligation`.

### ARMY-6. Married olim with children [army, English vs table]
- Values: married men and women with a child are exempt (IDF English, 2023-11-14) vs not drafted but
  may volunteer for 24 months (IDF table, same date) vs a married woman aged 18-21 may volunteer for
  24 months (Shivat Zion, no date).
- Shown: the table (not drafted, may volunteer).
- Affects: `army_notify_marriage_or_parenthood`.

### ARMY-7. When to return the medical questionnaire [army C5]
- Values: about two weeks before the appointment (IDF, 2021-11-01) vs within 14 days of receiving the
  notice (NBN, 2023-03-30). Both could hold.
- Shown: the step tells the user to meet both.
- Affects: `army_tzav_rishon_after_aliyah`, `doc_tzav_rishon_medical_questionnaire`.

### ARMY-8. Rabbanut fee for the religious declaration [army C6]
- Values: NIS 65 (NBN, 2026-07-02) vs NIS 45 (NBN, 2025-12-02). One publisher.
- Shown: NIS 65 (more recent). Confirm on the gov.il Rabbanut payment page.
- Affects: `army_religious_exemption_women`, `doc_religious_exemption_declaration`.

### ARMY-10. Before whom the religious declaration is made [army, Problems]
- Values: a judge, or a dayan of a rabbinical court (Defence Service Law s.40) vs a Rabbanut office,
  religious council or rabbinical court (NBN, 2026-07-02).
- Shown (owner decision, 2026-12-22): the law, in the steps and Where; NBN's wording is a source note.
  The 1978 exemption regulations were not fetched.
- Affects: `army_religious_exemption_women`, `doc_religious_exemption_declaration`.

### ARMY-9. Law vs IDF policy on who is called up [army C7]
- Values: the Defence Service Law allows call-up of men to 29 and women to 26, with 20/18 months for
  olim who arrive after 27 vs IDF policy drafts only arrivals aged 18-21 (IDF, 2023-11-14). The law
  lets the Minister of Defence exempt or shorten service by order; that the policy rests on this is
  not confirmed.
- Shown (owner decision, C1.2): the IDF policy only. The obligation task applies to arrivals aged
  18-21; 22-27 get volunteering information; 28+ one informational line. Nobody over 27 is
  presented as drafted, and the law's wider limits are not shown (kept in `notes_for_review`).
  C1.5: settled (`owner_decision`).
- Affects: `army_check_service_obligation`, `army_volunteer_22_27`, `army_older_olim_info`.

## Housing (housing-municipal.md)

### HOUSING-2. When the 24 months for the arnona discount start [C1.4]
- Values: from registration as an oleh in the population registry, or the ezrach oleh status date
  (arnona discount regulations; Kol Zchut) vs 2 years after aliyah (NBN, 2024-10-10; Jewish Agency).
  Usually the same day for a Law of Return oleh.
- Shown: the regulation's wording, with NBN's named in the note.
- Affects: `housing_arnona_oleh_discount`.

### HOUSING-1. Can the oleh arnona discount be given retroactively? [housing C1]
- Values: some local authorities may give it retroactively under their own rules (Kol Zchut,
  2025-03-02) vs not retroactive; must be completed by the end of the second year (NBN, 2024-06-05).
  The regulation is silent; reg. 21 lets each council set the request deadline.
- Shown: "apply early; depends on your municipality" (Kol Zchut is more recent).
- Affects: `housing_arnona_oleh_discount`.

Wording differences, not logged as conflicts: the start of the 24-month arnona window (registration
as an oleh in the law and Kol Zchut, "after aliyah" in NBN and the Jewish Agency; the law wording is
used) and the start of the 15-year mortgage window (aliyah day vs Teudat Oleh date). Both are usually
the same day. Affects `housing_arnona_oleh_discount`, `housing_mortgage_eligibility_certificate`.

### HOUSING-3. Which short leases the residential-lease rules exclude [H1]
- Values: leases of up to 3 months with no option to extend are excluded (Rental and Borrowing Law
  s.25O(a)(2), Wikisource 2026-09-30; Kol Zchut's guarantee-cap page, 2026-11-24) vs the rules apply
  from 3 months (four other Kol Zchut pages, 2025-03-02 to 2026-11-25).
- Shown: the law's wording. Open in the task (the other wording is not named where the reader sees it).
- Affects: `housing_rental_lease_check`.

## Banking (banking.md)

### BANK-1. How long a Teudat Oleh counts as ID at the bank [C1.4]
- Values: 30 days from the day it was issued (anti-money-laundering order for banks, Wikisource
  revision 2026-08-10) vs 90 days from issue under a temporary order that may change (the Ministry of Aliyah's Hebrew Guide for the New Immigrant, 9th edition, 2023; gov.il pass 3, `docs/research/gov-il-pass-3.md`).
- Shown: 30 days (law text), with a note naming the guide's 90 days.
- Affects: `banking_open_account`, `doc_teudat_oleh`.

## Work (work.md)

### WORK-1. Translation of documents for degree evaluation [work C1]
- Values: no translation for English, Arabic, Ukrainian or Russian documents (NBN, 2026-02-02) vs no
  notarised translation for English, Russian or Ukrainian (Ministry of Education official at a Knesset
  committee, 2025-01-20) vs a Hebrew translation signed by an Israeli notary (Ministry of Education
  teachers page 2026-27, no date; same text as the 2017 booklet).
- Shown: for teachers, owner decision (T2, 2026-12-10): the Ministry of Education's 2026-27 page
  wins (employment certificates in Hebrew; degree and teaching documents with a Hebrew translation
  signed by an Israeli notary; free help from the Ministry of Aliyah), with a source note giving the
  other two views. `work_degree_evaluation` and `doc_foreign_degree_verified_copies` still tell the
  user to check (outside T2). The Ministry of Aliyah route (olim from 2025) is unknown.
- Affects: `work_degree_evaluation`, `work_teaching_license`, `work_teacher_seniority_recognition`,
  `doc_teaching_certificate_and_transcript`, `doc_foreign_degree_verified_copies`.

### WORK-2. Translation for Ministry of Health files [work C2]
- Values: documents not in Hebrew or English must be translated into Hebrew and notarised (NBN/IMAP,
  no date) vs documents not in Hebrew or Arabic, by a qualified translator (Ministry of Health
  questionnaire reproduced by NBN, 2025-11-19; NBN 2024-11-22). One publisher carries both.
- Shown: the step says to check with the Ministry of Health.
- Affects: `work_license_physician`, `doc_foreign_degree_verified_copies`.

### WORK-3. Nursing licence for olim [work C3]
- Values: a full year of full-time work on a temporary licence before the permanent licence; exam four
  times a year, with a practical exam for 3+ years' experience; Hebrew bagrut 60 accepted (NBN,
  2026-08-12) vs permanent certificate after passing the exam with Hebrew proof, no full-year
  condition, 10-year / 18-month eligibility windows, a Hebrew-proof list without the bagrut
  (Ministry of Health circular 251/2026, 2026-03-22).
- Shown: the circular (procedure text).
- Affects: `work_license_nurse`.

### WORK-4. Who recognises a foreign law degree [work C4]
- Values: an official appointed by the Minister of Justice, with an appeals committee (Bar Association
  Law s.25(2), 25F, 2024 amendment, edited 2026-08-25) vs the Hebrew University's foreign-degree unit
  (Israel Bar, 2023-09-27; NBN, 2026-05-17).
- C1.3: the Ministry of Aliyah's regulated-professions page (2026-10-19) (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) says recognition of
  foreign law degrees moved to the Ministry of Justice, agreeing with the law.
- Shown: the law. The Bar's page and NBN are out of date.
- Affects: `work_license_lawyer`.

### WORK-5. Exemption from the bar exam [work C5]
- Values: 5+ years as a lawyer or judge, or 7+ years' recognised practice, and the internship within
  10 years of aliyah (at least for the last group) (law s.38(a)) vs 5 years' practice abroad exempts,
  no 10-year condition (NBN, 2026-05-17).
- C1.3: the Ministry of Aliyah page (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`) applies the 10-year condition to both groups (5+ years
  licensed practice, or 7+ years practice).
- Shown: the law, with the 10-year condition stated for both groups (law and the Ministry).
- Affects: `work_license_lawyer`.

### WORK-6. Engineers: foreign experience [work C6]
- Values: up to 2 years abroad count if 1 year is done in Israel, no aliyah-date window (Registrar's
  procedure, `gov_labor`, 2023-10-22) vs counts only if the licence application is made within one
  year of aliyah (NBN, 2023-05-30).
- C1.3: the Ministry of Aliyah page (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`): 36 months of internship, up to 2 years abroad can be
  recognised (agrees with the procedure).
- Shown: the procedure (newer, official).
- Affects: `work_license_engineer_architect`.

### WORK-7. CPA internship [work C7]
- Values: at least 2 years' internship, in Israel or abroad (CPA Law s.4, edited 2026-01-27) vs a
  6-month internship for every accountant, normally 24 reducible to 6 (NBN, 2025-11-23, quoting an
  interviewee).
- C1.3: the Ministry of Aliyah page (gov.il pass 2, read in a browser at the owner's request; `docs/research/gov-il-pass-2.md`): an internship of 6 months to 2 years, as the Council
  decides.
- Shown: the law first, with the Ministry's range.
- Affects: `work_license_cpa`.

### WORK-8. Extra teaching hours for oleh teachers
- Values: up to 8 hours in the first two years, up to 6 years from aliyah (Ministry of Education
  2026-27 page) vs 8 hours elementary, 6 high school (Ministry of Education booklet, 2017-08-27).
- Shown: the current page; the 2017 booklet is stale.
- Affects: `work_teaching_license`.

### WORK-9. Vocational training voucher: age conditions
- Values: 17+ when applying and 15+ at status, for every eligible group (Ministry of Aliyah procedure
  6.116, 2023-12-20) vs the 15+ rule only for katin chozer and children of olim (Kol Zchut,
  2026-03-11).
- Shown: the procedure.
- Affects: `moia_vocational_voucher`.

### WORK-10. How much practice abroad shortens a lawyer's internship [C1.3; V1: not a conflict]
- Values: 2+ years of licensed practice abroad (Bar Association Law s.35(b), after the 2024
  amendment) vs 4+ years (Ministry of Aliyah regulated-professions page, 2026-10-19).
- V1 (2026-12-10): the current s.35(b) has two groups: licensed abroad with 2+ years of practice,
  and 4+ years of unlicensed practice abroad that the Bar recognizes (s.25G). The ministry's
  "4 years" describes the second group, so the sources agree. The step now gives both groups from
  the law; the resolved note was removed.
- Affects: `work_license_lawyer`.

### WORK-11. Incremental hours for schools that take on an oleh teacher [C2]
- Values: up to 8 extra hours in the first two years, up to six years from aliyah (Ministry of
  Education teachers page, titled for 2026-27, no date shown) vs 8 hours for elementary and middle
  school and 6 for high school, up to six years from aliyah, no two-year limit (Shivat Zion,
  updated 2026-03-31). The Shivat Zion figures match the 2017 Ministry booklet, already marked stale.
- Shown: the Ministry of Education value (the existing note). Not settled: the page with a date
  repeats old figures, and the ministry page has no date. Open in `notes_for_review`.
- Affects: `work_teaching_license`.

### WORK-12. Engineers and architects: the internship year in Israel for olim [V1]
- Values: since the 2026 amendment to the licensing regulations (reg. 2(d), 2026-02-11), the
  registrar can shorten the registration period to no less than 6 months for an oleh with 5+ years
  of structural-engineering or architecture work abroad, applying within 10 years of the oleh
  certificate vs a full internship year in Israel (the registrar's licensing procedure, 2023-10-22).
- Shown: the regulation, as its own step. Settled `newer_wins` (both are law text; the regulation
  is also higher in rank). The Ministry of Aliyah page (2026-10-19) does not mention the change.
- Affects: `work_license_engineer_architect`.

### WORK-13. Physicians: exam exemption by USMLE [V1: not a conflict]
- The V1 pass read USMLE Step 1 + Step 2 CK as one condition of the 10-year route; the review
  found that reg. 2(a) of the exemption regulations lists four routes, any one enough, and USMLE is
  route (4) on its own. The regulations and NBN agree. The step lists the four routes.
- Affects: `work_license_physician`.

### WORK-14. CPA exam-exemption request fee [V1]
- Values: NIS 353 per request, waived only for graduates of a recognized Israeli CPA program (CPA
  regulations reg. 47(a)(1)(c), amounts updated each January; Wikisource revision 2026-04-20) vs
  NIS 105 per request, at most NIS 735, waived for CPAs with 2 years' experience (NBN, 2025-11-23).
- Shown: the regulation in cost; NBN's figures in a source note. Settled `law_wins`.
- Affects: `work_license_cpa`.

### WORK-15. CPA exams: extra time for olim [V1]
- Values: 45 minutes per exam part, within 10 years of aliyah, if Hebrew is not your mother tongue
  (Ministry of Aliyah page, 2026-10-19) vs 30 minutes per part for open-question exams and 15 for
  multiple-choice, plus a dictionary, within 10 years (Kol Zchut, 2025-03-02). Reg. 8(b) allows
  adjustments for olim but fixes no amount.
- Shown: both in a source note, the ministry's first. Settled `newer_wins`.
- Affects: `work_license_cpa`.

### WORK-16. Who registers psychologists [V1]
- Values: the Psychologists' Registration Committee (Psychologists Law secs. 13-15; Ministry of
  Health criteria PDFs; NBN) vs the Psychologists' Council (Ministry of Aliyah regulated-professions
  page, 2026-10-19).
- Shown: the committee, with the other name in `where`. Settled `law_wins`.
- Affects: `work_license_psychologist`.

### WORK-17. Social workers' registration fee [V1]
- Values: NIS 303 (registration regulations reg. 8, amounts indexed every 1 May; updated to May
  2026) vs NIS 280 (gov.il service page, archive copy of 2026-03-14, page updated 2025-10-19; NBN,
  2026-05-12).
- Shown: NIS 303, saying some pages still show NIS 280. Settled `law_wins`.
- Affects: `work_license_social_worker`.

### WORK-18. Social workers: processing time for foreign graduates [V1]
- Values: about 2-4 weeks for well-known universities, about 4 months for others (NBN,
  2026-05-12) vs several months, longer if the program is not yet recognized (gov.il service page,
  2025-10-19).
- Shown: unchanged. Not settled: no law text; "newer wins" would favor NBN, but the official page
  is the authority on its own processing. Open in `notes_for_review`.
- Affects: `work_license_social_worker`.

### WORK-2 update (V1)
- The physician pass re-read both NBN pages: IMAP says documents not in Hebrew or English are
  translated into Hebrew and notarized; NBN's Physicians Exam page and the Ministry of Health
  questionnaire in the NBN nursing checklist say documents not in Hebrew or Arabic are translated
  by a qualified translator in Israel; the NBN nursing page says Hebrew or English if the originals
  are in English. Still open: no Ministry of Health text could be read.

### WORK-19. Health licensing exams: languages [R1]
- Values: Hebrew, Arabic, English, French, Russian or Spanish (Health Professions exam-procedure
  regulations, 2025-09-29; the Ministry of Health physiotherapy exam form) vs Hebrew, English or
  Spanish, others may be available (NBN, 2026-02-23).
- Shown: the regulations' six languages. Settled `law_wins`.
- Affects: `work_license_physiotherapist`, `work_license_occupational_therapist`,
  `work_license_speech_therapist`, `work_license_allied_health` (open note there).

### WORK-20. Speech therapists: proofs of Hebrew [R1]
- Values: six proofs in the exam-procedure regulations (incl. a degree studied mostly in Hebrew;
  a Ministry of Education ulpan at level Gimel) vs NBN's list with score cut-offs (bagrut 60, ulpan
  Gimel 70), a "Ministry of Aliyah approved" ulpan and no Hebrew-degree route.
- Shown: the regulations. Settled `law_wins`.
- Affects: `work_license_speech_therapist`.

### WORK-21. Dentists: exemption after a failed exam [R1]
- Values: after failing you can still be exempted (from both parts after 5 more years of practice
  since the last exam, or from the written part if you passed the practical) (dentists'
  exemption regulations reg. 4(b), 2025-05-13) vs a failed exam makes you ineligible (NBN, both
  dentist pages).
- Shown: the regulation, naming NBN's line. Settled `law_wins`.
- Affects: `work_license_dentist`.

### WORK-22. Dentists: when the practical part is held [R1]
- Values: within 30 days of being told you passed the written part (exam regulations reg. 13(d))
  vs about a month later, or at a later session (NBN).
- Shown: left out of the reader text. Open in `notes_for_review`.
- Affects: `work_license_dentist`.

### WORK-23. Pharmacists: where the license application goes [R1]
- Values: through the district physician where you live (Pharmacists Regulations reg. 2(3)) vs
  the Ministry of Health licensing division in Jerusalem (NBN, the IMAP checklist, the Ministry of
  Health exam request form).
- Shown: the licensing division. Not settled: the regulation looks out of date, but the ministry's
  form covers only the exam request. Open; owner decision in `docs/blockers.md`.
- Affects: `work_license_pharmacist`.

### WORK-24. Physiotherapists, occupational therapists and dietitians: deadline to ask to see a failed exam [R1; D1; R2]
- Values: within 14 days of the results notice (exam-procedure regulations reg. 16A(b); section 16A last
  amended 2023-24, the subsection not stated) vs within 7 days of the results text message (Ministry of Health appeal procedure, 2019).
- Shown: 14 days, with 7 days in a source note. Settled by owner decision (2026-12-10, confirmed and
  extended to dietitians 2026-12-11): law wins, so the regulations are followed. Recorded as
  `owner_decision` because the validator counts the 2019 procedure as law text too.
- Affects: `work_license_physiotherapist`, `work_license_occupational_therapist`, `work_license_dietitian`
  (R2: the 2019 procedure names nutrition and dietetics too; owner decision 2026-12-11: law wins,
  14 days shown for dietitians as well).

### WORK-25. Real-estate brokers: the registrar's contact details [R2]
- Values: phone 08-6831665 and the email on the Ministry of Justice's 2026 annual-fee letter
  (2025-12-29) vs phone 02-625-9229 and an office at Beit Hadfus 22, Jerusalem (NBN, 2023-06-07).
- Shown: the newer letter's details. The note stays open (contact details are a hard fact with one
  publisher each).
- Affects: `work_license_real_estate_broker`.

### WORK-26. Real-estate brokers: criminal record [R2]
- Values: unfit by the nature of the offense, and at least 6 months since a prison sentence ended
  (Real Estate Brokers Law sec. 5) vs a 5-year bar plus 3 years of rehabilitation (NBN, 2023).
- Shown: the law's rule only. Settled by law text.
- Affects: `work_license_real_estate_broker`.

### WORK-27. Dietitians: exam languages [R2]
- Values: Hebrew, Arabic, English, French, Russian or Spanish, asked for 60 days ahead (exam-procedure
  regulations; the Ministry of Health's exam form) vs Hebrew, English and Spanish, others perhaps
  (NBN).
- Shown: the regulations' list. Settled by law text (`law_wins`), as in R1.
- Affects: `work_license_dietitian`.

### WORK-28. Dietitians: how olim get extra exam time [R2]
- Values: show the oleh certificate on exam day (NBN) vs ask for adjustments such as extra time 60
  days before the exam (the Ministry of Health's exam form).
- Shown: both (the reader is told to do both). Open.
- Affects: `work_license_dietitian`.

### WORK-29. Insurance and pension licenses: fees [R2]
- Values: NIS 1,062 for a license, 248 or 347 per exam and 393 to appeal (fee regulations in force)
  vs NIS 1,158, 390 per exam and 480 to appeal for pension licenses (the Authority's 2025 draft
  regulations).
- Shown: the amounts in force, with the draft in a source note. Settled by law text (`law_wins`): a
  draft is not law in force.
- Affects: `work_license_insurance_pension_agent`.

### WORK-30. Tax advisers: length of training [R2]
- Values: a 12-month internship (Tax Advisers Law 2005) vs at least 2 years of training and written
  exams in Hebrew (Income Tax (Tax Advisers) Regulations 1968, which the 2005 law names only in its
  transitional section).
- Shown: the law's 12-month internship in Israel (sec. 10(a)(4)); the exam subjects are left out.
  Settled by owner decision (2026-12-11: the law sets it).
- Affects: `work_license_tax_adviser`.

### WORK-31. Investment advisers: who grants the license [R2]
- Values: the Ministry of Finance (Ministry of Aliyah regulated-professions page) vs the Israel
  Securities Authority (the Investment Advice Law; the Minister of Finance makes the regulations).
- Shown: the Israel Securities Authority. Settled by law text.
- Affects: `work_license_investment_adviser`; the question option is still grouped under the
  Ministry of Finance (owner question in `docs/blockers.md`).

### WORK-32. Is the notice of employment terms a contract? [H2]
- Values: not an employment agreement, only the employer's statement of the main terms (Ministry of
  Labor sample notice form, undated) vs it is an employment agreement (NBN guest article,
  2026-08-13). The law (s.2(d)) only says a written contract with all the details satisfies the duty.
- Shown: neither; the task uses the law's wording.
- Affects: `work_employee_rights_check`.

## US tax (h2/us-tax.md)

### USTAX-1. FBAR due date [H2]
- Values: June 30 (regulation 31 CFR 1010.306(c), not yet amended) vs April 15 with an automatic
  extension to October 15 (statute P.L. 114-41 s.2006(b)(11); FinCEN 2019; IRS 2026; NBN 2026).
- Shown: April 15 / October 15 (the statute, and the earliest date). Resolved by the owner's decision
  of 2026-12-13 (H2 #5): the later statute wins over the regulation (`law_wins`, with
  `law_order: statute_over_regulation`).
- Affects: `tax_us_return_and_fbar`.

### USTAX-2. Does the FBAR extension need a request? [H2]
- Values: automatic to October 15, no request (IRS, FinCEN) vs linked to having an income tax extension
  (NBN 2026-10-25).
- Shown: April 15 as the date; the automatic extension (IRS, FinCEN) in the step, with NBN's reading in a Source note.
- Affects: `tax_us_return_and_fbar`.

## Family and personal status (h3/)

### PB-1. How long maternity pay lasts [H3]
- Values: 15 weeks, or 8 weeks for a shorter entitlement (the law s.50(a), Wikisource revision
  2026-11-22; Bituach Leumi, undated; Kol Zchut, 2026-03-22) vs 14 weeks and six weeks (NBN,
  2026-11-09). Kol Zchut gives 14 and 7 weeks for births before January 1, 2017; NBN's "six" matches
  no source.
- Shown: the law, with NBN's figures in a source note. Settled by law text (`law_wins`).
- Affects: `family_new_baby_israel` (H3, unverified).

### PB-2. When the 12 months to claim maternity pay start [H3]
- Values: from the day you stopped working (Bituach Leumi's claim page, undated) vs from when the
  right to the benefit arose (the law s.296(a), Wikisource revision 2026-11-22) vs from the first day
  of entitlement (Kol Zchut, 2026-03-22). All give 12 months.
- Shown: Bituach Leumi's day, the earliest (deadline conflict: be conservative), with a source note
  giving the later starting points. Open: the law does not name a day, so it does not settle it.
- Affects: `family_new_baby_israel` (H3, unverified).

### JS-1. Must the rabbi's letter say you are single? [H3]
- Values: only if you live abroad or made aliyah less than six months before registering (ITIM,
  2026-02-22) vs the letter must say you are single, no condition (NBN, 2026-06-04).
- Shown: both, in a source note. Open (no law text; "newer wins" not applied because the two may
  describe different cases).
- Affects: `family_prove_jewish_status` (H3, unverified).

### JS-2. Fee for a Jewish status clarification (birur yahadut) [H3]
- Values: no fee (Kol Zchut, 2025-07-31; the rabbinical courts' gov.il service page, updated
  2025-07-24, read from a 2026-03-13 archive snapshot, says the service is free) vs a referral from
  the marriage registrar exempts you from a NIS 250 fee (ITIM, 2026-02-22). They may not contradict
  (a fee may apply without a referral), but no source states the rule; the courts' form says nothing.
- Shown: both, in `cost`. Open.
- Affects: `family_prove_jewish_status` (H3, unverified).

### MAR-1. Where a Jewish couple registers to marry [H3]
- Values: any appointed marriage registrar, wherever the couple lives (Marriage and Divorce
  (Registration) Ordinance s.2A, 2013 amendment) vs your local religious council, with a referral
  (teudat ravakut) from it if you live elsewhere (NBN, 2026-06-04).
- Shown: the law, in the steps. Settled by law text (`law_wins`, resolved in the YAML).
- Affects: `family_marry_in_israel` (H3, unverified).

### MAR-2. When to open the marriage file [H3]
- Values: 90 to 21 days before the wedding (NBN, 2026-06-04) vs 3 months to 45 days before, later
  only with special approval (Rishon LeZion Religious Council, 2020-04-01).
- Shown: both, in the steps, with advice to ask the council for its window. Open: likely a rule per
  council, but no Ministry of Religious Services or Chief Rabbinate page was read (gov.il).
- Affects: `family_marry_in_israel`.

### MAR-3. Marriage registration fee [H3]
- Values: NIS 844 for 2026 (Jewish Religious Services (Service Fees) Regulations 2013, schedule) vs
  NIS 709 (NBN, 2026-06-04; an older amount).
- Shown: NIS 844, labeled as the 2026 amount (it changes on January 1). Settled by law text
  (`law_wins`, resolved in the YAML).
- Affects: `family_marry_in_israel`.

### MAR-4. Is the Population Registry updated automatically after a Rabbinate wedding? [H3]
- Values: yes; go to the bureau only to change your surname (Kol Zchut, 2026-01-25) vs visit or mail
  your documents to the bureau, free (NBN, 2026-06-04).
- Shown: both, in a source note; the steps tell the reader to check the sefach. Open until the
  Population Authority procedure 2.11.0001 can be read as text.
- Affects: `family_marry_in_israel`.

## Before aliyah (pre1/aliyah-application.md)

### PRE-1. Who handles applicants from the UK [PRE1]
- Values: NBN with the Jewish Agency (the owner's brief for PRE1) vs the Jewish Agency only (NBN's
  application page, 2023: its application is for North America; UK applicants go to the Jewish
  Agency).
- Shown: NBN's page (UK and other countries through the Jewish Agency). Owner to confirm.
- Affects: `apply_for_aliyah`.

Not a conflict: translation of civil certificates differs by procedure (NBN for the application
from abroad; the Population Authority in Israel). `apply_for_aliyah` says the two can differ.

## Letters (letters/l1-btl.md, letters/l1-arnona.md)

### LET-1. When the 12 months to appeal a Bituach Leumi decision start [L1]
- Values: from the day the decision was delivered (the 1969 National Insurance regulations on
  claim deadlines, s. 1(b); Kol Zchut) vs from the date on the letter (Bituach Leumi's claims
  committee page).
- Settled: law wins (delivery); the text tells readers to count from the letter's date to be safe.
- Affects: `btl_benefit_claim_decision` (resolved note, `law_wins`, shown in "How to respond").

### LET-2. Who receives an arnona objection [L1]
- Values: the arnona manager (the Arnona Objection Law) vs the city treasurer (Kol Zchut).
- Shown: the arnona manager (law text). The note stays open until a second publisher agrees.
- Affects: `arnona_bill`, `arnona_first_demand`.

### LET-3. Objecting to an oleh arnona discount decision [L1]
- Values: object within 90 days of the bill (Kol Zchut) vs the law's grounds for an objection,
  which do not list discounts (the Arnona Objection Law, s. 3(a)); the discount regulations let
  each council set its own dates.
- Shown: no deadline; readers are told to ask the city how and by when (the 90 days is not shown:
  it rests on Kol Zchut only). Owner to decide.
- Affects: `arnona_oleh_discount_decision`.

### LET-4. When the 30 days before a water cut start [L2]
- Values: from when the water company sent the approval notice (the Water Authority's service
  rules, s. 14) vs from when you receive it (the rules' own Form 8).
- Shown: from the date on the letter (the earlier reading); the text mentions the other. One
  publisher, so the note stays open.
- Affects: `water_disconnection_decision`.

### LET-5. When to send the IDF medical questionnaire [L2]
- Values: about two weeks before the first-order appointment (IDF recruitment site) vs within 14
  days of receiving it (NBN).
- Shown: the IDF's. Open.
- Affects: `idf_tzav_rishon`.

### LET-20. Which drivers under 70 still renew their license [L3]
- Values: a private-car license is renewed when the two-year new-driver period ends, then for 5
  years, then until age 70 (Ministry of Transport renewal page, web.archive.org copy 2026-08-31)
  vs drivers under 70 whose license was issued from 2021-10-01 don't renew except when the first
  license ends, with a refresher course after 5 years (Kol Zchut, 2026-10-26).
- Shown: the Ministry's sequence, in "What it means". Open: no law text (Traffic Regulations) read.
- Affects: `license_renewal_fee_slip`.

### LET-30. How long a check-file debtor has to ask for a payment order [L4]
- Values: 20 days from delivery of the warning to ask for a payment order, and 21 days for an "I
  paid" claim, unless the warning sets another period (Execution Law s. 7A(a); Execution
  Regulations reg. 12A(e)(3)) vs 30 days for both in check and promissory-note files (Kol Zchut's
  guide for debtors in a check file, 2026-04-09). The regulations' 30 days (reg. 109יב) cover only
  fixed-sum files; the 30 days to object to a check are the same in all sources.
- Settled: law wins (20 days); "How to respond" names Kol Zchut's 30 days.
- Affects: `execution_warning` (resolved note, `law_wins`, shown in "How to respond").

### LET-40. How a debtor gets a means investigation after a restriction warning [L4]
- Values: the restriction does not take effect if, within the 30 days, the debtor appears for a
  means investigation at the office handling the file or the one at the Magistrate's Court for
  where they live and persuades the registrar (Execution Law s. 66C(b); Execution Regulations reg.
  12A(a1), 22B(b)) vs the debtor files a request for a means investigation (form 400, code 159)
  with questionnaire form 529, documents and a first payment of at least 150 shekels within 30 days
  of the warning (Kol Zchut, 2026-03-25).
- Shown: the law's wording (appear within the 30 days); the form numbers and the 150 shekels are not
  shown. Open: one may be the office's practice for the other; no second official source.
- Affects: `execution_restriction_notice` (open note on action).

### LET-41. The fee for a creditor's bring-in request [L4]
- Values: 192 shekels (the Authority's service page, web.archive.org copy 2026-03-14) vs 203
  shekels "for 2026" (Kol Zchut, 2026-04-13).
- Shown: neither (a creditor's fee; the reader is the debtor). Recorded only.
- Affects: none (`execution_arrest_warning` research).

### LET-42. Where to hand in a Fines Center request or objection in Jerusalem [L4]
- Values: Hartom St. 17 (the Center's objection form, version 07.2024) vs HaSadna St. 19 (Kol
  Zchut's installment page, 2026-10-28).
- Shown: no address; the reader is told the ways to send an objection. Open.
- Affects: `fines_center_installment_decision` (open note on respond).

### LET-50. What the checks-law appeal deadlines count from [L5]
- Values: 20 days from service of the bank's restriction notice, and for an aggravated customer 20
  days from service of the bank's notice or 10 days from service of the Supervisor's, whichever is
  later (Checks Without Cover (Procedure) Regulations, reg. 5) vs the same periods counted from the
  day each notice was sent (Bank of Israel guide to restricted accounts, 2024-09-09).
- Settled: law wins (from service, i.e. delivery). The deadline text names the guide's reading and
  advises counting from the date on the notice to be safe.
- Affects: `bank_restricted_account_notice`, `bank_aggravated_restriction_notice` (resolved notes,
  `law_wins`, shown in the deadline).

### LET-60. The late-payment fine rate in real estate taxation [L5]
- Values: half a percent per week of delay (Real Estate Taxation Law s. 94B(a), Wikisource page
  revision 2026-09-30) vs 0.2 percent per week (the Tax Authority's guide for sellers and buyers,
  April 2026).
- Shown: no rate; the reader is told a weekly fine can be added. Open: the Wikisource text may
  predate an amendment, or the guide may be wrong; no third source read.
- Affects: `purchase_tax_assessment`, `betterment_tax_assessment` (open notes on consequences).

### LET-61. How long the real estate taxation office has to decide an objection [L5]
- Values: 8 months from the objection (or 30 days after all documents arrived, whichever is later),
  extendable to a year (Real Estate Taxation Law s. 87(d); the Tax Authority's 2026 guide; Kol
  Zchut's betterment page, 2026-12-09) vs within a year (Kol Zchut's purchase-tax page, 2026-12-06).
- Shown: the law's (8 months, up to a year in some cases), in "How to respond". Law text wins; kept
  open in the notes only because the item is unverified for other reasons.
- Affects: `purchase_tax_assessment` (note on respond).

### LET-85. How long a Bituach Leumi garnishment order covers money [L6]
- Values: property the third party holds when the order is served, and property that reaches it
  within three months of service (Taxes (Collection) Ordinance s. 7(1), s. 7A(2), Wikisource page
  revision 2026-09-15; applies to contributions by National Insurance Law s. 367(a)) vs the order is
  valid 90 days from the day it was sent (Bituach Leumi's enforcement page, undated).
- Shown: both, in "What it means" (the law's three months from service first, Bituach Leumi's 90
  days from sending in brackets). Not a reader deadline. Open: law text would win, but the item is
  unverified for other reasons.
- Affects: `btl_garnishment_order` (open note on meaning).

### LET-86. When Bituach Leumi cancels a garnishment [L6]
- Values: once the debt is settled in any way, the third party hands over the full amount, or the
  debt is zeroed (Bituach Leumi's enforcement page, undated) vs once the debtor signs an approved
  payment plan and pays its first payment slip (Kol Zchut, תשלום חוב לביטוח לאומי, 2026-08-06).
- Shown: both, in "What to do" (order) and "What it means" (cancellation). The two may not conflict
  (a signed plan may count as settling the debt); open until Bituach Leumi confirms. No law text on it.
- Affects: `btl_garnishment_order` (note on action), `btl_garnishment_cancelled` (note on meaning).

## Per-organization differences (not conflicts)

Per owner decision, each organization's own rule is recorded for that organization and no winner is
picked.

- **Health funds, supplementary insurance for olim:** Clalit (no waiting periods if joined within 1
  year of aliyah), Maccabi (full waiver in the first year), Meuhedet (fund within 1 year of becoming an
  oleh and the plan within 90 days of joining the fund), Leumit (no waiver in its rules; see
  HEALTH-4). NBN's "within 90 days of arrival" is general advice. Affects
  `health_supplementary_insurance`.
- **Health funds, membership card and documents:** Maccabi (Teudat Zehut and Teudat Oleh), Clalit
  (card mailed within 3 weeks), Leumit (card by mail). Maccabi's own advice to register within 10
  days is left out (single source). Affects `health_activate_membership`, `health_register_fund`.
- **Health funds, quarterly co-payment ceiling for an oleh family in its first year (2026):** Clalit
  125, Maccabi 132, Meuhedet 146, Leumit 157 NIS (Ministry of Health circular 2/2026; the funds'
  pages round). Maccabi alone advises paying by standing order and lists the olim medication
  discount. Affects `health_oleh_copay_ceiling`.
- **Municipalities, arnona discount:** Tel Aviv-Yafo 50% (from 01.07.2024) vs the national maximum of
  90%; NBN says 50-90% is customary. Jerusalem's rate, form and deadline are TODO (site blocked).
  Affects `housing_arnona_oleh_discount`, `housing_arnona_register_payer`,
  `doc_previous_authority_arnona_letter`.
- **Municipalities, kindergarten parent payments:** Tel Aviv-Yafo charges insurance and extras (see
  EDU-3). Affects `edu_register_children_school`.
- **Banks:** Leumi opens accounts only after aliyah and online only with an Israeli ID; olim pages for
  Hapoalim, Discount and Mizrahi-Tefahot were not found. Affects `banking_open_account`.
