# Army (IDF) and national service

Fetched 2026-12-09. Researcher: army topic agent.

## Summary
Whether a new oleh must serve in the IDF, and for how long, depends on sex, on the "age of
arrival" (not always the aliyah date), and on family status on the day of enlistment. Under the
IDF's current policy (Hebrew page, for arrivals from 1 June 2020): men and women who arrive aged
18-21 and have no children must serve (men 32 or 24 months, women 24). Arrivals aged 22-27 may
volunteer. From 28, a request to volunteer is looked at case by case. Married women and parents
are not drafted. The law itself sets wider ages (men to 29, women to 26 at call-up), and it bars a
call-up in the first 6 months after someone becomes a citizen or resident after age 18 unless they
agree. IDF policy plans enlistment about a year after arrival. The first notice (tzav rishon)
comes by post and to the personal area of the mitgaisim site. The oleh then fills in a medical
questionnaire with a family doctor and goes to a recruitment office (lishkat giyus). Women can
claim an exemption on religious grounds through a sworn declaration. Exempt young people can do
sherut leumi (national service) instead. Children who arrive at 17 or younger are drafted like
Israeli-born teens. Lone soldiers have extra steps: recognition by the IDF and a grant from the
Ministry of Aliyah.

## Task candidates

### army_check_service_obligation: Find out whether you have to serve in the IDF, and for how long
- Category: army
- Who it applies to: olim (oleh chadash, ezrach oleh, katin chozer) aged 17-27 on arrival, men and women, and olim of 28 or more who want to volunteer (F1-F6). Ezrach oleh and katin chozer who are "bnei mehagrim" can also be drafted without making aliyah if they stay in Israel too long (F9).
- Rule sketch: `age` at `arrival_date` between 17 and 27 → applies. Without `sex` (proposed), show both columns of the table. Without `has_partner`/`children`, the family-status cases "might apply". Use `age_on: arrival_date`. Timing: informational, from day 0 (better before arrival, since a long earlier stay in Israel can move the age of arrival, F7).
- Facts:
  - F1 [applies_if] IDF policy for arrivals from 2020-06-01. Single, or married with no children, at age of arrival 18-19: women serve 24 months, men 32. At 20-21: women 24, men 24. Married with children, arrival 18-21: may volunteer for 24 months. Arrival 22-27: may volunteer for 18 months. 28 and over: a request to volunteer is decided case by case. Married women are not drafted. | value: as listed | sources: S2 (he), S3 (en), S4 (he); S6 and S7 (nbn) agree for 18-21 and for the volunteering principle, but see C1-C3; S11 (shivat_zion) agrees for 18-21
  - F2 [applies_if] The draft obligation and length are set by age of arrival together with family status **on the day of enlistment** (not the day of aliyah). | sources: S2 (he); S6, S7 (nbn: family status "at the time of enlistment")
  - F3 [applies_if] Combat roles and roles listed under section 16A regulations: the oleh must extend service by 24 months of "additional regular service" (שס"ן) as a placement condition. Elite units and similar need a longer extension. | sources: S2, S3 (idf); NBN (S6) instead says single women in combat serve a full 32 months, and some roles need a full service or longer
  - F4 [applies_if] Law: the recruitment officer may call up men aged 18-29 and women aged 18-26 who are fit for service. Regular service is 32 months for men called up at 18-26 (30 months for call-ups after 2029-06-30), 26 months for men called up at 27-29, and 24 months for women called up at 18-26. A man who came as an oleh after turning 27 serves 20 months, and a woman 18 months. | value: law ss. 13, 15, 16 | sources: S1 (law). The IDF policy (F1) is much narrower than the law. No fetched source names the order or decision behind the policy (see Problems)
  - F5 [applies_if] Ages under the Defence Service Law are counted by the Hebrew calendar. The birth date is the one in the Population Registry. | sources: S1 (law s. 2 and schedule) (single source)
  - F6 [applies_if] Olim who arrived at 17 or younger serve 32 months whatever their family status (NBN; by context, men). | sources: S6 (single source). The law (S1 s. 15, 16) gives the regular lengths to anyone called up at 18-26, which fits, but no IDF page restates it for minors
  - F7 [applies_if] "Age of arrival" means the age when a significant stay in Israel began, and can differ from the aliyah date. Earlier long stays (a year-long program, staying on after a visit) can move it earlier. Resetting it needs 12 months away after one recognised Masa year, or 24 months away after a non-program year (with up to 120 days of visits per calendar year). NBN notes that the IDF is reviewing the 24-month rule. | sources: S6 (nbn, 2026-07-13). The IDF English page (S3) gives a different test (see C4). The Hebrew IDF page states none
  - F8 [steps] To check your record of entries and exits, ask the Ministry of Interior (Population Authority) for a report of entries and exits. | sources: S6, S7 (nbn) (single publisher). The gov.il service page has not been read
  - F9 [applies_if] Bnei mehagrim are Israeli citizens born abroad, or who left Israel with their parents before 16. Many arrive as ezrach oleh or katin chozer. They keep their non-draft status only while they spend no more than 120 days a year in Israel (their parents no more than 180). They get one "year of stay" of 121-365 days, with 60 days abroad before and after it. If they exceed these limits, the draft obligation starts. | sources: S4 (idf he, 2025-07-01), S7 (nbn)
  - F10 [where] Questions about age of arrival and length of service: the IDF's Meitav unit (phone 1111), or NBN's lone-soldier staff. Overseas recruitment (Meitav, for enlisting early): WhatsApp 052-945-8579, phone 03-7387080. | sources: S6, S8 (nbn); S11 (shivat_zion) for the overseas contacts (single source)
  - F11 [cost] No fetched source states a cost. TODO.
- Agreement: F1 is agreed by IDF (he/en) for the 18-21 rows. NBN and Shivat Zion agree on 18-21 for men and single women. F2 is agreed by IDF and NBN. F9 is agreed by IDF and NBN. F4 and F5 come from the law alone, as law. F3 partly conflicts. F6 and F7 are single source.
- Problems: conflicts C1-C4. The law-vs-policy gap (F4 vs F1) needs a decision: law wins over other sources, but the IDF can exempt or shorten service by order (S1 s. 36). No fetched page says which order applies the age-of-arrival policy, so neither can be marked as wrong. The tables need exact ages (birth date), and the questionnaire has only `birth_year`.

### army_tzav_rishon_after_aliyah: Answer your first IDF notice (tzav rishon)
- Category: army
- Who it applies to: olim who must serve under F1 above, roughly men and women aged 18-21 on arrival, single or married without children. Also those 22-27 who choose to volunteer.
- Rule sketch: `age` at `arrival_date` 18-21 (might apply when `children`/`has_partner`/`sex` are unknown; married women are excluded). Timing window: from `arrival_date` + 6 months to + 12 months for the notice (F2 says 6-12 months; F3 says about 9 months after the Teudat Zehut). Not a hard deadline from our side: the date comes in the notice. Enlistment is expected from about + 12 months.
- Facts:
  - F1 [timing] Law: someone who became a citizen or permanent resident after 18 may be called up for regular service within 24 months of that date, but not in the first 6 months unless they agree. | value: not before 6 months; within 24 months | sources: S1 (law s. 20(a)(2))
  - F2 [timing] IDF policy: olim enlist only after a year from their first arrival in Israel, to give time to settle and learn Hebrew. NBN: the notice arrives 6-12 months after aliyah, and the enlistment date falls 12-24 months after aliyah. | sources: S2, S3 (idf); S8 (nbn, 2023-03-30); S11 (shivat_zion: one year to adapt)
  - F3 [timing] NBN's newer page: the notice is sent about 9 months after the Teudat Zehut is issued. | sources: S6 (nbn, 2026-07-13) (single source; it is consistent with F2)
  - F4 [steps] Olim can ask to enlist earlier than the one-year grace period. Contact IDF overseas recruitment (Meitav) or NBN's lone-soldier staff. | sources: S6, S8 (nbn); S11 (shivat_zion)
  - F5 [steps] Ezrach oleh and katin chozer do not need to go to a recruitment office straight after aliyah. The Ministry of Aliyah reports their arrival to the IDF, which decides on their obligation. | sources: S8 (nbn) (single source)
  - F6 [steps] The notice goes to the address registered on the Teudat Zehut, so keep that address up to date at the Population Authority. Notices also come through the personal area of the mitgaisim site, by SMS and by email. | sources: S8 (nbn) (single source; the link to address change is in status-ids.md, report_registry_details_and_address)
  - F7 [steps] The notice gives the date and hour at the recruitment office, and a personal code for the personal area of mitgaisim.idf.il. In the personal area you upload medical documents and diagnoses, fill in the data-verification questionnaire, and later see your results. | sources: S5 (idf he, 2021-11-01); S8 (nbn); S12 (shivat_zion)
  - F8 [steps] Medical questionnaire: you fill in the first part, and your family doctor fills in the rest (height, weight, blood pressure, pulse; valid 3 months). IDF: send it, signed, about two weeks before the appointment. NBN: return it within 14 days of receiving the notice. | sources: S5 (idf), S8 (nbn) (see C5)
  - F9 [steps] Recommended: do a urine test (valid 6 months) and an eye test through your health fund in advance (Shivat Zion: an eye doctor, not an optometrist). Bring a summary from a specialist for any chronic condition. Upload any learning or psychological assessments and ADHD prescriptions through the site before the appointment. | sources: S5 (idf); S12 (shivat_zion)
  - F10 [documents] Bring the notice (paper or on your phone) and a valid ID: Teudat Zehut, Israeli passport, Israeli driving licence or Teudat Oleh. The IDF also lists the parents' personal details, a foreign passport if you have one, and the signed medical questionnaire. | sources: S5 (idf he), S8 (nbn)
  - F11 [steps] At the office: data check and interview (Hebrew level assessed), psychotechnical tests (available in English, Spanish, French and Russian), medical exam, profile. NBN: a Hebrew score of 7 or more means no Michve Alon Hebrew course. A medical profile can be appealed within 30 days with medical documents. | sources: S5 (idf, stations); S8 (nbn, Hebrew score, test languages and appeal) (the score threshold and the appeal window are single source)
  - F12 [cost] NBN: travel to the appointment is free with a Rav-Kav. Upload the travel document in the personal area 48 hours before. | sources: S8 (single source). The appointment itself: no fetched source states a fee. TODO.
  - F13 [where] The regional recruitment office (lishkat giyus) nearest the address on the Teudat Zehut. Phone 03-738-8888 / *3529 (NBN), Meitav 1111. | sources: S5 (idf), S6, S8 (nbn)
- Agreement: F2 is agreed by IDF, NBN and Shivat Zion, and fits the law (F1). F7 and F10 are agreed by IDF and NBN. F9 is agreed by IDF and Shivat Zion. F3, F5, F6, F11 (in part) and F12 are single source. F8 is a conflict on timing (C5).
- Problems: the window is our reading. No source gives a fixed day count for the notice. Possible duplicate with the status-ids address task: link to it instead of repeating it.

### army_religious_exemption_women: Women: request an exemption on religious grounds (if it applies)
- Category: army
- Who it applies to: women who must serve under army_check_service_obligation and who keep a religious way of life, as defined in F1. The law also has a conscience / religious-family-life exemption (F2).
- Rule sketch: proposed `sex` = female AND `age` at `arrival_date` 18-21 (married women are already exempt). This is a "might apply" task, because the app should not ask about religious practice (see Questions needed). Timing: from the Teudat Zehut (after aliyah) up to 90 days before the enlistment date. Recommended: start before or soon after the tzav rishon.
- Facts:
  - F1 [applies_if] Law: a woman who declares in writing, before a judge or a rabbinical-court dayan, that religious conviction prevents her from serving, that she keeps kosher at home and outside, and that she does not travel on Shabbat, is exempt once she hands the declaration to the authorised recruitment officer. If any condition stops being true within 24 months, she must tell the IDF at once. | sources: S1 (law s. 40)
  - F2 [applies_if] Law: a separate exemption exists for a woman who proves that reasons of conscience or a religious family way of life prevent her from serving, with an appeal to a committee. | sources: S1 (law s. 39(c)-(d)) (single source; no procedural source fetched)
  - F3 [steps] Go to a Rabbanut office (the religious council / rabbinical court). Say that you do not wish to serve for religious reasons; a short talk with a rabbi may be needed. Get the signed declaration (hatzharah). Hand it in at a recruitment office. The exemption (ptor) comes by post. Keep it: it is needed to start sherut leumi. | sources: S9 (nbn, 2026-07-02), S10 (nbn, 2025-12-02) (one publisher)
  - F4 [timing] Start before or after the tzav rishon. Have the exemption at least 90 days before the enlistment date, or the IDF may draft you. Processing takes 2-3 months (2-3 weeks for lone bnot sherut arriving in summer). If the exemption hasn't arrived by your tzav rishon date, you must attend. | sources: S9, S10 (nbn only)
  - F5 [applies_if] The IDF may interview you and may refuse the Rabbanut declaration if it doubts that you live a religious life. | sources: S9 (nbn) (single source)
  - F6 [cost] Rabbanut processing fee: NIS 65 (NBN 2026-07-02). Payment only by Israeli credit or debit card, or online in advance. | sources: S9 (nbn). The older NBN page (2025-12-02) says NIS 45 (C6)
  - F7 [where] Rabbanut branches (gov.il branch list, unfetchable), open 08:30-13:30. Check status in the IDF approvals portal (ishurim.prat.idf.il) or with Meitav, 1111. | sources: S9 (nbn) (single source)
  - F8 [documents] A temporary Teudat Zehut is needed to start (in the fast track for lone bnot sherut). Women who already hold an Israeli passport may apply before aliyah. | sources: S9 (nbn) (single source)
- Agreement: F1 and F2 come from the law alone. F3 and F4 come from NBN only (two pages count as one publisher), and the law agrees that a declaration handed to the IDF gives the exemption. Everything else is single source.
- Problems: the law says the declaration is made before a judge or a dayan of a rabbinical court. NBN says to go to the "Rabbanut". These are probably the same step, but the wording should be checked against the regulations (תקנות שירות בטחון (פטור נשים משירות בטחון מטעמים שבהכרה דתית), תשל"ח-1978, not fetched). The fee conflicts (C6). No Hebrew official procedure page was fetched; the gov.il and IDF pages are needed.

### army_notify_marriage_or_parenthood: Married women, pregnant women and parents: tell the IDF
- Category: army
- Who it applies to: olim who would otherwise be drafted (army_check_service_obligation) but are married women, pregnant women, mothers, or married people with children.
- Rule sketch: `age` at `arrival_date` 18-21 AND (`has_partner` OR `children` not empty). Might apply until `sex` and a real marital status are known. Timing: when the tzav rishon arrives (or when the status changes before enlistment).
- Facts:
  - F1 [applies_if] Law: a married woman is exempt from regular service. A mother and a pregnant woman are exempt from service once they notify, with evidence set by regulation. | sources: S1 (law s. 39(a)-(b))
  - F2 [applies_if] IDF policy: married women are not drafted. Married men and women with children (arrival 18-21) are not drafted and may volunteer for 24 months. | sources: S2, S4 (idf he); S3 (idf en: married men and women with at least one child are exempt); S6 (nbn: married women have an automatic exemption; married men with a child may volunteer); S11 (shivat_zion)
  - F3 [steps] How to notify and what evidence to bring (marriage certificate, child's birth record, medical letter for pregnancy): no fetched source gives this. TODO. NBN calls the married-women exemption "automatic" (S6), which may mean the registry status is enough. Not confirmed.
  - F4 [where] Presumably the recruitment office or the mitgaisim personal area. TODO: no source.
- Agreement: F1 is law. F2 is agreed by IDF (he/en), NBN and Shivat Zion.
- Problems: there are no steps, documents or office yet. `has_partner` covers unmarried partners, but the law speaks of marriage (see Questions needed). Shivat Zion says a married woman aged 18-21 can volunteer for 24 months (single source).

### army_volunteer_older_olim: Olim 22 and over: volunteering for the IDF or the reserves (optional)
- Category: army
- Who it applies to: olim aged 22-27 at arrival (voluntary service), olim of 28 and over (case by case), and olim of 26 and over (the reserves track "Olim Al Bet").
- Rule sketch: `age` at `arrival_date` >= 22. Optional task, no deadline.
- Facts:
  - F1 [applies_if] Arrivals aged 22-27 may volunteer: at least 18 months (IDF). NBN says 18 months non-combat and 24 months combat. 28 and over: the IDF looks at each request individually. NBN and Shivat Zion say 28 and over are not eligible to volunteer. | sources: S2, S3, S4 (idf); S6, S7 (nbn); S11 (shivat_zion) (C2, C3)
  - F2 [applies_if] "Olim Al Bet" (also called Shlav Bet): a reserves track for olim aged 26+ who arrived above draft age. It has screening (medical and security), a short basic training, then placement in a reserve unit. | sources: S13 (shivat_zion) (single source; it points to idf-aka.org and aliyapp.org, not fetched)
  - F3 [steps] To volunteer or enlist early, contact IDF overseas recruitment (Meitav). | sources: S11 (shivat_zion), S6 (nbn)
- Agreement: the 22-27 volunteering principle is agreed by IDF and NBN, but the length differs. 28+ is a conflict. Olim Al Bet is single source.
- Problems: low priority. It could be a note in army_check_service_obligation rather than a task.

### army_sherut_leumi_option: Consider sherut leumi (national service) instead
- Category: army
- Who it applies to: young olim who are exempt from the IDF (e.g. religious women with a ptor, married women, people not called up), aged 17-24.
- Rule sketch: `age` 17-24 (from `birth_year`). Might apply (an optional route). Timing: the service year usually starts in early September. Registration is open all year.
- Facts:
  - F1 [applies_if] People exempt under the Defence Service Law, or not called up, may volunteer for national-civic service from 17 (under 18 with written parental consent) up to 24 (27 for graduates of special education and for people with mental-health conditions). | sources: S15 (kol_zchut he, 2026-07-07); S10 (nbn: ages 17-24, for those who choose not to serve)
  - F2 [applies_if] Volunteers must be citizens or permanent residents. Non-citizens may be approved if they are entitled to an oleh visa or certificate under the Law of Return, or are in a Masa program. Their status must allow at least a 12-month stay, and the service must be in Israel. | sources: S15 (single source)
  - F3 [timing] At least one year of service. It usually starts at the beginning of September, but other start dates are possible. | sources: S15 (single source)
  - F4 [steps] Fill in the online application on gov.il (registration_for_national_service; unfetchable) and choose one or more recognised volunteer organisations. You can edit the form up to 5 times. The organisations then screen and place you. You can also contact a recognised organisation directly. | sources: S15 (single source)
  - F5 [documents] A religious-grounds exemption (ptor) is needed before starting sherut leumi, for women who use that route. | sources: S9, S10 (nbn)
  - F6 [applies_if] Women are not required to do sherut leumi instead of the army. | sources: S6, S7 (nbn) (single publisher)
- Agreement: F1 is agreed by Kol Zchut and NBN. The rest is single source.
- Problems: NBN has separate pages for signing up from abroad, before aliyah, and after aliyah (not fetched). The official gov.il service page is unfetchable.

### army_child_approaching_draft_age: Your child will reach draft age: what to expect
- Category: army
- Who it applies to: children of olim who arrive at 17 or younger and will reach draft age in Israel.
- Rule sketch: `children_ages` contains an age >= 16 (or will reach 16 within the plan window). The task lists the facts. A separate task is not needed for children who arrive at 18 or older: they get their own checklist.
- Facts:
  - F1 [applies_if] Law: anyone who is an Israeli citizen or permanent resident at 18 may be called up within 24 months of turning 18. | sources: S1 (law s. 20(a)(1))
  - F2 [applies_if] Law: from 16 and a half, a citizen or resident is "designated for security service" and may be called to register and for medical checks. | sources: S1 (law ss. 1, 3)
  - F3 [applies_if] Olim who arrived at 17 or younger serve 32 months regardless of family status. | sources: S6 (nbn) (single source)
  - F4 [applies_if] Law: from 17, with written parental consent, a young person may ask to enlist early. | sources: S1 (law s. 14)
  - F5 [timing] When an Israeli teen gets the tzav rishon: TODO (no fetched source gives the age for teens living in Israel). The tzav rishon steps are the same as in army_tzav_rishon_after_aliyah (S5).
- Agreement: F1, F2 and F4 come from the law alone. F3 is single source.
- Problems: no timing for teens; we need an IDF or Kol Zchut page on the tzav rishon age.

### army_lone_soldier_recognition: Lone soldiers: get recognised, then claim the Ministry of Aliyah grant
- Category: army
- Who it applies to: olim who enlist (or volunteer for sherut leumi) whose parents do not live in Israel, e.g. who made aliyah alone.
- Rule sketch: `age` at `arrival_date` 18-21 (and volunteers 22-27), plus the proposed `parents_in_israel` = false. Timing: recognition is raised at the first interview at the recruitment office (tzav rishon). The grant is claimed after enlistment, within 5 years of aliyah, and renewed each year.
- Facts:
  - F1 [steps] Before enlisting, tell the recruitment office at the first interview that you are a lone soldier. The welfare officer (ת"ש) then has you fill in form 7304. Approval is sent home, and on enlistment you get a lone-soldier card. After enlisting, ask through your unit (form 62). | sources: S16 (kol_zchut he, 2025-03-02) (single source)
  - F2 [documents] No supporting documents are needed if you made aliyah alone or your parents left Israel. | sources: S16 (single source)
  - F3 [applies_if] Ministry of Aliyah grant: on the day of enlistment (or of starting sherut leumi), less than 5 years have passed since aliyah (10 for olim from Ethiopia). In addition, you either have an independent oleh certificate, your parents are abroad and you serve, or you are an oleh, katin chozer, ezrach oleh or returning resident recognised by the IDF as a lone soldier. The grant is 100% of a private's basic pay (150% for Ethiopian olim). It comes on top of the IDF's monthly lone-soldier grant. | sources: S17 (kol_zchut he, 2025-10-26) (single source; the gov.il page is unfetchable)
  - F4 [documents] For the grant, bring your Teudat Oleh, a bank-account confirmation, lone-soldier approval and proof of regular service with the expected release date (renewed every half year). | sources: S17 (single source)
  - F5 [timing] Renew eligibility each year at the Ministry of Aliyah. It is valid until the end of service. Sherut leumi volunteers are checked and paid automatically. | sources: S17 (single source)
  - F6 [where] Ministry of Aliyah branches. Call centre 03-9733333. | sources: S17 (single source)
- Agreement: single source (Kol Zchut) throughout.
- Problems: no second publisher. The gov.il page olim_soldiers_lonely_soldiers would upgrade F3-F6. The Ministry of Aliyah researcher may already cover this grant; check aliyah-ministry.md to avoid a duplicate.

### Reserve duty (not a task for v1)
- Law: exemption from all security service at 40 for non-officers and 45 for officers, with longer ages for some professions set by order. | sources: S1 (law s. 36A)
- How reserve duty applies to olim after regular service: no fetched source. Olim Al Bet: see army_volunteer_older_olim. TODO if the owner wants a reserves task.

### Future work (out of scope for v1): returning residents
- NBN notes that people who left Israel at 14-16 may come back as returning residents yet be treated by the IDF as bnei mehagrim (S7). The Shivat Zion table also mentions people who deferred service or lived in Israel on an A1 visa for years being drafted after 21 (S11). Kol Zchut's lone-soldier grant includes returning residents (S17). No tasks are proposed.

## Documents
- Tzav rishon medical questionnaire (שאלון רפואי צו ראשון): sent with the notice and downloadable from mitgaisim.idf.il (PDF link on S5, live 2026-12-09). Part 1 is filled in by the candidate, part 2 by the family doctor. Valid 3 months. Not an apostille or translation matter. | sources: S5 (idf), S8 (nbn); NBN also links an English "Medical Declaration" PDF (live 2026-12-09)
- Religious exemption declaration (hatzharah) from the Rabbanut / rabbinical court, and the resulting IDF ptor letter: see army_religious_exemption_women (S1, S9, S10).
- Lone-soldier approval (IDF) and service confirmation: see army_lone_soldier_recognition (S16, S17).
- Entries-and-exits report from the Population Authority (for age of arrival): S6, S7 (nbn). The gov.il service is not read.
- Foreign documents: no fetched source asks for apostilled or translated documents for the tzav rishon. Divorced parents of a ben mehager need a custody document in Hebrew or English, signed by a court or notary (S4, idf; single source; future work).

## Questions needed
- `sex`: single (male, female). Mildly sensitive. Already proposed by bituach-leumi.md; reuse the same id. Needed by army_check_service_obligation (32 vs 24 months), army_tzav_rishon_after_aliyah (married women excluded), army_religious_exemption_women (women only) and army_notify_marriage_or_parenthood. If it is skipped, the engine shows these as "might apply".
- `marital_status` (or a refinement of `has_partner`): single (single, married, partner_not_married). Sensitive. The law and the IDF use **marriage** (married women exempt; "married with/without children"), and `has_partner` also covers unmarried partners. Needed by army_check_service_obligation and army_notify_marriage_or_parenthood. Family status counts **on the enlistment day**, so the app should say "if this changes before you enlist, the rules change".
- Exact age: the thresholds (18, 20, 22, 28 at arrival) need age on `arrival_date`. Only `birth_year` exists, so borderline years will "might apply". Either accept that, or add an optional `birth_month`. Not sensitive beyond `birth_year`. (The law counts ages by the Hebrew calendar, S1 s. 2.)
- `prior_long_stay_israel`: boolean with "Not sure". Not sensitive. "Before aliyah, did you spend a year or more in Israel, or more than 120 days in a calendar year?" Needed because the age of arrival can be earlier than the aliyah date (army_check_service_obligation F7). Optional; the task can just tell people to check.
- `parents_in_israel`: boolean with "Not sure". Not sensitive. Only for users aged under 28 at arrival. Needed by army_lone_soldier_recognition.
- Do **not** ask about religious observance. Show army_religious_exemption_women as "might apply" to women in the age range.

## Conflicts
- C1: which arrivals the current table covers. IDF (S2 he, S3 en, both 2023-11-14; S4 he 2025-07-01): the table is for arrivals from 2020-06-01, with a different table for May 2015 to May 2020 (e.g. single women aged 20-21: 12 months; married men without children aged 18-19: 24 months). NBN (S6, 2026-07-13): one table for arrivals from 2015-06-01. NBN is newer, but the IDF is the authority that sets the policy. Neither is law. Suggest IDF wins, because S4 (2025) restates it. Log in docs/content-conflicts.md. Only matters for people whose age of arrival is in 2015-2020, which is rare for new olim.
- C2: arrival aged 22-27. IDF (S2-S4): voluntary, at least 18 months. NBN (S6, S7): 18 months non-combat, 24 combat. These may be compatible (combat needs an extension per F3 of the obligation task). Treat as a partial conflict until checked.
- C3: arrival aged 28+. IDF (S2, S4 he): a request to volunteer is looked at case by case. NBN (S6, S7, 2026) and Shivat Zion (S11): exempt and not eligible to volunteer. The IDF Hebrew pages are official. NBN's page is newer. No law text decides it. Keep unverified and note both.
- C4: how age of arrival is set. IDF English (S3, 2023-11-14): arrival counts from a stay of more than 4 months in a row (allowing short breaks), or 180 days in total. NBN (S6, 2026-07-13): from the aliyah date if under 120 days in a calendar year, with reset rules after programs. The IDF Hebrew page states no rule. The English page is the official one, NBN is newer, and they disagree. Unresolved; needs the IDF Hebrew rule.
- C5: when to return the medical questionnaire. IDF (S5 he, 2021-11-01): send it about two weeks **before** the appointment. NBN (S8, 2023-03-30): within 14 days **of receiving** the notice. These are not exactly a conflict (both could hold), but they read differently. Suggest the IDF wording.
- C6: Rabbanut fee for the religious declaration. NIS 65 (NBN S9, 2026-07-02) vs NIS 45 (NBN S10, 2025-12-02). Same publisher. The newer figure wins (NIS 65), and the older one looks stale. Confirm on the gov.il payment page (unfetchable).
- C7 (law vs policy, for the owner): the law (S1) allows call-up of men to 29 and women to 26, with 20/18 months for olim who arrive after 27. The IDF policy (S2) drafts only arrivals aged 18-21. The law gives the Minister of Defence power to exempt or shorten service by order (s. 36), and the policy may rest on that. Not confirmed. Recommendation: show the policy as what happens in practice and cite the law as the outer limit, unverified until an official source links the two.

## Hebrew vs English
- mitgaisim.idf.il, Hebrew S2 vs English S3 (same date). The English page leaves out: family status counted on the enlistment day; married women not drafted; requests from people aged 28+ decided case by case. The English page adds a definition of arrival date (4 months / 180 days) that the Hebrew page doesn't state. The English page says married men and women with children are "exempt", while the table says they may volunteer for 24 months; the Hebrew page has only the table. There are also French, Spanish and Russian versions (not read).
- NBN has a Hebrew site (heb.nbn.org.il), not checked for army pages. NBN's English pages link to the IDF English page as the place for updates.
- Kol Zchut has no Hebrew article on the draft obligation of olim (checked through the Hebrew sitemap, 2026-12-09). It covers only related rights (lone soldiers, national service).

## Unfetchable / dead
- gov.il HTML (not fetched; Cloudflare block per brief):
  - https://www.gov.il/he/Departments/General/olim_soldiers_lonely_soldiers: Ministry of Aliyah page on soldiers and lone soldiers (grant conditions and documents). Upgrades: army_lone_soldier_recognition.
  - https://www.gov.il/he/departments/topics/military_service: government topic page on military service. Upgrades: army_check_service_obligation, army_tzav_rishon_after_aliyah, army_notify_marriage_or_parenthood.
  - https://www.gov.il/he/service/registration_for_national_service: online sherut leumi application. Upgrades: army_sherut_leumi_option.
  - https://www.gov.il/he/pages/molsa-shill-guide: national-service guide (linked from Kol Zchut). Upgrades: army_sherut_leumi_option.
  - https://www.gov.il/he/government-service-branches/?officeId=727e39c5-a951-4cd5-9479-07de7f6b64d2 (Rabbanut branches) and https://www.gov.il/he/Departments/DynamicCollectors/agrot_rbc (Rabbanut fee payment): fee and offices for the religious declaration. Upgrades: army_religious_exemption_women (resolves C6).
  - Population Authority entries-and-exits report service (URL not found in fetched pages). Upgrades: army_check_service_obligation F8.
- Not read in this run:
  - The Knesset bill extending compulsory service for olim (https://fs.knesset.gov.il/25/law/25_lst_7266213.pdf): seen only in search results. It is a private member's bill, not law. Its status should be checked before C1-C3 are settled.
  - The regulations for the religious exemption (1978) and the conscience exemption (1978): linked from the Wikisource law page, not fetched.
  - The IDF approvals portal (ishurim.prat.idf.il): a login service; not fetched.
  - idf-aka.org (Olim Al Bet) and imap.org.il (army rules for physicians; live, not read).
- Dead: https://archive.jewishagency.org/first-steps/program/5146 (Jewish Agency page on olim and the IDF, shown in search results). It now redirects to an unrelated page, jewishagency.org/absorption-centers. Log it in docs/sources.md.
- Note: old NBN Aliyahpedia URLs (e.g. /aliyahpedia/army/578-army-service-for-women.html) redirect to the current lone-soldier-program pages. Use the current URLs below.

## Sources
- S1: https://he.wikisource.org/wiki/%D7%97%D7%95%D7%A7_%D7%A9%D7%99%D7%A8%D7%95%D7%AA_%D7%91%D7%98%D7%97%D7%95%D7%9F | חוק שירות בטחון [נוסח משולב], התשמ"ו-1986 | publisher: knesset | kind: law | lang: he | last_updated: 2026-09-27 (Wikisource page edit date) | fetched: 2026-12-09 | translation: none | notes: consolidated text with amendments. Sections used: 1, 2, 3, 13, 14, 15, 16, 20, 36, 36A, 39, 40, schedule. Its citations point to Reshumot on fs.knesset.gov.il.
- S2: https://www.mitgaisim.idf.il/%D7%9B%D7%AA%D7%91%D7%95%D7%AA/%D7%A8%D7%90%D7%A9%D7%99/%D7%A9%D7%99%D7%A8%D7%95%D7%AA-%D7%99%D7%99%D7%97%D7%95%D7%93%D7%99/%D7%9E%D7%A9%D7%9A-%D7%A9%D7%99%D7%A8%D7%95%D7%AA-%D7%A2%D7%95%D7%9C%D7%99%D7%9D-%D7%97%D7%93%D7%A9%D7%99%D7%9D/ | משך שירות עולים חדשים | publisher: idf | kind: official | lang: he | last_updated: 2023-11-14 | fetched: 2026-12-09 | translation: S3 | notes: IDF recruitment site. Plain fetch works (server-rendered), robots.txt allows.
- S3: https://www.mitgaisim.idf.il/%D7%9B%D7%AA%D7%91%D7%95%D7%AA/english/exclusive-service/the-duration-of-a-new-immigrants-military-service/ | The Duration of a New Immigrant's Military Service | publisher: idf | kind: official | lang: en | last_updated: 2023-11-14 | fetched: 2026-12-09 | translation: S2 | notes: adds an arrival-date rule that is not in S2.
- S4: https://www.mitgaisim.idf.il/%D7%9B%D7%AA%D7%91%D7%95%D7%AA/%D7%A8%D7%90%D7%A9%D7%99/%D7%A9%D7%99%D7%A8%D7%95%D7%AA-%D7%99%D7%99%D7%97%D7%95%D7%93%D7%99/%D7%91%D7%A0%D7%99-%D7%9E%D7%94%D7%92%D7%A8%D7%99%D7%9D-%D7%95%D7%91%D7%A0%D7%99-%D7%A9%D7%9C%D7%99%D7%97%D7%99%D7%9D/ | בני מהגרים ובני שליחים | publisher: idf | kind: official | lang: he | last_updated: 2025-07-01 | fetched: 2026-12-09 | translation: none found | notes: the newest IDF page. It has the tables for 2020+, 2015-2020 and before 2015.
- S5: https://www.mitgaisim.idf.il/%D7%9B%D7%AA%D7%91%D7%95%D7%AA/%D7%9B%D7%AA%D7%91%D7%95%D7%AA-%D7%A6%D7%99%D7%A8-%D7%94%D7%96%D7%9E%D7%9F/%D7%A6%D7%95-%D7%A8%D7%90%D7%A9%D7%95%D7%9F/%D7%90%D7%99%D7%9A-%D7%9C%D7%94%D7%AA%D7%9B%D7%95%D7%A0%D7%9F-%D7%9C%D7%A6%D7%95-%D7%94%D7%A8%D7%90%D7%A9%D7%95%D7%9F/ | איך להתכונן לצו הראשון | publisher: idf | kind: official | lang: he | last_updated: 2021-11-01 (the linked medical questionnaire PDF is dated 2025) | fetched: 2026-12-09 | translation: French version exists (not read) | notes: general (not oleh-specific) tzav rishon guide.
- S6: https://www.nbn.org.il/nbnlsp/army-service-length-of-service-for-men-and-women/ | Length of Service for Olim | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-13 | fetched: 2026-12-09 | translation: ru/fr/es versions of the program site exist (not read) | notes: redirect target of /aliyahpedia/army-national-service/army-service-length-of-service-for-men-and-women/. Says the IDF is still deciding the rules.
- S7: https://www.nbn.org.il/nbnlsp/information-ben-mehagrim/ | Length of Service for Bnei Mehagrim | publisher: nbn | kind: organization | lang: en | last_updated: 2026-01-21 (post date) | fetched: 2026-12-09 | translation: none checked
- S8: https://www.nbn.org.il/nbnlsp/joining-the-israeli-army-tzav-rishon-first-notice-and-drafting/ | Tzav Rishon (First Notice) and IDF Draft | publisher: nbn | kind: organization | lang: en | last_updated: 2023-03-30 | fetched: 2026-12-09 | translation: none checked | notes: older. The timing (6-12 months) is consistent with S6.
- S9: https://www.nbn.org.il/sherut-leumi/idf-exemption-for-religious-reasons/ | IDF Ptor (Exemption) for Religious Reasons | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-02 | fetched: 2026-12-09 | translation: none checked
- S10: https://www.nbn.org.il/sherut-leumi/sherut-leumi-national-service/ | Sherut Leumi: National Service | publisher: nbn | kind: organization | lang: en | last_updated: 2025-12-02 | fetched: 2026-12-09 | translation: none checked | notes: older fee (NIS 45).
- S11: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000363245-idf-service-for-olim | IDF Service For Olim | publisher: shivat_zion | kind: organization | lang: en | last_updated: "11 May" (year not shown) | fetched: 2026-12-09 | translation: none checked | notes: table by age upon aliyah; does not cite the IDF.
- S12: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000348791-idf-first-draft-notice | IDF First Draft Notice | publisher: shivat_zion | kind: organization | lang: en | last_updated: "31 Mar" (year not shown) | fetched: 2026-12-09 | translation: none checked
- S13: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000371385-idf-reserve-service-for-older-olim | IDF Reserve Service for Older Olim | publisher: shivat_zion | kind: organization | lang: en | last_updated: "18 Jun" (year not shown) | fetched: 2026-12-09 | translation: none checked
- S14: https://www.kolzchut.org.il/he/%D7%94%D7%AA%D7%A0%D7%93%D7%91%D7%95%D7%AA_%D7%9C%D7%A6%D7%94%22%D7%9C_%D7%9C%D7%9E%D7%A7%D7%91%D7%9C%D7%99_%D7%A4%D7%98%D7%95%D7%A8_%D7%9E%D7%A9%D7%99%D7%A8%D7%95%D7%AA_%D7%A6%D7%91%D7%90%D7%99 | התנדבות לצה"ל למקבלי פטור משירות צבאי (הליך) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-26 | fetched: 2026-12-09 | translation: none | notes: about volunteers with a medical exemption (profile 25), not age-exempt olim. Background only; not used for oleh facts.
- S15: https://www.kolzchut.org.il/he/%D7%94%D7%AA%D7%A0%D7%93%D7%91%D7%95%D7%AA_%D7%9C%D7%A9%D7%99%D7%A8%D7%95%D7%AA_%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%90%D7%96%D7%A8%D7%97%D7%99 | התנדבות לשירות לאומי-אזרחי (הליך) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-07-07 | fetched: 2026-12-09 | translation: none
- S16: https://www.kolzchut.org.il/he/%D7%94%D7%92%D7%A9%D7%AA_%D7%91%D7%A7%D7%A9%D7%94_%D7%9C%D7%94%D7%9B%D7%A8%D7%94_%D7%9B%D7%97%D7%99%D7%99%D7%9C_%D7%91%D7%95%D7%93%D7%93 | הגשת בקשה להכרה כחייל בודד (הליך) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-03-02 | fetched: 2026-12-09 | translation: none
- S17: https://www.kolzchut.org.il/he/%D7%9E%D7%A2%D7%A0%D7%A7_%D7%9E%D7%98%D7%A2%D7%9D_%D7%9E%D7%A9%D7%A8%D7%93_%D7%94%D7%A2%D7%9C%D7%99%D7%99%D7%94_%D7%95%D7%94%D7%A7%D7%9C%D7%99%D7%98%D7%94_%D7%9C%D7%97%D7%99%D7%99%D7%9C_%D7%91%D7%95%D7%93%D7%93_%D7%90%D7%95_%D7%9E%D7%AA%D7%A0%D7%93%D7%91_%D7%91%D7%95%D7%93%D7%93_%D7%91%D7%A9%D7%99%D7%A8%D7%95%D7%AA_%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%90%D7%96%D7%A8%D7%97%D7%99 | מענק מטעם משרד העלייה והקליטה לחייל בודד או מתנדב בודד בשירות לאומי-אזרחי (זכות) | publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-10-26 | fetched: 2026-12-09 | translation: none | notes: cites the gov.il Ministry of Aliyah lone-soldier page (unfetchable).
