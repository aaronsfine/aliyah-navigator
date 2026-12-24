# Content inventory (C1)

Built from the research notes in `docs/research/` (fetched 2026-12-09) before any YAML is written.
Scope: olim, including ezrach oleh (EO) and katin chozer (KC). Returning residents are future work
(owner decision). Question ids are in `docs/research/questions.md`.

How to read the tables:

- **Task id** is the final id (deduplicated). The file will be `content/tasks/<category>/<id>.yaml`.
- **From** is `<notes file>: <task candidate>`. Merged candidates are all listed.
- **Best sources** are publisher ids (see `docs/research/WRITING.md`). `knesset` = a law, `gov_*`
  regulations/procedures or official pages, `btl`, `idf`, `boi`, `tel_aviv_muni` official pages.
  The `piba` publisher in status-ids.md is written here as `gov_population`.
- **Expected verification** applies the rule in CLAUDE.md to the notes: `source_checked` only if
  every fact the task needs has 2+ publishers that agree, one of them law or a Hebrew official
  page. Kol Zchut is not an official page, and English official pages (BTL English, the MoIA
  English booklet) do not count as the Hebrew official anchor. Where a task can reach
  `source_checked` only if a minor single-source detail is left out of the YAML, the condition is
  stated; if the writer keeps that detail, the task is `unverified`.
- **Questions** lists the question ids the rules need (existing or proposed).

Totals: **90 tasks** (all `unverified` in `npm run validate` on 2026-12-10) and **32 documents**
(2 `source_checked`, 30 `unverified`). The C1 plan expected 80 tasks and 31 documents; C2 added
one task and one document; Q1 added `work_license_general`; R1 added five health-licensing tasks.

## Reconciliations (duplicates across notes)

| Overlap | Decision |
|---|---|
| `btl_register_kupat_cholim` (bituach-leumi) and `health_register_fund` (health) | One task, `health_register_fund` (category health). BTL runs the registration; the facts from both notes are merged. `health_choose_fund` is folded in as a note. |
| `btl_contribution_exemption_first_year` (bituach-leumi) and `health_tax_exemption_extension` (health) | One task, `btl_health_exemption_extension` (benefits): the only step is sending proof of dmei kiyum to BTL. The automatic 12-month NI exemption becomes a note there and in `btl_report_not_working`. No `receives_dmei_kiyum` question: the rule reuses the `moia_dmei_kiyum` condition and the timing can anchor on `task:moia_dmei_kiyum`. |
| Rent assistance: `housing_rent_assistance_olim` (aliyah-ministry) vs housing-municipal | housing-municipal.md defers to the aliyah-ministry candidate. One task, category housing. Lone-soldier rent aid (aliyah-ministry F4) is a note in it. |
| Lone-soldier grant: army vs aliyah-ministry | aliyah-ministry.md has no grant task (only the rent-aid note). One task, `army_lone_soldier_recognition` (army): IDF recognition, then the MoIA grant. |
| Student Authority: `moia_student_authority` in aliyah-ministry and its additions in education | One task, `moia_student_authority` (education), with the education facts merged. `edu_mechinat_olim` and `edu_psychometric_olim` become notes in it. |
| Pensions: banking.md (`work_pension_employee`, `work_pension_self_employed`) vs work.md | work.md has no pension candidate (it points to banking.md). Both tasks keep their ids, category work. |
| `transport_foreign_license_driving_window` and `transport_convert_license` | One task, `transport_convert_license`: the 1-year driving limit is its deadline; the 5-year conversion window is a note. |
| `transport_imported_car_licensing` (transport) and `customs_release_imported_vehicle` (customs) | One task, `customs_release_imported_vehicle`: both rest on the same NBN page and describe one sequence (customs release, standardization check, temporary registration). |
| `btl_open_self_employed_file` and `tax_open_business_file` | Kept as two tasks (different authorities, different facts). The BTL task anchors on `task:tax_open_business_file` and says the file may open automatically. |
| `moia_open_file` and `banking_open_account` | Kept as two steps; `moia_open_file` anchors on `task:banking_open_account` (the bank stamps the form MoIA needs). |

## Tasks

### id-docs

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `receive_arrival_documents` | Collect your oleh documents on arrival | Olim, EO and KC who arrive from abroad. Not those who get status inside Israel. EO/KC get a Teudat Zakaut instead of a Teudat Oleh and usually no temporary TZ at the airport. | status-ids: receive_arrival_documents | nbn, kol_zchut | unverified: the EO/KC differences and the EO/KC note are NBN only; the day-0 window is our reading (document list and airport desk confirmed by the MoIA Hebrew guide, gov.il pass 3; temporary-ID validity ID-10 resolved, newer wins) | aliyah_basis, status_in_israel |
| `change_status_in_israel` | Make aliyah from within Israel (status change) | People eligible under the Law of Return who are already in Israel (tourists, A/1 holders, program participants), including former A/1 holders | status-ids: change_status_in_israel | knesset, jewish_agency, nbn | unverified: former A/1 route NBN only; free application and the invitation to a bureau are single-publisher (gov.il pass 2); no processing time | aliyah_basis, status_in_israel |
| `biometric_teudat_zehut` | Get your biometric Teudat Zehut | Everyone aged 16+ (olim, EO, KC); optional under 16 | status-ids: biometric_teudat_zehut | knesset, kol_zchut, nbn | unverified: NBN's pickup text (ID-6); 10-year validity and fingerprint choice Kol Zchut only; EO/KC notes NBN only (window, documents, office and cost now official, gov.il pass 2) | birth_year |
| `report_registry_details_and_address` | Check your registry details and report address changes within 30 days | Everyone | status-ids: report_registry_details_and_address | knesset, kol_zchut | unverified: the steps (online, MR5, bureau) are Kol Zchut only; procedure 2.13.0001 unfetchable | none |
| `arli_citizenship_declaration` | Decide within 3 months whether to decline Israeli citizenship (optional) | Adult olim under the Law of Return who held a foreign citizenship on aliyah day. Not EO/KC (already citizens). | status-ids: arli_citizenship_declaration | knesset, gov_population, nbn | unverified: where and how to file is in ARLI procedures 4.1.0001/4.1.0006, not fetched (the rule itself has law + procedure) | aliyah_basis, birth_year |
| `travel_first_three_months` | Travelling in your first 3 months: exit approval for your foreign passport | Olim under the Law of Return who travel before they can get an Israeli document | status-ids: travel_first_three_months | gov_population, knesset, kol_zchut, jewish_agency, nbn | unverified: end date of the temporary "no exit approval" relief unresolved (C2); "no appointment needed" NBN only | aliyah_basis |
| `teudat_maavar_first` | Apply for your first Israeli travel document (teudat maavar) | Olim under the Law of Return (adults and minors), from 3 months after aliyah | status-ids: teudat_maavar_first | gov_population, kol_zchut, nbn | unverified: fee conflict ID-9 (fee table vs service page); "90 days or 3 months, whichever is longer" NBN only | aliyah_basis |
| `israeli_passport_after_first_year` | Get an Israeli passport (from 1 year after aliyah) | Olim under the Law of Return, from 1 year after aliyah, depending on time spent in Israel | status-ids: israeli_passport_after_first_year | gov_population, knesset, kol_zchut, nbn | unverified: NBN differs (C3, C4); choosing a teudat maavar is procedure only; office Kol Zchut/NBN only (fees now official, gov.il pass 2) | aliyah_basis |
| `apply_for_aliyah` | Before you move: apply for aliyah through Nefesh B'Nefesh or the Jewish Agency | Olim, EO and KC applying from abroad (not a status change in Israel) | pre1/aliyah-application.md | nbn, jewish_agency, gov_aliyah | unverified (PRE1 draft): organization sources only (the 2023 guide the only official one); window end our reading; UK route PRE-1; translation NBN only | aliyah_basis, status_in_israel |

