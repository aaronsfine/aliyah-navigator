# H3: disability (allowances, the disabled parking card, services)

Fetched 2026-12-13. Researcher: H3 disability agent. Draft tasks (unverified):
`content/tasks/benefits/btl_disability_olim.yaml` and
`content/tasks/family/btl_disabled_child_allowance.yaml`. Fetched text is in
`.fetch-cache/h3-disability/` (gitignored); cache file names are given per source below.

## Summary

Bituach Leumi's disability insurance covers Israeli residents aged 18 to retirement age. For olim
the law adds special rules: an oleh whose inability to work began before aliyah is still covered,
but BTL does not consider a general disability claim until 9 months after the person became an
oleh, and the pension starts no earlier than 12 months after; income earned abroad is ignored. To
bridge the first year, olim who depend heavily on help from others get a special services allowance
for olim from day 91 and a special disability pension for olim from day 181, to the end of the first
year, assessed by dependence and not by medical percentage. A disabled child allowance is paid for
the child of an insured resident; BTL tells olim it runs from the filing date, so to claim right
after aliyah. The disabled parking card is issued by the Ministry of Transport (some BTL benefit
recipients are passed to it automatically). NBN describes a Ministry of Welfare (Revacha)
pre-aliyah recognition track for adults with some disabilities, separate from BTL.

Existing coverage: `moia_dmei_kiyum` already covers the Ministry of Aliyah's living allowance for
olim who are blind or disabled (months 7-12); the new adult task only points to it.
`edu_special_needs_oleh` covers the education placement committee; the child task reuses its
question (`child_special_needs`). The folded candidate `btl_disability_olim` in
docs/research/bituach-leumi.md (F1-F3) is superseded by this note.

## Task candidates

### btl_disability_olim: If you have a disability: Bituach Leumi disability benefits and the disabled parking card (information)
- Category: benefits. Optional, `information_only`.
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `18 <= age < 67` (age on arrival).
  No disability question exists, so this is the narrowest rule; see "For the main session".
