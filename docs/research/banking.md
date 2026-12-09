# Banking, pensions and money

Fetched 2026-12-09. Researcher: banking topic agent.

Scope: olim, including ezrach oleh (EO) and katin chozer (KC), where the sources allow. Returning
residents are out of scope for v1 (short note at the end). Tax topics (foreign income reporting,
the 2026 reform, the foreign-currency deposit exemption and form 2402) are in `tax.md` and are not
repeated here. The sal klita meeting at the Ministry of Aliyah is in `aliyah-ministry.md`; this
file covers only the bank side of it.

## Summary
Soon after arrival an oleh opens an Israeli current account. The absorption basket is paid only
into an Israeli account, and the bank stamps the airport "Note of Future Bank Account" form for
the Ministry of Aliyah. By law a Teudat Oleh counts as an ID card at the bank for 30 days from
issue. Banks must check the source of money transferred from abroad, so olim should have
documents ready. No source found a legal fee exemption for olim. Banks' olim packages are
commercial offers that differ per bank. Every resident can choose a fixed-price fee track. Once
employed, an oleh is covered by the mandatory pension extension order: 6% employee and 6.5% +
6% employer, starting after 6 months, or from day one if already insured. The employee should pick
a fund within 60 days, or the employer will choose a default fund. Self-employed olim must
deposit a minimum share of their income in a pension fund by the end of each tax year.

## Task candidates

### banking_open_account: Open an Israeli bank account and get the airport bank form stamped
- Category: banking
- Who it applies to: every oleh who will receive the absorption basket or other payments (F1).
  EO and KC too, but the ID rules differ for Teudat Zakaut holders (F4).
- Rule sketch: all `aliyah_basis` values; due soon after `arrival_date` (recommendation, F2). Show
  before `aliyah-ministry` sal klita appointment. Variant note when `has_partner` = true (joint
  account, both present).
- Facts:
  - F1 [applies_if] The Ministry of Aliyah pays the absorption basket automatically into the oleh's
    Israeli bank account, and asks for the account details as soon as possible. NBN: at the Misrad
    HaKlita meeting you hand in the bank's account confirmation so the monthly payments can start.
    | sources: S18, S19, S20 (also aliyah-ministry.md F1)
  - F2 [timing] No legal deadline. MoIA says "as soon as possible", and NBN says it happens in the
    first days after aliyah, before the MoIA meeting. The basket can be claimed up to 1 year from
    aliyah (S18). Leumi says an account can be opened only after aliyah (per-bank rule, S25). The
    AML order does let a bank identify someone who starts opening an account abroad using that
    country's ID documents (sec. 3(a)(7)), so other banks may differ. | value: recommendation,
    first days after arrival | sources: S18, S19, S20, S25, S13
  - F3 [steps] Book an appointment (many banks require one). If married, open a joint account, with
    both spouses present, to receive the basket as a family. You sign tax-residency and
    anti-money-laundering declarations. Deposit some cash or a cheque so the account is active,
    because MoIA cannot pay into an inactive account. The bank stamps the Note of Future Bank
    Account, which you keep for MoIA. If you already have an Israeli account (e.g. EO, KC), update
    it with your ID number and Teudat Oleh/Zakaut. | sources: S19, S20 (both NBN, one publisher);
    joint account and both present also aliyah-ministry.md (MoIA booklet, Kol Zchut); KYC
    declarations S13 (sec. 2א)
  - F4 [documents] Teudat Zehut, or the Teudat Oleh: by law it counts as an ID card for bank
    identification for 30 days from the day it was issued (AML order sec. 3(a)(1)). NBN adds that a
    Teudat Zakaut holder must already have a Teudat Zehut. Also bring: the Note of Future Bank
    Account; your foreign tax ID (SSN for US citizens, who also fill in a W-9); and, at Leumi,
    documents showing your foreign citizenship. | value: Teudat Oleh valid as ID for 30 days |
    sources: S13 (law), S19, S20, S21, S25. Teudat Zakaut rule: S19 only
  - F5 [where] A bank branch. Kol Zchut: adults can also open an account online with remote
    identification. Leumi: online only once you hold an Israeli ID card. A bank must let every
    resident open a credit-balance current account unless it has a "reasonable refusal" reason. It
    must give a written decision, with reasons, within 10 business days of the request, the
    documents or the branch visit, whichever is latest. It may ask only for documents relevant to
    the decision. Complaints go to the bank's public-enquiries unit. | sources: S14 (BOI
    directive 422, secs. 1, 7-9), S11, S25
  - F6 [cost] None of the fee rules or Bank of Israel guides I read gives olim an exemption or
    discount (S15, S16, S17). Discounts in the rules are for senior citizens and people with 40%+
    disability. Banks offer olim packages as commercial offers: Leumi lists a current-account fee
    exemption, cheque-book and credit-card fee benefits, an opening bonus and benefits on funds
    from abroad, with terms on its site (S25). NBN says banks usually waive or reduce fees for new
    olim for a limited time and fees return afterwards (S21). Every resident can join the
    supervised basic track (up to 10 direct-channel actions and 1 teller action a month, capped at
    NIS 10/month) or the extended track (50 + 10, not price-capped, about NIS 20-30). | value: basic
    track max NIS 10/month | sources: S12, S16, S15 (defs.), S21, S25
  - F7 [notes_if] The fee rules on Wikisource already contain an amendment taking effect 1 July
    2027 that removes the definitions of the basic/extended tracks and the senior-citizen and
    disability discounts and introduces "payment account" wording. What replaces the tracks was
    not read in detail. Recheck F6 after that date. | sources: S15
  - F8 [notes_if] US citizens: banks ask for the SSN and a W-9 (FATCA reporting). Holding Israeli
    accounts can trigger US FBAR filing. This is foreign tax law, so we give only a pointer. |
    sources: S19, S20, S21, S24
  - F9 [notes_if] Joint-account holders can sign a survivorship form (tofes arichut yamim) so the
    account is not frozen if one holder dies. | sources: S19, S11
