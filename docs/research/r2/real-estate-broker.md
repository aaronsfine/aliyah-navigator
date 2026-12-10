# R2: real-estate brokers (Ministry of Justice, Registrar of Real Estate Brokers)

Fetched 2026-12-10. Researcher: R2 batch B, real-estate broker agent. Draft task:
`content/tasks/work/work_license_real_estate_broker.yaml` (unverified). Fetched text is in
`.fetch-cache/r2-realestate/` (gitignored); cache file names are given per source below.

## Summary

Working as a real-estate broker in Israel needs a license from the Registrar of Real Estate
Brokers (Ministry of Justice). The conditions are citizenship or residence (or a foreign resident
with a work permit), age 18, not bankrupt, no disqualifying conviction, and a pass in the licensing
exam. There is no exemption or transfer for a foreign license: the only exam exemptions in the law
were transitional ones for brokers working before 1997 (requests closed in 1999). The exam is a
2-hour multiple-choice test, in Hebrew unless the registrar approves another language, held at
least twice a year, pass mark 60. No Hebrew-language condition appears in the law.

## Facts

Source ids are those in the YAML (list at the end). "Law" = law or regulation text.

- F1 [applies_if] Only a holder of a valid license may work as a real-estate broker or present
  themselves as one in Israel (law s.2). The Minister of Justice appoints a registrar who issues
  licenses and keeps the register (s.3). | sources: brokers_law (law.raw); gov_aliyah_regulated_professions
  (Ministry of Justice, Registrar of Real Estate Brokers; owner read, gov-il-pass-4.md);
  kz_broker_clients (a broker gets commission only with a license; the registrar is at the Ministry
  of Justice); nbn_real_estate_agents (all agents must pass the Ministry of Justice exam).
  Agreement: law + 3 publishers.
- F2 [applies_if / steps] License conditions (s.5(a)): citizen or resident of Israel, or a foreign
  resident lawfully allowed to work in Israel; 18 or older; not bankrupt; no conviction that makes
  the person unfit; if sentenced to actual prison, finished serving at least 6 months before the
  request; passed the exam. The registrar may also refuse on other facts showing unfitness (s.5(b1)).
  | sources: brokers_law; nbn_real_estate_agents (same list, but older wording on convictions:
  "5 years" and "3 years of rehabilitation"; the current law says 6 months after the sentence ends;
  the law is shown).
- F3 [steps] No exemption for a foreign license. NBN: no transfer of licenses from abroad. The law's
  exemptions (s.20(b)-(d)) are transitional for pre-1997 brokers, requests by 31.3.1999. | sources:
  brokers_law; nbn_real_estate_agents. Agree.
- F4 [steps] Exam subjects: set by regulation (s.6(a)); the subjects regulation lists contract laws,
  inheritance, the brokers' law, consumer protection, appraisers' law sections, Penal Law sections,
  land law, planning and building law, apartment sale laws, real-estate taxation sections,
  execution law, Israel Land Authority law, business licensing, tenant protection, the brokers'
  regulations (incl. the 2024 ethics regulations), plus basic concepts. | sources:
  brokers_exam_topics_regs (exam_topics.raw); NBN mentions a study booklet ("Collection of Laws"),
  two parts, part one handed out at the exam (NBN only).
- F5 [steps] Exam form (regs 2, 4, 6): written; in Hebrew or another language the registrar approves
  for a specific candidate; oral exam possible for special reasons; multiple choice; 2 hours unless
  the registrar approves more time for a candidate; the registrar decides which books are allowed; a
  dictionary or electronic dictionary is allowed. | sources: brokers_regs (regs.raw); NBN (Hebrew only;
  some accommodations for English speakers; an interviewee: 30 questions, 2 hours, new olim get 30
  extra minutes).
- F6 [steps] Held at least twice a year (law s.6(a)); a failed candidate may sit again (s.6(b)). NBN:
  every few months. Registrar publishes date and place on its website (reg 3). | sources: brokers_law,
  brokers_regs, nbn_real_estate_agents.
- F7 [steps] Registration (reg 5): one form (Form 1) is both the request to sit the exam and a
  conditional license request; without an ID card, attach a copy of the passport's first page; filed
  at least 30 days before the published exam date. NBN: fee not refunded if you don't sit. | sources:
  brokers_regs; nbn_real_estate_agents.
- F8 [steps] Results (regs 7-9): 0-100, pass at 60; sent by registered mail within 30 days; valid 5
  years (no license in that time means a new exam); written, reasoned appeal within 30 days of the
  notice being sent. | sources: brokers_regs (single publisher; the search snippet of the gov.il
  registration page agreed, but the page itself is blocked).
- F9 [steps] License (reg 11): registrar checks the s.5(a) conditions; publishes the list of valid
  license holders online. Annual fee due by 31 March (reg 13(a)); a first-time license holder pays no
  annual fee that year (reg 13(c)); late payment: no work as a broker until paid with interest (law
  s.18(b)). | sources: brokers_regs, brokers_law, moj_annual_fee_2026 (pay.txt: annual fee due by
  31.3.2026; pay online or at the Postal Bank; license card sent within 30 days of payment).
