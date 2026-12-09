# Ministry of Aliyah and Integration benefits and services

Fetched 2026-12-09. Researcher: aliyah-ministry topic agent.

## Summary
Soon after arrival an oleh opens a file at the local Ministry of Aliyah and Integration (MoIA) branch,
bringing the stamped bank-account form so the absorption basket (sal klita) can be paid: a first
payment at the airport (or at the branch for those who became olim inside Israel), then six monthly
bank payments. From month 7 the Housing Ministry pays rent assistance automatically to most renting
olim, and those not working can ask their absorption counselor for income support (dmei kiyum) for
months 7-12 (not retroactive). Free ulpan must be started within 18 months of aliyah; vouchers for
private ulpan, vocational courses, employment centers and student tuition have their own windows
(mostly 10 years, students 36 months). Leaving Israel pauses payments. Ezrach oleh and katin
chozer are in scope with some different rules; returning residents are out of scope for v1 (see
"Future work: returning residents").

## Task candidates

### moia_open_file: Open your file at the local Ministry of Aliyah and Integration branch
- Category: benefits
- Who it applies to: everyone who received a Teudat Oleh or Teudat Zakaut (olim, ezrach oleh,
  katin chozer); former A-1 holders and those who changed status in Israel must also come to get
  the certificate itself (F4).
- Rule sketch: `aliyah_basis` in {oleh, ezrach_oleh, katin_chozer, former_a1/status_change_in_israel};
  due soon after `arrival_date`, after the bank account is opened (banking topic).
- Facts:
  - F1 [steps] Within the first days after arrival the oleh should open an Israeli bank account and
    give the account details to MoIA; the booklet adds a 1-shekel deposit so the account is active
    and that MoIA needs proof of it. | value: first days after arrival (recommendation, no hard deadline found) | sources: S1, S18, S25
  - F2 [steps] Couples must open a joint account and both spouses must be present at the bank (or one
    brings a notarized power of attorney from the other, per the booklet). | sources: S1, S18, S25
  - F3 [steps] Appointment at the local branch is booked by phone at *2994 (NBN says not via the
    myvisit site); one appointment per family, both spouses attend, children do not. | sources: S25 (phone number also S4)
  - F4 [documents] Bring Teudat Oleh/Teudat Zakaut, Teudat Zehut, and the form the bank stamped when the
    account was opened ("Note of Future Bank Account" given at the airport); katin chozer and ezrach oleh
    also bring their Israeli passport; katin chozer and former A-1 also bring passport photos and, if
    status was not approved abroad by the Jewish Agency, a Population Authority printout of entries
    and exits. | sources: S25 (bank-form requirement also S18)
  - F5 [steps] At the meeting the oleh gets the sal klita payment dates, ulpan information and
    referral, local resources; spouses who are Israeli/veteran olim/mishpachat olim are added to a
    joint Teudat Oleh. | sources: S25
  - F6 [where] MoIA information center *2994 or 03-9733333, Sun-Thu 8:30-16:00, answers in Hebrew,
    Russian, English, French, Spanish, Portuguese, Amharic; branches listed on gov.il (unfetchable).
    | sources: S4 (phone also S18)
  - F7 [where] An online personal area for olim and returning residents exists on gov.il (5 languages)
    and is used for ulpan referral, voucher requests and document upload. | sources: S4, S3, S9, S25
  - F8 [steps] If bank details change later, MoIA must be told immediately; KZ advises not changing
    the account in the first years. | sources: S1, S18
  - F9 [cost] No fee mentioned by any source. | sources: none (gap)
- Agreement: F1, F2, F8 agreed by kol_zchut + gov_aliyah booklet + nbn. F3-F5 single source (nbn). F6 kol_zchut + booklet (phone).
- Problems: no official statement of a deadline for the first meeting. Appointment page on gov.il
  (scheduling_an_appointment...) unfetchable.

### moia_sal_klita: Receive the absorption basket (sal klita)
- Category: benefits
- Who it applies to: olim arriving with an oleh visa, ezrach oleh and katin chozer, provided they lived
  in Israel no more than 24 months (consecutive or cumulative) in the 3 years before getting status.
- Rule sketch: `aliyah_basis` in {oleh, ezrach_oleh, katin_chozer} AND proposed `prior_months_in_israel_3y` <= 24;
  amounts from `has_partner`, `children_ages`, `age` (retirement / pre-retirement), proposed single-parent flag.
  Window: payments in months 1-7 after `arrival_date`; claim within 12 months if status obtained in Israel.
