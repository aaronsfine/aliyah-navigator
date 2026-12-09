# Customs: shipping household goods and bringing a vehicle

Fetched 2026-12-09. Researcher: customs topic agent.

## Summary
Olim (including ezrach oleh and katin chozer) may bring household goods into Israel without
customs, purchase tax or VAT in up to 3 shipments within 3 years of aliyah; sea, air and postal
shipments all count. Customs opens an oleh's file automatically a few days after aliyah. Some
items are limited (one of each kind of appliance; computers and TVs have family caps, and the
sources disagree on the caps). Freight, marine insurance, Israeli port fees, storage and
inspection costs are not covered. For a car, an oleh can either import one or buy a new one in
Israel at a reduced tax (50% instead of 83%, plus VAT) within 3 years. The car then carries a
4-year restriction: only the oleh and spouse may drive it, and selling it early means repaying the
tax saved, unless it is sold to another eligible oleh. Importing a car needs checks before
aliyah (model allowed, a service letter, clear title). No law, procedure or official Hebrew text
could be read in this run: Nevo forbids crawling, gov.il is blocked, and the Customs procedure
PDFs have no archive snapshots. Kol Zchut has no Hebrew article on oleh customs rights. So every
oleh fact below is organization-only (NBN, Shivat Zion, Easy Aliyah) and unverified.

## Task candidates

### customs_plan_household_shipment: Plan your lift before you move
- Category: benefits
- Who it applies to: olim (oleh chadash, ezrach oleh, katin chozer) who plan to ship household goods (F1).
- Rule sketch: `shipping` includes `household_goods`. Timing: before arrival (negative offset). NBN's shipping guide suggests getting quotes 2-3 months before the move (earlier for a summer move), and timing arrival in Israel against the shipment's estimated arrival window.
- Facts:
  - F1 [applies_if] The household-goods exemption covers oleh chadash (Law of Return), ezrach oleh (born abroad to an Israeli parent) and katin chozer; ezrach oleh and katin chozer have the same rights as an oleh chadash. Returning residents get only limited benefits. | sources: S7, S12, S14
  - F2 [applies_if] If spouses have different statuses, the family gets the benefits of the spouse with the higher entitlement; use by one spouse reduces what is left for both. | sources: S7 (single source)
  - F3 [timing] Recommendation: ask shippers for quotes about 2-3 months before the move; for a June-August move, before Passover. | sources: S10 (single source; guest post by a shipping company on NBN)
  - F4 [timing] Recommendation: for a full container, arrive in Israel at least 3-4 days before its earliest possible arrival date. For a consolidated shipment, arrive no later than 2 weeks after its earliest arrival date. Expect it at the latest date of the window. | sources: S10 (single source)
  - F5 [steps] Get quotes that include full Israeli port fees, and "to door" delivery. Don't ask for "port-to-port" quotes. A small load can go in a consolidated (groupage) container under your own name. Sharing a lift with another person is illegal. | sources: S10 (single source)
  - F6 [steps] Shipments may come from any country, not only the one you emigrate from. | sources: S7 (single source)
  - F7 [steps] A sea shipment bigger than one full container counts as two shipments, unless both parts come on the same ship and are cleared together. | sources: S7 (single source)
  - F8 [documents] If you load a container yourself, you must make a packing list by piece that matches the number of pieces loaded. | sources: S10 (single source). No fetched source names the documents customs needs for a lift (bill of lading, inventory list, teudat oleh): TODO.
  - F9 [cost] Shipping estimate USD 7,500-18,000 for a family (from North America, by context). Marine insurance is about 2.5-3% of the declared value. | sources: S10 (single source, shipping-company estimates)
- Agreement: F1 NBN + Shivat Zion + Easy Aliyah (all organizations; no official or law source). Everything else is single source.
- Problems: no official source. S10 is a guest post by a commercial shipper (NBN disclaims it), and its "last updated" date is 2025-04-28.

