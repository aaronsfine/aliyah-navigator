# H2: employee rights, payslips and tax coordination

Fetched 2026-12-13. Researcher: H2 employee-rights agent. Draft tasks (both unverified):
`content/tasks/work/work_employee_rights_check.yaml` and `content/tasks/tax/tax_coordination.yaml`.
Fetched text is in `.fetch-cache/h2-employee-rights/` (gitignored); cache file names are given per
source below.

## Summary

Every employee in Israel has a few rights an oleh should check at each new job: a written notice of
the terms within 30 days of starting (Notice to Employee law), a monthly payslip by the 9th day after
payday with a fixed list of contents (Wage Protection law and its schedule), at least the minimum wage
(Minimum Wage law; from 2026-04-01 NIS 6,443.85 a month / NIS 35.40 an hour), the pension already
covered by `work_pension_employee`, and form 101 within a week of starting (income tax withholding
regulations), already covered for credit points by `tax_credit_points_employee`. Someone with more
than one employer or taxable income in a tax year needs tax coordination (tiyum mas) or the extra
employer withholds at the top rate; Bituach Leumi contributions are coordinated separately.

## Existing tasks: overlap and what was done

- `work_pension_employee`: pension rates, waiting period, 60-day fund choice. Not repeated; the new
  task points to it by title and only says the payslip shows the contributions.
- `tax_credit_points_employee` and `doc_tax_form_101`: form 101 with the Teudat Oleh. Not repeated;
  the new task adds the 7-day deadline from the regulations (reg. 2(a)) and the top-rate withholding
  when form 101 is missing (reg. 5(a)). Suggestion below: add the 7-day deadline and `withholding_regs`
  to those two items too (it would give their single-source step a law source).
- `tax_2026_israeli_income_exemption` already mentions tiyum mas through form 116ע; the new
  `tax_coordination` task is the general procedure and doesn't touch the exemption.
- Severance: the 6% employer severance contribution is in `work_pension_employee`; nothing new written.

## Task candidates

### work_employee_rights_check: When you start a job, check your terms notice, payslip and minimum wage
- Category: work
- Who it applies to: olim who are employees (F1).
- Rule sketch: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `employee in work_situation`
  (same rule as `tax_credit_points_employee`). `age_on: today` for the under-18 note.