- Facts:
  - F1 [applies_if] Eligible: first entry with oleh visa, or recognised as oleh incl. ezrach oleh and
    katin chozer, with at most 24 months in Israel (consecutive or cumulative) in the 3 years before
    status. | value: 24 months / 3 years | sources: S1, S18, S21
  - F2 [applies_if] The 24-month rule does not apply to returning minors, who may be in Israel 4 months
    per calendar year before status (booklet); NBN instead says a katin chozer must have spent less than
    one year in Israel before aliyah. | sources: S18 vs S24 (conflict)
  - F3 [applies_if] Under procedure 1.001, a person who lived in Israel (not as oleh) more than 7 years
    in the 7 years before status gets no MoIA help at all; 3-7 years gives a one-year eligibility for
    ulpan, science, entrepreneurship, employment, Student Authority and soldier grant, and 3 years for
    housing. NBN states sal klita requires no more than 3 years in Israel in the 7 years before aliyah.
    | value: 3 years / 7 years | sources: S19, S24
  - F4 [applies_if] Time in MASA programs and IDF/Sherut Leumi is not counted in the 24 months (NBN);
    the procedure excludes Masa graduates' stay (with Masa confirmation) and stays of under 4 months per
    calendar year. | sources: S21, S19
  - F5 [timing] First installment at Ben Gurion airport (partly cash, partly bank transfer once
    details are given), then 6 monthly bank payments; paid over the first 6 months, between the 1st and
    15th of each month (NBN). The booklet counts this as 7 monthly payments. | sources: S1, S18, S21, S24
  - F6 [timing] Those who become olim after arriving (in Israel) do not get sal klita automatically:
    first payment is a bank deposit from the branch; they must apply at the branch within one year of
    getting oleh status. | value: 12 months from status (deadline) | sources: S18 (deadline), S1, S21, S24 (no airport payment)
  - F7 [timing] Leaving Israel stops payments; they resume only if the oleh returns within the first year
    after aliyah. KZ and the booklet say the oleh must visit the branch (passport with entry stamp) to
    renew and expect ~14 days' wait; NBN says reinstatement is automatic 14 days after return. Not
    returning within 12 months forfeits the rest. | sources: S1, S18, S21, S24 (conflict on automatic vs request)
  - F8 [cost] Amounts (official booklet, figures "updated as of 1 January 2024", 21st edition 2023), totals:
    couple 39,065; single parent 33,126; single 20,491; pre-retirement couple 48,067, single parent 38,912,
    single 25,300; retired couple 32,363, single parent 26,528, single 21,516. Airport cash 2,500 couple /
    2,300 single parent / 1,250 single. Per child: age 0-4 12,120; 4-18 8,049; 18-21 10,673; extra for
    families of 6+ 5,591. | value: NIS, 2024 | sources: S18
  - F9 [cost] Amounts per NBN table "beginning 1 January 2026" (page updated 18 Mar 2026), totals:
    couple 41,359; single parent 35,071; single 21,694; couple within 5 years of retirement 50,888;
    single parent within 5 years 41,196 (no retired columns shown). Children: 0-4 12,831; 4-17 8,521;
    18-21 11,300; family of 6+ extra 5,918. Monthly payment single 3,150, couple 5,806. | value: NIS, 2026 | sources: S21
  - F10 [applies_if] Pre-retirement category: someone eligible for the basket who could get an NII
    old-age pension from month 7 up to 5 years from status (booklet); NBN says the basket is recalculated
    automatically once within 5 years of retirement age, and retirement age (women by birth date, men 67)
    determines the rate regardless of employment. | sources: S18, S21
  - F11 [applies_if] Mishpachat olim (oleh + returning resident spouse): full family basket if children
    born abroad, else single rate; oleh + ezrach oleh/katin chozer gets the couple rate. Split aliyah:
    first spouse gets single rate plus children; difference paid when the rest arrive. | sources: S21 (single source)
  - F12 [applies_if] A baby born after aliyah while payments are running may be added for the remaining
    payments, not retroactively. | sources: S21 (single source)
  - F13 [steps] Sal klita and an NII pension can be received together; the pension must be claimed at
    Bituach Leumi promptly as it is not paid retroactively. | sources: S21 (single source)
  - F14 [timing] Before holidays payments are brought forward about a week; during strikes/emergencies
    the cash part at the airport is larger. | sources: S1
  - F15 [steps] Rent help during the basket period is included in the basket (no separate rent payment
    in months 1-6). | sources: S1, S2
  - F16 [applies_if] Rates are linked to the CPI under the "Absorption Basket Law" 1994 cited by the
    booklet. | sources: S18 (law text not fetched)
  - F17 [where] Problems with payments: contact the local MoIA branch. | sources: S1, S18
- Agreement: F1 kol_zchut + gov_aliyah booklet + nbn. F5 all three. F6 deadline single source (booklet); no-airport-payment agreed by nbn + kol_zchut. F7 conflict. F8 single official source, stale year; F9 single (nbn). F3 procedure + nbn.
- Problems: no 2025/2026 official table fetched (gov.il absorption_basket page unfetchable). NBN page is
  internally inconsistent (intro says new rates from 1 Jan 2025, table header says 2026; split-aliyah text
  says single gets 21,194, table says 21,694). Child age band 4-18 (booklet) vs 4-17 (NBN). Procedure 1.001
  PDF text has scrambled digits in section numbers; values quoted were cross-checked where possible.
  Supplementary grant page ("מענק משלים לסל קליטה") was removed from KZ because the right no longer exists (S15).

### moia_dmei_kiyum: Apply for income support (dmei kiyum) for months 7-12 if not working
- Category: benefits
- Who it applies to: olim in their first year whose basket has ended and who are unemployed or earn
  below a ceiling, plus special groups (pre-retirement, single parents, pregnant/post-birth, ill, carers,
  disabled). Excludes people at retirement age, students in academic frameworks, and those whose spouse
  earns above minimum wage (NBN).
- Rule sketch: `work_situation` includes not_working (or low income); `age` < retirement age;
  `work_situation` not student; window months 7-12 after `arrival_date`; apply in month 7.
