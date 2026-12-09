# Driving and transport

Fetched 2026-12-09. Researcher: transport topic agent.

## Summary
An oleh may drive in Israel on a valid foreign licence for one year from entering Israel. After
that, they need an Israeli licence. Converting the foreign licence is possible for 5 years from
aliyah. How hard it is depends on how long the oleh held a full foreign licence before aliyah:
with 5+ years they need no driving test for private-car and motorcycle classes; with 2-5 years
they take a short road test (mivchan shlita); with under 2 years NBN says they also take the
theory test. The steps: an online application with a medical self-declaration (it replaced
the paper "tofes yarok"), a photo and eye test at an approved optician, then an in-person
appointment at a licensing office (Misrad HaRishui) that handles conversions, then paying the
licence fee. Heavy and professional classes always need a test and medical checks. After the
5-year window the oleh must go through the full licensing process. Olim who import a car also
need licensing-office steps: a temporary vehicle registration and a standardization check.

## Task candidates

### transport_foreign_license_driving_window: Know when your foreign licence stops being valid in Israel
- Category: transport
- Who it applies to: every oleh who holds a valid foreign driving licence and drives in Israel (F1).
- Rule sketch: applies if `has_foreign_license` (proposed) is not "none". Deadline = date of entry
  (in practice `arrival_date`) + 1 year. Show it as a hard deadline for driving; recommend starting
  transport_convert_license well before it.
- Facts:
  - F1 [applies_if/timing] An oleh, like a tourist, a temporary resident and a returning resident who
    was abroad for at least a year, may drive in Israel on a valid foreign licence for one year from
    entering Israel. | value: 1 year from entry | sources: S1, S6, S2 (reg. 567א)
  - F2 [timing] The one year runs from the entry date, not the aliyah date. The 5-year conversion
    window runs from the aliyah date. | sources: S6 (explicit); S2 (reg. 567א counts from the last
    entry; reg. 216(a)(1)(a) counts from the day of aliyah)
  - F3 [timing] What restarts the one-year count: CONFLICT, see C1. NBN says only an absence of 6 full
    consecutive months abroad restarts it. Reg. 567א (for an Israeli resident who was abroad for at
    least one continuous year in the 2 years before the last entry) counts one year from the last
    entry, defined as an entry preceded by 14 consecutive days abroad. Reg. 567 (for non-residents)
    uses 3 consecutive months abroad. | sources: S6 vs S2
  - F4 [applies_if] Heavy classes: for non-residents, the regulation limits driving on a foreign
    licence to 3 months for classes C, C+E, D1 and D, against one year for lighter classes (reg.
    567(a)(2)). Reg. 567א (residents returning from abroad) makes no such split. It is unclear which
    rule an oleh falls under (see Problems). | sources: S2 only
  - F5 [applies_if] The foreign licence counts as valid in Israel only while the age rules for that
    class are met and the driver is not disqualified from holding an Israeli licence. | sources: S2
    (regs. 567(a)(1), 567(a)(1א), 567א)
- Agreement: F1 law + Kol Zchut + NBN. F2 NBN + law. F3 conflict. F4/F5 law only.
- Problems: the regulations do not name olim in reg. 567/567א. An oleh is an Israeli resident, so
  567א (one year, no heavy-class split) seems to apply, but this is my reading, not a source's.
  F4 should not be shown until checked against the gov.il conversion page (unfetchable).

### transport_convert_license: Convert your foreign driving licence to an Israeli one
- Category: transport
- Who it applies to: olim holding a valid foreign licence that was issued before aliyah, within 5
  years of aliyah (F1, F2). The ezrach oleh / katin chozer case is unclear (F3).
- Rule sketch: applies if `has_foreign_license` != none. Window: `arrival_date` to `arrival_date`
  + 5 years. Recommended to finish before `arrival_date` + 1 year (see
  transport_foreign_license_driving_window). Variant text by `foreign_license_years` (proposed):
  5+ = no test; 2-5 = control test; under 2 = theory + control test. Variant for
  `license_classes` (proposed) including heavy/professional classes (F12). If today >
  `arrival_date` + 5 years, show the "missed the window" text (F14).
