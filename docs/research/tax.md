# Tax

Fetched 2026-12-09. Researcher: tax topic agent.

Scope: olim (including ezrach oleh and katin chozer, where the sources allow). Returning
residents are out of scope for v1; their differences are listed under "Future work: returning
residents" at the end.

## Summary
An oleh who works as an employee gets extra income tax credit points for 54 months (if they
arrived in 2022 or later). To get them, give the employer form 101 together with the teudat oleh;
missed points can be claimed back for up to 6 years. Foreign-source income stays tax-exempt for 10
years. For anyone who becomes resident from 1 January 2026, though, the old exemption from
*reporting* foreign income and assets no longer applies, so some olim now have to file an annual
return or a capital declaration. A temporary law exempts Israeli salary and business income
(2026-2030, with yearly caps) for olim who arrived from 5.11.2025. The window was extended to
10.02.2027 (official PDF guide). You can claim it during the year (form 116ע) or after the year
ends. Self-employed olim must register with VAT (osek patur or osek murshe) by the day they start
working. Olim who buy a home or business premises between one year before aliyah and 7 years after
it pay reduced purchase tax. Two smaller deadlines count from arrival: the optional "acclimatization
year" election (90 days) and the foreign-currency deposit declaration (form 2402, 14 days after
opening the deposit).

## Task candidates

### tax_credit_points_employee: Claim your oleh tax credit points from your employer (form 101)
- Category: tax
- Who it applies to: olim with taxable income who work as employees (F1). The extra points come on top of the points every resident gets (F6). Whether ezrach oleh and katin chozer count as "oleh" under sec. 35 is not stated in any page I fetched (see Questions needed).
- Rule sketch: `work_situation` includes employee AND `arrival_date` within the last 54 months (arrived 2022 or later) or 42 months (arrived before 2022). Months of regular IDF service or post-secondary study are not counted (F3), so for soldiers and students the window is longer. We don't ask about that; show a note instead of narrowing the rule. Self-employed olim claim the points in their annual return (see tax_annual_return_self_employed).
- Facts:
  - F1 [applies_if] Olim get extra credit points for their first years in Israel. The law defines "oleh" for this purpose as someone holding an oleh visa or oleh certificate under the Law of Return, or someone entitled to one who holds a temporary-residence visa or licence, plus categories the Finance Minister adds. The credit counts only the first time someone becomes an oleh. | sources: S8 (sec. 35(c),(d)), S1, S12, S17
  - F2 [timing] Arrived in 2022 or later: 54 months from aliyah. For the first 12 months the rate is 1/12 point a month (1 point a year). For the next 18 months it is 1/4 a month (3 a year). Then 12 months at 1/6 (2 a year), then 12 months at 1/12 (1 a year). Arrived before 2022: 42 months (18 at 1/4, 12 at 1/6, 12 at 1/12). | sources: S8 (sec. 35(a),(c)), S1, S12, S17
  - F3 [timing] The period runs continuously from aliyah, even in months with no income. Unused months are lost once the period ends. Regular IDF service and post-secondary study are not counted in it (Kol Zchut). The law separately lets an oleh, on request, leave out a continuous absence abroad of 6 months to 3 years. | sources: S1 (runs continuously; army/study), S8 (sec. 35(c), absence abroad). The army/study rule comes from rules under sec. 35(e) that I did not fetch; Kol Zchut only.
  - F4 [timing] The credit is worked out per tax year. If you worked only part of a year, you can still use that year's whole entitlement against the salary from the months you worked. | sources: S1, S8 (sec. 35(c): "for a tax year all or part of which falls in the period")
  - F5 [steps] Fill in form 101 and give it to your employer when you start the job and again at the start of each tax year. Attach the teudat oleh. | sources: S1 (single publisher)
  - F6 [cost/value] One credit point is worth NIS 2,904 a year (NIS 242 a month) in 2026. The oleh points are added to the points every resident gets. | value: NIS 2,904/yr, 2026 | sources: S1, S12. NBN's figures are older: NIS 242 "in 2024" (S20) and "about NIS 235 a month" (S17), both stale.
  - F7 [steps/timing] If the tax year has ended without the points being given, apply for an income tax refund (online or at your assessing office), up to 6 years back. | value: 6 years | sources: S1 (single publisher)
  - F8 [notes_if] Points only reduce tax you would otherwise pay; they cannot take tax below zero. If your salary is too low to use them, you can use them against other taxable income (for example interest or capital gains) through a refund request or an annual return. | sources: S1
  - F9 [where] Employer (form 101); Tax Authority online or the local assessing office (pkid shuma) for refunds; Tax Authority call centre *4954. | sources: S1, S12
- Agreement: F1, F2: law + Kol Zchut + Tax Authority guide + NBN all agree. F3: the continuous-run rule is in law and Kol Zchut; the army/study exclusion is Kol Zchut only; the absence-abroad exclusion is law only. F4: law + Kol Zchut. F5, F7: Kol Zchut only. F6: Kol Zchut + Tax Authority guide (2026).
- Problems: F5 (form 101 procedure) and F7 (6-year refund) are single-source. The page that would confirm them is the gov.il immigrant guide (unfetchable). The army/study exclusion is single-source. NBN's point values are stale.

