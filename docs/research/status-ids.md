# Status categories and identity documents

Fetched 2026-12-09. Researcher: status-ids topic agent.

## Summary
An oleh's legal path depends on their status: an oleh under the Law of Return (a Jew, or a child, grandchild or
spouse covered by section 4A) gets citizenship on the day of aliyah. An Israeli citizen born abroad (ezrach oleh) or a
returning minor (katin chozer) is already a citizen, and the Ministry of Aliyah and Integration only decides which
benefits they get. Returning residents are out of scope for v1 and are noted only as future work. An A/1 temporary resident is not a citizen yet.
After arrival, everyone 16 or older must get a biometric Teudat Zehut. The temporary card from the airport lasts
3 months, and the first biometric card is free. Registry details, including the address, must be reported within
30 days, and later changes also within 30 days. For the first 3 months a new oleh may travel on the foreign
passport with an exit approval. After that the oleh needs an Israeli travel document: in the first year only a
5-year teudat maavar, and later a passport depending on time spent in Israel (60% / 36-of-60-months rules). An adult
oleh under the Law of Return may, within 3 months, declare that they do not want Israeli citizenship (ARLI).

## Task candidates

### status_categories (reference for the `aliyah_basis` options, not a task)
- Category: id-docs
- Facts:
  - F1 [applies_if] Every Jew may make aliyah. Aliyah is done with an oleh visa (abroad) or an oleh certificate (Teudat Oleh in the legal sense), which a Jew already in Israel can receive after stating they want to settle. The Interior Minister may refuse someone who acts against the Jewish people, endangers public health or security, or has a dangerous criminal past | value: sections 1–3 Law of Return | sources: S1, S37, S38
  - F2 [applies_if] "Jew" means someone born to a Jewish mother or converted, who is not a member of another religion | value: s.4B | sources: S1, S37, S38
  - F3 [applies_if] The rights of a Jew under the Law of Return, and of an oleh under the Citizenship Law and other laws, also belong to a Jew's child and grandchild, the spouse of a Jew, and the spouse of a Jew's child or grandchild. This does not cover someone who was Jewish and voluntarily changed religion. It does not matter whether the Jew is alive or made aliyah | value: s.4A | sources: S1, S37, S38 (JA adds widows/widowers, see Conflicts)
  - F4 [applies_if] An oleh under the Law of Return becomes a citizen "by return" from the day of aliyah, or from the day the oleh certificate is given if received in Israel | value: Citizenship Law s.2(a),(b)(2),(b)(4) | sources: S2, S6
  - F5 [applies_if] A person born abroad is a citizen by birth if a parent was an Israeli citizen at the time (by return, residence, naturalization, birth in Israel or adoption) | value: Citizenship Law s.4(a)(2) | sources: S2, S26, S24
  - F6 [applies_if] Ezrach oleh (EO, "citizen oleh"): an Israeli citizen born abroad to a parent who was an Israeli citizen at the birth, who has not yet established aliyah status. Such a person comes in under the Citizenship Law, not the Law of Return, and needs no aliyah visa. The child of an EO born abroad is generally an ordinary oleh chadash. If the person never held a Teudat Zehut, benefits are generally judged like an oleh chadash | value: definition | sources: S26, S24 (citizenship basis: S2)
  - F7 [applies_if] Katin chozer (KC, "returning minor"): an Israeli citizen (born in Israel to an Israeli parent, or made aliyah with a parent before 14, or born in Israel to an A/1 parent) who left Israel with at least one parent before age 14, and generally returns after age 17. The status is given by the Ministry of Aliyah (Misrad HaKlita). Sub-statuses: Gorer Zakaut (eligibility through parents, e.g. when the family left within the first year after aliyah) and KC from date of enlistment (KCMG): the family was abroad at least 10 years, the child at least 4, and the child enlists within a year of return | value: ages 14 / 17 | sources: S25, S24, S28 (NBN only)
  - F8 [applies_if] (Out of scope for v1; recorded for future work) Toshav chozer (returning resident), for Ministry of Aliyah assistance: an Israeli citizen aged 17+ (18+ for customs help) who lived abroad at least 2 years (3 for scientists and business entrepreneurs). They must have visited Israel no more than 4 months in each year away, and must not have been abroad on state or national-institution service (shlichut) unless 5 years have passed since it ended. Assistance lasts 24 months from the return, and customs assistance 9 months. Bituach Leumi recognizes returning-resident status separately | value: 17 / 2 yrs / 4 months / 24 months | sources: S17, S16 (MOIA definition page itself unfetchable)
  - F9 [applies_if] A/1 temporary resident ("potential oleh"): a person entitled to an oleh visa or certificate who wants to stay in Israel to explore settling. The total of all extensions is capped at 5 years | value: reg. 6(a), max 5 years | sources: S3, S18, S27
  - F10 [applies_if] An A/1 holder is not a citizen, can live and work legally, gets an A/1 Teudat Zehut, and cannot get an Israeli passport or travel document. Since the early 1990s A/1 holders do not get aliyah benefits while on A/1. A former A/1 holder who later makes aliyah is now assessed under the standard 12-year previous-stay rules, without a special committee | value: — | sources: S27, S28, S18 (benefits rules: NBN only)
  - F11 [applies_if] Mishpachat olim: one spouse is oleh chadash, KC or EO and the other is a toshav chozer, with at least one minor child born abroad before the eligible parent got status, who makes aliyah with the family. The family gets oleh family benefits. The returning spouse keeps returning-resident individual benefits | value: — | sources: S33, S24 (NBN only)
  - F12 [applies_if] Other A-type temporary statuses (not olim): A/2 student, A/3 clergy, A/4 spouse/minor child of A/2 or A/3, A/5 general (including foreign spouses of citizens/permanent residents) | value: reg. 6(b)–(e) | sources: S3, S18
  - F13 [applies_if] Status (and benefits) are decided by the Jewish Agency and the Ministry of Interior (citizenship) and Misrad HaKlita (benefits). The two can differ: someone can be an EO for citizenship but a KC for benefits | value: — | sources: S24, S26, S25
  - F14 [applies_if] Previous stays in Israel: Misrad HaKlita now reviews the 12 years before status. Under 3 years there means full eligibility, 3–5 years limited, over 5 years possibly not eligible. Up to 122 days per calendar year are ignored, and approved study is ignored up to 4 years total. Sal klita has a separate rule: under 2 years in Israel in the 3 years before aliyah | value: 12 / 3 / 5 yrs; 122 days | sources: S25, S26, S27, S28, S33 (NBN only)
  - F15 [applies_if] Ben oleh: an adult child aged 18+ who makes aliyah with the parents, or within a year of them, gets their own Teudat Oleh and benefits. The age threshold was earlier 21 | value: 18 (was 21) | sources: S28 (NBN only)