### health

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `health_register_fund` | Register with a health fund (kupat cholim) | Every oleh, EO and KC; adults in their own name, children under 18 with a parent. Airport, post office or online within 90 days of aliyah; after that only at a BTL branch. People who got status inside Israel register once MoIA issues the Teudat Oleh. | health: health_register_fund, health_choose_fund (note); bituach-leumi: btl_register_kupat_cholim | btl, knesset, kol_zchut, nbn, maccabi | source_checked, if the EO/KC/former-A/1 routing (NBN only), the post-office fee amount (Kol Zchut only, 2025) and Maccabi's 10-day advice are left out | aliyah_basis, status_in_israel |
| `health_activate_membership` | Collect your fund card and choose a family doctor | Every oleh after registering, for each family member | health: health_activate_membership | kol_zchut, nbn, maccabi, meuhedet, btl | unverified: when coverage starts conflicts (C1: Kol Zchut vs Meuhedet vs Maccabi); 5-7 days NBN only | none |
| `health_supplementary_insurance` | Decide on supplementary insurance (shaban) while the oleh waiver applies (optional) | Any fund member; the oleh waiting-period waiver depends on the fund | health: health_supplementary_insurance | clalit, maccabi, meuhedet, leumit, nbn, kol_zchut | unverified: each fund's waiver rule rests on that fund's own page only (per-fund rules, not a conflict); Leumit's regulations show no oleh waiver while its English page offers free months | none (shows the earliest window, 90 days; see questions.md on `health_fund`) |
| `health_bring_medications` | Before the flight: bring medication and a medical summary | Everyone, as advice before arrival | health: health_bring_medications | nbn | unverified: single source; Ministry of Health rules on importing medicine unfetchable | none |
| `health_oleh_copay_ceiling` | Check that your health fund gives you the oleh discounts | Olim (EO and KC told to ask their fund) | h1/health-fund-discount.md | knesset, gov_health, kol_zchut, maccabi, clalit, meuhedet, leumit | unverified (H1 draft): yearly amounts; medication discount Maccabi only; EO/KC unclear; HEALTH-7 resolved (circular) | aliyah_basis, health_fund |
| `emergency_numbers_and_alerts` | Save Israel's emergency numbers and set up alerts | Every oleh, EO and KC | h1/emergency-numbers.md | gov_aliyah, nbn, shivat_zion, mda, home_front_command, kol_zchut | unverified (H1 draft): police, fire and Home Front Command sites unreadable; *2994 hours (MOIA-14); window our reading | aliyah_basis |
| `health_tipat_chalav_register` | Register your young children at a Tipat Chalav (family health) station | Olim, EO and KC with a child under 6 (by birth year) | h3/tipat-chalav.md | gov_health, knesset, kol_zchut, maccabi, nbn | unverified (H3 draft): olim steps and the arrival window NBN only; cost not shown (TC-1, owner question 5); vaccinating without the booklet (TC-2); translation of foreign records unknown | aliyah_basis, children |
| `health_school_vaccinations` | Give your child's school nurse their vaccination record and catch up on missed vaccines | Olim, EO and KC with a child aged 6-17 (by birth year) | h3/tipat-chalav.md | gov_health, gov_education, knesset, kol_zchut | unverified (H3 draft): no olim-specific source; window our reading; *5400 booking, fees and lost-booklet rule Ministry of Health only; translation unknown; age-5 overlap (owner question 7) | aliyah_basis, children |

### tax

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `tax_credit_points_employee` | Claim your oleh tax credit points from your employer (form 101) | Employees who are olim under the Law of Return, within 54 months of aliyah (42 if they arrived before 2022). KC abroad 5+ years might apply; EO unclear. | tax: tax_credit_points_employee | knesset, gov_tax, kol_zchut, nbn | unverified: the form 101 step and the 6-year refund are Kol Zchut only; EO/KC coverage unresolved | aliyah_basis, work_situation |
| `tax_2026_israeli_income_exemption` | Claim the 2026-2030 exemption on Israeli salary or business income | Olim who first became resident from 5.11.2025 to the end of the window, with salary or business income | tax: tax_2026_israeli_income_exemption | knesset, gov_tax, kol_zchut, nbn | unverified: window end conflicts (C1: 31.12.2026 in the law vs 10.02.2027 in the unfetchable notice); claim route conflict (C2) | aliyah_basis, work_situation |
| `tax_foreign_income_reporting` | Check whether you must report foreign income and assets (residents from 1.1.2026) | First-time residents from 1 January 2026 with income or assets abroad | tax: tax_foreign_income_reporting | knesset, gov_tax, nbn, easy_aliyah | unverified: which olim must file is our reading of the filing regulations; no official page says it | aliyah_basis, has_foreign_income_or_assets |
| `tax_acclimatization_year` | Decide within 90 days whether to choose an acclimatization year (optional) | First-time residents (olim; EO on our reading); KC unclear | tax: tax_acclimatization_year | knesset, kol_zchut | unverified: the 90-day deadline is law only; the form and channel are on an unfetchable gov.il page | aliyah_basis |
| `tax_open_business_file` | Register your business with VAT and income tax (osek patur / osek murshe) | Self-employed olim, before the first business activity | tax: tax_open_business_file | gov_tax, kol_zchut, nbn | unverified: the 2026 osek patur cap, the yearly turnover declaration and the channel are Kol Zchut only; no cost source | work_situation |
| `tax_annual_return_self_employed` | File your annual tax return and claim oleh points | Self-employed olim (and others who must file); one item per year (timing.repeat yearly) | tax: tax_annual_return_self_employed | knesset, kol_zchut, nbn | unverified: claiming points through the return is Kol Zchut only; form numbers TODO | work_situation |
| `btl_report_not_working` | Report "not working" to Bituach Leumi when your exemption ends | Residents 18+ with no work and no income, after month 6 (month 12 for national insurance); a non-working married woman of an insured resident may be exempt | bituach-leumi: btl_report_not_working | btl, kol_zchut, nbn | unverified: the spouse exemption rests on Kol Zchut + BTL English only; the month-6 timing is NBN only | work_situation, birth_year, sex, marital_status |
| `tax_coordination` | Coordinate your income tax if you have more than one job or income | Olim, EO and KC who are employees with more than one job or income in a year (multiple_income_sources; owner, 2026-12-13) | h2/employee-rights.md | gov_finance, kol_zchut, btl, nbn | unverified (H2 draft): a "whenever" step; procedure, cost and online exclusions Kol Zchut only; approval time conflict (TAX-5); Tax Authority page unfetchable | aliyah_basis, work_situation |
| `tax_us_return_and_fbar` | Keep filing your US tax return and FBAR each year | Olim, EO and KC who are US citizens or US tax residents (us_person, or US in other_citizenships) | h2/us-tax.md | irs, fincen, us_congress, us_embassy, nbn | unverified (H2 draft): one item per year (timing.repeat yearly; owner, 2026-12-13); FBAR due date: statute over regulation (USTAX-1, resolved law_wins); FBAR extension condition (USTAX-2); Israel relief IRS only; no filing-duty statute read | aliyah_basis, us_person |
| `tax_foreign_income_exemption_end` | Plan for the end of your 10-year exemption on income from abroad | Olim, EO and KC with income or assets abroad (KC only as veteran returning residents) | h2/investments-abroad.md | knesset, kol_zchut, nbn | unverified (H2 draft): the gain split after 10 years is law text only; the planning window is our reading; KC coverage unclear; *8115 Kol Zchut only | aliyah_basis, has_foreign_income_or_assets, us_person |
| `btl_us_social_security_exemption` | Claim the Bituach Leumi exemption for olim paying US social security | Olim from the US, within 5 years of status, who pay US social security on their work income | bituach-leumi: btl_us_social_security_exemption | knesset, kol_zchut | unverified: steps, where to apply and the health-contribution part are Kol Zchut only; no BTL page on the 2026 rule | us_person, work_situation |

