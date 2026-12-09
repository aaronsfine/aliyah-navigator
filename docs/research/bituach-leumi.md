# Bituach Leumi (National Insurance Institute)

Fetched 2026-12-09. Researcher: bituach-leumi topic agent.

## Summary
Bituach Leumi (BTL) covers olim from arrival as residents. Most of it happens automatically: Misrad Haklita passes the oleh's details to BTL, which then pays child allowance and starts the insurance file. The oleh must still act in a few places. They register with a kupat cholim (at the airport, at the post office, or online), and late registration (after 90 days) can only be done at a BTL branch. An oleh with no income pays nothing at first: there is no national insurance contribution for 12 months and no health insurance contribution for 6 months. The health exemption extends to 12 months only for months in which dmei kiyum is paid, and only if the oleh sends proof of dmei kiyum to BTL. After that a non-working oleh must report to BTL on form 6101 and pay the minimum. Self-employed olim must open a BTL file when they start working. Olim from the US who pay US social security are exempt from Israeli national insurance on that income for 5 years (a new rule from 2026). Men who arrive over 62, and women who arrive over their retirement age, are not covered by old-age insurance. They may claim a means-tested special old-age benefit, which is paid only from the month of the claim. Income support can apply after 12 months in Israel. Unemployment benefit has no special rule for olim, so it needs 12 months of insured work in Israel. Returning residents follow a separate path: BTL decides their residency, and they may face a health waiting period.

## Task candidates

### btl_register_kupat_cholim: Register with a health fund (kupat cholim) through BTL
- Category: health
- Who it applies to: every oleh (F1). Also applies to tourists who changed status to oleh in Israel (F3).
- Rule sketch: all users; deadline = `arrival_date` + 90 days (after that, only at a BTL branch). Make it urgent if not done at the airport. (Overlaps the health topic; BTL runs the registration, so keep one task and coordinate with the health research.)
- Facts:
  - F1 [steps] An oleh can sign up with a kupat cholim on arrival at the Misrad Haklita desk at the airport. If that didn't happen, any post office branch can register them. About 3 weeks after arrival, once Interior Ministry data reaches BTL, registration is also possible on the BTL website. | value: airport / post office / BTL site from ~3 weeks | sources: S1, S6, S16
  - F2 [timing] Deadline: after 90 days from aliyah, registration is possible only at the BTL branch nearest home. | value: 90 days | sources: S1, S6, S16, S22
  - F3 [applies_if] Someone who entered as a tourist and changed status to oleh through the Population Authority can register when Misrad Haklita issues the teudat oleh, but only within 90 days of the aliyah date. (Kol Zchut counts the 90 days from arrival in Israel.) | value: within 90 days | sources: S1, S22
  - F4 [steps] After registering, the oleh takes a copy of the registration form to a branch of the chosen kupah to get a magnetic card. They count as insured by the kupah only from then. | value: magnetic card needed | sources: S22 (single source)
  - F5 [cost] No fee for registering (not stated explicitly). Contributions are covered under btl_contribution_exemption. | sources: none (gap)
- Agreement: F1, F2 agreed by btl (Hebrew and English) and kol_zchut. F3: btl and kol_zchut agree on 90 days but count from different start points. F4 kol_zchut only.
- Problems: F4 is single-source. The NBN timetable (S39) says olim with a previous Israeli background may have to register at their local Misrad Haklita; this was not confirmed on BTL. A gov.il PDF on olim kupah registration could not be fetched (see Unfetchable).

