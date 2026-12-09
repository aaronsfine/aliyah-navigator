# Health

Fetched 2026-12-09. Researcher: health topic agent.

## Summary
Every Israeli resident must belong to one of the four health funds (Clalit, Maccabi, Meuhedet,
Leumit); the basic basket of services is the same in all of them, and a fund may not refuse
anyone. A new oleh picks a fund, usually at the Ministry of Aliyah desk at the airport, otherwise
at a post office or online on the National Insurance (Bituach Leumi) site. After 90 days from
aliyah, only a Bituach Leumi branch can register them. The oleh then goes to a branch of the chosen
fund to get a membership card and choose a family doctor. Olim with no or low income do not pay
health insurance contributions for their first 6 months, or up to 12 months while receiving dmei
kiyum. In their first year their quarterly co-payment cap is halved. Supplementary insurance
(shaban) is optional and paid; most funds waive its waiting periods for olim who join early, but
the deadline differs by fund. Olim under the Law of Return have no waiting period for coverage.
Returning residents may have one of up to 6 months, which they can buy out (NIS 16,860 in 2026).

## Task candidates

### health_register_fund: Register with a health fund (kupat cholim)
- Category: health
- Who it applies to: every new oleh aged 18 or over registers in their own name; children under 18 are registered with a parent (F1, F9). Former A-1 holders, olim b'sheinit, and some ezrach oleh / katin chozer do not get the form at the airport and register at the Ministry of Aliyah office (F7).
- Rule sketch: applies to all; timing anchored on `arrival_date`. Variant wording if `aliyah_basis` is former A-1 / ezrach oleh / katin chozer / changed status inside Israel (needs the aliyah_basis categories). Show the "after 90 days: NII branch only" path if today > arrival_date + 90 days.
- Facts:
  - F1 [applies_if] Every resident (someone whose centre of life is in Israel) must be registered with a fund of their choice. The fund must accept anyone and may not make membership depend on age or health. | sources: S10, S1, S2, S21 (sec. 3), S28, S35
  - F2 [timing] Olim should register in their first 3 months. Within 90 days of aliyah they can use the airport desk, a post office or the NII website. After 90 days, registration is possible only at the NII branch near their home. This is a hard cut-off for the easy channels, not a deadline for coverage. | value: 90 days from aliyah | sources: S9, S12, S19, S1, S2. Law basis: an oleh within 90 days of first entering on an oleh visa (or of receiving an oleh certificate) is exempt from the residency determination that everyone else must apply for (S21 sec. 3A(b)(5)).
  - F3 [timing] Recommendation: register on the day of arrival at the airport, or within 10 days. | value: 10 days | sources: S22 (Maccabi only; its own recommendation, not a legal deadline)
  - F4 [steps/where] Airport: the Ministry of Aliyah desk at Ben Gurion; the oleh picks a fund on the form there. | sources: S9, S12, S19, S2, S22, S37
  - F5 [where/cost] Post office (any branch): show your teudat zehut; there is a fee; keep the copy of the form you are given. | value: NIS 19.30 (stated "as of 2025" by Kol Zchut); BTL says only "ask at the post office" | sources: S11, S1, S3 (amount single-source: S3; Israel Post page unfetchable)
  - F6 [where/timing] NII website (b2b.btl.gov.il MaavarKupotCholimInfo.aspx): free, but you need a personal Israeli credit card to prove who you are (not a "direct" card). It works only once the oleh's data has reached NII from the Interior Ministry, about 3 weeks after arrival. Print the confirmation. | value: from 3 weeks after arrival | sources: S11, S12, S1, S2, S30 (credit-card identification)
  - F7 [applies_if/where] Someone who came as a tourist and changed status to oleh through the Population Authority can register when the Ministry of Aliyah issues their teudat oleh, provided 90 days have not passed. Former A-1 holders, olim b'sheinit, and some ezrach oleh / katin chozer register for health care at their Ministry of Aliyah meeting rather than at the airport. | sources: S9, S2, S37
  - F8 [where] At an NII branch (not online or at the post office): people whose residency must be checked, whose residency was renewed, or who hold temporary-resident status, and an oleh more than 90 days after aliyah. | sources: S1, S9, S12
  - F9 [documents] Post office: teudat zehut (S11, S1). Maccabi asks for its assignment confirmation plus the teudat oleh (S22). Leumit (according to the search snippet only) asks for a teudat oleh or entry visa. Show a teudat oleh for each family member (S22).
  - F10 [timing] Registration of an oleh takes effect immediately when it is their first registration with any fund; the fixed switching dates do not apply. | sources: S3, S14