### tax_2026_israeli_income_exemption: Claim the 2026-2030 exemption on Israeli salary or business income
- Category: tax
- Who it applies to: olim who became Israeli residents for the first time between 5.11.2025 and the end of the eligibility window (F2), with income from work or business in Israel.
- Rule sketch: `arrival_date` >= 2025-11-05 AND `arrival_date` <= 2027-02-10 (end date: see Conflict C1) AND `work_situation` includes employee or self_employed. Variant text for employees (form 116ע tax coordination) and for self-employed (reduced advance payments).
- Facts:
  - F1 [applies_if] The law is the temporary "Law to Encourage Aliyah to Israel and Return to It", 5786-2026 (Sefer HaChukim 5786 p. 416). It was enacted as sections 8-9 of the 2026 Economic Efficiency (budget) Law. It exempts "qualifying income": personal-exertion income from salary or business, but not passive income such as interest, dividends, rent or capital gains. The exemption has yearly caps. | sources: S10 (secs. 1-2), S11, S2, S12, S19
  - F2 [timing] Who qualifies: someone who first became an Israeli resident from 5 November 2025 "until the end of tax year 2026" (law text). Kol Zchut (Nov 2026), the Tax Authority guide (Oct 2026) and NBN say the window now ends 10.02.2027. Kol Zchut cites a Tax Authority notice of 28.10.2026 that extended tax enactments under sec. 38 of Basic Law: The Knesset. | sources: S10 (sec. 2(a)), S11 (to 31/12/2026, July 2026), S2, S12, S19 (to 10.02.2027). See Conflict C1.
  - F3 [cost/value] Caps on exempt income: 2026 NIS 600,000; 2027 and 2028 NIS 1,000,000 a year; 2029 NIS 350,000; 2030 NIS 150,000. For income from a "relative" (as the ordinance defines it), the cap is NIS 140,000 a year for 2026-2029. When someone has both kinds of income, the total exemption may not go above the general cap. The 2026 cap is pro-rated by the part of the year you were resident. | sources: S10 (sec. 2(a)-(d)), S11, S2
  - F4 [timing] For olim arriving 1.1.2027-10.02.2027, the caps for 2027-2030 apply (Kol Zchut). | sources: S2 (single source)
  - F5 [notes_if] You lose the whole exemption, including for 2026-2027, if you stop being resident in 2028 or 2029 and spend fewer than 75 days in Israel in that year. | sources: S10 (sec. 4), S2
  - F6 [notes_if] Choosing the acclimatization year does not move the date you count as having become resident for this law. For example, someone who moved in January 2025 and chose an acclimatization year still counts as resident before 5.11.2025. | sources: S10 (sec. 2(e)), S11 (para. 4)
  - F7 [steps] During the year, an employee can apply for tax coordination (tiyum mas) and a self-employed person for lower advance payments, both on form 116ע instead of the usual form 116. Otherwise, or for any balance, claim the exemption in the annual return or a refund request after the year ends. The part for income from a relative can be claimed only in the annual return. | sources: S11 (paras. 6-7, 10) | Kol Zchut says only a refund after the year ends is possible: see Conflict C2.
  - F8 [cost/value] The cap through in-year coordination is limited: NIS 300,000 a year if you are not registered as required to file a return, NIS 500,000 if you are, pro-rated in 2026. The rest is claimed in the annual return. | sources: S11 (paras. 8, 11) (single publisher)
  - F9 [applies_if] To qualify for in-year coordination you must meet a days-in-Israel test for earlier years. If you don't, you can still claim in the annual return by showing that your centre of life moved during the qualifying period. | sources: S11 (para. 9) (single publisher)
  - F10 [documents] With form 116ע: teudat oleh; payslips or income statements from all employers and payers; a printout from the Tax Authority's days-in-Israel simulator. The simulator is filled in from the "border crossing details" certificate (בירור פרטים על נוסע) issued by the Population Authority. | sources: S11 (para. 10) (single publisher)
  - F11 [notes_if] The exemption does not by itself remove a duty to file an annual return that arises for other reasons (self-employment, a foreign employer, income above the threshold). You may give up the exemption in full or in part. | sources: S11 (paras. 11-12), S10 (sec. 2(a), "unless they asked otherwise")
  - F12 [where] Your assessing office (pkid shuma). gov.il service page "tax-relief-new-immigrants" (unfetchable). Kol Zchut and the guide also point to the Ministry of Aliyah's "tax reform for new olim" page (unfetchable). | sources: S11, S2, S12
- Agreement: F1, F3: law + Tax Authority circular + Kol Zchut (+ NBN for F1). F2: conflict C1. F5: law + Kol Zchut. F6: law + circular. F7: conflict C2. F8-F10: circular only (a procedure document, highest available authority on the process).
- Problems: the end date of the window (C1) and the claim route (C2). The extension notice (gov.il pa281026-1) is unfetchable. F4 and F8-F10 are single publisher. Form 116ע itself was not seen.

### tax_foreign_income_reporting: Report foreign income and assets (olim resident from 1.1.2026)
- Category: tax
- Who it applies to: olim who became Israeli residents on or after 1 January 2026 and have income or assets abroad. The 10-year tax exemption on foreign income still applies (F1). What changed is that these olim are no longer exempt from reporting it (F2, F3).
- Rule sketch: `arrival_date` >= 2026-01-01 AND proposed `has_foreign_income_or_assets` = true. Before 2026 arrivals: informational only (the old reporting exemption continues for their 10 years, F2).
- Facts:
  - F1 [applies_if] Someone who becomes an Israeli resident for the first time is exempt from tax for 10 years from that date on income produced abroad or coming from assets abroad, unless they ask otherwise. This covers active and passive income and capital gains, including assets bought after aliyah. | value: 10 years | sources: S8 (sec. 14(a)), S3, S12, S17, S19
  - F2 [timing] Amendment no. 272 to the Income Tax Ordinance (Sefer HaChukim 3205, published 7 April 2024) does three things for anyone who first becomes resident from 1 January 2026 (12 Tevet 5786). It repeals sec. 134ב (which exempted olim from filing a return on foreign income for 10 years). It deletes sec. 135(1)(b) (which exempted them from declaring foreign capital and assets for 10 years). It adds sec. 135א1 (reporting by foreign companies they control and manage from Israel). The 10-year tax exemption in sec. 14(a) is unchanged. | value: from 2026-01-01 | sources: S9 (secs. 5-7, 12(a)), S8 (current text of secs. 134ב, 135), S12, S19, S21. NBN gives the date the Knesset passed it as 2 April 2024. The Reshumot publication date is 7 April 2024.
  - F3 [applies_if] Who must file a return: the ordinance makes every resident aged 18+ a filer (sec. 131(a)(1)). The filing-exemption regulations then exempt many people. However, the exemption does not apply (reg. 3(a)) if you, your spouse or a minor child at any point in the year: hold a right in a non-listed foreign company; hold other foreign assets worth NIS 2,086,000 or more (figure for 2023-2026); or have foreign bank accounts totalling NIS 2,086,000 or more. It also does not apply if you are a controlling shareholder (and in some other cases). A resident who moved NIS 500,000 or more abroad within 12 months must also file (sec. 131(a)(5f)). The assessing officer can also require anyone to file (sec. 131(a)(6)) and can require a capital declaration (sec. 135(1)(a)). | value: NIS 2,086,000 (2023-2026) | sources: S8 (secs. 131, 135), S13 (regs. 1, 3) (law only; see Problems)
  - F4 [timing] The return for a tax year is due by 30 April of the next year, or 31 May for someone who must file online as self-employed or keeps double-entry books. A capital declaration is due on the date in the officer's demand, no earlier than 120 days after the date it refers to or the demand date. | sources: S8 (secs. 132, 135(1)(a)), S17 (30 April)
  - F5 [steps] NBN and Easy Aliyah say olim resident from 2026 have to report worldwide income and foreign assets/trusts even when they are tax-exempt. Easy Aliyah says form 150 (interests in foreign companies and partnerships) is filed with the annual return. Both say the first year affected is tax year 2026, with returns filed in 2027. | sources: S19, S21 (Easy Aliyah page dated May 2025, written before the law took effect)
  - F6 [where] Tax Authority (assessing office / online annual return). | sources: S8, S12