- Agreement: F1 gov_aliyah (official, en) + nbn. F2 no deadline in any source; the recommendation
  is gov_aliyah + nbn; the Leumi rule is per-bank. F3 nbn only for most steps (joint account is also
  in aliyah-ministry.md sources). F4 law (boi AML order) + nbn + leumi for the Teudat Oleh rule;
  Teudat Zakaut single-source. F5 boi directive + kol_zchut. F6 boi rules + boi guides + kol_zchut
  for the tracks; olim discounts are per bank. F8 nbn only (pointer). F9 nbn + kol_zchut.
- Problems: F3 is mostly NBN (single publisher). The Teudat Zakaut rule in F4 is single-source and
  matters for EO/KC. NBN says "often" for opening with a Teudat Oleh within 30 days, while the law
  says it counts as ID for 30 days. They agree, but the law is the stronger source. The MoIA guide
  (S18) is the English edition; no Hebrew edition was fetched. Only Leumi's olim terms were
  readable (Hapoalim, Discount and Mizrahi olim pages were not found, see Unfetchable).

### banking_fee_track: Choose a fixed-price fee track (or check your olim package)
- Category: banking
- Who it applies to: anyone with an Israeli current account. Optional.
- Rule sketch: all olim; after banking_open_account; recommendation, no deadline. It could be a
  note on banking_open_account instead of a separate task.
- Facts:
  - F1 [applies_if] All banks except the postal bank must offer the basic and extended tracks.
    Customers who don't choose one pay per action. Doing the basic track's actions without joining
    can cost about 2.5 times more at some banks, and the extended track's actions about 5 times
    more. | sources: S12, S16
  - F2 [steps] Tell the bank which track you want, online, by phone or at the branch. It applies from
    the 1st of the next month and is billed monthly in arrears. | sources: S12 (single)
  - F3 [cost] See banking_open_account F6. | sources: S12, S16, S15
  - F4 [notes_if] Fees and track terms are negotiable. Compare banks, and ask about olim discounts
    when opening. | sources: S16, S19, S22
- Agreement: F1 kol_zchut + boi. F2 kol_zchut only.
- Problems: F2 single source. The 1.7.2027 rule change (banking_open_account F7) may remove the
  tracks; recheck then.