- Facts:
  - F1 [timing] MoIA gives income support in the second half of the first year, only after the basket
    ends; it is only for the first year. | value: months 7-12 | sources: S1, S18, S26, S10, S11
  - F2 [timing] Not paid retroactively (NBN), so apply in month 7; KZ says a late application (after
    month 7) may get one retroactive month on the counselor's recommendation. | sources: S26 vs S10, S11 (partial conflict)
  - F3 [steps] Not automatic: apply through the personal absorption counselor; NBN says the recipient must
    check in with the counselor every month. | sources: S18, S26, S10
  - F4 [applies_if] Pre-retirement group (KZ): women 55-60, men 60-65, neither spouse working or in a
    course, no help from entrepreneur funds, no car unless NII mobility allowance. | sources: S10 (single source)
  - F5 [applies_if] Single-parent group (KZ): age 18 to retirement, youngest child up to 7 living with
    the parent, not registered as job seeker, no car (unless mobility), divorced/widowed/unmarried or
    spouse not in Israel / imprisoned / left, or recognised domestic-violence victim living apart. | sources: S11 (single source)
  - F6 [cost] KZ: 1,730-4,400 NIS a month (stated "as of 2021"); single-parent group 2,897-4,400. NBN chart
    (undated, page updated July 2025): 1,524 (single, head under 55) up to 4,400 (single parent + 2 children,
    head 55+); income ceilings 2,680 (1 person) to 4,836 (4+). | sources: S10, S11 vs S26 (conflict / stale)
  - F7 [applies_if] Olot who gave birth in the first year can receive it from month 7 or from birth
    (later of the two) through month 12. | sources: S26 (single source)
  - F8 [applies_if] Olim still in their first ulpan when the second year starts may have it extended while
    they attend. | sources: S26 (single source)
  - F9 [applies_if] Olim not receiving a basket may be eligible from the start. | sources: S18 (single source)
  - F10 [timing] After month 12, check NII (Bituach Leumi) income support instead. | sources: S10, S11, S18, S26
  - F11 [documents] Teudat Zehut, Teudat Oleh (listing the children for single parents), NII mobility
    approval if owning a car. | sources: S10, S11
  - F12 [steps] A one-off crisis grant from the district manager's fund can be requested via the
    counselor (see moia_crisis_grant). | sources: S10, S11
- Agreement: F1 kol_zchut + booklet + nbn. F2 conflict (nbn vs kol_zchut). F6 conflict, both possibly stale.
- Problems: amount tables on gov.il (income_insurance_needy_tables, havtachat_hacnasa_) unfetchable; KZ
  figures are 2021.

### housing_rent_assistance_olim: Make sure rent assistance starts after the basket
- Category: housing
- Who it applies to: olim, ezrach oleh and katin chozer with a valid certificate who rent and own no
  home (NBN: none owned within 10 years before aliyah), in a locality where aid is given; not while
  receiving the basket, not in public housing, absorption-center housing, or MoD rent aid.
- Rule sketch: `aliyah_basis` in {oleh, ezrach_oleh, katin_chozer}; proposed `housing_situation` = renting;
  start month 7 (arrival from 2024-03-01) or 8 (arrival up to 2024-02-29) after `arrival_date`.
- Facts:
  - F1 [timing] Automatic Housing Ministry rent allowance from month 8 for arrivals up to 29 Feb 2024,
    from month 7 for arrivals from 1 Mar 2024. | sources: S2, S22, S24
  - F2 [timing] Duration: arrivals to 29 Feb 2024 mostly to end of year 5 (single parents year 6);
    arrivals from 1 Mar 2024 until month 30 (KZ, NBN rights page); NBN rental page also says eligibility
    "up to four years". | sources: S2, S24 vs S22 (conflict)
  - F3 [cost] From 1 Mar 2024 (NBN): basic 363 single / 659 couple / 739 single parent per month; priority
    areas, Negev and Galilee add 973 / 1,341 / 1,500. Earlier arrivals: tiered table decreasing by year.
    KZ: never above 95% of the rent. | sources: S22 (amounts, single source), S2 (95% cap)
  - F4 [applies_if] Soldiers/Sherut Leumi: from 1 Mar 2024, 500 NIS (750 for lone soldiers) and lone
    soldiers keep it after release for the length of service; enlisting within 30 months keeps aid during
    service up to 36 months. | sources: S22, S2
  - F5 [steps] Not automatic when marital status changed since aliyah or married to an Israeli/veteran
    oleh: open a file at a rent-assistance company to get a Teudat Zakaut (NBN: 30 NIS cash fee, up to 3
    months retroactive). Leavers of an absorption center must send a leaving confirmation. Bank changes
    must be reported to the Housing Ministry directly. | sources: S22, S2
  - F6 [timing] Travel abroad of 2 months or more suspends payments until the oleh notifies the Housing
    Ministry; no extension of eligibility. | sources: S22 (single source)
  - F7 [applies_if] Immigrants who arrived at retirement age get it if living on old-age pension with
    income supplement (or Nazi victims up to 49% disability), even when living with first-degree family;
    extended indefinitely for those on NII allowances defined as without housing. | sources: S2, S22
  - F8 [where] Rent-aid hotline *2310 (KZ); Housing Ministry hotline *5442 (NBN). | sources: S2, S22
- Agreement: F1 kol_zchut + nbn. F2 conflict. F3 amounts single source; procedure 08/04 cited by KZ not fetched.
- Problems: probably belongs to the housing topic; included because it follows the basket. KZ page last
  updated March 2025.

### moia_ulpan: Register for a free ulpan (Hebrew course)
- Category: education
- Who it applies to: olim aged 17 and over.
- Rule sketch: `age` >= 17; window: start within 18 months of `arrival_date` (24 months if on NII income
  support); recommend registering at the first MoIA meeting.
