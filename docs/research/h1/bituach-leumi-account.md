# Bituach Leumi: online account, personal details, staying abroad, payments

Fetched 2026-12-12. Researcher: H1 topic agent (Bituach Leumi account).

## Summary

Bituach Leumi (BTL) runs a personal online account ("שירות אישי", ps.btl.gov.il). Anyone aged 16
or over without an active user code can order a code and password online (sent to mobile and/or
email) or get them at a branch. In the account you can see allowances, payments and letters,
download confirmations, send documents and update personal details. Bank details for allowances
are updated through a separate online service and are checked with the bank. BTL's address follows
the population registry. An oleh who goes abroad for a while but keeps their life in Israel stays
insured and must keep paying. BTL asks for a multi-year report (form 6101) before leaving; if the
person has no work, they pay the minimum (NIS 266 a month in 2026). Unpaid health contributions
during long absences can lead to a waiting period of up to 6 months for health care after
returning. BTL generally treats a person as resident for the first 5 years abroad. Standing orders
(bank, or credit card) are the easy way to keep paying.

## Task candidates

### btl_online_account: Open your Bituach Leumi online account and check your details
- Category: benefits
- Who it applies to: olim (all three statuses) aged 16 or over (F1).
- Rule sketch: `aliyah_basis` in [oleh, ezrach_oleh, katin_chozer] and `age` >= 16 (age_on today).
- Facts:
  - F1 [applies_if] The personal-site code and password can be ordered by anyone aged 16+ who has no active user code. | value: 16 | sources: S1 (single source)
  - F2 [steps] Order the code online; it is sent to the mobile phone and/or email. Alternatively get code and password at the nearest branch. | sources: S1, S10
  - F3 [summary] In the personal site: download confirmations, see allowances and payments, see letters sent, send documents to the branch, update personal details, issue a secret code for phone service. NBN's list: update personal information, update payment details, upload paperwork, submit requests, medical committee information. | sources: S1, S10
  - F4 [steps] NBN's walk-through: the account uses details from the teudat zehut, a temporary password by SMS, then a new password (letters and digits, 6-10 characters), email and mobile confirmation. | sources: S10 (single source; English; screen names may change)
  - F5 [steps] BTL's bank-details service updates the account allowances are paid into; separate entries exist for several allowance types; the change depends on verification with the bank; an SMS confirmation is possible. | sources: S2 (single source)
  - F6 [steps] Address: under the Address Update Law, BTL mail goes by the address registered at the Ministry of Interior; BTL records a different address only on the person's written request (2006 circular). | sources: S3 (single, old)
  - F7 [where] Phone line *6050 (also 04-8812345 on BTL pages). | sources: S1-S9 page header, S17 (guide p.20)
  - F8 [timing] The 2023 guide says to contact BTL on arrival to arrange contributions and check allowances. No source gives a time for the account. | sources: S17 (window 0-60 days is our reading)
  - F9 [notes_if] The guide (p.13) advises not changing the bank account in the first years; if it must change, tell the Ministry of Aliyah at once. The account details are passed to BTL for allowances. | sources: S17 (single; older)
- Agreement: F2/F3 BTL (Hebrew official) + NBN. F1, F5, F6 single source.
- Problems: NBN's "Update Personal Details" page (S11) dates from 2023 and links to an old form URL (DigitalContactNForm.aspx) that now lands on ps.btl.gov.il; it only covers email and phone. NBN gives an online-account tech-support number (04-881-2245) that differs from BTL's national line (04-8812345); not used. No source says opening the account is free (no cost field).