### banking_transfer_funds_from_abroad: Prepare source-of-funds documents before moving money to Israel
- Category: banking
- Who it applies to: olim bringing savings or other money from abroad.
- Rule sketch: proposed `has_foreign_income_or_assets` = true (question proposed in tax.md), or a
  new `bringing_funds` question. Timing: before aliyah (set up foreign bank) and before the first
  large transfer. Link to tax_fx_deposit_declaration (tax.md) for the tax-free FX deposit.
- Facts:
  - F1 [applies_if] By law a bank may not open an account or carry out a transaction without
    identifying the customer and running a "know your customer" process scaled to the risk. That
    includes asking where the money comes from, the customer's occupation, the purpose of the
    account and its expected activity. | sources: S13 (AML order sec. 2א) (law)
  - F2 [documents] Banks often ask for proof of where the money came from before crediting a
    foreign transfer, for example tax returns, bank statements, or a letter from a lawyer or
    accountant confirming the source and that foreign taxes were paid. A lawyer's letter is
    typically needed for real-estate proceeds. If you refuse, the bank can send the money back or
    refuse the transaction. | sources: S21, S22 (both NBN, one publisher)
  - F3 [timing] Before aliyah, set up your foreign bank to allow wires and online banking. Some banks
    need you there in person to send an international wire unless you arrange it in advance.
    Recommendation, not a deadline. | sources: S21, S22 (nbn)
  - F4 [notes_if] A cash deposit above NIS 50,000 (or the foreign-currency equivalent) is reported to
    the tax authorities (NBN). | sources: S22 (single; not checked against law)
  - F5 [notes_if] Transfers out of Israel can require a declaration that no tax is owed. NBN suggests
    keeping your foreign account open. | sources: S21 (single)
  - F6 [where] Your Israeli bank. When using a currency broker, check that it is licensed (NBN
    names the Capital Market Authority as the regulator). | sources: S22
- Agreement: F1 law. F2-F6 nbn only (two NBN guest pages count as one publisher).
- Problems: everything except F1 is a single publisher. F4 should be checked against the AML
  reporting rules (not fetched). Content should say "banks may ask" and not list required
  documents.

### work_pension_employee: Choose your pension fund when you start a job
- Category: work
- Who it applies to: employees (men from 21, women from 20) who have no better pension
  arrangement under a collective agreement, contract or other extension order (F1). Nothing in
  the sources treats olim differently.
- Rule sketch: `work_situation` includes employee AND `age` >= 20 (women) / 21 (men). We don't ask
  sex, so use `age` >= 20 and mention both ages in the text. Timing: within 60 days of starting a
  job (F5), which is not anchored to arrival. It could be shown as "when you start working".