### housing

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `housing_rent_assistance_olim` | Make sure rent assistance starts after the absorption basket | Olim, EO and KC who rent and own no home, not in public housing or an absorption centre; from month 7 (month 8 for arrivals up to 29.2.2024) | aliyah-ministry: housing_rent_assistance_olim (housing-municipal defers to it) | kol_zchut, nbn | unverified: NBN-only steps and notes; Housing Ministry-only details; our reading of the window (MOIA-5 and MOIA-13 resolved in C1.4, newer wins) | aliyah_basis, housing_situation |
| `housing_arnona_register_payer` | Register as the arnona payer for your home | Anyone who rents or owns their home | housing-municipal: housing_arnona_register_payer, housing_gas_supply (note) | tel_aviv_muni, nbn, kol_zchut | unverified: "do it when you move in" is NBN advice only; steps known only for Tel Aviv-Yafo (Jerusalem unfetchable) | housing_situation |
| `housing_arnona_oleh_discount` | Ask your municipality for the oleh arnona discount | Olim under the Law of Return and EO who are registered arnona payers, within 24 months of registration as olim. Not KC. | housing-municipal: housing_arnona_oleh_discount | knesset, kol_zchut, tel_aviv_muni, nbn, jewish_agency | source_checked, if per-city rates (Tel Aviv-Yafo 50% is one publisher) are left out and retroactivity (C1) is worded as "depends on your municipality" | aliyah_basis, housing_situation |
| `housing_water_account` | Put the water account in your name and report household size | Anyone moving into a home | housing-municipal: housing_water_account | nbn, kol_zchut | unverified: each fact single source; water corporation sites unfetchable | housing_situation |
| `housing_electricity_account` | Move the electricity account into your name | Anyone moving into a home | housing-municipal: housing_electricity_account | nbn | unverified: single source; iec.co.il unreadable | housing_situation |
| `housing_mortgage_eligibility_certificate` | Get an oleh mortgage eligibility certificate before taking a mortgage | Olim under the Law of Return with no home rights in the last 10 years (families, single parents, singles 21+), within 15 years of aliyah; EO/KC not addressed | housing-municipal: housing_mortgage_eligibility_certificate | kol_zchut, nbn | unverified: no law or procedure text; EO/KC not addressed; loan terms NBN only; timing single publisher (eligibility and points also in the MoIA Hebrew guide, gov.il pass 3) | aliyah_basis, home_purchase, birth_year |
| `tax_purchase_tax_oleh` | Claim the reduced purchase tax (mas rechisha) as an oleh | Olim (oleh visa/certificate or A/1) buying a home or business premises from 1 year before to 7 years after aliyah; EO/KC lean excluded | tax: tax_purchase_tax_oleh | gov_tax, kol_zchut, nbn | unverified: form 2973 and the documents are Kol Zchut only; whether the oleh must live in the home conflicts (C3) | aliyah_basis, home_purchase |
| `housing_rental_lease_check` | Before you sign a lease, check it against your rights as a tenant | Olim, EO and KC who rent | h1/renting.md | knesset, kol_zchut, gov_aliyah, nbn | unverified (H1 draft): no date: a "whenever" step (W1); broker and lawyer fees NBN only; practical tips single-source; rent ceiling not current | aliyah_basis, housing_situation |

### banking

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `banking_open_account` | Open an Israeli bank account and get the airport bank form stamped | Every oleh, EO and KC (the basket is paid only into an Israeli account); couples open a joint account | banking: banking_open_account, banking_fee_track (note); aliyah-ministry: moia_open_file F1-F2 | boi, gov_aliyah, kol_zchut, nbn, leumi | unverified: appointment and account updates NBN only; the Teudat Zakaut ID rule is NBN only; window is our reading (Hebrew MoIA guide read in pass 3; BANK-1 resolved, law wins) | aliyah_basis, marital_status, us_person |
| `banking_transfer_funds_from_abroad` | Prepare source-of-funds documents before moving money to Israel | Olim bringing savings or other money from abroad | banking: banking_transfer_funds_from_abroad | boi, nbn | unverified: everything beyond the bank's legal KYC duty is NBN only | has_foreign_income_or_assets |
| `tax_fx_deposit_declaration` | Declare your oleh status to the bank for a tax-free foreign-currency deposit (form 2402) | Olim under the Law of Return putting money they held abroad before aliyah into a foreign-currency fixed deposit, within 20 years | tax: tax_fx_deposit_declaration | gov_tax, kol_zchut | source_checked (every fact: the 2002 order + Kol Zchut). EO/KC are left out of the rule pending the owner (EO is covered only on our reading; KC probably excluded) | aliyah_basis, has_foreign_income_or_assets |
| `customs_declare_cash_on_arrival` | If you bring NIS 50,000 or more in cash or checks, declare it to customs when you land | Every oleh, EO and KC (worded as a condition; no question) | h1/cash-declaration.md | knesset, gov_finance, kol_zchut, gov_aliyah, nbn | unverified (H1 draft): Allenby limit (CUSTOMS-7); family rule guide only; customs pages unreadable | aliyah_basis |

### benefits

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `moia_open_file` | Open your file at the local Ministry of Aliyah branch | Olim, EO and KC. Former A/1 holders and those who got status in Israel collect their Teudat Oleh/Zakaut there. | aliyah-ministry: moia_open_file | gov_aliyah, kol_zchut, nbn | unverified: *2994 booking and one appointment per family NBN only; the Teudat Zehut in the list NBN only; no official deadline (meeting content confirmed by the MoIA Hebrew guide, gov.il pass 3) | aliyah_basis, status_in_israel |
| `moia_sal_klita` | Receive the absorption basket (sal klita) | Olim, EO and KC (derived from status) who spent at most 24 months in Israel in the 3 years before status (KC: 4 months a year). Those who got status in Israel claim it at the branch within 12 months. | aliyah-ministry: moia_sal_klita | gov_aliyah, kol_zchut, nbn, knesset | unverified: the official 2026 table (gov.il pass 2) differs from NBN on the 18-21 amount (MOIA-4); airport payment form (MOIA-12); reinstatement after travel and the KC prior-stay rule conflict | aliyah_basis, status_in_israel, marital_status, children, birth_year |
| `moia_dmei_kiyum` | Apply for income support (dmei kiyum) for months 7-12 if you are not working | First-year olim who are not working (or earn below the ceiling), below retirement age, not students | aliyah-ministry: moia_dmei_kiyum | gov_aliyah, kol_zchut, nbn | unverified: retroactivity and amounts conflict (Kol Zchut 2021 figures vs NBN undated); dmei kiyum tables unread; nitmachim single-parent ages differ (MOIA-11) | work_situation, birth_year |
| `btl_health_exemption_extension` | Send proof of dmei kiyum to Bituach Leumi to extend your health-insurance exemption | Non-working olim (income under NIS 688/month in 2026) who receive dmei kiyum, around month 6 | bituach-leumi: btl_contribution_exemption_first_year; health: health_tax_exemption_extension | btl, knesset, kol_zchut, nbn | source_checked, if the timing counts from the aliyah date (BTL) and Kol Zchut's "from the status date" wording (it differs only for status changers) is logged; Kol Zchut's 6+6 national-insurance length is a logged conflict that the law settles | work_situation |
| `btl_special_old_age_benefit` | Claim the special old-age benefit (olim who arrive above the age limit) | Men who first became resident after 62; women after their retirement age (62 to 65 by birth year). Paid only from the month of the claim. | bituach-leumi: btl_special_old_age_benefit | knesset, btl, kol_zchut, nbn | unverified: the women's retirement-age table for births from 1956 is Kol Zchut only (Retirement Age Law not fetched); the document list is Kol Zchut only | sex, birth_year |
| `btl_income_support_after_first_year` | Check eligibility for Bituach Leumi income support after 12 months | Olim aged 20+ with low or no income, after 12 months in Israel and less than 5 years since aliyah (after that only special groups) | bituach-leumi: btl_income_support_after_first_year | btl, kol_zchut, nbn | unverified: claim steps not researched; the age and other conditions are Kol Zchut only | work_situation, birth_year |
| `btl_online_account` | Open your Bituach Leumi online account and check your details | Olim, EO and KC aged 16+ | h1/bituach-leumi-account.md | btl, nbn, gov_aliyah | unverified (H1 draft): age 16, bank-update service and address rule single-source; window our reading | aliyah_basis, birth_year |
| `btl_report_stay_abroad` | Before a long stay abroad, tell Bituach Leumi and keep paying contributions | Olim, EO and KC aged 18+ | h1/bituach-leumi-account.md | btl, knesset, kol_zchut, nbn, gov_aliyah | unverified (H1 draft): waiting-period exemption unclear; one-working-day rule and child-allowance rule single-source; BTL-6 resolved (law) | aliyah_basis, birth_year, children |
| `btl_disability_olim` | If you have a disability: Bituach Leumi disability benefits and the disabled parking card (information) | Olim (Law of Return) aged 18-66 who answer has_disability yes (a "whenever" step; owner, 2026-12-13) | h3/disability.md | btl, knesset, kol_zchut, nbn | unverified (H3 draft): claim steps and appeal limit Kol Zchut only; EO and KC not covered by a source; parking card validity (DIS-1); Ministry of Transport pages unfetchable | aliyah_basis, birth_year |

