# H1: renting an apartment

Fetched 2026-12-12. Researcher: H1 renting agent. Draft task:
`content/tasks/housing/housing_rental_lease_check.yaml` (unverified). Fetched text is in
`.fetch-cache/h1-renting/` (gitignored); cache file names are given per source below.

## Summary

Most olim rent at first (guide). Leases usually run a year, are written in Hebrew, and are often
found online, in local papers or through a broker (guide). Since the 2017 amendment the Rental and
Borrowing Law has a chapter on residential leases that a lease cannot override against the tenant:
written form and minimum contents, a home fit to live in, landlord repairs within 30 days (3 if
urgent), which payments a tenant may be charged, a cap on guarantees that cost the tenant money and
their return within 60 days, and notice rules for cancelling or extending. The one task an oleh needs
is a check before signing: understand the Hebrew lease (a lawyer is suggested), check its contents,
guarantees and payments against the law, and inspect the apartment.

## Task candidates

### housing_rental_lease_check: Before you sign a lease, check it against your rights as a tenant
- Category: housing
- Who it applies to: olim who rent (F1).
- Rule sketch: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `housing_situation == renting`
  (same rule as `housing_rent_assistance_olim`).
- Facts:
  - F1 [applies_if] Olim usually rent at first and consider buying later (guide p.33). The
    residential-lease chapter covers any lease giving a right to rent a dwelling for living in
    (law s.25A), with the exclusions in F11. | sources: moia_guide_new_immigrant_2023, rental_law,
    kz_lease_contract
  - F2 [timing] No deadline: the check is before signing. Window 0-60 days from arrival is our reading
    of "at first" (guide). | sources: moia_guide_new_immigrant_2023 (wording only)
  - F3 [steps] Apartments are offered online, in local papers, on public notice boards, sometimes via a
    broker; usually partly furnished. Lease usually one year, sometimes with an option to extend. A
    lawyer to represent you and draft the lease is advisable (paid); the lease is in Hebrew, ask the
    lawyer to translate it; don't sign what you don't fully understand. Free or symbolic-cost legal
    advice may be available from the Ministry of Justice or nonprofits (list on the Ministry of
    Aliyah's site). Landlords sometimes ask for guarantors, a guarantee note (shtar arevut) or a
    security check. | sources: moia_guide_new_immigrant_2023 (p.33-34). NBN agrees on the lawyer and on
    guarantors / promissory note / checks. Agreement: 2 publishers on the lawyer and guarantee types;
    the legal-aid line is the guide only (2023).
  - F4 [steps] A residential lease must be written, signed by both sides, each gets a signed copy; an
    unsigned or oral lease is still valid (s.25B). | sources: rental_law, kz_lease_contract. Agree.
  - F5 [steps] Required contents (s.25C, second schedule): address; names, ID numbers and addresses of
    the parties; description of the apartment, furniture and fittings incl. attached common-property
    parts; period, extension option and its terms, cancellation right and its terms; rent, due dates,
    payment method; other payments and their amounts; significant defects or nuisances known to the
    landlord. | sources: rental_law, kz_lease_contract. Agree. NBN's checklist overlaps (and adds
    storage room, parking, the not-a-protected-tenancy clause, insurance, painting, "reasonable wear
    and tear"); NBN says Israeli leases by default include little beyond the walls (NBN only).
  - F6 [steps / hard] Guarantees that cost the tenant money (incl. bank guarantee, guarantee from
    another licensed provider, cash) may not total more than the lower of rent for one third of the
    lease period or 3 months' rent (s.25J(b), amended 2026 (תשפ״ו) to add the "other guarantor"
    providers). | sources: rental_law, kz_guarantee_cap, nbn_renting (gives a worked example: 1-year
    lease at NIS 5,000 -> cap 15,000). Agree. Kol Zchut adds: a bank guarantee or bank check above the
    cap is still honored by the bank.
  - F7 [steps / hard] Tenant pays rent, taxes on the holder incl. arnona, water, electricity, gas,
    heating, regular building maintenance paid to the house committee; may not be charged for buying
    or upgrading fixed systems (unless the tenant asked), building insurance, or the landlord's own
    debts incl. the fee of a broker acting for the landlord (s.25I). A tenant pays a broker only under
    an agreement the tenant signed with the broker. | sources: rental_law, kz_forbidden_payments,
    kz_broker_fee, nbn_renting ("fees payable by the party who contracted the broker"; landlord carries
    the building insurance). Agree.
  - F8 [steps] Fit to live in (s.25F, first schedule): drainage incl. sewage, electricity and lighting,
    ventilation and natural light with doors and windows incl. a lockable front door, drinking water,
    a partition between toilet and home, no unreasonable risk to safety or health. Handing over an
    unfit home is a breach; cannot be contracted out. | sources: rental_law, kz_fit_dwelling. Agree.
    Inspection tips (taps, drains, damp, electrics, noise, meter readings, video walk-through, an
    engineer is optional): NBN only.
  - F9 [notes_if / hard] Repairs (s.25H): tenant fixes damage from unreasonable use (and, by Kol Zchut,
    minor defects); landlord fixes other non-minor defects at own cost within a reasonable time, at
    most 30 days from the tenant's demand, 3 days if urgent (home not reasonably livable); if not, the
    tenant's remedies under s.9 (fix and recover, or reduce rent). Cannot be contracted out except in
    the tenant's favor (s.25N). | sources: rental_law, kz_repairs, nbn_renting (30 days). Agree.
  - F10 [notes_if / hard] Guarantee use and return (s.25J(c)-(e)): only for unpaid rent, unfixed
    tenant-repairs, unpaid tenant bills, or not vacating; reasonable advance notice and time to fix;
    return with its earnings within 60 days of the apartment being returned or of the debts being
    paid, whichever is later. Cancellation without breach (s.25M): a landlord-only clause is void;
    landlord 90 days' notice, tenant 60. Extension options (s.25L): landlord must say at least 90 days
    before the end, tenant at least 60. | sources: rental_law, kz_guarantee_use, kz_guarantee_cap,
    kz_cancel, kz_extension, nbn_renting (60 days). Agree.
  - F11 [notes_if / hard] Exclusions (s.25O): hotel or holiday rentals; dormitories (students, pupils,
    workers); supervised institutions; sheltered housing; homes under the Tenant Protection Law; leases
    of up to 3 months with no option to extend; leases over 10 years with no earlier landlord
    cancellation; rent over NIS 20,000 a month (indexed each 1 January); s.25N(2) does not apply
    between close relatives. | sources: rental_law, kz_guarantee_cap and the other Kol Zchut pages.
    Agree, except a wording difference on the 3-month limit (see Conflicts, HOUSING-3).
  - F12 [cost] Broker and lawyer each usually about one month's rent plus VAT; an engineer a fixed fee.
    | sources: nbn_renting only. The guide says only that a lawyer is paid.