- Timing: `whenever`, trigger "When you start a new job" (F2).
- Facts:
  - F1 [applies_if] The notice law does not apply to a job of 30 days or less (7 for a minor) (s.9).
    The payslip duty applies to every employer except a private person employing someone outside
    their business, e.g. a household worker (s.24(d)). | sources: notice_law, wage_protection_law,
    kz_notice, kz_payslip. Agree (2 publishers, law).
  - F2 [timing] No time from arrival; the employer's deadlines run from the start of work. Whenever
    step is our reading. | sources: notice_law (wording only)
  - F3 [steps / hard] Written notice of terms no later than 30 days from the first day of work (7 days
    for a minor) (s.1). Contents (s.2(a)): employer and employee identity; start date and, for a fixed
    term, the period (or that it is open-ended); main duties; direct manager's name or title; total
    pay and pay dates (or grade under a collective agreement); normal working day or week; weekly rest
    day; types of employer and employee social-benefit payments and the bodies they go to; the union
    and its address if a collective agreement applies. A written contract with all of this satisfies
    the duty (s.2(d)). | sources: notice_law, kz_notice, labor_notice_sample (sample form with the
    same fields plus the pay basis), nbn_employee_benefits (30 days; contract can satisfy it). Agree
    (law + official + KZ + NBN).
  - F4 [steps / hard] A change in the terms must be notified within 30 days (7 for a minor), except
    a change from the law, a payment update under law or agreement, or one shown on the payslip
    (s.3). | sources: notice_law, kz_notice, nbn_employee_benefits (30 days). Agree.
  - F5 [steps] The notice is given automatically; a worker who didn't get it in the first month may
    ask for it. | sources: kz_notice only (soft fact, Hebrew KZ).
  - F6 [steps / hard] Monthly pay is due at the end of the month it is for (Wage Protection s.9); the
    "determining day" is the 9th day after the pay date (s.1); the payslip must be given no later than
    that day (s.24(c)); example: May's payslip by June 9 (KZ). | sources: wage_protection_law,
    kz_payslip. Agree.
  - F7 [steps] Payslip contents (schedule items 1-9): employer and employee details; start date and
    seniority; job percentage or pay basis (and grade); the pay period, work days and hours in the
    workplace and actually worked; vacation and sick days used and left; hourly value, regular pay, other
    payments by type and units (overtime, rest-day work, productivity, convalescence, vacation, sick
    pay, reserve-duty pay); totals subject to income tax and to Bituach Leumi, with year-to-date totals;
    pay counted for pension rights; deductions (income tax, Bituach Leumi, health insurance, provident
    fund by fund, others, total); employer's social contributions; gross and net; payment method and
    account; monthly and hourly minimum wage for the period (by age if under 18). | sources:
    wage_protection_law, kz_payslip. Agree. NBN's salary-stubs article (2026-05-12) describes gross,
    deductions and net but its figures are stale (2023 tax brackets, 2024 point value) and it reverses
    the pension rates (employer 6% / employee 6.5%, against the extension orders used in
    `work_pension_employee`): not cited.
  - F8 [steps / hard] Minimum wage (age 18+): full-time monthly, daily or hourly minimum; part-time in
    proportion (law s.2). Counted: base or combined pay, cost-of-living pay, fixed supplement; not
    counted: family, seniority and shift supplements, premiums, 13th salary, annual bonuses, expense
    refunds incl. meals and travel (s.3). Amounts from 2026-04-01: NIS 6,443.85 a month, NIS 35.40 an
    hour (182-hour month), NIS 297.4 (5-day week) / 257.75 (6-day week) a day. | sources:
    minimum_wage_law, kz_minimum_wage, btl_minimum_wage (BTL also gives NIS 34.64 for a 186-hour
    month). Agree. The amounts change (raised each April 2023-2026 per KZ's table); no rule for the
    next raise was fetched.
  - F9 [steps] The right can't be waived, also during trial, training or apprenticeship periods; under
    18 a lower youth minimum applies. | sources: kz_minimum_wage (waiver, training); wage_protection_law
    schedule item 9 and kz_minimum_wage (youth minimum). Soft; KZ Hebrew.
  - F10 [steps / hard] Form 101: fill it in within a week of starting work or on the first payday,
    whichever is first, and on each January 1; report a change within a week (reg. 2(a),(d)). An
    employer pays tax at the maximum rate on a declared extra job's salary, or when no form 101 (or
    no other-income section) was filled (reg. 5(a)). Attach the Teudat Oleh for the oleh credit points.
    | sources: withholding_regs, kz_form_101 (7 days, Teudat Oleh, top rate). Agree.
  - F11 [where / hard] If the employer refuses: complaint to the Ministry of Labor (its labor-law
    enforcement unit) or a claim at the labor court, or both. | sources: kz_notice, kz_payslip,
    kz_minimum_wage (complaint and court); notice_law s.5(a) (regional labor court's sole
    jurisdiction). The ministry-complaint part is KZ only.
  - F12 [notes_if / hard] Court can award compensation without damage; for a knowing breach up to
    NIS 15,000 (indexed each January 1 from the July 2011 index) (s.5(b)); if no notice was given, the
    employer bears the burden of proof on a disputed term (s.5A). | sources: notice_law, kz_notice.
    Agree; the current indexed figure was not found. Kol Zchut's payslip page gives a similar
    compensation of up to NIS 5,000 per payslip (2009 base, indexed): KZ only (Wage Protection s.26
    was not read), not used.
- Agreement: F1, F3, F4, F6-F8, F10, F12 agree across law and Kol Zchut (and an official page where
  given). F5, F9 rest on Hebrew Kol Zchut (soft). F11's ministry route is single source. F2 is ours.
- Problems: the minimum-wage amounts expire with the next raise; the compensation cap is a base
  amount; the Ministry of Labor sample form is undated.

### tax_coordination: Coordinate your income tax if you have more than one job or income
- Category: tax
- Who it applies to: employees with more than one employer or taxable income in a tax year (F13).
  We don't ask this, so the rule is every oleh employee, and the step is a `whenever` step.
- Rule sketch: same as above.
- Timing: `whenever`, trigger "When you have more than one job or taxable income in the same tax
  year".