- Facts:
  - F1 [applies_if] New olim from age 17 are entitled to free study in ulpanim run jointly by MoIA, the
    Education Ministry and the Jewish Agency. | value: 17+ | sources: S3, S24 (free)
  - F2 [timing] Entitlement lasts 18 months from aliyah; 24 months for olim supported by / receiving NII
    income support; extensions can be requested at the branch for pregnancy and birth, childcare, moving,
    family distress or illness. | value: 18 months (deadline) | sources: S3, S24
  - F3 [steps] 420-450 hours (ulpan aleph); morning ulpan about 5 months, 5 days a week (NBN: 5 hours a day);
    evening ulpan up to 10 months, 3 days a week. | sources: S3, S23, S24
  - F4 [steps] Register through the local branch's absorption counselor or the online personal area;
    classes open only with enough students, otherwise referral to another area; NBN says the address on the
    Teudat Zehut determines the ulpan location. | sources: S3, S24, S25
  - F5 [cost] Free; travel to ulpan is included in the basket for basket recipients; others may get travel
    costs if the ulpan is outside their town. Booklet: ulpan funds go directly to the ulpan. | sources: S3, S18
  - F6 [applies_if] Olim in morning ulpan 5 days a week can get NII income support without reporting to
    the employment bureau (document: proof of ulpan attendance). | sources: S29, S5
  - F7 [steps] Passing the final exam gives seniority months in government/public jobs equal to months
    studied. | sources: S3 (single source)
- Agreement: F1, F2, F3 kol_zchut + nbn. F4 partly single.
- Problems: ulpan procedure 12.191 and gov.il ulpan page unfetchable; KZ page last updated March 2025.

### moia_private_ulpan_voucher: Optional voucher for private Hebrew study
- Category: education
- Who it applies to: olim 17+ within 10 years of status (15 for olim from Ethiopia, Yemen, Bnei Menashe).
- Rule sketch: `age` >= 17 and `arrival_date` within 10 years; optional.
- Facts:
  - F1 [applies_if] KZ: voucher before, after or instead of ulpan aleph, up to the amount paid and max
    5,000 NIS, course up to 6 months (8 by prior written approval), minimum hours by group size
    (320 / 260 / 150). | sources: S3
  - F2 [applies_if] NBN: private ulpan usually 200 hours, up to 6 months, up to 12 students; in the first
    2 years only after completing a public ulpan; 2-10 years after aliyah no prerequisite but a
    non-refundable 200 NIS copay. | sources: S23
  - F3 [steps] Get eligibility approval from the counselor or personal area first (letter valid 3 months),
    register, pay only after written enrollment, then submit receipt and documents. Reimbursement: KZ 3
    payments (40/30/30 with 60% and 80% attendance and final exam; 60+ may skip the exam), within one year
    of finishing; NBN 2 installments. | sources: S3 vs S23 (conflict)
- Agreement: conflict between kol_zchut (updated 2025-03) and nbn (updated 2025-10) on hours, payments, copay.
- Problems: gov.il heb_studies page unfetchable; rules may have changed in 2025 (NBN newer).

### moia_employment_center: Employment counseling at a MoIA employment center
- Category: work
- Who it applies to: olim (10 years from aliyah) who are academics or professionals not working in
  their field, part-time, or under-employed.
- Rule sketch: `work_situation` in {not_working, employee}; within 10 years of `arrival_date`; optional.
- Facts:
  - F1 [applies_if] Eligibility window: olim up to 10 years from aliyah. | sources: S6 (single source)
  - F2 [steps] Services after an occupational psychologist assessment: career counseling and assessment,
    occupational Hebrew, job-search workshop, professional retraining with MoIA participation, placement
    support. Centers are run by contractors chosen by tender. | sources: S6, S4
  - F3 [where] Contact the nearest employment center (list on gov.il, unfetchable). | sources: S6
- Agreement: single source (kol_zchut, updated 2025-12) for the window.
- Problems: gov.il employment_centers pages unfetchable.

### moia_vocational_voucher: Vocational training voucher
- Category: work
- Who it applies to: olim with Hebrew at ulpan-aleph level (or exempted by a learning-disability
  approval), within 10 years of status (15 for Ethiopian olim); katin chozer and children of olim only
  if they got status at 15+. Must be unemployed, under-employed, in a profession
  without demand, referred by an employment center, or upgrading skills.
- Rule sketch: within 10 years of `arrival_date`; proposed `hebrew_level`; `work_situation`.
- Facts:
  - F1 [cost] Up to 7,000 NIS and no more than 80% of the course cost; once per eligibility period;
    subject to budget. | sources: S9 (single source; procedure 6.116 cited, not fetched)
  - F2 [steps] Check eligibility with the counselor or apply in the personal area with the listed
    documents; institution must be government-recognised or commit to placement. | sources: S9
- Agreement: single source.
- Problems: gov.il voucher_project page and document list unfetchable.

### moia_student_authority: Tuition funding through the Student Authority
- Category: education
- Who it applies to: olim, children of olim, ezrach oleh and katin chozer accepted to a recognised
  institution; start within 36 months of status (army/national service excluded); BA/technician
  up to age 27, MA up to 30.
- Rule sketch: `work_situation` includes student or proposed `plans_to_study`; `age` at start; within 36
  months of `arrival_date`.