- Facts:
  - F1 [applies_if] The consolidated extension order for mandatory pension (Yalkut HaPirsumim 6302,
    27.9.2011) covers every employee in every workplace, except: those with a better arrangement
    (since 1.1.2014, at least 17.5% contributions), those who retired at mandatory retirement age
    and get a pension, and women under 20 and men under 21. Work before reaching that age counts
    towards the waiting period. | value: age 20 women / 21 men | sources: S2 (secs. 4(a)(1),(6),(7)), S1
  - F2 [timing] Entitlement starts 6 months after starting work (the waiting period). An employee
    who already has pension insurance when hired is entitled from the first day. The employer pays
    in after 3 months of work or at the end of the tax year, whichever is earlier, backdated to day
    one. | value: 6 months / day 1 if already insured | sources: S2 (sec. 6(e)), S1
  - F3 [cost/value] From 1.1.2017: employee 6% and employer 6.5% to the tagmulim (savings)
    component, plus at least 6% from the employer for severance, 18.5% in total. | value: 6% / 6.5%
    / 6% | sources: S3 (2016 extension order, secs. 3.1-3.3), S1, S23; S5 (Gemel law sec.
    20(a3)(3)) also uses 6.5% from 1.1.2017 as the employer rate in a related rule
  - F4 [applies_if] Contributions are calculated on the employee's salary (as defined for
    severance pay) or the national average wage, whichever is lower, unless the contract sets a
    higher base. Kol Zchut gives the average wage as NIS 13,769 for 2026. | value: NIS 13,769 (2026) |
    sources: S2 (sec. 6(b),(c)) (rule), S1 (rule and 2026 figure)
  - F5 [steps] Tell the employer in writing, within 60 days of starting work, which pension fund or
    provident fund you choose. If you don't, the employer insures you from the date you become
    entitled. The order says a new comprehensive pension fund. Kol Zchut: since 1.11.2016 the
    employer must use one of the Finance Ministry's "selected" (default) funds. You may choose or
    switch to any fund at any time, and the employer may not make its contributions depend on your
    choosing a particular fund. | value: 60 days | sources: S2 (sec. 3(a)(1), 3(b), 3(c)), S5
    (sec. 20(a)), S1, S8
  - F6 [steps] To join a fund, fill in its forms (personal, employer and salary details) and have the
    employer sign. You can go to the fund directly or through an agent you choose. The employer may
    not force a particular agent. Most employees do not go through medical underwriting. Default
    funds take everyone without underwriting. | sources: S9, S8 (kol_zchut only)
  - F7 [notes_if] The default funds from 1.11.2021 are Altshuler Shaham, Meitav, Infinity and Mor,
    with maximum fees of 0.22% of savings and 1% of deposits. Since June 2025, employers with 50 or
    more workers assign a new employee who doesn't choose to one of them by the check digit of
    their ID number. | sources: S8 (single)
  - F8 [cost] The employer may not charge the employee for handling the pension, and the fund may
    charge only management fees (which are capped). | sources: S1 (single)
  - F9 [where] Employer; the chosen fund or a pension agent. Complaints: Capital Market Authority
    call centre *3002, or the Labour Ministry's enforcement unit (1-800-354-354). | sources: S1
- Agreement: F1, F2 law (extension order) + kol_zchut. F3 law (2016 order) + kol_zchut + nbn. F4
  law (rule) + kol_zchut (2026 figure only). F5 law (order + Gemel law) + kol_zchut (default-fund
  detail is kol_zchut only). F6-F9 kol_zchut only.
- Problems: whether a **foreign** pension plan counts as "already insured" for the day-one rule is
  not addressed by any source. Kol Zchut notes the order does not define "insured", and that
  courts lean towards active Israeli coverage. This matters for olim; don't claim day-one
  coverage. The 2026 average-wage figure is single-source. The default-fund list (F7) is
  single-source and dated: Kol Zchut cites a 2024 fourth selection round but still lists the 2021
  funds "to 31.10.2028". Kol Zchut also describes two court readings of what happens if work ends
  before 3 months (not needed for the task).

### work_pension_self_employed: Deposit the mandatory self-employed pension by year end
- Category: work (tax)
- Who it applies to: self-employed olim aged 21 to early-retirement age (60, per Kol Zchut) with
  taxable business income, once 6 months have passed since they first registered with VAT (F1).
- Rule sketch: `work_situation` includes self_employed AND 21 <= `age` < 60. Due by 31 December
  each tax year. In the year of first VAT registration it applies only if registration was by the
  end of June (F1).
