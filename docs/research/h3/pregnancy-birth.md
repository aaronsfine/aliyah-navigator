# H3: pregnancy and birth (including registering the baby with the US or Canada)

Fetched 2026-12-13. Researcher: H3 pregnancy-birth agent. Draft tasks (both unverified):
`content/tasks/family/family_new_baby_israel.yaml` and
`content/tasks/family/family_register_baby_us_canada.yaml`. Fetched text is in
`.fetch-cache/h3-pregnancy-birth/` (gitignored); cache file names are given per source below.

## Summary

When a baby is born in an Israeli hospital, the hospital must notify the Population Registry (law:
within 10 days; Kol Zchut: online, at once). The Population Authority registers the baby, and the
parents' sefachim and the baby's birth certificate follow (Kol Zchut: by mail once the name is
registered; NBN: also at a bureau 2-3 weeks after the birth). Bituach Leumi pays a one-off birth
grant (maanak leida) to a mother who is a resident or a resident's wife, usually automatically from
the hospital's report, and a hospitalization grant straight to the hospital. Maternity pay (dmei leida)
replaces wages for a mother who stopped working while pregnant and has a qualifying period of
National Insurance contributions on work in Israel. No olim-specific rule was found in the law, on
BTL's maternity pages or on BTL's olim index; in practice a new olah needs 6 qualifying months in
Israel before maternity pay is possible (work abroad counts only for an Israeli-resident employer
under a contract signed in Israel). The Ministry of Aliyah's support for a pregnant olah in months
7-12 is already in `moia_dmei_kiyum`; the new task only points to it.

For US citizen parents, the child's US citizenship depends on the parent's time in the US (law and
State Department agree); the application is an online eCRBA plus a DS-11 passport form and an
in-person appointment at the US Embassy in Jerusalem or the Tel Aviv branch office. For Canadian
parents, the child is generally Canadian if a parent was a citizen at the birth; since Bill C-3
(in force 15 December 2025) a parent who is Canadian by descent must have spent 1,095 days in Canada
before the birth (law and IRCC agree). Proof is an IRCC citizenship certificate, then a passport.

Existing coverage checked: `register_child_born_abroad` (children born abroad before aliyah: not
duplicated), `moia_dmei_kiyum` (pregnant olah in the first year: referenced), `btl_child_allowance_check`
(child allowance: not repeated), `army_notify_marriage_or_parenthood` (IDF: unrelated). Nothing in
content covered the birth grant, maternity pay or birth registration before this note.

## Task candidates