- Agreement: F1 law + BTL + Kol Zchut + funds. F2 BTL + Kol Zchut (+ law for the 90-day mechanism). F4 BTL + Kol Zchut + Maccabi + NBN. F6 BTL + Kol Zchut. F7: BTL + Kol Zchut (tourist case); NBN only for the A-1/ezrach oleh/katin chozer routing. F10 BTL + Kol Zchut.
- Problems: F3 is single-source (Maccabi). The post-office fee is single-source and dated 2025. The English BTL olim page leaves out the online route (see Hebrew vs English). The law text on Wikisource contains a version of sec. 21 that will apply from 31.12.2026: it moves the registration counter from "the postal bank" to the Israel Post subsidiary defined in the Postal Law. This probably changes nothing for users, but it should be rechecked after that date (S21).

### health_activate_membership: Collect your fund card and pick a family doctor
- Category: health
- Who it applies to: every oleh after registering (F1 below), each family member.
- Rule sketch: applies to all; recommended a few days after health_register_fund, i.e. arrival_date + ~1 week.
- Facts:
  - F1 [steps] Take the copy of the registration form to a branch of the chosen fund to complete joining. There you get a magnetic card and can sign up for supplementary and long-term-care insurance. | sources: S1, S2, S3, S37
  - F2 [timing] NBN: go to the fund 5-7 days after registering; no appointment needed; you get a card for each family member. | value: 5-7 days | sources: S37 (single source)
  - F3 [documents] The registration form (from the airport, the Ministry of Aliyah office or the post office) or the printed online confirmation, plus the teudat oleh / teudat zakaut. Maccabi says to bring a teudat zehut and teudat oleh. | sources: S37, S2, S22
  - F4 [timing, coverage start] CONFLICT, see Conflicts C1: Kol Zchut says an oleh counts as insured only after going to the fund and receiving the magnetic card. Meuhedet says membership starts on the registration date. Maccabi says eligibility starts on registration and is applied retroactively to the aliyah date. | sources: S2, S28, S22
  - F5 [steps] Choose a family doctor (online, app, phone *3555 or at the clinic); Maccabi recommends a first visit in the first weeks. | sources: S22 (Maccabi only)
  - F6 [timing] Clalit mails the card automatically within 3 weeks of joining (this is stated for its supplementary plan FAQ). | sources: S24; Leumit's English page says the card arrives by mail (S33).
- Agreement: F1 Kol Zchut + NBN. F2/F5 single source. F4 conflict.
- Problems: the moment coverage starts is unclear (C1). The content should say "go to the fund branch soon after registering; until you have the card you may not be treated as a member" without promising retroactive coverage.

### health_choose_fund: Choose between the four funds
- Category: health
- Who it applies to: every oleh, before health_register_fund.
- Rule sketch: informational step bundled with health_register_fund.
- Facts:
  - F1 [applies_if] The basic basket is the same in every fund and does not depend on which fund you belong to. | sources: S2, S33, S28
  - F2 [cost] Each fund sets its own family co-payment cap per quarter; an oleh's family gets 50% off the cap in its first year, automatically. | value: Clalit NIS 125/quarter for an oleh family in year 1 (normal family cap NIS 250), page updated 30.06.2026 (S25). Maccabi NIS 132/quarter for olim in year 1 (family cap NIS 266), updated 29.07.26 (S23). | sources: S6, S25, S23, S22
  - F3 [cost] Maccabi gives olim 50% off basket medications for a year from aliyah; for olim receiving income support (under retirement age), 50% off medications for up to 3 years. | sources: S22 (Maccabi only)
  - F4 [where] What each fund's own oleh/new-member pages offer: Maccabi has a dedicated olim page (benefits, joining by phone *4535, 24h line *3555 in Hebrew/English/Russian/Arabic) (S22). Meuhedet has an olim page with a multilingual line *3833, a WhatsApp number and language-speaking staff (S27). Leumit has English pages for olim (primer guide, a contact form, and a local English-speaking volunteer in Ramat Beit Shemesh) (S33, S34, S38). Clalit: no oleh-specific joining page was found; its general joining page is an online form plus phone *2700 (S26).
  - F5 [steps] Ministry of Health has a comparison tool for the funds (call.gov.il), linked by NBN. | sources: S35 (tool itself unfetchable)
- Agreement: F1 Kol Zchut + Leumit + Meuhedet. F2: the 50% cap cut is agreed by Kol Zchut, Clalit and Maccabi; the amounts come from each fund's own page.
- Problems: the fund pages are marketing pages; only factual claims are recorded here. Cap amounts are 2026 figures and differ by fund.