- Facts:
  - F13 [applies_if] Needed by employees with more than one employer in a tax year, also if the jobs
    didn't overlap (changed jobs); with taxable Bituach Leumi pay that replaces salary (maternity,
    unemployment, reserve duty) or a pension besides salary; pensioners with several payers. Business
    income isn't part of form 101 (small-business owners may coordinate). | sources: kz_tax_coordination,
    kz_form_101, withholding_regs (reg. 5(e): reduced rate for more than one employer or other
    taxable income; reg. 10: the assessing officer may adjust withholding), nbn_tium_mas (more than
    one salary). Agree.
  - F14 [steps / hard] An employee with an extra job must declare it at one employer (reg. 2(b)); the
    employer then withholds at the maximum rate unless coordinated (reg. 5(a)); 47% per KZ. | sources:
    withholding_regs, kz_tax_coordination, kz_form_101, nbn_tium_mas (highest rate). Agree; the 47%
    figure is KZ only, so the task says "top rate".
  - F15 [steps] Apply online in the Tax Authority personal area (register, identify, enter expected
    income per employer/payer, choose reliefs), with each employer's deductions file number (tik
    nikuyim) and a payslip from each; or form 116 to the assessing office by mail or at its
    information desk. | sources: kz_tax_coordination; nbn_tium_mas agrees on online and tik nikuyim.
  - F16 [steps] Approvals for each employer/payer, downloaded and given to each; can be done at the
    start of the tax year, before the first salary; redo after changes; mid-year correction returns
    excess tax in the next salary; after the year no coordination, refund up to 6 years. | sources:
    kz_tax_coordination (all); nbn_tium_mas (give each employer its approval).
  - F17 [steps] An approval is valid for one tax year (Jan 1 - Dec 31); the Tax Authority often
    extends it automatically (a letter in the personal area); otherwise a temporary extension, then
    retroactive top-rate withholding. | sources: kz_tax_coordination only. The 2026 temporary
    extension dates (2026-04-13; pensioners 2026-05-13) have passed and are not used.
  - F18 [steps / notes_if] Bituach Leumi contributions are coordinated separately; BTL coordination is
    needed if monthly income from the main employer is below NIS 7,703 or from all employers above
    NIS 51,910 (from 2026-01-01); done online on BTL's site; past years too. | sources:
    kz_tax_coordination (separate, recommended), btl_contribution_coordination (thresholds, online).
    The thresholds are BTL only.
  - F19 [cost] Free, and you can do it yourself. | sources: kz_tax_coordination only.
  - F20 [notes_if] No online coordination for 9+ income sources, kibbutz residents, pensioners
    without fixed rights, early medical provident-fund withdrawals: at the assessing office by
    appointment. | sources: kz_tax_coordination only.
- Agreement: F13, F14 agree (law + KZ + NBN). F15, F16 KZ with partial NBN. F17, F19, F20 KZ only.
  F18 thresholds BTL only.
- Problems: the Tax Authority's own pages (gov.il) are unfetchable; NBN's article is from 2023.

Not made into tasks: severance pay (pension task has the contributions), notice before dismissal or
resignation, vacation, sick pay and convalescence pay (each is its own topic; NBN's figures on them
are partly stale), the 2026 olim Israeli-income exemption (own task).

## Documents

None new. Form 101 is `doc_tax_form_101`; form 116 is filed at the office and not a document the
oleh gets beforehand.

## Questions needed

- Optional (proposal, not made): `income_sources` or a boolean `more_than_one_job` (multi or boolean,
  not sensitive beyond `work_situation`), so `tax_coordination` shows only to those who need it. Values
  could be: more than one employer this year; a pension; Bituach Leumi pay (unemployment, maternity,
  reserve duty). Needs an owner decision; the `whenever` step works without it.

## Conflicts

- Proposed WORK-32. Whether the notice of terms is an employment contract. Ministry of Labor sample
  notice form (gov_labor, undated): the notice is not an employment agreement, only the employer's
  statement of the main terms. NBN "Employee Benefits" (guest article, 2026-08-13): the notice
  constitutes an employment agreement. Law s.2(d): a written contract containing all the details
  satisfies the duty (silent on the reverse). Not a hard fact; the task uses the law's wording and
  doesn't characterize the notice. Kept open.
- Proposed TAX-5. How long a tax-coordination approval takes. Kol Zchut (2026-08-17): usually
  immediate; up to 5 working days if the office must handle it. NBN (2023-08-09): a proforma online,
  then an official approval by mail in one to two weeks. Not a deadline; newer wins (Kol Zchut) and
  the task shows it with a source note. Kept open until the Tax Authority page is read.
- Wording difference, not a conflict: the regulations say "maximum rate", Kol Zchut says 47%.

## Hebrew vs English

- NBN's English pages: "Employee Benefits" (2026) agrees with the Hebrew law on the 30-day notice.
  "Understanding Israeli Salary Stubs" (updated 2026-05-12) still shows 2023 tax brackets and a 2024
  credit-point value, and states the pension split the other way round from the extension orders.
  "Tium Mas" (2023) links to a misim.gov.il address that looks outdated and says approvals come by
  mail. No English official pages were read.