- Agreement: F1: law + Kol Zchut + Tax Authority guide + NBN. F2: law (Reshumot) + Tax Authority guide + NBN + Easy Aliyah. F3: law/regulations only. F4: law + NBN (30 April). F5: two organization pages; they go further than the law (see Problems).
- Problems: F3 is my reading of how the general filing rules now apply to olim. No official page I fetched spells out which olim must file. NBN and Easy Aliyah suggest every oleh with foreign income/assets must file; under the regulations, someone with small foreign assets and no other trigger may still be exempt. Have a tax professional, or the Tax Authority/Ministry of Aliyah pages (unfetchable), confirm this before the content says "you must file". The NIS 2,086,000 threshold is stated for 2023-2026 only. Form 150 is single-source and comes from a pre-2026 page. Content should say "you may have to file" and point to help.

### tax_acclimatization_year: Decide whether to choose an acclimatization year (shnat histaglut)
- Category: tax
- Who it applies to: any oleh (first-time resident). It is optional.
- Rule sketch: applies to all olim; deadline `arrival_date` + 90 days. Show as an optional decision with a hard deadline for choosing it.
- Facts:
  - F1 [applies_if] An oleh can choose not to be treated as an Israeli resident for income tax purposes for one year from aliyah. That year still counts within the 10-year foreign-income exemption and some other periods. | sources: S8 (sec. 14(b)), S3
  - F2 [timing] The choice must be notified within 90 days of arriving, on a form set by the Tax Authority director. | value: 90 days from arrival | sources: S8 (sec. 14(b)(1)) (law only)
  - F3 [notes_if] It does not change the residency date used for the 2026-2030 Israeli-income exemption (see tax_2026_israeli_income_exemption F6). | sources: S10, S11
  - F4 [where] gov.il service "application_for_year_of_acclimatization" (unfetchable). | sources: S3 (link)
- Agreement: F1 law + Kol Zchut. F2 law only. F3 law + circular.
- Problems: the form name/number, the channel and what the choice means in practice could not be read (the gov.il service page is unfetchable). The deadline is law only. Whether to choose it is a professional-advice question; content should not recommend either way.

### tax_fx_deposit_declaration: Declare oleh status for a tax-free foreign-currency deposit (form 2402)
- Category: banking (tax benefit)
- Who it applies to: olim bringing money they had abroad before aliyah and putting it in a foreign-currency fixed deposit at an Israeli bank.
- Rule sketch: proposed `has_foreign_income_or_assets` = true (or a separate "bringing savings" question); within 20 years of `arrival_date`.
- Facts:
  - F1 [applies_if] Interest on a foreign-currency fixed deposit of 3 months or more is tax-free for 20 years from first becoming resident. Conditions: only money held abroad before aliyah is deposited; it is deposited within 90 days of being transferred to Israel; it is not business income; and the deposit is not used as a loan or collateral for relatives or for a company the oleh controls. | value: 20 years; 90 days; 3 months | sources: S15 (order secs. 1-2), S3
  - F2 [timing] Declare to the bank on form 2402 within 14 days of first opening the deposit. | value: 14 days | sources: S15 (sec. 2(4)), S3
  - F3 [where] The bank where the deposit is opened. | sources: S15, S3
- Agreement: all facts: law (order) + Kol Zchut.
- Problems: none found; Kol Zchut says the exemption is applied through the annual tax return process (S3), which the order does not mention.

### tax_open_business_file: Register your business with VAT and income tax (osek patur / osek murshe)
- Category: tax (work)
- Who it applies to: olim starting self-employed work.
- Rule sketch: `work_situation` includes self_employed. Timing: before the first business activity (not anchored to arrival).
- Facts:
  - F1 [timing] Anyone liable to VAT must register no later than the day they start business activity. Kol Zchut: register before you start and before issuing the first invoice; you may not charge VAT or issue tax invoices before registering. | sources: S16 (reg. 2(a)(2)), S6, S17
  - F2 [applies_if] Osek patur (exempt dealer) is allowed only if annual turnover is up to NIS 122,833 (2026; NIS 120,000 in 2025), and only for professions not on the list that requires osek murshe (e.g. lawyers, accountants, engineers, doctors, translators, real-estate brokers, under reg. 13 of the VAT registration regulations). | value: NIS 122,833 (2026) | sources: S5, S6, S16 (reg. 13 list referenced), S17 (NIS 120,000 "for 2024 and 2025", stale for 2026)
  - F3 [steps] Apply online on the Tax Authority site after identifying yourself. Once approved, files are opened automatically in VAT, income tax and (if needed) withholding. Based on your answers, the Tax Authority passes the details to Bituach Leumi, which opens a self-employed file automatically if one is needed. | sources: S5 (Kol Zchut); NBN describes registering with VAT, then income tax, then Bituach Leumi (S17)
  - F4 [documents] A rental or purchase contract for the business premises, if any. Married couples living apart who apply separately: form 4440 signed by a lawyer. NBN also mentions a cancelled cheque from a business bank account. | sources: S5, S17
  - F5 [timing] An osek patur must declare the previous year's turnover to VAT by 31 January each year. For 2025 this was postponed to 30.04.2026. | sources: S5 (single publisher)
  - F6 [notes_if] If turnover will pass the cap, ask the Tax Authority to move you to osek murshe before the payment that crosses it. If you export services only, osek murshe is often better. | sources: S6
  - F7 [where/cost] Tax Authority online; information centre *4954. No fee mentioned by any source. | sources: S5