- Facts:
  - F1 [applies_if] The licensing authority may give a holder of a valid foreign licence an Israeli
    licence of the matching class. For someone in Israel on an oleh visa or teudat oleh under the
    Law of Return, the application must be made within 5 years of aliyah. | value: 5 years from
    aliyah | sources: S2 (reg. 216(a)(1)(a)), S1, S6, S8
  - F2 [applies_if] The foreign licence must be valid, and it must have been issued before aliyah.
    NBN and the NBN event page say it must be a full licence, not a probationary, temporary or
    restricted one. | sources: S2 (reg. 216(a): "valid"), S6, S8 (issued before aliyah, full licence)
  - F3 [applies_if] Ezrach oleh / katin chozer / olim who lived in Israel before aliyah: NBN counts
    the 5 years from the date on the teudat oleh, teudat zakaut or the Ministry of Aliyah recognition
    letter. NBN says someone who lived in Israel for more than 5 years before aliyah cannot convert
    and must go through regular licensing (the event page says such a person "may not" qualify and
    should contact NBN). The regulation's oleh clause names only an oleh visa or teudat oleh. A
    separate clause covers an Israeli resident who was abroad 6+ consecutive months after getting
    the foreign licence (5 years from returning). | sources: S6, S8 (NBN only); S2 (reg.
    216(a)(1)(a)-(b))
  - F4 [applies_if] Age: the applicant must meet the minimum age for the class (regs. 188-190). For
    heavy and professional classes: C needs age 19, C+E 20, D1 21 (reg. 189). | sources: S2
  - F5 [steps] Holders of a full foreign licence for 5+ years, converting to class 1, A, A1, A2 or B,
    are exempt from the driving test. | value: 5 years | sources: S2 (reg. 216(ג1)), S1, S6, S8
  - F6 [steps] Under 5 years (for these classes): a control test (mivchan shlita), which is a short
    road test and not the full test. NBN: with 2 to 5 years of full licence before aliyah, only the
    control test. Kol Zchut just says an oleh with under 5 years needs a practical driving test.
    | sources: S2 (reg. 216(a)(4)(a): control test), S6, S8; S1 (less precise wording)
  - F7 [steps] Under 2 years of full licence before aliyah: NBN says the oleh takes the theory test
    and the control test, but does not need the 28 minimum lessons. Kol Zchut says someone with under
    2 years counts as a "new driver". | sources: S6, S8 (NBN, theory test); S1 (new-driver status).
    Single publisher for the theory-test requirement; not found in reg. 216 text.
  - F8 [steps] Anyone who fails the control test twice must pass the theory test and a full practical
    test like any other learner (Kol Zchut: but not the minimum number of lessons). | sources: S2
    (reg. 216(b)), S1, S6
  - F9 [steps] Order of steps: (1) online application form (it replaced the paper "tofes yarok"
    green form) with personal details, the licence class and a medical self-declaration; a doctor's
    letter is needed only for "yes" answers; an SMS gives the next step. (2) photo and eye test at an
    optometrist/photo station approved by the licensing authority (NBN: the Issta or Femi-Premium
    stations). (3) theory test only if required (F7); olim with 2+ years should ignore the automatic
    SMS inviting them to it. (4) in-person appointment at a licensing office that does conversions,
    booked on GoVisit. (5) for 2-5 years: the office approves, the oleh books the control test through
    a driving instructor and pays the test fee. (6) pay the licence fee; the temporary licence is not
    valid until it is paid. | sources: S6, S8 (NBN); S5 (online form, photo, eye test for any new
    licence, paper form no longer used); S1 (personal attendance at the booked branch, fee payment)
  - F10 [steps] Eye test for 5+ year holders: CONFLICT, see C2. Reg. 216(ג1)(1) exempts 5+ year holders
    of classes 1/A/A1/A2/B from the eye test. NBN says yes, an eye test is needed. Kol Zchut says the
    applicant "may" need one. | sources: S2 vs S6, S1
  - F11 [where] Conversions are done only at some licensing offices, by appointment only (GoVisit;
    NBN: choose Ministry of Transportation, then the foreign-licence conversion service for new
    immigrants). The lists differ between sources (C3). Kol Zchut: all classes at Holon, Mifratz
    Haifa, Tiberias, Afula, Netanya, Hadera, Ashkelon, Ashdod, Jerusalem Beit Clal and Jerusalem
    Talpiot; class B only at Rehovot, Petah Tikva and Ramat Gan. NBN also runs "Olim Al HaKvish"
    conversion days at its Jerusalem campus with the licensing office (next: 15.12.2026, full).
    | sources: S1, S6, S7, S8
  - F12 [applies_if/steps] Heavy and professional classes (C1, C, C+E, D1, D) never qualify for the
    no-test track. C1 needs the control test and a medical check. C, C+E, D1 and D need a medical
    check and the driving exams. Public-transport classes also need an approved course. Kol Zchut:
    the no-test exemption covers only classes 1, A, A1, A2 and B; anything else needs a test. NBN does
    not cover heavy classes beyond listing C1 in the form. | sources: S2 (reg. 216(a)(4)), S1
  - F13 [cost] Fees (from the regulation's fee table, amounts as of 1.4.2026): control test NIS 80
    each; practical test NIS 165; theory test NIS 57; licence fee depends on validity, e.g. NIS 269
    for 5 years, NIS 517 for 10 years, NIS 602 for over 10 years up to the age at which medical checks
    become required. NBN: cost depends on the driver's age, because the licence is valid until 70.
    Instructor's car for a test: at most NIS 229 (2026). Eye test at the optician: set by the
    provider, NBN says about NIS 50-80; the photo is free (Kol Zchut). Pay online, at self-service
    machines, at the post office, or by phone *5678. | sources: S2 (Tosefet 1 part A), S4 (165 and
    229, April 2026), S6, S5, S1. Stale figure: NBN gives the test fee as NIS 152 (see C4).
  - F14 [timing] Missing the 5-year window: NBN says the oleh must then pass the theory test (can be in
    English) and the full driving test. The regulation allows conversion only for an application made
    within 5 years of aliyah. | sources: S6 (NBN only for the consequence); S2 (the 5-year limit)
  - F15 [timing] After the office visit, NBN says the temporary licence is valid 6 months and the
    permanent card is mailed to the teudat zehut address within 2-3 months (call 08-994-9700 if
    nothing arrives after 3 months). Update your address with the Population Authority before
    paying. | sources: S6 only
  - F16 [steps] If the control test was taken in an automatic car, the licence is limited to
    automatic cars. Otherwise a general licence is issued. | sources: S6 only
- Agreement: F1 law + Kol Zchut + NBN. F2 law (valid) + NBN (issued before aliyah, full). F3 NBN
  only. F4 law only. F5 law + Kol Zchut + NBN. F6 law + NBN (Kol Zchut is vaguer). F7 NBN only. F8 law
  + Kol Zchut + NBN. F9 NBN + Kol Zchut. F10 conflict. F11 Kol Zchut + NBN, with different lists. F12
  law + Kol Zchut. F13 law + Kol Zchut for test fees. F14-F16 NBN only.
- Problems: C2 (eye test), C3 (branch lists), C4 (test fee). The theory test for under 2 years (F7)
  rests on NBN only. For ezrach oleh / katin chozer, F3 rests on NBN only; the regulation's wording
  may route them through the returning-resident clause instead. Which licence-fee period applies is
  not stated by any source. The official gov.il conversion page and the Ministry PDF on how
  conversion works could not be read.

### transport_imported_car_licensing: Licensing-office steps for a car you imported
- Category: transport
- Who it applies to: olim who imported a vehicle (`shipping` includes vehicle). The customs side is
  covered by the customs topic. This task covers only the Ministry of Transport steps.
- Rule sketch: applies if `shipping` contains vehicle; after the car is released from customs.
- Facts:
  - F1 [steps] Before customs releases the car, the Ministry of Transport requires approval from the
    manufacturer's official importer in Israel (or failing that, a licensed garage expert in that
    make) that it can service the car and supply original parts. | sources: S9 only
  - F2 [steps] After release, the Ministry's personal-import division invites the owner to a
    standardization check (identity of the car against documents, fit to Israeli standards).
    The invitation should arrive within 2 weeks, but the check may take up to 2 months; done only at
    the Haifa and Holon offices. | sources: S9 only
  - F3 [documents] For the check: invitation letter, teudat zehut, driving licence, temporary vehicle
    registration, customs release letter, bank-stamped receipt for the check fee. | sources: S9 only
  - F4 [steps] To drive before the check, get a temporary vehicle registration at the Ministry of
    Transport (bring driving licence, customs release letter, teudat zehut). It is usually valid 3
    months. | sources: S9 only
  - F5 [applies_if] Link to licensing: NBN says an oleh who buys a car with the oleh tax benefit in the
    first year without an Israeli licence must convert within that year or repay the tax reduction.
    The same page says the foreign licence must have been valid at least 3 months before aliyah for
    the benefit. | sources: S9 only (for the customs topic to confirm)