### customs_check_file_open: Check that customs opened your oleh file
- Category: benefits
- Who it applies to: olim eligible for customs benefits (F1 of customs_plan_household_shipment), especially if they will receive a shipment or a postal package, or buy or import a car.
- Rule sketch: all olim; `shipping` includes `household_goods` or `vehicle` (or a proposed car-purchase question). Timing: a few days after `arrival_date`.
- Facts:
  - F1 [timing] Customs opens a file for the oleh automatically within 3 days of aliyah. | value: 3 days | sources: S7 (single source; a Jewish Agency page about opening a customs file, found in search, is now 404: see Unfetchable)
  - F2 [steps] An oleh who finds no file has been opened can go to a customs office to open one. | sources: S7
  - F3 [where] Customs offices that serve olim: Jerusalem, Rishon LeZion, Haifa, Ashdod, Be'er Sheva, Ben Gurion Airport (Lod) and Eilat port, with addresses and phone numbers. | sources: S7 (single source; NBN's list dated 2026-03-12)
  - F4 [where] The Tax Authority has an online service to check eligibility for import-tax exemptions or benefits (gov.il/he/service/tax-exemption-eligibility-data). | sources: search result only; page unfetchable. TODO.
- Agreement: single source (NBN).
- Problems: no way, from fetched sources, to tell an oleh how to check that the file exists except going to an office. The gov.il eligibility service would upgrade this.

### customs_release_household_shipment: Release your shipment with your oleh exemption
- Category: benefits
- Who it applies to: olim shipping household goods (sea, air or post).
- Rule sketch: `shipping` includes `household_goods`. Window: from `arrival_date` to `arrival_date` + 3 years (hard limit for the exemption), extendable (see customs_extend_eligibility).
- Facts:
  - F1 [timing] Exemption from customs, purchase tax and VAT for household goods, in at most 3 shipments within 3 years of aliyah. | value: 3 shipments, 3 years | sources: S7, S12, S14
  - F2 [applies_if] Sea, air and postal imports all count as shipments. A postal package with household items counts as one of the 3. | sources: S7, S14
  - F3 [applies_if] A postal package holding only clothes and shoes does not count as a shipment and is tax-free if it arrives within 30 days before entry, on the day of entry, or within 3 months after entry. | sources: S7, S14
  - F4 [applies_if] Household goods you bring in your own luggage on a trip within 3 years of aliyah are not taxed and do not count as a shipment, but must be declared in the red lane. | sources: S14 (single source). NBN only says air imports are declared at the airport customs line (S7).
  - F5 [applies_if] Exempt items: books, clothing, linens, kitchenware, pictures, decorations, media and personal effects; household furniture; one of each kind of appliance or electronic device for home use (not office or production equipment); 5 mobile phones per family; carpeting for up to 25% of the home's floor area; air conditioners, fans and heaters in proportion to the number of rooms. | sources: S7, S12; S14 says one item per category for appliances, electronics and major furniture
  - F6 [applies_if] Computers and TVs: CONFLICT (see C1). NBN's customs page says 3 computers and 3 TVs per family. NBN's shipping guide says 3 computers are allowed but only 2 are tax-free, and more than 3 need approval from the Ministry of Communications. Easy Aliyah says 2 computers and 2 TVs, with a third computer allowed but fully taxed. Shivat Zion says up to 3 TVs and 3 computers per family.
  - F7 [applies_if] Not covered: equipment for permanent installation (plumbing, building materials, flooring, wall coverings). | sources: S14 (single source for olim; Kol Zchut says the same for returning residents, S1)
  - F8 [applies_if] Some goods need approval from the authority responsible before import, e.g. more than 5 mobile phones (Ministry of Communications), or an electric scooter (Ministry of Transport approval plus a Standards Institute standard). Check before shipping. | sources: S7 (single source)
  - F9 [applies_if] Hand tools for your profession, of a kind carried by hand, worth up to USD 1,650 in total, are tax-free during the eligibility period. | sources: S14 (single source)
  - F10 [steps] Postal package: when the post office notifies you, send the customs exemption request form with copies of your teudat oleh and teudat zehut (with the sefach) to the customs email address NBN gives. Pick up the package after you get confirmation, about a week later. This works only once your customs file is open. | sources: S7 (single source)
  - F11 [steps] Courier services (UPS, FedEx, DHL): check with the courier before sending that you can clear the package yourself with your oleh benefit; you may have to go to Ben Gurion Airport in person. If the courier pays the tax for you, you usually cannot get it back. | sources: S7 (single source)
  - F12 [steps] Release of a sea shipment: no fetched source describes how to release a lift yourself versus through a customs agent. The shipping guide suggests the clearing is done through the shipper's Israeli customs clearer and paperwork should be ready before the container arrives. | sources: S10 (indirect). TODO: release procedure.
  - F13 [cost] Not covered by the benefit: Israeli port fees (terminal handling, delivery order, port tax, bonded warehouse), port storage (about NIS 110-200 a day for a 20' container, 150-300 for a 40'; the first 1-7 days may be free under the contract), inspection costs (in Israel, up to about NIS 4,500 for a 20' container, NIS 7,500 for a 40'), and customs and VAT on ineligible items. | sources: S10 (single source, shipping-company estimates; its two inspection figures also differ, see Problems)
  - F14 [cost] Medication sent by mail worth over USD 75 including shipping is charged VAT of 18%. | sources: S7 (single source; belongs with health more than customs)