### health_supplementary_insurance: Decide on supplementary insurance (shaban) within the waiver window
- Category: health
- Who it applies to: any member of a fund; olim get a waiting-period waiver if they join in time (window depends on the fund).
- Rule sketch: applies to all; deadline = depends on fund (not asked). Proposed question `health_fund` (see Questions needed). The conservative timing to show is "within 90 days of joining the fund".
- Facts:
  - F1 [applies_if] Any fund member may join their fund's shaban for a fee, with no medical screening, and the fund may not refuse. Not joining does not affect basic-basket rights. | sources: S5, S24 (Clalit: no health declaration), S35
  - F2 [timing] Shaban plans have waiting periods for some services (Kol Zchut: never more than 24 months; Clalit: 3 months to 2 years). | sources: S5, S24
  - F3 [timing, oleh waiver] Clalit: olim who join Mushlam within a year of aliyah get no waiting periods; send the teudat oleh by email to have the waiver recorded (S24). Maccabi: joining Maccabi Sheli or Maccabi Zahav in the first year after aliyah gives a full waiver (S22). Meuhedet (Sion regulations, Aug 2026, sec. 6.8): a member who joined the fund within a year of first becoming an oleh and joined the plan no later than 90 days after joining the fund has no waiting periods (S29). Leumit: its Nov 2025 shaban regulations list waivers for newborns, members switching from another fund's shaban, and discharged soldiers, but none for olim (S32). Its English Ramat Beit Shemesh page says to sign up within the next month and that the first 3 months of Gold/Silver are free for new olim (S34). NBN: joining within the first 90 days after arrival waives waiting periods (S35, S37). | value: 1 year (Clalit, Maccabi); 90 days from joining the fund (Meuhedet); not stated in Leumit's regulations; 90 days (NBN)
  - F4 [cost] Shaban is not free and is not covered by oleh benefits; the price is uniform per age group and plan. | sources: S37, S5, S35
  - F5 [where] Join online, by phone or at a branch; the fund must confirm within 30 days; the date you sign is the date you joined. | sources: S5; Clalit also by email/post form or *2700 (S24)
- Agreement: F1 Kol Zchut + Clalit + NBN. F3: conflict, see C3.
- Problems: the waiver window differs by fund. NBN's "90 days" is stricter than Clalit/Maccabi's "1 year". Leumit's regulations show no oleh waiver, but its English page claims a free-months offer. The Meuhedet Adif regulations PDF linked in search (July 2026) is 404 now; the current one is a September 2026 file not fetched. Only the Sion plan text was read.

### health_tax_exemption_extension: Claim the second 6 months of exemption from health insurance contributions
- Category: benefits
- Who it applies to: olim (incl. katin chozer and ezrach oleh) with no income or income under NIS 688/month (2026) who receive dmei kiyum (subsistence payments) from the Ministry of Aliyah.
- Rule sketch: `work_situation` includes not_working or student (no income) AND receives dmei kiyum (proposed question). Timing: around arrival_date + 6 months.
- Facts:
  - F1 [applies_if] An oleh with no income or income below the threshold is exempt from National Insurance contributions for 12 months and from health insurance contributions for 6 months from aliyah. | value: NIS 688/month (from 01.01.2026) | sources: S9, S19, S2
  - F2 [applies_if] The health exemption can be extended by 6 more months (12 in total), only for months in which dmei kiyum is paid. | sources: S9, S2
  - F3 [steps/where] Send proof of receiving dmei kiyum to the collections department of the local NII branch, or upload it through the NII website's document service. | sources: S9 (Kol Zchut only says "contact NII", S2)
  - F4 [cost] After the exemption, someone who does not work and has no income pays the minimum NI + health contribution. | value: NIS 266/month (from 01.01.2026); does not apply to a woman married to an insured resident | sources: S18 (single source)
  - F5 [timing] Exemption counts from the day of aliyah (BTL) / from the day oleh status was received (Kol Zchut). | sources: S9, S2
- Agreement: F1/F2 BTL + Kol Zchut. F3 BTL. F4 single source.
- Problems: F4 single source. The Kol Zchut page showing NIS 688 "as of 2026" was last edited 2 March 2025, so the figure is probably pulled in from a shared template; BTL confirms it. Overlaps with the benefits/tax topics; coordinate.