## Unfetchable / dead

- https://www.gov.il/he/pages/work-rights-working-conditions-notification (Ministry of Labor page on
  the notice of terms; 301 then 403). Would upgrade `work_employee_rights_check` (steps, notes).
- https://www.gov.il/he/service/work-rights-violation-complaints (Ministry of Labor complaint
  service; not tried, gov.il HTML). Would give `where` a second publisher.
- https://www.gov.il/he/service/tax-coordination-online (Tax Authority online coordination; 403).
  https://www.gov.il/he/departments/guides/income-tax-guide-for--tax-relief-and-tax-coordination
  (Tax Authority guide; not tried). Would upgrade `tax_coordination` (steps, cost, notes).
- https://www.gov.il/BlobFolder/policy/enforcement-instruction-digital-payment-protection-regulations-2017/he/procedures_HanchayatAchifaTlushSachar2017.pdf
  (Ministry of Labor enforcement instruction on electronic payslips; not fetched; the electronic
  payslip rules were left out of the task).
- Kol Zchut title guesses that returned 404 (not real pages, not cited): הודעה_לעובד_על_תנאי_העבודה,
  תיאום_מס, הודעה_לעובד_על_תנאי_עבודה, הודעה_על_תנאי_עבודה, עולים_חדשים_בעבודה. Wikisource title
  guess with "ותהליכי" returned 404; the correct title uses "והליכי".

## Sources

- notice_law: https://he.wikisource.org/wiki/חוק_הודעה_לעובד_ולמועמד_לעבודה_(תנאי_עבודה_והליכי_מיון_וקבלה_לעבודה)
  | Notice to Employee and Job Candidate Law, 2002 (ss.1-3, 5, 5A, 9) | publisher: knesset | kind: law |
  lang: he | last_updated: 2025-11-17 (last Wikisource revision) | fetched: 2026-12-13 | translation:
  none | cache: law_notice.*
- wage_protection_law: https://he.wikisource.org/wiki/חוק_הגנת_השכר | Wage Protection Law, 1958 (s.1
  "determining day", s.9, s.24, schedule) | publisher: knesset | kind: law | lang: he | last_updated:
  2025-12-04 | fetched: 2026-12-13 | cache: law_wage.*, law_wage_s24.txt, law_wage_schedule.txt,
  law_wage_s9.txt, law_wage_hayom.txt
- minimum_wage_law: https://he.wikisource.org/wiki/חוק_שכר_מינימום | Minimum Wage Law, 1987 (ss.2-3) |
  publisher: knesset | kind: law | lang: he | last_updated: 2026-08-26 | fetched: 2026-12-13 | cache:
  law_minwage.*, law_minwage_2_3.txt
- withholding_regs: https://he.wikisource.org/wiki/תקנות_מס_הכנסה_(ניכוי_ממשכורת_ומשכר_עבודה) | Income
  Tax (Withholding from Salary and Wages) Regulations, 1993 (regs. 2, 5, 9, 10) | publisher:
  gov_finance | kind: law | lang: he | last_updated: 2026-02-16 | fetched: 2026-12-13 | cache:
  regs_withholding.*, regs_2_10.txt | notes: `salary_certificate_form_106` cites the same regulations
  on Nevo; the Wikisource copy is the one to use (rule 7)
- labor_notice_sample: https://www.gov.il/BlobFolder/generalpage/work-rights-working-conditions-notification/he/workers-rights_admission-to-work_work-rights-working-conditions-notification_Hodaa-Pirot.pdf
  | Sample notice to employee (terms of work) | publisher: gov_labor | kind: official | lang: he |
  last_updated: none shown | fetched: 2026-12-13 (plain fetch answered 200) | cache:
  labor_notice_form.pdf/.txt
- kz_notice: https://www.kolzchut.org.il/he/הודעה_על_תנאי_העבודה | publisher: kol_zchut | kind:
  kol_zchut | lang: he | last_updated: 2025-12-09 | fetched: 2026-12-13 | cache: kz_notice.*
- kz_payslip: https://www.kolzchut.org.il/he/תלוש_שכר | publisher: kol_zchut | lang: he |
  last_updated: 2026-01-11 | fetched: 2026-12-13 | cache: kz_payslip.*
- kz_minimum_wage: https://www.kolzchut.org.il/he/שכר_מינימום | publisher: kol_zchut | lang: he |
  last_updated: 2026-11-30 | fetched: 2026-12-13 | cache: kz_minwage.*