- Agreement: F1 NBN + Shivat Zion + Easy Aliyah (no official source). F2, F3 NBN + Shivat Zion. F5 NBN + Easy Aliyah (+ Shivat Zion in part). Others single source.
- Problems: no law or official confirmation of the 3/3 rule or the item list. NBN's own shipping guide says the Tax Authority's item list on its site "may not be up to date", so even the official guide (unfetchable) may lag. In S10 the inspection costs in Israel are given once as about NIS 5,500-6,000 and once as up to NIS 4,500 / 7,500 by container size. Port-fee figures come from a shipper's guest post.

### customs_extend_eligibility: Extend your customs eligibility (army, study, time abroad)
- Category: benefits
- Who it applies to: olim whose 3-year window is cut by army service, academic study, or a stay abroad of 6+ consecutive months (F1-F3).
- Rule sketch: needs data we don't ask (army service, study, long trip abroad). Could be shown as optional information to all olim with `shipping` ≠ `neither`, or to `work_situation` includes `student` for the study case.
- Facts:
  - F1 [applies_if/timing] Army service in the first 3 years freezes the benefit period for the time served. Send customs an army confirmation of service length (a discharge certificate is enough if it shows the term). | sources: S7 (single source)
  - F2 [applies_if/timing] Students who start studies at a recognized institution of higher education within 18 months of aliyah, in a program of up to 5 years (exceptions for law and medicine), get the benefit extended to one year after their studies end. This extension is not frozen or carried over. Send a confirmation that you are a regular student and the dates. | sources: S7 (single source)
  - F3 [applies_if/timing] Olim (not a katin chozer) who are abroad for 6 consecutive months within the first 3 years have the remaining time extended after they return; apply through the gov.il service "customs-extension-entitlement-newimmigrants". | sources: S7 (single source; the gov.il service page is unfetchable)
  - F4 [applies_if] The same three grounds extend the car benefit. | sources: S8, S11
- Agreement: single source (NBN), plus a gov.il service page known only from search results.
- Problems: unverified; the gov.il service page would confirm the 6-month rule and the application route.