- Facts:
  - F1 [timing] Start studies within 36 months of status, not counting military/national service. | sources: S13, S24
  - F2 [applies_if] Age limits: BA, technician or certificate up to 27; MA or retraining up to 30. | sources: S13, S24
  - F3 [steps] Online application every academic year; deadlines: new students semester A by 10 Nov,
    continuing students by 1 Oct, semester B by 1 Apr, summer by 15 Aug; social-community service (shachak)
    required. | sources: S13 (single source)
  - F4 [documents] Acceptance letter, prior education certificates, army/national service confirmation
    or deferral/exemption; continuing students need a transcript averaging 60+. | sources: S13
  - F5 [where] Student Authority (MoIA with the Jewish Agency), four regional units. | sources: S12
- Agreement: F1, F2 kol_zchut + nbn. F3, F4 single source.
- Problems: overlaps the education topic.

### moia_business_support: Business / entrepreneur support for olim
- Category: work
- Who it applies to: olim up to 10 years (NBN) wanting to open a business; `work_situation` includes self_employed.
- Rule sketch: `work_situation` includes self_employed; within 10 years of `arrival_date`.
- Facts:
  - F1 [steps] NBN: MATI offices give olim up to 10 years free counseling, subsidised courses, loan
    guidance and up to 20 hours of business mentoring funded by MoIA. | sources: S27
  - F2 [applies_if] KZ removed its page on MoIA business consulting by the Netanya and Holon
    entrepreneurship centers (April 2026) because those rights ended; KZ's MoIA page still lists
    entrepreneurship help (advice, loans, courses). | sources: S7, S4 (conflict with S27)
- Agreement: conflict.
- Problems: current status unclear; gov.il startup and business-info-center pages unfetchable. Do not
  publish as a task without an official source.

### moia_crisis_grant: Grant for olim in crisis
- Category: benefits
- Who it applies to: olim within 10 years (15 for Ethiopia/Yemen/Bnei Menashe), judged "in need" by
  the district manager, area manager or district social worker.
- Rule sketch: informational only; no questionnaire trigger (sensitive).
- Facts:
  - F1 [cost] Up to two grants, each 1,000-2,500 NIS by population group. | sources: S14 (amounts), S20 (two approvals, groups)
  - F2 [steps] Request through the personal absorption counselor with a letter describing the crisis
    and a 3-month bank statement (exceptions for terror/military bereavement). | sources: S20, S14
- Agreement: kol_zchut + MoIA procedure 4.063.
- Problems: low priority for a checklist.

## Documents
- Teudat Oleh / Teudat Zakaut: issued at the airport for olim arriving from abroad; at the branch for
  former A-1 holders, olim b'sheinit, split-aliyah spouses arriving later. | sources: S25
- Bank "Note of Future Bank Account" given at the airport, stamped by the bank, shown at MoIA. | sources: S25, S18 (proof of shekel deposit)
- Teudat Oleh serves as ID for 30 days from issue (booklet: by law). | sources: S18 (NBN: oleh can often open bank account without TZ within 30 days, S25)
- For katin chozer / former A-1: passport photos and Population Authority entry/exit printout. | sources: S25
- No apostille/translation requirements found for MoIA steps themselves.

## Questions needed
- `aliyah_basis` (single; sensitive: no). v1 options supported by sources: oleh (arrived with oleh
  visa), ezrach_oleh, katin_chozer. Needed by all tasks; documents and windows differ (S1, S18, S21,
  S24, S25).
- `status_obtained_in_israel` (boolean or single with "Not sure"; sensitive: no): got oleh status
  after arriving (former A-1, aliyah from within Israel) or oleh b'sheinit. No airport payment;
  basket must be claimed at a branch within 12 months; Teudat Oleh/Zakaut issued at the branch.
  Tasks: moia_open_file, moia_sal_klita (S18, S24, S25).
- Absorption basket eligibility: derive, don't ask directly. The sources tie the basket to status:
  oleh (first entry with oleh visa or recognised as oleh), ezrach oleh and katin chozer (S1, S18, S21),
  subject to a prior-stay condition (at most 24 months in Israel in the 3 years before status; for
  katin chozer a yearly 4-month allowance instead; procedure 1.001 cuts or removes help for 3-7 / 7+
  years in Israel in the 7 years before status) (S1, S18, S19, S24). The law/procedure itself
  (procedure 14.211, "Absorption Basket Law" 1994 cited in S18) was not fetched, so this mapping
  rests on the booklet, KZ and NBN. Proposed derivation: eligible if `aliyah_basis` in
  {oleh, ezrach_oleh, katin_chozer} AND `prior_stay_in_israel` is "none or short". If the answer is
  "Not sure", show moia_sal_klita with "check with your absorption counselor".
- `prior_stay_in_israel` (single; sensitive: no): options "No or only short visits", "Yes, more
  than about 2 years in total in the 3 years before aliyah", "Not sure". Tasks: moia_sal_klita
  (and the reduced-eligibility rule for all MoIA tasks, S19).
- `partner_status` (single; sensitive: no): none, oleh_same_time, oleh_arriving_later (split aliyah),
  israeli_citizen, veteran_oleh, non_oleh, returning_resident (spouse only; affects the oleh's basket
  rate, S21). Basket rate, rent-aid automation and single-parent status depend on it (S21, S22, S11).
- `housing_situation` (single; sensitive: no): renting, absorption_center, living_with_family, owns_home.
  Rent assistance (S2, S22).
- `hebrew_level` (single; sensitive: no): none, basic, ulpan_aleph_or_better. Voucher eligibility (S9, S3).
- `plans_to_study` (boolean; sensitive: no) if `work_situation` student is not enough (S13).
- `receives_nii_income_support` (boolean; sensitive: yes): extends ulpan window to 24 months and rent aid (S3, S2). Low priority.