### family_new_baby_israel: If you are expecting a baby: maternity pay, the birth grant and registering the birth
- Category: family. Priority important. Timing `whenever`, trigger "When you are expecting a baby".
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` (no question collects a pregnancy; see
  Questions needed).
- Facts:
  - F1 [applies_if] Birth grant: a mother insured under the residents' chapter or the wife of an insured
    resident, even if the birth was abroad; non-residents only if working in Israel (6 months) and the
    birth was in Israel (law s.40(a)). BTL may also pay a resident who is not insured (s.41(2)). |
    sources: law_national_insurance, btl_birth_grant_eligibility, kz_birth_grant. Agree: 3 publishers.
  - F2 [applies_if] No olim-specific rule for the grant or maternity pay (law ss.40-56; BTL maternity
    pages; BTL olim index only lists the benefits). Our reading of an absence. | sources:
    law_national_insurance, btl_maternity_index, btl_olim_index.
  - F3 [steps / hard] Maternity pay periods: 15 weeks if contributions were paid for 10 of the 14 months
    (or 15 of 22) before the determining day; 8 weeks for 6 of 14 (law s.50(a)). A partial month counts;
    months need not be in a row (BTL). | sources: law_national_insurance, btl_maternity_eligibility,
    btl_maternity_period, kz_maternity_pay. Agree: 3 publishers. NBN disagrees (14 / 6 weeks; see
    Conflicts PB-1).
  - F4 [notes_if] Insured for maternity pay: employee or self-employed aged 18+ working in Israel; work
    abroad only if she and her employer are residents and the contract was made in Israel (law s.40(b)(1)).
    BTL and Kol Zchut list the same, plus months of paid sick leave, vacation, unemployment, reserve
    duty and others (law s.50(b)). | sources: law_national_insurance, btl_maternity_eligibility,
    kz_maternity_pay. Agree.
  - F5 [steps] Employee: employer can send form 100 so pay is automatic; otherwise the claim with the
    employer's part filled in. Claim can be sent from 9 weeks before the expected birth if work has
    stopped; online form only after the birth. Self-employed with a hospital birth: automatic after the
    hospital report. | sources: btl_maternity_claim, btl_maternity_period (9 weeks), kz_maternity_pay
    (9 weeks; automatic cases incl. employer arrangement, self-employed, pregnancy-protection benefit,
    unemployment benefit up to a month before). Agree: 2 publishers incl. Hebrew official.
  - F6 [notes_if / hard] Claim within 12 months: law s.296(a) (12 months from the cause of claim); BTL
    (12 months from stopping work, may lose the right); Kol Zchut (12 months from the first day of
    entitlement). Agree on 12 months, anchors worded differently.
  - F7 [notes_if] Settle any contributions debt before stopping work, or maternity pay may be denied. |
    sources: btl_maternity_eligibility only.
  - F8 [steps] At the hospital: bring both parents' Teudat Zehut and the mother's bank details; the
    grant is paid automatically from the hospital report, into the mother's account (Kol Zchut: within a
    month; later children: the child-allowance account). | sources: btl_birth_grant_claim, kz_birth_grant,
    nbn_register_baby. Agree.
  - F9 [notes_if] Hospitalization grant is paid to the hospital on a claim the hospital files (law s.43(b));
    birth in a hospital abroad: refund up to the grant against a receipt (law s.43(c), BTL). | sources:
    law_national_insurance, btl_birth_grant_claim. Agree.
  - F10 [notes_if / hard] Birth abroad: the grant needs a claim (BTL, Kol Zchut); a one-off grant is paid if
    fewer than 18 months have passed (law s.296(b)(1)); Kol Zchut: claim within 18 months of the birth. |
    sources: law_national_insurance, btl_birth_grant_claim, kz_birth_grant. Agree (BTL gives no limit).
  - F11 [notes_if / hard] Home birth: the parents (or the doctor or midwife) notify the registrar within 10
    days, with a doctor's certificate or midwife's declaration (law s.6(a)-(b)); Kol Zchut: both parents
    attend a bureau with IDs; grant paid after the Ministry of Health confirms the birth followed its rules
    (law s.42(c), BTL, Kol Zchut). | sources: law_population_registry, law_national_insurance,
    kz_birth_notice, btl_birth_grant_eligibility, kz_birth_grant. Agree.
  - F12 [steps] Hospital birth: the hospital must notify the registrar within 10 days (law s.6(a)); Kol
    Zchut: it reports online and at once. | sources: law_population_registry, kz_birth_notice. Agree.
  - F13 [steps] If no name is chosen at the hospital, the name is registered later in a separate step. |
    sources: kz_birth_notice only (gov.il naming page unfetchable).
  - F14 [steps] Birth certificate and sefach: Kol Zchut says they are mailed to the registered address
    after the name is registered; NBN says to request them at the local bureau 2-3 weeks after the birth,
    with both TZ + sefach and the temporary birth certificate, and to ask for an English certificate. Law
    s.30(a): anyone born in Israel and registered may get a birth certificate. | sources:
    kz_birth_notice, nbn_register_baby, law_population_registry. Differ on the route (both shown).
  - F15 [steps] Hospital paperwork (temporary birth certificate, confirmation letters, vaccination
    booklet, release forms) and registering the baby with the health fund (free until 18). | sources:
    nbn_register_baby only.
  - F16 [notes_if] Unmarried parents: the father shows his TZ and both sign an acknowledgment of
    paternity at the hospital, choosing the surname. | sources: kz_birth_notice only.
  - F16a [notes_if] Ministry of Aliyah support for a pregnant olah (from week 13, months 7-12, up to 6
    months, neither partner working or in a course). | sources: kz_pregnant_olah (2025-03-02; amounts
    from 2021, not used). Already in moia_dmei_kiyum.
- Agreement: F1, F3, F4, F5, F6, F8, F9, F10, F11, F12 agree across 2+ publishers incl. law or Hebrew
  official. Single source: F7 (BTL), F13 and F16 (Kol Zchut), F15 (NBN). F14 differs in route.
- Not put in the task: amounts (birth grant 2026: NIS 2,103 first child, 946 second, 631 third and on,
  twins 10,514, triplets 15,771, BTL and Kol Zchut agree; maternity pay daily maximum NIS 1,752.33 in
  2026, Kol Zchut only); they change every January (owner question 1). Extensions (multiple births,
  hospitalization, a child with a complex disability from 1.4.2026), partner's maternity leave, adoption,
  surrogacy, high-risk pregnancy benefit (shmirat herayon) and multiple-birth allowance: pointers only.

### family_register_baby_us_canada: If a parent is a US or Canadian citizen: register your Israeli-born baby's citizenship
- Category: family. Priority optional. Timing `whenever`, trigger "After your baby is born, if a parent
  is a US or Canadian citizen". `requires: [family_new_baby_israel]` (the Israeli birth certificate
  comes first).
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]`; notes_if `us_person == yes` for the visa note.
- Facts:
  - F17 [steps / hard] US, married, both citizens: one had a residence in the US before the birth (8 USC
    1401(c); State). One citizen + one non-citizen: 5 years' physical presence before the birth, 2 after
    age 14 (1401(g); State). Unmarried parents: separate rules (State). | sources: us_code_1401,
    us_state_acquisition. Agree (law + State Department).
  - F18 [steps] Proof of physical presence: school records, immunization records, transcripts, tax
    returns, employment records (Embassy); NBN: high school and college transcripts; read the consular
    list well before the birth. | sources: us_embassy_birth, nbn_pregnancy. Agree.
  - F19 [steps] eCRBA via MyTravelGov at least 5 days before the appointment, fee paid there; DS-11
    completed online, printed with barcode, unsigned; passport fee on Pay.gov in advance; optional SS-5. |
    sources: us_embassy_birth only.
  - F20 [steps / where] Appointment per application at ustraveldocs.com, Jerusalem or Tel Aviv
    first-time applicants; child and at least one parent in person; both parents advised; DS-3053 if one
    cannot attend. NBN: appointment system, Embassy in Jerusalem and Tel Aviv branch office. | sources:
    us_embassy_birth, nbn_register_baby. Agree on where; details Embassy only.
  - F21 [steps] Documents: Israeli birth certificate from the Ministry of Interior (original + 3 copies),
    2x2 in photo, marriage certificate, prior divorce/death certificates, US parent's passport (+3 copies),
    other parent's ID, child's Israeli passport if issued, statement of no SSN, proof of presence;
    translations of non-English documents. NBN: an official Israeli birth certificate is needed first. |
    sources: us_embassy_birth, nbn_register_baby.
  - F22 [cost / hard] CRBA $100; minor passport book $135; advance payment required from 1 March 2026;
    non-refundable. | sources: us_embassy_birth only.
  - F23 [notes_if] Delivery 6-8 weeks (Embassy). Israeli citizens need a US visa, so get the US passport
    well before travel (NBN). | sources: us_embassy_birth, nbn_register_baby; each single.
  - F24 [steps / hard] Canada: a child born abroad is a citizen if a parent was a citizen at the birth (Act
    s.3(1)(b)); for a birth on or after 15 December 2025, not if the only citizen parent is Canadian by
    descent and spent fewer than 1,095 days in Canada before the birth (s.3(3)); IRCC says the same. |
    sources: canada_citizenship_act (archive), ircc_rules_2025, ircc_already_citizen. Agree (law + IRCC).
  - F25 [steps] Canada: apply for a citizenship certificate, online or on paper, with documents for each
    generation issued by the original authority; then apply for a passport with the certificate. |
    sources: ircc_proof_apply, ircc_proof_about, ircc_rules_2025. IRCC only. NBN links to IRCC for this.
  - F26 [cost] Certificate fee $75. | sources: ircc_proof_about only.
  - F27 [notes_if] Outside Canada and the US: add 3-4 months mailing via an embassy; 6-8 months for a minor
    sent directly to Sydney, NS. | sources: ircc_proof_about only.