- F10 [cost] Fees (reg 12, indexed each 1 January; Wikisource notes the 2026 values): exam (first or
  repeat) NIS 590; one-time license and registration NIS 1,151; annual renewal NIS 256. Active
  reservists pay half (reg 12(a1)). | sources: brokers_regs; moj_annual_fee_2026 (NIS 256 for 2026;
  reservists half). Single publisher (both Ministry of Justice).
- F11 [where] Registrar of Real Estate Brokers, Ministry of Justice: the registrar's 29.12.2025 letter
  gives a call center 08-6831665 (Sun-Thu 8:00-16:00), Glicense@justice.gov.il, Kiryat HaMemshala,
  Jerusalem, and the site metavechim.justice.gov.il. | sources: moj_annual_fee_2026;
  gov_aliyah_regulated_professions; kz_broker_complaint and kz_broker_clients (registrar at the
  Ministry of Justice); nbn_real_estate_agents (older contact details, see Conflicts).
- F12 [notes_if] Exam adjustments for olim: only NBN (2023 interview, 30 extra minutes). The gov.il
  service page for exam adjustments for this exam exists (search result) but is blocked.

## Documents

None beyond an ID card or passport (reg 5(a), 11(a)). No foreign degree, license or experience is
needed, so the task lists no documents.

## Questions needed

None: `regulated_profession` already has `real_estate_broker`.

## Conflicts

- **Registrar contact details.** A: call center 08-6831665, Glicense@justice.gov.il (moj_annual_fee_2026,
  29.12.2025). B: 02-625-9229, Sun-Thu 8:30-13:00, Beit Hadfus 22, Jerusalem (nbn_real_estate_agents,
  7.6.2023). Newer wins: A is shown. Not a deadline. Left open in notes_for_review (unverified anyway).
- **Conviction condition.** NBN (2023) gives a 5-year / 3-year rehabilitation rule; the law (s.5(a)(4)-(5),
  as amended) gives an unfitness test and 6 months after a prison sentence ends. Law wins; the task
  shows the law only.

## Hebrew vs English

- NBN's English page (2023) has outdated contact details and an outdated conviction rule, and no fees.
- No English official page could be read (gov.il blocked).

## Unfetchable / dead

- https://www.gov.il/he/service/realtor_license (403, Cloudflare): license request and register; would
  confirm F9 and the online process.
- https://www.gov.il/he/service/registration_for_examination_in_real_estate_law (403): exam registration,
  fee payment, results validity; would confirm F7, F8.
- https://www.gov.il/he/service/exams-adjustments-realtor (403): exam adjustments, possibly for olim; F12.
- https://www.gov.il/he/departments/units/real_estate_brokers_registrar (403): registrar unit page (URL
  guessed, not confirmed to exist).
- https://metavechim.justice.gov.il/ (no connection): the registrar's site named in its 2025 letter.
- https://index.justice.gov.il/Units/RashamHamtavchim/... (the site named in reg 1): archive shows 404s
  since 2025; dead.
- Kol Zchut has no page on getting a broker's license (only client-side pages).

## Sources

- brokers_law: https://he.wikisource.org/wiki/חוק_המתווכים_במקרקעין | Real Estate Brokers Law 1996 |
  publisher: knesset | kind: law | lang: he | last_updated: 2025-12-30 (last Wikisource revision) |
  fetched: 2026-12-10 | translation: none | cache: law.raw
- brokers_regs: https://he.wikisource.org/wiki/תקנות_המתווכים_במקרקעין | Real Estate Brokers
  Regulations 1997 | publisher: gov_justice | kind: law | lang: he | last_updated: 2026-03-10 | fetched:
  2026-12-10 | cache: regs.raw
- brokers_exam_topics_regs: https://he.wikisource.org/wiki/תקנות_המתווכים_במקרקעין_(נושאי_בחינה) |
  publisher: gov_justice | kind: law | lang: he | last_updated: 2025-05-13 | fetched: 2026-12-10 | cache:
  exam_topics.raw
- moj_annual_fee_2026: https://www.gov.il/BlobFolder/news/payment111_2024/he/Broker_payment2026.pdf |
  registrar's letter on the 2026 annual fee | publisher: gov_justice | kind: official | lang: he |
  last_updated: 2025-12-29 | fetched: 2026-12-10 (plain fetch worked) | cache: pay.pdf, pay.txt
- gov_aliyah_regulated_professions: https://www.gov.il/he/pages/regulated_professions | publisher:
  gov_aliyah | kind: official | lang: he | last_updated: 2026-10-19 | fetched: 2026-12-10 (owner read,
  gov-il-pass-4.md)
- kz_broker_clients: https://www.kolzchut.org.il/he/זכותון_ללקוחות_של_מתווכי_דירות_ומקרקעין |
  publisher: kol_zchut | kind: kol_zchut | lang: he | last_updated: 2026-08-26 | fetched: 2026-12-10 |
  cache: kz_zchuton.txt
- kz_broker_complaint: https://www.kolzchut.org.il/he/הגשת_תלונה_על_מתווך_במקרקעין | publisher:
  kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-17 | fetched: 2026-12-10 | cache:
  kz_complaint.txt
- nbn_real_estate_agents: https://www.nbn.org.il/life-in-israel/employment/professions-index/sales-marketing-admin/real-estate-agents/
  | Real Estate Agents | publisher: nbn | kind: organization | lang: en | last_updated: 2023-06-07 |
  fetched: 2026-12-10 | notes: old; contact details and conviction rule outdated | cache: nbn.txt