## Future work: returning residents (out of scope for v1)
- MoIA defines a returning resident for its help as an Israeli citizen 17+ abroad at least 2 years
  (3 for entrepreneurs/scientists), visiting at most 4 months a year; status is set at a branch
  from passport stamps and Interior Ministry records, with an optional online pre-check in the 6
  months before return (S8).
- Different windows: employment center 2 years, vocational voucher 2 years (after 5+ years abroad),
  crisis grant 24 months, MoIA income support at most 3 months (S6, S9, S14, S20, S18).
- No task candidates and no years-abroad question proposed, per the v1 decision.

## Conflicts
- Basket reinstatement after travel abroad: request at branch with passport, ~14 days (KZ 2026-10-21;
  booklet 2023) vs automatic after 14 days (NBN 2026-03-25 / 2026-03-18). Official booklet + KZ should
  win (official source); tell users to visit the branch.
- Katin chozer prior stay: 4 months per calendar year allowed (booklet 2023) vs less than one year total
  (NBN 2026). Official booklet wins; procedure 1.001 also mentions the 4-month yearly allowance.
- Basket child age band: 4-18 (booklet, 2024 figures) vs 4-17 (NBN, 2026 figures). Unresolved.
- Basket amounts: 2024 official vs 2026 NBN; different years, not a true conflict, but no official 2026
  table fetched. NBN internal inconsistency (single 21,194 vs 21,694; 2025 vs 2026 header).
- Rent assistance for arrivals from 1 Mar 2024: until month 30 (KZ 2025-03-02; NBN rights 2026-03-25)
  vs "up to four years" (NBN rental page, text updated 2025-09-03). Two pages agree on month 30.
- Dmei kiyum: not retroactive at all (NBN 2025-07) vs one retroactive month on counselor approval (KZ
  2025-03); amounts 1,730-4,400 (KZ, 2021 figures) vs 1,524-4,400 (NBN, undated). Need official table.
- Private ulpan voucher terms: KZ (2025-03) vs NBN (2025-10): hours, group size, 3 vs 2 reimbursement
  payments, 200 NIS copay, public ulpan prerequisite in first 2 years. NBN is newer; no official text.
- Business support: KZ says MoIA business consulting centers ended (2026-04) vs NBN MATI free services
  for olim up to 10 years (page modified 2026-06). Unresolved.

## Hebrew vs English
- Kol Zchut English (e.g. /en/Absorption_Basket): all English content removed on 2 Feb 2023 (S28); no
  English KZ pair exists for any page here.
- MoIA "The Absorption Basket" booklet: only the English edition was archived (S18); the Hebrew edition
  and the Hebrew "Guide for the New Immigrant" have no snapshot, so no comparison possible.
- Hebrew KZ vs English NBN: NBN omits the 18-month ulpan extension reasons, the 24-month window for NII
  recipients, the one-year deadline to claim the basket when status is obtained in Israel, and the 95%
  cap on rent aid; NBN adds details missing in KZ (appointment by *2994, documents, mishpachat olim and
  split-aliyah rates, newborn rule).
- gov.il English and Hebrew pages could not be compared (blocked).

