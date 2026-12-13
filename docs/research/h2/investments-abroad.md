# H2: investments, pensions and accounts abroad

Fetched 2026-12-13. Researcher: H2 investments-abroad agent. Draft task:
`content/tasks/tax/tax_foreign_income_exemption_end.yaml` (unverified). Fetched text is in
`.fetch-cache/h2-investments-abroad/` (gitignored); cache file names are given per source below.

## Summary

An oleh's income and gains from abroad (salary or business abroad, interest, dividends, rent,
pensions, capital gains, also on assets bought after aliyah) are exempt from Israeli tax for 10 years
from first becoming resident (Ordinance s.14(a)). The 2026 change (Amendment 272) removed, for
residents from 1 January 2026, the 10-year exemption from *reporting* (s.134ב, s.135(1)(ב)); the tax
exemption is unchanged. Both halves are already covered: `tax_foreign_income_reporting` (2026+
arrivals must report), `tax_acclimatization_year`, `tax_fx_deposit_declaration` (form 2402) and
`banking_transfer_funds_from_abroad` (bank source-of-funds checks). What no task covers is the **end
of the 10 years**: from then foreign income is no longer exempt, a gain on a foreign asset sold later
is split by time (s.97(ב)(3)), pre-2026 arrivals lose the reporting exemption, while the foreign-pension
tax cap (s.9ג) stays. One new task covers this, with a "get advice" step for pensions and
investments abroad (no source gives rules for moving a foreign pension to Israel).

## Existing tasks checked (not duplicated)

- `tax_foreign_income_reporting`: the 10-year exemption (step 1) and the 2026 reporting change, for
  arrivals from 2026. The new task links to it for the filing triggers and does not repeat them.
- `tax_2026_israeli_income_exemption`: Israeli earned income 2026-2030; not about foreign income.
- `tax_acclimatization_year`: the new task only restates that the year counts within the 10 years.
- `banking_transfer_funds_from_abroad`: source-of-funds documents, bank questions (AML), cash
  deposits reported. Nothing new found to add; NBN's investments article (F10) agrees that AML rules
  make moving money slower, an opinion that could be cited there as a second, weak source.
- `tax_fx_deposit_declaration`: 20-year FX deposit interest exemption; Kol Zchut agrees (not repeated).

## Task candidates

### tax_foreign_income_exemption_end: Plan for the end of your 10-year exemption on income from abroad
- Category: tax
- Who it applies to: first-time residents (olim) and veteran returning residents with income or
  assets abroad (F1).
- Rule sketch: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and
  `has_foreign_income_or_assets == yes` (same as `tax_fx_deposit_declaration`), any arrival date.
