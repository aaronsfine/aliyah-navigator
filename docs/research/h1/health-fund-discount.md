# H1: oleh discount on health-fund charges (quarterly co-payment ceiling, medications)

Fetched 2026-12-12. Researcher: H1 health-fund discount agent. Draft task:
`content/tasks/health/health_oleh_copay_ceiling.yaml` (unverified). Fetched text is in
`.fetch-cache/h1-health/` (gitignored); cache file names are given per source below.

## Summary

Each health fund sets a family ceiling per calendar quarter on co-payments for specialist visits,
hospital outpatient clinics and imaging/testing institutes. The law requires the funds to give a
discount to a new oleh in the first 12 months after aliyah, and the Ministry of Health's 2026
payments circular sets the ceiling for a family that includes such an oleh at half the normal one.
The same circular gives olim 50% off medications for 12 months, and for income-support recipients
from month 13 to month 36. Kol Zchut says the ceiling discount is automatic: the fund's system
stops charging once the ceiling is reached, and the fund sends a quarterly statement. So the task is
a light check: be recorded as an oleh at the fund (Maccabi: show each family member's Teudat Oleh),
then watch the quarterly statement and the pharmacy charges in the first year.

## Task candidates

### health_oleh_copay_ceiling: Check that your health fund gives you the oleh discounts
- Category: health
- Who it applies to: a family that includes a new oleh in the first 12 months after aliyah (F1, F2).
  Ezrach oleh / katin chozer: unclear (F9).
- Rule sketch: `aliyah_basis` in [oleh, ezrach_oleh, katin_chozer] (the last two with a source note
  telling them to ask the fund); window arrival + 0..365 days, not a hard deadline; requires
  `health_register_fund`; per-fund amounts in one general note; a Maccabi-only note on
  `health_fund == maccabi`. Priority optional (the discount is automatic).
- Facts:
  - F1 [applies_if] The law requires discounts or exemptions, among other groups, for a member who is
    a new oleh in the first 12 months after aliyah, whenever a fund sets member payments beyond the
    Second Schedule; such a discount applies to everyone in the group. | sources: nhi_law
    (s.8(a1)(2)(c)(8), (c1)).
  - F2 [applies_if / timing] The family quarterly ceiling for a family one of whose members is a new
    oleh in the first year (or an insured person over the mandatory retirement age) is 50% of the
    family ceiling. | value: 50%, first year | sources: moh_payments_circular_2026 (s.18.2 and each
    fund's table, row 6 / row 5 Leumit); kz_oleh_ceiling; kz_family_ceiling; moia_guide_new_immigrant_2023
    (p.67); clalit_fees; maccabi_payments; maccabi_olim ("for a year from the day of aliyah");
    meuhedet_copay; leumit_deductibles. Agreement: law + gov_health procedure + Kol Zchut + gov_aliyah
    + all four funds.
  - F3 [steps] The ceiling covers co-payments for a secondary (specialist) doctor (incl. psychiatrist,
    and for this purpose dietitians and podiatrists), hospital outpatient clinics, and institutes
    (imaging: X-ray, ultrasound, nuclear medicine, CT, echocardiography, MRI; diagnostic: EEG, EMG,
    audiometry, ergometry; gastroenterology and sleep institutes). Primary doctors (GPs; family
    medicine, pediatrics, internal medicine and gynecology specialists) have no co-payment. | sources:
    moh_payments_circular_2026 (ss.16.2-16.8, 18.1); kz_oleh_ceiling; kz_family_ceiling.
  - F4 [steps] The quarter for the ceiling is the calendar quarter. | sources: moh_payments_circular_2026
    (s.16.6); clalit_fees ("per calendar quarter"); maccabi_payments.
  - F5 [steps] The benefit is automatic: when the family reaches the ceiling, the computer system
    should not charge for further services that quarter; the funds send a quarterly report showing
    the total paid. | sources: kz_oleh_ceiling (automatic); kz_family_ceiling (automatic; quarterly
    report). Kol Zchut only; no fund page says it in these words. Maccabi advises paying by standing
    order (bank or credit card) so the family quarterly ceiling is counted automatically
    (maccabi_payments).
  - F6 [documents / steps] Maccabi: show a Teudat Oleh for each family member to secure each one's
    rights; registration with the fund is retroactive to the aliyah date, and the sooner it is done
    the sooner the reduced co-payment and medication discounts apply. | sources: maccabi_olim
    (single source).
  - F7 [notes_if] 2026 amounts (in force from 1 April 2026, indexed to the 2025 health-cost index):
    | Fund | Normal family ceiling | Family with oleh in year 1 | Fund's own page |
    |---|---|---|---|
    | Clalit | 250.77 | 125.39 | 250 / 125 (updated 30.06.2026) |
    | Maccabi | 266.15 | 132.41 | 266 / 132 (updated 29.07.26) |
    | Meuhedet | 292.57 | 146.28 | 290 / 145 (no date shown; HTML metadata 2017) |
    | Leumit | 313.46 | 156.73 | 313.40 / 156.70 (as of 1 July 2026) |
    sources: moh_payments_circular_2026 (ss.15.1-15.4); each fund's page. Per-fund amounts are
    per-organization rules (owner decision), not conflicts; Clalit, Maccabi and Leumit only round.
    Meuhedet's page differs (see Conflicts). Kol Zchut: the amounts are updated from time to time.
  - F8 [steps] Medications: an insured person gets 50% off medication purchases if an oleh, for the
    first 12 months from aliyah. An income-support recipient (or one who would be but for NII Law
    s.251) who is an oleh between month 13 and month 36 after aliyah also gets 50%. | sources:
    moh_payments_circular_2026 (s.17.8.1.1, 17.8.1.2.2); maccabi_olim (50% off basket medications for
    a year; income-support recipients under retirement age 50% for up to 3 years). Clalit's fee page
    and Leumit's deductibles page do not list an oleh medication discount (they list other groups).
    Whether it is automatic: no source.
  - F9 [notes_if] Who is an oleh for the circular: someone who received an oleh visa or an oleh
    certificate under the Law of Return (s.16.5). The law says only "new oleh". | sources:
    moh_payments_circular_2026; nhi_law. No source addresses ezrach oleh / katin chozer.
  - F10 [notes_if, not used] The 2023 guide adds that, depending on eligibility, there may be
    discounts after the first year and on other services, and points to the Ministry of Health's
    call.gov.il page (unreachable). Covered in part by F8 (income support, months 13-36).
- Agreement: F1-F4 law/procedure + Kol Zchut + funds. F5 Kol Zchut only (two pages, one publisher).
  F6 Maccabi only. F7 procedure + each fund. F8 procedure + Maccabi. F9 procedure only.
- Problems: amounts are 2026 figures and will change at the next yearly update (likely from April
  2027; the circular says only "from 1 April 2026" for this year). The medication discount's
  automatic application is unsourced. The income-support "under retirement age" condition is
  Maccabi's wording only. Ezrach oleh / katin chozer eligibility is unknown.

## Documents

- `doc_teudat_oleh` (exists): Maccabi asks to see each family member's Teudat Oleh to secure the olim
  rights (F6, single source). No new document.

## Questions needed

None. `health_fund` (optional) is used only for the Maccabi standing-order tip. An income-support
question would let the months 13-36 note be targeted; not proposed (the note is short and general).

## Conflicts

- **Meuhedet ceiling amount.** A: normal 292.57, oleh family 146.28 (moh_payments_circular_2026,
  2026-09-23, procedure text, in force from 1 April 2026). B: 290 / 145 (meuhedet_copay, no date
  shown; the page says amounts may change and to call *3833). Law text wins: A is shown (rounded to
  NIS 146 / 293), B is named in a source note. Not a deadline. Resolved `law_wins`, shown_in notes_if.
- **Income support, months 13-36**: circular (no age condition for olim) vs Maccabi ("under
  retirement age"). Not shown as a conflict to the reader: the note gives the circular's rule and
  names Maccabi's wording. Kept open in notes_for_review.

## Hebrew vs English

- Kol Zchut's English page (`/en/Discount_for_New_Immigrants_on_Health_Plan_Services`) now lands on
  the "Information in English" notice: English content removed.
- NBN's Kupot Cholim page (updated 2025-01-23 per the page, dateModified 2026-05-09) does not mention
  the co-payment ceiling or the oleh medication discount at all.
- Leumit's English deductibles page (`/en/insurance-policies/health-basket/health-basket-deductables/`)
  is 404. No English official page was readable.

## Unfetchable / dead

- https://call.gov.il/infocenter/index?page=content&id=GE41 (and the newer
  https://call.gov.il/general_content_page/page/GE41): connection refused in plain fetch and in
  `npm run fetch-rendered`; no archive snapshot since 2025. The Ministry of Health "Kol Habriut"
  ceiling table, linked by Kol Zchut and the 2023 guide. Would add a second official page for F7.
- http://www.health.gov.il/Subjects/UninsuredRights/HealthInsuranceLawRights/GviaKupot/Pages/BikurRofe.aspx
  (linked by Kol Zchut): redirects to https://call.gov.il/ (refused). Dead link on Kol Zchut.
- https://www.gov.il/BlobFolder/policy/sbn04-2022/he/files_circulars_sbn_sbn04_2022.pdf (the 2022
  circular Kol Zchut cites): latest archive snapshot 2025-05-23, older than 12 months; superseded by
  circular 2/2026 anyway. Not used.
- https://www.leumit.co.il/en/insurance-policies/health-basket/health-basket-deductables/: 404.
- gov.il HTML pages (not tried, Cloudflare): https://www.gov.il/he/Departments/General/health_call_center
  (Ministry of Health call center, linked by Kol Zchut). Would upgrade `health_oleh_copay_ceiling`
  (steps F5, notes_if F8).

## Sources

- moh_payments_circular_2026: https://www.gov.il/BlobFolder/policy/sbn02-2026/he/files_circulars_sbn_sbn02-2026.pdf
  | חוזר סמנכ"ל לפיקוח על קופות החולים ושירותי בריאות נוספים 2/2026, עדכון תשלומים בעד שירותי
  בריאות ותרופות לשנת 2026 | publisher: gov_health | kind: law (ministry procedure text) | lang: he |
  last_updated: 2026-09-23 (publication date; in force from 1 April 2026) | fetched: 2026-12-12 (plain
  fetch worked; also archived 2026-11-28) | translation: none | cache: sbn02_2026.pdf,
  sbn02_2026_raw.txt, L.txt | notes: ss.15.1-15.4 fund tables, 16.5 oleh, 16.6 quarter, 17.8 medication
  discounts, 18.1-18.2 ceilings
- nhi_law: https://he.wikisource.org/wiki/חוק_ביטוח_בריאות_ממלכתי | חוק ביטוח בריאות ממלכתי,
  התשנ"ד-1994 | publisher: knesset | kind: law | lang: he | last_updated: 2026-09-09 (last Wikisource
  revision) | fetched: 2026-12-12 | translation: none | cache: nhi_law.raw | notes: s.8(a1)(2)(c)(8),
  (c1)
- kz_oleh_ceiling: https://www.kolzchut.org.il/he/הפחתה_בתקרת_התשלום_לעולים_חדשים_עבור_שירותי_בריאות_בקופות_החולים
  | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-12 |
  translation: English removed (see above); an Arabic version exists | cache: kz_ceiling.html/.txt |
  notes: cites only the NHI Law; the redirect הנחה_לעולים_חדשים_בשירותי_בריאות_של_קופות_החולים lands
  here (kz_alt.html)
- kz_family_ceiling: https://www.kolzchut.org.il/he/תקרת_תשלום_משפחתית_בקופות_החולים | publisher:
  kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-03 | fetched: 2026-12-12 | translation:
  none | cache: kz_family_cap.html/.txt | notes: cites MoH circular 04/2022 (old); links to the four
  funds' pages
- moia_guide_new_immigrant_2023: https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF
  | Guide for the New Immigrant, 9th edition | publisher: gov_aliyah | kind: official | lang: he |
  last_updated: 2023-11-08 | fetched: 2026-12-12 (owner's copy, .fetch-cache/g1/moia-guide-2023.txt,
  p.67) | notes: older; agrees on 50% in the first year
- clalit_fees: https://www.clalit.co.il/he/info/about_site/Pages/sherutim_betashlum.aspx | אגרות עבור
  שירותים ותקרות תשלום | publisher: clalit | kind: organization | lang: he | last_updated: 2026-06-30 |
  fetched: 2026-12-12 | cache: clalit_fees.html/.txt
- maccabi_payments: https://www.maccabi4u.co.il/contact-us/payments/ | ריכוז הסברים על תשלומים
  והשתתפויות עצמיות | publisher: maccabi | kind: organization | lang: he | last_updated: 2026-07-29 |
  fetched: 2026-12-12 | cache: maccabi_payments.html/.txt
- maccabi_olim: https://www.maccabi4u.co.il/contact-us/join_maccabi/new_immigrants/ | עולים חדשים |
  publisher: maccabi | kind: organization | lang: he | last_updated: 2026-05-18 | fetched: 2026-12-12 |
  cache: maccabi_olim.html/.txt
- meuhedet_copay: https://www.meuhedet.co.il/מידע-ללקוח/השתתפויות-ופטורים/שירותים-רפואיים/ |
  שירותים רפואיים | publisher: meuhedet | kind: organization | lang: he | last_updated: none shown
  (HTML metadata 2017-03-28) | fetched: 2026-12-12 | cache: meuhedet_copay.html/.txt | notes: amounts
  differ slightly from the 2026 circular
- leumit_deductibles: https://www.leumit.co.il/insurance-policies/health-basket/health-basket-deductables/
  (reached from Kol Zchut's old link /heb/rights/search/deductible) | publisher: leumit | kind:
  organization | lang: he | last_updated: 2026-07-01 ("correct as of 1 July 2026") | fetched:
  2026-12-12 | cache: leumit_deductible.html/.txt
- Read, not cited in the task: nbn_kupot_cholim https://www.nbn.org.il/life-in-israel/healthcare-in-israel/kupot-cholim/kupot-cholim/
  (no ceiling content; nbn_kupot.txt); MoIA "first steps" PDF
  https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/firststeps_he.pdf (plain fetch
  worked; no ceiling or medication discount; firststeps_he.txt).

## Integration notes for the main session

- **New task:** `health_oleh_copay_ceiling` (content/tasks/health/), unverified, 7 open notes + 1
  resolved (`law_wins`, Meuhedet amount). Requires `health_register_fund`; document `doc_teudat_oleh`.
  Window arrival + 0..365 days, so `phaseOf` puts it in `long_running`.
- **Existing content:** `health_register_fund` / `health_activate_membership` could mention showing the
  Teudat Oleh for each family member at the fund (Maccabi), but this task already does. docs/research/health.md
  `health_choose_fund` F2/F3 (Clalit 125, Maccabi 132; Maccabi medications) are now superseded by
  this note's F7/F8 with the circular as law text.
- **Persona effects:** every `oleh` persona gets one more optional item: family, retiree,
  single_adult, student (arrival 2027-03-01: upcoming, long_running); licensed_professions_2026
  (2026-09-01: open); couple_2023 and teacher_english_2023 (window passed: "Handled, or didn't need
  it?"). minimal / self_employed (`unsure`): "might apply". The Maccabi note shows only with
  `health_fund: maccabi` (no persona sets it). Retiree: the circular gives the same halved ceiling
  to a family with a member over mandatory retirement age; no source says whether the two combine,
  so nothing is said.
- **docs/content-conflicts.md:** next free id in the HEALTH series is **HEALTH-7**.
  - HEALTH-7. Meuhedet's quarterly co-payment ceiling [H1]: circular 2/2026 292.57 / 146.28 (oleh
    family) vs Meuhedet's page 290 / 145 (undated). Law wins (procedure text); task shows the
    circular's figures rounded and names Meuhedet's in a source note. Affects `health_oleh_copay_ceiling`.
  - Under "Per-organization differences": health funds, quarterly co-payment ceiling for an oleh
    family in year 1 (2026): Clalit 125, Maccabi 132, Meuhedet 146, Leumit 157 (circular 2/2026;
    fund pages round). Maccabi-only advice: pay by standing order. Medication discount listed only
    by Maccabi among the funds (circular applies it generally).
- **docs/sources.md (dead / unreadable):** call.gov.il GE41 (both URL forms; connection refused);
  health.gov.il BikurRofe.aspx (redirects to call.gov.il, refused; dead link on two Kol Zchut pages);
  Leumit English deductibles page (404); Kol Zchut's old Leumit link /heb/rights/search/deductible
  redirects (works). New sources to add: moh_payments_circular_2026 under `gov_health`;
  kz_family_ceiling; clalit_fees, maccabi_payments, meuhedet_copay, leumit_deductibles.
- **docs/gov-il-pages.md:** https://www.gov.il/he/Departments/General/health_call_center (low value).
- **Publisher ids:** none new; `gov_health`, `knesset`, `kol_zchut`, `gov_aliyah`, `clalit`, `maccabi`,
  `meuhedet`, `leumit` are all in PUBLISHER_NAMES. Note `gov_health` with kind `law` shows as "the
  Ministry of Health's rules", which reads correctly.
- **Upgrade path to source_checked:** applies_if and timing already rest on law + procedure + Kol
  Zchut; blockers are the open notes (medication discount automatic?, ezrach oleh/katin chozer,
  income-support age condition, single-source Teudat Oleh step, yearly amounts). Removing the
  Maccabi-only advice from steps, or a fund/MoH page confirming it, would clear two of them.
