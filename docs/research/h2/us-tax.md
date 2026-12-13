# H2: US tax filing and reporting from Israel

Fetched 2026-12-13. Researcher: H2 us-tax agent. Draft task:
`content/tasks/tax/tax_us_return_and_fbar.yaml` (unverified). Fetched text is in
`.fetch-cache/h2-us-tax/` (gitignored); cache file names are given per source below.

## Summary

US citizens and green card holders keep filing a US federal return on their worldwide income
after aliyah, under the same filing test as at home (IRS, US Embassy, NBN). Those living abroad on
April 15 get an automatic 2-month filing extension to June 15, but interest runs from April 15
(26 CFR 1.6081-5, IRS). Foreign accounts totalling more than $10,000 at any time in the year go on
an FBAR (FinCEN Form 114), filed online with FinCEN, due April 15 with an automatic extension to
October 15 (statute P.L. 114-41, FinCEN, IRS). Form 8938 is attached to the return above higher
thresholds for those living abroad (26 CFR 1.6038D-2, IRS, NBN). The foreign earned income exclusion
and foreign tax credit exist and are claimed on a return; advice is needed. Because of the conflict
in Israel, the IRS postponed deadlines falling from 2026-09-30 to 2027-09-30 to 2027-09-30 for
Israel residents (Notice 2026-63). Hebrew-first does not apply: all sources are US and English; no
Israeli page covers US filing.

## Task candidates

### tax_us_return_and_fbar: Keep filing your US tax return and FBAR each year
- Category: tax. Priority important.
- Who: US citizens and US residents (green card holders) wherever they live; FBAR: any US person,
  including minor children.
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `us_person == "yes"`. The existing
  optional question `us_person` ("Are you a US citizen or US tax resident?") fits exactly; no new
  question needed.
- Timing: `fixed_date { month_day: "04-15", year_starts: "04-16" }` (the next April 15 on or after
  arrival), window from 1 January (offset -104..0), `hard_deadline: true` (statutory due date;
  interest and FBAR). Recurs yearly; only the first is shown.