### health_returning_resident_waiting: Returning residents: check your waiting period and decide whether to redeem it
- Category: health
- Who it applies to: Israeli residents who lived abroad, NOT olim under the Law of Return. Exempt: olim under the Law of Return, people recognised as ezrach oleh or katin chozer by the Ministry of Aliyah, children under 18, discharged soldiers within 24 months of release, A/1 visa holders recognised as new olim for the first time (S16, S4, S21).
- Rule sketch: `aliyah_basis` = returning resident (category needed), adults only (`age` >= 18). Needs proposed question `years_abroad` (or a simple flag).
- Facts:
  - F1 [applies_if] Waiting applies if you stayed abroad 18 consecutive months or more and did not pay health contributions for at least 12 months, or stopped being a resident. | sources: S16, S4. Law: waiting follows an "absence period" of at least two consecutive "absence years"; years in which you paid health contributions (no debt over 12 months), years before you first became an oleh, and childhood years in certain cases do not count (S21 sec. 58).
  - F2 [timing] One month of waiting per absence year, at most 6 months. BTL and Kol Zchut's general page add a minimum of 2 months. An absence year is a 12-month period with at least 182 days abroad (S16, S21); Kol Zchut's returning-resident page says 183 (C4). | sources: S16, S21, S2, S4, S28
  - F3 [timing] A waiting "month" means 25 consecutive days in Israel; shorter stays between trips abroad do not count. Trips abroad for work for an Israeli employer, as a self-employed person, or for medical treatment can count as days in Israel if you file form BL/109, BL/110 or BL/111; months are then counted as calendar months. | sources: S16, S4, S21
  - F4 [steps/where] Go to an NII branch to have residency determined, and fill in the fund registration form there (choose the fund). The clerk calculates the waiting period. NBN mentions form 628 (residency questionnaire) on the NII website. | sources: S4, S37
  - F5 [cost] You can redeem the waiting period with a special payment, in one go or in up to 6 equal consecutive instalments. Services start when payment is complete, except treatment abroad and fertility treatment. You can pay before arriving if you then prove your centre of life is in Israel. It is not refunded unless you did not return or were not recognised as resident. | value: NIS 16,860 (from 01.01.2026); law: 30 times the health contribution on the average wage | sources: S17, S4, S21
  - F6 [where] Pay by credit card on the NII site, or by bank cheque (one per person) delivered to an NII branch or mailed to NII's Health Insurance unit. | value: address per BTL: Yafo 217, Jerusalem 9199908 | sources: S17 (C5)
  - F7 [cost] Health contributions must still be paid during the waiting period. | sources: S16, S4
  - F8 [applies_if] Children of returning residents get services during the parents' waiting period if the parents were recognised as residents. Costs paid for a child's care are refunded only if the parent had applied to NII for residency before the care. | sources: S2, S28, S16
  - F9 [steps] Option: buy private cover for the waiting period from a fund (health declaration required). Meuhedet offers a "foreign members" policy for this. | sources: S4, S28
- Agreement: F1/F2/F3/F5 law + BTL + Kol Zchut. F6 address conflict (C5). F9 Kol Zchut + Meuhedet.
- Problems: the 182 vs 183 day conflict (C4). The NIS 16,860 figure is for 2026. Check whether returning residents are in scope for this product; they may belong with id-docs/benefits.

### health_bring_medications: Before the flight: bring medication and a medical summary
- Category: health
- Who it applies to: anyone on regular medication or with an ongoing condition.
- Rule sketch: pre-arrival task (before `arrival_date`); ideally gated on a proposed sensitive flag `has_ongoing_medical_needs`, or shown to everyone as advice.
- Facts:
  - F1 [steps] NBN recommends bringing a three-month supply of your medication (or what your current plan allows) and a medical summary for your new doctor. | value: 3 months | sources: S35 (single source)
  - F2 [applies_if] Cannabis-based products and medication cannot be brought into Israel for any reason. | sources: S35 (single source)
- Agreement: single source (NBN).
- Problems: the Ministry of Health rules on importing medicine for personal use (gov.il) could not be fetched; content owner should supply them before this task is published.

### health_switch_fund: Switching funds later (information)
- Category: health
- Who it applies to: any member; for olim, a quick correction of the first choice.
- Rule sketch: informational; optional. The 14-day correction is relevant only if today <= arrival_date + 14.
- Facts:
  - F1 [timing] Up to two switches in 12 months from the date of registration. | sources: S14, S3, S30
  - F2 [timing] A switch takes effect on one of 6 fixed dates: forms filed 16.9-15.11 take effect 1.1; 16.11-15.1 → 1.3; 16.1-15.3 → 1.5; 16.3-15.5 → 1.7; 16.5-15.7 → 1.9; 16.7-15.9 → 1.11. You keep full services from the old fund until then. | sources: S14, S3, S30
  - F3 [where/cost] Online on the NII site (free, credit card for ID) or at a post office (fee). Then take the form to the new fund. | sources: S14, S3, S30, S36
  - F4 [timing] Oleh-specific: NBN says an oleh can change their first choice within 14 days of the aliyah date, at the post office. | sources: S36 (single source; page modified 2025-01-20)
  - F5 [steps] Ask the old fund for a medical summary. Kol Zchut says both funds must offer it free and can send it directly to the new fund. Leumit and Clalit say it does not move automatically, so ask your family doctor. | sources: S3, S30, S26
  - F6 [steps] Shaban seniority carries over at the same tier if you join the new fund's plan within 90 days and bring a seniority confirmation. | sources: S3, S30, S24, S32
  - F7 [timing] Cancelling a switch: deadline conflict, see C6.
- Agreement: F1-F3 BTL + Kol Zchut + Leumit. F4 single source.
- Problems: C6. Low priority for the checklist; maybe a "later" item.

## Documents