### btl_report_stay_abroad: Before a long stay abroad, tell Bituach Leumi and keep paying
- Category: benefits
- Who it applies to: olim aged 18+ (contributions are owed from 18: S17 p.71-72, S16) who go abroad temporarily.
- Rule sketch: `aliyah_basis` in [oleh, ezrach_oleh, katin_chozer] and `age` >= 18. Optional; long-running window (0-365 days) because the real trigger is each departure. A future `plans_long_stay_abroad` question is not proposed (see Questions needed).
- Facts:
  - F1 [applies_if/steps] Temporary stay abroad (studies, trip, temporary work, visiting relatives) with life still centered in Israel: before leaving, fill in the multi-year report form and give it to the insurance and collection department of the nearest branch, or via the website's send-documents service. | sources: S4 (he), S5 (en), S12 (form 6101 named)
  - F2 [steps] Moving the center of life abroad: fill in the residency questionnaire for people living abroad instead (BTL links it as form T627). | sources: S4, S5, S7
  - F3 [timing] Before departure. No minimum length on BTL. NBN: inform BTL for any trip of one month or more, whatever the year of aliyah. | sources: S4, S5, S12; NBN S15 (threshold, single)
  - F4 [steps] NBN's alternative: message from the personal account (contact, topic "ביטוח וגביה"), stating each traveler's name and ID, aliyah date, purpose, dates, and that Israel remains the center of life; or upload a letter on the main site; or book a branch appointment. | sources: S14, S15 (single publisher)
  - F5 [applies_if] Residents must keep paying national insurance and health insurance contributions while abroad; late health payments can harm health-care and allowance rights. | sources: S6, S12, S15
  - F6 [cost] No work and no income abroad: minimum NIS 266 a month (from 2026-01-01). Long trip: pay the minimum for the trip months; a month with even one day of work counts as a working month. KZ: paid every 3 months. | sources: S6, S12 (266); S6 only (one-day rule)
  - F7 [notes_if] Residency: BTL keeps a person registered as resident for the first 5 years abroad and may examine residency earlier if it has information suggesting they stopped being resident; after 5 years residency is ended unless the stay is shown to be temporary (questionnaire + proof); appeal possible. | sources: S7, S15
  - F8 [notes_if] NBN: notifying BTL does not guarantee residency will not be affected. | sources: S14 (single)
  - F9 [notes_if] Health waiting period: law s.58 defines an absence year as 12 consecutive months with 182+ days abroad; an absence period is at least two consecutive absence years; periods as a paying resident (no health-contribution debt more than 12 months late) and time before first becoming an oleh are not counted. Waiting = 1 month per absence year, max 6; a "month" = 25 consecutive days in Israel. It can be redeemed by a special payment (up to 6 monthly instalments). BTL and KZ summarize it as 18+ consecutive months abroad plus 12 months unpaid; BTL says min 2, max 6 months. | sources: S9 (law), S8, S12, S15 (see Conflicts C1)
  - F10 [notes_if] Allowance recipients: the guide warns that a special old-age benefit recipient who leaves without reporting may create debts to repay; NBN suggests a branch appointment before 3+ months abroad for special pensions. | sources: S17 (p.77), S15
  - F11 [notes_if] Child allowance continues for the first 3 months a child is abroad and stops from the 4th month, with exceptions (parent sent by an Israeli employer, medical treatment abroad, Israeli mission employee); report on form 5034 in those cases. | sources: S13 (single; also in btl_child_allowance_check)
  - F12 [steps] Payment: bank standing order (direct-debit form to the bank branch, or beneficiary code 28900 on the bank's website), credit-card standing order (payments site, or form to the branch), card or cash with voucher, bank transfer. Standing orders collect monthly payments only, not an existing debt (unless a payment arrangement was made). | sources: S16 (he official), S18 (NBN)
- Agreement: F1, F2 BTL he/en (one publisher) + Kol Zchut for 6101; F5, F6 (266) BTL + KZ; F7 BTL + NBN; F9 law + BTL + KZ + NBN; F12 BTL + NBN (28900, debt not covered). Single: F3 threshold, F4, F6 one-day rule, F8, F11.
- Problems: BTL's waiting-period page lists "עולה לפי חוק השבות", ezrach oleh and katin chozer among those exempt from the waiting period. The law (s.58(a)(2)) only excludes time before first becoming an oleh, so the exemption most likely covers first arrival, not later absences. Not shown to readers; ask BTL. Several BTL facts (5-year residency; reporting) are general to all residents, not olim-specific.

## Documents

- Form 6101 (multi-year report, דין וחשבון רב שנתי): existing `doc_btl_form_6101`. BTL (S4, S6) and KZ (S12) name it for reporting before leaving; KZ links the PDF https://www.btl.gov.il/טפסים%20ואישורים/Documents/T6101.pdf (not fetched).
- Residency questionnaire for people living abroad (form 627, govforms T627@btl.gov.il): only for people moving their life abroad; not modeled as a document (the task only mentions it).
- Direct-debit authorization form (NBN calls it form 6127; BTL just says "הוראה לחיוב חשבון"): not modeled.

## Questions needed

None. A question like `plans_long_stay_abroad` (boolean, not sensitive) would let the abroad task
show only to people planning to travel, but trips are rarely known in advance; the task is
optional and long-running instead.

## Conflicts

- C1 (proposed BTL-6). When the health waiting period applies after time abroad. Law s.58 (Wikisource, S9): two consecutive "absence years" (182+ days abroad in 12 months), not counting periods as a paid-up resident (no health-contribution debt over 12 months late). BTL (S8, undated) and Kol Zchut (S12, 2026-10-13): 18+ consecutive months abroad and 12+ months of unpaid health contributions. Law wins; the task shows the law's wording and names BTL's simpler version (`law_wins`, shown in notes_if).
- Not a conflict: BTL's 2-month minimum waiting period follows from the law's two absence years.
- Not a conflict: NBN's one-month threshold vs BTL's "before leaving" with no length; NBN's is advice and is shown as NBN's.

## Hebrew vs English

- BTL "how to report travel abroad": Hebrew S4 and English S5 say the same (multi-year report before leaving; residency questionnaire when emigrating). Neither names the form number; Kol Zchut does (6101).
- NBN (English only) adds the one-month advice and the personal-account message route, which no BTL page fetched describes.
- NBN "Update Personal Details" (2023) is outdated against BTL's current site: its link now opens the personal service site, and it covers only email/phone.

## Unfetchable / dead

- https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents (Ministry of Aliyah personal area): gov.il (Cloudflare), not tried. Would confirm how bank-account changes are reported to the Ministry of Aliyah (btl_online_account F9).
- https://b2b.btl.gov.il/BTL.ILG.Payments/DigitalContactNForm.aspx (linked from NBN S11): now redirects to https://ps.btl.gov.il/ (an Angular app shell; no text without login). Not dead, but the NBN link is stale.
- https://ps.btl.gov.il/ : JavaScript app; plain fetch returns only template placeholders. Used only as the online_url, not as a fact source.
- Kol Zchut "המוסד לביטוח לאומי" (S19, 2024-05-05): fetched; it is a contact card with no facts about the account, travel or payments. Not used.

## Sources

- S1: https://www.btl.gov.il/About/KodSodi/Pages/default.aspx | הזמנת קוד לאתר האישי וקוד סודי | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-12 | translation: none checked | notes: age 16; code by mobile/email or at a branch; list of account actions.
- S2: https://b2b.btl.gov.il/BTL.ILG.Payments/BankAllInfo.aspx | עדכון פרטי חשבון בנק | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-12 | translation: none | notes: online service page; bank verification.
- S3: https://www.btl.gov.il/Insurance/HozrimBituah/Bituah/Pages/%D7%97%D7%95%D7%A7%20%D7%A2%D7%93%D7%9B%D7%95%D7%9F%20%D7%9B%D7%AA%D7%95%D7%91%D7%AA.aspx | חוק עדכון כתובת, התשס"ה-2005 (circular ביטוח/1332) | publisher: btl | kind: law (procedure) | lang: he | last_updated: 2006-08-24 | fetched: 2026-12-12 | translation: none | notes: old circular.
- S4: https://www.btl.gov.il/Insurance/Living_abroad/Pages/keitzadmedavhimaletziyalehutzlaaretz.aspx | כיצד מדווחים על יציאה לחוץ לארץ? | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-12 | translation: S5 | notes: —
- S5: https://www.btl.gov.il/English%20Homepage/Insurance/An%20Insured%20Person%20Residing%20Abroad/Pages/HowToReport.aspx | How to report your travel abroad? | publisher: btl | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-12 | translation: S4 | notes: matches Hebrew.
- S6: https://www.btl.gov.il/Insurance/Living_abroad/Pages/tashlumdmeibituah.aspx | תשלום דמי ביטוח בזמן השהות בחו"ל | publisher: btl | kind: official | lang: he | last_updated: none shown (figures from 01.01.2026) | fetched: 2026-12-12 | translation: none checked | notes: also covers relocation and treaty countries. Index page https://www.btl.gov.il/Insurance/Living_abroad/Pages/default.aspx also fetched (index only).
- S7: https://www.btl.gov.il/Insurance/Living_abroad/Pages/minehshavletoshavisrael.aspx | מי נחשב לתושב ישראל | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-12 | translation: English Whois.aspx (not fetched) | notes: 5-year rule; early termination (T629).
- S8: https://www.btl.gov.il/Insurance/Living_abroad/Pages/chishuvTkufatHamtana.aspx | תקופת המתנה לקבלת שירותים רפואיים | publisher: btl | kind: official | lang: he | last_updated: none shown | fetched: 2026-12-12 | translation: English Waitingperiod.aspx (linked from NBN; not fetched) | notes: 18 months wording; olim exemption list (see Problems).
- S9: https://he.wikisource.org/wiki/חוק_ביטוח_בריאות_ממלכתי | חוק ביטוח בריאות ממלכתי, התשנ"ד-1994, s.58 | publisher: knesset | kind: law | lang: he | last_updated: none shown | fetched: 2026-12-12 | translation: none | notes: unofficial consolidated text.
- S10: https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/create-a-bituach-leumi-account/ | Create a Bituach Leumi Account | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-12 (metadata) | fetched: 2026-12-12 | translation: none | notes: the coverage URL (/government-services/create-...) redirects here.
- S11: https://www.nbn.org.il/life-in-israel/government-services/update-personal-details-in-bituach-leumi/ | Update Personal Details in Bituach Leumi | publisher: nbn | kind: organization | lang: en | last_updated: 2023-05-23 (metadata) | fetched: 2026-12-12 | translation: none | notes: outdated.
- S12: https://www.kolzchut.org.il/he/דמי_ביטוח_לאומי_ודמי_ביטוח_בריאות_לתושב_ישראל_השוהה_בחו"ל | דמי ביטוח לאומי ודמי ביטוח בריאות לתושב ישראל השוהה בחו"ל (הליך) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-10-13 | fetched: 2026-12-12 | translation: none | notes: cites National Insurance Law s.76.
- S13: https://www.kolzchut.org.il/he/קצבת_ילדים | קצבת ילדים | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-09-22 | fetched: 2026-12-12 | translation: none | notes: re-fetched (was S29 in bituach-leumi.md).
- S14: https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/notify-bituach-leumi-of-travel/ | How to Notify Bituach Leumi of Travel | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-04 (metadata) | fetched: 2026-12-12 | translation: none | notes: coverage URL redirects here.
- S15: https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/bituach-leumi/ | Bituach Leumi | publisher: nbn | kind: organization | lang: en | last_updated: 2026-05-09 (metadata) | fetched: 2026-12-12 | translation: none | notes: re-fetched (S38 in bituach-leumi.md); one-month advice confirmed.
- S16: https://www.btl.gov.il/Insurance/WaysToPay/Pages/%d7%9c%d7%9e%d7%99%20%d7%a9%d7%90%d7%99%d7%a0%d7%9d%20%d7%a2%d7%95%d7%91%d7%93%d7%99%d7%9d%20%d7%a1%d7%98%d7%95%d7%93%d7%a0%d7%98%d7%99%d7%9d%20%d7%95%d7%aa%d7%9c%d7%9e%d7%99%d7%93%d7%99%20%d7%99%d7%a9%d7%99%d7%91%d7%95%d7%aa.aspx | למי שאינם עובדים, סטודנטים ותלמידי ישיבות (ways to pay) | publisher: btl | kind: official | lang: he | last_updated: none shown (2026 payment dates) | fetched: 2026-12-12 | translation: none checked | notes: standing orders, 28900, quarterly dates. Index https://www.btl.gov.il/Insurance/WaysToPay/Pages/default.aspx also fetched.
- S17: https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF | מדריך לעולה (owner's copy, .fetch-cache/g1/moia-guide-2023.txt), pp. 13, 20, 71-72, 77 | publisher: gov_aliyah | kind: official | lang: he | last_updated: 2023-11-08 | fetched: 2026-12-12 | translation: none | notes: older; newer sources win.
- S18: https://www.nbn.org.il/life-in-israel/government-services/bituach-leumi/set-up-monthly-payments/ | Set Up Monthly Bituach Leumi Payments | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-02 (metadata) | fetched: 2026-12-12 | translation: none | notes: form 6127, code 28900, card via "בירור גביה".
- S19: https://www.kolzchut.org.il/he/המוסד_לביטוח_לאומי | המוסד לביטוח לאומי | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2024-05-05 | fetched: 2026-12-12 | translation: none | notes: contact card; not used for facts.
- Also fetched, not used: https://www.btl.gov.il/%D7%98%D7%A4%D7%A1%D7%99%D7%9D%20%D7%95%D7%90%D7%99%D7%A9%D7%95%D7%A8%D7%99%D7%9D/forms/general_forms/Pages/ChangePersonalInf.aspx (form 912 "Change in personal information": title only, no text).

## What would raise the tasks to source_checked

- btl_online_account: a second publisher for the age-16 rule (e.g. Kol Zchut or the BTL English code page) and for the bank-update service; a current page on how BTL takes the address (Kol Zchut "חוק עדכון כתובת" page or a newer BTL page); the gov.il Ministry of Aliyah personal-area page for the bank-account advice (newer than the 2023 guide); a source for a time window (or accept "Suggested time" under the owner decision of 2026-12-10, since there is no hard deadline). Run check-links.
- btl_report_stay_abroad: settle the olim waiting-period exemption with BTL or the BTL English page; a second publisher for the one-working-day rule and the personal-account route; a BTL page for the allowance-recipient warning beyond the 2023 guide; a BTL page for the 4th-month child allowance rule (already open in btl_child_allowance_check). The timing window is ours, but there is no hard deadline, so the 2026-12-10 owner decision may cover it.

## Integration notes for the main session

- New task ids: `btl_online_account` (content/tasks/benefits/btl_online_account.yaml),
  `btl_report_stay_abroad` (content/tasks/benefits/btl_report_stay_abroad.yaml). Both
  unverified; `npm run validate` passes with no errors.
- `btl_report_stay_abroad` replaces the research candidate `btl_notify_travel_abroad`
  (docs/research/bituach-leumi.md); update docs/content-inventory.md and the coverage row
  "Bituach Leumi online account, updating details, reporting travel abroad, monthly payments"
  (docs/coverage/topics.md) to point at both tasks.
- Personas: every persona with `aliyah_basis` oleh/ezrach_oleh/katin_chozer and age 16+ shows
  `btl_online_account`; 18+ shows `btl_report_stay_abroad` (long-running). Persona tests that
  count items may need updating. `family.json` shows the child-allowance note.
- Suggested small changes to existing items (not made): `btl_report_not_working` and
  `btl_open_self_employed_file` could mention the standing order (code 28900, S16/S18) as the
  easy way to pay; `btl_child_allowance_check` can now cite this note's S13 re-fetch;
  `btl_online_account` step 4 points to `report_registry_details_and_address` by wording only
  (add `requires` if the owner wants an ordering link).
- docs/content-conflicts.md: add **BTL-6. When the health waiting period applies after time
  abroad [H1]**: values law s.58 (two consecutive absence years of 182+ days; paid-up periods not
  counted) vs BTL (undated) and Kol Zchut (2026-10-13) "18 consecutive months abroad + 12 months
  unpaid"; shown: the law's wording, BTL's named (`law_wins`, notes_if); affects
  btl_report_stay_abroad. Also record as "not a conflict": NBN's one-month advice vs BTL's
  "before leaving".
- docs/sources.md: NBN "Update Personal Details in Bituach Leumi" (2023-05-23) links
  b2b.btl.gov.il/BTL.ILG.Payments/DigitalContactNForm.aspx, which now redirects to the personal
  service app (stale link, not dead). ps.btl.gov.il is a JavaScript app (no readable text without
  login). NBN online-account tech-support number 04-881-2245 differs from BTL's 04-8812345
  (unconfirmed).
- docs/gov-il-pages.md: add https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents
  (would upgrade btl_online_account's bank-account note).
- Publisher ids: all used ids (btl, nbn, kol_zchut, knesset, gov_aliyah) are already in
  PUBLISHER_NAMES. No new ids.

Update (W1, 2026-12-12): the step's window from arrival was replaced by a "whenever" step with no
date (timing.anchor `whenever`), on the owner's decision.