- Facts:
  - F1 [applies_if] US citizens and residents abroad file income tax returns as at home and are taxed
    on worldwide income. | irs_abroad, irs_abroad_filing, irs_pub54, us_embassy_services, nbn_us_tax.
    3 publishers agree (irs, us_embassy, nbn); no statute fetched (26 USC 1, 6012 not read).
  - F2 [steps] Whether you must file depends on gross income, filing status and age (table in Pub 54
    ch. 1); excluded foreign earned income counts as gross income for this test; amounts in US
    dollars. | irs_abroad_filing, irs_pub54. Single publisher.
  - F3 [timing] Regular due date April 15; automatic extension to June 15 for citizens/residents whose
    tax home and abode are outside the US and Puerto Rico; statement attached to the return; interest
    from April 15; weekend/holiday rolls to next business day. | reg_1_6081_5 (law), irs_abroad_2month,
    irs_pub54, nbn_us_tax. 2 publishers agree, one law.
  - F4 [steps] Form 4868 by June 15 gives to October 15 (box for out of the country); discretionary 2
    more months to December 15 by letter sent by October 15; not with Form 2350. | irs_pub54,
    nbn_us_tax (Oct 15; Dec 15 "restrictions may apply"). Agree.
  - F5 [steps/hard] FBAR: US person with a financial interest in or signature authority over foreign
    financial accounts whose combined value exceeded $10,000 at any time in the calendar year. |
    reg_1010_350 (law; the $10,000 is in 1010.306(c)), irs_fbar, irs_abroad_filing, fincen_fbar,
    nbn_us_tax. Agree (fincen law + irs + nbn).
  - F6 [timing/steps] FBAR due April 15, automatic extension to October 15 without a request. |
    plaw_114_41 (law: April 15, max 6-month extension to Oct 15), fincen_due_date_2019, irs_fbar,
    irs_8938_fbar_compare, irs_pub54. Conflict with the regulation (June 30) and NBN wording: see
    Conflicts.
  - F7 [where] FBAR filed electronically via FinCEN's BSA E-Filing System, not with the tax return;
    paper only with a FinCEN exemption. | irs_fbar, irs_8938_fbar_compare, fincen_fbar, nbn_us_tax.
    Agree (2 publishers + NBN); no law text on the e-file route fetched.
  - F8 [steps] Form 8938, living abroad: single/MFS more than $200,000 at year end or $300,000 at any
    time; joint $400,000 / $600,000; only if a return must be filed; does not replace the FBAR. |
    reg_1_6038d_2 (law; "qualified individual under 911(d)(1)"), irs_8938_who, irs_8938_fbar_compare,
    nbn_us_tax. Agree.
  - F9 [steps] FEIE and FTC exist, claimed only on a filed return; no FTC on excluded income. |
    irs_abroad, irs_feie, irs_ftc, nbn_us_tax. Agree. FEIE amount: IRS page stale (stops at 2023);
    NBN $130,000 (2025). Not shown.
  - F10 [steps] Form 3520 for foreign trusts (may include foreign pension plans) and gifts over
    $100,000 from foreign persons. | irs_abroad, irs_abroad_filing. Single publisher. Shown as a pointer.
  - F11 [steps] FBAR records (name, number, bank name/address, type, max value) kept 5 years from the
    FBAR due date. | irs_fbar. Single publisher (regulation 1010.420 not fetched).
  - F12 [notes_if] Israel relief: Notice 2026-63 (IR-2026-116, 2026-09-30) postpones deadlines from
    2026-09-30 through 2027-09-30 to 2027-09-30 for those with principal residence or business in
    Israel, the West Bank, Gaza; automatic from the last return's address, others call the disaster
    hotline. FinCEN gave matching FBAR relief for the 2023 and 2024 notices (FIN-2024-NTC5); no FinCEN
    notice for 2026-63 is listed on FinCEN's FBAR page. | irs_israel_relief_2027, irs_notice_2026_63,
    fincen_israel_relief_2024. Single publisher for the 2027 relief.
  - F13 [notes_if] A child files their own FBAR; a parent or guardian files/signs if the child can't;
    US person includes minor children. | fincen_filing_child, fincen_us_person. Single publisher.
  - F14 [notes_if] Behind on filing: file late FBARs as soon as possible; Streamlined procedures exist.
    | irs_fbar, nbn_us_tax (gives conditions: 3 years of returns, 6 years of FBARs, etc.; not shown).
  - F15 [notes_if] Treaty saving clause: US treaties generally don't reduce US tax for US citizens,
    with exceptions. | irs_pub54 only. NBN: treaty Art. 21 excludes US Social Security benefits for
    Israeli residents (treaty not fetched; not shown). Pub 54 also notes deductions for Israeli
    charities under the treaty if you have Israeli-source income (not shown).
  - F16 [notes_if] US Embassy lists IRS Certified Acceptance Agents (W-7, returns) and local
    accountants, no endorsement. | us_embassy_tax_prep. Single publisher.
  - F17 [notes_if] Israeli bank may ask for a declaration that the last 3 years of US returns and FBARs
    were filed; banks require W-9. | nbn_us_tax only (W-9 already in `banking_open_account`).
- Agreement: F1, F3, F5, F7, F8, F9 agree across 2+ publishers (F3, F5, F6, F8 with law text). F2, F4
  partly, F10-F13, F15, F16, F17 single publisher.

Related existing items (not duplicated): `banking_open_account` (W-9 / FBAR pointer note; could link
to this task), `tax_foreign_income_reporting` (Israeli side; referenced in a note),
`btl_us_social_security_exemption` (US social security vs Bituach Leumi).

Not made into tasks: PFIC / Form 8621 for Israeli mutual funds (NBN only), child tax credit / SSN
for children (NBN; fits the H3 "registering the baby with the US" topic), state returns (NBN only),
ITIN for a non-US spouse (NBN, Embassy pointer), renouncing citizenship.