- Agreement: F17, F24 agree (law + official). F18, F20 agree in part. Single source: F19, F21 details,
  F22, F23 (Embassy / NBN), F25-F27 (IRCC). No Hebrew source exists for these foreign procedures.
- Note: `us_state` and `us_embassy` are both the State Department and should count as one publisher.

## Documents

None new. `doc_teudat_zehut_sefach` is reused in family_new_baby_israel. Possible future documents:
`doc_israeli_birth_certificate` (how to get it in Hebrew and English; would be shared by both tasks)
and `doc_us_physical_presence_proof`.

## Questions needed

- `expecting_baby` (boolean or single with "Not sure", sensitive, optional): "Are you or your partner
  expecting a baby, or planning one soon?" Would let family_new_baby_israel show only when relevant.
- `other_citizenships` (multi: us, canada, other, none; sensitive, optional): `us_person` mixes US
  citizens with US tax residents and nothing asks about Canada. Would narrow
  family_register_baby_us_canada to US or Canadian citizens.
- No change made to `content/questions/`.

## Conflicts

- PB-1 (proposed). Maternity pay length: law s.50(a) (Wikisource revision 2026-11-22), BTL (no date)
  and Kol Zchut (2026-03-22) give 15 weeks / 8 weeks; NBN "Registering a Baby..." (modified
  2026-11-09) gives 14 weeks / six weeks. Kol Zchut notes 14 and 7 weeks for births before 1.1.2017;
  NBN's "six" matches no source. Law wins; shown as a source note (resolved, `law_wins`).
