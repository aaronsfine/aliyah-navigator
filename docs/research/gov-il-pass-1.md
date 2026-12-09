# gov.il pass 1 (read by hand in a browser)

**Provenance and permission.** The content owner (Aaron) asked a separate Claude chat session to read
these gov.il pages in his desktop app's built-in browser, one page at a time, because gov.il blocks
automated clients. He authorized using these notes as research input for `content/`. Treat each page
as a fetched source under the normal rules in `docs/research/README.md`.

Fetched 2026-12-09. Researcher: Claude (chat session, built-in browser), at the content owner's
request. Pages were read one at a time in a normal browser. All text below is paraphrased; nothing is
copied. Each source line gives the page's own published/updated dates.

Covers the owner's three priorities in `docs/gov-il-pages.md` (tax extension notice, customs,
how "oleh" is defined for tax) plus the Ministry of Aliyah status definitions (ranked #9).
Not read in this pass: the Hebrew "Guide for the New Immigrant" PDF (#1; the browser's PDF viewer
exposes no text, so it needs a download) and the rest of the ranked list.

## Summary
- **TAX-1 is settled by an official notice citing law:** the arrival window for the 2026-2030 olim
  income-tax exemption now ends **10.02.2027**, extended under section 38 of Basic Law: The Knesset.
- **The Tax Authority's own guide answers the ezrach oleh / katin chozer question for credit
  points** (both are eligible). For the 2026-2030 exemption it uses "became an Israeli resident for
  the first time", which does not name the statuses (see notes).
- **The Tax Authority customs guide (updated 21.10.2026) settles CUSTOMS-1** (3 TVs and 3 PCs per
  family) and gives official values for nearly every fact in the customs tasks.
- **MOIA's definitions page gives the official tests** for oleh, ezrach oleh and katin chozer.

## Facts by task

### tax_2026_israeli_income_exemption
- F1 [applies_if] Applies to a new oleh who became an Israeli resident for the first time, or a
  veteran returning resident (abroad 10+ years), who arrived between **05.11.2025 and 10.02.2027**.
  | sources: S1 (notice extending the window to 10.02.2027 under Basic Law: The Knesset s.38), S5
  (guide, updated 01.11.2026, states the same window). S3 (MOIA, updated 20.10.2026) still says
  "until the end of 2026"; it predates the notice. Same publisher for S1/S5 (gov_tax); with Kol
  Zchut and NBN (already in docs/content-conflicts.md TAX-1) this is 2+ publishers plus an official
  Hebrew page.
- F2 [applies_if] Covers income from personal exertion only (salary, business), produced in Israel
  while resident. Not rent, interest or dividends. | sources: S3, S5
- F3 [amounts] Yearly caps: 2026 up to NIS 600,000; 2027 and 2028 up to NIS 1,000,000 each; 2029 up
  to NIS 350,000; 2030 up to NIS 150,000. Runs through tax year 2030. | sources: S3 (gov_aliyah), S5
  (gov_tax)
- F4 [amounts] Working for a relative: lower cap of NIS 140,000 a year. | sources: S3 (single source)
- F5 [applies_if] Anti-abuse: someone who left and stopped being resident in 2028 or 2029 and spent
  under 75 days in Israel in those years loses the reform. | sources: S3 (single source)
- F6 [timing] Arrivals from 01.01.2027 to 10.02.2027 get the benefit under the 2027-2030 caps.
  | sources: S1
- Note for the writer: this is an **arrival-date eligibility window**, not an action deadline. The
  "show the earliest date" rule no longer applies: S1 is an official notice that states its legal
  basis, and S5 (updated after it) agrees. Proposed: resolve TAX-1 in favor of 10.02.2027.

### tax_foreign_income_reporting
- F1 [applies_if] New olim and veteran returning residents: foreign-source income (passive and
  active) is tax-exempt for 10 years. | sources: S5, S3
- F2 [applies_if] The exemption from **reporting** foreign income and foreign assets applies only to
  first-time residents and veteran returning residents who arrived **up to 31.12.2025**. Arrivals
  from 01.01.2026 must report, though the income stays exempt for 10 years. | sources: S5, S3
- F3 [applies_if] Returning residents (non-resident 6+ years) get a 5-year exemption on non-business
  foreign income. Out of v1 scope; recorded only. | sources: S5

### tax_credit_points_employee (and other tasks naming olim credit points)
- F1 [applies_if] Eligible for oleh credit points: **oleh chadash, ezrach oleh, katin chozer**.
  | sources: S5 (single official source in this pass; settles owner priority 3 for credit points)
- F2 [timing] An oleh who leaves for at least 6 months and not more than 3 years may ask that the
  absence not count toward the 42 or 54 months of the benefit; it cannot extend beyond the absence.
  | sources: S5
- F3 [applies_if] Someone who left Israel as a minor and returned after at least 5 years is treated
  as an oleh for this purpose (with proof). | sources: S5. Note: MOIA's katin chozer test uses 4
  years abroad (S4). Different laws, different tests; not a conflict.
- F4 [timing] Regular army service, national service or post-secondary study during the benefit
  period can be excluded from the count, on request. | sources: S5

### banking (candidate fact for banking_open_account or a new item)
- F1 [applies_if] Interest on foreign-currency deposits in Israeli banks is tax-exempt for 20 years
  for new olim if: deposit of 3+ months; money from abroad from before becoming resident; deposited
  within 90 days of transferring the money to Israel; not used as security for a loan to a relative.
  | sources: S5 (single source)

### Who counts as "oleh" for the 2026-2030 exemption (owner priority 3)
- S5 and S3 say "a new oleh who became an Israeli resident for the first time". Neither page names
  ezrach oleh or katin chozer for this benefit. **Not settled.** An ezrach oleh born and raised
  abroad was never resident, so the wording seems to include them; a katin chozer was resident as a
  child, so the wording seems to exclude them unless they qualify as a veteran returning resident
  (10+ years abroad). These are readings of the wording, not stated facts: keep the review note and
  a "check" note in the task.

### customs_* (all seven tasks)
Source for every fact below: S2, the Tax Authority customs guide for olim (Hebrew), updated
21.10.2026. Single official publisher in this pass; pair with NBN/Kol Zchut where they agree.
- Who is eligible: olim under the Law of Return (including those with only a printed confirmation
  of oleh status), katin chozer with a MOIA certificate, ezrach oleh with a MOIA certificate, and
  permanent residents. **Answers whether ezrach oleh and katin chozer get customs benefits: yes.**
- What the benefit is: exemption from VAT, customs and purchase tax, or reduced taxes, on release.
- Rights depend on status, age and family status **on the day oleh status was received**.
- Conditions: import documents in the eligible person's name; goods for their own use in Israel
  for at least **6 years** from release or purchase (**4 years** for a car); no transfer to others
  before then; release by the eligible person or a customs agent with a valid power of attorney.
- **Quantities (settles CUSTOMS-1): up to 3 TVs and 3 personal computers per family**; one item of
  each type for other electrical/electronic appliances and main furniture items.
- File: MOIA sends the details electronically and the customs file opens **automatically**. If not
  (error, or status received after a long stay with only a printed confirmation), open it with a
  customs officer or by email, showing the MOIA certificate and a foreign passport with the aliyah
  visa or an Israeli passport.
- Period: from the day oleh status is received until **3 years** from aliyah.
- Extensions:
  - Regular army or national service during the period: service time isn't counted (career service
    excluded).
  - Higher education begun within 18 months of entry as a regular student, continuous, up to 5
    years (longer for medicine and law): extended to 1 year after studies end; leaving abroad
    afterward doesn't freeze it.
  - 6+ consecutive months abroad (**not for katin chozer**): time abroad isn't counted. Request by
    online form, no visit or documents needed. Can extend up to 6 years, longer in some cases.
  - Exceptions committee by email for special cases (e.g. cargo arrived before status was granted,
    or special circumstances after 3 years).