## Documents

None new.

## Questions needed

None: `us_person` exists. Note its wording covers green card holders ("US tax resident").

## Conflicts

- FBAR due date. 31 CFR 1010.306(c) (eCFR, last amended 2016-12-23): June 30 of the next year. P.L.
  114-41 sec. 2006(b)(11) (2015-07-31): April 15, maximum extension to October 15; FinCEN notice
  (2019-03-06), IRS FBAR page (2026-07-30), Pub 54 (2026-04-30), NBN (2026-10-25): April 15. Both
  are law; the statute governs and the regulation was not updated. Shown: April 15 / October 15 (also
  the earliest date, so conservative). Left open in YAML because law_wins can't tell statute from
  regulation; owner to confirm.
- FBAR extension condition. IRS / FinCEN: automatic to October 15, no request. NBN (2026-10-25):
  extended "if you have a valid extension" for the income tax return. NBN is newer but the statute
  and FinCEN notice (no condition) support IRS. Shown: automatic.
- FBAR and pensions (not a strict conflict). NBN counts Israeli pension accounts; the IRS FBAR page
  exempts accounts in an IRA or retirement plan, which the regulation limits to US-code plans. No
  IRS/FinCEN statement on Israeli pensions or keren hishtalmut. Reader text leaves pensions out.

## Hebrew vs English

Not applicable: US topic; no Hebrew pages. The Israeli Tax Authority side is in
`tax_foreign_income_reporting`.

## Unfetchable / dead

- https://il.usembassy.gov/u-s-citizen-services/local-resources-of-u-s-citizens/taxes/ and
  https://il.usembassy.gov/u-s-citizen-services/taxes/ : 404 (guessed URLs, not cited). Real pages
  found by search and fetched.
- Not fetched (not needed / out of time): US-Israel income tax treaty text (would source NBN's Art. 21
  Social Security point), 26 USC 6012 and 1.6012-1 (filing duty in law), 31 CFR 1010.420 (records),
  IRS Streamlined procedures page, FinCEN Form 114 instructions.

## Sources

All fetched 2026-12-13, language en, no translation.
- irs_abroad: https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad | irs | official | 2026-10-20
- irs_abroad_filing: .../us-citizens-and-resident-aliens-abroad-filing-requirements | irs | official | 2026-09-28
- irs_abroad_2month: .../us-citizens-and-resident-aliens-abroad-automatic-2-month-extension-of-time-to-file | irs | official | 2026-02-07
- irs_pub54: https://www.irs.gov/publications/p54 (Publication 54, 12/2025) | irs | official | 2026-04-30
- irs_fbar: https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar | irs | official | 2026-07-30
- irs_8938_fbar_compare: https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements | irs | official | 2026-09-19
- irs_8938_who: https://www.irs.gov/businesses/corporations/do-i-need-to-file-form-8938-statement-of-specified-foreign-financial-assets | irs | official | 2026-09-20
- irs_feie: https://www.irs.gov/individuals/international-taxpayers/foreign-earned-income-exclusion | irs | official | 2026-06-12 | amounts stale (to 2023)
- irs_ftc: https://www.irs.gov/individuals/international-taxpayers/foreign-tax-credit | irs | official | 2026-07-09
- irs_fatca_summary: https://www.irs.gov/businesses/corporations/summary-of-fatca-reporting-for-us-taxpayers | irs | official | 2026-09-19 | read, not cited
- irs_israel_relief_2027: IRS newsroom IR-2026-116 (URL in YAML) | irs | official | 2026-09-30 | cache irs_israel_relief_2027.*
- irs_notice_2026_63: https://www.irs.gov/pub/irs-drop/n-26-63.pdf | irs | official | none shown | cache n2663.txt
- reg_1_6081_5: eCFR 26 CFR 1.6081-5 | irs | law | last amended 2020-01-30
- reg_1_6038d_2: eCFR 26 CFR 1.6038D-2 | irs | law | last amended 2016-12-30
- reg_1010_350, reg_1010_306: eCFR 31 CFR 1010.350, 1010.306 | fincen | law | last amended 2016-12-23
- plaw_114_41: https://www.congress.gov/114/plaws/publ41/PLAW-114publ41.htm sec. 2006(b)(11) | us_congress | law | approved 2015-07-31
- fincen_fbar: https://www.fincen.gov/report-foreign-bank-and-financial-accounts | fincen | official | none shown
- fincen_due_date_2019: https://www.fincen.gov/system/files/shared/FBAR_Due_Date_20190306.pdf | fincen | official | 2019-03-06
- fincen_israel_relief_2024: https://www.fincen.gov/system/files/shared/FinCEN-FBAR-Israel-Related-Relief-Notice-FINAL508.pdf | fincen | official | 2024-10-11
- fincen_filing_child: https://www.fincen.gov/filing-child | fincen | official | none shown
- fincen_us_person: https://www.fincen.gov/who-united-states-person | fincen | official | none shown
- us_embassy_services: https://il.usembassy.gov/services/ | us_embassy | official | 2026-11-23 (page metadata)
- us_embassy_tax_prep: https://il.usembassy.gov/tax-preparation-services/ | us_embassy | official | 2025-04-08 (metadata)
- nbn_us_tax: https://www.nbn.org.il/life-in-israel/finances/taxes/us-tax-compliance/ "U.S.-Israel Income Tax Update 2026" | nbn | organization | 2026-10-25 | guest article by a CPA firm; NBN disclaims it as the writer's opinion. Existing items cite the same title at another NBN URL (`nbn_tax_update_2026` in `tax_foreign_income_reporting`): check whether one redirects.