- Not a conflict, wording: maternity pay claim limit of 12 months counted from the cause of claim (law),
  from stopping work (BTL) or from the first day of entitlement (Kol Zchut).
- Not a conflict, route: birth certificate and sefach mailed (Kol Zchut) vs requested at a bureau (NBN).
- NBN says the birth grant claim "is submitted at the hospital"; BTL and Kol Zchut say it is paid
  automatically from the hospital's report. Same practical result; not recorded.

## Hebrew vs English

- BTL's English maternity index exists (btl_en_maternity) but only lists the benefits; the Hebrew pages
  carry the rules.
- NBN (English only) has the older maternity figures (PB-1) and does not mention the 9-week earliest
  claim, the 12-month limit or the 10-day home-birth notice.
- The US and Canadian procedures exist only in English (and French for IRCC, not read).

## Unfetchable / dead

- https://travel.state.gov/content/travel/en/international-travel/while-abroad/birth-abroad.html: 403
  (plain fetch); no archive snapshot in 2026. Would have been a second page for the CRBA steps.
- https://travel.state.gov/content/travel/en/legal/travel-legal-considerations/us-citizenship/Acquisition-US-Citizenship-Child-Born-Abroad.html:
  403 to plain fetch and to `npm run fetch-rendered`; archive snapshots after May 2026 also 403; used the
  2026-05-20 snapshot (cache: usstate_acq_arch).
- https://laws-lois.justice.gc.ca/eng/acts/c-29/page-1.html: 403 to plain fetch and fetch-rendered; used
  the 2026-11-15 archive snapshot (cache: ca_act_arch).
- https://uscode.house.gov/ (title 8 s.1401): 404 for the query URLs tried; used govinfo.gov instead.
- gov.il (not tried, Cloudflare): https://www.gov.il/he/service/naming_baby (naming a baby; archive
  snapshots are JavaScript shells), https://www.gov.il/BlobFolder/policy/birth_registry_in_israel_procedure/he/2.2.0001.pdf
  (Population Authority procedure on registering births in Israel; no archive snapshot), and
  https://www.gov.il/BlobFolder/generalpage/services_forms/he/MR25.pdf (form). These would upgrade F13,
  F14 and F16 in family_new_baby_israel.
- Kol Zchut guessed titles (רישום_תינוק_שנולד_בישראל, רישום_לידה_במרשם_האוכלוסין, תעודת_לידה): 404, not
  real pages, not cited.

## Sources

- law_national_insurance: https://he.wikisource.org/wiki/חוק_הביטוח_הלאומי | ss.40-44, 49-50, 296 |
  knesset | law | he | 2026-11-22 (last revision) | fetched 2026-12-13 | cache: law_nil.txt, law_revs.json
