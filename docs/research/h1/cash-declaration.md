# H1: reporting cash carried into or out of Israel

Fetched 2026-12-12. Researcher: H1 cash-declaration agent. Draft task:
`content/tasks/banking/customs_declare_cash_on_arrival.yaml` (unverified). Fetched text is in
`.fetch-cache/h1-cash/` (gitignored); cache file names are given per source below.

## Summary

Under the Prohibition on Money Laundering Law, anyone entering or leaving Israel with "money"
(cash, bank checks, travelers' checks, bearer securities, negotiable bills and stored-value
payment cards) worth NIS 50,000 or more must declare it to customs; the limit is NIS 12,000 at
listed land crossings and for Gaza. On arrival the declaration is made at the time of entry, on
form 84, in the red channel. Money moved through a bank is exempt. Not declaring is an offense
(prison or a fine), the money above the limit can be seized, and a financial penalty can be
imposed instead of prosecution. The threshold in the law is the current one (the schedule was
last amended in Hebrew year 5778, 2017-18; Wikisource revision 2026-10-12).

## Task candidates

### customs_declare_cash_on_arrival: If you bring NIS 50,000 or more in cash or checks, declare it to customs when you land
- Category: banking (next to the transfer and deposit tasks; the duty is administered by Customs).
- Who it applies to: everyone entering Israel (F1); relevant only if carrying money at or above the
  limit. Shown to oleh, ezrach_oleh and katin_chozer as an optional step (see Questions needed).