- Facts:
  - F1 [applies_if] Chapter B of the Economic Efficiency Law 2017-2018 requires a self-employed
    person to pay into a pension (kitzba) fund. It does not apply for a tax year if, at the year's
    end, the person is under 21, has reached early-retirement age, or has been registered with VAT
    for less than 6 months since first registering. It also does not apply to anyone who was 55 or
    older when the law took effect. Kol Zchut: this means a business opened from July onward has
    no duty that year, and osek patur and osek murshe are treated alike. | sources: S6 (secs. 2-4),
    S7
  - F2 [cost/value] 4.45% on the part of income up to half the annual average wage, and 12.55% on
    the part between half and the full average wage. Nothing is required above that. For 2026 Kol
    Zchut gives NIS 82,614 and NIS 165,228. Amounts paid for the person as an employee (employee +
    employer shares) are subtracted. | value: 4.45% / 12.55%; NIS 82,614 / 165,228 (2026) | sources:
    S6 (sec. 3(a),(b)), S7 (2026 figures only)
  - F3 [timing] Pay no later than the end of the tax year concerned. Late payments do not count
    backwards for the person's rights, except when made within a warning's deadline. | value: 31
    December | sources: S6 (sec. 3(c),(d)), S7
  - F4 [notes_if] If someone liable doesn't pay and their income is above 12 times the minimum wage
    (Kol Zchut: NIS 77,326.2 in 2026), the fines collection centre sends a warning by registered
    post. Paying the shortfall within 90 days avoids the fine. Otherwise the fine is NIS 500, indexed
    every 1 January. | sources: S6 (secs. 6-8), S7
  - F5 [steps] Open an account with a pension body. Choose the product type and investment track.
    Fill in the forms, including a bank direct-debit authorization; a health declaration may be
    needed. Pay in one or several deposits during the year. | sources: S7 (single)
  - F6 [where/cost] The pension fund or insurer you choose. Its management fees, which may be
    negotiable. Tax benefits apply (see the tax topic). | sources: S7
- Agreement: F1-F4 law + kol_zchut (the 2026 figures are kol_zchut only). F5, F6 kol_zchut only.
- Problems: the 2026 thresholds are single-source (they derive from BTL's average wage). F5 is
  single-source. The tax benefit for these deposits is not covered here.

### pension_find_old_savings (low priority): Check for old Israeli pension savings
- Category: work
- Who it applies to: mainly EO, KC and others who worked in Israel before. Kol Zchut says anyone who
  doesn't know whether or where they have pension savings can check on the Finance Ministry's
  "Har HaKesef" site. The pension clearing house (maslaka) gives a full picture of a person's
  pension products for a small fee. | sources: S1, S10 (kol_zchut only)
- Rule sketch: `aliyah_basis` in {ezrach_oleh, katin_chozer}; optional.
- Problems: single publisher. Har HaKesef (itur.mof.gov.il) is a JavaScript app and was not
  fetched. No source ties it to olim, so this is optional or can be dropped.

### Not proposed as tasks
- **Foreign pensions / transferring them to Israel:** no official or organization page I fetched
  describes a step for olim. NBN's investment and retirement pages discuss currency risk and
  planning only (S26). Gap; no task.
- **US FBAR/FATCA:** pointer only, as banking_open_account F8.

## Documents
- **Note of Future Bank Account** (airport form): given at the airport to olim who get a Teudat Oleh
  or Zakaut there. The bank stamps it when you open the account, and you take it to MoIA. Former A-1
  holders and "oleh b'sheinit" don't get it at the airport. | sources: S19, S20 (also status-ids.md)
- **Teudat Oleh / Teudat Zakaut**: from MoIA. Bank ID for 30 days from issue (S13). See status-ids.md.
- **Foreign tax ID / SSN, W-9** (US citizens): from your own records. | S19, S20, S21, S24
- **Proof of citizenship** (Leumi): foreign passport. | S25
- **Source-of-funds documents**: tax returns, bank statements, lawyer or accountant letter. | S21, S22
- **Pension fund joining forms**: from the fund or an agent, signed by the employer. | S9
- No source mentions an apostille or translation for any of these.

## Questions needed
- `us_person`: boolean, "Are you a US citizen or US tax resident?" Sensitive: mildly (citizenship).
  Needed by banking_open_account F8 (W-9/SSN at the bank; FBAR pointer). Optional; without it, show
  the note to everyone.
- `has_foreign_income_or_assets` (already proposed in tax.md): reuse for
  banking_transfer_funds_from_abroad.
- `sex` is not proposed: the 20/21 age split in work_pension_employee can be written into the text.
- `aliyah_basis`: needed to tell Teudat Oleh holders (Teudat Oleh = ID for 30 days) from Teudat
  Zakaut holders (EO/KC; NBN says a Teudat Zehut is needed) in banking_open_account F4.

## Conflicts
- No true conflicts found. Notes:
  - Pension start (Kol Zchut S1 vs. law S2): same rule. Kol Zchut adds two court readings of the
    3-month payment delay; the order text is the authority.
  - NBN S23 says the extension order was "promulgated in 2007". The order's defined start date is
    1 January 2008 (S2 sec. 2(a)). Not a conflict about a rule; use the law.
  - Per-bank rules (Leumi: only after aliyah; online only with Israeli ID) are recorded per bank,
    not as conflicts.

## Hebrew vs English
- Kol Zchut has no English (removed 2023, see tax.md). All Kol Zchut pages used are Hebrew.
- MoIA "Aliyah Tova" rights guide: the 2026 English edition was read (S18). No Hebrew edition was
  found (CDX empty for the guessed ALIYA-TOVA-he name), so I couldn't compare them.
- Leumi: only the English olim minisite was read. The FAQ answers are in a data file, not the
  rendered page. A Hebrew olim page was not found.
- NBN pages are English only, several of them guest posts (lawyer, CPA).
- Bank of Israel consumer guides used are Hebrew. The sitemap has no English consumer pages about
  olim.

## Unfetchable / dead
gov.il HTML pages (blocked; listed for the content owner), with the tasks each would upgrade:
- https://www.gov.il/he/departments/guides/pension-insurance?chapterIndex=1: Capital Market
  Authority / Labour guide on pension insurance (linked from Kol Zchut). Would upgrade
  work_pension_employee (F5-F9) and work_pension_self_employed (F5, F6).
- https://www.gov.il/he/pages/immigrant-guide-1 (banking chapter; exact chapterIndex unknown): MoIA
  immigrant guide. Would upgrade banking_open_account (F2-F4, Teudat Zakaut rule) and
  banking_transfer_funds_from_abroad.

gov.il PDFs (archive snapshots not usable, so one plain request each, as tax.md did for S11; the
content owner should confirm this is acceptable under rule 6):
- S2 (consolidated extension order, H096): the only archive snapshot in the last 12 months is a 301.
  The plain request returned the PDF. The scan carries a Nevo watermark (it is a Yalkut HaPirsumim
  scan hosted on gov.il); Nevo itself was not fetched.
- S3 (2016 contribution-increase order): the last good snapshot is 2025-01-26 (older than 12
  months). The plain request returned the PDF.
- S18 (ALIYA-TOVA-en.pdf): no snapshot. The plain request returned the PDF.
- https://www.gov.il/BlobFolder/dynamiccollectorresultitem/extention-order-pension-2006/he/extention-order-pension-2006.pdf:
  fetched (one plain request). It turned out to be the 2006 **industry-sector** order, not the
  general one, so it was not used as a source.

Other:
- https://www.chamber.org.il/serviceslobby/legal/1856/2188/ (consolidated order text, Federation of
  Chambers of Commerce): Sucuri bot challenge (307). Not retried.