- Agreement: F1, F4-F11 agree across law and Kol Zchut (and NBN where it covers them). F2 is our
  reading. F12 and NBN's practical tips are single source. The legal-aid line is the 2023 guide only.
- Problems: single-source cost and tips; the NIS 20,000 ceiling is indexed and no fetched source gives
  the current figure; draft standard-lease regulations (2026) seen only as a search result.

Not made into tasks: finding an apartment (listing sites on NBN's resources page; advice, not a step),
the "rent, buy, where" decision (NBN 2019 opinion piece), sub-letting, eviction.

## Documents

None new. The signed lease is already `doc_lease_or_purchase_contract` (proof of address for arnona
and school). The task lists no documents: the oleh needs only an ID to sign (the law asks for ID
numbers in the lease).

## Questions needed

None: `housing_situation` already has `renting`.

## Conflicts

- HOUSING-3 (proposed). Which short leases the residential-lease rules exclude. Law s.25O(a)(2): a
  lease of **not more than** 3 months with no option to extend is excluded (Wikisource, revision
  2026-09-30); Kol Zchut's guarantee-cap page agrees ("more than 3 months"). Kol Zchut's fit-dwelling,
  forbidden-payments, repairs and guarantee-use pages say the rules apply to leases of **at least** 3
  months (2025-03-02 to 2026-11-25), which would include exactly 3 months. Law wins; the task shows the
  law's wording ("3 months or less with no option to extend"). Edge case only.

Wording differences, not conflicts: NBN describes the guarantee cap as covering "cash equivalent"
deposits, the law "guarantees that involve a money expense for the tenant"; NBN gives the return as
60 days after the lease ends or after debts are settled, the law 60 days from return of the apartment
or payment of debts, whichever is later. The task uses the law's wording.

## Hebrew vs English

- No English official page was read. NBN's English article (2025) agrees with the Hebrew law on the
  guarantee cap, 60-day return and 30-day repairs, but leaves out the 3-day urgent repair, the
  required lease contents, the fit-to-live list and the cancellation/extension notice rules.
- NBN's "Your New Home in Israel - Rent? Buy? Where?" is dated 2019 and is opinion; no facts used.

## Unfetchable / dead

- https://www.tazkirim.gov.il/s/legislativeworkactivity/a13Qu00000ZPmrkIAD/... (draft standard
  residential lease regulations, 2026; seen as a search result only, not fetched: a JavaScript app on
  a government site). Would show whether a standard lease (law s.25D) is coming. Would affect
  `housing_rental_lease_check` steps.
