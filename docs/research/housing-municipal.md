# Housing and municipal tasks: arnona, utilities, mortgage, public housing

Fetched 2026-12-09. Researcher: housing-municipal topic agent.

Not repeated here: rent assistance from the Housing Ministry / Ministry of Aliyah (see
`aliyah-ministry.md`, task `housing_rent_assistance_olim`) and reduced purchase tax (see `tax.md`,
task `tax_purchase_tax_oleh`).

## Summary
When an oleh rents or buys a home, they should register as the arnona (municipal property tax)
payer with the local authority, usually by sending the lease or purchase contract. Olim (Law of
Return) and ezrach oleh holders can then ask for the oleh arnona discount: the national
regulations let each council give up to 90% off, on the first 100 m2, for 12 months chosen within
the 24 months after registration as an oleh (or after the ezrach oleh status date). The rate is set
by each municipality: Tel Aviv-Yafo gives 50% (since 1 July 2024); Jerusalem's rate could not be
read. Katin chozer and returning residents are not covered. The discount is not automatic: a form
and documents are needed, and unpaid arnona at year end cancels it. The water, electricity and gas
accounts are moved into the new occupant's name separately; the water corporation bills by
household size. Homeless olim (no home rights in the last 10 years) can get a government-backed
mortgage via an eligibility certificate from a mortgage bank, within 15 years of aliyah; public
housing for olim also has a 15-year window, with an open-ended window for some elderly olim.

## Task candidates

### housing_arnona_register_payer: Register as the arnona payer for your home
- Category: housing
- Who it applies to: any oleh who rents or buys a home (F1). Not specific to olim, but a
  precondition for the oleh discount (F2).
- Rule sketch: proposed `housing_situation` in {renting, owns_home} (see Questions needed). Timing:
  when moving in (no legal deadline found). Show for all `aliyah_basis` values.
- Facts:
  - F1 [applies_if] Arnona is charged to the person who actually holds the property (owner, tenant
    or other occupier); hotel or guesthouse residents are not holders. Tenants normally pay unless
    agreed otherwise with the landlord. | sources: S5 (TA definition of holder), S7, S9 (general
    definition)
  - F2 [applies_if] To receive any personal arnona discount you must be registered as the holder of
    the property in the municipality's records. | sources: S5, S7
  - F3 [timing] Recommendation: move the bill into your name when you move in; this makes the
    discount possible and avoids being charged for a previous tenant's debt. No legal deadline was
    found in any fetched source. | sources: S7 (recommendation; single source). TA page S6 gives no
    deadline.
  - F4 [steps] Tel Aviv-Yafo: report the change of holder online (holders.tel-aviv.gov.il) or with
    the printed change-of-holder form by fax/post. A tenant moving out files a move-out form with the
    owner's details. If the old holder left and no new one was reported, the owner becomes the
    holder. A discount or standing order from your previous address can be transferred in the same
    request. | sources: S6 (single publisher)
  - F5 [steps] General (NBN): apply through the municipal website or at the municipal office, and
    choose how to pay (cash, credit card or standing order / hora'at keva). | sources: S7
  - F6 [documents] Lease or purchase contract. TA: a full lease of at least one year, signed, with
    both parties, address and period; a buyer brings the signed purchase contract and ID copies. A
    non-Israeli tenant updates in person with ID or passport. NBN: lease or ownership contract,
    latest arnona bill, Teudat Zehut, Teudat Oleh or Teudat Zakaut, bank details. | sources: S6, S7
  - F7 [cost] No fee mentioned for the change of holder. | sources: S6 (absence only)
  - F8 [where] The municipality's arnona department (TA: online, or the service center at Ibn
    Gvirol 69; phone *3013). | sources: S5, S6
- Agreement: F1, F2 TA municipality + NBN (+ Kol Zchut for the general holder definition). F6 lease
  requirement TA + NBN agree (both say at least 12 months / one year, S6 for change of holder, S7
  for the discount). F3, F4, F7 single source.