- Spouses: may use either spouse's rights (the broader applies); exemption needs the other spouse's
  passport checked; if a spouse used a limited-quota item type before the marriage, that type isn't
  exempt again unless 6 years have passed since that release; spouses who got status at different
  times share **3 shipments total**.
- Goods: household goods; not permanent installations (plumbing, building, flooring, wall
  coverings). The approval also allows buying Israeli-made air conditioners VAT-free (up to 2 per
  family, or 1 mini-central). Hand tools for one's profession up to **USD 1,650**. Business
  machinery up to **USD 36,000 FOB** with the director's approval and a bank guarantee for the taxes.
- Shipments: **at most 3** in total (post, container, etc.). A postal parcel of only clothing and
  shoes arriving from 30 days before to 3 months after receiving status is exempt and doesn't count.
  Accompanying baggage brought on the same conveyance by someone arriving on an aliyah visa with
  status on entry is exempt and doesn't count; items over USD 200 each, or over the green-channel
  amounts, go through the red channel with a declaration.
- Car (customs_prepare_vehicle_import, customs_release_imported_vehicle,
  customs_buy_car_with_oleh_benefit):
  - Exempt from purchase tax, but pays **50% customs + VAT (77% combined)**.
  - Conditions: make and model approved for import by the Ministry of Transport; imported within
    **3 years** of aliyah; held a valid licence from the last country of residence on the eve of
    aliyah; holds a licence valid in Israel.
  - Spouses: one car between them at the reduced rate, and only they may drive it.
  - Sale: only after **4 years** of use in Israel; if abroad more than 12 months during those 4
    years, the missing time must be made up. Earlier transfer to a non-eligible buyer only after 1
    year from release and after paying the remaining taxes. Sale to another eligible oleh starts a
    new 4-year restriction for them.
  - A motorcycle released with rights doesn't block a later car if the period is still open, the
    remaining tax on the motorcycle was paid, and 1 year has passed since its release.
  - Cars made from 01.01.2007: green-tax adjustment by pollution grade (table on the page; grade 1
    reduces tax by NIS 8,714, the highest grades add up to NIS 5,214).
- CUSTOMS-2 (electric cars): not settled. S1 shows the general purchase-tax reduction on electric
  cars (83% to 48%) is a temporary order now extended to 10.02.2027. The oleh-vs-general comparison
  still needs a source.