### customs_prepare_vehicle_import: Before aliyah, check whether your car can be imported
- Category: transport
- Who it applies to: olim who want to ship a car or motorcycle (F1).
- Rule sketch: `shipping` includes `vehicle`. Timing: before `arrival_date` (negative offset; no source gives a number of days).
- Facts:
  - F1 [applies_if] The import benefit is for oleh chadash, ezrach oleh, katin chozer and former A-1 visa holders who are eligible for customs benefits. One vehicle per oleh: a passenger car (class M1/M2, up to 3,500 kg) or a motorcycle. | sources: S8 (single source)
  - F2 [applies_if] Car age: olim may import a car of any age, given a service letter from an Israeli garage. Motorcycles only if made no more than 24 months, or more than 30 years, before arriving in Israel. | sources: S8 (single source)
  - F3 [steps] Before aliyah, check that the model is approved for import to Israel. Ask the manufacturer's official importer in Israel (or failing that, a licensed garage expert in that make) for a letter saying it can service the car and supply original parts. Customs will require that letter before release. | sources: S8 (single source)
  - F4 [applies_if] The car must meet European standards (proved by a Certificate of Conformity), or US/Canadian standards (proved by a Certificate of Title and a full CARFAX). From the US: speedometer in km, and signals adjusted to the European standard. Cars listed as salvage or total loss cannot be imported. | sources: S8 (single source)
  - F5 [documents] Clear title: a leased car or disputed ownership delays the shipment, possibly together with the whole container. | sources: S8 (single source)
  - F6 [steps] The car can travel in the same container as household goods but is cleared separately. Don't pack goods inside the car. | sources: S8, S10 (one publisher: both NBN-hosted)
  - F7 [applies_if] The car benefit requires a foreign driver's license valid at least 3 months before aliyah, and an Israeli license from converting it (in the first year after aliyah you may buy before converting, if you convert within that year; otherwise the tax reduction must be repaid). | sources: S11, S8, S9, S15
  - F8 [cost] Choice of import route: through a vehicle importer (expensive, less effort) or by yourself (shipping, insurance and taxes, but much bureaucracy). | sources: S8 (single source)
- Agreement: F7 NBN + Shivat Zion. Everything else single source (NBN).
- Problems: no official source. NBN itself suggests importing a car is rarely worth it (S10). The 2-month standardization delay (see next task) is a planning point.

### customs_release_imported_vehicle: Release and register your imported car
- Category: transport
- Who it applies to: olim importing a car (customs_prepare_vehicle_import F1).
- Rule sketch: `shipping` includes `vehicle`. Hard limit: released to the oleh within 3 years of `arrival_date` (S11).
- Facts:
  - F1 [timing] The car must be released to the oleh and in their possession within 3 years of aliyah; extensions for army, study, or 6+ months abroad. | value: 3 years | sources: S11, S8, S9 (one publisher)
  - F2 [cost] Olim pay purchase tax of 50% of the car's value (others pay 83%), plus 18% VAT on value + tax. The customs appraiser sets the value from the world-market price, with set monthly depreciation by age; an appeal can take weeks. | value: 50% + VAT 18% | sources: S8 (single source for import; same 50% rate for buying in Israel in S9, S15)
  - F3 [documents] Teudat oleh (or teudat zakaut), teudat zehut, foreign passport with aliyah visa, Israeli passport if any; valid Israeli and foreign driver's licenses; original purchase invoice with full vehicle details; foreign registration; customs declaration form (meches21); clear title; shipper's delivery order; shipping and insurance invoices; for US cars CARFAX and Certificate of Title; possibly an affidavit that the car was not in an accident. All documents in the oleh's name. | sources: S8 (single source)
  - F4 [steps] A customs agent releases the vehicle from customs. Then the Ministry of Transport invites you to a standardization check (in Haifa or Holon only). The invitation should come within 2 weeks; the check can take up to 2 months. A temporary registration (usually valid 3 months) lets you drive meanwhile. | sources: S8 (single source)
  - F5 [applies_if] Restriction: for 4 years from import, only the oleh and spouse may use the car; the restriction must be lifted before a transfer of ownership or before others drive it. It lifts automatically after 4 years. | value: 4 years | sources: S8; S9 and S15 say the same for bought cars
- Agreement: F1 NBN only. F5 NBN + Shivat Zion (for bought cars). Rest single source.
- Problems: F5 start date: "from import" (S8) vs "from purchase" (S9, S15) — probably the same rule applied to two cases, not a conflict. Also see C2: the EV tax rate.