- Facts:
  - F1 [applies_if] A first-time resident or veteran returning resident (10+ consecutive years a
    non-resident) is exempt for 10 years from becoming resident on income from the s.2/2א/3 sources
    produced abroad or from assets abroad, unless they ask otherwise | sources: income_tax_ordinance
    (s.14(a)), kz_olim_tax_benefits, kz_returning_10_tax, nbn_us_tax_compliance. Agree (law + 2).
  - F2 [timing] The exemption lasts 10 years from the date of becoming resident; the acclimatization
    year counts within it (s.14(b)(2)(a)) | sources: income_tax_ordinance, kz_olim_tax_benefits,
    nbn_us_tax_compliance. Agree. The planning window (days 3287-3652, the last year) is our reading.
  - F3 [steps] The exemption covers active and passive income, capital gains on assets abroad, pensions
    from abroad, and assets bought after aliyah within the 10 years | sources: kz_olim_tax_benefits,
    kz_returning_10_tax (one publisher); law s.14(a) and s.97(b)(1) agree in substance. Agree.
  - F4 [steps / hard] Capital gain on an asset held abroad is exempt if sold within 10 years (s.97(b)(1));
    sold later, the real gain is split: the share for purchase date to end of the 10 years is exempt,
    the rest is taxed at the s.91(b) rate (s.97(b)(3)); s.97(b3)(3) applies this to an Israeli
    company's shares bought while a non-resident | sources: income_tax_ordinance only. Kol Zchut gives
    the 10-year exemption but not the split. **Single source (law)**.
  - F5 [steps] After the 10 years the income is no longer within the exemption | our reading of F1
    ("for 10 years"); NBN's capital gains article assumes it ("not in the 10 year exemption period").
  - F6 [steps / hard] Pre-2026 arrivals: exempt for the 10 years from filing a return on foreign income
    (s.134ב) and from a capital declaration on foreign assets (s.135(1)(ב)); both repealed for
    residents from 2026 | sources: income_tax_ordinance, nbn_us_tax_compliance ("those who became
    residents before this date retain the older exemption ... for the 10-year benefit period"),
    nbn_taxation_general (2026 change). Agree (law + NBN).
  - F7 [steps / hard] Foreign pension for work abroad: Israeli tax capped at what would be paid in the
    paying country had the person stayed resident there (s.9ג); Kol Zchut calls it a permanent benefit
    | sources: income_tax_ordinance, kz_olim_tax_benefits, kz_returning_10_tax. Agree (law + KZ).
    NBN general: pension income is usually taxed at the marginal rate (not specific to olim).
  - F8 [steps] Get advice: Kol Zchut recommends consulting an accountant or tax adviser; NBN advises
    professional advice for foreign trusts, companies and cross-border structures and for investments
    and retirement planning | sources: kz_olim_tax_benefits, nbn_us_tax_compliance,
    nbn_investments_aliyah. Agree (soft; advice only).
  - F9 [where] Ministry of Aliyah business information line for olim and returning residents:
    *8115, from abroad 972-3-5117115 | sources: kz_olim_tax_benefits, kz_returning_10_tax (one
    publisher). **Single source**.
  - F10 [not used in YAML] NBN guest article (financial planner): rethink investments on moving;
    keep emergency money in Israel since AML rules make urgent transfers harder; plan when to
    transfer retirement money | nbn_investments_aliyah only; opinion.
  - F11 [notes_if, US] NBN guest CPA: outside the 10-year period, Israel taxes first a US citizen's
    gain on US shares (under 10% holding) under the treaty, with a US credit; US property gains taxed
    first by the US | nbn_capital_gains only. The YAML note only says to ask an adviser.
- Agreement: F1, F2, F3, F6, F7 agree (law + one more publisher). F4 law only. F5 our reading. F9
  single publisher. F8 soft. Stays unverified (7 open notes).
- Problems: no Hebrew Tax Authority page was readable (see below); the linear split has no second
  publisher; ezrach oleh / katin chozer status as in `tax_foreign_income_reporting`.

Not made into tasks: Ordinance s.14(d) (the Finance Minister may extend the periods for someone who
makes a significant investment in Israel; no regulations found); s.67ח (Israeli holding company
dividends for new residents); trusts (s.75טז1 etc.); returning residents with 6-10 years abroad
(out of scope).

## Documents

None.

## Questions needed

None. Uses `has_foreign_income_or_assets` and `us_person` (both exist).

## Conflicts

- Not new: Kol Zchut's olim tax page (2026-05-08) still says the 2026-2030 Israeli-income window ends
  31.12.2026; its returning-residents page (2026-11-18) says 10.02.2027. Already TAX-1 (resolved).
- No conflict on this topic's facts.

## Hebrew vs English

- No English official page read. NBN (English) agrees with the Hebrew law on the 10 years and the
  2026 reporting change, but does not mention the post-10-year gain split or the s.9ג pension cap.

## Unfetchable / dead

- https://www.gov.il/BlobFolder/generalpage/new-immigrants-france-081026/he/IncomeTax_new-immigrants-hebrew-081026.pdf
  via web.archive.org snapshot 20261102125541: fetched, but its fonts have no text mapping
  (pdftotext returns symbols only). Would be the Hebrew Tax Authority source for F1-F4, F7.
- https://www.gov.il/BlobFolder/service/tax-relief-new-immigrants/he/IncomeTax_hozer-7-2026-acc.pdf
  (Tax Authority, search result): web.archive.org CDX was "Temporarily Offline" on 2026-12-13; retry.
  Would upgrade F4 (gain split) if it covers it.
- https://www.gov.il/he/pages/immigrant-guide-1 (Tax Authority olim guide) and
  https://www.gov.il/he/service/tax-relief-new-immigrants: gov.il HTML, not tried (blocked).
  Would upgrade `tax_foreign_income_exemption_end` F1-F4, F6-F7.
- https://www.nbn.org.il/life-in-israel/finances/taxes/taxation-of-new-immigrants-rules-in-israel/
  now redirects (301) to .../taxes/us-tax-compliance/. `tax_foreign_income_reporting` cites the old
  URL as `nbn_tax_update_2026`: the main session should update it (the content is on the new page).
- No NBN or Kol Zchut page on transferring a foreign pension or retirement account to Israel was found
  (NBN sitemap searched; retirement pages have no pension-transfer content).

## Sources

- income_tax_ordinance: https://he.wikisource.org/wiki/פקודת_מס_הכנסה | פקודת מס הכנסה [נוסח חדש]
  (ss.9ג, 14, 97(ב), 97(ב3)(3), 134ב, 135(1)) | publisher: knesset | kind: law | lang: he |
  last_updated: 2026-12-13 (last Wikisource revision) | fetched: 2026-12-13 | translation: none |
  cache: ordinance.wiki, ordinance_rev.json
- kz_olim_tax_benefits: https://www.kolzchut.org.il/he/הטבות_מס_לעולים | publisher: kol_zchut | kind:
  kol_zchut | lang: he | last_updated: 2026-05-08 | fetched: 2026-12-13 | cache: kz_olim_tax.*
- kz_returning_10_tax: https://www.kolzchut.org.il/he/הטבות_במס_לתושבים_חוזרים_ששהו_בחו%22ל_מעל_10_שנים |
  publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-18 | fetched: 2026-12-13 |
  cache: kz_returning10.*
- nbn_us_tax_compliance: https://www.nbn.org.il/life-in-israel/finances/taxes/us-tax-compliance/ |
  U.S. Tax Compliance (incl. the 2026 Israeli reform section) | publisher: nbn | kind: organization |
  lang: en | last_updated: 2026-10-25 | fetched: 2026-12-13 | cache: nbn_us-tax-compliance.*
- nbn_taxation_general: https://www.nbn.org.il/life-in-israel/finances/taxes/taxation-in-israel-general-information/
  | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-17 | fetched: 2026-12-13 |
  cache: nbn_taxation-in-israel-general-information.*
- nbn_investments_aliyah: https://www.nbn.org.il/life-in-israel/finances/investments/do-your-investments-make-aliyah-with-you/
  | guest article (financial planner) | publisher: nbn | kind: organization | lang: en |
  last_updated: 2026-11-23 | fetched: 2026-12-13 | cache: nbn_do-your-investments-make-aliyah-with-you.*
- nbn_capital_gains: https://www.nbn.org.il/life-in-israel/finances/taxes/capital-gains-tax/ | guest
  article (CPA) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-29 |
  fetched: 2026-12-13 | cache: nbn_capital-gains-tax.*
- Read, not cited: NBN planning-your-retirement (2026-08-09), aliyah-versary-financial-checkup (2021),
  4-important-investment-tips (2021): no pension-transfer or tax facts used.

## What would raise the task to source_checked

- A Hebrew Tax Authority page or second publisher for the gain split (F4) and the after-10-years
  statement (F5): the gov.il olim guide or the hozer PDF.
- The Ministry of Aliyah's page for the *8115 line (F9), or drop it from `where`.
- Settle the ezrach oleh / katin chozer question (shared with `tax_foreign_income_reporting`).
- Run `npm run check-links`.

## For the main session

- New task id: `tax_foreign_income_exemption_end` (tax, important, window days 3287-3652 from
  arrival, not a hard deadline). Personas with `has_foreign_income_or_assets: yes` (`family`,
  `retiree`) get it; it is far in the future, so it sits in `long_running`/later sections.
- Publisher ids: `knesset`, `kol_zchut`, `nbn`; none new.
- Conflict entries for docs/content-conflicts.md: none new.
- Owner questions for docs/blockers.md: none new (the EO/KC first-time-resident question is already
  open on `tax_foreign_income_reporting`). Optional: should the app cover pension/retirement-account
  transfers beyond "get advice"? No fetched source supports more.
- docs/sources.md: the NBN tax update URL now redirects to us-tax-compliance (update
  `tax_foreign_income_reporting` source `nbn_tax_update_2026`); the Tax Authority olim PDF has no
  extractable text; web.archive.org was offline on 2026-12-13.
- Suggested small change (not made): `tax_foreign_income_reporting` could add `requires` or a
  mention linking to the new task for pre-2026 arrivals, who have no reporting task today.
- No question changes.