- https://haotzarsheli.mof.gov.il/Subject/Pages/Choosing-pension-saving.aspx (Finance Ministry,
  choosing a pension product): connection failed. Would upgrade work_pension_employee F5-F6.
- https://itur.mof.gov.il/ (Har HaKesef): JavaScript app, not fetched. pension_find_old_savings.
- https://bluewhitefinance.com/: 403 on the single try; no relevant 2026 archive snapshots.
- https://help.easyaliyah.com/en/article/opening-an-israeli-bank-account-1cmrsrg: connection
  failed on the single try (help centre known to challenge bots). Would add a second
  organization for banking_open_account F3.
- Bank olim pages for Hapoalim, Discount and Mizrahi-Tefahot: not found (search showed only
  third-party blogs). Mizrahi's English checking-accounts page (S27) has no olim terms. Per-bank
  entries for these banks are a gap.
- No dead links found among the sources used. (Kol Zchut links to http://www.mof.gov.il/hagdala.pdf
  and apps.moital.gov.il were not followed.)
- Not used (no facts taken): news and blogs in search results (ynetnews, jpost, timesofisrael
  blog, olimaid, wise, expatfocus, learnworlds).

## Future work: returning residents (out of scope for v1)
- Nothing in the fetched banking and pension sources treats returning residents differently: the
  extension order and the self-employed duty apply by employment and income. The bank ID rules
  depend on resident vs. non-resident status (S13), not on returning-resident status. They don't
  get the Teudat Oleh 30-day ID rule. Not researched further.