### Status definitions (aliyah_basis options; receive_arrival_documents, moia_open_file,
### moia_sal_klita, register_child_born_abroad, doc_teudat_oleh)
Source: S4, MOIA "eligibility for assistance" guide (Hebrew), updated 01.11.2026. The page says the
procedure in force on the day of the request is what counts.
- **Oleh:** received oleh status from the Population Authority under the Law of Return. For MOIA
  assistance: aged 17+ on the day of status (other definitions cover minors and children of olim),
  and **did not stay in Israel 5+ years within the 12 years before** receiving status.
- MOIA assistance types: absorption basket, income support, ulpan, housing, employment, business
  support, higher-education tuition grant, soldier aid.
- **Ezrach oleh:** born abroad to a parent who is an Israeli citizen, and would have been eligible
  as an oleh if not already a citizen. Eligibility period starts on the earlier of the first
  Teudat Zehut or the MOIA eligibility certificate at Ben Gurion. Assistance is the same as an
  oleh's. Health insurance as a new oleh, but must register with a MOIA representative so Bituach
  Leumi recognizes residency. Documents: passports or other proof of the length of past visits,
  updated Teudat Zehut. Customs: ask Customs (S2 confirms eligibility).
- **Katin chozer:** an Israeli citizen who left before turning 14 (inclusive) with a parent, or
  joined a parent abroad, and came back to settle at 17+, after at least 4 years abroad, and would
  have been eligible as an oleh if not a citizen. Visits under 122 days per calendar year don't
  count as returning. IDF or national service, plus up to 6 months around it, doesn't count;
  neither do listed study and volunteer frameworks of 6+ months. Parent-employment rule: if under
  23 on return, no parent was sent abroad or employed there by the state or listed national bodies,
  unless 5 years passed since that ended (exceptions for 10+ years abroad with enlistment within a
  year). Health insurance as a new oleh, with the same MOIA registration step as ezrach oleh.
  Documents: updated Teudat Zehut, passport showing departure before 14, proof of continuous stay
  abroad, parents' departure dates.

## Transport (data point only)
- S2 says a foreign licence is valid for 1 year from the "determining entry", which comes after at
  least 6 consecutive months abroad. This matches NBN in TRANSPORT-1, but the Transport Regulations
  (law) give a different rule. Law still wins; add S2 as a data point in TRANSPORT-1.

## Conflicts
- TAX-1: resolved toward 10.02.2027 (S1 official notice with legal basis; S5 agrees).
- CUSTOMS-1: resolved: 3 TVs and 3 PCs per family (S2, updated 21.10.2026), agreeing with NBN's
  customs page and Shivat Zion. NBN's shipping guide (2025) figure of 2 is outdated.
- CUSTOMS-2: still open (see above).

## Hebrew vs English
- Not compared in this pass. The customs guide links Spanish, French and Russian versions; the
  English one wasn't checked.

## Unfetchable / not read
- guide-for-the-new-immigrant-HE.PDF: loads in the browser, but the PDF viewer exposes no text.
  Needs a download and text extraction (the owner can approve a download).

## Sources
- S1: https://www.gov.il/he/pages/pa281026-1 | Extension of tax enactments under s.38 of Basic Law:
  The Knesset | publisher: gov_tax | kind: official | lang: he | last_updated: 2026-12-07
  (published 2026-10-28) | fetched: 2026-12-09 | translation: none checked | notes: read in a browser.
  Item 2 covers the 2026 olim encouragement law.
- S2: https://www.gov.il/he/pages/guide-for-immigrants-and-foreign-residents (chapters 1-8, via
  ?chapterIndex=) | Import-tax guide for new olim | publisher: gov_tax | kind: official | lang: he |
  last_updated: 2026-10-21 (published 2019-08-25) | fetched: 2026-12-09 | translation: es/fr/ru
  linked, en not checked | notes: read in a browser. Chapters 9-11 (prohibited and conditional
  items, contact) not read.
- S3: https://www.gov.il/he/pages/tax-reform-for-new-olim | The olim tax reform, Q&A | publisher:
  gov_aliyah | kind: official | lang: he | last_updated: 2026-10-20 (published 2026-04-27) | fetched:
  2026-12-09 | notes: predates S1, so its "end of 2026" window is superseded.
- S4: https://www.gov.il/he/pages/eligibility_for_assistance_definitions (chapters 2, 4, 6) |
  Eligibility for assistance | publisher: gov_aliyah | kind: official | lang: he | last_updated:
  2026-11-01 (published 2018-03-15) | fetched: 2026-12-09 | notes: chapters 3, 5, 7-9 (minor oleh,
  child of olim, family, returning resident, A/1) not read.
- S5: https://www.gov.il/he/pages/immigrant-guide-1 (intro and chapters 3, 5, 7) | Income-tax
  benefits guide for new olim | publisher: gov_tax | kind: official | lang: he | last_updated:
  2026-11-01 (published 2025-04-24) | fetched: 2026-12-09 | notes: chapters 2, 4, 6 (credit points
  detail, claiming, acclimatization year) not read.