- Problems: no law text fetched for the duty to notify a change of holder (Municipalities Ordinance
  ch. 14 is only listed on S9 without detail). Jerusalem procedure unfetchable.

### housing_arnona_oleh_discount: Ask the municipality for the oleh arnona discount
- Category: housing
- Who it applies to: olim registered under the Law of Return, and ezrach oleh certificate holders,
  who are registered as arnona holders of a residential apartment (F1, F2). Not katin chozer, not
  returning residents (F3).
- Rule sketch: `aliyah_basis` in {oleh, ezrach_oleh}; proposed `housing_situation` in {renting,
  owns_home}; show while `arrival_date` is within the last 24 months (F5). Proposed
  `municipality` for the per-city rate (Questions needed).
- Facts:
  - F1 [applies_if] Reg. 2(6)(a): a council may grant a discount to a holder registered in the
    population registry as an oleh under the Law of Return. Reg. 2(6)(b): the same for a holder of a
    Ministry of Aliyah certificate of ezrach oleh. | sources: S1 (law), S2, S7 (NBN: olim and
    ezrachim olim), S5b (TA)
  - F2 [applies_if] The regulation's "property" is a residential apartment; one discount only (the
    highest if several apply), on one property; prorated by months if held part of the year. |
    sources: S1, S5 (TA general conditions)
  - F3 [applies_if] Katin chozer: not eligible (NBN). Returning resident (toshav chozer): excluded
    (TA). The regulation lists only the two groups in F1. | sources: S7 (katin chozer), S5b
    (toshav chozer), S1 (by omission), S10 (NBN timetable excludes ktinim chozrim and toshavim
    chozrim)
  - F4 [cost] Maximum: up to 90% off, only on the first 100 m2 of the apartment. Each council sets
    its own rate ("may", reg. 2 opening). | value: up to 90%, 100 m2 | sources: S1, S2, S7
    (customarily 50-90%), S11 (JA: up to 90%)
  - F5 [timing] Duration: 12 months, within the 24 months that start on the day of registration as
    an oleh (or, for ezrach oleh, the date the status takes effect per the certificate). | value: 12
    of 24 months | sources: S1, S2, S5b (TA: up to 12 months within 2 years), S7, S11, S10 (expires
    2 years after aliyah)
  - F6 [cost] Per municipality: Tel Aviv-Yafo grants 50% on up to 100 m2, for up to 12 months, from
    01.07.2024 (Hebrew item page). TA English page also says 50%. Jerusalem: rate unknown (page
    unfetchable). | sources: S5b, S5e (TA)
  - F7 [applies_if] Olim dependent on others' help who get the NII special oleh benefit or oleh
    nursing benefit: up to 80%, whole apartment (reg. 2(6a)); NII issues a certificate on request.
    | value: up to 80% | sources: S1, S2
  - F8 [steps] Fill in the municipality's arnona discount request form and send it with documents
    to the arnona collection department; some municipalities (TA) accept it online. TA also has an
    online form, a downloadable PDF form (by post or fax) and appointments. | sources: S1 (reg. 4(a):
    signed Form 1 to the local authority), S2, S5, S5b
  - F9 [documents] ID with the current address (spach); the oleh certificate under the Law of Return
    (Interior Ministry, "blue" certificate) or the ezrach oleh certificate (Ministry of Aliyah); if
    you lived in another local authority since aliyah, a letter from it saying whether you got an
    oleh discount there and for which dates; NII certificate for F7. TA adds: power of attorney and
    the grantor's ID if filed by an agent. NBN adds: lease of at least 12 months or proof of
    ownership. | sources: S2, S5b, S7
  - F10 [timing] Deadlines: the council sets the deadline for discount requests (reg. 21). NBN says
    the request must be completed by the end of the second year after aliyah. | sources: S1, S7
  - F11 [timing] Retroactivity: conflict, see C1. | sources: S2, S7
  - F12 [applies_if] The discount is cancelled if the rest of the year's arnona is not paid by
    31 December (reg. 16; TA general condition); reg. 20 also requires payment in full, by
    standing order or by an accepted arrangement. | sources: S1, S5, S7 (some cities cancel if
    unpaid)
  - F13 [applies_if] Shared apartments: the discount is divided by the holder's share (TA: by number
    of registered holders, except married couples or registered common-law partners). | sources: S5b,
    S7
  - F14 [applies_if] The oleh discount does not apply to the water bill. | sources: S8 (single)