### army

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `army_check_service_obligation` | Find out whether you must serve in the IDF, and for how long | Olim, EO and KC aged 18-21 at age of arrival (IDF policy; owner decision C1.2) | army: army_check_service_obligation | idf, knesset, nbn, shivat_zion | unverified: law vs IDF policy gap (C7; the policy is followed); conflicts C1, C4 (which table, how age of arrival is set) | aliyah_basis, birth_year, sex, marital_status, children |
| `army_volunteer_22_27` | Volunteering for the IDF if you arrive aged 22 to 27 (information) | Olim, EO and KC aged 22-27 at arrival; not drafted (C1.2) | army: army_check_service_obligation F1, army_volunteer_older_olim | idf, nbn, shivat_zion | unverified: length of volunteer service (C2); Olim Al Bet Shivat Zion only | aliyah_basis, birth_year |
| `army_older_olim_info` | IDF service if you arrive aged 28 or over (information) | Olim, EO and KC aged 28+ at arrival: one line, requests decided case by case (C1.2) | army: army_volunteer_older_olim F1 | idf, nbn, shivat_zion | unverified: NBN and Shivat Zion say 28+ cannot volunteer (C3); the IDF's line is shown | aliyah_basis, birth_year |
| `army_tzav_rishon_after_aliyah` | Answer your first IDF notice (tzav rishon) | Olim drafted under the IDF policy (18-21 at arrival; not married women or parents) and volunteers 22-27 | army: army_tzav_rishon_after_aliyah | idf, knesset, nbn, shivat_zion | unverified: the notice window is our reading of the sources; questionnaire timing differs (C5); several steps single source | birth_year, sex, marital_status, children |
| `army_religious_exemption_women` | Women: the religious exemption from IDF service (information) | Unmarried women 18-21 at arrival who would be drafted. Observance is never asked, so it is shown to all of them as an optional, informational item that recommends nothing | army: army_religious_exemption_women | knesset, nbn | unverified: steps and timing NBN only; fee conflict (C6: NIS 65 vs 45); 1978 regulations not fetched | sex, birth_year, marital_status |
| `army_notify_marriage_or_parenthood` | Married women, pregnant women and parents: tell the IDF | Olim 18-21 at arrival who are married women, pregnant, mothers, or married with children | army: army_notify_marriage_or_parenthood | knesset, idf, nbn, shivat_zion | unverified: how, where and what evidence: no source (TODO) | birth_year, sex, marital_status, children |
| `army_sherut_leumi_option` | Consider sherut leumi (national service) instead (optional) | Young olim aged 17-24 who are exempt from the IDF or not called up | army: army_sherut_leumi_option | kol_zchut, nbn | unverified: application steps Kol Zchut only; gov.il service unfetchable | birth_year |
| `army_child_approaching_draft_age` | Your child is reaching draft age: what to expect | Children of olim who arrive at 17 or younger and reach 16½-18 in Israel | army: army_child_approaching_draft_age | knesset, nbn | unverified: the 32-month rule for minors is NBN only; when teens get the tzav rishon is TODO | children |
| `army_lone_soldier_recognition` | Lone soldiers: get recognised, then claim the MoIA lone-soldier grant | Olim who enlist (or start sherut leumi) within 5 years of aliyah and whose parents do not live in Israel | army: army_lone_soldier_recognition | kol_zchut | unverified: single publisher (Kol Zchut); the gov.il MoIA lone-soldier page is unfetchable | birth_year, parents_in_israel |