## Sources
- S1: https://www.kolzchut.org.il/he/חובת_ביטוח_פנסיוני_לעובדים | חובת ביטוח פנסיוני לעובדים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-10-04 | fetched: 2026-12-09 | translation: none | notes: written with the Capital Market Authority; cites the extension order; Har HaKesef mention
- S2: https://www.gov.il/BlobFolder/guide/labor-wage/he/workers-rights_working-conditions_pension_H096.pdf | צו הרחבה (נוסח משולב) לפנסיה חובה, י"פ 6302, 27.9.2011 | publisher: gov_labor | kind: law | lang: he | last_updated: 2011-09-27 (publication) | fetched: 2026-12-09 | translation: none | notes: one plain request (see Unfetchable); scanned image, read visually; base text, later raised by S3
- S3: https://www.gov.il/BlobFolder/dynamiccollectorresultitem/extention-order-pension-insurance-2016/he/extention-order-pension-insurance-2016.pdf | צו הרחבה בדבר הגדלת ההפרשות לביטוח פנסיוני במשק (signed 23.5.2016) | publisher: gov_labor | kind: law | lang: he | last_updated: 2016-05-23 (signature) | fetched: 2026-12-09 | translation: none | notes: one plain request; same publisher as S2
- S5: https://he.wikisource.org/wiki/חוק_הפיקוח_על_שירותים_פיננסיים_(קופות_גמל) | חוק הפיקוח על שירותים פיננסיים (קופות גמל), התשס"ה-2005, sec. 20 | publisher: knesset | kind: law | lang: he | last_updated: 2026-08-10 (page touched) | fetched: 2026-12-09 | translation: none
- S6: https://he.wikisource.org/wiki/חוק_ההתייעלות_הכלכלית_(תיקוני_חקיקה_להשגת_יעדי_התקציב_לשנות_התקציב_2017_ו-2018) | חוק ההתייעלות הכלכלית 2017-2018, ch. B (secs. 2-8) | publisher: knesset | kind: law | lang: he | last_updated: 2026-12-08 (page touched) | fetched: 2026-12-09 | translation: none
- S7: https://www.kolzchut.org.il/he/ביטוח_פנסיוני_לעובד_עצמאי | ביטוח פנסיוני לעובד עצמאי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-15 | fetched: 2026-12-09 | translation: none | notes: 2026 thresholds
- S8: https://www.kolzchut.org.il/he/קרנות_פנסיה_נבחרות_(קרנות_ברירת_מחדל) | קרנות פנסיה נבחרות (קרנות ברירת מחדל) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-10-04 | fetched: 2026-12-09 | translation: none
- S9: https://www.kolzchut.org.il/he/הצטרפות_עובד_לקרן_פנסיה | הצטרפות עובד לקרן פנסיה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none
- S10: https://www.kolzchut.org.il/he/מידע_על_החשבונות_הפנסיוניים_וקרנות_השתלמות_באמצעות_המסלקה_הפנסיונית | מידע על החשבונות הפנסיוניים... באמצעות המסלקה הפנסיונית | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-26 | fetched: 2026-12-09 | translation: none
- S11: https://www.kolzchut.org.il/he/פתיחת_חשבון_עובר_ושב_בבנק_(חשבון_עו"ש) | פתיחת חשבון עובר ושב בבנק | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-05-18 | fetched: 2026-12-09 | translation: none | notes: cites Banking (Customer Service) Law sec. 2(a)(2), directives 422 and 418
- S12: https://www.kolzchut.org.il/he/מסלולי_עמלות_במחיר_חודשי_קבוע_בחשבון_עובר_ושב_בבנק | מסלולי עמלות במחיר חודשי קבוע | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-11-09 | fetched: 2026-12-09 | translation: none | notes: predates the 1.7.2027 amendment in S15
- S13: https://he.wikisource.org/wiki/צו_איסור_הלבנת_הון_(חובות_זיהוי,_דיווח_וניהול_רישומים_של_תאגידים_בנקאיים_למניעת_הלבנת_הון_ומימון_טרור) | צו איסור הלבנת הון (חובות זיהוי... של תאגידים בנקאיים), התשס"א-2001, secs. 2א, 3 | publisher: boi | kind: law | lang: he | last_updated: 2026-08-10 (page touched) | fetched: 2026-12-09 | translation: none | notes: order of the Bank of Israel Governor; Wikisource copy
- S14: https://www.boi.org.il/media/qplnii52/422.pdf | הוראת ניהול בנקאי תקין 422 - פתיחת חשבון עובר ושב ביתרת זכות וניהול חשבון (גרסה 4, 26/03/23) | publisher: boi | kind: law (procedure) | lang: he | last_updated: 2023-03-26 | fetched: 2026-12-09 | translation: none | notes: same publisher as S13, S15-S17
- S15: https://he.wikisource.org/wiki/כללי_הבנקאות_(שירות_ללקוח)_(עמלות) | כללי הבנקאות (שירות ללקוח) (עמלות), התשס"ח-2008 | publisher: boi | kind: law | lang: he | last_updated: 2026-08-10 (page touched) | fetched: 2026-12-09 | translation: none | notes: includes an amendment in force from 1.7.2027; no olim provision found
- S16: https://www.boi.org.il/information/bank-paymnts/guide/reducing-bank-account-costs/ | הוזלת עלויות ניהול חשבון הבנק | publisher: boi | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none
- S17: https://www.boi.org.il/information/bank-paymnts/guide/fees_guide/ | מדריך עמלות | publisher: boi | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: senior-citizen and disability discounts only
- S18: https://www.gov.il/BlobFolder/guide/new-olim-rights-guide/he/ALIYA-TOVA-en.pdf | Aliyah Tova! A Guide to Rights for New Olim (2026) | publisher: gov_aliyah | kind: official | lang: en | last_updated: 2026 (edition year) | fetched: 2026-12-09 | translation: Hebrew edition not found | notes: one plain request (no archive snapshot)
- S19: https://www.nbn.org.il/making-aliyah/the-aliyah-process/post-aliyah-guides/ | Your First Steps After Making Aliyah | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-16 (dateModified) | fetched: 2026-12-09 | translation: none
- S20: https://www.nbn.org.il/life-in-israel/community-and-housing/setting-up-your-home-in-israel-community-and-housing/opening-a-bank-account-in-israel/ | Opening a Bank Account in Israel | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-14 | fetched: 2026-12-09 | translation: none | notes: guest post
- S21: https://www.nbn.org.il/life-in-israel/finances/banking-and-foreign-currency/a-guide-to-navigating-the-israeli-banking-system-some-practical-tips/ | Guide to Navigating the Israeli Banking System | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-09 | fetched: 2026-12-09 | translation: none | notes: guest post by a lawyer
- S22: https://www.nbn.org.il/life-in-israel/finances/banking-and-foreign-currency/money-transfer-and-currency-conversion/ | Money Transfer and Currency Conversion | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-14 | fetched: 2026-12-09 | translation: none
- S23: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/employee-benefits/ | Employee Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2026-08-13 | fetched: 2026-12-09 | translation: none
- S24: https://www.nbn.org.il/life-in-israel/finances/taxes/us-tax-compliance/ | US Tax Compliance | publisher: nbn | kind: organization | lang: en | last_updated: 2026-10-25 | fetched: 2026-12-09 | translation: none | notes: guest post by a CPA; pointer only
- S25: https://www.leumi.co.il/minisite/olim_en/ | Welcome to Israel! (Leumi olim minisite, incl. its controlData.js FAQ) | publisher: leumi | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 (rendered + data file) | translation: none found | notes: per-bank rules and commercial benefits
- S26: https://www.nbn.org.il/life-in-israel/finances/investments/do-your-investments-make-aliyah-with-you/ | Do Your Investments Make Aliyah With You? | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-23 | fetched: 2026-12-09 | translation: none | notes: no foreign-pension step
- S27: https://www.mizrahi-tefahot.co.il/en/checking-accounts | Checking Accounts | publisher: mizrahi_tefahot | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: no olim terms; not used for facts
- (S4 intentionally unused: the 2006 industry order, see Unfetchable.)