- kz_form_101: https://www.kolzchut.org.il/he/טופס_101 | publisher: kol_zchut | lang: he |
  last_updated: 2026-02-12 | fetched: 2026-12-13 | cache: kz_form101.*
- kz_tax_coordination: https://www.kolzchut.org.il/he/תיאום_מס_הכנסה | publisher: kol_zchut | lang: he
  | last_updated: 2026-08-17 | fetched: 2026-12-13 | cache: kz_teum.*
- kz_deductions: https://www.kolzchut.org.il/he/ניכויים_משכר_העובד | publisher: kol_zchut | lang: he |
  last_updated: 2026-02-10 | fetched: 2026-12-13 | notes: read for context, not cited | cache:
  kz_deductions.*
- btl_minimum_wage: https://www.btl.gov.il/Mediniyut/GeneralData/Pages/שכר%20מינימום.aspx | publisher:
  btl | kind: official | lang: he | last_updated: none shown (table "from 01.04.2026") | fetched:
  2026-12-13 | cache: btl_minwage.*
- btl_contribution_coordination: https://www.btl.gov.il/Insurance/Teum/Pages/mizakay.aspx | When must
  you coordinate contributions | publisher: btl | kind: official | lang: he | last_updated: none shown
  (amounts "from 01.01.2026") | fetched: 2026-12-13 | cache: btl_teum.*
- nbn_employee_benefits: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/employee-benefits/
  | Employee Benefits (guest article by a law firm) | publisher: nbn | kind: organization | lang: en |
  last_updated: 2026-08-13 | fetched: 2026-12-13 | cache: nbn_benefits.*
- nbn_tium_mas: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/tium-mas-coordination-of-income-tax/
  | Tium Mas (Coordination of Income Tax) (guest article by a CPA) | publisher: nbn | kind:
  organization | lang: en | last_updated: 2023-08-09 | fetched: 2026-12-13 | cache: nbn_tium.*
- nbn_salary_stubs: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/understanding-israeli-salary-stubs/
  | Understanding Israeli Salary Stubs | publisher: nbn | kind: organization | lang: en | last_updated:
  2026-05-12 | fetched: 2026-12-13 | notes: stale figures; not cited | cache: nbn_stubs.*

## What would raise the tasks to source_checked

- `work_employee_rights_check`: a second publisher for the Ministry of Labor complaint route (the
  ministry's complaint page); settle WORK-32; the current indexed compensation cap (or drop the
  figure); accept that the minimum-wage figures need an update each raise; run `npm run check-links`.
- `tax_coordination`: read the Tax Authority's coordination service page and guide (gov.il, in a
  browser) for the procedure, cost, approval time and online exclusions; settle TAX-5; a question
  that narrows who sees it would remove the timing note.

## For the main session

- New task ids: `work_employee_rights_check` (work, important, whenever: "When you start a new job")
  and `tax_coordination` (tax, important, whenever: "When you have more than one job or taxable income
  in the same tax year"). Both: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `employee in
  work_situation`.
- Publisher ids used: `knesset`, `gov_finance`, `gov_labor`, `kol_zchut`, `btl`, `nbn`. All exist
  (`gov_labor` is in `PUBLISHER_NAMES`); none to add.
- docs/content-conflicts.md: add WORK-32 (notice is or isn't a contract) in the Work section and
  TAX-5 (approval time) in the Tax section, with the values above. Check the next free numbers first.
- docs/blockers.md / owner questions:
  1. Add a question about more than one job or income source (see "Questions needed"), or keep
     `tax_coordination` as a whenever step for every employee?
  2. Show the minimum-wage amounts (they expire with each raise, last on 2026-04-01) or only say
     "check the current amount on your payslip"?
- Suggested small changes to existing items (not made): `tax_credit_points_employee` step 1 and
  `doc_tax_form_101.how_to_obtain` could add "within a week of starting or by the first payday,
  whichever is first; and within a week of any change" with `withholding_regs` (Wikisource) as a law
  source, which would give their form-101 step a second publisher. `salary_certificate_form_106`
  cites the same regulations on Nevo; swap to the Wikisource URL (research rule 7).
- docs/sources.md: no dead links among cited sources; unfetchable gov.il pages listed above.
- docs/gov-il-pages.md candidates: work-rights-working-conditions-notification (1 task),
  work-rights-violation-complaints (1 task), tax-coordination-online and the tax-relief guide (1 task).
- `npm run validate`: OK (no errors); both tasks warn "unverified (6 open notes for review)".