- Agreement: F1 law + Kol Zchut + NBN. F2 Kol Zchut (2026 figure) + NBN (older figure). F3 Kol Zchut + NBN (NBN describes an older, manual order). F4 Kol Zchut + NBN partly. F5, F6, F7 Kol Zchut only.
- Problems: cost: no source gives one, so TODO. The 2026 osek patur cap is Kol Zchut only (NBN's figure is stale). Bituach Leumi self-employed registration is covered by the benefits/BTL research; here it is just noted.

### tax_annual_return_self_employed: File the annual income tax return (self-employed) and claim oleh points
- Category: tax
- Who it applies to: self-employed olim (who must file an annual return, sec. 131 / F11 of tax_2026_israeli_income_exemption) and any oleh who must file for other reasons (tax_foreign_income_reporting F3).
- Rule sketch: `work_situation` includes self_employed; due each year by 30 April / 31 May of the following year.
- Facts:
  - F1 [steps] The self-employed claim oleh credit points by attaching the teudat oleh to the annual return. | sources: S1
  - F2 [timing] Due 30 April of the following year; 31 May for those who must file online as self-employed or keep double-entry books. NBN: 30 April, with an extension if a certified accountant represents you. | sources: S8 (sec. 132), S17
  - F3 [notes_if] Self-employed olim who qualify can lower their advance payments for the 2026-2030 exemption (form 116ע) or claim it in the return. | sources: S11, S2
- Agreement: F1 Kol Zchut only; F2 law + NBN.
- Problems: F1 single-source. Annual return form numbers (1301 / 1214) did not appear on any fetched page (only in a search snippet), so TODO.

### tax_purchase_tax_oleh: Claim the reduced purchase tax (mas rechisha) as an oleh
- Category: housing (tax)
- Who it applies to: olim buying a residential apartment (single apartment, price cap) or a business building, from one year before aliyah to 7 years after it (F1, F2). Usable once for a home and once for a business.
- Rule sketch: proposed `home_purchase` answer = bought within the year before aliyah, or planning to buy; show if `arrival_date` within the last 7 years (longer after IDF/national service).
- Facts:
  - F1 [applies_if] "Oleh" for this purpose means someone who entered after 28.2.1963 with an oleh visa or certificate under the Law of Return, or an A1 (potential oleh) temporary visa. Some people on a second stay also count if their first stay was on an A1 visa for regular army service, study or as a visiting lecturer/expert, and they did not use the benefit then. | sources: S14 (reg. 12(a)), S4
  - F2 [timing] The purchase must fall between one year before first entering Israel as an oleh and 7 years after. Compulsory IDF or national service is not counted in the 7 years. For an apartment still being built, aliyah can be up to 3 years after the purchase if the aliyah approval was received within a year (Kol Zchut wording). | value: -1 year to +7 years | sources: S14 (regs. 12(b), 12א(a)), S4, S12, S18
  - F3 [cost] Residential apartment, olim who arrived after 15.08.2024 (rates 15.08.2024-15.01.2028): 0% up to NIS 1,978,745; 0.5% up to NIS 6,055,070; 8% up to NIS 20,183,565. No oleh rate above that price. The apartment must be the buyer's only apartment. | value: thresholds as stated "for 2026" (Tax Authority) / "valid to 15.01.2028" (Kol Zchut) | sources: S4, S12, S14 (reg. 12א, by reference to sec. 9(c1c) of the law, not fetched), S18 (conditions, no amounts)
  - F4 [cost] Business building (and, for olim who arrived before 15.08.2024, also an apartment, including one that is not their only apartment): 0.5% up to NIS 1,988,090 and 5% above. | value: NIS 1,988,090 (law: "2024 to 2027") | sources: S14 (reg. 12(b)), S4, S12, S18
  - F5 [applies_if] One time only for a home and one time for a business. If spouses buy jointly and only one is an oleh, the whole purchase is treated as bought by the oleh. Unmarried co-buyers who marry within 12 months can get a refund. | sources: S14 (regs. 12(c),(d), 12א(b),(d)), S4
  - F6 [steps/where] Apply to the Real Estate Taxation (Misui Mekarkein) office for the property's area, with the request for partial purchase-tax exemption (form 2973 per gov.il service title in search results). | sources: S4 (single publisher; gov.il service page unfetchable)
  - F7 [documents] A population-registry extract showing entry details; a marriage certificate if spouses buy jointly and only one is entitled. | sources: S4 (single publisher)
  - F8 [notes_if] Whether the oleh has to live in the apartment: conflict, see C3.
- Agreement: F1, F2, F4, F5: regulations + Kol Zchut (+ Tax Authority guide, NBN). F3: Kol Zchut + Tax Authority guide (the amounts in the law are in sec. 9(c1c), not fetched). F6, F7: Kol Zchut only.
- Problems: F6, F7 single-source; the official form page and PDF are unfetchable (archive copy is a 403). Kol Zchut's war-time extension of the "single apartment" timelines (purchases 28.02.2024-30.05.2026) may already be out of date. Figures are indexed every 16 January; the business threshold is stated for 2024-2027 and the residential thresholds until 15.01.2028.

## Documents

- **Teudat oleh** (oleh certificate): needed for form 101 (S1), for form 116ע (S11) and with the self-employed return (S1). It comes from the Ministry of Aliyah, which is covered in another topic's research.
- **Form 101** (employee tax card): from the employer, filled in at the start of work and each tax year (S1). No apostille or translation.
- **Form 116ע**: the Tax Authority form used to claim the 2026-2030 exemption during the year. Attach payslips or income statements, the simulator printout and the teudat oleh (S11). Not seen; no gov.il copy fetched.
- **Border crossing record (בירור פרטים על נוסע)**: entry and exit dates, used to fill in the days-in-Israel simulator (S11). It comes from the Population Authority; how to get it is not covered in my sources.
- **Form 2402**: the declaration to the bank for the foreign-currency deposit exemption (S15, S3).
- **Purchase tax**: request for partial purchase-tax exemption; population-registry extract with entry details; marriage certificate if relevant (S4).
- **Osek patur registration**: rental/purchase contract for premises; form 4440 for spouses applying separately (S5).
- No source mentions an apostille or translation for any of these documents.

## Questions needed

- `has_foreign_income_or_assets`: boolean. "Do you (or your spouse or minor children) have income, bank accounts, investments, pensions, property, companies or trusts outside Israel?" Sensitive: yes (financial). Needed by tax_foreign_income_reporting and tax_fx_deposit_declaration. Why: since 2026 the reporting duty depends on it. Optional follow-up `foreign_assets_large`: boolean, "worth about NIS 2 million or more, or a stake in a private foreign company?" (sensitive). This would distinguish "must file" from "may have to file" (F3), pending professional confirmation.
- `home_purchase`: single. Options: bought in Israel within the year before aliyah / plan to buy within 7 years / no plans. Sensitive: no. Needed by tax_purchase_tax_oleh.
- `aliyah_basis`: for this topic, an answer is needed on whether ezrach oleh and katin chozer count as "oleh" for credit points (sec. 35(d)), for purchase tax (reg. 12(a)) and for the 2026 exemption. The 2026 law's definition includes anyone entitled to an absorption basket under sec. 2 of the Absorption Basket Law (S10). The sec. 35 and reg. 12 definitions are narrower on their face. No fetched page addresses these statuses directly, so the gov.il immigrant guide (unfetchable) is needed.
- Not proposed: questions about army service or studies. Show the exclusion from the 54-month and 7-year counts as a note instead.

## Conflicts

- **C1, end of the 2026 exemption window.** Value A: residency from 5.11.2025 "until the end of tax year 2026" = 31.12.2026. Sources: law text S10 (ed. April 2026); Tax Authority circular 07/2026 S11 (5 July 2026); Kol Zchut credit-points and tax-benefits pages S1, S3 (updated 8 May 2026). Value B: until 10.02.2027. Sources: Kol Zchut exemption page S2 (updated 9 Nov 2026, citing a Tax Authority notice of 28.10.2026 under sec. 38 of Basic Law: The Knesset); Tax Authority guide S12 (dated 08.10.26, archived 2.11.2026); NBN S19 (25 Oct 2026). Which should win: the law text says 31.12.2026, but the newer official sources all give 10.02.2027 and give a legal reason (an extension of temporary laws under the Basic Law). The notice itself (gov.il pa281026-1) is unfetchable. Proposed: use 10.02.2027 and flag it unverified until the notice is read. The older Kol Zchut pages S1/S3 are stale on this point.
- **C2, how to claim the 2026 exemption.** Value A: through tax coordination (employees) or lower advance payments (self-employed) on form 116ע during the year, or in the annual return. Source: circular 07/2026 (S11, July 2026). Value B: it cannot be received in advance; claim a refund after the tax year ends. Source: Kol Zchut S2 (Nov 2026). Which should win: the circular, which is the Tax Authority's own procedure document. Kol Zchut's text seems to come from before the circular, although the page was edited later.
- **C3, whether the oleh must live in the apartment (purchase tax, olim after 15.08.2024).** Value A: Kol Zchut S4 (Mar 2026) says the oleh rate is for a residential apartment the oleh will live in, which must be their only apartment. Value B: NBN guest article S18 (May 2026) says that since 15.08.2024 it can also be an investment apartment the oleh won't live in, as long as it is their single residence. The regulation (S14, reg. 12א) requires a residential apartment that meets the single-apartment test in sec. 9(c1c)(2) of the law; it says nothing about living there. The old reg. 12 (business track) has no such wording either. Sec. 9 itself was not fetched. Which should win: the regulation appears to support B, but this needs sec. 9(c1c) of the Real Estate Taxation Law to confirm. Content should not state a residence requirement until then.
- **C4 (side issue, not an oleh task), basic resident credit points.** Kol Zchut S1: 2.25 points for every resident. Tax Authority guide S12: men 2.5, women 2.75. NBN S17: 2¼ for men and 3¼ for women. Not needed for the oleh tasks; flag for whichever topic covers basic credit points.
- **Not conflicts but stale figures:** NBN's point value (NIS 235/month, and NIS 242 "in 2024") and its osek patur cap (NIS 120,000 for 2024/2025) are older than the 2026 values (NIS 242/month and NIS 122,833).

## Hebrew vs English

- Kol Zchut: the English section has been removed. The old English URL (`/en/Income_Tax_Credit_Points_for_New_Immigrants`) now shows the notice page "Information in English" (S7). The page says about 700 pages were translated in 2012-13 with the Shira Pransky Project, and that the English content was taken down on 2 February 2023 because it could not be kept up to date. Search engines still list the old English titles. No English Kol Zchut source can be used.
- Tax Authority olim guide: a Hebrew PDF (S12, archived) and an English PDF (`IncomeTax_new-immigrants-english-081026.pdf`) both exist. The English one has no archive snapshot, so I could not compare them.
- NBN pages are English only. They are guest articles by a CPA and a lawyer (S17, S18), partly out of date (see Conflicts). NBN S19 is current on the 2026 changes.
- gov.il service pages exist in both he/en (tax-relief-new-immigrants, real-estate-2973b, application_for_year_of_acclimatization), but neither language could be fetched.

## Unfetchable / dead

gov.il HTML pages (JavaScript apps, blocked; listed for the content owner), with the tasks each would upgrade:
- https://www.gov.il/he/service/tax-relief-new-immigrants (en: https://www.gov.il/en/service/tax-relief-new-immigrants): application and simulator for the 2026-2030 exemption. Upgrades tax_2026_israeli_income_exemption.
- https://www.gov.il/he/pages/pa281026-1: Tax Authority notice of 28.10.2026 extending tax enactments (the source of the 10.02.2027 date). Upgrades tax_2026_israeli_income_exemption (resolves C1).
- https://www.gov.il/he/pages/tax-reform-for-new-olim: Ministry of Aliyah page on the olim tax reform. Upgrades tax_2026_israeli_income_exemption, tax_foreign_income_reporting.
- https://www.gov.il/he/pages/immigrant-guide-1?chapterIndex=4: Ministry of Aliyah immigrant guide, tax chapter. Upgrades tax_credit_points_employee (form 101 and refund steps), tax_foreign_income_reporting, and the ezrach oleh / katin chozer question.
- https://www.gov.il/he/service/application_for_year_of_acclimatization (en: https://www.gov.il/en/service/application_for_year_of_acclimatization): the form and channel for the acclimatization year. Upgrades tax_acclimatization_year.
- https://www.gov.il/he/service/real-estate-2973b (en: https://www.gov.il/en/service/real-estate-2973b): form 2973, partial purchase-tax exemption for olim. Upgrades tax_purchase_tax_oleh.
- https://www.gov.il/he/departments/general/guide-for-seller-right-in-land: Tax Authority buyer/seller guide. Upgrades tax_purchase_tax_oleh.
- https://www.gov.il/en/service/apply_for_consultation_tax_benefits_and_entrepreneurship: Ministry of Aliyah tax/business consultation. Could upgrade tax_open_business_file.

gov.il PDFs:
- https://www.gov.il/BlobFolder/service/real-estate-2973b/he/Service_Pages_Real_Estate_Taxation_misui2973.pdf: the only archive snapshot (2025-01-19) is a 403. Would upgrade tax_purchase_tax_oleh.
- https://www.gov.il/BlobFolder/legalinfo/reforms-immigrants-income-tax-reduction/he/generalInformation_reforms_reformaolim2008_06.pdf: no snapshot found (CDX empty). It is the background to the 2008 reform; would upgrade tax_foreign_income_reporting.
- https://www.gov.il/BlobFolder/generalpage/new-immigrants-france-081026/he/IncomeTax_new-immigrants-english-081026.pdf: no snapshot. Needed for the Hebrew vs English comparison.
- Note on S11: CDX had no snapshot of circular 07/2026 (https://www.gov.il/BlobFolder/service/tax-relief-new-immigrants/he/IncomeTax_hozer-7-2026-acc.pdf). One plain request (no browser, no workaround) returned the PDF with HTTP 200 and content-type application/pdf, so it was used. The content owner should confirm this is acceptable under rule 6; if not, S11 should be treated as unfetchable.

Other:
- bluewhitefinance.com: 403 bot challenge on the single try. Search did not turn up a specific Blue & White Finance tax page to look up in the archive.
- Kol Zchut: guessed titles `שנת_הסתגלות` and `פתיחת_עסק` returned 404. They were guesses, not dead links. Kol Zchut's own page links to the acclimatization year go to gov.il.
- Kol Zchut English credit-points URL: now shows the "English removed" notice (see Hebrew vs English).
- Wikisource: a guessed title for amendment 272 returned 404. The amendment was read from Reshumot on fs.knesset.gov.il instead (S9).
- News used only as pointers (not fetched, no facts taken): mako.co.il and calcalist.co.il articles on Amendment 272 and the 2026 temporary law; jpost.com article on circular 07/2026.

## Future work: returning residents (out of scope for v1)
- Veteran returning residents (10+ consecutive years abroad) get the same 10-year foreign-income exemption as olim (S8 sec. 14(a)). The 2026 reporting change applies to them too (S9). They are also covered by the 2026-2030 Israeli-income exemption, provided they hold a returning-resident certificate from the Ministry of Aliyah (S10 sec. 1).
- Returning residents with 6+ years abroad get a 5-year exemption on some non-business foreign income (S8 sec. 14(c), S12).
- Credit points under sec. 35 cover returning residents only if they returned between 16.05.2010 and 30.09.2012 (S8 sec. 35(d)).

## Ezrach oleh and katin chozer for tax purposes

Fetched 2026-12-09 (follow-up question). S1-S4, S8, S10, S12, S14 and S15 were fetched again for
this question. S11 was fetched with one plain request to gov.il, as the content owner approved; no
other gov.il request was made. Status definitions as in status-ids.md F6 (EO: Israeli
citizen born abroad to an Israeli parent, not yet living in Israel) and F7 (KC: Israeli citizen who
left Israel with a parent before 14 and usually returns after 17).

Two kinds of test appear in the tax rules, and they treat EO and KC differently:
- Benefits tied to the label **"oleh"** (credit points, purchase tax, and partly the 2026 law). The
  definitions rely on an oleh visa or certificate under the Law of Return, which EO and KC do not
  hold: they are already citizens and get a Teudat Zakaut, not a Teudat Oleh (status-ids.md
  receive_arrival_documents F2). They are covered only through an extra category.
- Benefits tied to **"became an Israeli resident for the first time"** or **"veteran returning
  resident"** (10-year foreign-income exemption, acclimatization year, foreign-currency deposit).
  These do not mention oleh status at all. Whether they apply depends on the person's residence
  history, not their MOIA status.

No Kol Zchut page is about EO or KC as such. The sitemap has no page titled אזרח עולה or קטין
חוזר, and both guessed URLs return 404. The Kol Zchut tax pages (S1-S4) name neither status. The
Tax Authority sheet (S12) and circular 07/2026 (S11) name neither status either. NBN's EO and KC
guides (S27, S28) say nothing about tax.

- E1 [applies_if] **Credit points (sec. 35).** KC: **included, if they were abroad 5 years or more.**
  Under rules the Finance Minister made under sec. 35, a person who left Israel as a minor (under
  18) and came back after at least 5 years counts as an oleh for the sec. 35(a)-(b) credit points.
  The same rules let the soldier or student leave regular army service and post-secondary study out
  of the period. This confirms the army/study exclusion in tax_credit_points_employee F3, which so
  far rested on Kol Zchut alone. The rules still say "42 months" (not updated for the 54-month
  period). | sources: S24 (rules 1-3), S8 (sec. 35(c)-(e) gives the power to make these rules)
  - Caveats: the rules' test (left under 18, 5+ years abroad) is not the same as the MOIA KC test
    (left under 14). A KC who was abroad less than 5 years falls outside it. Sec. 35(c) gives the
    credit only the first time someone becomes an oleh. Law only: no official or Kol Zchut page
    applies these rules to KC, so this is single-publisher.
- E2 [applies_if] **Credit points (sec. 35).** EO: **unclear (leans excluded on the text).** The
  sec. 35(d) definition covers holders of an oleh visa or certificate, people entitled to one who
  hold an A/1 visa, returning residents of 2010-2012, and classes the Finance Minister adds. The
  1977 rules add people who lived in Israel before (rule 2). An EO who never lived in Israel fits
  none of these, and I found no designation by the Finance Minister that covers EO. | sources: S8
  (sec. 35(d)), S24. Search results show a CPA firm's blog saying EO get the same points as olim.
  It was not used (rule 4), so it is only a pointer. Would settle it: the Ministry of Aliyah immigrant
  guide, tax chapter (https://www.gov.il/he/pages/immigrant-guide-1?chapterIndex=4; NBN links the
  English version as chapterIndex=5, S26).
- E3 [applies_if] **10-year foreign-income exemption (sec. 14(a)) and the 2026 reporting change.**
  The test is "became an Israeli resident for the first time" or "veteran returning resident" (10+
  consecutive years as a non-resident). Oleh status is not part of it. | sources: S8 (sec. 14(a)), S12
  (says "new olim or veteran returning residents abroad over 10 years")
  - EO who never lived in Israel: **included** on the text, as a first-time resident (my reading of
    S8; no official page names EO).
  - KC: **unclear.** A KC lived in Israel as a child, so is probably not a "first-time" resident. A
    KC who was a non-resident for 10+ consecutive years would instead be a veteran returning
    resident, with the same 10-year exemption (S8 sec. 14(a)); a KC with less time abroad may get
    neither. Whether a child living in Israel with their family counted as an Israeli resident is my
    reading of the residence definition; no fetched page says it. NBN also warns, in general terms,
    that earlier long stays in Israel may limit this benefit (S26). Would settle it: the same gov.il
    immigrant-guide tax chapter, or a Tax Authority ruling.
- E4 [applies_if] **Acclimatization year (sec. 14(b)).** Same test as E3: first-time resident or
  veteran returning resident. EO: **included** (same reading as E3). KC: **unclear**, and possible
  only as a veteran returning resident. | sources: S8 (sec. 14(b)(1)). Would settle it:
  https://www.gov.il/he/service/application_for_year_of_acclimatization (unfetchable).
- E5 [applies_if] **2026-2030 Israeli-income exemption.** The 2026 law defines "oleh" more widely
  than sec. 35. It includes anyone in a class entitled to an absorption basket under sec. 2 of the
  Absorption Basket Law, 1994, unless their citizenship was revoked. That sec. 2 leaves who is
  entitled to the minister's regulations or, until there are any, the ministry's procedures. Kol
  Zchut says the basket conditions apply to EO and KC as well, by MOIA's definitions. NBN adds that a
  KC gets the basket only if they spent under a year in Israel before aliyah. Circular 07/2026 also
  requires both conditions: the person is an "oleh" under that definition **and** became a resident
  for the first time between 5.11.2025 and the end of the window (or is a veteran returning resident
  holding a MOIA returning-resident certificate). The date that counts is when the person actually
  moved their centre of life to Israel, not the date of MOIA recognition. | sources: S10 (secs. 1,
  2(a)), S11 (para. 4), S25 (sec. 2), S23, S26
  - EO (basket-eligible, first time resident): **included.** This is law plus Kol Zchut plus NBN, by
    inference; no page names EO for this benefit.
  - KC: **unclear.** A KC may be an "oleh" under the basket route, but the law's oleh track also
    needs a first-time resident (see E3). A KC with 10+ years abroad may instead qualify as a veteran
    returning resident, which needs a MOIA returning-resident certificate (S10 sec. 1, S11). Whether
    a KC's Teudat Zakaut is accepted on form 116ע in place of the teudat oleh / returning-resident
    certificate (S11 para. 10) is not stated. Would settle it:
    https://www.gov.il/he/service/tax-relief-new-immigrants and
    https://www.gov.il/he/pages/tax-reform-for-new-olim (both unfetchable).
- E6 [applies_if] **Purchase tax (regs. 12, 12א).** EO and KC: **excluded on the text, not
  confirmed.** For purchase tax, "oleh" means someone who entered after 28.2.1963 holding an oleh
  visa, an oleh certificate, or an A/1 visa. The Finance Minister may add classes. The one designation
  printed with the regulations covers only certain people on a second stay whose first stay was
  on A/1. Reg. 12א (homes) uses the same definition. Neither EO nor KC holds one of those documents.
  Kol Zchut's purchase-tax page (S4) says only "olim" and does not address them. | sources: S14
  (regs. 12(a), 12א(a)), S4. Would settle it: https://www.gov.il/he/service/real-estate-2973b
  (form 2973, unfetchable) or a published designation by the Finance Minister that I did not find.
- E7 [applies_if] **Foreign-currency deposit (form 2402).** The order covers only someone who
  became an Israeli resident for the first time. EO: **included** (same reading as E3). KC:
  **probably excluded** from this order, because a KC was a resident before. Wikisource lists a
  separate 2003 order for returning residents, which I did not fetch (returning residents are out of
  scope). | sources: S15 (secs. 2(1), 2(3)-(4)), S8 (note under sec. 14 listing both orders). Would
  settle it: a Tax Authority or bank page on form 2402 eligibility (none found).
- Agreement: E1 is law only (rules plus ordinance). E2 has no source that includes EO. E3, E4 and
  E7 are law text only; how EO and KC fit is my reading, not stated anywhere. E5 combines law,
  circular, Kol Zchut and NBN, but the EO/KC result is by inference. E6 is regulation plus Kol
  Zchut, both silent on EO/KC.
- Problems: no official page that names EO or KC for any tax benefit could be fetched. Everything
  above should stay `unverified`. For each benefit, content should either restrict the rule to
  `aliyah_basis` = oleh, or show EO/KC a "may apply: check with the Tax Authority" note. Exception:
  KC with 5+ years abroad for credit points (E1) has direct law support, but only from one
  publisher. Proposed rule-sketch effect, pending review:
  `tax_credit_points_employee` might apply for KC (show the 5-year condition) and is unclear for EO.
  `tax_foreign_income_reporting`, `tax_acclimatization_year`, `tax_fx_deposit_declaration`
  apply to EO and are unclear for KC. `tax_2026_israeli_income_exemption` applies to EO and is
  unclear for KC. `tax_purchase_tax_oleh` is unclear for both (leans excluded).

## Sources
- S1: https://www.kolzchut.org.il/he/נקודות_זיכוי_ממס_הכנסה_לעולה_חדש | נקודות זיכוי ממס הכנסה לעולה חדש | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-05-08 | fetched: 2026-12-09 | translation: none (English removed, see S7) | notes: cites Income Tax Ordinance sec. 35; its exemption-window date (31.12.2026) is stale
- S2: https://www.kolzchut.org.il/he/פטור_ממס_הכנסה_לעולים_חדשים_ולתושבים_חוזרים_ותיקים | פטור ממס הכנסה לעולים חדשים ולתושבים חוזרים ותיקים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-09 | fetched: 2026-12-09 | translation: none | notes: cites the 2026 temporary law and the Tax Authority notice of 28.10.2026
- S3: https://www.kolzchut.org.il/he/הטבות_מס_לעולים | הטבות מס לעולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-05-08 | fetched: 2026-12-09 | translation: none | notes: 10-year exemption, FX deposit, acclimatization year; Ministry of Aliyah business info line *8115
- S4: https://www.kolzchut.org.il/he/הנחה_במס_רכישה_לעולים | הנחה במס רכישה לעולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-03-31 | fetched: 2026-12-09 | translation: none | notes: cites purchase tax regs 12, 12א
- S5: https://www.kolzchut.org.il/he/עוסק_פטור | עוסק פטור | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-17 | fetched: 2026-12-09 | translation: none
- S6: https://www.kolzchut.org.il/he/עוסק_מורשה | עוסק מורשה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-03 | fetched: 2026-12-09 | translation: none
- S7: https://www.kolzchut.org.il/en/Income_Tax_Credit_Points_for_New_Immigrants | כל-זכות: מידע באנגלית - Information in English (notice served at this URL) | publisher: kol_zchut | kind: kol_zchut | lang: he/en | last_updated: 2023-07-12 | fetched: 2026-12-09 | translation: none | notes: records that the English content was removed on 2023-02-02
- S8: https://he.wikisource.org/wiki/פקודת_מס_הכנסה | פקודת מס הכנסה [נוסח חדש] (secs. 14, 35, 131, 132, 134ב, 135, 135א1) | publisher: knesset | kind: law | lang: he | last_updated: 2026-09-06 (page edit) | fetched: 2026-12-09 | translation: none | notes: consolidated text on Wikisource, not official. Amendment 272 changes are marked "for those resident from 2026"
- S9: https://fs.knesset.gov.il/25/law/25_lsr_4303082.pdf | חוק לתיקון פקודת מס הכנסה (מס' 272), התשפ"ד-2024, Sefer HaChukim 3205 | publisher: knesset | kind: law | lang: he | last_updated: 2024-04-07 (publication) | fetched: 2026-12-09 | translation: none | notes: official Reshumot text; sec. 12(a) sets the 1.1.2026 start
- S10: https://he.wikisource.org/wiki/חוק_עידוד_עלייה_לישראל_וחזרה_אליה_(הוראת_שעה) | חוק עידוד עלייה לישראל וחזרה אליה (הוראת שעה), התשפ"ו-2026 (ס"ח תשפ"ו 416) | publisher: knesset | kind: law | lang: he | last_updated: 2026-04-02 (page edit) | fetched: 2026-12-09 | translation: none | notes: Wikisource copy; the official Reshumot PDF was not fetched; does not show the 10.02.2027 extension
- S11: https://www.gov.il/BlobFolder/service/tax-relief-new-immigrants/he/IncomeTax_hozer-7-2026-acc.pdf | חוזר מס הכנסה 07/2026 - הוראת השעה חוק עידוד עלייה לישראל וחזרה אליה | publisher: gov_tax | kind: law (procedure) | lang: he | last_updated: 2026-07-05 (circular date) | fetched: 2026-12-09 | translation: none | notes: fetched directly (plain request answered with the PDF; no archive snapshot existed). See Unfetchable note
- S12: https://web.archive.org/web/20261102125541id_/https://www.gov.il/BlobFolder/generalpage/new-immigrants-france-081026/he/IncomeTax_new-immigrants-hebrew-081026.pdf | שוקלים עלייה לישראל? (Tax Authority olim benefits sheet) | publisher: gov_tax | kind: official | lang: he | last_updated: 2026-11-02 (snapshot; file name dated 08.10.26; text says "correct for 2026") | fetched: 2026-12-09 | translation: https://www.gov.il/BlobFolder/generalpage/new-immigrants-france-081026/he/IncomeTax_new-immigrants-english-081026.pdf (not fetched) | archived_from: https://www.gov.il/BlobFolder/generalpage/new-immigrants-france-081026/he/IncomeTax_new-immigrants-hebrew-081026.pdf | notes: short official summary
- S13: https://he.wikisource.org/wiki/תקנות_מס_הכנסה_(פטור_מהגשת_דין_וחשבון) | תקנות מס הכנסה (פטור מהגשת דין וחשבון), התשמ"ח-1988 | publisher: gov_tax | kind: law | lang: he | last_updated: 2026-08-31 (page edit) | fetched: 2026-12-09 | translation: none | notes: Finance Ministry regulations; Wikisource copy
- S14: https://he.wikisource.org/wiki/תקנות_מיסוי_מקרקעין_(שבח_ורכישה)_(מס_רכישה) | תקנות מיסוי מקרקעין (שבח ורכישה) (מס רכישה), regs. 12, 12א | publisher: gov_tax | kind: law | lang: he | last_updated: 2026-10-28 (page edit) | fetched: 2026-12-09 | translation: none | notes: residential thresholds are in sec. 9(c1c) of the law, not fetched
- S15: https://he.wikisource.org/wiki/צו_מס_הכנסה_(פטור_ממס_על_הכנסה_מריבית_על_פיקדון_במטבע_חוץ) | צו מס הכנסה (פטור ממס על הכנסה מריבית על פיקדון במטבע חוץ), התשס"ג-2002 | publisher: gov_tax | kind: law | lang: he | last_updated: 2025-05-13 (page edit) | fetched: 2026-12-09 | translation: none
- S16: https://he.wikisource.org/wiki/תקנות_מס_ערך_מוסף_(רישום) | תקנות מס ערך מוסף (רישום), תשל"ו-1976 | publisher: gov_tax | kind: law | lang: he | last_updated: 2026-02-16 (page edit) | fetched: 2026-12-09 | translation: none
- S17: https://www.nbn.org.il/life-in-israel/finances/taxes/taxation-in-israel-general-information/ | Taxation in Israel - General Information | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-17 | fetched: 2026-12-09 | translation: none | notes: guest post by a CPA; several figures stale (point value, osek patur cap, resident points)
- S18: https://www.nbn.org.il/life-in-israel/finances/taxes/planning-your-aliyah-purchase-tax/ | Planning Your Aliyah: Purchase Tax | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-10 | fetched: 2026-12-09 | translation: none | notes: guest post by a lawyer; no amounts; source of C3
- S19: https://www.nbn.org.il/life-in-israel/finances/taxes/taxation-of-new-immigrants-rules-in-israel/ | U.S.-Israel Income Tax Update 2026 (incl. 2026 reform and disclosure rules) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-10-25 | fetched: 2026-12-09 | translation: none | notes: current on the 10.02.2027 extension and the 1.1.2026 reporting change
- S20: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/understanding-israeli-salary-stubs/ | Understanding Israeli Salary Stubs | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-12 | fetched: 2026-12-09 | translation: none | notes: point value given for 2024 (stale)
- S21: https://www.easyaliyah.com/blog/major-tax-changes-for-olim-beginning-january-2026 | Major Tax Changes for Olim Beginning January 2026 | publisher: easy_aliyah | kind: organization | lang: en | last_updated: 2025-05-11 | fetched: 2026-12-09 | translation: none | notes: blog written before the change took effect; claims (form 150; all post-2026 olim file returns) go beyond the law text
- S22: https://www.kolzchut.org.il/he/עולים | עולים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: not checked | fetched: 2026-12-09 | translation: none | notes: used only to find the pages above
- S23: https://www.kolzchut.org.il/he/סל_קליטה | סל קליטה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-10-21 | fetched: 2026-12-09 | translation: none | notes: says the basket conditions apply also to ezrach oleh and katin chozer, per MOIA definitions (EO/KC section)
- S24: https://he.wikisource.org/wiki/כללי_מס_הכנסה_(זיכוי_לעולים_במקרים_מיוחדים) | כללי מס הכנסה (זיכוי לעולים במקרים מיוחדים), תשל"ח-1977 (ק"ת תשל"ח 84) | publisher: gov_tax | kind: law | lang: he | last_updated: 2025-05-13 (page edit) | fetched: 2026-12-09 | translation: none | notes: rules under sec. 35; rule 2(3) (left as a minor, back after 5+ years) and rule 3 (army/study); text still says 42 months (EO/KC section)
- S25: https://he.wikisource.org/wiki/חוק_סל_קליטה | חוק סל הקליטה, התשנ"ה-1994 (served as חוק_סל_הקליטה) | publisher: knesset | kind: law | lang: he | last_updated: 2022-02-16 (page edit) | fetched: 2026-12-09 | translation: none | notes: sec. 2 leaves eligibility to regulations / ministry procedures (EO/KC section)
- S26: https://www.nbn.org.il/aliyah-rights-and-benefits/ | Aliyah Rights and Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2026-03-25 | fetched: 2026-12-09 | translation: none | notes: KC basket condition (under 1 year in Israel before aliyah); links the gov.il immigrant guide tax chapter; point value "as of January 2024" (stale) (EO/KC section)
- S27: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-an-ezrach-oleh/ | Making Aliyah as an Ezrach Oleh | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-12 | fetched: 2026-12-09 | translation: none | notes: no tax content (checked for the EO/KC section)
- S28: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-a-katin-chozer/ | Making Aliyah as a Katin Chozer | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-30 | fetched: 2026-12-09 | translation: none | notes: no tax content (checked for the EO/KC section); NBN's post-aliyah KC guide (2024-07-31) also has none