- Timing: arrival, days 0-90, no hard deadline (our reading: the allowance is paid from day 91).
- Facts:
  - F1 [applies_if] Disability insurance: "insured" is an Israeli resident aged 18 who has not reached
    retirement age (law s.195). BTL: resident, or temporary resident with an A/5 visa, 18 to retirement
    age. Kol Zchut: same ages. | sources: national_insurance_law, btl_disability_eligibility,
    kz_general_disability. Agree: 3 publishers incl. law.
  - F2 [notes_if / hard] Olim: an oleh whose inability to work arose before residency is entitled under
    the chapter; BTL does not consider the claim until 9 months after becoming an oleh; the right starts
    12 months after; foreign income is not counted for the earning-capacity test (law s.197(a)-(b)).
    "Oleh" here is a resident with an oleh visa or certificate, or with an A/5 or permanent permit who
    received an absorption basket (s.197(c)). | sources: national_insurance_law, kz_olim_disability,
    kz_general_disability. Agree: law + Kol Zchut. BTL's olim pages read today do not state it.
  - F3 [applies_if / timing] Special allowance for severely disabled olim, aged 18 to retirement age,
    two parts: (a) special services allowance for olim, by dependence on others, no medical-percentage
    test, not paid alongside another monthly living payment except the absorption basket (Kol Zchut
    also excepts child allowance), paid from day 91 to the end of the first year; (b) special disability
    pension for olim from day 181 to the end of the first year, only for those eligible for (a). Toward
    year 2 eligibility is rechecked under the regular rules. | sources: btl_olim_severe_disability,
    kz_olim_disability; the law s.206א mentions the agreement on special benefits for olim dependent on
    others (made under s.9). Agree: BTL + Kol Zchut.
  - F4 [cost, not used] 2026 levels: special services allowance for olim NIS 1,943 (50%), 4,501 (112%),
    7,181 (188%), 9,126 (235%); olim disability pension NIS 4,711; dependents' additions (Kol Zchut):
    NIS 1,406 for a partner, 1,215 per child up to two. | sources: btl_olim_severe_disability,
    kz_olim_disability (amounts agree; dependents Kol Zchut only). Left out: annual figures.
  - F5 [steps] Claim the special services allowance: prepare medical documents on illnesses,
    medications and treatments; claim form online with documents and a medical-confidentiality waiver,
    or by phone *3928, or by mail/fax/branch service box; a medical committee assesses dependence, or a
    decision from documents. | sources: kz_olim_disability only (Hebrew Kol Zchut, soft fact).
  - F6 [steps] General disability claim: form; medical summaries of chronic conditions, treatments and
    medications; employee: last 15 pay slips or employer confirmation, plus sick-pay details;
    self-employed: latest tax assessments; income not from work for 15 months (incl. pension abroad);
    online, *3928, or mail/fax/branch box. | sources: btl_disability_claim (Hebrew official, soft fact);
    kz_disability_claim (not cited) agrees on the channels.
  - F7 [notes_if] General pension conditions: medical disability at least 60%, or 40% with one
    condition at 25%+; incapacity degree 60/65/74/100%; work income below NIS 8,261 (from 01.01.2026)
    for 90 consecutive days within the 15 months before the claim. | sources: btl_disability_eligibility;
    law s.195 (60% of the average wage for 90 days; loss of 50%+ of earning capacity);
    kz_general_disability. Agree in substance; the amount is shown as "a set limit".
  - F8 [steps] Free advice before medical committees: Yad Mechavenet centers. | sources:
    btl_disability_claim, kz_olim_disability. Agree.
  - F9 [notes_if] Olim who cannot work because of disability or blindness may get the Ministry of
    Aliyah's dmei kiyum in the second half of the first year; it is deducted from the olim disability
    pension for the same period. | sources: kz_olim_disability only (deduction). The dmei kiyum group
    itself is already sourced in `moia_dmei_kiyum`.
  - F10 [notes_if] Appeal on the olim special services allowance within 30 days. | sources:
    kz_olim_disability only.
  - F11 [notes_if / applies_if] Disabled parking card: the law defines "disabled" for the card as a
    blind person, or one for whom an authorized doctor confirms: disability of 60%+ and travel without a
    car may harm health; limited walking needing a wheelchair; or disabled legs needing a car (law s.1).
    Parking where otherwise not allowed is permitted under conditions (s.2-3). | sources:
    disabled_parking_law, btl_parking_card, kz_parking_card, nbn_parking_card. Agree on the three
    criteria (NBN words 60% as a required document, see DIS-1).
  - F12 [steps] Parking card process: BTL sends some recipients (mobility allowance 60%+, special
    services 188%+ or for blindness, chemotherapy, dialysis, or 12 points in home mobility; listed
    disabled-child grounds) a text message with a link to register the vehicle; the Ministry of
    Transport mails the card. Others apply online via the national login (handled within 30 days) or
    by mail (60 days) with specialist medical documents from the last 3 months, in Hebrew or English
    only, and up to two vehicle numbers. BTL does not issue cards. | sources: btl_parking_card,
    kz_parking_card, nbn_parking_card (online 30 / mail 60 days, documents). Agree.
- Agreement: F1, F2, F3, F7, F8, F11, F12 have 2+ publishers incl. law or Hebrew official.
  Single source: F5 (Kol Zchut), F6 (BTL), F9, F10 (Kol Zchut). Timing window is our reading.