- Agreement: single source (NBN, page marked updated 30.12.2025).
- Problems: everything is single-source. The gov.il personal-import service page is unfetchable.
  The 3-month rule in F5 is not in reg. 216 (it is probably a customs rule, not a licensing rule;
  NBN's wording mixes the two).

## Documents
- Teudat oleh (or teudat zakaut): original plus a copy. | sources: S1 (original teudat oleh), S6,
  S8 (teudat oleh or zakaut, with copy)
- Teudat zehut: original plus a copy. | sources: S6, S8 (NBN only; Kol Zchut's oleh list omits it)
- Valid original foreign licence plus a copy of the front and back. | sources: S1, S6, S8
- Proof of 5 years (or the claimed period) of continuous full licence right before aliyah: dates
  on the current or old licences, or an original driving-history record from the issuing authority
  (e.g. a US state DMV) showing the original issue date, the current issue date and the expiry date.
  Several licences may be combined if they overlap with no gap. NBN advises getting the DMV record
  before aliyah. | sources: S6, S8 (NBN only)
- Translation of the licence if it is not in English, certified by a notary. | sources: S1 only
- Medical form signed by a doctor and an optometrist for applicants aged 75 or over. | sources:
  S6 only (the gov.il form PDF was archived but its text could not be extracted)
- For a test: an ID document, the test-fee receipt, and glasses or lenses if required. | sources: S4

## Questions needed
- `has_foreign_license`: single; options: none, yes_under_2_years, yes_2_to_5_years,
  yes_5_plus_years, not_sure. Count only the years of full licence held right before aliyah. Not
  sensitive. Needed by transport_foreign_license_driving_window and transport_convert_license (it
  decides no test, control test, or theory + control test).
- `license_classes`: multi; options: car (B), motorcycle (A/A1/A2), tractor (1), heavy_or_professional
  (C1/C/C+E/D1/D). Not sensitive. Needed by transport_convert_license (heavy classes always need a
  test, a medical check and maybe a course) and F4 of the driving-window task.
- `aliyah_basis` must distinguish ezrach oleh / katin chozer / olim who lived in Israel before aliyah,
  for transport_convert_license F3.
- `birth_year` → `age` is already asked; it is needed for the 75+ medical form and the heavy-class
  minimum ages.

## Conflicts
- C1: What restarts the one-year foreign-licence driving period. A: an absence of 6 full consecutive
  months abroad (S6, NBN, 2026-10-13). B: reg. 567א counts one year from the last entry, where an
  entry counts if 14 consecutive days abroad came before it (for residents abroad 1+ year in the
  prior 2 years); reg. 567 uses 3 consecutive months for non-residents (S2, rev. 2026-11-15).
  Law should win. The content should say "one year from your entry" and not promise a reset.
- C2: Eye test for 5+ year holders. A: exempt (S2, reg. 216(ג1)(1)). B: required (S6, NBN FAQ). C:
  "may be required" (S1, Kol Zchut 2025-08-06). Law wins on the legal duty. In practice, NBN and Kol
  Zchut describe the optician visit (photo + eye test) as part of the online process for every
  applicant, so the oleh probably still goes to the optician for the photo. The content should keep
  the optician step and not state the eye-test exemption until the gov.il page is read.
- C3: Which offices do conversions. Kol Zchut (S1): 10 all-class branches + Rehovot, Petah Tikva, Ramat
  Gan for class B only. NBN article (S6, 2026-10-13): 15 branches incl. Be'er Sheva, Beit Shemesh,
  Dimona, Eilat (not in Kol Zchut); Ramat Gan and Dimona mornings only. NBN branches page (S7,
  2026-05-19): adds Carmiel, Kiryat Shmona, Ramla, Hadera, Rehovot; omits Dimona; conversions are
  morning-only except the north branches and a Tuesday-afternoon slot at Talpiot. No source is law.
  Don't list branches in content; link the official branch list (gov.il, unfetchable) and GoVisit.
- C4: Test fee. NBN (S6): NIS 152 for the test (stage for 2-5 years, i.e. the control test). The
  regulation (S2, amounts as of 1.4.2026): control test NIS 80; full practical test NIS 165; Kol Zchut
  (S4, April 2026) agrees on 165 for the practical test. NBN's 152 looks like an older practical-test
  fee. Law wins: NIS 80 for the control test, NIS 165 for a full test (2026 figures).
- C5 (stale, not a live conflict): the Jewish Agency's archived page and older guides gave a 3-year
  conversion window (seen only in search snippets; the page now returns 404, so it is not a fact
  here). NBN's FAQ confirms the change from 3 to 5 years, and the regulation says 5.

## Hebrew vs English
- Kol Zchut conversion page: Hebrew only (no English content since 2023). NBN (English) adds
  details Kol Zchut lacks (2-year threshold for the theory test, proof of driving history, delivery,
  automatic-only restriction) but differs from the Hebrew law on the reset rule (C1), the eye test
  (C2) and the test fee (C4).
- gov.il convert_driving_license exists in Hebrew and English (/he/ and /en/); neither could be fetched.
- NBN's "Tofes Yarok online" FAQ link points to gov.il apply_for_new_driver_drivers_license (the
  new-licence service), while the step text links the govforms RishumTheory form; both are current
  per Kol Zchut S5.
- NBN links to an aliyahpedia URL for the conversion article
  (/aliyahpedia/government-services/drivers-license-cars/converting-foreign-drivers-license/); the
  live page is under /life-in-israel/government-services/ (not checked whether the old URL redirects).

## Unfetchable / dead
- https://www.gov.il/he/service/convert_driving_license (and /en/) — gov.il HTML, not fetched per
  the rules. The official conversion service page; would upgrade transport_convert_license (C2 eye
  test, documents, fees, branch list) and transport_foreign_license_driving_window (C1, heavy classes).
- https://www.gov.il/BlobFolder/legalinfo/1961/he/נוסח סופי לאופן המרת רישיון נהיגה ממדינת חוץ.pdf —
  gov.il PDF (Ministry text on how foreign licences are converted); no web.archive.org snapshot.
  Would upgrade transport_convert_license (procedure-level source for F6, F7, F10).
- https://www.gov.il/he/service/apply_for_new_driver_drivers_license (and /en/) — the online
  application / tofes yarok service; would upgrade transport_convert_license F9.
- https://www.gov.il/en/service/drivers_license_photo_stations — approved optician list;
  transport_convert_license F9.
- https://www.gov.il/he/government-service-branches/?officeId=48eaee91-0c97-4ef3-b364-50ae52e3b56f
  — official licensing-office branch list; transport_convert_license F11 / C3.
- https://www.gov.il/he/Departments/faq/qa-new-driver-license — Ministry Q&A on new licences;
  transport_convert_license.
- https://www.gov.il/he/Departments/General/table-ranks and
  https://www.gov.il/he/departments/guides/driving_licence_categories — licence classes;
  transport_convert_license F12.
- https://www.gov.il/en/service/application-for-vehicles-personal-import — personal vehicle import
  (Ministry of Transport); would upgrade transport_imported_car_licensing (all facts single-source).
- https://www.gov.il/BlobFolder/service/driving_license_renewal/he/MedicinalExaminationPrati.pdf.pdf
  — archived copy fetched (snapshot 2026-03-13), but its Hebrew text could not be extracted. It is
  the 75+ medical form. Not used as a source.
- https://help.easyaliyah.com/en/article/converting-your-foreign-drivers-license-to-an-israeli-license-complete-guide-2l79v3
  — connection failed; no archive snapshot from 2025 on. Would have been a second organization
  source for transport_convert_license.
- https://archive.jewishagency.org/now-youre-here/program/8591 — 404 (dead). Latest archive snapshot
  is from 2022 (older than 12 months, not used). It held the old 3-year rule (C5).
- Kol Zchut pages "נהג_חדש" and "יבוא_אישי_של_רכב_לעולים_חדשים" — 404 (no such pages; found
  via guessing, not linked). Nevo was not used.

## Sources
- S1: https://www.kolzchut.org.il/he/המרת_רישיון_נהיגה_זר_לרישיון_נהיגה_ישראלי | המרת רישיון נהיגה זר לרישיון נהיגה ישראלי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-06 | fetched: 2026-12-09 | translation: none | notes: cites Takanot HaTaavura reg. 216; somewhat older than the NBN pages; wording "practical test" for under 5 years is less precise than the regulation.
- S2: https://he.wikisource.org/wiki/תקנות_התעבורה (regs. 170, 176-189, 216, 219, 562, 567, 567א, 567ב, Tosefet 1 part A, Tosefet 12) | תקנות התעבורה, התשכ"א–1961 | publisher: gov_transport | kind: law | lang: he | last_updated: 2026-11-15 (page revision); fee table marked as updated to 1.4.2026 | fetched: 2026-12-09 | translation: none | notes: regulation text as transcribed on Wikisource (not the official Reshumot); Tosefet 12 (countries with conversion treaties) has no list in the transcription.
- S3: https://www.kolzchut.org.il/he/התאמות_בבחינת_התיאוריה_של_משרד_הרישוי | התאמות בבחינת התיאוריה של משרד הרישוי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-02-24 | fetched: 2026-12-09 | translation: none | notes: theory test can be taken in Arabic, Russian, Amharic, English, French or Spanish (ask on arrival); valid 5 years. Supports the "theory test in English" point in F7/F14.
- S4: https://www.kolzchut.org.il/he/מבחן_נהיגה_מעשי_(טסט)_לרכב_פרטי | מבחן נהיגה מעשי (טסט) לרכב פרטי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-04-14 | fetched: 2026-12-09 | translation: none | notes: test fee NIS 165 (April 2026), instructor car max NIS 229 (2026).
- S5: https://www.kolzchut.org.il/he/אישור_להוצאת_רישיון_נהיגה | אישור להוצאת רישיון נהיגה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-02 | fetched: 2026-12-09 | translation: none | notes: general new-licence flow (online form, photo free, eye test paid, paper green form no longer used); not oleh-specific.
- S6: https://www.nbn.org.il/life-in-israel/government-services/converting-your-foreign-drivers-license/ | Converting your Foreign Driver's License | publisher: nbn | kind: organization | lang: en | last_updated: 2026-10-13 (dateModified) | fetched: 2026-12-09 | translation: none | notes: most detailed practical guide; NIS 152 test fee looks stale; reset rule differs from the regulation.
- S7: https://www.nbn.org.il/life-in-israel/government-services/government-office-locations/misrad-harishui-branches/ | Misrad Harishui Branches | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-19 | fetched: 2026-12-09 | translation: none | notes: branch list differs from S6 (same publisher) and S1.
- S8: https://www.nbn.org.il/olim-al-hakvish/ | Olim Al HaKvish – Driver's License Conversion Made Simple | publisher: nbn | kind: organization | lang: en | last_updated: 2026-12-03 | fetched: 2026-12-09 | translation: none | notes: eligibility tiers 0-2 / 2-5 / 5+ years; document list; same publisher as S6.
- S9: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/importing-a-vehicle/ | Importing a Vehicle | publisher: nbn | kind: organization | lang: en | last_updated: page says 2025-12-30 (dateModified 2026-05-09) | fetched: 2026-12-09 | translation: none | notes: only source for the vehicle licensing steps; mixes customs and licensing rules.