## Unfetchable / dead
gov.il HTML (Cloudflare, not attempted per rules; URLs from KZ/NBN links and search; '->' names the task ids each would upgrade):
- https://www.gov.il/he/Departments/General/absorption_basket (basket amount tables, current year) -> moia_sal_klita
- https://www.gov.il/he/Departments/Guides/eligibility_for_assistance_definitions (eligibility definitions) -> moia_sal_klita, moia_open_file
- https://www.gov.il/he/service/service_entitlement_calculator (entitlement calculator) -> moia_sal_klita, moia_dmei_kiyum
- https://www.gov.il/he/pages/sal-klita-card (airport prepaid card) -> moia_sal_klita
- https://www.gov.il/he/departments/Bureaus?OfficeId=27db3169-ab0e-490c-af70-6d03133cb1f3 (branch list) -> moia_open_file
- https://www.gov.il/en/service/scheduling_an_appointment_to_the_ministry_of_aliyah_and_integration (appointments) -> moia_open_file
- https://www.gov.il/en/service/check-for-eligibility-status ; https://www.gov.il/he/Departments/General/change-of-status-to-oleh (status change in Israel) -> moia_open_file, moia_sal_klita
- https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents ; https://www.gov.il/he/Departments/General/personal_area (personal area) -> moia_open_file, moia_ulpan, moia_private_ulpan_voucher, moia_vocational_voucher
- https://www.gov.il/he/Departments/General/ulpan_main ; https://www.gov.il/he/departments/general/heb_studies ; https://www.gov.il/he/Departments/DynamicCollectors/hebrew_language_institutions (ulpan and vouchers) -> moia_ulpan, moia_private_ulpan_voucher
- https://www.gov.il/he/Departments/General/income_insurance_needy ; .../income_insurance_needy_tables ; https://www.gov.il/en/pages/havtachat_hacnasa_ (income support amounts) -> moia_dmei_kiyum
- https://www.gov.il/he/Departments/General/olim_rental_aid ; https://www.gov.il/he/Departments/General/rental_assistance_to_olim ; https://www.gov.il/he/pages/rental-assistance-for-olim (rent aid tables) -> housing_rent_assistance_olim
- https://www.gov.il/he/Departments/General/employment_centers ; .../list_of_employment_centers ; https://www.gov.il/he/pages/voucher_project (employment, vouchers) -> moia_employment_center, moia_vocational_voucher
- https://www.gov.il/en/service/establishing-startup-new-immigrants-returning-residents ; https://www.gov.il/en/service/new-immigrants-returning-residents-business-info-center (business) -> moia_business_support
- https://www.gov.il/he/service/application_for_recognition_as_returning_resident (returning residents) -> none in v1 (future work)
- https://www.gov.il/he/Departments/General/students_eligibility (Student Authority) -> moia_student_authority
gov.il PDFs with no snapshot in the last 12 months (CDX checked); tasks they would upgrade: 14.211, peirut0100107 -> moia_sal_klita; 372 / 12.191 -> moia_ulpan, moia_private_ulpan_voucher; 61161full / 6119full -> moia_vocational_voucher, moia_ulpan (travel grant); guide-for-the-new-immigrant-HE, ALIYA-TOVA-en, First Steps -> moia_open_file, moia_sal_klita, moia_ulpan; olpan2019 -> moia_ulpan; nohal_0804 -> housing_rent_assistance_olim; 17001full -> none in v1:
- https://www.gov.il/BlobFolder/generalpage/procedures_draft_3/he/14.211.pdf (basket procedure 14.211; no snapshot at all)
- https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/peirut0100107.pdf (procedure 1.001 ch.7; last snapshot 2023)
- https://www.gov.il/BlobFolder/policy/ulpanim_procedures/he/372.pdf (last 2024); ulpan procedure 12.191 (none)
- https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/17001full.pdf (returning residents; none)
- https://www.gov.il/BlobFolder/generalpage/employment_draft/he/61161full.pdf ; .../employment_draft_2/he/6119full.pdf (none recent)
- https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF (none)
- https://www.gov.il/BlobFolder/guide/new-olim-rights-guide/he/ALIYA-TOVA-en.pdf (none; archive briefly offline during check)
- https://www.gov.il/BlobFolder/generalpage/firststeps_guides/en/First%20Steps_2018.pdf (2018 edition; not used)
- https://www.gov.il/BlobFolder/generalpage/firststeps_guides/en/olpan2019%20-en.pdf (snapshot 2025-06-22, older than 12 months; not used)
- https://www.gov.il/BlobFolder/policy/nohal_0804_moch/he/documents_nohal_0804.pdf (Housing Ministry procedure 08/04; not checked)
Dead / removed:
- https://archive.jewishagency.org/aliyah-benefits/program/8246 and .../8311: redirect to the Jewish Agency home page (benefit pages gone).
- https://www.nbn.org.il/making-aliyah/the-aliyah-process/benefits-affected-by-previous-stays-in-israel/ : HTTP 500 (would have covered prior-stay rules).
- KZ pages removed as rights ended: S15 (supplementary basket grant), S16 (basket-loan exemption), S7 (business consulting).
- KZ English site removed 2023 (S28).