- Agreement: F1, F4, F5 law + Kol Zchut + NBN + TA (+ JA): agree. F3 NBN + TA + law by omission
  (the law lists only F1's groups); no source states katin chozer explicitly except NBN. F6 TA only
  (per-municipality, not a conflict). F7 law + Kol Zchut. F8, F9 law/KZ/TA/NBN agree on the form
  and certificates. F10 law + NBN (different aspects). F12 law + TA + NBN. F13 TA + NBN. F14 single.
- Problems: Jerusalem's rate and procedure are unknown (jerusalem.muni.il 403, no archive). The
  exact start date differs in wording: law/KZ count from population-registry registration (or ezrach
  oleh status date); NBN, JA and the NBN timetable say "after aliyah". For a Law of Return oleh these
  are normally the same day; keep the law wording. C1 (retroactivity) open.

### housing_water_account: Put the water account in your name and report household size
- Category: housing
- Who it applies to: anyone moving into a home (not oleh-specific) (F1).
- Rule sketch: proposed `housing_situation` in {renting, owns_home}; timing: at move-in.
- Facts:
  - F1 [steps] Each municipality has a body that bills water and sewage: part of the municipality or
    a separate water corporation. Billing every 2-3 months, sometimes with arnona. | sources: S8
  - F2 [steps] Per city (NBN table): Tel Aviv: sign a new-tenant form from tel-aviv.gov.il and fax it
    with the meter reading to 03-5216404 (municipal phone 03-521-8666). Jerusalem: sign the new-tenant
    form from hagihon.co.il and fax it with the meter reading to 02-5651294 (phone *2070 or
    02-565-1111). Other cities listed on S8. | sources: S8 (single; NBN, updated 2025-05-05)
  - F3 [steps] The account holder should report the number of people living in the home to the
    water corporation (form plus proof of residence over 3 months, usually online). Without a
    report, the bill is at the 2-person rate (the most expensive). In most authorities the
    corporation updates from the population registry, so updating your address there may be enough.
    | sources: S12 (Kol Zchut, citing the Water Rules (recognized quantity) 2016, sec. 8)
  - F4 [timing] Report as early as possible; refunds for late reports are limited to 6 billing
    periods (12 months). | sources: S12 (single)
  - F5 [documents] Meter reading on move-in; lease (and Teudat Zehut in some cities). | sources: S8
- Agreement: all facts single source (F1, F2, F5 NBN; F3, F4 Kol Zchut citing rules not fetched).
- Problems: water corporation sites unfetchable (meyavivim.co.il timed out; hagihon.co.il odd
  response). Fax-based steps on NBN may be outdated; TA's water fax number equals the TA arnona fax.
  Not a candidate for `source_checked` until a municipal or corporation page is read.

### housing_electricity_account: Move the electricity account into your name
- Category: housing
- Who it applies to: anyone moving into a home (not oleh-specific).
- Rule sketch: `housing_situation` in {renting, owns_home}; timing: at move-in.
- Facts:
  - F1 [steps] Read the meter, call the electric company on 103 with the contract number (top of
    the old bill), ask for a final reading for the previous holder, and give your name, Teudat Zehut
    number and phone. | sources: S8 (single)
  - F2 [cost] A one-time transfer fee appears on the first bill; bills every 2 months. | sources: S8
    (single; amount not given)
- Agreement: single source.
- Problems: iec.co.il is a JavaScript app; no page for change of holder found. Supplier reform
  (NBN has a separate article, not fetched) may change the steps. Low priority for v1.

### housing_gas_supply: Arrange cooking gas
- Category: housing
- Facts: central building tank (refilled automatically) or private 12/48 kg cylinders ordered from
  a gas company (Amisragas, Pazgaz, Supergas named). No step, deposit or document given. | sources:
  S8 (single)
- Problems: no step described by any source; suggest a note inside the move-in task rather than a
  task of its own.

### housing_mortgage_eligibility_certificate: Get an oleh mortgage eligibility certificate (teudat zakaut) before taking a mortgage
- Category: housing
- Who it applies to: olim with a valid teudat oleh who are "homeless" (no rights in a home in the
  last 10 years): couples, single parents, singles aged 21+ (F1, F2). Ezrach oleh and katin chozer:
  not addressed.
- Rule sketch: `aliyah_basis` in {oleh, ...TBD}; proposed `home_purchase` (from tax.md) = plans to
  buy; show while `arrival_date` within 15 years (F3). Proposed `owned_home_last_10_years` is
  sensitive; better to state the condition in the task text.
- Facts:
  - F1 [applies_if] Eligible: olim holding a valid teudat oleh who are without a home; families
    (incl. single parents) and singles aged 21 and over; veteran Israelis living with an oleh may
    qualify. | sources: S13, S14
  - F2 [applies_if] "Without a home": neither the applicant nor family members had rights in a
    home (ownership, lease, contract, inheritance, gift, etc.) in the 10 years before applying;
    exceptions for a not-yet-paid purchase contract signed up to 12 months (36 for a new home from a
    contractor) before registration. | sources: S15 (Kol Zchut, updated 2026-02-04), S14 (NBN: not
    owned in the past 10 years)
  - F3 [timing] Window: 15 years. KZ: from the day of aliyah. NBN: the loan must be secured within
    15 years of the "ma'amad oleh" (date the teudat oleh was issued); NBN timetable: ends 15 years
    after aliyah. | value: 15 years | sources: S13, S14, S10
  - F4 [steps] Apply at a mortgage bank branch for the certificate; NBN names seven banks
    (Mizrahi Tefahot, Leumi, Hapoalim, Discount, Jerusalem, First International, Mercantile). The
    loan can be taken at another bank, which then asks for the certificate to be moved to it. |
    sources: S13, S14, S16
  - F5 [documents] Teudat oleh, Teudat Zehut cards, IDF service confirmation if any, marriage
    certificate for couples; all family members on the same teudat oleh who apply together appear
    on the certificate. | sources: S13 (single)
  - F6 [timing] The certificate is usually valid for one year (renewable by the holder), always
    within the 15-year window. | sources: S13, S16 (both Kol Zchut: one publisher)
  - F7 [cost] Loan size by points (family status, years in Israel, age, disability, service,
    priority areas). Families: at least 1,700 points in the first year, 1,800 after; singles 600 +
    supplements (+400 over 45), capped at 1,690. NBN: up to about 300,000 NIS, usually 100,000-
    200,000. Rate: Bank of Israel average fixed CPI-linked rate minus 0.5%, max 3.0%; terms 5-30
    years; no prepayment penalty. | sources: S13 (points), S14 (amounts, rate, terms)
- Agreement: F1 KZ + NBN agree. F2 KZ + NBN agree on 10 years. F3 KZ + NBN agree on 15 years;
  start date wording differs (see Problems). F4 KZ + NBN agree on mortgage banks. F5, F6 single
  publisher (KZ). F7 points single (KZ), amounts/rate single (NBN).
- Problems: no law/procedure text or Hebrew official page read (gov.il mortgage guide and
  calculator unfetchable; Knesset research PDF S17 fetched but its Hebrew text could not be
  extracted). Start of the 15-year window: "day of aliyah" (KZ) vs "teudat oleh issue date"
  (NBN), usually the same day; not logged as a conflict. Status of ezrach oleh / katin chozer
  unknown.

### housing_public_housing_olim: Apply for public housing (olim)
- Category: housing
- Who it applies to: olim without a home within 15 years of aliyah, plus some groups with no time
  limit (F1, F2). Low-volume; probably an info note, not a default task.
- Rule sketch: `aliyah_basis` = oleh; `arrival_date` within 15 years, or `age` >= 64/67 with NII
  old-age allowance plus income supplement (needs new questions; low priority).
- Facts:
  - F1 [applies_if] Olim without a home can be eligible for public housing for 15 years from aliyah,
    with a valid housing eligibility certificate. After 15 years, eligible olim pass to the Housing
    Ministry's own rules. | sources: S18 (single)
  - F2 [applies_if] No time limit (handled by the Ministry of Aliyah) for elderly olim who arrived
    from 01.09.1989 (men over 67, women over 64) receiving old-age allowance plus income supplement
    or general disability allowance; and some legacy groups approved by 30.04.2008. | sources: S18
  - F3 [steps] Get a public-housing eligibility certificate (or apply to the exceptions committee);
    wait for an apartment (queue visible on the Ministry of Aliyah site); enhanced rent assistance
    may be paid while waiting. | sources: S18
  - F4 [timing] Public-housing eligibility certificate valid 4 years from application. | sources:
    S16
  - F5 [where] Amidar manages public and sheltered housing for the Ministry of Aliyah and the
    Housing Ministry (info line *6266). Ministry of Aliyah *2994; Housing Ministry *5442. | sources:
    S19, S18
- Agreement: all single publisher (Kol Zchut: S16, S18, S19). Procedures cited: Ministry of Aliyah
  5.084 (2009), Housing Ministry 08/05 (2022), 08/17 (2018).
- Problems: Ministry of Aliyah procedure 5.084 PDF has no archive snapshot; gov.il pages
  unfetchable. Single source: leave `unverified`.

### housing_municipal_olim_department: Contact your municipality's olim (klita) department
- Category: housing
- Who it applies to: all olim; optional.
- Facts:
  - F1 [steps] Many local authorities have a klita coordinator who gives information on local
    services and helps olim integrate; no source describes a registration step. | sources: S20
    (NBN), S5c (TA)
  - F2 [where] Tel Aviv-Yafo: Authority for Aliyah Absorption and Adult Education (help with jobs,
    Hebrew, rights; staff by language listed with phone/email); city ulpanim need the Ministry of
    Aliyah voucher. | sources: S5c (single)
  - F3 [where] Jerusalem: NBN lists coordinators (names and phones). Jerusalem municipality page
    unfetchable. | sources: S20
- Agreement: F1 NBN + TA. Others single.
- Problems: recommendation only; no deadline. Personal names/phones change; prefer linking the
  municipal page over copying contacts.

## Documents
- **Lease (at least 12 months) or purchase contract**: from the landlord / seller. Needed for
  arnona holder registration and the discount (S6, S7). No apostille/translation (Israeli document).
- **Teudat Zehut with address appendix (spach)**: for the arnona discount (S2, S5b).
- **Oleh certificate (Interior Ministry, Law of Return) or ezrach oleh certificate (Ministry of
  Aliyah)**: arnona discount (S2, S5b); teudat oleh also for the mortgage certificate (S13).
- **Letter from the previous local authority** stating whether an oleh arnona discount was received
  there and for which dates: needed if you lived in another authority since aliyah (S2, S5, S5b).
  TA issues its own via an online form or service center (S5).
- **NII eligibility certificate** (special oleh benefit / oleh nursing benefit): for the 80% discount;
  can be ordered from NII (S1, S2).
- **Meter readings** (water, electricity) at move-in (S8).
- **Mortgage eligibility certificate (teudat zakaut)**: from a mortgage bank, valid about one year
  (S13, S14, S16).

## Questions needed
- `housing_situation` (single; not sensitive): already proposed in aliyah-ministry.md (renting,
  absorption_center, living_with_family, owns_home). Needed by housing_arnona_register_payer,
  housing_arnona_oleh_discount, housing_water_account, housing_electricity_account.
- `municipality` (single; not sensitive): jerusalem, tel_aviv_yafo, other, not_sure. Lets the task
  show the per-city rate and links (S5b; Jerusalem TODO). Optional; the task works without it.
- `home_purchase` (already proposed in tax.md): add the option "plan to buy within 15 years" or
  reuse "plan to buy", for housing_mortgage_eligibility_certificate.
- `nii_oleh_dependency_benefit` (boolean; sensitive: yes): receives the NII special oleh / oleh
  nursing benefit. Only for the 80% arnona variant (S1, S2). Low priority: mention in the task text
  instead.

## Conflicts
- **C1, retroactive arnona discount.** Value A: Kol Zchut S2 (updated 2025-03-02) says some local
  authorities may give it retroactively, by their own rules. Value B: NBN S7 (updated 2024-06-05)
  says it is not retroactive and must be completed by the end of the second year after aliyah. Law
  S1: silent on retroactivity; reg. 21 lets each council set the request deadline, so this is
  probably per-municipality. Rule: no law text decides it; the more recent source (KZ, 2025) wins,
  i.e. "depends on the municipality". TA page (S5b) says nothing. Content should say: apply early;
  whether a late request is honoured depends on the municipality. Log in docs/content-conflicts.md.
- Not conflicts (per-municipality): TA 50% vs the national maximum 90% (S5b vs S1); NBN "50-90%
  customarily".
- Wording difference, not logged: start of the 24-month window (registration date in law, "aliyah"
  in NBN/JA) and of the 15-year mortgage window (aliyah day vs teudat oleh date).

## Hebrew vs English
- TA arnona olim discount: Hebrew item page (S5b) has 50% from 01.07.2024, the toshav chozer
  exclusion, the full document list, online form and agent rules. English New Residents page (S5e)
  gives only 50%, 100 m2, 12 months in 2 years, and "apply in person at Ibn Gvirol 69": it omits
  the online form and documents, and has no Hebrew counterpart link (its Hebrew link goes to the
  home page).
- Kol Zchut arnona (S2) is Hebrew only; a Russian version exists (found in search, not fetched). No
  English.
- NBN (English only) vs regulation: NBN omits the 80% dependency variant and the year-end payment
  rule is only hinted ("some cities").

## Unfetchable / dead
- https://www.jerusalem.muni.il/he/residents/arnona/ : 403 bot challenge (one try); no Wayback
  snapshot of any jerusalem.muni.il arnona/olim page since 2025 (CDX). Would upgrade
  housing_arnona_oleh_discount (Jerusalem rate, form, deadline), housing_arnona_register_payer,
  housing_municipal_olim_department.
- https://www.hagihon.co.il/ (Jerusalem water): non-standard response (HTTP 247). Would upgrade
  housing_water_account.
- https://www.meyavivim.co.il/ (Tel Aviv water): timed out. Would upgrade housing_water_account.
- https://www.iec.co.il/ : JavaScript app, no change-of-holder page found. Would upgrade
  housing_electricity_account.
- TA arnona order 2026 and 2027 PDFs (tel-aviv.gov.il/Residents/Arnona/Documents/...): fetched, but
  the Hebrew text cannot be extracted (fonts without text mapping). Not needed: the olim rate came
  from S5b.
- S17 Knesset research PDF on housing-loan criteria
  (https://fs.knesset.gov.il/globaldocs/MMM/6f5797aa-638b-ed11-8151-005056aac6c3/2_6f5797aa-638b-ed11-8151-005056aac6c3_11_20023.pdf):
  fetched (200), Hebrew text not extractable; would give a law/official second source for
  housing_mortgage_eligibility_certificate. Needs OCR or manual reading.
- gov.il HTML pages (Cloudflare; not attempted), to be read by the content owner:
  - https://www.gov.il/he/pages/mortgage_guide (Housing Ministry mortgage guide) ->
    housing_mortgage_eligibility_certificate
  - https://www.gov.il/he/pages/mashkanta-calculator (points calculator) ->
    housing_mortgage_eligibility_certificate
  - https://www.gov.il/he/departments/topics/mortgage_subject ; https://www.gov.il/he/pages/benefits_in_apartment_funding
    -> housing_mortgage_eligibility_certificate
  - Ministry of Interior arnona guide (linked from Kol Zchut S9; URL not captured) ->
    housing_arnona_register_payer, housing_arnona_oleh_discount
  - Ministry of Aliyah public-housing eligibility page (linked from S18; URL not captured) ->
    housing_public_housing_olim
- gov.il PDFs:
  - https://www.gov.il/BlobFolder/policy/housing_procedures/he/5.084.pdf (Ministry of Aliyah
    procedure 5.084, public housing for olim): no Wayback snapshot at all. -> housing_public_housing_olim
  - https://www.gov.il/BlobFolder/policy/nohal_0801_moch/he/nohal_0801_moch.pdf (Housing Ministry
    procedure ch. 08/01): latest snapshot 2025-05-21, older than 12 months, so not used. ->
    housing_mortgage_eligibility_certificate
  - https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF
    (already listed in aliyah-ministry.md as without snapshot) -> all tasks here.