- Rule sketch: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]`; priority optional; timing
  arrival day 0 to 0, hard_deadline true (our reading).
- Facts:
  - F1 [applies_if] A person entering or leaving Israel must report money they carry if its value
    reaches the amount in the 4th schedule (law s.9(b)). | value: duty on entry and exit | sources:
    aml_law, kz_cash_border, moia_guide_2023
  - F2 [applies_if] Threshold: NIS 50,000 or more; NIS 12,000 or more when entering from or leaving
    to Gaza or through a land crossing terminal, defined as Rafah, Nitzana, Taba, Jordan River and
    Yitzhak Rabin (4th schedule, amended in Hebrew years 5772, 5773 and 5778, i.e. 2011-2018). | value: NIS 50,000 / NIS 12,000 |
    sources: aml_law; kz_cash_border (50,000; 12,000 at Nitzana, Erez, Jordan River, Yitzhak Rabin,
    Taba); moia_guide_2023 (50,000 or 12,000 at a land crossing, "above"); nbn_customs_benefits
    (above 50,000; says a 4.12.2017 law reduced it to 50,000).
  - F3 [steps] What counts as money: cash, bank checks, travelers' checks, bearer securities,
    negotiable bills, and payment cards that store value and that the issuer lets anyone use (law
    s.1). | sources: aml_law; kz_cash_border (same list, cards described as immediate-debit, not
    credit cards); aml_border_reporting_regs reg.1 (only cash, bank checks, travelers' checks,
    counted each or together). See Conflicts.
  - F4 [steps] Count it all together: Kol Zchut says to add up all the money one person holds; the
    regs count each item or all together. The 2023 guide adds that traveling with another person
    (even family) does not remove one's own duty, and jointly owned money split among travelers
    counts as one sum. | sources: kz_cash_border, aml_border_reporting_regs, moia_guide_2023
    (the family part is single source).
  - F5 [timing] On entry, the report is made at the time of entry (reg. 2(a)). | sources:
    aml_border_reporting_regs, kz_cash_border, moia_guide_2023 ("at entry or exit").
  - F6 [where/steps] Where there is a red and green channel, go through the red channel and give the
    customs officer the report form filled in completely (reg. 2(a)(1)); Kol Zchut: in the red
    channel after collecting baggage. Passing through the green channel with such money counts as
    not reporting (reg. 2(b)). | sources: aml_border_reporting_regs, kz_cash_border.
  - F7 [steps] The form is customs form 84; available at border stations and customs houses and
    on the Customs website (reg. 6); in Hebrew, English, Arabic and Russian (Kol Zchut, guide);
    Kol Zchut also gives a Tax Authority phone 074-7616934 and fax 076-8090265 to have it sent.
    In doubt, consult the customs staff at the crossing (guide). | sources:
    aml_border_reporting_regs, kz_cash_border, moia_guide_2023. Phone/fax single source, not used.
  - F8 [steps, not used] Where no customs officer is present, send the form by registered mail with
    delivery confirmation to the national center (Customs and VAT administration, P.O.B. 320,
    Jerusalem 91002 per Kol Zchut) within 72 hours of entry (reg. 2(a)(2)). At the Ashkelon,
    Herzliya and Tel Aviv marinas, give it to the border control officer (Kol Zchut only). Left out
    of the task: not relevant to an aliyah flight.
  - F9 [notes_if] The duty also covers leaving Israel (reg. 3: customs officer at the exit point,
    in the departures hall per Kol Zchut) and money sent by mail or another shipment (law s.9(c);
    regs 4-5: recipient reports on receipt or within 72 hours; sender before the money leaves
    their hands). | sources: aml_law, aml_border_reporting_regs, kz_cash_border.
  - F10 [summary] Exempt: Bank of Israel, banks, and a person moving money into or out of Israel
    through a bank (or a body named by order) (law s.9(d)). | sources: aml_law (single publisher;
    used only in the summary's last sentence).
  - F11 [notes_if] Consequences: breach is punishable by 6 months' prison or a fine (the Penal Law
    s.61(a)(4) amount, or ten times the unreported sum, whichever is higher) (law s.10); a police
    or customs officer may seize without a warrant the money above the exempt amount; it is
    returned if no financial penalty or indictment follows within 10 days (extendable by a court
    by 10 more) (s.11); a committee may impose a financial penalty up to half the s.61(a)(4) fine
    or up to five times the unreported sum, whichever is higher, and paying it bars prosecution
    (s.15). Kol Zchut: a criminal offense, prison or fine. | sources: aml_law, kz_cash_border.
    The task states only "fine or prison" and seizure, without amounts.
  - F12 [not used] NBN: up to NIS 1,250,000 in cash "allowed on an aliyah flight", and in practice
    declaring means "signing a waiver" with no questioning. No law or official basis found; not used.
  - F13 [cost] No source says whether filing form 84 costs anything. No cost field.
- Agreement: F1, F2 (50,000 and 12,000), F5, F6, F9: law/regulation text + Kol Zchut (+ the
  guide for F1, F2, F5). F3: law + Kol Zchut, regs narrower. F4 family part, F8 marinas, F10:
  single source. F11: law + Kol Zchut (seizure: law only).
- Problems: the land-crossing lists differ (Erez, Allenby); "above" vs "at least" 50,000; the
  payment-card wording; gov.il form 84 page unreadable; hard_deadline is our reading.

## Documents

Form 84 ("report on entry and exit of money") is picked up at the border and handed in there; it
is not something to obtain in advance, so no document item is proposed. It is named in the steps.

## Questions needed

None. A question such as "Will you carry NIS 50,000 or more in cash or checks?" would be asked of
everyone for a step that matters to few, on a sensitive subject, and the answer is only known
close to the flight. The step is short, optional and phrased conditionally ("If you bring..."),
so showing it to every covered status costs little. Gating on `has_foreign_income_or_assets`
was considered and rejected: someone can carry savings in cash without describing it as an asset
abroad, and the duty applies regardless.

## Conflicts

- **Allenby crossing limit.** A: 2,000 Jordanian dinars, about NIS 10,000 (kz_cash_border,
  2025-03-02). B: the law's 4th schedule lists the land crossings with a NIS 12,000 limit as Rafah,
  Nitzana, Taba, Jordan River and Yitzhak Rabin, and does not name Allenby, so on its text the NIS
  50,000 limit would apply (aml_law, 2026-10-12). A gov.il page on online reporting at Allenby
  exists (search result) but is blocked. Law text would win, but the law may not be the whole
  picture (Allenby may be governed by another instrument): left open; the reader is told to ask
  customs at Allenby, and Kol Zchut's figure is shown as a source note. Not a deadline.
- **Erez vs Rafah.** Kol Zchut lists Erez among the NIS 12,000 crossings; the law lists Rafah and
  separately applies NIS 12,000 to Gaza. Same limit; the task follows the law's wording. Minor.
- **"Above" vs "at least" NIS 50,000.** The law says NIS 50,000 or more; the 2023 guide and NBN
  say above NIS 50,000. Law wins; the task says "NIS 50,000 or more".
- **What counts as money.** Law s.1 (widened later) includes bearer securities, negotiable bills and
  stored-value payment cards; regs 2001 reg.1 define only cash, bank checks and travelers' checks;
  Kol Zchut reads the cards as immediate-debit cards. Law wins; the task uses the law's list.
- **NBN cash cap.** NBN's NIS 1,250,000 "allowed on an aliyah flight" has no basis in the law,
  regulations or Kol Zchut. Not shown; open note.

## Hebrew vs English

- No English official page could be read (gov.il/en/service/customs-84 blocked).
- NBN's English customs page (2026-06-04) has the 50,000 figure (as "above"), no land-crossing
  limit, no instruments other than cash, and the unsupported NIS 1,250,000 cap and "waiver" claim.
- Kol Zchut has an Arabic version of its page (search result, not fetched); its English section
  was removed in 2023.

## Unfetchable / dead

- https://www.gov.il/he/service/customs-84 (and /en/, /ru/, /fr/, /ar/): Tax Authority form 84
  service page. Not fetched (gov.il answers with a Cloudflare challenge; HTML pages are JS shells
  in the archive). Would confirm F2, F6, F7 as Customs states them, and give the form's URL.
  Would upgrade customs_declare_cash_on_arrival (where, timing).
- https://www.gov.il/he/service/online-reporting-allenby-border-crossing: online reporting at
  Allenby. Not fetched (gov.il). Would settle the Allenby conflict.
- The Israel Money Laundering and Terror Financing Prohibition Authority's pages (gov.il) were not
  tried for the same reason.
- https://www.kolzchut.org.il/w/index.php?...&action=raw answered 404 with a bot-challenge script;
  the normal /he/ page URL fetched fine (used).

## Sources

- aml_law: https://he.wikisource.org/wiki/חוק_איסור_הלבנת_הון | Prohibition on Money Laundering
  Law 2000, secs. 1, 9, 10, 11, 15, 4th schedule | publisher: knesset | kind: law | lang: he |
  last_updated: 2026-10-12 (last Wikisource revision) | fetched: 2026-12-12 | translation: none |
  cache: law.raw
- aml_border_reporting_regs: https://he.wikisource.org/wiki/תקנות_איסור_הלבנת_הון_(דרכי_דיווח_על_כספים_בעת_הכניסה_לישראל_או_היציאה_ממנה)
  | Prohibition on Money Laundering Regulations (ways of reporting money on entering or leaving
  Israel) 2001, regs. 1-7 | publisher: gov_finance (made by the Minister of Finance) | kind: law |
  lang: he | last_updated: 2025-05-13 (last Wikisource revision) | fetched: 2026-12-12 |
  translation: none | cache: regs.raw
- (read, not cited) תקנות איסור הלבנת הון (עיצום כספי) on Wikisource, last revision 2025-05-13:
  procedure and rates of financial penalties; cache: sanction.raw. Not needed for the task.
- kz_cash_border: https://www.kolzchut.org.il/he/דיווח_על_הוצאת_או_הכנסת_כספים_לישראל | דיווח על
  הוצאת או הכנסת כספים לישראל | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated:
  2025-03-02 | fetched: 2026-12-12 | translation: an Arabic version exists (not fetched) |
  cache: kz.html, kz.txt
- moia_guide_2023: https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF
  | מדריך לעולה, p.20 | publisher: gov_aliyah | kind: official | lang: he | last_updated:
  2023-11-08 | fetched: 2026-12-12 (owner's copy, .fetch-cache/g1/moia-guide-2023.txt) | notes:
  older; says "above" the limit
- nbn_customs_benefits: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/understanding-customs-benefits/
  | Understanding Your Customs Benefits | publisher: nbn | kind: organization | lang: en |
  last_updated: 2026-06-04 | fetched: 2026-12-12 | notes: unsupported cash cap and "waiver" claim |
  cache: nbn_customs.html, nbn_customs.txt
- (read, not cited) nbn_transfer: https://www.nbn.org.il/life-in-israel/finances/banking-and-foreign-currency/money-transfer-and-currency-conversion/
  | Money Transfer and Currency Conversion | nbn | en | last_updated: 2026-05-14 | fetched:
  2026-12-12 | about bank cash deposits over NIS 50,000 being reported (already used by
  banking_transfer_funds_from_abroad), not the border duty | cache: nbn_transfer.txt

## Integration notes for the main session

- **New task:** `customs_declare_cash_on_arrival` (banking, optional, arrival day 0, hard_deadline
  true, unverified, 9 open notes). No new question, no new document. `npm run validate`: OK, no
  errors.
- **Persona effects:** applies to every persona with `aliyah_basis: oleh` (couple_2023, family,
  licensed_professions_2026, retiree, single_adult, student, teacher_english_2023) as an optional
  arrival-day step; "might apply" for minimal and self_employed (`unsure`). For personas whose
  arrival is in the past it is a passed optional step ("Handled, or didn't need it?"). Persona
  snapshot tests (if any count tasks) will need updating.
- **Suggested changes to existing tasks (not made):**
  - banking_transfer_funds_from_abroad: its note on cash deposits over NIS 50,000 could point to
    this task for carrying cash; consider adding a notes_if "If you carry the money in cash or
    checks, see the step on declaring it at customs."
  - Existing customs tasks (shipping) could cross-reference this step; not required.
- **docs/content-conflicts.md** (CUSTOMS series; last is CUSTOMS-6, so next free is 7):
  - CUSTOMS-7. Allenby crossing limit [H1]: Kol Zchut 2,000 JOD (about NIS 10,000) vs the law's
    land-crossing list, which omits Allenby. Open; reader told to ask customs.
  - CUSTOMS-8. Threshold wording "above" vs "at least" NIS 50,000 [H1]: law wins.
  - CUSTOMS-9. What counts as money (law s.1 vs regs 2001 reg.1 vs Kol Zchut's card wording) [H1]:
    law wins.
  - CUSTOMS-10. NBN's NIS 1,250,000 cash cap on aliyah flights [H1]: no basis found; not shown.
  - (Optional, minor) Erez vs Rafah in the land-crossing list: same limit; could be folded into
    CUSTOMS-7.
- **docs/sources.md:** add the five cited sources (knesset: aml_law; gov_finance:
  aml_border_reporting_regs; kol_zchut: kz_cash_border; gov_aliyah: moia_guide_2023 if not
  listed; nbn: nbn_customs_benefits). Unfetchable: gov.il/he|en/service/customs-84 and
  gov.il/he/service/online-reporting-allenby-border-crossing (Cloudflare). No dead links found.
  Also add both gov.il pages to docs/gov-il-pages.md (each upgrades customs_declare_cash_on_arrival).
- **Publisher ids:** all used ids (knesset, gov_finance, kol_zchut, gov_aliyah, nbn) are already in
  `PUBLISHER_NAMES` in src/app/verification.ts. None to add.
- **docs/coverage/topics.md:** the row "Reporting cash carried into or out of Israel" can now cite
  the law, regulations, Kol Zchut and NBN, and the new task.