- law_population_registry: https://he.wikisource.org/wiki/חוק_מרשם_האוכלוסין | ss.6, 30 | knesset |
  law | he | 2026-11-29 | 2026-12-13 | cache: law_popreg.txt
- btl_maternity_index: https://www.btl.gov.il/benefits/maternity/Pages/default.aspx | אמהות | btl |
  official | he | none | 2026-12-13 | English: https://www.btl.gov.il/English%20Homepage/Benefits/Maternity%20Insurance/Pages/default.aspx
  | cache: btl_maternity_index, btl_en_maternity
- btl_birth_grant_eligibility: https://www.btl.gov.il/benefits/maternity/maanakleda/Pages/TnaeyZacaut.aspx
  | תנאי זכאות - מענק לידה | btl | official | he | none | 2026-12-13 | cache: btl_maanak_zakaut
- btl_birth_grant_claim: https://www.btl.gov.il/benefits/maternity/maanakleda/Pages/OfenHagashatTvia.aspx
  | אופן הגשת התביעה - מענק לידה | btl | he | none | 2026-12-13 | cache: btl_maanak_submit
- btl_birth_grant_amount (not cited): https://www.btl.gov.il/benefits/maternity/maanakleda/Pages/ShiurMaanakLeda.aspx
  | סכום המענק | btl | he | figures from 01.01.2026 | 2026-12-13 | cache: btl_maanak_amount
- btl_maternity_eligibility: https://www.btl.gov.il/benefits/maternity/Childbirth_Allowance/Pages/%d7%aa%d7%a0%d7%90%d7%99%20%d7%94%d7%96%d7%9b%d7%90%d7%95%d7%aa.aspx
  | תנאי הזכאות - דמי לידה | btl | he | none | 2026-12-13 | cache: btl_dmei_leda_zakaut
- btl_maternity_claim: https://www.btl.gov.il/benefits/maternity/Childbirth_Allowance/Pages/%d7%90%d7%95%d7%a4%d7%9f%20%d7%94%d7%92%d7%a9%d7%aa%20%d7%94%d7%aa%d7%91%d7%99%d7%a2%d7%94.aspx
  | איך להגיש תביעה לדמי לידה? | btl | he | none | 2026-12-13 | cache: btl_dmei_leda_submit
- btl_maternity_period: https://www.btl.gov.il/benefits/maternity/Childbirth_Allowance/Pages/%d7%aa%d7%a7%d7%95%d7%a4%d7%aa%20%d7%94%d7%96%d7%9b%d7%90%d7%95%d7%aa%20%d7%94%d7%9e%d7%a8%d7%91%d7%99%d7%aa.aspx
  | תקופת הזכאות לדמי לידה | btl | he | none | 2026-12-13 | cache: btl_dmei_leda_period
- btl_olim_index (not cited in YAML): https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/default.aspx
  | עולים חדשים | btl | he | none | 2026-12-13 | cache: btl_olim_index (menu lists birth grant and
  maternity pay; no olim rule)
- kz_birth_grant: https://www.kolzchut.org.il/he/מענק_לידה | kol_zchut | he | 2026-08-05 | 2026-12-13 |
  cache: kz_maanak
- kz_maternity_pay: https://www.kolzchut.org.il/he/דמי_לידה | kol_zchut | he | 2026-03-22 | 2026-12-13 |
  cache: kz_dmei_leda
- kz_birth_notice: https://www.kolzchut.org.il/he/רישום_הודעת_לידה_של_תינוק_שנולד_בארץ | kol_zchut | he |
  2026-03-11 | 2026-12-13 | cache: kz_birth_notice
- kz_pregnant_olah: https://www.kolzchut.org.il/he/תשלום_הבטחת_קיום_לעולה_בהיריון | kol_zchut | he |
  2025-03-02 | 2026-12-13 | cache: kz_olah_pregnant
- kz_pregnancy_portal (not cited): https://www.kolzchut.org.il/he/היריון_ולידה | kol_zchut | he | 2026-12-13
  | cache: kz_pregnancy_portal (used to find the pages above)
- nbn_register_baby: https://www.nbn.org.il/life-in-israel/government-services/registering-a-baby-with-the-israeli-u-s-or-canadian-governments/
  | nbn | organization | en | 2026-11-09 | 2026-12-13 | cache: nbn_register_baby
