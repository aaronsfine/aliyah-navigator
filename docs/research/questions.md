# Questions the C1 rules need

Consolidated from the "Questions needed" sections of every notes file in this folder, for the task
list in `docs/content-inventory.md`. Types are the ones `schema/question.schema.json` allows
(`single`, `multi`, `boolean`, `date`, `year`, `year_list`). A skipped optional answer is `null`;
a "Not sure" option has `unknown: true`. In both cases the engine shows the dependent tasks as
"might apply", and rules never test for them.

Aim: the smallest set that changes which tasks are selected. A proposal that would only change a
sentence inside a task is folded into that task's text (see "Proposals not adopted" below).

## Final list

19 questions: 4 existing unchanged, 2 existing with revised options (`aliyah_basis`,
`shipping`), and 13 new, one of which (`marital_status`) replaces `has_partner`.

| # | Id | Status | Type |
|---|---|---|---|
| 1 | `arrival_date` | existing, unchanged | date |
| 2 | `aliyah_basis` | existing, options replaced | single |
| 3 | `status_in_israel` | new | boolean |
| 4 | `birth_year` | existing, unchanged | year (`age`) |
| 5 | `sex` | new | single |
| 6 | `marital_status` | new, replaces `has_partner` | single |
| 7 | `children` | existing, unchanged | year_list (`children_ages`) |
| 8 | `child_special_needs` | new | single |
| 9 | `work_situation` | existing, unchanged | multi |
| 10 | `regulated_profession` | new | multi |
| 11 | `has_foreign_degree` | new | single |
| 12 | `housing_situation` | new | single |
| 13 | `home_purchase` | new | single |
| 14 | `has_foreign_income_or_assets` | new | single |
| 15 | `us_person` | new | single |
| 16 | `shipping` | existing, options revised (vehicle removed) | single |
| 17 | `car_plan` | new | single |
| 18 | `has_foreign_license` | new | boolean |
| 19 | `parents_in_israel` | new | single |


### 1. `arrival_date` (existing, unchanged)
date, required, not sensitive, allow_unknown. Every timed task. No change.