- Dead links: none found among the sources used.

## Sources
- S1: https://he.wikisource.org/wiki/תקנות_הסדרים_במשק_המדינה_(הנחה_מארנונה) | תקנות הסדרים במשק המדינה (הנחה מארנונה), התשנ"ג-1993, regs. 1, 2(6), 2(6א), 2(6ב), 4, 16, 17, 20, 21 | publisher: knesset (regulations; Wikisource copy) | kind: law | lang: he | last_updated: none shown (revision oldid 3105973; latest amendment listed תשפ"ז, ק"ת 462) | fetched: 2026-12-09 | translation: none | notes: consolidated text; regs. 2(6) not amended separately in the notes shown
- S2: https://www.kolzchut.org.il/he/הנחה_בארנונה_לעולים_חדשים | הנחה בארנונה לעולים חדשים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: https://www.kolzchut.org.il/ru/Скидка_при_оплате_арноны_для_новых_репатриантов (ru, not fetched) | notes: cites regs 2(6), 2(6א), 2(6ב)
- S5: https://www.tel-aviv.gov.il/Residents/Arnona/Pages/PrivateDiscounts.aspx (and parent https://www.tel-aviv.gov.il/Residents/Arnona/Pages/ArnonaDiscounts.aspx) | הנחות אישיות למגורים / הנחות מארנונה | publisher: tel_aviv_muni | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.tel-aviv.gov.il/ar/Live/Arnona/Pages/PrivateDiscounts.aspx (ar, not fetched) | notes: general discount conditions, holder definition, letter from previous authority, contact details
- S5b: https://www.tel-aviv.gov.il/Pages/MainItemPage.aspx?WebID=9e6c064d-788a-4b36-a0aa-73f4e95502a9&ListID=8d092124-9b6d-42c6-925e-6da307da7f4e&ItemID=22 | עולים חדשים (arnona discount item, opened from the S5 table) | publisher: tel_aviv_muni | kind: official | lang: he | last_updated: none shown (rate stated as from 01.07.2024) | fetched: 2026-12-09 (rendered in headless browser) | translation: S5e | notes: same publisher as S5, S5c, S5e, S6
- S5c: https://www.tel-aviv.gov.il/Residents/CommunityAndSports/Pages/NewImmigrants.aspx | עולים חדשים (municipal olim authority) | publisher: tel_aviv_muni | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 (rendered) | translation: https://www.tel-aviv.gov.il/en/Live/NewResidents/Pages/OlimResidentDepartment.aspx (not fetched) | notes:
- S5e: https://www.tel-aviv.gov.il/en/Live/NewResidents/Pages/default.aspx | New Residents | publisher: tel_aviv_muni | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none linked | notes: says the Hebrew version is binding; less detailed
- S6: https://www.tel-aviv.gov.il/Residents/Arnona/Pages/ArnonaSwitching.aspx | חילופי מחזיקים בארנונה | publisher: tel_aviv_muni | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: online service holders.tel-aviv.gov.il
- S7: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/arnona-reduced-municipal-tax/ | Arnona (Reduced Municipal Tax) | publisher: nbn | kind: organization | lang: en | last_updated: 2024-06-05 | fetched: 2026-12-09 | translation: none | notes: source of C1 (value B)
- S8: https://www.nbn.org.il/life-in-israel/community-and-housing/setting-up-your-home-in-israel-community-and-housing/electricity-gas-and-water/ | Electricity, Gas and Water | publisher: nbn | kind: organization | lang: en | last_updated: 2025-05-05 | fetched: 2026-12-09 | translation: none | notes: per-city water table; fax-based steps may be dated
- S9: https://www.kolzchut.org.il/he/ארנונה | ארנונה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-07 | fetched: 2026-12-09 | translation: none | notes: general; lists Municipalities Ordinance ch. 14
- S10: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/timetable-of-aliyah-benefits-for-olim-chadashim/ | Timetable of Aliyah Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2024-10-10 | fetched: 2026-12-09 | translation: none | notes: excludes ktinim chozrim and toshavim chozrim; same publisher as S7, S8, S14, S20
- S11: https://www.jewishagency.org/aliyah-benefits/program/8306 | Arnona (Municipal Tax), Aliyah benefits | publisher: jewish_agency | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: short; redirected from archive.jewishagency.org
- S12: https://www.kolzchut.org.il/he/דיווח_לתאגיד_המים_על_מספר_הנפשות_המתגוררות_בדירה | דיווח לתאגיד המים על מספר הנפשות המתגוררות בדירה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: cites כללי המים (קביעת כמות מוכרת), תשע"ו-2016, sec. 8 (not fetched)
- S13: https://www.kolzchut.org.il/he/סיוע_ברכישת_דירה_(משכנתא)_לעולים | סיוע ברכישת דירה (משכנתא) לעולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: no procedure number cited
- S14: https://www.nbn.org.il/life-in-israel/community-and-housing/buying-and-renting/mortgage-benefits-in-israel/ | Mortgage Benefits in Israel | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-10 | fetched: 2026-12-09 | translation: none | notes:
- S15: https://www.kolzchut.org.il/he/הגדרת_חסרי_דירה_לסיוע_בשכר_דירה_ולקבלת_משכנתא | הגדרת חסרי דירה לסיוע בשכר דירה ולקבלת משכנתא | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-02-04 | fetched: 2026-12-09 | translation: none | notes: no olim-specific rules (property abroad not addressed)
- S16: https://www.kolzchut.org.il/he/תעודת_זכאות_לסיוע_בדיור | תעודת זכאות לסיוע בדיור | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-05-27 | fetched: 2026-12-09 | translation: none | notes: validity periods
- S17: https://fs.knesset.gov.il/globaldocs/MMM/6f5797aa-638b-ed11-8151-005056aac6c3/2_6f5797aa-638b-ed11-8151-005056aac6c3_11_20023.pdf | Knesset Research and Information Center, housing-loan criteria (title from search) | publisher: knesset | kind: official | lang: he | last_updated: unknown | fetched: 2026-12-09 | translation: none | notes: text not extractable; no facts used
- S18: https://www.kolzchut.org.il/he/דיור_ציבורי_לעולים | דיור ציבורי לעולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: cites Ministry of Aliyah procedure 5.084 (2009), Housing Ministry 08/05 (2022), 08/17 (2018)
- S19: https://www.kolzchut.org.il/he/עמידר | עמידר | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-11-22 | fetched: 2026-12-09 | translation: none | notes:
- S20: https://www.nbn.org.il/community-guide/municipal-klita-coordinators/ | Municipal Klita Coordinators | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-07 (metadata 2026-10-31) | fetched: 2026-12-09 | translation: none | notes: personal contacts; emails obfuscated

## Future work: returning residents
Returning residents (toshav chozer) are excluded from the oleh arnona discount (TA, S5b; NBN
timetable S10). No other housing difference was researched.