### customs_buy_car_with_oleh_benefit: Buy a new car in Israel with the oleh tax reduction
- Category: transport
- Who it applies to: olim eligible for customs benefits who want a car; optional.
- Rule sketch: needs a new question (see Questions needed), or show as optional to all olim. Window: `arrival_date` to + 3 years (hard limit: the car must arrive and clear customs before the end of year 3, buying is not enough).
- Facts:
  - F1 [timing] Within 3 years of aliyah; the car must have arrived in Israel and cleared customs by then. | value: 3 years | sources: S9, S11, S15
  - F2 [cost] Tax is 50% of the car's value plus 18% VAT on value + tax, for any engine size or country of origin (non-olim: 83% + VAT). | value: 50% + 18% VAT | sources: S9, S15
  - F3 [steps] Choose a dealer and give them the documents; the dealer sends them to customs; the car is released with the reduction in about 10 days to 3 weeks. | sources: S9, S15
  - F4 [documents] Copies of the teudat oleh, the Israeli license (from conversion), the foreign passport with aliyah visa, and the teudat zehut; the original foreign license (issued at least 3 months before entry), which the dealer keeps, so keep a copy. | sources: S9, S15
  - F5 [applies_if] For 4 years from purchase only the oleh and spouse may drive. A child at the same address can get permission from customs to drive, valid one year and renewable. Apply at a customs office with a written request, the child's license and teudat zehut, the owner's written request and the car's license. | sources: S9, S15
  - F6 [cost] Selling within 4 years means repaying the reduction; you can pay early using the Tax Authority's online form (govforms CarTaxCompletion) or by email, and the restriction is then lifted. Selling to another oleh who still has the benefit ("passport to passport") avoids repayment; buyer and seller go to a customs office together, and a new 4-year period starts for the buyer. | sources: S9, S15
  - F7 [applies_if] Buying a used car from a non-oleh does not use the benefit. | sources: S9, S15
  - F8 [applies_if] The benefit is for a new car or a passport-to-passport purchase only. | sources: S11, S15
  - F9 [cost] Fully electric cars: CONFLICT/stale risk (C2). NBN says the general EV tax is 48% from January 2026, and the EV benefit is capped at NIS 22,000. So the oleh 50% rate may or may not be better depending on the car. NBN's import page says an EV buyer will not use the oleh benefit. Shivat Zion gives no rate.
- Agreement: F1-F7 NBN + Shivat Zion (two organizations; no official source). F9 NBN only.
- Problems: no official confirmation of the 50% / 83% rates. Rates like these change yearly, so they need checking in an official source.

## Documents
- Teudat oleh: needed for the postal-package exemption request (copy, with the teudat zehut and sefach) and for car purchase or import. | sources: S7, S8, S9, S15. How it's obtained: out of this topic (aliyah-ministry / status-ids notes).
- Customs exemption request form for postal packages (Hebrew form, linked as an NBN-hosted PDF). | sources: S7 (not fetched itself)
- Vehicle: Certificate of Conformity (EU) or Certificate of Title + CARFAX (US/Canada); original purchase invoice; foreign registration; customs declaration form meches21 (taxes.gov.il link; not fetched); shipper's delivery order; importer/garage service letter; no-accident affidavit (NBN-hosted PDF; not fetched). | sources: S8
- Foreign driver's license valid at least 3 months before aliyah, and its Israeli conversion. | sources: S9, S11, S15
- Packing list by piece (self-loaded containers). | sources: S10
- Not found in any fetched source: bill of lading, inventory list for customs, whether apostille or translation is needed. TODO.