### 2. `aliyah_basis` (existing; replace the TODO options)
- Type: single, required, not sensitive.
- Options, from status-ids.md (status_categories F1-F7):
  - `oleh`: "Oleh under the Law of Return": a Jew, or a child, grandchild or spouse of a Jew (or
    spouse of a Jew's child or grandchild) under section 4A. Includes an adult child (18+) making
    aliyah with or within a year of the parents ("ben oleh"), and a former A/1 holder who now
    makes aliyah. Sources: Law of Return ss. 1-4A, 4B (status-ids S1); NBN S28 (ben oleh).
  - `ezrach_oleh`: "Israeli citizen born abroad (ezrach oleh)": born abroad to a parent who was an
    Israeli citizen at the birth, not living in Israel before. Sources: Citizenship Law s.4(a)(2)
    (S2), NBN S26.
  - `katin_chozer`: "Returning minor (katin chozer)": an Israeli citizen who left Israel with a
    parent before 14 and returns, usually after 17. Source: NBN S25 (MoIA definitions page
    unfetchable).
  - `unsure`: "Not sure", `unknown: true`.
- Help text should say that the Ministry of Aliyah decides the status for benefits, and that
  citizenship and benefit status can differ (status-ids F13).
- Used by: nearly every task; in particular receive_arrival_documents, arli_citizenship_declaration,
  travel_first_three_months, teudat_maavar_first, israeli_passport_after_first_year,
  register_foreign_marriage, register_child_born_abroad, moia_open_file, moia_sal_klita,
  housing_rent_assistance_olim, housing_arnona_oleh_discount, housing_mortgage_eligibility_certificate,
  tax_* (EO/KC coverage), health_register_fund, banking_open_account, customs_extend_eligibility,
  transport_convert_license, army_check_service_obligation, edu_hebrew_support_school.
- Why: the status decides citizenship (ARLI, travel documents only for Law of Return olim), the
  documents received (Teudat Oleh vs Zakaut), the arnona discount (not KC), the tax benefits
  (EO/KC unclear) and the basket.
- Absorption basket: **derived from status, no question** (owner decision). The sources tie the
  basket to oleh, EO and KC (aliyah-ministry S1, S18, S21; the Absorption Basket Law s.2 leaves
  eligibility to the ministry's procedures, tax S25). The prior-stay condition (at most 24 months
  in Israel in the 3 years before status; KC 4 months a year) becomes a note in `moia_sal_klita`
  ("if you lived in Israel before aliyah, check with your absorption counsellor"). A "Not sure"
  status answer makes the basket task "might apply".
- Not offered in v1: `returning_resident` (out of scope) and `a1_temporary_resident` (not yet an
  oleh). Owner decision: either leave them out, or add them as values that select no tasks and show
  a "not covered yet" message.
- Not split: `oleh_jewish` / `oleh_family_member`. No topic found a rule difference.

### 3. `status_in_israel` (new)
- Type: boolean, optional, not sensitive.
- Text: "Will you receive (or did you receive) oleh status while already in Israel, for example
  after a tourist stay or an A/1 visa, instead of on arrival?"
- Used by: change_status_in_israel (applies only if true), receive_arrival_documents (only if
  false), moia_open_file (certificate issued at the branch), moia_sal_klita (no airport payment;
  claim at the branch within 12 months), health_register_fund (registers once MoIA issues the
  Teudat Oleh), btl_child_allowance_check (must file a claim).
- Why: replaces `aliyah_from_within_israel` (status-ids), `status_obtained_in_israel`
  (aliyah-ministry) and the `former_a1` option of `aliyah_basis` (status-ids, customs, health):
  all three describe the same route. It selects two tasks and changes deadlines in two more.

### 4. `birth_year` (existing, unchanged)
year, optional, sensitive, `age_var: age`. Used by every age threshold below.

### 5. `sex` (new)
- Type: single, optional, sensitive. Options: `female`, `male`. (A skipped answer shows the
  dependent tasks as "might apply" and the text gives both rules.)
- Used by: btl_special_old_age_benefit (men over 62 at arrival; women over their retirement age),
  army_check_service_obligation, army_tzav_rishon_after_aliyah (married women are not drafted),
  army_religious_exemption_women (women only), army_notify_marriage_or_parenthood,
  btl_report_not_working (non-working wife exemption), work_pension_employee (women 20, men 21).
- Why: proposed by bituach-leumi.md and army.md; the age thresholds and draft rules differ by sex
  in law (National Insurance Law Table A1; Defence Service Law ss. 13, 15, 16, 39, 40).

### 6. `marital_status` (new; replaces `has_partner`)
- Type: single, optional, sensitive. Options: `married`, `partner_not_married`, `no_partner`.
- Used by: army_check_service_obligation, army_tzav_rishon_after_aliyah,
  army_notify_marriage_or_parenthood, army_religious_exemption_women (married women already exempt),
  register_foreign_marriage (EO/KC who are married), btl_report_not_working (spouse exemption
  note), moia_sal_klita (couple rate note), banking_open_account (joint account note).
- Why: the law and the IDF speak of **marriage** (army.md), and `has_partner` also covers unmarried
  partners. Rules that used `has_partner` become `marital_status` in [married, partner_not_married].
  Owner decision: replace `has_partner` (proposed) or keep both.
- Family status for the army counts on the enlistment day; the army tasks say so.

### 7. `children` (existing, unchanged)
year_list, optional, sensitive, `age_var: children_ages`. Used by child_teudat_zehut_at_16,
register_child_born_abroad, btl_child_allowance_check, edu_daycare_subsidy_olim,
edu_register_children_school, edu_register_next_year, edu_hebrew_support_school,
edu_special_needs_oleh, army_child_approaching_draft_age, army_* (parents), moia_sal_klita (rates).

### 8. `child_special_needs` (new)
- Type: single, optional, sensitive. Options: `yes`, `no`, `unsure` ("Not sure", `unknown: true`).
- Text: "Does any of your children have a diagnosis or a special-education placement from abroad?"
- show_if: `children` has at least one entry.
- Used by: edu_special_needs_oleh.
- Why: the only trigger for a real step (asking the local authority for a placement committee,
  possibly before aliyah; education.md, MoE circular S10). Proposed by education.md.

### 9. `work_situation` (existing, unchanged)
multi, optional, sensitive; options employee, self_employed, retired, student, not_working.
- `student` replaces the proposed `plans_to_study` (aliyah-ministry, education): it drives
  moia_student_authority.
- Used by: tax_credit_points_employee, tax_2026_israeli_income_exemption, tax_open_business_file,
  tax_annual_return_self_employed, btl_report_not_working, btl_us_social_security_exemption,
  btl_open_self_employed_file, btl_health_exemption_extension, btl_income_support_after_first_year,
  moia_dmei_kiyum, moia_employment_center, moia_vocational_voucher, work_pension_employee,
  work_pension_self_employed, moia_student_authority.

### 10. `regulated_profession` (new)
- Type: multi, optional, not sensitive.
- Text: "Do you work in a profession that needs an Israeli licence? Select all that apply."
- Options: `physician`, `dentist`, `pharmacist`, `nurse`, `allied_health` (OT, physiotherapy,
  speech therapy, dietitian and other Ministry of Health professions), `psychologist`,
  `social_worker`, `lawyer`, `accountant`, `engineer_or_architect`, `teacher`, `veterinarian`,
  `other_regulated`, `none` (exclusive).
- Used by: work_license_physician, work_license_nurse, work_license_allied_health (dentist,
  pharmacist, allied_health), work_license_psychologist, work_license_social_worker,
  work_license_lawyer, work_license_engineer_architect, work_license_cpa, work_teaching_license,
  moia_licensing_exam_prep (physician, dentist, pharmacist, veterinarian, accountant, lawyer),
  moia_license_docs_refund (any except none).
- Why: proposed by work.md; each licensing authority has its own task. Engineer and architect are
  merged because one registrar and one task cover both (work.md S35, S36).

### 11. `has_foreign_degree` (new)
- Type: single, optional, not sensitive. Options: `yes`, `no`, `unsure` (`unknown: true`).
- Used by: work_degree_evaluation.
- Why: proposed by work.md; the evaluation is a real application (MoIA or MoE by aliyah date).

### 12. `housing_situation` (new)
- Type: single, optional, not sensitive.
- Options: `renting`, `own_home` (owns or is buying a home in Israel to live in),
  `absorption_center`, `with_family_or_other`, `unsure` (`unknown: true`).
- Used by: housing_rent_assistance_olim (renting), housing_arnona_register_payer,
  housing_arnona_oleh_discount, housing_water_account, housing_electricity_account (renting or
  own_home).
- Why: proposed by aliyah-ministry.md and housing-municipal.md. Rent aid excludes absorption-centre
  and public-housing residents; arnona and utilities apply only to the holder of a home.

### 13. `home_purchase` (new)
- Type: single, optional, not sensitive.
- Options: `bought` (bought a home in Israel from 1 year before aliyah onward), `plan_to_buy`,
  `no`, `unsure` (`unknown: true`).
- Used by: tax_purchase_tax_oleh (bought or plan_to_buy), housing_mortgage_eligibility_certificate
  (plan_to_buy).
- Why: proposed by tax.md and housing-municipal.md. Different from `housing_situation`: someone
  renting now may plan to buy within the 7-year (purchase tax) or 15-year (mortgage) window.

### 14. `has_foreign_income_or_assets` (new)
- Type: single, optional, sensitive (financial). Options: `yes`, `no`, `unsure` (`unknown: true`).
- Text: "Do you, your spouse or your minor children have income, bank accounts, investments,
  pensions, property, companies or trusts outside Israel?"
- Used by: tax_foreign_income_reporting, tax_fx_deposit_declaration,
  banking_transfer_funds_from_abroad.
- Why: proposed by tax.md (reporting duty from 2026) and reused by banking.md. The follow-up
  `foreign_assets_large` is not adopted (it only changes "must file" to "may have to file").

### 15. `us_person` (new)
- Type: single, optional, sensitive (citizenship). Options: `yes`, `no`, `unsure` (`unknown: true`).
- Text: "Are you a US citizen or US tax resident?"
- Used by: btl_us_social_security_exemption (task selection: the exemption covers only olim from
  a country in Table 16-1, currently only the US), banking_open_account (W-9/SSN and FBAR note).
- Why: replaces `aliyah_from_country` + `pays_foreign_social_security` (bituach-leumi.md) and
  `us_person` (banking.md). Whether the person pays US social security on their work income is
  explained in the task text instead of asked.

### 16. `shipping` (existing; options revised)
- Type: change from multi to single, optional, not sensitive. Options: `household_goods`
  ("Shipping household goods"), `none`, `unsure` (`unknown: true`).
- The `vehicle` option moves to `car_plan`, which also covers buying a car in Israel.
- Used by: customs_plan_household_shipment, customs_check_file_open,
  customs_release_household_shipment, customs_extend_eligibility.
- Owner decision: revise as above, or keep `shipping` (multi) and add `car_plan` alongside.

### 17. `car_plan` (new)
- Type: single, optional, not sensitive. Options: `import_car` (bring a car or motorcycle from
  abroad), `buy_new_in_israel` (buy a new car with the oleh benefit), `no_car`, `unsure`
  (`unknown: true`).
- Used by: customs_prepare_vehicle_import, customs_release_imported_vehicle (import_car),
  customs_buy_car_with_oleh_benefit (buy_new_in_israel), customs_check_file_open,
  customs_extend_eligibility (either).
- Why: proposed by customs.md; `shipping: vehicle` could not select the buy-in-Israel task.

### 18. `has_foreign_license` (new)
- Type: boolean, optional, not sensitive.
- Text: "Do you have a valid driving licence from another country?"
- Used by: transport_convert_license, customs_buy_car_with_oleh_benefit (the benefit needs a
  foreign licence issued 3+ months before aliyah, stated in the task text).
- Why: proposed by transport.md (and `foreign_license_3_months` by customs.md). The years-held tiers
  (no test / control test / theory + control test) and the licence classes only change steps
  inside the task, so they are written as text, not asked.

### 19. `parents_in_israel` (new)
- Type: single, optional, not sensitive. Options: `yes`, `no`, `unsure` (`unknown: true`).
- Text: "Do your parents live in Israel?"
- show_if: `birth_year` answered and age under 28 at arrival, or `birth_year` skipped.
- Used by: army_lone_soldier_recognition.
- Why: proposed by army.md. Lone-soldier recognition and the MoIA grant depend on it.

## Added by the owner's decisions of 2026-12-13 (D2)

Six optional, sensitive questions, each with help text that says what it is used for (H2 and H3
decisions in `docs/blockers.md`, Resolved), and one new option:

- `marriage_plans` (single: yes / no / not sure; shown to those not married): gates
  `family_marry_in_israel` and `family_prove_jewish_status`. No question about religion.
- `expecting_baby` (single: yes / no / not sure): gates `family_new_baby_israel` and, with the
  citizenships, `family_register_baby_us_canada`.
- `has_disability` (single: yes / no / not sure): gates `btl_disability_olim`.
- `multiple_income_sources` (single: yes / no / not sure; shown to employees): gates
  `tax_coordination`.
- `employer_location` (single: Israeli / foreign / both; shown to employees): a note in
  `btl_unemployment_benefit` for foreign-employer work.
- `other_citizenships` (multi: US / Canada / another / none): the US tax steps (with `us_person`,
  unless that is "no") and `family_register_baby_us_canada`.
- `work_situation` gains `planning_self_employed`, shown `moia_business_support`.
- `child_special_needs`: text widened to disability; its help names both uses (the placement
  committee step and `btl_disabled_child_allowance`).

## Proposals not adopted

| Proposed id | From | Decision |
|---|---|---|
| `health_fund` | health | Not asked: no task's selection depends on it. Only the shaban waiver window differs per fund (Clalit and Maccabi 1 year from aliyah; Meuhedet 90 days from joining the fund; Leumit none in its regulations). The task shows the earliest window for everyone (join within 90 days) and lists each fund's rule as text. Owner decision: confirm, or add `health_fund` (single: clalit, maccabi, meuhedet, leumit, not_chosen, `unsure` unknown) to put the fund's own deadline on the checklist. |
| `aliyah_from_within_israel`, `status_obtained_in_israel`, `former_a1` option | status-ids, aliyah-ministry, health, customs | Merged into `status_in_israel`. |
| `partner_aliyah_basis`, `partner_status` | status-ids, aliyah-ministry | Folded: mishpachat olim, split aliyah and a spouse who is an Israeli or veteran oleh change the basket rate and rent-aid automation, written as notes in moia_sal_klita and housing_rent_assistance_olim. |
| `foreign_citizenship_at_risk` | status-ids | Folded: arli_citizenship_declaration is shown to all adult `oleh` users as an optional decision. Avoids a sensitive question. |
| `married_abroad_unregistered`, `children_born_abroad_unregistered` | status-ids | Folded: the tasks apply to EO/KC who are married or have children, and the text says to skip if already registered. |
| `plans_travel_first_year` | status-ids | Folded: the travel tasks are optional for all `oleh` users. |
| `prior_stay_in_israel`, `prior_months_in_israel_3y`, `years_in_israel_last_12`, `prior_long_stay_israel` | aliyah-ministry, status-ids, army | Folded as notes (basket prior-stay rule; IDF age of arrival). No years-abroad or years-in-Israel question, per the owner's decision. |
| `years_abroad`, `years_abroad_since_leaving` | bituach-leumi, health | Returning residents only; out of scope. |
| `receives_dmei_kiyum` | bituach-leumi, health | Folded: btl_health_exemption_extension uses the same condition as moia_dmei_kiyum and anchors on it. |
| `aliyah_from_country`, `pays_foreign_social_security` | bituach-leumi | Replaced by `us_person`. |
| `employer_location` | bituach-leumi | Folded: self-paid contributions for a foreign employer are a note (unemployment note; single source). |
| `partner_works` | bituach-leumi | Folded: note in btl_report_not_working. |
| `has_disability` | bituach-leumi | Its task (btl_disability_olim) is not built in v1. |
| `has_ongoing_medical_needs` | health | Folded: health_bring_medications is advice for everyone; avoids a health-data question. |
| `hebrew_level` | aliyah-ministry | Folded: the Hebrew condition is text in moia_vocational_voucher. |
| `plans_to_study` | aliyah-ministry, education | Replaced by `work_situation` = student. |
| `receives_nii_income_support` | aliyah-ministry | Folded: the 24-month ulpan window is a note in moia_ulpan. |
| `in_ulpan_or_job_seeker` | education | Folded: it changes only the subsidy grade, a note in edu_daycare_subsidy_olim. |
| `foreign_assets_large` | tax | Folded: changes only the wording of tax_foreign_income_reporting. |
| `municipality` | housing-municipal | Folded: only changes the per-city rate and links in the arnona tasks. |
| `nii_oleh_dependency_benefit` | housing-municipal | Folded: the 80% arnona variant is a note. |
| `owned_home_last_10_years` | housing-municipal | Folded (sensitive): the "no home in the last 10 years" condition is stated in the mortgage task. |
| `license_classes`, years-held tiers of `has_foreign_license`, `foreign_license_3_months` | transport, customs | Folded: they change steps, not selection. |
| `birth_month` | army | Not adopted: borderline birth years show "might apply". Owner decision if exact army ages matter. |

## Age thresholds

The task schema computes ages on `arrival` (default), `today` or `window_start` (the day the task's
window opens). Ages come from `birth_year` only, so an age on a given date is known to within one
year; borderline years show "might apply". Several thresholds are measured on a fixed calendar
date that `age_on` cannot express (marked **not supported**). Note that the age reached by
31 December of a year is exactly `year - birth_year`, so a birth-year-only answer is precise for
those. Owner decision: add an `age_on` option for "31 December of the year the window opens" (and
possibly a month-day anchor), or keep them as "might apply" around the edges.

| Threshold | Tasks | Measured on | age_on | Source |
|---|---|---|---|---|
| 16+ must hold a Teudat Zehut (optional under 16) | biometric_teudat_zehut; child_teudat_zehut_at_16 | adult: arrival; child: the day they turn 16 | arrival; window_start (child) | Population Registry Law s.24 (status-ids S4); Kol Zchut S12 |
| 18+ (adult) may decline citizenship within 3 months; a child included may cancel at 18-22 | arli_citizenship_declaration | aliyah day | arrival | Citizenship Law s.2(c)(2), 2(d) (status-ids S2) |
| Ben oleh: 18+ child making aliyah with parents gets own status (was 21) | aliyah_basis help text | aliyah day | n/a (help text) | NBN (status-ids S28), single source |
| KC: left Israel before 14, usually returns after 17 | aliyah_basis help text | leaving / return | n/a | NBN (status-ids S25) |
| 17+ free ulpan; 17+ private ulpan voucher | moia_ulpan, moia_private_ulpan_voucher | sources say "olim from 17"; we read it as age at aliyah | arrival (our reading) | Kol Zchut, NBN (aliyah-ministry S3, S24, S23) |
| Licensing prep: 17+ when applying and 15+ when status was received; vocational voucher for KC/children of olim: status at 15+ | moia_licensing_exam_prep, moia_vocational_voucher | application date; status date | today; arrival | MoIA procedure 6.116 s.5.1 (work S7); Kol Zchut (aliyah-ministry S9) |
| Student Authority: BA, mechina, certificate before 27; MA or retraining before 30 | moia_student_authority | the day studies start (NBN: turning the age after starting doesn't matter) | today (approximation) | Kol Zchut, NBN (aliyah-ministry S13, S24; education S21, S24, S25) |
| Dmei kiyum: below retirement age; pre-retirement group women 55-60, men 60-65 | moia_dmei_kiyum | when applying (month 7) | window_start | Kol Zchut (aliyah-ministry S10), single source |
| Basket pre-retirement rate: within 5 years of retirement age (women by birth date, men 67) | moia_sal_klita (note) | from status | arrival | MoIA booklet, NBN (aliyah-ministry S18, S21) |
| Special old-age benefit: men who first became resident after 62; women after their retirement age (birth up to 1959: 62; 1960: 62y4m; ... 1970+: 65) | btl_special_old_age_benefit | the day of first becoming resident | arrival | National Insurance Law Table A1 (bituach-leumi S35); BTL S5, S20; Kol Zchut S23 (women's table, single source) |
| Arrived above 62: no national insurance contributions, health contributions still due | btl_health_exemption_extension (note) | arrival | arrival | Kol Zchut (bituach-leumi S21), single source |
| 18+ must pay contributions if not working | btl_report_not_working | each month (now) | today | Kol Zchut S21, S27; NBN S38 (bituach-leumi) |
| 20+ for income support | btl_income_support_after_first_year | when claiming (month 12) | window_start | Kol Zchut (bituach-leumi S25), single source |
| Children under 18: child allowance | btl_child_allowance_check | now (the allowance stops at 18) | today | BTL S3, Kol Zchut S29 (bituach-leumi) |
| Children under 18 are registered for health with a parent | health_register_fund | arrival | arrival | BTL, Kol Zchut (health F1, F9) |
| Compulsory education 3-17: an age counts if reached before 31 December of the school year | edu_register_children_school, edu_hebrew_support_school | 31 December of the school year | **not supported** | Compulsory Education Law ss.1, 11 (education S5); Kol Zchut S1, S2 |
| Kindergarten at 3 and grade 1 at 6, by 31 December of the next school year | edu_register_next_year | 31 December of the next school year | **not supported** | same; MoE circular S13 |
| Daycare: child under 2 years 9 months on 1 September | edu_daycare_subsidy_olim | 1 September of the school year | **not supported** (months unknown from birth year: might apply) | Kol Zchut (education S19) |
| Army: age of arrival 18-19 (men 32 months, women 24), 20-21 (24), 17 or younger (drafted like Israelis, 32), 22-27 may volunteer, 28+ case by case | army_check_service_obligation, army_tzav_rishon_after_aliyah, army_religious_exemption_women, army_notify_marriage_or_parenthood | "age of arrival": when a significant stay in Israel began, which can be before aliyah (C4); family status on the enlistment day; ages by the Hebrew calendar | arrival (approximation; the text explains the differences) | IDF S2, S3, S4; Defence Service Law s.2 (army S1); NBN S6 |
| Law outer limits: call-up of men 18-29, women 18-26; shorter service for olim who arrive after 27 | army_check_service_obligation (note) | at call-up | n/a (note) | Defence Service Law ss.13, 15, 16 (army S1) |
| Olim Al Bet reserves track 26+ | army_check_service_obligation (note) | arrival | n/a (note) | Shivat Zion (army S13), single source |
| 16½ designated for service; call-up within 24 months of 18; early enlistment from 17 with consent | army_child_approaching_draft_age | the child's age now | today | Defence Service Law ss.1, 3, 14, 20 (army S1) |
| Sherut leumi 17-24 (27 for some groups; under 18 with parental consent) | army_sherut_leumi_option | start of service | today | Kol Zchut (army S15), NBN S10 |
| Under 28 at arrival (asking `parents_in_israel`) | army_lone_soldier_recognition (show_if) | arrival | arrival | IDF S2 (draft and volunteer ages) |
| Mandatory pension: women 20+, men 21+ | work_pension_employee | while employed | today | Pension extension order 2011 s.4(a)(7) (banking S2); Kol Zchut S1 |
| Self-employed pension: 21+ at the end of the tax year, until early-retirement age (60 per Kol Zchut); not for those 55+ when the law took effect | work_pension_self_employed | 31 December of each tax year | **not supported** (today as approximation) | Economic Efficiency Law 2017-18 ch. B ss.2-4 (banking S6); Kol Zchut S7 |
| Oleh mortgage: singles 21+ | housing_mortgage_eligibility_certificate | when applying | today | Kol Zchut S13, NBN S14 (housing-municipal) |
| Driving: minimum ages per class (C 19, C+E 20, D1 21); 75+ medical form | transport_convert_license (notes) | when applying | today | Traffic Regulations 188-190 (transport S2); NBN S6 (75+) |
| Licensing docs refund: below retirement age | moia_license_docs_refund | when applying | today | NBN (work S19, S21), single source |
| Bagrut accommodations: 10 years from aliyah or until 23, whichever is later | edu_hebrew_support_school (note) | exam date | n/a (note) | MoE standing order (education S12); Kol Zchut S8 |