### btl_contribution_exemption_first_year: Use, and if eligible extend, the first-year exemption from contributions
- Category: tax
- Who it applies to: olim (including ezrach oleh and katin chozer) with no income, or income under the 5%-of-average-wage threshold (F1, F2). It also covers A/5 residents who got a sal klita (F1, law). The health-insurance extension applies only to olim receiving dmei kiyum (F3).
- Rule sketch: `arrival_date` within the last 12 months AND `work_situation` includes not_working (or income below threshold). For the extension: proposed `receives_dmei_kiyum` = true → remind at month 6 to send proof of dmei kiyum to BTL.
- Facts:
  - F1 [applies_if] The law exempts a non-working, non-self-employed insured person from national insurance contributions if their income is under the minimum. This covers: a resident who came under the Law of Return; an A/5 or permanent-visa resident who received a sal klita. The exemption runs for up to 12 months from aliyah or entry. | value: 12 months NI exemption | sources: S35 (law §351(יא)(2)), S1, S17
  - F2 [applies_if] Income threshold for the exemption. | value: under NIS 688/month (5% of average wage, from 2026-01-01) | sources: S1, S7, S16, S17, S21, S22
  - F3 [timing] The health insurance exemption lasts 6 months from the aliyah date. It can extend by 6 more months (12 in total), but only for months in which Misrad Haklita pays dmei kiyum. | value: 6 months (+ up to 6) | sources: S1, S7, S16, S22, S39
  - F4 [steps] To get the extra health months, send proof of dmei kiyum to the collection department at the nearest BTL branch, or upload it with the BTL send-documents service. | value: proof of dmei kiyum | sources: S1, S16, S21
  - F5 [applies_if] Someone who first became an Israeli resident above age 62 does not pay national insurance contributions but still owes health insurance contributions. | value: arrival age > 62 | sources: S21 (single source on this exact point; consistent with S35's old-age insurance age table, Part C)
  - F6 [steps] If an exemption is not applied automatically, report your occupation and income to the branch on form 6101 (multi-year report). | value: form 6101 | sources: S21, S27
- Agreement: F1 agreed by law, btl (Hebrew and English). Kol Zchut conflicts on the national-insurance length (see Conflicts). F2 btl and kol_zchut. F3 btl (Hebrew, English, FAQ), kol_zchut, nbn. F4 btl and kol_zchut.
- Problems: Kol Zchut's exemption page (S21) gives a 6+6 month structure for the national insurance exemption, which conflicts with the law and BTL (12 months). Our inference, not stated on any page: in months 7–12 a non-working oleh without dmei kiyum still owes the health contribution (minimum NIS 123) but not national insurance. Confirm with BTL before showing an amount. The NIS 688 figure is for 2026; flag it for yearly update.

### btl_report_not_working: Report "not working" status and pay minimum contributions once the exemption ends
- Category: tax
- Who it applies to: residents aged 18+ who neither work nor have income, once their oleh exemption ends (F1, F2). Exception: a non-working spouse of an insured resident (F3).
- Rule sketch: `work_situation` = not_working AND `age` >= 18 AND `arrival_date` + 6 months reached (health) / + 12 months (national insurance). Skip if `has_partner` and the exemption for a non-working spouse applies (needs proposed `partner_works`; the wording depends on sex/marriage type).
- Facts:
  - F1 [applies_if] Every resident aged 18+ must be insured and pay contributions unless exempt. | value: 18+ | sources: S21, S38
  - F2 [cost] A resident with no work and no income pays the minimum: NIS 266/month in total. That is NIS 143 national insurance plus NIS 123 health insurance. | value: NIS 266/month (2026) | sources: S12, S27
  - F3 [applies_if] Exempt: a non-working woman married to (or the partner of) an insured resident. Also exempt: a non-working man in a same-sex marriage with an insured man. A non-working man married to a working woman is NOT exempt. | value: as stated | sources: S21, S27, S17
  - F4 [steps] Report the not-working status on form 6101 (online or on paper) to the branch or website. BTL then mails a payment booklet within about 3 weeks; payment is quarterly. | value: form 6101; quarterly | sources: S13, S27
  - F5 [timing] Paying late can harm entitlement to benefits and adds fines and linkage. | sources: S27, S38
  - F6 [where] Nearest BTL branch, or online form 6101. | sources: S13, S27
  - F7 [timing] NBN's timetable tells non-working olim to send the BTL form at month 6, when free health coverage ends (12 months with dmei kiyum). | value: month 6 | sources: S39
- Agreement: F2 btl and kol_zchut. F3 kol_zchut and btl English (housewife). F4 btl and kol_zchut (payment booklet: kol_zchut only).
- Problems: There are special reduced rates for students and yeshiva students (S27). We did not research them; the `work_situation` value student may need its own rule. The NIS 266 is a 2026 figure.

### btl_open_self_employed_file: Open a self-employed file at BTL when starting self-employment
- Category: work
- Who it applies to: olim working as self-employed (`work_situation` includes self_employed) (F1).
- Rule sketch: `work_situation` includes self_employed → task due at the start of the business (not tied to arrival_date).
- Facts:
  - F1 [timing] Register as self-employed with BTL when the self-employed work begins. Registering and paying on time are conditions for benefits such as work-injury, maternity and dependants' benefits. | value: at start of work | sources: S33
  - F2 [applies_if] BTL's definition of self-employed: works in own business on average 20+ hours a week, OR earns above NIS 6,885/month, OR works 12+ hours a week and earns above NIS 2,065. Otherwise the income counts as non-work income. | value: 2026 thresholds | sources: S33 (single source)
  - F3 [steps] File form 6101 (online or paper) with the branch near home or business, or send a written notice that self-employment has started. BTL then sends an advance-payment booklet. Opening an exempt-dealer (osek patur) file at the Tax Authority can open the BTL file in the same process. | value: form 6101 | sources: S33
  - F4 [cost] 2026 rates for ages 18 to retirement age: 7.7% (4.47% national insurance + 3.23% health) on monthly income up to NIS 7,703. Then 18% (12.83% + 5.17%) up to NIS 51,910. Below NIS 3,442/month, contributions are charged on the minimum income. | value: as stated, from 2026-01-01 | sources: S14 (single source)
  - F5 [applies_if] Self-employed people are not insured for unemployment. | sources: S33, S42
- Agreement: F5 agreed by kol_zchut and btl. F1, F3 kol_zchut. F4 btl only.
- Problems: Only F5 has two sources. F2–F4 are 2026 figures.

### btl_us_social_security_exemption: Claim the exemption for olim from the US who pay US social security
- Category: tax
- Who it applies to: olim who came from the US, within 5 years of receiving aliyah status, who pay US social security on their work income (F1, F2).
- Rule sketch: proposed `aliyah_from_country` = US AND proposed `pays_foreign_social_security` = true AND `arrival_date` within the last 5 years AND `work_situation` includes employee or self_employed.
- Facts:
  - F1 [applies_if] Temporary provision (2026-01-01 to 2035-12-31). A resident oleh from a country listed in Table 16-1 is exempt from national insurance contributions on employment or self-employment income for which they pay social security in that country. Table 16-1 currently lists only the United States. | value: US only | sources: S35 (law §350א, Table 16-1), S28
  - F2 [timing] The exemption lasts 5 years from the date the aliyah visa or teudat oleh (or the Misrad Haklita eligibility certificate) was issued. | value: 5 years | sources: S35, S28
  - F3 [applies_if] For benefits that need a qualifying period of paid contributions, the exempt period counts as if contributions were paid. | sources: S35, S28
  - F4 [applies_if] The exemption does not cover health insurance contributions. Extra income not covered by US social security is still charged above certain amounts. | value: self-employed > NIS 3,442/mo; employee > NIS 6,443.85/mo; non-work income > NIS 2,065/mo | sources: S28 (single source for the amounts)
  - F5 [where] Apply at the BTL branch in your area. | sources: S28 (single source)
- Agreement: F1–F3 agreed by law and kol_zchut. F4 (health part) kol_zchut only; F5 kol_zchut only.
- Problems: This is a new 2026 law change; no BTL page covering it was found or fetched this run. The form or procedure name is unknown.

### btl_child_allowance_check: Check that child allowance started; claim if not
- Category: family
- Who it applies to: olim who arrive with children under 18 (F1). Also children who arrive without parents (F4), and families who got oleh status after entering Israel (F3).
- Rule sketch: `children_ages` has any < 18 → check reminder at `arrival_date` + 2 months; hard limit: claim within 12 months of arrival.
- Facts:
  - F1 [applies_if] Parents who make aliyah with children are entitled to child allowance from the aliyah date. It is paid automatically from Misrad Haklita data, with no claim needed. | value: from aliyah date | sources: S3, S18, S29
  - F2 [timing] If no payment has arrived 2 months after aliyah, submit a personal child-allowance claim (form 5025) to the children's department at the nearest branch, or via the BTL send-documents service. | value: 2 months | sources: S3, S18, S39
  - F3 [applies_if] A family that arrived and became olim later gets the allowance from the arrival date, provided BTL recognises them as residents from arrival. They must file a claim. | sources: S3, S18
  - F4 [applies_if] A child who arrives without parents is entitled from aliyah, via a dedicated claim form at the branch. Kol Zchut says it is paid to a person appointed as recipient. | sources: S3, S18, S29
  - F5 [timing] Deadline: a claim must be filed within 12 months of the start of entitlement, counted from the aliyah date for olim. Payment is made only for the 12 months before the claim. | value: 12 months | sources: S29 (single source)
  - F6 [documents] The allowance is paid to the mother when both parents live with the children, so the bank account must be in her name or joint. | sources: S29 (single source)
  - F7 [applies_if] Allowance is paid per unmarried child under 18 living in Israel. It stops from the 4th month of a child's stay abroad (exceptions apply). | sources: S29
  - F8 [applies_if] BTL opens a savings account for each child getting the allowance and deposits a monthly amount. Parents may match it from the allowance. | value: NIS 57/month (NBN) | sources: S39 (single source; amount may be stale)
- Agreement: F1–F4 agreed by btl (Hebrew and English) and kol_zchut or nbn. F5, F6 kol_zchut only. F8 nbn only.
- Problems: F8 amount not checked on BTL this run. F5 is the only hard deadline and has one source; confirm in the law.

### btl_returning_resident_children_allowance: Returning residents: child allowance via Misrad Haklita
- Category: family
- Who it applies to: returning residents (toshav chozer) with children under 18 (F1).
- Rule sketch: `aliyah_basis` = returning_resident AND `children_ages` any < 18.
- Facts:
  - F1 [steps] A returning resident who comes through Misrad Haklita after 2+ years abroad fills in the child-allowance claim there, and it is passed to BTL. Children born abroad must first be registered in the population registry. | sources: S10, S32
- Agreement: btl and kol_zchut (kol_zchut ties this to the "5+ years" shortened track).
- Problems: The minimum time abroad differs between BTL (2 years, child-allowance page) and KZ (5-year track). See Conflicts.

### btl_special_old_age_benefit: Claim the special old-age benefit (olim who arrive over the age limit)
- Category: benefits
- Who it applies to: men who first came to live in Israel after age 62 (born May 1947 or later), and women who came after their retirement age (62 to 65 by birth year). Such people are not covered by old-age insurance (F1, F2). Also returning residents without the qualifying period (F6).
- Rule sketch: needs proposed `sex`. Man: age at `arrival_date` > 62. Woman: age at `arrival_date` > retirement age for `birth_year` (table in F2). Claim once retirement age is reached and the income test may be met. Make it urgent, because payment starts only from the month of the claim.
- Facts:
  - F1 [applies_if] Men born May 1947 or later who first arrive after age 62 are not insured for old age. For earlier birth cohorts the cutoff is 60 to 61y8m. | value: 62 | sources: S35 (law Table A1 Part C), S24, S23, S5, S20
  - F2 [applies_if] Women who first arrive after the women's retirement age are not insured for old age. Retirement age by birth: up to Dec 1959 → 62; 1960 → 62y4m; 1961 → 62y8m; 1962 → 63; 1963 → 63y3m; 1964 → 63y6m; 1965 → 63y9m; 1966 → 64; 1967 → 64y3m; 1968 → 64y6m; 1969 → 64y9m; 1970+ → 65. | value: table | sources: S23 (table), S5, S20 (rule only)
  - F3 [applies_if] The benefit is funded by the Finance Ministry and means-tested, even past the age at which regular old-age pension has no income test. Work-income cap before age 70: NIS 10,113 single / NIS 13,484 couple. From 70: three times those amounts. Non-work income of the person and partner must not exceed the pension plus income supplement. Sal klita and dmei kiyum are not counted as income. | value: 2026 amounts | sources: S5, S20, S23
  - F4 [applies_if] A woman qualifies only if neither she nor her partner receives a BTL pension. A married woman: from the old-age eligibility age (KZ: age 70) if her husband gets no pension. A man qualifies if neither he nor his partner gets a BTL pension, or in certain cases where the partner gets old-age or work-disability pension. | sources: S5, S20, S23
  - F5 [cost] Amount equals the basic old-age pension without seniority or deferral additions: NIS 1,838 until 80, NIS 1,941 from 80 (single, 2026). Health insurance is deducted from it: NIS 237 single / NIS 340 couple / NIS 123 with income supplement. | value: 2026 | sources: S23 (amounts), S5 (deductions and principle), S20
  - F6 [applies_if] A returning resident who did not complete the old-age qualifying period may get the special benefit (or a partial old-age pension). Insurance periods before leaving count, and accrual resumes once residency is recognised again. | sources: S5, S23
  - F7 [steps] Submit the special old-age benefit claim form with the teudat oleh and the supporting documents listed on the form. The income-supplement claim is an appendix to the same form. | sources: S5, S20, S23
  - F8 [documents] Payslips or employer certificates, especially for the 2 years before the claim; employer confirmation of stopping or reducing work; rental contract if renting out property; interest or dividend certificates; for a child over 18, proof of studies or service. | sources: S23 (single source)
  - F9 [timing] Paid on the 28th of each month, only from the 1st of the month the claim is filed. There is no back pay for earlier months, so claim as soon as eligible. | value: no retroactive payment | sources: S5, S20, S23
  - F10 [where] BTL send-documents service online, or the nearest branch (post, fax, branch drop box). | sources: S5, S20, S23
  - F11 [applies_if] Recipients must tell BTL when they go abroad. Kol Zchut: payment continues only for the month of departure and the following month. | sources: S5, S20, S23, S38
  - F12 [applies_if] People insured in a country with a social security agreement with Israel can ask BTL's foreign relations department to assess entitlement under the agreement. | sources: S23, S24, S38
- Agreement: F1 law, btl (Hebrew and English), kol_zchut, nbn. F2 rule agreed by btl and kol_zchut; the per-cohort table is kol_zchut only (see Problems). F3, F4, F7, F9, F10 btl (Hebrew and English) and kol_zchut. F5 amounts kol_zchut; principle btl. F8 kol_zchut only.
- Problems: The women's retirement-age table for births from 1956 on comes from Kol Zchut only. The Wikisource copy of the National Insurance Law, Table A1 Part A, stops at births to Dec 1955; the later cohorts are probably set by a different law (the Retirement Age Law), which we did not fetch. NBN (S38) phrases the men's limit as "62 and beyond", while the law says above 62. NBN says the claim form may be mailed to olim automatically whether or not they qualify. All amounts are 2026.

### btl_income_support_after_first_year: Check eligibility for income support (havtachat hachnasa)
- Category: benefits
- Who it applies to: olim with low or no income who have spent 12 months in Israel (F1). After 5 years, only certain groups (F2). Returning residents: 24 months of residency (F4).
- Rule sketch: `arrival_date` + 12 months reached AND `work_situation` in (not_working, employee with low income) AND `age` >= 20. Show at month 12, when Misrad Haklita dmei kiyum ends (F5).
- Facts:
  - F1 [applies_if] The general rule is 24 consecutive months of residency. An exception: an oleh who has been in Israel for 12 months (not necessarily consecutive), with less than 5 years since aliyah, may qualify. | value: 12 months in Israel; < 5 years | sources: S4, S19, S25
  - F2 [applies_if] After 5 years, an oleh with 12 months in Israel may qualify only if they are a single parent, separated from their partner, ill, pregnant, in an institution, or in drug rehabilitation. | sources: S4, S19, S25
  - F3 [applies_if] Other conditions: age 20+, registering with the Employment Service (some exceptions), an income and assets test, and, for couples, both partners meeting the conditions. | value: age 20+ | sources: S25 (single source)
  - F4 [applies_if] A returning resident needs 24 consecutive months of residency, and time lived in Israel before leaving counts. Misrad Haklita may support a returning resident for up to 3 months in the first year. When claiming, attach Misrad Haklita's confirmation of the support period. | sources: S11, S25
  - F5 [timing] Misrad Haklita dmei kiyum is paid only in the first year (second half). After 12 months an unemployed or low-earning oleh can turn to BTL income support. NBN says it is granted case by case. | sources: S39, S41, S25
  - F6 [steps] Submit an income-support claim to the nearest BTL branch. | sources: S11 (returning residents); general claim process not researched
- Agreement: F1, F2 btl (Hebrew and English) and kol_zchut. F4 btl and kol_zchut. F5 nbn and kol_zchut.
- Problems: The general claim procedure and the 2026 amounts were not researched in detail (the KZ page has asset thresholds, S25).

### btl_unemployment_eligibility: Know when olim qualify for unemployment benefit (dmei avtala)
- Category: work
- Who it applies to: olim who worked as employees in Israel and lost their job (F1). There is no special olim track (F2).
- Rule sketch: info task when `work_situation` includes employee. Eligibility needs 12 insured months, so it is not shown before `arrival_date` + 12 months, unless a proposed `employer_location` = foreign with self-paid contributions.
- Facts:
  - F1 [applies_if] Conditions: resident or temporary resident; age 20 to 67; stopped work (dismissal, resignation, or employer-initiated unpaid leave); registered with the Employment Service; and a qualifying period. | value: age 20–67 | sources: S42, S26
  - F2 [applies_if] Qualifying period: 12 calendar months with unemployment-insurance contributions paid, within the 18 months before the determining date. Even one day worked in a month counts as a month. | value: 12 of 18 months | sources: S35 (law §161), S42, S26
  - F3 [applies_if] No olim-specific provision was found in the unemployment chapter of the law or on BTL's olim pages. The general rule therefore applies, and in practice an oleh needs about 12 months of insured work in Israel first. | sources: S35, S2 (absence of a provision; our reading)
  - F4 [applies_if] An employee whose employer is not an Israeli resident can still qualify if they pay their own contributions. An employee abroad working for an Israeli employer, under a contract signed in Israel, may qualify. | sources: S42 (single source)
  - F5 [timing] After registering online with the Employment Service, report in person at the local bureau within 14 days. Depending on the qualifying months, the first registration must be within 3 to 6 months of stopping work. | value: 14 days; 3–6 months | sources: S42, S26
  - F6 [applies_if] Self-employed people are not insured for unemployment. | sources: S42, S33
- Agreement: F1, F2, F5 law, btl and kol_zchut. F4 btl only.
- Problems: NBN (S40) states a different qualifying test (12 consecutive months, or 300 days in 18 months), which looks outdated (see Conflicts). F4 matters for olim working remotely for foreign employers. It needs a question and BTL confirmation of how they pay "self" contributions.

### btl_disability_olim: Disability benefits for olim (time limits from arrival)
- Category: benefits
- Who it applies to: olim aged 18 to retirement age with a disability (F1, F2).
- Rule sketch: needs proposed `has_disability` (sensitive). Show the timing facts relative to `arrival_date`.
- Facts:
  - F1 [timing] General disability: BTL will not consider an oleh's claim until 9 months after becoming an oleh, and entitlement starts after 12 months. This also covers incapacity that began before aliyah. Income earned abroad is ignored when assessing loss of earning capacity. | value: claim after 9 months; entitlement from 12 months | sources: S35 (law §197) (single publisher)
  - F2 [applies_if] Olim with a severe disability, aged 18 to retirement age, can get a special services allowance for olim. It is paid from day 91 after aliyah to the end of the first year, based on dependence on others, with no medical-percentage test, provided they have no other income-replacing payment except the sal klita. A special disability pension for olim is added from day 181 to the end of the first year. | value: day 91 / day 181 | sources: S15 (single source)
  - F3 [cost] 2026 levels of the special services allowance: NIS 1,943 / 4,501 / 7,181 / 9,126 by dependence level. | sources: S15
- Agreement: law and btl are consistent (the special first-year track bridges the 12-month wait), but each fact has one source.
- Problems: Kol Zchut's olim-disability page was linked from S34 but not fetched. Mobility, disabled-child and long-term-care olim pages on BTL were not read in full (search snippets only). Low priority for a first release.

### btl_notify_travel_abroad: Tell BTL before long trips abroad
- Category: benefits
- Who it applies to: all residents. It matters most for people receiving benefits and for non-working people paying their own contributions (F1, F2).
- Rule sketch: general reminder; stronger when receiving child allowance, the special old-age benefit, or paying as not_working.
- Facts:
  - F1 [steps] NBN advises telling BTL before any trip of a month or more, in any year after aliyah. Do it through the personal area, a document upload, or a branch appointment. | value: 1 month+ | sources: S38
  - F2 [applies_if] People going abroad for a month or more must keep paying contributions and should arrange payment with the branch before leaving. | sources: S27
  - F3 [applies_if] Child allowance stops from the 4th month a child is abroad, with exceptions. | sources: S29
- Agreement: F1 and F2 point the same way (nbn and kol_zchut). The exact 1-month trigger is NBN's advice; no BTL page was fetched on it.
- Problems: No BTL page confirmed the 1-month notification rule. The Special Provisions regulations (S36, the section on an insured person staying abroad) set a separate rule: someone abroad for more than 6 consecutive months pays at not-working rates (at least the minimum). That is a payment rule, not a notification rule.

### btl_returning_resident_residency: Returning residents: get residency decided and settle the health waiting period
- Category: benefits
- Who it applies to: former Israeli residents returning to live in Israel (`aliyah_basis` = returning resident). Not olim under the Law of Return, katin chozer or ezrach oleh for the waiting period (F5).
- Rule sketch: `aliyah_basis` = returning_resident → before arrival: optional online declaration in the 30 days before return; after arrival: residency questionnaire (form 628) at a branch. Health waiting period depends on proposed `years_abroad`.
- Facts:
  - F1 [timing] An online residency declaration can be filed in the 30 days before returning, but only once steps ending life abroad have been taken. | value: 30 days before return | sources: S8 (single source)
  - F2 [steps] Otherwise, after arrival, fill in the residency questionnaire for returnees (form 628). Attach proof of ending life abroad (sale of assets, end of job) and proof of moving it to Israel (shipment, rental, job contract, school registration). Submit it to the insurance and collection department at the nearest branch or online. | value: form 628 | sources: S8, S32, S38
  - F3 [where] Shortened track at Misrad Haklita for those abroad 5+ years, or entitled to katin chozer or ezrach oleh certificates. There they can ask BTL for residency recognition and register with a kupah. | sources: S8, S32
  - F4 [timing] Returning residents may wait up to 6 months for health services: 1 month per year of absence (a year with 183+ days abroad). A waiting month = 25 consecutive days in Israel. | value: max 6 months | sources: S9, S31, S38
  - F5 [applies_if] No waiting period for minors, olim under the Law of Return, people recognised as ezrach oleh, first-time olim with A/1 visas, discharged soldiers within 24 months, and residents who kept paying. | sources: S31 (single source)
  - F6 [cost] The waiting period can be bought out with a special payment: NIS 16,860 (2026), in one payment or up to 6. It can be paid from abroad before arrival, and is generally not refundable. Health contributions are still due during the waiting period. | value: NIS 16,860 | sources: S31 (amount), S9, S38 (possibility)
  - F7 [applies_if] Returning residents are not entitled to income-replacement benefits (maternity pay, pregnancy-protection benefit, unemployment, employer-bankruptcy) until they build up new work periods. | sources: S32 (single source)
- Agreement: F2, F3 btl and kol_zchut (nbn for F2). F4 btl, kol_zchut and nbn. F6 buy-out possibility btl, kol_zchut and nbn; amount kol_zchut only.
- Problems: The S32 KZ page was last updated 2025-03-02. Its statements about Misrad Haklita's "5+ years" track and the BTL child-allowance page's "2 years" do not match (see Conflicts).

### btl_birth_grant_after_aliyah: Birth grant for a baby born after aliyah (low priority)
- Category: family
- Who it applies to: a resident mother, or wife of a resident, giving birth after arrival (F1).
- Rule sketch: needs a question we don't ask (expected birth). Otherwise show as info only.
- Facts:
  - F1 [steps] For a birth in Israel the grant is paid automatically after the hospital reports. The mother gives the hospital her ID details and bank account. For a birth abroad (resident mother), a claim form is needed. | sources: S30
  - F2 [timing] Deadline: claim within 18 months of the birth. | value: 18 months | sources: S30 (single source)
- Agreement: single source (kol_zchut).
- Problems: Not olim-specific; maybe out of scope. Children born before aliyah are not covered by this grant (our reading of S30, which ties the grant to the mother being a resident).

## Documents
- Teudat oleh: needed for the special old-age benefit claim (S5, S20) and for kupah registration timing (S1). Issued by Misrad Haklita. No apostille or translation (Israeli document).
- Proof of dmei kiyum from Misrad Haklita: extends the health contribution exemption (S1, S16, S21). Upload via the BTL send-documents service or give to the branch.
- Form 6101 (multi-year report): opens or updates a collection file for not-working and self-employed people (S13, S27, S33; the BTL forms page in the search results calls it the form for opening or closing a file). Online or paper.
- Form 5025 (personal child-allowance claim): only if allowance hasn't started 2 months after aliyah (S3, S18, S39).
- Form 628 (residency questionnaire for returnees) plus proof of ending life abroad and moving to Israel. Some proof may be foreign documents. Whether translation or apostille is needed was not found in the sources. (S8, S32, S38)
- Special old-age benefit claim form with income-supplement appendix; payslips or employer letters; rental contract; interest or dividend statements (S23). Foreign income documents may need translation; not stated in the sources (gap).
- Katin chozer / ezrach oleh certificate from Misrad Haklita: BTL English asks for it to apply the oleh exemption to these groups (S17).

## Questions needed
- `sex`: single (male, female); sensitive: mildly. Needed by btl_special_old_age_benefit, because the age threshold differs for men (62) and women (retirement age by birth year). It also affects the exemption for a non-working spouse in btl_report_not_working.
- `receives_dmei_kiyum`: boolean (or "expected"); not sensitive. Used by btl_contribution_exemption_first_year to remind the user to send proof for months 7–12. It could instead come from a Misrad Haklita topic question.
- `aliyah_from_country`: single (country list, at least US / other); not sensitive. With `pays_foreign_social_security` (boolean), needed by btl_us_social_security_exemption.
- `employer_location`: single (israeli, foreign_remote, none); not sensitive. Needed by btl_unemployment_eligibility (self-paid contributions for a foreign employer) and probably by the tax topic.
- `partner_works`: boolean; not sensitive. Needed to apply the non-working-spouse exemption in btl_report_not_working.
- `years_abroad` (returning residents only): integer; not sensitive. Drives the health waiting period (1 month per year, max 6) and the Misrad Haklita 5+ year shortened track.
- `has_disability`: boolean; sensitive. Needed for btl_disability_olim.
- `aliyah_basis` categories seen in the sources: oleh under the Law of Return; ezrach oleh; katin chozer; returning resident (toshav chozer); A/5 temporary or permanent resident with a sal klita (counted with olim for the NI exemption and old-age rules, law §351, §240 Table A1); A/1 first-time olim (exempt from the health waiting period, S31). Each changes BTL rules.
- `birth_year` is enough for the men's old-age threshold (everyone born May 1947 or later → 62) and for the women's table from 1960 on. Birth month matters only for women born 1944–1947.

## Conflicts
- National insurance contribution exemption length for non-working olim:
  - Value A, 12 months from aliyah: law §351(יא)(2) (S35, Wikisource copy, includes 2026 amendments); BTL Hebrew olim page (S1); BTL English "who is exempt" (S17).
  - Value B, 6 months, extendable by 6 more with dmei kiyum: Kol Zchut exemption page (S21, updated 2026-06-03).
  - Under the rules, the law wins: 12 months. KZ seems to have mixed this up with the health-insurance exemption, which really is 6 + up to 6 (S1, S7, S22).
- Unemployment qualifying period:
  - Value A: 12 calendar months with contributions within the last 18 months, and a partial month counts (law §161, S35; BTL S42; KZ S26, updated 2026-10-21).
  - Value B: 12 consecutive months, or 300 days within 18 months (NBN unemployment procedures, S40, modified 2026-09-14).
  - The law wins (Value A); the NBN wording looks like an older rule.
- Start of the kupah-registration window for those who changed status in Israel: BTL (S1) counts 90 days from the aliyah date; KZ (S22) counts from arrival in Israel. BTL is the official source, so use the aliyah date, but flag it for the content owner.
- Health exemption start: BTL counts from the aliyah date (S1, S7, S16); KZ health page (S22) counts from the day oleh status was granted. These differ only for status-changers; prefer BTL.
- Returning resident child-allowance via Misrad Haklita: the BTL page (S10) says it applies after 2 years abroad; the KZ page (S32, updated 2025-03-02) ties the Misrad Haklita track to 5+ years abroad, or to katin chozer / ezrach oleh. BTL's residency page (S8) also says 5+ years for the shortened track. The 2-year figure may refer to the Misrad Haklita returning-resident definition (not researched here). Unresolved; ask the content owner.

## Hebrew vs English
- BTL olim page "registration and contributions": the Hebrew (S1) states the 12-month national insurance exemption and the 6 (+6) month health exemption. The English (S16) mentions only the health exemption and leaves out the 12-month national insurance exemption. The English "who is exempt" page (S17) does include the 12 months.
- BTL olim child allowance: Hebrew (S3) and English (S18) agree.
- BTL olim income support: Hebrew (S4) and English (S19) agree.
- BTL special old-age benefit: Hebrew (S5) and English (S20) agree, with the same 2026 figures. Both olim-section links (Hebrew ezrachVatik.aspx, English OldAgePension.aspx) are JavaScript redirects: a plain fetch returns an empty shell, and a rendered fetch is needed.
- Kol Zchut English: /en/Exemption_from_Paying_Health_Insurance_Contributions and /en/Special_Old-Age_Benefit_for_Immigrants_and_Returning_Residents both redirect (301) to a general Hebrew "Information in English" page. The English articles are no longer available, so there is no English Kol Zchut counterpart.
- NBN (English only) agrees with the BTL Hebrew pages on health exemption, child allowance timing and the old-age threshold. It disagrees on the unemployment qualifying period (see Conflicts).

## Unfetchable / dead
- https://www.gov.il/BlobFolder/generalpage/health_27042020_tuota/he/health_he_2607.PDF: gov.il PDF on registering olim with kupot cholim (linked from KZ S22). The web.archive.org CDX lookup timed out twice and was not fetched. Would have been used for btl_register_kupat_cholim.
- https://www.gov.il/he/service/status_change_from_tourist_to_newcomer and https://www.gov.il/he/Departments/General/change-of-status-to-oleh: gov.il HTML (Cloudflare, not tried). Would have been used for the status-changer case (F3 in btl_register_kupat_cholim).
- https://www.gov.il/en/service/unemployment_benefits: gov.il HTML, unemployment claim service (from search results). Not tried.
- https://www.gov.il/he/Departments/Topics/sfirst_steps_for_the_returning_resident and https://www.gov.il/he/Departments/Guides/returning-resident-rights: gov.il HTML, Misrad Haklita returning-resident guidance (linked from KZ). Would have resolved the 2-year vs 5-year conflict.
- https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents: gov.il HTML, Misrad Haklita personal area (dmei kiyum confirmation). Not tried.
- http://haotzarsheli.mof.gov.il/Documents/english.pdf: dead (connection failed, no response). Linked from the NBN timetable (S39) for the child savings plan.
- https://www.kolzchut.org.il/he/רישום_עצמאי_בביטוח_הלאומי: 404 (a guessed title; the real page is S33).
- https://www.kolzchut.org.il/w/index.php?search=…: returns 404, and robots.txt disallows /w/*/index.php. Kol Zchut pages were found through web search instead. Kol Zchut robots.txt asks for Crawl-delay 5, which was respected.
- Kol Zchut English pages listed under Hebrew vs English: they redirect away, so the English content is effectively dead.
- https://www.btl.gov.il/Laws1/02_0001_195300.pdf: fetched, but it is the advance-payments regulations, not relevant. The regulation Kol Zchut cites for the exemptions (Special Provisions regulations, Wikisource §10, S36) covers registered unemployed people, not olim. The olim exemption is in the law itself, §351(יא)(2).

## Sources
- S1: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/rishum.aspx | רישום לקופת חולים ותשלום דמי ביטוח (עולים חדשים) | publisher: btl | kind: official | lang: he | last_updated: none shown (figures "from 01.01.2026") | fetched: 2026-12-09 | translation: S16 | notes: key page; static HTML.
- S2: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/default.aspx | עולים חדשים, BTL rights index | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.btl.gov.il/English%20Homepage/%D7%9E%D7%99%D7%93%D7%A2%20%D7%9C%D7%A7%D7%94%D7%9C%20%D7%99%D7%A2%D7%93/NewOlim/Pages/default.aspx | notes: index only.
- S3: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/yeladim.aspx | ילדים (עולים חדשים) | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: S18 | notes: —
- S4: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/havtachtHacnasa.aspx | הבטחת הכנסה (עולים חדשים) | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: S19 | notes: —
- S5: https://www.btl.gov.il/benefits/old_age/Pages/%d7%92%d7%9e%d7%9c%d7%aa%20%d7%96%d7%a7%d7%a0%d7%94%20%d7%9e%d7%99%d7%95%d7%97%d7%93%d7%aa.aspx | גמלת אזרח ותיק מיוחדת לעולה חדש ותושב חוזר | publisher: btl | kind: official | lang: he | last_updated: none shown (figures from 01.01.2026) | fetched: 2026-12-09 (rendered; reached via JS redirect from oleChdash/Pages/ezrachVatik.aspx) | translation: S20 | notes: —
- S6: https://www.btl.gov.il/Insurance/Health_Insurance/RishumKupot/Pages/olim.aspx | עולים חדשים - רישום לקופות חולים | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.btl.gov.il/English%20Homepage/Insurance/Health%20Insurance/Registration/Pages/olim.aspx (not fetched) | notes: same text as S1.
- S7: https://www.btl.gov.il/About/faq/bituhachBriuut/Pages/sheela14.aspx | FAQ: אני עולה חדש, האם עליי לשלם דמי ביטוח בריאות? | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.btl.gov.il/English%20Homepage/About/Frequent_questions/Health-Insurance/Pages/sheela14.aspx (not fetched) | notes: —
- S8: https://www.btl.gov.il/Audience/toshavChozer/Pages/kviattoshavut.aspx | קביעת תושבות לתושב חוזר | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (rendered) | translation: none checked | notes: —
- S9: https://www.btl.gov.il/Audience/toshavChozer/sherutRefui/Pages/default.aspx | קבלת שירותים רפואיים (תושב חוזר) | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (rendered) | translation: none checked | notes: short.
- S10: https://www.btl.gov.il/Audience/toshavChozer/Pages/kitsbaotYeladim.aspx | קצבת ילדים לתושב חוזר | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (rendered) | translation: none checked | notes: says 2 years abroad (see Conflicts).
- S11: https://www.btl.gov.il/Audience/toshavChozer/Pages/havtachatHachnasa.aspx | קצבת הבטחת הכנסה לתושב חוזר | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (rendered) | translation: https://www.btl.gov.il/English%20Homepage/TargetPopulation/ReturningResident/Pages/IncomeSupport.aspx (not fetched) | notes: —
- S12: https://www.btl.gov.il/Insurance/National%20Insurance/type_list/NotWorking/Pages/ScomNotWorking.aspx | סכום דמי הביטוח ואופן התשלום (לא עובד) | publisher: btl | kind: official | lang: he | last_updated: none shown (from 01.01.2026) | fetched: 2026-12-09 (rendered) | translation: none checked | notes: —
- S13: https://www.btl.gov.il/Insurance/National%20Insurance/type_list/NotWorking/Pages/HgdaraNotWorking.aspx | הגדרה: לא עובד | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (rendered) | translation: none checked | notes: —
- S14: https://www.btl.gov.il/Insurance/National%20Insurance/type_list/Self_Employed/Pages/rates.aspx | שיעורי דמי הביטוח - עובד עצמאי | publisher: btl | kind: official | lang: he | last_updated: none shown (from 01.01.2026) | fetched: 2026-12-09 (rendered; the rate table needs rendering) | translation: none checked | notes: —
- S15: https://www.btl.gov.il/benefits/Attendance_Allowance/Pages/%d7%92%d7%9e%d7%9c%d7%94%20%d7%9e%d7%99%d7%95%d7%97%d7%93%d7%aa%20%d7%9c%d7%a2%d7%95%d7%9c%d7%99%d7%9d%20%d7%a0%d7%9b%d7%99%d7%9d%20%d7%a7%d7%a9%d7%99%d7%9d.aspx | עולים נכים קשים | publisher: btl | kind: official | lang: he | last_updated: none shown (from 01.01.2026) | fetched: 2026-12-09 (rendered; via redirect from oleChdash/Pages/nechut.aspx) | translation: English NewOlim/Pages/Disability_Attendance.aspx (not fetched) | notes: —
- S16: https://www.btl.gov.il/English%20Homepage/%D7%9E%D7%99%D7%93%D7%A2%20%D7%9C%D7%A7%D7%94%D7%9C%20%D7%99%D7%A2%D7%93/NewOlim/Pages/HMO_Contributions.aspx | Registration to HMO and payment of insurance contributions - New Olim | publisher: btl | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: S1 | notes: omits the NI exemption.
- S17: https://www.btl.gov.il/English%20Homepage/Insurance/National%20Insurance/Pages/Whoisexempt.aspx | Who is exempt from paying national insurance contributions | publisher: btl | kind: official | lang: en | last_updated: none shown (NIS 688 as of 2026-01-01) | fetched: 2026-12-09 | translation: none checked | notes: mentions form 6019 for exemption checks.
- S18: https://www.btl.gov.il/English%20Homepage/%d7%9e%d7%99%d7%93%d7%a2%20%d7%9c%d7%a7%d7%94%d7%9c%20%d7%99%d7%a2%d7%93/NewOlim/Pages/Children.aspx | Children - New Olim | publisher: btl | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: S3 | notes: —
- S19: https://www.btl.gov.il/English%20Homepage/%d7%9e%d7%99%d7%93%d7%a2%20%d7%9c%d7%a7%d7%94%d7%9c%20%d7%99%d7%a2%d7%93/NewOlim/Pages/IncomeSupport.aspx | Income support - New Olim | publisher: btl | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: S4 | notes: —
- S20: https://www.btl.gov.il/English%20Homepage/Benefits/Old%20Age%20Insurance/Pages/Specialold-agebenefit.aspx | Special old-age benefit for new immigrant and returning resident | publisher: btl | kind: official | lang: en | last_updated: none shown (2026 figures) | fetched: 2026-12-09 (rendered; via redirect from NewOlim/Pages/OldAgePension.aspx) | translation: S5 | notes: —
- S21: https://www.kolzchut.org.il/he/פטור_מתשלום_דמי_ביטוח_לאומי | פטור מתשלום דמי ביטוח לאומי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-06-03 | fetched: 2026-12-09 | translation: none (English KZ redirects) | notes: olim NI exemption length conflicts with law.
- S22: https://www.kolzchut.org.il/he/ביטוח_בריאות | ביטוח בריאות | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 (but shows 2026 figures via templates) | fetched: 2026-12-09 | translation: none | notes: olim section.
- S23: https://www.kolzchut.org.il/he/גמלת_זיקנה_מיוחדת_לעולים_ולתושבים_חוזרים | גמלת זיקנה מיוחדת לעולים ולתושבים חוזרים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-11-18 (2026 figures) | fetched: 2026-12-09 | translation: English URL redirects away | notes: has the age tables.
- S24: https://www.kolzchut.org.il/he/תנאי_זכאות_לקצבת_זיקנה | תנאי זכאות לקצבת זיקנה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-09-22 | fetched: 2026-12-09 | translation: none | notes: men's age-at-arrival table.
- S25: https://www.kolzchut.org.il/he/זכאות_לגמלת_הבטחת_הכנסה | זכאות לגמלת הבטחת הכנסה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-09-14 | fetched: 2026-12-09 | translation: none | notes: —
- S26: https://www.kolzchut.org.il/he/דמי_אבטלה | דמי אבטלה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-10-21 | fetched: 2026-12-09 | translation: none | notes: no olim-specific content.
- S27: https://www.kolzchut.org.il/he/דמי_ביטוח_לאומי_למי_שלא_עובד | דמי ביטוח לאומי למי שלא עובד | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-10 | fetched: 2026-12-09 | translation: none | notes: —
- S28: https://www.kolzchut.org.il/he/פטור_מתשלום_דמי_ביטוח_לאומי_לעולים_חדשים | פטור מתשלום דמי ביטוח לאומי לעולים חדשים (US) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-03-15 | fetched: 2026-12-09 | translation: none | notes: new 2026 rule.
- S29: https://www.kolzchut.org.il/he/קצבת_ילדים | קצבת ילדים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-09-22 | fetched: 2026-12-09 | translation: none | notes: —
- S30: https://www.kolzchut.org.il/he/מענק_לידה | מענק לידה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-05 | fetched: 2026-12-09 | translation: none | notes: —
- S31: https://www.kolzchut.org.il/he/הצטרפות_תושב_חוזר_לביטוח_בריאות | הצטרפות תושב חוזר לביטוח בריאות | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-01-15 | fetched: 2026-12-09 | translation: none | notes: —
- S32: https://www.kolzchut.org.il/he/דמי_ביטוח_לאומי_לתושבים_חוזרים | דמי ביטוח לאומי לתושבים חוזרים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: possibly stale.
- S33: https://www.kolzchut.org.il/he/פתיחת_תיק_עוסק_עצמאי_במוסד_לביטוח_לאומי | פתיחת תיק עוסק עצמאי במוסד לביטוח לאומי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-03-19 | fetched: 2026-12-09 | translation: none | notes: —
- S34: https://www.kolzchut.org.il/he/עולים | עולים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none | notes: index only; also fetched portal https://www.kolzchut.org.il/he/תושבים_חוזרים (updated 2026-08-31).
- S35: https://he.wikisource.org/wiki/חוק_הביטוח_הלאומי | חוק הביטוח הלאומי [נוסח משולב], התשנ"ה-1995 (§161, §197, §350א, §351(יא)(2), Table A1, Table 16-1) | publisher: wikisource | kind: law | lang: he | last_updated: none shown (includes provisions in force from 2026-01-01 and a 2026 law) | fetched: 2026-12-09 | translation: none | notes: unofficial transcription of the law; the official BTL law PDFs (btl.gov.il/Laws1/) were not read for these sections.
- S36: https://he.wikisource.org/wiki/תקנות_הביטוח_הלאומי_(הוראות_מיוחדות_בדבר_תשלום_דמי_ביטוח) | Special Provisions regulations (contributions), 1971 | publisher: wikisource | kind: law | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: no olim provision; cited by KZ.
- S37: (not used for facts) https://www.btl.gov.il/Laws1/02_0001_195300.pdf | advance-payments regulations 1984 | publisher: btl | kind: law | lang: he | fetched: 2026-12-09 | notes: irrelevant.
- S38: https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/bituach-leumi/ | Bituach Leumi | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-09 (page metadata) | fetched: 2026-12-09 | translation: none | notes: —
- S39: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/timetable-of-aliyah-benefits-for-olim-chadashim/ | Timetable of Aliyah Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-29 (metadata) | fetched: 2026-12-09 | translation: none | notes: savings-plan amount may be stale.
- S40: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/unemployment-procedures/ | Unemployment Procedures | publisher: nbn | kind: organization | lang: en | last_updated: 2026-09-14 (metadata) | fetched: 2026-12-09 | translation: none | notes: qualifying-period wording conflicts with law.
- S41: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/unemployment-benefits-for-new-olim/ | Unemployment Benefits for New Olim | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-01 (metadata) | fetched: 2026-12-09 | translation: none | notes: about Misrad Haklita dmei kiyum, not BTL unemployment.
- S42: https://www.btl.gov.il/benefits/Unemployment/Pages/zakaut.aspx | תנאי הזכאות - אבטלה | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.btl.gov.il/English%20Homepage/Benefits/Unemployment%20Insurance/Pages/Conditionsofeligibility.aspx (not fetched) | notes: —