### work

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `work_pension_employee` | Choose your pension fund within 60 days of starting a job | Employees (women 20+, men 21+) without a better pension arrangement | banking: work_pension_employee | gov_labor, knesset, kol_zchut, nbn | source_checked, if limited to the law-backed facts (coverage, 6-month wait, rates, 60-day choice). The joining forms, default-fund list, fee rule and the 2026 average wage are Kol Zchut only. | work_situation, birth_year, sex |
| `work_pension_self_employed` | Deposit the mandatory self-employed pension by 31 December | Self-employed olim aged 21+ below early-retirement age, 6+ months after first VAT registration | banking: work_pension_self_employed | knesset, kol_zchut | source_checked, if the 2026 NIS thresholds and the early-retirement age (60, Kol Zchut only) are not stated as numbers and the "how to open a fund" steps (Kol Zchut only) are left out | work_situation, birth_year |
| `btl_open_self_employed_file` | Check that Bituach Leumi opened your self-employed file | Self-employed olim, when the business starts (may open automatically after tax registration) | bituach-leumi: btl_open_self_employed_file | kol_zchut, btl | unverified: timing, definition and steps Kol Zchut only; rates BTL only | work_situation |
| `moia_employment_center` | Get employment counselling at a MoIA employment centre (optional) | Olim within 10 years of aliyah who are not working in their field, part-time or under-employed | aliyah-ministry: moia_employment_center | kol_zchut | unverified: single source; gov.il employment-centre pages unfetchable | work_situation |
| `moia_vocational_voucher` | Apply for a MoIA vocational training voucher (optional) | Olim within 10 years (KC and children of olim only if they got status at 15+), with ulpan-aleph Hebrew, unemployed or under-employed | aliyah-ministry: moia_vocational_voucher | kol_zchut, gov_aliyah | unverified: steps Kol Zchut only (the voucher cap is also in procedure 6.116, read for work.md) | work_situation |
| `work_degree_evaluation` | Have a foreign academic degree evaluated (shkilat to'ar) | Olim with a degree from abroad; MoIA for aliyah from 1.1.2025, Ministry of Education before | work: work_degree_evaluation | gov_education, knesset, nbn | unverified: MoIA service page unfetchable (documents, the 45-day figure single source); translation conflict (C1) | has_foreign_degree |
| `moia_licensing_exam_prep` | Take a MoIA prep course for your professional licensing exam | Olim, EO, KC and children of olim (17+ when applying, 15+ at status) within 10 years, told to sit an Israeli exam in medicine, dentistry, pharmacy, veterinary medicine, accounting or law | work: moia_licensing_exam_prep | gov_aliyah, kol_zchut, nbn | unverified: the referral steps and the course list are Kol Zchut only | regulated_profession, birth_year |
| `moia_license_docs_refund` | Claim the MoIA refund for notarising or translating licensing documents | Olim below retirement age who paid an Israeli notary or consulate for licensing documents | work: moia_license_docs_refund | nbn, kol_zchut | unverified: every figure NBN only; the MoIA PDF is dead | regulated_profession, birth_year |
| `work_license_physician` | Get an Israeli medical licence | Olim with a foreign medical degree | work: work_license_physician | knesset, gov_health, nbn | unverified: application steps NBN only; translation conflict (C2); MoH pages unfetchable | regulated_profession |
| `work_license_nurse` | Get recognised and licensed as a nurse | Olim who studied nursing abroad (within 10 years of studies or work) | work: work_license_nurse | gov_health, nbn | unverified: eligibility windows from MoH circular 251/2026 alone; NBN conflicts (C3) | regulated_profession |
| `work_license_allied_health` | Get a license for another health profession | Olim in another profession licensed by the Ministry of Health (own tasks since R1 and R2 for the rest) | work: work_license_allied_health | nbn, kol_zchut, gov_aliyah | unverified: mostly single source; MoH guides unfetchable | regulated_profession |
| `work_license_psychologist` | Register as a psychologist | Olim with a psychology degree | work: work_license_psychologist | knesset, nbn | unverified: documents and timing NBN only (office from the Ministry of Aliyah page, gov.il pass 2) | regulated_profession |
| `work_license_social_worker` | Register as a social worker | Olim with a social work degree | work: work_license_social_worker | knesset, nbn | unverified: fee, documents and timing NBN only | regulated_profession |
| `work_license_lawyer` | Qualify for the Israel Bar | Olim with a foreign law degree or licence | work: work_license_lawyer | knesset, israel_bar, kol_zchut, nbn | unverified: internship shortening 2+ vs 4+ years (WORK-10); NBN differs on C4/C5 (the Ministry of Aliyah page agrees with the law) | regulated_profession |
| `work_license_engineer_architect` | Register (and later license) as an engineer or architect | Olim with an engineering or architecture degree | work: work_license_engineer_architect | knesset, gov_labor, nbn | unverified: exam list from the registrar procedure only; documents from a 2023 NBN page | regulated_profession |
| `work_license_cpa` | Get an Israeli CPA licence | Olim accountants | work: work_license_cpa | knesset, nbn, kol_zchut | unverified: internship length (C7, the Ministry of Aliyah gives 6 months to 2 years); fees NBN only | regulated_profession |
| `work_teaching_license` | Get an Israeli teaching licence | Olim teachers | work: work_teaching_license | gov_education, nbn, shivat_zion, knesset | unverified (C2: Shivat Zion added; WORK-11 open; C3: English-license and kindergarten notes, single source each): most steps from Ministry of Education documents only (one publisher); translation conflict (C1); 2017 booklet stale | regulated_profession |
| `work_teacher_seniority_recognition` | Have your teaching years abroad counted for your salary | Olim teachers | teacher-licensing: F11 | gov_education, nbn, knesset | unverified (C2 draft): steps, certificate rules and timing from the Ministry of Education only; translation conflict C1 | regulated_profession |
| `work_license_general` | Find out how to get your Israeli professional license | Olim in a licensed profession with no task of its own | gov-il-pass-4 (owner's browser read) | gov_aliyah, kol_zchut | unverified (Q1 draft): licensing bodies from one publisher; no document list (ask the licensing body) | regulated_profession |
| `work_license_dentist` | Get an Israeli dentistry license | Olim who choose dentist | r1/dentist.md | knesset, gov_health, gov_aliyah, nbn, kol_zchut | unverified (R1 draft): placement window; single-publisher facts behind gov.il 403s | regulated_profession |
| `work_license_pharmacist` | Get an Israeli pharmacist license | Olim who choose pharmacist | r1/pharmacist.md | knesset, gov_health, gov_aliyah, nbn, kol_zchut | unverified (R1 draft): placement window; single-publisher facts behind gov.il 403s | regulated_profession |
| `work_license_physiotherapist` | Get an Israeli physiotherapy license | Olim who choose physiotherapist | r1/physiotherapist.md | knesset, gov_health, gov_education, nbn | unverified (R1 draft): placement window; single-publisher facts behind gov.il 403s | regulated_profession |
| `work_license_occupational_therapist` | Get an Israeli occupational therapy certificate | Olim who choose occupational therapist | r1/occupational-therapist.md | knesset, gov_health, gov_education, nbn | unverified (R1 draft): placement window; single-publisher facts behind gov.il 403s | regulated_profession |
| `work_license_speech_therapist` | Get an Israeli license as a speech therapist | Olim who choose speech therapist | r1/speech-therapist.md | knesset, gov_health, gov_education, nbn | unverified (R1 draft): placement window; single-publisher facts behind gov.il 403s | regulated_profession |
| `work_license_insurance_pension_agent` | Get licensed as an insurance agent, pension adviser or pension marketer | Olim who choose insurance or pension agent | r2/insurance-pension-agent.md | knesset, gov_finance, gov_capital_market, gov_aliyah, nbn | unverified (R2 draft): placement window; fees and exams from one publisher; proposed olim easing not in force | regulated_profession |
| `work_license_real_estate_broker` | Get an Israeli real-estate broker's license | Olim who choose real-estate broker | r2/real-estate-broker.md | knesset, gov_justice, gov_aliyah, kol_zchut, nbn | unverified (R2 draft): placement window; fees and contact details one publisher (WORK-25); extra exam time NBN only | regulated_profession |
| `work_license_tax_adviser` | Get licensed as a tax adviser | Olim who choose tax adviser | r2/tax-adviser.md | knesset, gov_finance, gov_tax, gov_aliyah | unverified (R2 draft): placement window; single publisher for the conditions; exams and council contact unknown (gov.il 403) | regulated_profession |
| `work_license_investment_adviser` | Get an Israel Securities Authority license (investment advice, marketing, portfolio management) | Olim who choose investment adviser | r2/investment-adviser.md | knesset, gov_finance, gov_isa, gov_aliyah | unverified (R2 draft): placement window; fees and address one publisher; ISA pages behind a bot check | regulated_profession |
| `work_license_dietitian` | Get an Israeli dietitian-nutritionist certificate | Olim who choose dietitian | r2/dietitian.md | knesset, gov_health, gov_aliyah, nbn | unverified (R2 draft): placement window; NBN-only steps; fees one publisher | regulated_profession |
| `work_employee_rights_check` | Check your notice of job terms, payslip and minimum wage | Olim, EO and KC who are employees, with each new job | h2/employee-rights.md | knesset, gov_finance, gov_labor, kol_zchut, btl, nbn | unverified (H2 draft): a "whenever" step; complaint route Kol Zchut only; minimum wage changes each April (owner question 2); notice-as-contract conflict (WORK-32); compensation cap not current | aliyah_basis, work_situation, birth_year |
| `btl_unemployment_benefit` | If you lose your job: register with the Employment Service and claim unemployment benefit | Olim, EO and KC aged 18-66 who are employees or not working, when they stop working as employees | h2/unemployment.md | knesset, btl, gov_taasuka, kol_zchut, nbn | unverified (H2 draft): no olim rule found (our reading of an absence); days table BTL only; registration deadline by months Kol Zchut only; academic track NBN only; foreign-employer work not asked (owner question 3) | aliyah_basis, work_situation, birth_year, has_foreign_degree |
| `moia_business_support` | Get business counseling for olim from the Ministry of Aliyah (optional) | Self-employed olim, EO and KC within 10 years of arrival, and those planning to be self-employed (owner, 2026-12-13) | h2/business-help.md | gov_aliyah, kol_zchut, nbn | unverified (H2 draft): whether the help still runs (MOIA-9; published with its source note, owner 2026-12-13); cost NBN only; loan terms and current centers unknown (gov.il Maalot page 403) | aliyah_basis, work_situation |

### family

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `child_teudat_zehut_at_16` | Your child aged 16 or 17: get their first Teudat Zehut | Children of olim who are 16-17 at arrival | status-ids: child_teudat_zehut_at_16 | knesset, gov_population, kol_zchut, nbn | unverified: the 0-90 day window is our reading (no deadline exists); procedure 2.18.0001 copy is the 2021 version (ID-7 resolved by it, ID-8) | children |
| `child_teudat_zehut_turns_16` | Your child turns 16: get their first Teudat Zehut (one dated item per child) | Children of olim under 16 at arrival, in the year they turn 16 (C1.1) | status-ids: Child turning 16 after arrival (C1.1) | knesset, gov_population, kol_zchut, nbn | unverified: the duty starts on the 16th birthday with no deadline, and the window (that calendar year, from birth year only) is ours; carrying duty and offence are law only; procedure copy from 2021 | children |
| `register_foreign_marriage` | Register a marriage that took place abroad | EO and KC who married abroad and whose marriage is not in the registry yet (the text tells registered couples to skip it) | status-ids: register_foreign_marriage | knesset, gov_population, kol_zchut, nbn | unverified: the steps (form MR6, who attends) are Kol Zchut + NBN only; the rabbinical-court fee is from 2023 | aliyah_basis, marital_status |
| `register_child_born_abroad` | Register a child born abroad to an Israeli citizen | EO and KC parents whose child born abroad is not registered yet | status-ids: register_child_born_abroad | knesset, kol_zchut, nbn | unverified: documents and cost Kol Zchut only | aliyah_basis, children |
| `btl_child_allowance_check` | Check that child allowance started; claim it if not | Olim with children under 18, including families who became olim inside Israel and children who arrive without parents | bituach-leumi: btl_child_allowance_check | btl, kol_zchut, nbn | unverified: the 12-month claim limit (the only hard deadline) and the "paid to the mother" account rule are Kol Zchut only | children, status_in_israel |
| `edu_daycare_subsidy_olim` | Apply for the daycare subsidy as olim | Oleh parents with a child under 2 years 9 months on 1 September in a recognised daycare, within 2 years of aliyah (grade 3 without income test if both parents are in ulpan or job seekers) | education: edu_daycare_subsidy_olim | kol_zchut | unverified: single publisher; support-tests PDF and gov.il pages unfetchable | children |
| `family_new_baby_israel` | If you are expecting a baby: maternity pay, the birth grant and registering the birth | Olim, EO and KC expecting a baby (expecting_baby; a "whenever" step; owner, 2026-12-13) | h3/pregnancy-birth.md | knesset, btl, kol_zchut, nbn | unverified (H3 draft, optional): PB-1 resolved (law); claim-limit start (PB-2); naming and paternity steps Kol Zchut only; hospital paperwork NBN only; birth certificate route differs | aliyah_basis |
| `family_register_baby_us_canada` | If a parent is a US or Canadian citizen: register your baby's citizenship with that country | Olim, EO and KC expecting a baby who are US or Canadian citizens (expecting_baby, other_citizenships, us_person; owner, 2026-12-13) | h3/pregnancy-birth.md | us_congress, us_state, canada_parliament, canada_ircc, nbn | unverified (H3 draft): US steps and fees State Department only (Embassy and travel.state.gov counted as one publisher); Canadian steps and fee IRCC only; no deadline | aliyah_basis |
| `family_prove_jewish_status` | If you register to marry through the Rabbinate: prove your Jewish status | Olim, EO and KC not married who plan to marry in Israel (marriage_plans; no religion question; owner, 2026-12-13) | h3/jewish-status.md | knesset, gov_rabbinical_courts, kol_zchut, itim, nbn | unverified (H3 draft): letter conditions (JS-1); fee (JS-2); Kol Zchut may rest on ITIM's text; several steps single source; rabbinical courts' service page 403 | aliyah_basis, marital_status |
| `family_marry_in_israel` | If you are getting married: register for the marriage and update your records | Olim, EO and KC not yet married who plan to marry in Israel (marriage_plans; no religion question; owner, 2026-12-13) | h3/marriage.md | knesset, gov_religious_services, rishon_lezion_religious_council, kol_zchut, nbn | unverified (H3 draft): MAR-1 and MAR-3 resolved (law); file window per council (MAR-2); registry update (MAR-4); documents and mikveh steps NBN only; the 2026 fee changes on January 1, 2027 | aliyah_basis, marital_status |
| `btl_disabled_child_allowance` | If your child has a disability: claim Bituach Leumi's disabled child allowance | Olim, EO and KC with a child under 18 who answer child_special_needs yes (a "whenever" step; owner, 2026-12-13) | h3/disability.md | btl, knesset, kol_zchut | unverified (H3 draft): claiming right after aliyah is BTL's olim page only; EO and KC not covered by a source; appeal limit and end of payment Kol Zchut only; `child_special_needs` not used until the owner decides (owner question 2) | aliyah_basis, children |

### transport (including customs)

All customs tasks use category `transport`.

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `transport_convert_license` | Convert your foreign driving licence (you can drive on it for 1 year) | Olim with a valid full foreign licence issued before aliyah: drive on it for 1 year from entry, convert within 5 years of aliyah. EO/KC route unclear. | transport: transport_convert_license, transport_foreign_license_driving_window | gov_transport, kol_zchut, nbn | unverified: restart of the year (TRANSPORT-1: law vs two official pages); eye test (TRANSPORT-2); office list single-publisher (TRANSPORT-3 settled); fees (C4) | has_foreign_license, aliyah_basis, birth_year |

#### Customs

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `customs_plan_household_shipment` | Plan your lift before you move | Olim, EO and KC shipping household goods, before arrival | customs: customs_plan_household_shipment | nbn, shivat_zion, easy_aliyah | unverified: no law or official source (customs procedure 10 and the Tax Authority guide unfetchable); planning advice from a shipper's guest post | shipping |
| `customs_check_file_open` | Check that customs opened your oleh file | Olim shipping goods or importing or buying a car | customs: customs_check_file_open | nbn | unverified: single source | shipping, car_plan |
| `customs_release_household_shipment` | Release your shipment with the oleh exemption (3 shipments in 3 years) | Olim shipping household goods by sea, air or post | customs: customs_release_household_shipment | nbn, shivat_zion, easy_aliyah | unverified: no official source; computer/TV caps conflict (C1); release procedure TODO | shipping |
| `customs_extend_eligibility` | Extend your customs eligibility (army, study, 6+ months abroad) (optional) | Olim whose 3-year window is cut by army service, study or a long stay abroad (the abroad ground does not cover KC) | customs: customs_extend_eligibility | nbn | unverified: single source; the gov.il extension service is unfetchable | shipping, car_plan, aliyah_basis |
| `customs_prepare_vehicle_import` | Before aliyah, check whether your car can be imported | Olim (incl. EO, KC, former A/1) importing one car or motorcycle | customs: customs_prepare_vehicle_import | nbn, shivat_zion | unverified: single source except the licence condition | car_plan |
| `customs_release_imported_vehicle` | Release, inspect and register your imported car | Olim importing a car, within 3 years of aliyah | customs: customs_release_imported_vehicle; transport: transport_imported_car_licensing | nbn, shivat_zion | unverified: the documents, standardization check and temporary registration come from one NBN page; EV tax (C2) | car_plan |
| `customs_buy_car_with_oleh_benefit` | Buy a new car in Israel with the oleh tax reduction (optional) | Olim eligible for customs benefits whose foreign licence was issued 3+ months before aliyah, within 3 years | customs: customs_buy_car_with_oleh_benefit | nbn, shivat_zion | unverified: no official source for the 50%/83% rates; EV conflict (C2) | car_plan, has_foreign_license |

### education

| Task id | Title | Applies to | From | Best sources | Expected verification | Questions |
|---|---|---|---|---|---|---|
| `edu_register_children_school` | Register your children with the municipality's education department within 30 days | Olim, EO and KC with children aged 3-17 (age reached by 31 December of the school year) | education: edu_register_children_school | knesset, kol_zchut, tel_aviv_muni, nbn | unverified: the 30-day deadline is in the law only (no second publisher repeats it) | children |
| `edu_register_next_year` | Register for next school year in the winter registration season | Children who will be 3 to 6 (kindergarten or grade 1) by 31 December of the next school year | education: edu_register_next_year | gov_education, kol_zchut, tel_aviv_muni | unverified: the 2027 dates are in a booklet whose text could not be extracted; secondary-school dates single source | children |
| `edu_ask_register_turning_3` | Ask your city's education department how to register your child for next year | Children who turn 3 only in the coming school year, when the family arrives after the winter season (owner decision 2026-12-24) | education: edu_ask_register_turning_3 | knesset, kol_zchut, gov_education | unverified: no source says how or by when; no date shown | children, arrival_date |
| `edu_hebrew_support_school` | Check that your child gets oleh Hebrew hours and support at school | Oleh and EO pupils aged 3-17 within that year's eligibility window; notes on the school sal klita fee, Meitzav and bagrut accommodations | education: edu_hebrew_support_school, edu_sal_klita_school (note), edu_meitzav_adjustments (note), edu_bagrut_accommodations (note) | gov_education, kol_zchut, nbn | unverified: windows change each year and only the 2025/26 circular states them (Kol Zchut one year behind, C2) | children, aliyah_basis |
| `edu_special_needs_oleh` | Special education for a child diagnosed before aliyah | Oleh children with a diagnosis or special-education placement abroad | education: edu_special_needs_oleh | gov_education | unverified: single source (MoE circular) | child_special_needs, children |
| `moia_ulpan` | Register for a free ulpan within 18 months | Olim aged 17+ | aliyah-ministry: moia_ulpan | kol_zchut, nbn, gov_aliyah | unverified: the 10-year window (owner decision C1.5, MOIA-10 settled) rests on Ministry of Aliyah pages only; single-source details | birth_year |
| `moia_private_ulpan_voucher` | Get a voucher for private Hebrew study (optional) | Olim aged 17+ within 10 years of status | aliyah-ministry: moia_private_ulpan_voucher | kol_zchut, nbn | unverified: Kol Zchut and NBN conflict on hours, payments and copay; EO/KC not stated (age, 10-year window and prior approval confirmed by the MoIA Hebrew guide, gov.il pass 3) | birth_year |
| `moia_student_authority` | Apply to the Student Authority for tuition funding (incl. Mechinat Olim) | Olim, children of olim, EO and KC starting studies within 36 months of status (army/national service not counted); BA/mechina before 27, MA before 30 | aliyah-ministry: moia_student_authority; education: moia_student_authority (additions), edu_mechinat_olim (note), edu_psychometric_olim (note) | kol_zchut, nbn | unverified: no official source (gov.il Student Authority pages unfetchable); deadlines and documents Kol Zchut only | work_situation, birth_year |

## Documents

Israeli-issued documents (forms, certificates) need no apostille or translation, but the document
schema requires `apostille_needed` and `translation_needed` as booleans backed by sources, and no
source states "not needed" for an Israeli form. Unless the schema allows "not applicable" (owner
decision, see questions.md), these documents cannot reach `source_checked` whatever their other
sources say; this is marked "n/a rule" below.

| Document id | Name | Used by | From | Best sources | Expected verification |
|---|---|---|---|---|---|
| `doc_teudat_oleh` | Teudat Oleh / Teudat Zakaut (MoIA certificate) | moia_open_file, health_*, banking_open_account, tax_credit_points_employee, housing_arnona_oleh_discount, customs_*, transport_convert_license, army_lone_soldier_recognition | status-ids, aliyah-ministry, banking | nbn, gov_aliyah, boi | unverified: Teudat Zakaut for EO/KC NBN only; wording note (airport vs branch confirmed by the MoIA Hebrew guide; BANK-1 resolved, law wins) |
| `doc_temporary_teudat_zehut` | Temporary Teudat Zehut (airport, 3 months) | biometric_teudat_zehut, receive_arrival_documents | status-ids | kol_zchut, nbn | unverified: who gets none at the airport is NBN only (validity: Population Authority page; ID-10 resolved, newer wins) |
| `doc_teudat_zehut_sefach` | Biometric Teudat Zehut with address appendix (sefach) | edu_register_children_school, housing_arnona_*, customs_*, army_tzav_rishon_after_aliyah | status-ids, education, housing-municipal | knesset, kol_zchut, nbn | unverified: how to obtain is the unverified biometric task; n/a rule |
| `doc_teudat_maavar` | Teudat maavar (Israeli travel document, first year) | teudat_maavar_first | status-ids | gov_population, kol_zchut, nbn | unverified: fee unknown; n/a rule |
| `doc_exit_approval` | Exit approval (ishur yetzia) for the foreign passport | travel_first_three_months | status-ids | gov_population, nbn | unverified: temporary-relief end date (C2); n/a rule |
| `doc_foreign_birth_certificate` | Foreign birth certificate (with both parents' names), apostilled | change_status_in_israel, biometric_teudat_zehut, register_child_born_abroad | status-ids | kol_zchut, nbn, jewish_agency | unverified: translation depends on the procedure, each rule from one publisher; Jewish Agency route not stated (C1.4: translation_needed = depends) |
| `doc_foreign_marriage_certificate` | Foreign marriage (divorce, death) certificate, apostilled, with notarised Hebrew translation | register_foreign_marriage, biometric_teudat_zehut, moia_sal_klita | status-ids | gov_population, kol_zchut, nbn | source_checked: from the civil authority, apostille (or consulate), notarised Hebrew translation unless in Hebrew/Arabic, all in PIBA procedure 2.11.0001 + Kol Zchut |
| `doc_law_of_return_proof` | Proof of eligibility under the Law of Return (proof of Judaism or family link) | change_status_in_israel, biometric_teudat_zehut | status-ids | jewish_agency, nbn | unverified: which documents count is not listed; ID-5 (widows) open; translation rule single publisher (C1.4: translation_needed = depends) |
| `doc_police_background_check` | Police background check (e.g. FBI for US citizens over 14) | change_status_in_israel, biometric_teudat_zehut | status-ids | nbn, jewish_agency | unverified: organizations only; EO/KC exemption NBN only |
| `doc_note_of_future_bank_account` | "Note of Future Bank Account" airport form, stamped by the bank | banking_open_account, moia_open_file | aliyah-ministry, banking | nbn, gov_aliyah | unverified: NBN + English MoIA booklet only; n/a rule |
| `doc_health_fund_registration_form` | Health fund registration form (copy) or online confirmation | health_register_fund, health_activate_membership | health | btl, kol_zchut, nbn | unverified: n/a rule |
| `doc_proof_of_dmei_kiyum` | Proof of dmei kiyum from MoIA | btl_health_exemption_extension | bituach-leumi, health | btl, kol_zchut | unverified: how MoIA issues it not described; n/a rule |
| `doc_btl_form_6101` | BTL form 6101 (multi-year report: not working / self-employed) | btl_report_not_working, btl_open_self_employed_file | bituach-leumi | btl, kol_zchut | unverified: n/a rule |
| `doc_btl_form_5025` | BTL form 5025 (personal child-allowance claim) | btl_child_allowance_check | bituach-leumi | btl, nbn | unverified: n/a rule |
| `doc_tax_form_101` | Form 101 (employee tax card) | tax_credit_points_employee | tax | kol_zchut | unverified: single source; n/a rule |
| `doc_tax_form_116ain` | Form 116ע (in-year claim of the 2026 exemption) | tax_2026_israeli_income_exemption | tax | gov_tax | unverified: circular only; form not seen; n/a rule |
| `doc_tax_form_2402` | Form 2402 (oleh declaration for a foreign-currency deposit) | tax_fx_deposit_declaration | tax | gov_tax, kol_zchut | unverified: n/a rule (otherwise law + Kol Zchut) |
| `doc_border_crossing_record` | Population Authority record of entries and exits (בירור פרטים על נוסע) | tax_2026_israeli_income_exemption, army_check_service_obligation, moia_open_file | tax, army, aliyah-ministry | gov_tax, nbn | unverified: how to obtain it is not in any fetched source (TODO) |
| `doc_lease_or_purchase_contract` | Lease (at least 12 months) or purchase contract | housing_arnona_*, housing_water_account, edu_register_children_school | housing-municipal, education | tel_aviv_muni, kol_zchut, nbn | unverified: lease length per municipality; n/a rule |
| `doc_previous_authority_arnona_letter` | Letter from your previous local authority about an oleh arnona discount | housing_arnona_oleh_discount | housing-municipal | kol_zchut, tel_aviv_muni | unverified: how other authorities issue it not described; n/a rule |
| `doc_foreign_driving_license_history` | Valid foreign driving licence and a driving-history record (e.g. DMV) | transport_convert_license, customs_buy_car_with_oleh_benefit | transport, customs | kol_zchut, nbn | unverified: apostille not stated; combining licences NBN only (translation_needed = depends, two publishers, C1.4; TRANSPORT-5 resolved, newer wins) |
| `doc_vehicle_import_documents` | Vehicle import papers (CoC or title + CARFAX, invoice, foreign registration, service letter) | customs_prepare_vehicle_import, customs_release_imported_vehicle | customs, transport | nbn | unverified: single source; apostille/translation not stated |
| `doc_customs_postal_exemption_form` | Customs exemption request for a postal package | customs_release_household_shipment | customs | nbn | unverified: single source; form not fetched |
| `doc_foreign_degree_verified_copies` | Foreign diplomas and transcripts, verified copies | work_degree_evaluation, work_license_*, moia_student_authority | work, education | nbn, gov_education, knesset, israel_bar | unverified: verification and translation rules differ per authority, mostly single source; translation conflicts C1, C2 |
| `doc_foreign_license_good_standing` | Foreign professional licence and certificate of good standing | work_license_physician, nurse, psychologist, lawyer, cpa | work | nbn, israel_bar | unverified: "sent directly by the board" NBN only |
| `doc_professional_experience_letters` | Employer letters proving professional experience | work_license_nurse, lawyer, cpa, engineer_architect, work_teaching_license, work_teacher_seniority_recognition | work | nbn, gov_health, gov_education | unverified: translation required only by MoE; per-authority rules single source |
| `doc_teaching_certificate_and_transcript` | Teaching certificate and the transcript of your teaching studies | work_teaching_license | teacher-licensing | gov_education, shivat_zion, nbn | unverified (C2 draft): translation conflict C1; apostille not stated; equivalence letter MoE only |
| `doc_school_records_abroad` | School reports and grades from abroad | edu_register_children_school | education | tel_aviv_muni | unverified: Tel Aviv only; no apostille/translation rule found |
| `doc_special_education_assessments` | Special-education assessments from abroad (Hebrew/English or notarised translation) | edu_special_needs_oleh | education | gov_education | unverified: single source |
| `doc_tzav_rishon_medical_questionnaire` | Tzav rishon medical questionnaire (part 2 by your family doctor) | army_tzav_rishon_after_aliyah | army | idf, nbn | unverified: return timing (C5); n/a rule |
| `doc_religious_exemption_declaration` | Religious-grounds declaration and the IDF exemption letter (ptor) | army_religious_exemption_women, army_sherut_leumi_option | army | knesset, nbn | unverified: how to obtain NBN only; fee conflict (C6); n/a rule |
| `doc_source_of_funds_documents` | Source-of-funds documents for transfers from abroad | banking_transfer_funds_from_abroad | banking | nbn | unverified: NBN only (the law only says banks must ask) |

## Not built in v1

### Returning residents (future work, owner decision)

No tasks and no years-abroad question. Recorded differences, from the notes:

| Candidate or note | From | Difference from olim |
|---|---|---|
| `btl_returning_resident_residency` | bituach-leumi | BTL decides residency (online in the 30 days before return, or form 628 after); health waiting period up to 6 months, which can be bought out (NIS 16,860 in 2026). |
| `health_returning_resident_waiting` | health | Same waiting period from the health side: 1 month per absence year (182 days abroad), minimum 2, maximum 6; exemptions for minors, discharged soldiers. |
| `btl_returning_resident_children_allowance` | bituach-leumi | Child allowance claimed through MoIA; 2 vs 5 years abroad conflict (BTL vs Kol Zchut). |
| Status definition | status-ids F8, aliyah-ministry | MoIA: citizen 17+, 2+ years abroad (3 for scientists/entrepreneurs), 4-month visit limit; 24 months of assistance; shortened MoIA track for 5+ years abroad. |
| Customs | customs | 2 shipments within 9 months (not 3 in 3 years); deposit at entry; car under 48 months old within 9 months. |
| Tax | tax | Veteran returning residents (10+ years abroad) share the 10-year foreign-income exemption and the 2026-2030 Israeli-income exemption (with a MoIA certificate); 6+ years abroad get a 5-year exemption on some income. |
| Housing | housing-municipal | Excluded from the oleh arnona discount. |
| Education | education | Returning-resident pupils: 1 weekly Hebrew hour, not automatic. |
| Work | work | MoIA prep courses within 2 years and no voucher; MoIA degree-evaluation unit does not serve them. |
| Banking | banking | No Teudat Oleh 30-day ID rule; otherwise no difference found. |

### Dropped or folded candidates

| Candidate | From | Reason |
|---|---|---|
| `status_categories` | status-ids | Reference for the `aliyah_basis` options, not a step. |
| `btl_register_kupat_cholim` | bituach-leumi | Merged into `health_register_fund`. |
| `btl_contribution_exemption_first_year`, `health_tax_exemption_extension` | bituach-leumi, health | Merged into `btl_health_exemption_extension`; the automatic exemption itself is a note. |
| `health_choose_fund` | health | Informational; folded into `health_register_fund` as a note. |
| `health_switch_fund` | health | Informational, not a first-year step; the 14-day correction is NBN only. Low priority. |
| `moia_crisis_grant` | aliyah-ministry | Sensitive, decided case by case by MoIA staff, no questionnaire trigger; low priority. |
| `moia_business_support` | aliyah-ministry | Kol Zchut says the MoIA business-consulting rights ended (April 2026); NBN disagrees. The notes say not to publish without an official source. Built in H2 as an unverified draft with the doubt shown (h2/business-help.md; owner question 7). |
| `btl_unemployment_eligibility` | bituach-leumi | Informational: no olim-specific rule, relevant only after a job loss. Folded as a note into `moia_dmei_kiyum` and `btl_income_support_after_first_year`. Replaced in H2 by `btl_unemployment_benefit` (h2/unemployment.md); the income-support note now points to it. |
| `btl_disability_olim` | bituach-leumi | Low priority, every fact single source, and it would need a sensitive health question. Built in H3 as an unverified information step for every adult oleh (h3/disability.md; owner question 1). |
| `btl_notify_travel_abroad` | bituach-leumi | General reminder, not olim-specific; the 1-month rule is NBN advice. Folded as notes into `moia_sal_klita`, `btl_child_allowance_check`, `btl_special_old_age_benefit`. |
| `btl_birth_grant_after_aliyah` | bituach-leumi | Not olim-specific; paid automatically for births in Israel; would need a pregnancy question. Covered in H3 by the "whenever" step `family_new_baby_israel` (h3/pregnancy-birth.md). |
| `transport_foreign_license_driving_window` | transport | Merged into `transport_convert_license` (its deadline). |
| `transport_imported_car_licensing` | transport | Merged into `customs_release_imported_vehicle`. |
| `edu_sal_klita_school` | education | Paid automatically through the school; amounts stale. Note in `edu_hebrew_support_school`. |
| `edu_meitzav_adjustments` | education | The notes say fold it; note in `edu_hebrew_support_school`. |
| `edu_bagrut_accommodations` | education | Applied automatically once the Examinations Division records the pupil; note in `edu_hebrew_support_school`. |
| `edu_mechinat_olim` | education | Funded and run through the Student Authority; note in `moia_student_authority`. |
| `edu_psychometric_olim` | education | Not an olim bureaucratic step (university admission); single publisher (NITE). Note in `moia_student_authority`. |
| Reserve duty | army | No fetched source on how reserve duty applies to olim. |
| `housing_gas_supply` | housing-municipal | No step described by any source; note in `housing_arnona_register_payer` (move-in). |
| `housing_public_housing_olim` | housing-municipal | Low volume, single publisher, would need extra questions (old-age allowance, income supplement). |
| `housing_municipal_olim_department` | housing-municipal | Recommendation only; no registration step. |
| `banking_fee_track` | banking | Optional; the notes suggest a note in `banking_open_account`. |
| `pension_find_old_savings` | banking | Low priority, single publisher, no tie to olim in the sources. |
| Foreign pensions transfer; US FBAR/FATCA | banking | No step in any fetched source; FATCA/FBAR is a pointer note in `banking_open_account` (shown when `us_person` = yes). |

## Coverage by topic

| Notes file | Candidates | Built (own id) | Merged into another task | Folded as a note | Dropped | Returning residents |
|---|---|---|---|---|---|---|
| status-ids.md | 12 (incl. 1 reference) | 11 | 0 | 0 | 1 | (future-work section) |
| aliyah-ministry.md | 11 | 9 | 0 | 0 | 2 | (future-work section) |
| bituach-leumi.md | 14 | 6 (+ shares `btl_health_exemption_extension`) | 2 | 2 | 2 | 2 |
| health.md | 8 | 4 | 1 | 1 | 1 | 1 |
| tax.md | 8 | 8 | 0 | 0 | 0 | (future-work section) |
| customs.md | 7 | 7 | 0 | 0 | 0 | (future-work section) |
| transport.md | 3 | 1 | 2 | 0 | 0 | 0 |
| education.md | 11 | 5 (+ shares `moia_student_authority`) | 1 | 5 | 0 | (future-work section) |
| army.md | 9 (incl. reserve duty) | 7 | 0 | 1 | 1 | (future-work section) |
| housing-municipal.md | 8 | 5 | 0 | 1 | 2 | (future-work section) |
| banking.md | 6 | 4 | 0 | 1 | 1 | (future-work section) |
| work.md | 12 | 12 | 0 | 0 | 0 | (future-work section) |
| h2/employee-rights.md (H2) | 2 | 2 | 0 | 0 | 0 | none |
| h2/unemployment.md (H2) | 1 | 1 (replaces the folded `btl_unemployment_eligibility`) | 0 | 0 | 0 | none |
| h2/us-tax.md (H2) | 1 | 1 | 0 | 0 | 0 | none |
| h2/business-help.md (H2) | 1 | 1 (the dropped `moia_business_support`, built as an unverified draft) | 0 | 0 | 0 | none |
| h2/investments-abroad.md (H2) | 1 | 1 | 0 | 0 | 0 | none |
| h3/pregnancy-birth.md (H3) | 2 | 2 (`family_new_baby_israel` covers the dropped `btl_birth_grant_after_aliyah`) | 0 | 0 | 0 | none |
| h3/jewish-status.md (H3) | 1 | 1 | 0 | 0 | 0 | none |
| h3/marriage.md (H3) | 1 | 1 | 0 | 0 | 0 | none |
| h3/tipat-chalav.md (H3) | 2 | 2 | 0 | 0 | 0 | none |
| h3/disability.md (H3) | 2 | 2 (the dropped `btl_disability_olim`, built as an unverified draft) | 0 | 0 | 0 | none |

Tasks per category and expected verification (C1 counts; later batches, such as H1, H2 and H3, are in the area tables above):

| Category | Tasks | source_checked | unverified |
|---|---|---|---|
| id-docs | 8 | 0 | 8 |
| health | 4 | 1 | 3 |
| tax | 8 | 0 | 8 |
| housing | 7 | 1 | 6 |
| banking | 3 | 1 | 2 |
| benefits | 6 | 1 | 5 |
| army | 7 | 0 | 7 |
| work | 17 | 2 | 15 |
| family | 5 | 0 | 5 |
| transport (incl. 7 customs) | 8 | 0 | 8 |
| education | 7 | 0 | 7 |
| **Total** | **80** | **6** | **74** |

Main reasons tasks stay unverified: the gov.il page that would give the official Hebrew source
is unfetchable (most MoIA, PIBA service, customs, Student Authority and MoH items; see
`docs/gov-il-pages.md`); steps that rest on NBN or Kol Zchut alone; open conflicts listed in each
notes file. Customs has no law or official source at all.