- Teudat oleh (oleh certificate) / teudat zakaut: issued by the Ministry of Aliyah, normally at the airport (S37). Needed at the fund branch to activate membership (S37, S22) and for Clalit's shaban waiver (sent by email as PDF) (S24). No apostille/translation involved.
- Fund registration form (copy): given at the airport desk, the Ministry of Aliyah office or the post office; the printed confirmation if registered online. Keep it (S1, S11, S37).
- Teudat zehut: needed at the post office (S11, S1); Maccabi also asks for it at the branch (S22).
- Personal Israeli credit card (not "direct"): only for the online NII registration/switch, as identification (S11, S1).
- Proof of dmei kiyum: for the second 6 months of contribution exemption (S9).
- Forms BL/109, BL/110, BL/111 (returning residents whose time abroad was for work or treatment) and form 628 (residency questionnaire) (S16, S4, S37).
- Medical summary and medication supply from abroad: advice only (S35).

## Questions needed

- `aliyah_basis` categories (already TODO): health needs at least: oleh under the Law of Return (normal), ezrach oleh, katin chozer, former A-1 / temporary resident, changed status inside Israel (came as tourist), returning resident. These change the registration route (health_register_fund F7) and whether a waiting period applies (health_returning_resident_waiting).
- `receives_dmei_kiyum` (boolean; not sensitive): for health_tax_exemption_extension. May be derivable from a broader "absorption basket" question if the benefits topic adds one.
- `years_abroad_since_leaving` (integer, or bands 0-1 / 2-5 / 6+; not very sensitive): for returning residents only, to estimate the waiting period (1 month per absence year, max 6).
- `health_fund` (single: clalit, maccabi, meuhedet, leumit, not_yet; not sensitive): to show the right shaban waiver window and co-payment cap. Optional.
- `has_ongoing_medical_needs` (boolean; SENSITIVE, health data): for health_bring_medications. Alternative: show the task to everyone and skip the question.

## Conflicts

- C1 When coverage starts. Value A: an oleh is insured only after going to the fund and receiving the magnetic card (Kol Zchut "ביטוח בריאות", updated 2 Mar 2025, S2). Value B: membership starts on the registration date (Meuhedet rights page, no date shown, S28). Value C: eligibility starts on registration and applies retroactively from the aliyah date (Maccabi olim page, updated 18.05.26, S22). BTL says an oleh's first registration is "absorbed immediately" (S14). No law text fetched settles it. Under the rules, prefer official/law: BTL supports "from registration", not "from the card". Content should tell users to complete both steps quickly and should not promise retroactive coverage.
- C2 Online registration timing. BTL olim page (S12) and Kol Zchut (S2): online only after 3 weeks from arrival. Maccabi (S22): lists the NII site as a channel "on the day of aliyah or later" without the 3-week wait. BTL wins (official).
- C3 Oleh waiver window for shaban waiting periods. Clalit (S24) and Maccabi (S22, 18.05.26): join within 1 year of aliyah. Meuhedet regulations (S29, Aug 2026): joined the fund within 1 year of becoming an oleh AND joined the plan within 90 days of joining the fund. NBN (S35 2026-05-09, S37 2026-11-16): within 90 days of arrival. Leumit regulations (S32, Nov 2025): no oleh waiver listed; Leumit English page (S34): first 3 months of plan free, join within a month. The funds' own regulations are the binding text for each plan, so each fund's own source wins for that fund. NBN's 90 days is a safe general recommendation.
- C4 Length of an "absence year". Law sec. 58 (S21) and BTL (S16): 182 days abroad in 12 months. Kol Zchut returning-resident page (S4, 15 Jan 2026): 183 days. Law wins: 182.
- C5 Address for cheques to redeem the waiting period. BTL (S17): Health Insurance unit, Yafo 217, Jerusalem 9199908. Kol Zchut (S4, 15 Jan 2026): NII head office, Weizman 13, Jerusalem 9543707. Official (BTL) wins.
- C6 Deadline to cancel a switch. BTL (S14) and Kol Zchut (S3): by the 20th of the month before the switch date. Leumit (S30): by the 15th of the month before. NBN (S36, 2025-01-20): up to ten days before the change date. BTL wins. Also, BTL and Kol Zchut both pair the last switch date with "1 December / cancel by 20 November", while their own switch table says the last date is 1 November. This looks like an error in both; flag it to the content owner.
- C7 Minimum waiting period for returning residents: BTL (S16) and Kol Zchut "ביטוח בריאות" (S2) say minimum 2 months. The law text read (S21) gives one month per absence year with an absence period of at least two years, which is consistent with a 2-month minimum. Kol Zchut's returning-resident page (S4) does not mention a minimum. Not a real conflict.
- C8 Medical records on switching: Kol Zchut (S3, citing MoH circular 07/2013) says both funds must notify you and provide the summary free, optionally sent directly between funds. Leumit (S30) and Clalit (S26) say it does not transfer automatically and you should request it from your doctor. Compatible in practice (you must request it); keep "ask for your summary".

## Hebrew vs English