- Agreement: F1–F4 law plus NBN/JA. F5 law plus NBN. F6, F7, F11, F14, F15 NBN only (the MOIA definitions page could not be fetched). F8 Kol Zchut only, which quotes MOIA. F9 law, Kol Zchut and NBN. F12 law and Kol Zchut.
- Problems: the category definitions on the MOIA side (KC, EO, gorer zakaut, KCMG, ben oleh) rest on NBN alone. The official page gov.il/he/Departments/Guides/eligibility_for_assistance_definitions could not be fetched. "Oleh b'sheinit" (second-time oleh) is mentioned by NBN (S31) but not defined in any fetched page.

### receive_arrival_documents: Collect your oleh documents on arrival
- Category: id-docs
- Who it applies to: olim arriving on an aliyah flight. EO/KC/former A/1 get different documents (F2).
- Rule sketch: `aliyah_basis` in [oleh, ezrach_oleh, katin_chozer]; timing = arrival_date; not for `aliyah_from_within_israel` (proposed).
- Facts:
  - F1 [steps] On arrival a new oleh receives a Teudat Oleh (benefits booklet) from Misrad HaKlita, a temporary Teudat Zehut with a sefach (address and family ID numbers) valid 3 months, a health-fund registration form, the first sal klita payment if eligible, and a bank-account form | value: temporary TZ valid 3 months | sources: S31, S29, S13
  - F2 [applies_if] EO and KC receive a Teudat Zakaut instead of a Teudat Oleh, at the airport or at Misrad HaKlita. EO, KC and former A/1 do not get a temporary TZ at the airport. NBN's KC guide says KCs on NBN group/charter flights do get one. Former A/1 and "oleh b'sheinit" get no Teudat Oleh, sal klita, bank form or health registration at the airport | value: — | sources: S31, S32, S36 (NBN only; KZ confirms only that airport-registered olim get a 3-month temporary TZ, S13)
  - F3 [where] Olim who arrived in groups without an airport temporary TZ book a Population Authority appointment to get the temporary TZ and register for the biometric one | value: — | sources: S13
- Agreement: F1 NBN and Kol Zchut agree on the 3-month temporary TZ. The other F1 items and F2 are NBN only.
- Problems: the term "Teudat Oleh" has two meanings: the legal oleh certificate under Law of Return s.3 (S1), and the Misrad HaKlita benefits booklet (S32). Content should not mix them.