## For the main session

- Proposed publisher ids (add to `PUBLISHER_NAMES` in `src/app/verification.ts` and WRITING.md; the
  test `tests/app/publisher-names.test.ts` fails until then): `irs` ("the IRS"; its regulations in
  26 CFR as kind law), `fincen` ("FinCEN"; 31 CFR 1010 as kind law), `us_congress` ("US law" or "the
  law"; statutes), `us_embassy` ("the US Embassy in Israel").
- Proposed conflict entries (new "US tax" section, prefix `USTAX-`):
  - USTAX-1. FBAR due date: regulation 31 CFR 1010.306(c) says June 30; statute P.L. 114-41 sec.
    2006(b)(11), FinCEN (2019), IRS (2026) and NBN (2026) say April 15 with an extension to October
    15. Shown: April 15 / October 15 (statute; also the earliest). Affects `tax_us_return_and_fbar`.
  - USTAX-2. FBAR extension condition: IRS/FinCEN automatic to October 15, no request; NBN (2026-10-25)
    ties it to an income tax extension. Shown: automatic. Affects `tax_us_return_and_fbar`.
- Owner questions (docs/blockers.md):
  1. Recurring yearly steps: this task (and the self-employed Israeli return) recur every year, but
     the engine shows only the first due date. Keep "first April 15 after arrival", or support yearly
     recurrence / a whenever-style "every year by April 15" item?
  2. Statute over regulation (USTAX-1): may a conflict between two law texts be `law_wins` resolved in
     favor of the later statute?
  3. Should the Israel-relief note (deadline 2027-09-30) stay, given it expires and must be refreshed
     each year the IRS renews it?
- Question changes: none.
- Tests: `npm run validate` OK (task warns unverified, 14 open notes). Persona and matrix snapshots
  change: the new task appears for personas with `us_person: yes` (family,
  licensed_professions_2026, teacher_english_2023) and as "maybe"/"unplaced" for others; snapshots
  were NOT updated because the same diffs also contain other H2 agents' new tasks
  (`tax_foreign_income_exemption_end`, `btl_unemployment_benefit`, `tax_coordination`,
  `work_employee_rights_check`, `moia_business_support`). Update once all H2 tasks are merged.
- Suggested small changes (not made): `banking_open_account` FBAR note could point to this task.