### btl_disabled_child_allowance: Claim Bituach Leumi's disabled child allowance soon after aliyah
- Category: family. Important.
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `child_special_needs == "yes"`.
- Timing: arrival, days 0-30, no hard deadline (our reading of "right after aliyah").
- Facts:
  - F13 [applies_if] Basic conditions: child of an insured Israeli resident (or of one who died as a
    resident); the child is in Israel; lives with the family (rules for institutions, hospital, foster
    care). | sources: btl_disabled_child_eligibility, kz_disabled_child; law s.222(a)(1) (child of an
    insured person). Agree.
  - F14 [applies_if] A new-oleh child who came without parents may qualify if they came with a guardian
    or a sibling, grandparent, uncle or aunt. | sources: btl_disabled_child_eligibility, kz_disabled_child.
    Agree.
  - F15 [timing] Olim: an oleh who arrived with a disabled child may qualify; entitlement is from the
    filing date, so claim right after aliyah. | sources: btl_olim_disabled_child only.
  - F16 [notes_if] Retroactive payment up to 12 months before the claim if the conditions were met
    (6 months for developmental delay under 3); not automatic, so send the last year's documents. |
    sources: national_insurance_law s.222א (cap of 12 months), btl_disabled_child_claim, kz_disabled_child.
    Agree. How this interacts with F15 for months before residency: no source says.
  - F17 [steps] Filing: parent or guardian; claim form online or printed; recent medical documents from
    the last year; documents by condition; online, *3928, mail/fax/branch box; via a hospital or child
    development center social worker ("first class" track); possible medical committee; Yad Mechavenet.
    | sources: btl_disabled_child_claim, kz_disabled_child. Agree.
  - F18 [notes_if] Repeat claim 6 months after a rejection; request a recheck if the condition worsens
    (BTL). Appeal on a medical committee within 90 days (Kol Zchut). | single source each.
  - F19 [notes_if] Abroad: payment continues 3 months after leaving if paid 2 months before; up to 24
    months for treatment not available in Israel or an Israeli employer's posting; whole posting for
    state postings; contact BTL first. | sources: btl_disabled_child_eligibility only.
  - F20 [notes_if] Ages: from 91 days (sometimes birth) to 18 and 3 months (Kol Zchut); at 18 adult
    disability can be checked. | sources: kz_disabled_child only (end age).
  - F21 [notes_if] Parking card automatic for listed disabled-child grounds (see F12). | sources:
    btl_parking_card, kz_parking_card. Agree.
- Agreement: F13, F14, F16, F17, F21 agree. Single source: F15 (BTL olim page; it is also the timing),
  F18, F19, F20.

Not made into tasks: mobility allowance (ניידות), long-term care for olim past retirement age (Kol Zchut:
from day 8 after aliyah), the reduced vehicle license fee with a parking card, the Revacha pre-aliyah
track (NBN only; see owner questions), and the per-condition disabled-child lists.

## Documents

None new. The adult and child tasks list documents in their steps. `doc_special_education_assessments`
was not reused: BTL asks for medical documents from the last year, not school assessments.

## Questions needed

- `has_disability` (proposed; also in docs/research/bituach-leumi.md): "Do you or does your partner have
  a disability or a long-term health condition that affects daily life or work?" yes / no / prefer not
  to say (unknown). Optional, sensitive, help text: used only to show Bituach Leumi disability steps.
  Then `btl_disability_olim` would use `has_disability == "yes"` instead of the age rule and lose
  `information_only`.