### change_status_in_israel: Make aliyah from within Israel (status change)
- Category: id-docs
- Who it applies to: people eligible under the Law of Return who are already in Israel (tourists, A/1, A/2 program participants).
- Rule sketch: proposed `aliyah_from_within_israel` = true and `aliyah_basis` in [oleh, former_a1].
- Facts:
  - F1 [where] Aliyah from within Israel is filed directly with the Population and Immigration Authority. Aliyah from abroad goes through the Jewish Agency. The documents are the same | value: — | sources: S39 (JA he), S27
  - F2 [steps] An oleh certificate can be given in Israel to a Jew who came and then expressed a wish to settle. Citizenship by return starts from the date of the certificate | value: — | sources: S1, S2
  - F3 [where] Former A/1 holders book with the Population Authority visa department (not through the regular GoVisit queue) to reactivate the ID number and get a TZ. They then go to Misrad HaKlita. Health insurance is not free for them: they file BTL forms 625/628 to restore residency | value: — | sources: S28, S29, S31 (NBN only)
  - F4 [documents] Original birth certificate (with both parents' names), valid passport, proof of Judaism, civil marriage/divorce/death certificates, and a background check (US citizens over 14: FBI). Foreign documents need an apostille | value: — | sources: S27, S38, S39
- Agreement: F1 JA and NBN. F2 law. F3 NBN only. F4 NBN and JA (two organizations).
- Problems: the PIBA status-change service page and its procedure ("בקשה לשינוי מעמד מתייר לעולה", listed in S8) could not be fetched. Fees are unknown.

### biometric_teudat_zehut: Get your biometric Teudat Zehut
- Category: id-docs
- Who it applies to: every oleh/returning citizen aged 16+. Children under 16 may apply with parental consent.
- Rule sketch: `age` >= 16, plus a child task when a child's age is >= 16. Deadline: before the temporary TZ runs out (arrival_date + 3 months).
- Facts:
  - F1 [applies_if] A resident in Israel aged 16+ must obtain a Teudat Zehut. Under 16 it is optional, with a representative's consent | value: 16 | sources: S4 (s.24), S12, S29
  - F2 [applies_if] Eligible: citizens (including holders of an oleh visa or oleh certificate) or permanent residents whose centre of life is in Israel | value: — | sources: S12, S13
  - F3 [timing] Olim registered at the airport get a temporary TZ valid 3 months and must apply for the biometric card within that period. NBN advises booking right after aliyah | value: within 3 months of arrival (deadline set by the temporary card's validity) | sources: S13, S29, S31
  - F4 [steps] Book an appointment at any Population Authority bureau (GoVisit or *3450). Each applicant attends in person. Face photo and 2 fingerprints are taken; storing fingerprints in the database is optional. Sign warning form MR42. The card is couriered to the registered address and handed over with a delivery code | value: — | sources: S13, S29, S19
  - F5 [documents] For new olim: foreign passport, birth certificate, documents proving Law of Return eligibility, marriage/divorce/widowhood certificate or a personal declaration, the oleh registration questionnaire and a religion/nationality declaration form. NBN adds apostilles, background checks (EO/KC exempt), the temporary TZ, airport paperwork, and copies plus 2 photos if no temporary TZ | value: — | sources: S13, S29, S31
  - F6 [cost] The first card is free. Replacing a lost, stolen or damaged card costs 145 NIS (January 2026) | value: 0 / 145 NIS | sources: S12, S13, S31
  - F7 [validity] Valid 10 years whether or not fingerprints are stored (since 2022-07-01) | value: 10 years | sources: S13
  - F8 [where] Those with an existing ID number (EO, KC, returning resident) can book online from abroad before arrival. An Israeli phone number is needed to book | value: — | sources: S29, S30 (NBN only)
  - F9 [applies_if] An Israeli citizen whose centre of life is abroad is not entitled to a TZ | value: — | sources: S12
- Agreement: F1 law, Kol Zchut and NBN. F3 Kol Zchut and NBN. F4 Kol Zchut and NBN. F5 Kol Zchut and NBN differ in detail but don't contradict each other. F6 Kol Zchut and NBN. F7 single source (KZ). F8 NBN only.
- Problems: NBN S29 describes delivery in two incompatible ways (see Conflicts C6). Procedure 2.18.0002 "first TZ for new olim" (24.1.2017, listed in S8) was not fetched.

### child_teudat_zehut_at_16: Child turns 16: first Teudat Zehut
- Category: family
- Who it applies to: children of olim, as they reach 16.
- Rule sketch: any `children_ages` item >= 16 (and < 18 at arrival, or reaching 16 later).
- Facts:
  - F1 [applies_if] ID becomes mandatory at 16 | value: 16 | sources: S4, S12
  - F2 [documents] For a first TZ the minor shows a parent's TZ (in which the minor is listed) or the minor's valid Israeli passport. A parent must attend if the minor agrees to fingerprint storage | value: — | sources: S13
  - F3 [steps] NBN says a 16–17-year-old attends with one parent if the parents are married, or both if not | value: — | sources: S29 (NBN; differs from KZ, which requires a parent only for fingerprint consent)
- Agreement: F1 law and Kol Zchut. F2 Kol Zchut only. F3 NBN only, and it partly conflicts with F2.
- Problems: unclear which parent-attendance rule applies; procedure 2.18.0001 (first TZ) was not fetched.

### arli_citizenship_declaration: Decide within 3 months whether to decline Israeli citizenship (ARLI)
- Category: id-docs
- Who it applies to: adult olim under the Law of Return who held a foreign citizenship on aliyah day. Not EO/KC, who are already citizens.
- Rule sketch: `aliyah_basis` = oleh and `age` >= 18. Window is arrival_date to +3 months. Only shown when the proposed `foreign_citizenship_at_risk` is true (sensitive).
- Facts:
  - F1 [applies_if] An adult who was a foreign citizen on the eve of aliyah may, on that day or within 3 months while still a foreign citizen, declare that they do not want to be an Israeli citizen. Parents can include a minor who came with them. The minister may accept a declaration up to 3 more months late for reasons beyond the person's control | value: 3 months (+3 exceptional) | sources: S2 (s.2(c)(2),(3),(f)), S6
  - F2 [applies_if] A child included in the parents' declaration may cancel it between ages 18 and 22, or within a year after regular army service, whichever is later | value: 18–22 | sources: S2 (s.2(d))
  - F3 [timing] An adult may instead waive the right to declare, in writing. Officials then advise the oleh to consult their community body or a lawyer on how Israeli citizenship affects the former citizenship | value: — | sources: S2 (s.2(c)(2)), S6 (4.5.1–4.5.3)
  - F4 [steps] Someone who declared ARLI is not a citizen and cannot get an Israeli passport. They may travel on the foreign passport or get a 5-year Israeli laissez-passer for foreigners | value: 5 years | sources: S6 (4.6), S30
- Agreement: F1 law and PIBA procedure. F2, F3 law and procedure. F4 procedure and NBN.
- Problems: sensitive topic; the separate ARLI procedures (4.1.0001, 4.1.0006, listed in S8) were not fetched.

### travel_first_three_months: Travelling in the first 3 months: exit approval for the foreign passport
- Category: id-docs
- Who it applies to: new olim under the Law of Return who travel before they can get an Israeli document.
- Rule sketch: `aliyah_basis` = oleh; window arrival_date to +3 months (see conflict C1).
- Facts:
  - F1 [applies_if] Israeli citizens must enter and leave on an Israeli passport or laissez-passer. The minister may allow others in special circumstances | value: Passports Law s.2A | sources: S5, S30
  - F2 [timing] Because an oleh may still make the ARLI declaration in the first 3 months, the minister exempted them from carrying an Israeli document. They travel on the foreign passport with an exit approval from the Population Authority bureau, or approval by border control. The approval can be reused until 110 days from aliyah | value: 3 months / 110 days | sources: S6 (4.4), S38, S39, S10
  - F3 [timing] After 3 months the oleh must travel on an Israeli document | value: 3 months | sources: S6 (4.4.6), S10, S39
  - F4 [where] No appointment is needed for the exit approval at the local Population Authority bureau | value: — | sources: S30
  - F5 [timing] Temporary relief (NBN only): Israeli citizens without a valid Israeli passport may travel on a valid foreign passport without an exit approval, through 2026-12-31 (passport page) or 2026-09-30 (first-steps page) | value: conflicting end dates | sources: S30, S31
- Agreement: F2/F3 procedure, Kol Zchut and JA. F5 NBN only and internally inconsistent.
- Problems: see C1, C2.

### teudat_maavar_first: Apply for your first Israeli travel document (teudat maavar)
- Category: id-docs
- Who it applies to: new olim under the Law of Return, from 3 months after aliyah. In the first year the only document available is a teudat maavar.
- Rule sketch: `aliyah_basis` = oleh; earliest arrival_date + 3 months (recommended if travel is planned); for adults and minors alike.
- Facts:
  - F1 [timing] In the first year after aliyah an oleh is not entitled to a passport but gets a teudat maavar (laissez-passer in place of a passport) valid 5 years | value: 5 years | sources: S6 (1.5.1, 4.7.1), S10, S30
  - F2 [timing] NBN: apply 90 days or 3 full months after aliyah, whichever is longer, and book no earlier than that | value: 90 days / 3 months | sources: S30, S31, S32
  - F3 [applies_if] The rules apply to minors and adults alike | value: — | sources: S6 (1.8), S30
  - F4 [steps] Book at the Population Authority (GoVisit), each person attends in person, pay the fee with an Israeli credit card (online is cheaper). The document is delivered to a pickup point near the registered address, about 4–6 weeks according to NBN. KZ says passports are issued within about 6 weeks | value: — | sources: S30, S19, S10
  - F5 [cost] The fee table is on the PIBA fees page (unfetchable). KZ gives passport fees for 2026 (adult first passport: 185 NIS online Nov–Feb, 290 online Mar–Oct, 315 at the bureau; minors 110/145/165) but not the teudat maavar fee | value: teudat maavar fee unknown | sources: S19
  - F6 [history] A 2017 amendment that let olim get a passport in their first year was cancelled on 2023-07-10. The procedure restores the earlier rule. Kol Zchut removed its page on the old prohibition in March 2026 | value: — | sources: S6 (1.3), S11, S5 (s.6(b) repealed)
- Agreement: F1 procedure, Kol Zchut and NBN. F2 NBN only, but consistent with the procedure's 3 months. F4 NBN and Kol Zchut. F5 single source.
- Problems: the teudat maavar fee is missing; the NBN temporary-passport prices (825/415 NIS) look stale (see Problems in Conflicts).

### israeli_passport_after_first_year: Get an Israeli passport (from 1 year after aliyah)
- Category: id-docs
- Who it applies to: olim from 1 year after aliyah, depending on time spent in Israel.
- Rule sketch: `aliyah_basis` = oleh; arrival_date + 1 year; validity depends on presence (proposed question about time abroad, optional).
- Facts:
  - F1 [applies_if] From 1 to 5 years after aliyah: a 5-year passport if the oleh was in Israel at least 60% of the time since aliyah. Otherwise a 5-year teudat maavar. If not settled overall but in Israel 60% of the year before applying, a 5-year passport, re-checked later | value: 60% | sources: S6 (1.7.2, 1.7.4, 4.8), S10
  - F2 [applies_if] After 5 years: in Israel 36 of 60 months gives a 10-year passport and no future re-checks. Otherwise a 5-year teudat maavar, or a 5-year passport if 60% of the last year was in Israel | value: 36/60 months; 10 years | sources: S6 (1.7.3, 4.9), S10, S30
  - F3 [applies_if] Exception: an oleh who came with spouse and minor children (Israeli citizens living in Israel) but works abroad can get a 5-year passport | value: — | sources: S6 (1.7.5), S10
  - F4 [applies_if] An oleh may choose a teudat maavar instead of a passport | value: — | sources: S6 (4.8.4)
  - F5 [validity] Ordinary passports last 10 years, minors under 16 get 5 years (since 2023-07-18, a minor over 16 gets 10) | value: — | sources: S19, S5
- Agreement: F1, F2 procedure, Kol Zchut and NBN (NBN differs on details: C3, C4). F3 procedure and Kol Zchut. F4 single source (procedure). F5 Kol Zchut and law.
- Problems: see C3, C4.

### report_registry_details_and_address: Make sure your Population Registry details and address are correct
- Category: id-docs
- Who it applies to: all residents. For new olim the initial registration usually happens at the airport or the first TZ appointment.
- Rule sketch: everyone; deadline arrival_date + 30 days (initial details), then within 30 days of any move.
- Facts:
  - F1 [timing] Every resident must report their registry details (including the address and the details of minors in their care) within 30 days of first entering Israel or becoming a resident | value: 30 days (legal duty) | sources: S4 (s.5)
  - F2 [timing] Any later change in registry details, including a new address, must be reported within 30 days | value: 30 days (legal duty) | sources: S4 (s.17), S20
  - F3 [steps] Change address online in the personal government area (my.gov.il) after registering. Biometric-TZ holders can also use self-service stations. Otherwise go to a bureau (no appointment) with form MR5 and the sefach, or post it to the national service centre. A new sefach comes within 5 business days | value: 5 business days | sources: S14
  - F4 [applies_if] Personal attendance or proof is required in some cases: a second address change within 12 months, moving to a small locality before local elections, to a kibbutz/moshav/communal settlement, or to Eilat, and changing a child's address when the parents are not married | value: 12 months | sources: S14, S4 (s.19C(b))
  - F5 [applies_if] Only a permanent address can be registered (not dorms or yeshivot). Children under 18 are changed by the parents | value: — | sources: S14
  - F6 [applies_if] Once an address is updated, letters sent 50+ days later by local authorities, the Tax Authority, Bituach Leumi or the licensing authority to a different address are presumed not delivered | value: 50 days | sources: S15
  - F7 [cost] No fee mentioned for address changes | value: none stated | sources: S14
- Agreement: F1 law only. F2 law and Kol Zchut. F3–F5 Kol Zchut (F4 partly backed by law). F6 Kol Zchut citing the law.
- Problems: the PIBA address procedure 2.13.0001 (Kol Zchut cites the 20.12.2025 version) is an HTML page and could not be fetched.

### register_foreign_marriage: Register a marriage that took place abroad
- Category: family
- Who it applies to: Israeli citizens (in v1 scope: EO, KC) married abroad whose marriage is not yet in the registry. For new olim under the Law of Return, the marital certificates are presented at registration (receive_arrival_documents/biometric TZ).
- Rule sketch: `has_partner` and `aliyah_basis` in [ezrach_oleh, katin_chozer] and proposed `married_abroad_unregistered`.
- Facts:
  - F1 [timing] Citizens/residents must report a marriage within 30 days. Not reporting is an offence | value: 30 days | sources: S20, S4 (s.17)
  - F2 [steps] Go to the local Population Authority bureau with form MR6. Both spouses attend if both are Israeli, only the Israeli spouse if the other is foreign. A new sefach is issued | value: — | sources: S20, S35
  - F3 [documents] Both TZs and Israeli passports, and the original marriage certificate from the civil authority with an apostille (or Israeli consulate verification), plus a notarized Hebrew translation unless the certificate is in Hebrew or Arabic. Short English certificates may be accepted. A foreign spouse may need proof of previous personal status | value: — | sources: S20, S7, S35
  - F4 [cost] Free. A surname change within 6 months of the marriage is free | value: 0 NIS | sources: S20, S7
  - F5 [steps] A foreign spouse who wants status follows the procedure for foreign spouses of citizens (5.2.0008), which is separate | value: — | sources: S20
  - F6 [applies_if] Couples with only an Orthodox ketuba can seek marriage approval at the rabbinical court (fee 274 NIS per NBN, page from 2023) | value: 274 NIS | sources: S35 (NBN only, possibly stale)
- Agreement: F1 Kol Zchut and law. F2 Kol Zchut and NBN. F3 Kol Zchut, PIBA procedure and NBN. F4 Kol Zchut and procedure. F6 single source.
- Problems: the rabbinical court fee is from a 2023 page.

### register_child_born_abroad: Register a child born abroad to an Israeli citizen
- Category: family
- Who it applies to: Israeli-citizen parents (in v1 scope: EO, KC, or olim who later have a child abroad) whose child is not registered.
- Rule sketch: `aliyah_basis` in [ezrach_oleh, katin_chozer] and `children` not empty and proposed `children_born_abroad_unregistered`.
- Facts:
  - F1 [timing] A resident whose child is born abroad must report it within 30 days, at an Israeli mission abroad or in Israel | value: 30 days | sources: S4 (s.11), S21, S34
  - F2 [documents] Parents' passports/TZs, hospital confirmation of birth, and the original, authenticated birth certificate. Translation is needed unless it is in Hebrew, English or Arabic. Both parents attend | value: — | sources: S21
  - F3 [cost] Free | value: 0 | sources: S21
  - F4 [applies_if] An EO adult who was never registered must get an Israeli passport (through the consulate with the Israeli parent's consent) before the Jewish Agency approves aliyah. NBN lists a consular fee of $38 | value: $38 | sources: S34 (NBN only)
- Agreement: F1 law, Kol Zchut and NBN. F2, F3 Kol Zchut only. F4 NBN only.
- Problems: the consular fee is a single source.

### Future work (out of scope for v1): returning residents (toshav chozer)
No task candidates, per the content owner's C1 decision. How they differ from olim, as recorded in this run:
- Status comes from two bodies. Misrad HaKlita sets it for assistance, with online pre-registration up to 6 months before return (1 year for scientists) and the final decision at the local office after arrival (S16, S17). Bituach Leumi sets residency separately, online in the 30 days before return or with questionnaire 628 after it (S16, S31, S28).
- Definition (age 17+, 2+ years abroad, limited visits) and the 24-month assistance window are in status_categories F8 (S17).
- A shortened MOIA track applies to those abroad 5+ years or eligible for an EO/KC certificate (S16). NBN says benefits can be claimed up to 15 months after status (S40, single source).
- Already citizens, so the ID/passport tasks for olim (temporary TZ, teudat maavar, ARLI) don't apply in the same form. A returning resident who is a partner in a mishpachat olim matters only through `partner_aliyah_basis`.

## Documents
- Oleh visa / oleh certificate (legal): an oleh visa is issued abroad; an oleh certificate can be given in Israel (Law of Return s.2–3). Citizenship starts from aliyah or from the certificate date (S1, S2).
- Teudat Oleh / Teudat Zakaut (Misrad HaKlita benefits booklet): issued at the airport or at a MOIA office. Teudat Zakaut is for EO/KC (S31, S32; NBN only).
- Temporary Teudat Zehut: from the airport, valid 3 months, free (S13, S29, S31).
- Biometric Teudat Zehut with sefach: at a Population Authority bureau by appointment, first card free, 10 years (S12, S13).
- Teudat maavar (laissez-passer in place of a passport): 5 years, first year only option (S6, S10).
- Israeli passport: 1+ year after aliyah, 5 or 10 years depending on presence (S6, S10, S30).
- Exit approval (ishur yetzia) for the foreign passport: first 3 months; reusable until 110 days (S6).
- Supporting foreign documents (for TZ, status change, marriage registration): birth certificate showing parents' names, marriage/divorce/death certificates, proof of Judaism, police background checks. Apostille (or Israeli consulate authentication where there's no apostille) is required. A notarized Hebrew translation is needed for marriage certificates not in Hebrew/Arabic (S20, S7, S27, S29, S38). Birth certificates for consular registration need translation unless in Hebrew/English/Arabic (S21).

## Questions needed
- `aliyah_basis` (single, sensitive: no). Proposed v1 options from sources: `oleh` (Law of Return, incl. s.4A family members), `ezrach_oleh`, `katin_chozer`, `former_a1` (oleh after an A/1 period), `other_not_sure`. Out of scope for v1, possibly listed as "not covered yet": `returning_resident`, and `a1_temporary_resident` (not yet an oleh). Needed by nearly every task above. Split `oleh` into `oleh_jewish` / `oleh_family_member` only if another topic finds a rule difference (none found here).
- `partner_aliyah_basis` (single; options `oleh`, `ezrach_oleh`, `katin_chozer`, `israeli_returning_resident`, `israeli_citizen_resident`, `not_eligible`, `not_sure`; sensitive: mild). Needed for mishpachat olim, foreign-spouse status, and marriage registration (who must attend). `israeli_returning_resident` is kept only to recognize a mishpachat olim, not to build tasks for that spouse.
- `aliyah_from_within_israel` (boolean; not sensitive). Needed by change_status_in_israel and receive_arrival_documents (no airport documents).
- `foreign_citizenship_at_risk` (boolean; sensitive). Asks whether the person might want to decline Israeli citizenship (ARLI) to keep another citizenship. It gates arli_citizenship_declaration.
- `married_abroad_unregistered` (boolean; not sensitive). Needed by register_foreign_marriage for citizens (EO/KC/toshav chozer).
- `children_born_abroad_unregistered` (boolean; not sensitive). Needed by register_child_born_abroad.
- `plans_travel_first_year` (boolean; not sensitive). Makes travel_first_three_months / teudat_maavar_first relevant and timely.
- (For the benefits topic) `years_in_israel_last_12` (number; sensitive: no). The 12-year previous-stay rule (NBN only).

## Conflicts
- C1 Foreign-passport window after aliyah: PIBA procedure 3.3.0001 (updated 2025-01-22, snapshot 2026-08-28) says the exit approval is valid until 110 days from aliyah and an Israeli document is needed after 3 months. Kol Zchut (2026-01-04) and JA (en/he) say 3 months. NBN passport page (2026-08-24) says 0–120 days. The procedure wins (official procedure over organization): 3 months, approval valid to day 110.
- C2 End of the temporary "no exit approval needed" relief: NBN passport page says through 2026-12-31 and, in another paragraph, that the ishur yetzia was waived through 2026-09-30. NBN first-steps page (2026-11-16) says through 2026-09-30. No official page could be fetched. Unresolved; the content owner should check the PIBA announcement before using either date.
- C3 Passport for an oleh who is not "settled": procedure 3.3.0001 and Kol Zchut say a 5-year passport if the oleh was in Israel 60% of the year before applying. NBN (2026-08-24) says a 1-year passport after a full consecutive year. The procedure wins.
- C4 Basis of the 60% test for the first passport: procedure says 60% of the time from aliyah to the application date; NBN says 60% of the first year. The procedure wins.
- C5 Law of Return s.4A scope: statutory text (Wikisource mirror, last edited 2023-07-19) lists child, grandchild, spouse, and spouse of child/grandchild. The JA FAQ in English and Hebrew (fetched 2026-12-09) also lists widows/widowers of a Jew, child or grandchild. Search results mention a Supreme Court ruling on widows (news; not confirmed in law). The law text wins on wording; the content owner should check whether practice follows a court ruling. Also watch for change: search results report Knesset bills to remove the "grandchild clause". Nothing fetched shows that any such change passed.
- C6 TZ delivery: Kol Zchut (2026-08-24) says the card is couriered to the address and handed over with a code. NBN TZ page step 3 says courier in 7–10 business days, but further down the same page it says pickup at a bureau within 10 business days (old pilot-era text). Kol Zchut wins (more recent and consistent).
- C7 Minor's first TZ: Kol Zchut says a parent must attend if the minor consents to fingerprint storage. NBN says one parent attends (both if unmarried) for any 16–17-year-old. Unresolved; procedure 2.18.0001 is needed.
- Stale figures: NBN temporary passport prices (825/415 NIS, from a 2022-era paragraph) and the rabbinical court fee (274 NIS, page from 2023-07-16). The KZ passport fee table is dated 2026.

## Hebrew vs English
- Kol Zchut English: all English content was removed on 2023-02-02 (notice page S22), and /en/ URLs redirect to that notice. There is no English Kol Zchut counterpart for any page used here.
- NBN English vs Hebrew (heb.nbn.org.il): Hebrew pages were not checked in this run.
- JA /aliyah/ (en) and /il/aliyah/ (he): consistent on the Law of Return text (both add widows) and on the 3-month foreign-passport rule. The Hebrew page also gives a tax-credit duration (3.5/4.5 years) that falls outside this topic.
- NBN's English Law of Return (S37) gives the 1950 wording ("Minister of Immigration") with the amendments listed separately. It matches the Hebrew statute.
- NBN internal inconsistencies: travel-relief end date (C2), and passport rules on the passport page vs the first-steps page (first-steps says "no passport in the first year", consistent with the procedure).

## Unfetchable / dead
- gov.il HTML (not fetched; known Cloudflare block per brief). Each entry gives what it is for and the task ids it would upgrade:
  - https://www.gov.il/he/service/status_change_from_tourist_to_newcomer: tourist→oleh status change at PIBA (steps, documents, fee). Upgrades: change_status_in_israel.
  - https://www.gov.il/he/Departments/General/change-of-status-to-oleh: MOIA follow-up after a status change in Israel. Upgrades: change_status_in_israel, receive_arrival_documents.
  - https://www.gov.il/he/Departments/Guides/eligibility_for_assistance_definitions: official MOIA definitions of oleh, EO, KC, gorer zakaut, ben oleh, plus the previous-stay rules. Upgrades: status_categories (F6, F7, F11, F14, F15, all NBN-only now), receive_arrival_documents.
  - https://www.gov.il/en/service/check-for-eligibility-status: MOIA eligibility-check procedure. Upgrades: status_categories, change_status_in_israel.
  - https://www.gov.il/he/pages/fees_and_payments: fees for teudat maavar, passport, replacement TZ. Upgrades: teudat_maavar_first (missing fee), israeli_passport_after_first_year, biometric_teudat_zehut (F6).
  - https://www.gov.il/he/service/biometric_smart_id_request: biometric TZ service. Upgrades: biometric_teudat_zehut, child_teudat_zehut_at_16.
  - https://www.gov.il/he/departments/policies/first_id_procedure (procedure 2.18.0001): first TZ, incl. minors. Upgrades: child_teudat_zehut_at_16 (resolves C7), biometric_teudat_zehut.
  - https://www.gov.il/he/pages/schedule_appointment_for_biometric_docs: appointment booking. Upgrades: biometric_teudat_zehut, teudat_maavar_first.
  - https://www.gov.il/he/service/changing_address and https://www.gov.il/he/pages/change_of_address_procedure (procedure 2.13.0001, 2025-12-20): address change. Upgrades: report_registry_details_and_address.
  - https://www.gov.il/he/service/request_for_israeli_biometric_travel_document: teudat maavar service. Upgrades: teudat_maavar_first, travel_first_three_months.
  - https://www.gov.il/he/service/application_for_biometric_passport2: passport service and online payment. Upgrades: israeli_passport_after_first_year.
  - https://www.gov.il/he/service/change_personal_status: personal-status change. Upgrades: register_foreign_marriage.
  - https://www.gov.il/he/service/consular_registration_of_a_child_born_abroad_to_israeli_citizens: child born abroad. Upgrades: register_child_born_abroad.
  - A PIBA announcement on the temporary foreign-passport travel relief (URL not found in this run): resolves C2. Upgrades: travel_first_three_months.
  - Out of scope (future work only): https://www.gov.il/he/departments/general/returning_residents_whois and https://www.gov.il/he/service/application_for_recognition_as_returning_resident (returning-resident definition and registration). No v1 task.
- gov.il PDFs with no web.archive.org snapshot (CDX returned nothing):
  - guide-for-the-new-immigrant-HE.PDF (information_olim_tuota), firststeps_he.pdf, first_steps_HE.pdf (firststeps_guides_tuota), ALIYA-TOVA-en.pdf, First Steps_2018.pdf: MOIA guidebooks. Upgrades: receive_arrival_documents, biometric_teudat_zehut, teudat_maavar_first, status_categories.
  - changing_address/he/MR5.pdf: address form. Upgrades: report_registry_details_and_address.
  - procedure_handling_delivery_smart_id_2013/he/2.18.0013_1.pdf: biometric TZ procedure. Upgrades: biometric_teudat_zehut (resolves C6). first_passport_procedure 3.2.0001.pdf has only a 2022 snapshot and a 2026 capture with no status, so it was not used.
- Procedures listed in S8 but not found online in this run: 2.18.0002 (first TZ for new olim), the status-change procedure, 5.2.0023 (spouses married less than a year before aliyah where only one is eligible), A/1 procedure, and ARLI procedures 4.1.0001/4.1.0006.
- Kol Zchut search (/w/index.php?search=) and API are disallowed by robots.txt (and WebFetch got 403). The sitemap was used instead.
- Dead: https://www.nbn.org.il/making-aliyah/the-aliyah-process/benefits-affected-by-previous-stays-in-israel/ returned HTTP 500 twice. It is listed in NBN's sitemap and linked from the EO page as "Benefits Affected by Previous Visits" (where the redirected old aliyahpedia URL leads).
- Content removed: https://www.kolzchut.org.il/he/איסור_לסרב_להנפקת_דרכון_לעולה_חדש_בשנתו_הראשונה_בישראל_בגין_היותו_עולה_חדש (the page says the prohibition was cancelled).

## Sources
- S1: https://he.wikisource.org/wiki/חוק_השבות | חוק השבות, תש"י-1950 | publisher: wikisource (Open Law Book mirror of Knesset publications) | kind: law | lang: he | last_updated: page edited 2023-07-19 | fetched: 2026-12-09 | translation: S37 | archived_from: none | notes: consolidated text with amendments to תש"ל; cites Knesset gazette PDFs
- S2: https://he.wikisource.org/wiki/חוק_האזרחות | חוק האזרחות, תשי"ב-1952 | publisher: wikisource | kind: law | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: s.2 citizenship by return incl. ARLI, s.4 by birth
- S3: https://he.wikisource.org/wiki/תקנות_הכניסה_לישראל | תקנות הכניסה לישראל, תשל"ד-1974 | publisher: wikisource | kind: law | lang: he | last_updated: 2026-02-09 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: reg. 6 A/1–A/5
- S4: https://he.wikisource.org/wiki/חוק_מרשם_האוכלוסין | חוק מרשם האוכלוסין, תשכ"ה-1965 | publisher: wikisource | kind: law | lang: he | last_updated: 2026-11-29 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: s.1 resident definition, s.5 30-day registration, s.11 birth abroad, s.17 changes in 30 days, s.24 ID at 16
- S5: https://he.wikisource.org/wiki/חוק_הדרכונים | חוק הדרכונים, תשי"ב-1952 | publisher: wikisource | kind: law | lang: he | last_updated: 2023-07-19 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: s.2A Israeli document obligatory; s.4–5 validity; s.6(b) repealed
- S6: https://web.archive.org/web/20260828162208id_/https://www.gov.il/BlobFolder/policy/piba_policy_127/he/3.3.0001.pdf | נוהל 3.3.0001 – בקשה של עולה למסמך נסיעה ישראלי | publisher: piba | kind: official | lang: he | last_updated: 2026-08-28 (snapshot); procedure dated 2025-01-22 | fetched: 2026-12-09 | translation: none | archived_from: https://www.gov.il/BlobFolder/policy/piba_policy_127/he/3.3.0001.pdf | notes: primary source for travel-document rules
- S7: https://web.archive.org/web/20260316203854id_/https://www.gov.il/BlobFolder/policy/procedure_changes_to_personal_status_married_divorced_widowed/he/2.11.0001.pdf | נוהל 2.11.0001 – שינויים ותיקונים במצב אישי | publisher: piba | kind: official | lang: he | last_updated: 2026-03-16 (snapshot); procedure dated 2021-07-20 | fetched: 2026-12-09 | translation: none | archived_from: https://www.gov.il/BlobFolder/policy/procedure_changes_to_personal_status_married_divorced_widowed/he/2.11.0001.pdf | notes: KZ cites an older date (21.06.2020)
- S8: https://web.archive.org/web/20261021142615id_/https://www.gov.il/BlobFolder/policy/list_of_piba_procedures/he/procedures_list.pdf | טבלת נהלי רשות האוכלוסין וההגירה | publisher: piba | kind: official | lang: he | last_updated: 2026-10-21 (snapshot); list updated 2026-02-05 | fetched: 2026-12-09 | translation: none | archived_from: https://www.gov.il/BlobFolder/policy/list_of_piba_procedures/he/procedures_list.pdf | notes: index only, used to find procedure names/numbers
- S9: https://www.kolzchut.org.il/he/עולים | עולים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none (English removed) | archived_from: none | notes: index; oleh defined by the Law of Return
- S10: https://www.kolzchut.org.il/he/הוצאת_דרכון_או_תעודת_מעבר_לעולים_חדשים | הוצאת דרכון או תעודת מעבר לעולים חדשים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-01-04 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: cites procedure 3.3.0001
- S11: https://www.kolzchut.org.il/he/איסור_לסרב_להנפקת_דרכון_לעולה_חדש_בשנתו_הראשונה_בישראל_בגין_היותו_עולה_חדש | (content removed) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-03-31 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: says the prohibition was cancelled
- S12: https://www.kolzchut.org.il/he/קבלת_תעודת_זהות | קבלת תעודת זהות | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-07-20 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: cites Registry Law s.24
- S13: https://www.kolzchut.org.il/he/הוצאה_וחידוש_של_תעודת_זהות | הוצאה וחידוש של תעודת זהות | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-24 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: section on new olim; fee 145 NIS (Jan 2026)
- S14: https://www.kolzchut.org.il/he/שינוי_כתובת_מגורים_במרשם_האוכלוסין | שינוי כתובת מגורים במרשם האוכלוסין | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-12-07 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: cites procedure 2.13.0001 of 2025-12-20
- S15: https://www.kolzchut.org.il/he/חוק_עדכון_כתובת | חוק עדכון כתובת | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-05-19 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: summary of the law
- S16: https://www.kolzchut.org.il/he/תושב_חוזר | תושב חוזר | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-02-23 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: BTL and MOIA recognition
- S17: https://www.kolzchut.org.il/he/הגדרת_תושב_חוזר_-_משרד_הקליטה | הגדרת תושב חוזר - משרד הקליטה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-08 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: MOIA definition (same publisher as S16)
- S18: https://www.kolzchut.org.il/he/תושב_ארעי | תושב ארעי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-09-07 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: A/1–A/5 types
- S19: https://www.kolzchut.org.il/he/הוצאת_דרכון_ביומטרי | הוצאת דרכון ביומטרי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-28 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: 2026 fee table
- S20: https://www.kolzchut.org.il/he/רישום_נישואים_אזרחיים_שנערכו_מחוץ_לישראל | רישום נישואים אזרחיים שנערכו מחוץ לישראל | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-01 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: 30-day duty
- S21: https://www.kolzchut.org.il/he/רישום_תינוק_שנולד_בחו"ל_לאזרחים_ישראלים | רישום תינוק שנולד בחו"ל לאזרחים ישראלים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: —
- S22: https://www.kolzchut.org.il/he/כל-זכות:מידע_באנגלית_-_Information_in_English | Information in English notice | publisher: kol_zchut | kind: kol_zchut | lang: he/en | last_updated: 2023-07-12 | fetched: 2026-12-09 | translation: — | archived_from: none | notes: English content removed 2023-02-02
- S23: https://www.kolzchut.org.il/he/תעודות_זהות,_דרכונים_ותעודות_מעבר | תעודות זהות, דרכונים ותעודות מעבר (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-31 | fetched: 2026-12-09 | translation: none | archived_from: none | notes: index used for discovery
- S24: https://www.nbn.org.il/determining-your-aliyah-status/ | Determining Your Aliyah Status | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-09 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: category overview
- S25: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-a-katin-chozer/ | Making Aliyah as a Katin Chozer | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-30 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: describes recent MOIA procedure changes
- S26: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-an-ezrach-oleh/ | Making Aliyah as an Ezrach Oleh | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-12 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: —
- S27: https://www.nbn.org.il/making-aliyah/the-aliyah-process/temporary-resident-a-1-visa/ | Temporary Resident (A-1 Visa) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-20 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: FBI check fees are NBN service fees
- S28: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-a-former-a-1-visa-holder/ | Making Aliyah as a Former A-1 Visa Holder | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-21 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: ben oleh age change
- S29: https://www.nbn.org.il/life-in-israel/government-services/teudat-zehut-israeli-identification/ | Teudat Zehut – Israeli Identification | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-27 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: contains outdated pilot-era text
- S30: https://www.nbn.org.il/life-in-israel/government-services/obtaining-an-israeli-passport/ | Obtaining or Renewing an Israeli Passport | publisher: nbn | kind: organization | lang: en | last_updated: 2026-08-24 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: internally inconsistent dates; some stale fees
- S31: https://www.nbn.org.il/your-first-steps-after-making-aliyah/ | Your First Steps After Making Aliyah | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-16 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: —
- S32: https://www.nbn.org.il/making-aliyah/the-aliyah-process/your-first-steps/oleh-glossary/ | Oleh Glossary | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-16 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: —
- S33: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/mishpachat-olim-family-with-olim-status/ | Mishpachat Olim | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-09 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: —
- S34: https://www.nbn.org.il/life-in-israel/government-services/how-to-get-an-israeli-passport-as-an-unregistered-ezrach-oleh/ | How to Get an Israeli Passport as an Unregistered Ezrach Oleh | publisher: nbn | kind: organization | lang: en | last_updated: 2026-03-09 (page) / 2026-05-10 (metadata) | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: consular fee in USD
- S35: https://www.nbn.org.il/life-in-israel/government-services/approval-of-personal-status/ | Approval of Personal Status | publisher: nbn | kind: organization | lang: en | last_updated: 2023-07-16 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: old
- S36: https://www.nbn.org.il/making-aliyah/the-aliyah-process/post-aliyah-guides/post-aliyah-guide-katin-chozer-returning-minor/ | Post Aliyah Guide: Katin Chozer | publisher: nbn | kind: organization | lang: en | last_updated: 2024-07-31 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: older than other NBN pages
- S37: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/the-law-of-return/ | The Law of Return (English translation) | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-09 | fetched: 2026-12-09 | translation: S1 | archived_from: none | notes: matches statute
- S38: https://www.jewishagency.org/aliyah/ | Aliyah (FAQ) | publisher: jewish_agency | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: S39 | archived_from: none | notes: its s.4A rendition adds widows
- S39: https://www.jewishagency.org/il/aliyah/ | עלייה (שאלות נפוצות) | publisher: jewish_agency | kind: organization | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: S38 | archived_from: none | notes: aliyah from within Israel via PIBA
- S40: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/benefits-for-toshavim-chozrim-returning-residents/ | Benefits for Toshavim Chozrim | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-10 | fetched: 2026-12-09 | translation: not checked | archived_from: none | notes: —