- https://www.gov.il/BlobFolder/news/rent_law/he/Broker_File_rental%20_law.pdf (2017 Reshumot of the
  amendment; search result; not needed, the consolidated law was read on Wikisource).
- No gov.il HTML page on tenant rights was identified; the Reshumot notice of the indexed NIS 20,000
  ceiling was not found.
- The Ministry of Aliyah's list of legal-aid nonprofits (mentioned in the guide, no URL given) was not
  found.
- No dead links among the cited sources. (Five Kol Zchut titles guessed before searching returned 404;
  they are not real pages and are not cited.)

## Sources

- rental_law: https://he.wikisource.org/wiki/חוק_השכירות_והשאילה | חוק השכירות והשאילה, תשל״א–1971
  (residential-lease chapter ss.25A-25O, schedules 1-2) | publisher: knesset | kind: law | lang: he |
  last_updated: 2026-09-30 (last Wikisource revision) | fetched: 2026-12-12 | translation: none |
  cache: law.json, law.txt, law_rev.json
- moia_guide_new_immigrant_2023:
  https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF
  | Guide for the New Immigrant, 9th ed., p.33-34 (דיור; שכירת דירה) | publisher: gov_aliyah | kind:
  official | lang: he | last_updated: 2023-11-08 | fetched: 2026-12-12 | notes: owner's copy, cache
  `.fetch-cache/g1/moia-guide-2023.txt`; older, a newer source wins where they differ
- kz_lease_contract: https://www.kolzchut.org.il/he/חוזה_שכירות_למגורים | publisher: kol_zchut | kind:
  kol_zchut | lang: he | last_updated: 2026-11-24 | fetched: 2026-12-12 | cache: kz_lease_contract.*
- kz_guarantee_cap: https://www.kolzchut.org.il/he/הגבלת_סכום_הערובה_שמותר_לדרוש_משוכר_דירה |
  publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-24 | fetched: 2026-12-12 |
  cache: kz_guarantee_cap.*
- kz_guarantee_use: https://www.kolzchut.org.il/he/מימוש_ערובה_על-ידי_משכיר_דירה | publisher:
  kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-24 | fetched: 2026-12-12 | cache:
  kz_guarantee_use.*
- kz_forbidden_payments: https://www.kolzchut.org.il/he/תשלומים_שאסור_להטיל_על_שוכר_דירה | publisher:
  kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-12 | cache:
  kz_forbidden_payments.*
- kz_broker_fee: https://www.kolzchut.org.il/he/איסור_על_משכיר_דירה_לדרוש_משוכר_דירה_לשלם_דמי_תיווך_למתווך_שפעל_מטעם_משכיר_הדירה
  | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-28 | fetched: 2026-12-12 |
  cache: kz_broker_fee.*
- kz_fit_dwelling: https://www.kolzchut.org.il/he/השכרת_דירה_ראויה_למגורים | publisher: kol_zchut |
  kind: kol_zchut | lang: he | last_updated: 2026-11-25 | fetched: 2026-12-12 | cache: kz_fit_dwelling.*
- kz_repairs: https://www.kolzchut.org.il/he/תיקון_ליקויים_בדירה_מושכרת | publisher: kol_zchut | kind:
  kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-12 | cache: kz_repairs.*
- kz_cancel: https://www.kolzchut.org.il/he/ביטול_חד-צדדי_של_חוזה_שכירות_שלא_עקב_הפרתו | publisher:
  kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-24 | fetched: 2026-12-12 | cache:
  kz_cancel.*
- kz_extension: https://www.kolzchut.org.il/he/הארכת_תקופת_השכירות_(אופציה_להארכת_השכירות) |
  publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-24 | fetched: 2026-12-12 |
  cache: kz_extension.*