## Sources
- S1: https://www.kolzchut.org.il/he/סל_קליטה | סל קליטה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-10-21 | fetched: 2026-12-09 | translation: none (EN removed) | notes: cites procedure 14.211 (unfetchable)
- S2: https://www.kolzchut.org.il/he/סיוע_בשכר_דירה_לעולים | סיוע בשכר דירה לעולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: cites Housing Ministry procedure 08/04
- S3: https://www.kolzchut.org.il/he/מימון_לימודי_השפה_העברית_באולפן_לעולים_חדשים | מימון לימודי השפה העברית באולפן | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-10 | fetched: 2026-12-09 | translation: none | notes: cites procedures 12.191, 372, 6.119
- S4: https://www.kolzchut.org.il/he/משרד_העלייה_והקליטה | משרד העלייה והקליטה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-14 | fetched: 2026-12-09 | translation: none | notes: contact details, service areas
- S5: https://www.kolzchut.org.il/he/עולים | עולים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-31 | fetched: 2026-12-09 | translation: none | notes: index only
- S6: https://www.kolzchut.org.il/he/מרכז_תעסוקה_לעולים_ותושבים_חוזרים | מרכז תעסוקה לעולים ותושבים חוזרים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-10 | fetched: 2026-12-09 | translation: none | notes:
- S7: https://www.kolzchut.org.il/he/ליווי_וייעוץ_עסקי_לעולים_ותושבים_חוזרים | ליווי וייעוץ עסקי (removed) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-04-16 | fetched: 2026-12-09 | translation: none | notes: page says the rights ended
- S8: https://www.kolzchut.org.il/he/הגדרת_תושב_חוזר_-_משרד_הקליטה | הגדרת תושב חוזר - משרד הקליטה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-08 | fetched: 2026-12-09 | translation: none | notes:
- S9: https://www.kolzchut.org.il/he/השתתפות_במימון_הכשרה_מקצועית_(ואוצ'רים)_לעולים_ותושבים_חוזרים | ואוצ'רים להכשרה מקצועית | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-03-11 | fetched: 2026-12-09 | translation: none | notes: cites procedures 6.116, 1.001 (18.11.2025), 17.001
- S10: https://www.kolzchut.org.il/he/תשלום_הבטחת_קיום_לעולים_מתחת_לגיל_65 | הבטחת קיום לעולים מתחת לגיל 65 | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: amounts stated as 2021 (stale)
- S11: https://www.kolzchut.org.il/he/תשלום_הבטחת_קיום_למשפחות_עולים_שבראשן_הורה_עצמאי_(משפחות_חד_הוריות) | הבטחת קיום להורה עצמאי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none | notes: amounts 2021 (stale)
- S12: https://www.kolzchut.org.il/he/המינהל_לסטודנטים_עולים | המינהל לסטודנטים עולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-08 | fetched: 2026-12-09 | translation: none | notes:
- S13: https://www.kolzchut.org.il/he/מימון_שכר_לימוד_לסטודנטים_עולים | מימון שכר לימוד לסטודנטים עולים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-12-10 | fetched: 2026-12-09 | translation: none | notes:
- S14: https://www.kolzchut.org.il/he/מענק_לעולים_ותושבים_חוזרים_במצבי_משבר_(נזקקים) | מענק לעולים במצבי משבר | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-11-13 | fetched: 2026-12-09 | translation: none | notes: cites procedure 4.063
- S15: https://www.kolzchut.org.il/he/מענק_משלים_לסל_קליטה | מענק משלים לסל קליטה (removed) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-04-05 | fetched: 2026-12-09 | translation: none | notes: right no longer exists
- S16: https://www.kolzchut.org.il/he/פטור_מהחזר_הלוואת_סל_קליטה_למקבלי_גמלת_זיקנה_מיוחדת | פטור מהחזר הלוואת סל קליטה (removed) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-04-21 | fetched: 2026-12-09 | translation: none | notes: right ended
- S17: https://www.kolzchut.org.il/he/תושבים_חוזרים | תושבים חוזרים (portal) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: none captured | fetched: 2026-12-09 | translation: none | notes: index only
- S18: https://web.archive.org/web/20261008024008id_/https://www.gov.il/BlobFolder/generalpage/firststeps_guides_tuota/he/SAL_KLITA_eng_WEB.pdf | The Absorption Basket (booklet, 21st ed., 2023) | publisher: gov_aliyah | kind: official | lang: en | last_updated: 2026-10-08 (snapshot); tables "as of 1 Jan 2024" | fetched: 2026-12-09 | translation: Hebrew edition not found | archived_from: https://www.gov.il/BlobFolder/generalpage/firststeps_guides_tuota/he/SAL_KLITA_eng_WEB.pdf | notes: amounts are 2024; table layout garbled in text extraction, totals verified by sum
- S19: https://web.archive.org/web/20251030190433id_/https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/tkufa0100108.pdf | נוהל 1.001 כללי הסיוע היסודיים, פרק תקופת הזכאות | publisher: gov_aliyah | kind: law | lang: he | last_updated: 2025-10-30 (snapshot, ~13 months old) | fetched: 2026-12-09 | translation: none | archived_from: https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/tkufa0100108.pdf | notes: PDF font scrambles section numbers and the update date; snapshot slightly older than the 12-month window
- S20: https://web.archive.org/web/20260911142727id_/https://www.gov.il/BlobFolder/generalpage/procedures_draft_2/he/4.063.pdf | נוהל 4.063 מענקים לעולים נזקקים | publisher: gov_aliyah | kind: law | lang: he | last_updated: in force 2022-04-27; snapshot 2026-09-11 | fetched: 2026-12-09 | translation: none | archived_from: https://www.gov.il/BlobFolder/generalpage/procedures_draft_2/he/4.063.pdf | notes:
- S21: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/sal-klita-calculator/ | Sal Klita Calculator | publisher: nbn | kind: organization | lang: en | last_updated: 2026-03-18 (page text) | fetched: 2026-12-09 | translation: none | notes: internal inconsistencies (see Conflicts)
- S22: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/rental-assistance/ | Rental Assistance | publisher: nbn | kind: organization | lang: en | last_updated: 2025-09-03 (page text; modified 2026-05-10) | fetched: 2026-12-09 | translation: none | notes:
- S23: https://www.nbn.org.il/life-in-israel/learning-hebrew/ulpan/ | Ulpan and Hebrew Learning Resources | publisher: nbn | kind: organization | lang: en | last_updated: 2025-10-28 | fetched: 2026-12-09 | translation: none | notes:
- S24: https://www.nbn.org.il/life-in-israel/government-services/rights-and-benefits/ | Aliyah Rights and Benefits | publisher: nbn | kind: organization | lang: en | last_updated: 2026-03-25 | fetched: 2026-12-09 | translation: none | notes: student section dated 2024-09-26
- S25: https://www.nbn.org.il/making-aliyah/the-aliyah-process/post-aliyah-guides/ | Your First Steps After Making Aliyah | publisher: nbn | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes:
- S26: https://www.nbn.org.il/life-in-israel/employment/employee-rights-and-benefits/unemployment-benefits-for-new-olim/ | Unemployment Benefits for New Olim | publisher: nbn | kind: organization | lang: en | last_updated: 2025-07-28 | fetched: 2026-12-09 | translation: none | notes: amount chart undated
- S27: https://www.nbn.org.il/aliyahpedia/employment-israel/business-entrepreneurship/running-a-small-business-in-israel/ | Running a Small Business in Israel | publisher: nbn | kind: organization | lang: en | last_updated: none shown (modified 2026-06-04) | fetched: 2026-12-09 | translation: none | notes: conflicts with S7
- S28: https://www.kolzchut.org.il/en/Absorption_Basket | (notice: English content removed 2 Feb 2023) | publisher: kol_zchut | kind: kol_zchut | lang: en | last_updated: 2023-07-12 | fetched: 2026-12-09 | translation: S1 | notes: no content
- S29: https://www.kolzchut.org.il/he/פטור_מהתייצבות_בלשכת_התעסוקה_לצורך_קבלת_הבטחת_הכנסה | פטור מהתייצבות בלשכת התעסוקה | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-09-30 | fetched: 2026-12-09 | translation: none | notes: NII rule for ulpan students