- `child_special_needs`: widen the help text ("Used to show the placement committee and Bituach Leumi's
  disabled child allowance"), or reword to cover a disability without a diagnosis from abroad.

## Conflicts

- DIS-1 (parking card): NBN "Parking Cards for Disabled Individuals" (modified 2023-05-02): card valid
  four years and renewed automatically; a document showing at least 60% disability is required.
  Kol Zchut "תג חניה לנכה" (2026-11-09): a permanent card is valid for life; a temporary card is renewed
  with medical documents from the last 3 months, starting about 60 days before expiry. Law s.1 and
  BTL: 60% is one of three alternative conditions. Newer (Kol Zchut) and the law agree on the
  conditions; validity is Kol Zchut vs NBN, no law text read on validity. Shown as a source note.
- Framing, not a conflict: BTL olim page says the child allowance runs from the filing date; the law and
  BTL/Kol Zchut allow up to 12 months back when conditions were met.

## Hebrew vs English

- BTL English olim disability pages were not read (the English site was 404 for other topics in H2).
- NBN (English) covers the parking card (2023, partly older than Kol Zchut) and lists government
  offices; it says nothing about the 9/12-month olim rule or the special olim allowance.

## Unfetchable / dead

- https://www.gov.il/he/service/disability_parking_badge (Ministry of Transport service page): gov.il
  HTML, not tried. Would upgrade the parking-card facts in `btl_disability_olim` and
  `btl_disabled_child_allowance`.
- https://www.gov.il/he/departments/guides/terms_conditions_use_disability_parking_badge : gov.il HTML,
  not tried; same tasks.
- https://www.gov.il/BlobFolder/policy/disabled-parking/he/נוהל%20הגשת%20בקשות%20תגי%20חניה%20לנכה%20והשגה%20על%20החלטה%20תיקון%2011.6.2026.pdf
  (procedure, amended 11.6.2026): no web.archive.org snapshot found (CDX empty). Would be law-kind
  `gov_transport` text for the card process; same tasks.
- https://www.gov.il/BlobFolder/servicequestionnaire/disability_parking_badge/he/receiving_a_disabled_badge_and_license_fee.pdf:
  no snapshot (CDX `[]`).
- Ministry of Aliyah pages on olim with disabilities: gov.il, not tried; NBN links only the ministry's
  landing page. Kol Zchut page "תשלום הבטחת קיום לעולים עם מוגבלות, נכות או עיוורון" not fetched
  (covered by `moia_dmei_kiyum`).
- https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/nechut.aspx : plain fetch gave only the menu;
  rendered (`npm run fetch-rendered`) it redirects to btl_olim_severe_disability (cited).
- Kol Zchut guesses that do not exist (404): קצבת_נכות_כללית_לעולים_חדשים, קצבת_ילד_נכה,
  קצבת_ילד_נכה_לעולים_חדשים, קצבה_לעולים_נכים_קשים, קצבת_שירותים_מיוחדים_לעולים_חדשים. Not cited.
- NBN "Children with Special Needs: What you Need to Know": the static page has only the intro (the
  rest seems to load by script); not cited.

## Sources

- national_insurance_law: https://he.wikisource.org/wiki/חוק_הביטוח_הלאומי | ss.195, 196, 197, 206א, 222,
  222א | knesset | law | he | last revision 2026-11-22 | 2026-12-13 | cache: law_raw.txt, law_pick.txt,
  law_222.txt
- disabled_parking_law: https://he.wikisource.org/wiki/חוק_חניה_לנכים | ss.1-3 | knesset | law | he |
  last revision 2025-10-21 | 2026-12-13 | cache: law_parking_raw.txt
- btl_olim_severe_disability: https://www.btl.gov.il/benefits/Attendance_Allowance/Pages/גמלה מיוחדת לעולים
  נכים קשים.aspx (reached from oleChdash/Pages/nechut.aspx) | עולים נכים קשים | btl | official | he | none
  shown (amounts from 01.01.2026) | 2026-12-13 | cache: btl_olim_nechut_rendered.txt
- btl_olim_disabled_child: https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/yeledNeche.aspx | ילד נכה
  (עולים חדשים) | btl | official | he | none | 2026-12-13 | cache: btl_olim_yeledNeche.*
- btl_olim_index (not cited): https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/default.aspx | btl | he
  | cache: btl_olim_index.*
- btl_disability_eligibility: https://www.btl.gov.il/benefits/Disability/Pages/הזכאים לקצבת נכות חודשית.aspx
  | תנאי זכאות | btl | official | he | none (amount from 01.01.2026) | 2026-12-13 | cache: btl_dis_elig.*
- btl_disability_claim: https://www.btl.gov.il/benefits/Disability/Pages/הגשת התביעה.aspx | אופן הגשת
  התביעה | btl | official | he | none | 2026-12-13 | cache: btl_dis_claim.*
- btl_disabled_child_eligibility: https://www.btl.gov.il/benefits/Disabled_Child/Pages/תנאי זכאות.aspx |
  btl | official | he | none | 2026-12-13 | cache: btl_child_elig.*
- btl_disabled_child_claim: https://www.btl.gov.il/benefits/Disabled_Child/Pages/אופן הגשת התביעה.aspx |
  btl | official | he | none | 2026-12-13 | cache: btl_child_claim.*
- btl_parking_card: https://www.btl.gov.il/benefits/Attendance_Allowance/Pages/TagHANYA20218-3076.aspx |
  תג חנייה לנכה | btl | official | he | none | 2026-12-13 (rendered) | cache: btl_parking_rendered.txt
- kz_olim_disability: https://www.kolzchut.org.il/he/קצבת_שירותים_מיוחדים_וקצבת_נכות_לעולים | kol_zchut |
  he | 2025-08-31 | 2026-12-13 | translation: Russian version exists (not read) | cache: kz_olim_disability.*
- kz_general_disability: https://www.kolzchut.org.il/he/קצבת_נכות_כללית | kol_zchut | he | 2026-09-22 |
  2026-12-13 | cache: kz_general_disability.*
- kz_disability_claim (not cited): https://www.kolzchut.org.il/he/הגשת_תביעה_לקצבת_נכות_כללית | kol_zchut |
  he | 2026-01-13 | 2026-12-13
- kz_disabled_child: https://www.kolzchut.org.il/he/גמלת_ילד_נכה | kol_zchut | he | 2026-08-17 |
  2026-12-13 | cache: kz_disabled_child.*
- kz_parking_card: https://www.kolzchut.org.il/he/תג_חניה_לנכה | kol_zchut | he | 2026-11-09 | 2026-12-13
  | cache: kz_parking_card.*
- kz_parking_law (not cited): https://www.kolzchut.org.il/he/חוק_חניה_לנכים | kol_zchut | he | 2022-07-13
- kz_olim_portal (not cited): https://www.kolzchut.org.il/he/עולים | kol_zchut | he | 2026-08-31
- nbn_parking_card: https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/parking-cards-for-disabled-individuals/
  | Parking Cards for Disabled Individuals | nbn | organization | en | 2023-05-02 (modified) | 2026-12-13
- nbn_gov_offices (not cited): https://www.nbn.org.il/life-in-israel/education/special-education-resources-for-disabilities/government-offices-assisting-disabled-individuals/
  | nbn | en | 2026-09-14 | lists BTL, Ministry of Health, Ministry of Aliyah (no specifics)
- nbn_adult_child (not cited): https://www.nbn.org.il/life-in-israel/education/special-education-resources-for-disabilities/making-aliyah-with-a-child-with-special-needs-21/
  | Making Aliyah with a Child with Special Needs (21+) | nbn | en | no date shown | 2026-12-13 | Revacha
  pre-aliyah recognition (since 2022), separate from BTL; contact the local Revacha office after arrival.

## For the main session

- **New publisher ids:** none (knesset, btl, kol_zchut, nbn).
- **Conflict entry:** DIS-1 "Disabled parking card validity and conditions: NBN (2023) four years,
  auto-renewed, 60% document required vs Kol Zchut (2026) permanent card valid for life, temporary
  renewed with documents; law and BTL: 60% is one of three alternatives. Open (no law text on
  validity). Tasks: btl_disability_olim (source note)."
- **Superseded:** the `btl_disability_olim` candidate in docs/research/bituach-leumi.md (F1-F3).
- **Owner questions:** (1) Add `has_disability` (sensitive, optional)? Until then
  `btl_disability_olim` shows to every adult oleh as optional information. (2) Widen
  `child_special_needs` help text so it also drives the disabled child allowance? (3) Show the
  2026 allowance amounts or only link to BTL? (4) A separate step for the Revacha pre-aliyah
  recognition for adults with disabilities (NBN only so far; needs a Hebrew Ministry of Welfare page,
  gov.il)?
- **gov-il-pages.md:** add the Ministry of Transport disability_parking_badge service page, its terms
  guide, and the procedure PDF (amended 11.6.2026), for both tasks.
- **Snapshots:** persona/matrix snapshots will change for two new tasks (not updated here).