- nbn_pregnancy: https://www.nbn.org.il/life-in-israel/healthcare-in-israel/pregnancy-and-birth/ | nbn |
  en | 2026-06-29 | 2026-12-13 | cache: nbn_pregnancy
- us_code_1401: https://www.govinfo.gov/content/pkg/USCODE-2023-title8/html/USCODE-2023-title8-chap12-subchapIII-partI-sec1401.htm
  | 8 U.S.C. 1401 (2023 edition) | us_congress | law | en | none | 2026-12-13 | cache: govinfo_1401
- us_state_acquisition: web.archive.org snapshot 20260520103422 of travel.state.gov "Acquisition of U.S.
  Citizenship by a Child Born Abroad" (page says last updated 2024-11-26) | us_state (proposed) |
  official | en | last_updated 2026-05-20 (snapshot) | 2026-12-13 | cache: usstate_acq_arch
- us_embassy_birth: https://il.usembassy.gov/birth-and-citizenship/ | us_embassy | official | en |
  2026-09-03 | 2026-12-13 | cache: usemb_birth
- canada_citizenship_act: web.archive.org snapshot 20261115085034 of laws-lois.justice.gc.ca Citizenship
  Act page 1 (current to 2026-10-19, last amended 2025-12-15) | canada_parliament (proposed) | law | en |
  2026-11-15 | 2026-12-13 | cache: ca_act_arch
- ircc_rules_2025: https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/act-changes/rules-2025.html
  | canada_ircc (proposed) | official | en | 2025-12-24 | 2026-12-13 | cache: ca_rules2025
- ircc_already_citizen: .../become-canadian-citizen/eligibility/already-citizen.html | canada_ircc | en |
  2026-02-18 | 2026-12-13 | cache: ca_already
- ircc_proof_about: .../proof-citizenship/about.html | canada_ircc | en | 2026-06-01 | 2026-12-13 |
  cache: ca_proof_about
- ircc_proof_apply: .../proof-citizenship/apply.html | canada_ircc | en | 2026-07-17 | 2026-12-13 |
  cache: ca_proof_apply
- ircc_proof_index (not cited): .../canadian-citizenship/proof-citizenship.html | canada_ircc | en |
  2026-06-01 | 2026-12-13 | cache: ca_proof (canada.ca needed HTTP/1.1; HTTP/2 timed out)

## For the main session

- **New publisher ids** (add to docs/research/WRITING.md and to `PUBLISHER_NAMES` in
  src/app/verification.ts, or `npm test` fails on the publisher-name check):
  - `us_state` = U.S. Department of State (travel.state.gov), official, reader name "the State
    Department". It is the same organization as `us_embassy`: decide whether they should count as one
    publisher (recommended), for example by using `us_embassy` for both or by a validator alias.
  - `canada_ircc` = Immigration, Refugees and Citizenship Canada (canada.ca), official, reader name "IRCC".
  - `canada_parliament` = Acts of the Parliament of Canada (wherever hosted, e.g. Justice Laws), law,
    reader name "Canadian law" (like `us_congress` = "US law"; `sourceName` would need the same
    exception so it does not read "Canadian law's rules").
- **Conflict entry (docs/content-conflicts.md):** PB-1, maternity pay length: law/BTL/Kol Zchut 15 and 8
  weeks vs NBN 14 and 6 weeks; law wins (resolved, `law_wins`, shown as a source note in
  `family_new_baby_israel`).
- **Owner questions:** (1) Show the birth grant amounts and the maternity pay daily maximum (they change
  every January) or only link to BTL? (2) Add the questions `expecting_baby` and `other_citizenships`
  (below)? (3) Keep both tasks for all olim until then (they are `whenever` steps, so they show in
  "Whenever it applies" for everyone)?
- **Questions:** `expecting_baby` and `other_citizenships` proposed (see Questions needed); no change made.
- **gov-il-pages.md:** add naming_baby and procedure 2.2.0001 (would upgrade `family_new_baby_israel`).
- **Snapshots:** persona and matrix snapshots will change for these two tasks; not updated here (other
  H3 agents' tasks change the same files).