- Kol Zchut: the English site was removed on 2 Feb 2023 (S8). The English URL in search results (Discount_for_New_Immigrants_on_Health_Plan_Services) now lands on the removal notice. No English Kol Zchut source exists.
- BTL olim registration: Hebrew S9/S12 vs English S19. The English page leaves out the online-registration route (after 3 weeks), the tourist-who-changed-status route, and the extra 6-month exemption for dmei kiyum recipients. Otherwise it agrees (NIS 688, 6 months, airport/post office, 90 days).
- BTL English health-insurance pages "Special payment for redeeming the waiting period" and "Medical care waiting period for a resident staying abroad" (S20) returned only navigation, with no content in the static HTML. Use the Hebrew S16/S17.
- Leumit: the English primer (S33) says olim get the basic package "free for the first six months". BTL makes this conditional on having no income or income below NIS 688. The English Ramat Beit Shemesh page (S34) offers 3 free months of Gold/Silver, which does not appear in the Hebrew regulations (S32). The English page's switching advice (go to the post office; full membership in 1-2 months) applies to switching, not to an oleh's first registration.
- Meuhedet: the Hebrew site has an olim page (S27); the English "join" page (S39) has no oleh-specific information.
- NBN (English only) links to an old Aliyahpedia A-1 guide URL that now redirects to a new page (works). It also links health.gov.il/English…call-gov-il.aspx, which redirects to call.gov.il, which could not be reached.

## Unfetchable / dead

- https://www.gov.il/BlobFolder/generalpage/health_27042020_tuota/he/health_he_2607.PDF — Ministry of Aliyah "registration of olim with health funds" PDF (cited by Kol Zchut). The only web.archive.org snapshot is 2024-04-10, older than 12 months, so it was not used. Would have been the official Ministry procedure for registration.
- gov.il Ministry of Aliyah PDFs found by search: information_olim_tuota/he/firststeps_he.pdf, firststeps_guides_tuota/he/first_steps_HE.pdf, information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF, health_27042020_tuota/he/briut_HE%20.pdf, guide/health-system-in-israel/he/briut_HE%20.pdf. None has an archive snapshot from 2025 or later. They would have been used for airport registration, the post-office fee and the exemption.
- gov.il HTML (Cloudflare, not tried): https://www.gov.il/he/departments/guides/returning_residents_about_health?chapterIndex=4 (returning residents and health); https://www.gov.il/he/service/appeal-for-transition-between-health-plans (early switch/cancel request); https://www.gov.il/he/pages/rights-of-patients?chapterIndex=6 (special-status populations); https://www.gov.il/he/Departments/General/health_call_center (MoH *5400); the Ministry of Health guidance on bringing medicines for personal use (URL not found).
- https://call.gov.il/infocenter/index?page=content&id=EL12165 ("כל הבריאות — רישום עולים חדשים לקופות החולים") and https://call.gov.il/ (fund comparison, payment caps): connection failed (curl exit 7). Would have been the Ministry of Health page on oleh registration.
- https://doar.israelpost.co.il/content/health-funds/ (redirect target of the Israel Post health-funds page): 403 in plain and headless fetch. Would have confirmed the post-office fee.
- https://www.meuhedet.co.il/media/8363/עדיף-יולי-2026.pdf (Meuhedet Adif regulations, July 2026): 404, superseded by /media/8970/עדיף-ספטמבר-2026.pdf (not fetched).
- https://www.kolzchut.org.il/w/index.php?search=… : disallowed by Kol Zchut robots.txt (/w/*/index.php) and returns 403; search done via web search instead.
- Maccabi's English "Well-Come" pages and Leumit's Hebrew olim content (documents: teudat oleh or entry visa) were seen only as search snippets, not fetched.