- kz_renters_portal: https://www.kolzchut.org.il/he/שוכרי_דירות | portal (index of renter pages; used
  to find the pages above, not cited in YAML) | publisher: kol_zchut | kind: kol_zchut | lang: he |
  last_updated: 2025-08-11 | fetched: 2026-12-12 | cache: kz_renters_portal.*
- nbn_renting: https://www.nbn.org.il/life-in-israel/community-and-housing/buying-and-renting/renting-in-israel/
  | Renting an Apartment in Israel (guest article by a lawyer) | publisher: nbn | kind: organization |
  lang: en | last_updated: 2025-05-07 (shown on the page; site metadata 2026-06-01) | fetched:
  2026-12-12 | translation: none | cache: nbn_renting-in-israel.*
- nbn_home_rent_buy_where: https://www.nbn.org.il/life-in-israel/community-and-housing/buying-and-renting/your-new-home-in-israel-rent-buy-where/
  | Your New Home in Israel – Rent? Buy? Where? | publisher: nbn | kind: organization | lang: en |
  last_updated: 2019-04-11 | fetched: 2026-12-12 | notes: opinion piece by a financial planner; not
  cited in YAML | cache: nbn_your-new-home-in-israel-rent-buy-where.*
- nbn_online_resources: https://www.nbn.org.il/life-in-israel/community-and-housing/buying-and-renting/online-resources-for-housing/
  | Online Resources for Housing (listing sites, Facebook groups) | publisher: nbn | kind: organization
  | lang: en | last_updated: 2026-04-15 | fetched: 2026-12-12 | notes: not cited in YAML (a list of
  commercial sites; we don't recommend sites) | cache: nbn_online-resources-for-housing.*

## What would raise the task to source_checked

- cost: find a second publisher for the broker and lawyer fees, or drop the cost field (the law only
  says who pays a broker, which is already in steps).
- steps: drop or re-source the NBN-only tips (default lease contents, inspection, meter readings) and
  the guide-only legal-aid line, or accept them as soft facts once a Hebrew official or Kol Zchut page
  says the same.
- notes_if: confirm the current indexed rent ceiling (Reshumot notice by the Minister of Justice), or
  word it without the figure.
- Settle the draft standard-lease regulations note (check whether they were adopted).
- Run `npm run check-links`.

## Integration notes for the main session

- New task id: `housing_rental_lease_check` (category housing, priority important, window 0-60 days
  from arrival, not a hard deadline). Same rule as `housing_rent_assistance_olim`, so every persona
  with `housing_situation: renting` shows it: `couple_2023`, `family`, `licensed_professions_2026`,
  `single_adult`, `student`, `teacher_english_2023`. For `couple_2023` and `teacher_english_2023`
  (2023 arrivals) it will show as passed ("Handled, or didn't need it?" only if the app treats it as
  optional; it is `important`, so check how a passed important window reads).
- Suggested small changes to existing items (not made): `housing_arnona_register_payer` could cite
  `rental_law` s.25I(a)(2) (tenant pays arnona) as a law source; `doc_lease_or_purchase_contract`
  could mention that the law requires a written lease and a signed copy for each side (s.25B).
  Consider `requires` or a link from `housing_arnona_register_payer`, `housing_electricity_account`
  and `housing_water_account` to this task (sign the lease first); not added.
- docs/content-conflicts.md (Housing section; next free id HOUSING-3):
  - HOUSING-3. Which short leases the residential-lease rules exclude [H1]. Values: up to and
    including 3 months with no option to extend is excluded (law s.25O(a)(2), Wikisource 2026-09-30;
    Kol Zchut guarantee-cap page 2026-11-24) vs the rules apply from 3 months (Kol Zchut's
    fit-dwelling, forbidden-payments, repairs and guarantee-use pages, 2025-03-02 to 2026-11-25). Shown:
    the law's wording. Affects: `housing_rental_lease_check`.
- docs/sources.md: no dead links. Unreadable: the tazkirim.gov.il draft standard-lease regulations
  (2026) page (government JavaScript app; search result only).
- Publisher ids used: `knesset`, `gov_aliyah`, `kol_zchut`, `nbn`. All already in `PUBLISHER_NAMES`;
  none to add.
- `npm run validate`: OK (no errors); the task warns "unverified (5 open notes for review)".

Update (W1, 2026-12-12): the step's window from arrival was replaced by a "whenever" step with no
date (timing.anchor `whenever`), on the owner's decision.