## Questions needed
- `aliyah_basis` options from these sources: `oleh_chadash` (Law of Return), `ezrach_oleh` (born abroad to an Israeli parent), `katin_chozer` (returning minor), `former_a1` (named for the car benefit, S8). Katin chozer differs on one point: no extension for 6 months abroad (S7). Not sensitive.
- `car_plan` (single: import_car, buy_new_in_israel, none, not_sure). Needed by customs_buy_car_with_oleh_benefit; `shipping: vehicle` only covers import. Not sensitive. Alternative: show the buy task as optional to everyone.
- `foreign_license_3_months` (boolean: held a foreign driver's license issued at least 3 months before aliyah). Car benefit eligibility (S9, S11, S15). Probably shared with the transport/license topic. Not sensitive.
- Extension triggers (army service in the first 3 years, study starting within 18 months, 6+ months abroad) are not asked. Suggest leaving them as information inside customs_extend_eligibility rather than new questions.

## Conflicts
- C1: Tax-free computers and TVs per family.
  - 3 computers, 3 TVs (NBN customs page, S7, last updated 2026-03-12).
  - 3 computers allowed, only 2 tax-free; more than 3 need Communications Ministry approval (NBN shipping guide, S10, 2025-04-28; says it corrects the Tax Authority site's figure of 2).
  - 2 computers + a third fully taxed; 2 TVs (Easy Aliyah, S12, no date).
  - 3 TVs and 3 computers (Shivat Zion, S14, 2026-03-31).
  - Which wins: no law/official text fetched. S7 and S14 are the most recent and agree on 3/3, but "3 tax-free" vs "3 allowed, 2 tax-free" stays open until the Tax Authority guide (unfetchable) or the tariff order is read. Content should not state a computer number as verified.
- C2: Electric-vehicle tax vs the oleh benefit. NBN import page (S8, updated 2025-12-30): the EV tax is 48% from January 2026, so an EV buyer will not use the oleh benefit. NBN buying page (S9, 2026-11-25): the EV benefit is now capped at NIS 22,000, so the oleh 50% rate may often save more. Same publisher, different dates; S9 is newer. Needs an official source.
- C3 (out of topic, transport): the fee to transfer car ownership. NBN (S9, 2026-11-25): NIS 257 at the post office, NIS 235 online. Shivat Zion (S15, 2026-05-18): NIS 235 at the post office, NIS 222 online. NBN's is newer and may reflect a yearly update; pass to the transport researcher.
- C4: Inspection cost in Israel within S10 itself: about NIS 5,500-6,000 in the cost table vs up to NIS 4,500 (20') / 7,500 (40') in the FAQ.

## Hebrew vs English
- Kol Zchut (Hebrew) has no article on customs rights for olim. Its article on a customs grant for olim ("מענק מכס לעולים", S5) has been emptied: it says the grant replaced the tax exemption on electrical household goods for olim from certain countries, and that the right no longer exists. Its olim portal (S6) points only to the Tax Authority's gov.il guide for immigrants. Kol Zchut English versions were not checked: no relevant Hebrew article to pair, and earlier research found English articles redirect to a generic Hebrew page.
- The Tax Authority guide exists in Hebrew and English (gov.il/he/... and gov.il/en/departments/guides/guide-for-immigrants-and-foreign-residents); both unfetchable, so they can't be compared.
- NBN, Easy Aliyah and Shivat Zion are English only. Shivat Zion gives Hebrew terms in transliteration.
- Easy Aliyah's "Car Purchase / Lease Benefit" page (S13) is broken: under the car heading it shows only a question and answer about the free airport taxi.

## Returning residents (out of scope for v1; future work)
From Kol Zchut (Hebrew), for the inventory only; no task candidates:
- Customs defines a returning resident as an Israeli resident who lived abroad 2+ years and comes back for good (plus some other categories). A returning student is one who was abroad 18+ months studying for a recognized degree for 2 academic years and returns within 6 months of finishing. | S3
- Household goods: 2 shipments (vs 3 for olim), arriving within 9 months of return (vs 3 years). Up to 3 TVs and 3 computers per family, one of each kind of appliance and of main furniture item. Luggage up to 20 kg that comes with them does not count as a shipment. | S1, S2
- Process differs: at entry, someone whose status is not yet set leaves a deposit equal to the taxes for 6 months. They must go to the personal-import unit of a customs house with proof of an independent household (deed or lease). The deposit is used for the taxes if they don't come within 9 months or are refused. | S2
- Car: personal import of a car less than 48 months old, within 9 months of entry, with a valid Israeli license, age 17+; needs a Ministry of Transport import approval. Tax refund adjusted after registration by equipment level. | S4
- NBN: returning residents get "limited customs benefits only" (S7).

## Unfetchable / dead
gov.il HTML pages (Cloudflare; not attempted per the brief). Each would upgrade the listed tasks:
- https://www.gov.il/he/Departments/Guides/guide-for-immigrants-and-foreign-residents (and /en/... ?chapterIndex=6, cited by NBN for the item list): Tax Authority customs guide for olim. Would upgrade: customs_release_household_shipment, customs_plan_household_shipment, customs_check_file_open, customs_extend_eligibility, customs_prepare_vehicle_import, customs_release_imported_vehicle, customs_buy_car_with_oleh_benefit; and resolve C1 and C2.
- https://www.gov.il/he/service/customs-extension-entitlement-newimmigrants: apply to extend oleh customs eligibility after 6+ months abroad. Would upgrade: customs_extend_eligibility.
- https://www.gov.il/he/service/tax-exemption-eligibility-data: check eligibility for import-tax exemptions. Would upgrade: customs_check_file_open, customs_release_household_shipment.
- https://www.gov.il/he/service/declaration-on-personal-import-of-goods-130: personal import declaration (form 130). Would upgrade: customs_release_household_shipment.
- https://www.gov.il/he/service/tax-difference-in-vehicles: tax-difference calculation when selling a car bought with an exemption/reduction. Would upgrade: customs_buy_car_with_oleh_benefit, customs_release_imported_vehicle.
- https://www.gov.il/he/Departments/Guides/personal_import_of_vehicles_guide: Tax Authority guide to personal car import. Would upgrade: customs_prepare_vehicle_import, customs_release_imported_vehicle.
- https://www.gov.il/he/departments/bureaus/tkina2: Ministry of Transport vehicle standards unit. Would upgrade: customs_prepare_vehicle_import, customs_release_imported_vehicle.
- https://govforms.gov.il/mw/forms/CarTaxCompletion@taxes.gov.il: online form to pay off the remaining car tax early (linked by NBN). Would upgrade: customs_buy_car_with_oleh_benefit. Not attempted.
- (returning residents, future) https://www.gov.il/he/Departments/Guides/customs-guide-for-returning-residents, https://www.gov.il/he/service/request-for-entitlement-exemption-for-returning-resident-student.

gov.il PDFs (CDX checked, no snapshots at all):
- https://www.gov.il/BlobFolder/policy/noaalmeches10/he/Noal_10_Yavo_Eishi_ACC.pdf: Customs procedure 10, personal import for eligible persons (cited by Kol Zchut). This is the procedure text that would make most facts here verifiable. CDX returned an empty list (one prefix query timed out with 504; the exact-URL queries with and without www returned []). Would upgrade: all customs_* tasks.
- https://www.gov.il/BlobFolder/policy/customs-procedures-230817_acc/he/customs_meches24.pdf (found in search; content unknown): CDX []. Possibly relevant to all customs_* tasks.
- https://www.gov.il/BlobFolder/guide/new-olim-rights-guide/he/ALIYA-TOVA-en.pdf and .../nealom26-1/.../customs_nealim_Noal_26.1_yazo_ACC.pdf: CDX []. (The latter is likely an export procedure; low priority.)

Law:
- Nevo (https://www.nevo.co.il/law_html/Law01/265_001.htm, Customs Ordinance, cited by Kol Zchut): Nevo's robots.txt disallows all crawlers (`User-agent: * / Disallow: /`). One page was fetched by mistake before the check; it was deleted unread and nothing from it is used. The Customs Tariff and Exemptions Order (where the oleh exemptions presumably sit) was not found in a fetchable form (no Knesset or Wikisource copy found by search). Would upgrade: all customs_* tasks.

Other:
- https://archive.jewishagency.org/now-youre-here/program/8756 ("Opening a Customs File", from search): redirects to jewishagency.org, which answers 404. Dead link. Would have been a second source for customs_check_file_open.
- https://help.easyaliyah.com/en/article/the-oleh-vehicle-purchase-benefit-tofes-5-1fui6mz: no response (connection timed out, tried once). Would have been a second source for customs_buy_car_with_oleh_benefit.
- https://shivat-zion.com/information-portal/integration-rights/buying-a-new-car-with-olim-benefits/: 403. The same content was read on Shivat Zion's help desk (S15).
- Not used under rule 4: bizportal.co.il (news), moving-company and FIDI customs guides, Times of Israel / JPost blogs.

## Sources
- S1: https://www.kolzchut.org.il/he/יבוא_חפצי_בית_ע"י_תושב_חוזר | יבוא חפצי בית ע"י תושב חוזר | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-10 | fetched: 2026-12-09 | translation: none checked | notes: returning residents only; cites the Tax Authority returning-resident guide.
- S2: https://www.kolzchut.org.il/he/פטור_ממס_קניה,_מע"מ_ותשלומי_מכס_לתושב_חוזר_ולסטודנט_חוזר_בייבוא_חפצי_בית | פטור ממס קניה, מע"מ ותשלומי מכס לתושב חוזר ולסטודנט חוזר בייבוא חפצי בית | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none checked | notes: returning residents; cites procedure 10 (Noal_10_Yavo_Eishi_ACC.pdf) and the Customs Ordinance.
- S3: https://www.kolzchut.org.il/he/הגדרת_תושב_חוזר_וסטודנט_חוזר_-_אגף_המכס | הגדרת תושב חוזר וסטודנט חוזר - אגף המכס | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-08 | fetched: 2026-12-09 | translation: none checked | notes: returning residents.
- S4: https://www.kolzchut.org.il/he/יבוא_אישי_של_רכב_לתושבים_וסטודנטים_חוזרים | יבוא אישי של רכב לתושבים וסטודנטים חוזרים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-10 | fetched: 2026-12-09 | translation: none checked | notes: returning residents.
- S5: https://www.kolzchut.org.il/he/מענק_מכס_לעולים | מענק מכס לעולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-04-05 | fetched: 2026-12-09 | translation: none checked | notes: content removed; says the right no longer exists.
- S6: https://www.kolzchut.org.il/he/עולים | עולים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none checked | notes: only links to the gov.il immigrant customs guide for car and personal import.
- S7: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/understanding-customs-benefits/ (redirected from .../understanding-your-customs-benefits/) | Understanding Your Customs Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2026-03-12 (on page; page metadata 2026-06-04) | fetched: 2026-12-09 | translation: none | notes: main oleh source; no citations to law.
- S8: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/importing-a-vehicle/ (redirected from Aliyahpedia .../importing-car/) | Importing a Vehicle | publisher: nbn | kind: organization | lang: en | last_updated: 2025-12-30 (on page; metadata 2026-05-09) | fetched: 2026-12-09 | translation: none | notes: Ministry of Transport fax/PO box details look old.
- S9: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/buying-a-vehicle-in-israel/ (redirected from .../buying-car-israel/) | Buying a Vehicle in Israel | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-25 | fetched: 2026-12-09 | translation: none | notes: most recent car source.
- S10: https://www.nbn.org.il/making-aliyah/the-aliyah-process/shipping-appliances/shipping-guide/ | Shipping Guide | publisher: nbn | kind: organization | lang: en | last_updated: 2025-04-28 (on page; metadata 2026-05-12) | fetched: 2026-12-09 | translation: none | notes: guest post by a shipping company, prices are its estimates; NBN disclaims it.
- S11: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/customs-benefits-for-a-car-purchased-or-imported/ | Customs Benefits for a Car Purchased or Imported | publisher: nbn | kind: organization | lang: en | last_updated: none shown (metadata 2026-08-13) | fetched: 2026-12-09 | translation: none | notes: short summary.
- S12: https://www.easyaliyah.com/aliyah-benefits-customs-benefits | Customs Benefits | publisher: easy_aliyah | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: item list close to NBN's older wording (2 computers/2 TVs).
- S13: https://www.easyaliyah.com/aliyah-benefits-car-purchase-benefit | Car Purchase / Lease Benefit | publisher: easy_aliyah | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: broken page (shows taxi text); not used for facts.
- S14: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000348712-aliyah-customs-benefits | Aliyah Customs Benefits | publisher: shivat_zion | kind: organization | lang: en | last_updated: 2026-03-31 ("Tue, 31 Mar", year inferred from the weekday) | fetched: 2026-12-09 | translation: none | notes: Shivat Zion is an olim help organization not on the README list; links to the Tax Authority guide.
- S15: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000348787-buying-a-new-car-with-olim-benefits | Buying a New Car with Olim Benefits | publisher: shivat_zion | kind: organization | lang: en | last_updated: 2026-05-18 ("Mon, 18 May", year inferred) | fetched: 2026-12-09 | translation: none | notes: same organization as S14.
- Discovery only: https://www.kolzchut.org.il/sitemap.xml → /he/sitemap.xml → sitemap-kz_he-NS_0-0.xml.gz (7,363 Hebrew article URLs, searched for מכס / חפצי בית / רכב / עולים). Kol Zchut robots.txt asks for a 5-second crawl delay; it was respected.