## Sources
- S1: https://www.kolzchut.org.il/he/רישום_לקופת_חולים | רישום לקופת חולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none (English removed) | notes: cites NHI Law secs. 4, 4A, 5, 5A, 5B, 21 and the registration regulations; post-office links are old israelpost URLs
- S2: https://www.kolzchut.org.il/he/ביטוח_בריאות | ביטוח בריאות | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 (shows NIS 688 "as of 2026", likely template-fed) | fetched: 2026-12-09 | translation: none | notes: oleh section; cites NHI Law secs. 3, 55, 58
- S3: https://www.kolzchut.org.il/he/מעבר_בין_קופות_חולים | מעבר בין קופות חולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-11-17 | fetched: 2026-12-09 | translation: none | notes: post fee NIS 19.30 "as of 2025"; cancellation table has the 1.12 inconsistency
- S4: https://www.kolzchut.org.il/he/הצטרפות_תושב_חוזר_לביטוח_בריאות | הצטרפות תושב חוזר לביטוח בריאות | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-01-15 | fetched: 2026-12-09 | translation: none | notes: NIS 16,860 (2026); 183-day figure conflicts with law; old cheque address
- S5: https://www.kolzchut.org.il/he/שירותי_בריאות_נוספים_(ביטוח_משלים) | שירותי בריאות נוספים (ביטוח משלים) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: links to fund plan pages use old URLs (redirect)
- S6: https://www.kolzchut.org.il/he/הפחתה_בתקרת_התשלום_לעולים_חדשים_עבור_שירותי_בריאות_בקופות_החולים | הפחתה בתקרת התשלום לעולים חדשים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: 50% cap cut, automatic
- S7: https://www.kolzchut.org.il/he/עולים | עולים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none | notes: index only, used to find health pages
- S8: https://www.kolzchut.org.il/en/Discount_for_New_Immigrants_on_Health_Plan_Services (lands on כל-זכות:מידע_באנגלית_-_Information_in_English) | English removal notice | publisher: kol_zchut | kind: kol_zchut | lang: he/en | last_updated: 2023-07-12 | fetched: 2026-12-09 | translation: none | notes: English content removed 2023-02-02
- S9: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/rishum.aspx | רישום לקופת חולים ותשלום דמי ביטוח - עולים חדשים | publisher: btl | kind: official | lang: he | last_updated: none shown (figure "from 01.01.2026") | fetched: 2026-12-09 | translation: S19 | notes: main official oleh page
- S10: https://www.btl.gov.il/Insurance/Health_Insurance/RishumKupot/Pages/default.aspx | רישום לקופות חולים | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.btl.gov.il/English%20Homepage/Insurance/Health%20Insurance/Registration/Pages/default.aspx (not fetched) | notes: index
- S11: https://www.btl.gov.il/Insurance/Health_Insurance/RishumKupot/Pages/Rishum.aspx | ביצוע הרישום | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none fetched | notes: online and post office channels
- S12: https://www.btl.gov.il/Insurance/Health_Insurance/RishumKupot/Pages/olim.aspx | עולים חדשים (רישום לקופות) | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: 3-week online rule, 90-day rule
- S13: https://www.btl.gov.il/Insurance/Health_Insurance/RishumKupot/Pages/RishumKids.aspx | רישום ילדים | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: children assigned to the fund of the parent receiving child allowance; immediate move under 6 months
- S14: https://www.btl.gov.il/insurance/health_insurance/rishumkupot/pages/maaverkupot.aspx | מעבר בין קופות חולים וביטול מעבר | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: immediate registration for a new oleh
- S15: https://www.btl.gov.il/Audience/toshavChozer/sherutRefui/Pages/default.aspx | קבלת שירותים רפואיים (תושב חוזר) | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: index, max 6 months
- S16: https://www.btl.gov.il/Insurance/Living_abroad/Pages/chishuvTkufatHamtana.aspx | תקופת המתנה לקבלת שירותים רפואיים | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: S20 (empty) | notes: exemptions list, 182 days, forms 109/110/111
- S17: https://www.btl.gov.il/Insurance/Living_abroad/Pages/pidyonTkufatHamtana.aspx | תשלום מיוחד לפדיון תקופת ההמתנה | publisher: btl | kind: official | lang: he | last_updated: none shown (amount "from 01.01.2026") | fetched: 2026-12-09 | translation: S20 (empty) | notes: NIS 16,860
- S18: https://www.btl.gov.il/Insurance/National%20Insurance/type_list/NotWorking/Pages/ScomNotWorking.aspx | סכום דמי הביטוח ואופן התשלום (לא עובד) | publisher: btl | kind: official | lang: he | last_updated: none shown (amount "from 01.01.2026") | fetched: 2026-12-09 | translation: none | notes: NIS 266/month minimum
- S19: https://www.btl.gov.il/English%20Homepage/מידע%20לקהל%20יעד/NewOlim/Pages/HMO_Contributions.aspx | Registration to HMO and payment of insurance contributions - New Olim | publisher: btl | kind: official | lang: en | last_updated: none shown (NIS 688 "as of Jan 01, 2026") | fetched: 2026-12-09 | translation: S9 | notes: omits online route and the dmei kiyum extension
- S20: https://www.btl.gov.il/English%20Homepage/Insurance/Health%20Insurance/Pages/Specialpayment.aspx and .../twoyear.aspx | Special payment / waiting period (English) | publisher: btl | kind: official | lang: en | last_updated: none | fetched: 2026-12-09 | translation: S17, S16 | notes: no body content in fetched HTML
- S21: https://he.wikisource.org/wiki/חוק_ביטוח_בריאות_ממלכתי | חוק ביטוח בריאות ממלכתי, התשנ"ד-1994 | publisher: knesset (via Wikisource transcription) | kind: law | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: secs. 3, 3A (90-day oleh rule), 21 (post office; version from 31.12.2026), 58 (waiting period, special payment); transcription, not the official Reshumot text
- S22: https://www.maccabi4u.co.il/contact-us/join_maccabi/new_immigrants/ | עולים חדשים | publisher: maccabi | kind: organization | lang: he | last_updated: 2026-05-18 | fetched: 2026-12-09 | translation: none found | notes: fund's own page; benefits, 10-day recommendation, 1-year shaban waiver, retroactive claim
- S23: https://www.maccabi4u.co.il/contact-us/payments/ | ריכוז הסברים על תשלומים והשתתפויות עצמיות | publisher: maccabi | kind: organization | lang: he | last_updated: 2026-07-29 | fetched: 2026-12-09 | translation: none | notes: caps NIS 266 family / 132 olim
- S24: https://mushlam.clalit.co.il/he/about_clalit_mushlam/Pages/information.aspx | שאלות ותשובות (כללית מושלם) | publisher: clalit | kind: organization | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: oleh waiver within 1 year; waiting-period table
- S25: https://www.clalit.co.il/he/info/about_site/Pages/sherutim_betashlum.aspx | אגרות עבור שירותים ותקרות תשלום | publisher: clalit | kind: organization | lang: he | last_updated: 2026-06-30 | fetched: 2026-12-09 | translation: none | notes: oleh family cap NIS 125/quarter
- S26: https://www.clalit.co.il/he/info/Pages/join_clalit.aspx | הצטרפות לכללית | publisher: clalit | kind: organization | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: no oleh-specific content; medical summary advice
- S27: https://www.meuhedet.co.il/מאוחדת-welcome/הבחירה-הנכונה-לעולים-החדשים/ | מאוחדת - הבחירה הנכונה לעולים החדשים | publisher: meuhedet | kind: organization | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: marketing; language services
- S28: https://www.meuhedet.co.il/מידע-ללקוח/זכאות-מתוקף-חוקים/זכויות-תושב-לפי-חוק-הבריאות/ | זכויות תושב לפי חוק הבריאות | publisher: meuhedet | kind: organization | lang: he | last_updated: none shown (search tool reported it as ~10 years old) | fetched: 2026-12-09 | translation: none | notes: membership from registration date; possibly stale
- S29: https://www.meuhedet.co.il/media/8362/שיא-אוגוסט-2026.pdf | תקנון מאוחדת שיא, אוגוסט 2026 | publisher: meuhedet | kind: organization (plan regulations) | lang: he | last_updated: 2026-08 | fetched: 2026-12-09 | translation: none | notes: sec. 6.8 oleh waiver
- S30: https://www.leumit.co.il/leumit-general/transferring-between-health-funds/ | מעבר בין קופות חולים | publisher: leumit | kind: organization | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: cancel by 15th (conflicts with BTL)
- S31: https://www.leumit.co.il/insurance-policies/health-basket/ | סל הבריאות | publisher: leumit | kind: organization | lang: he | last_updated: none shown | fetched: 2026-12-09 | translation: https://www.leumit.co.il/en/insurance-policies/health-basket/ (not fetched) | notes: olim/returning residents have special registration procedures (no detail)
- S32: https://www.leumit.co.il/media/lbahr5ri/חוברת-לאומית-זהב-וכסף-91125.pdf | לאומית כסף/זהב — הסכם לשירותי בריאות נוספים, נובמבר 2025 | publisher: leumit | kind: organization (plan regulations) | lang: he | last_updated: 2025-11 | fetched: 2026-12-09 | translation: none | notes: waiver list without olim
- S33: https://www.leumit.co.il/en/leumit-general/new-oleh-primer-guide/ | New Oleh Primer Guide | publisher: leumit | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: "free basic package for 6 months" oversimplified
- S34: https://www.leumit.co.il/en/ramat-beit-shemesh/ | Leumit Ramat Beit Shemesh | publisher: leumit | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: local branch page; 3 free months of Gold/Silver for olim
- S35: https://www.nbn.org.il/aliyahpedia/government-services/health-care-national-insurance/kupot-cholim-health-plans/ (redirects to /life-in-israel/healthcare-in-israel/kupot-cholim/kupot-cholim/) | Kupot Cholim | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-09 | fetched: 2026-12-09 | translation: none | notes: 90-day shaban waiver, medication advice
- S36: https://www.nbn.org.il/aliyahpedia/government-services/health-care-national-insurance/switching-kupot-cholim/ (redirects to /life-in-israel/healthcare-in-israel/kupot-cholim/switching-kupot-cholim/) | Switching Kupot Cholim | publisher: nbn | kind: organization | lang: en | last_updated: 2025-01-20 | fetched: 2026-12-09 | translation: none | notes: 14-day correction for olim
- S37: https://www.nbn.org.il/your-first-steps-after-making-aliyah/ | Your First Steps After Making Aliyah | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-16 | fetched: 2026-12-09 | translation: none | notes: airport form, 5-7 days to fund branch, A-1/ezrach oleh/katin chozer routing
- S38: https://www.leumit.co.il/en/join-us-new-olim/ | Join Us - Joining Leumit | publisher: leumit | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: contact form only, no procedure
- S39: https://www.meuhedet.co.il/en/join-meuhedet/join-meuhedet/ | Join Meuhedet (English) | publisher: meuhedet | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: no oleh content
