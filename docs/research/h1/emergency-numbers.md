# H1: emergency numbers and hotlines in other languages

Fetched 2026-12-12. Researcher: H1 emergency-numbers agent. Draft task:
`content/tasks/health/emergency_numbers_and_alerts.yaml` (unverified). Fetched text is in
`.fetch-cache/h1-emergency/` (gitignored); cache file names are given per source below.

## Summary

Israel uses short numbers for its emergency services: police, Magen David Adom (ambulance), fire
and rescue, the Home Front Command (civil defense) and each municipality's hotline. All the sources
we read list the same numbers. The Home Front Command has an official app that sends alerts by
location and works in English. For help in English, the Ministry of Aliyah's information center
and the ministry's emotional-support line for olim (run with Eran) both answer in several
languages. The guides put this among the first things to do after arrival. One light task covers it,
shown to everyone.

## Task candidates

### emergency_numbers_and_alerts: Save Israel's emergency numbers and set up alerts
- Category: health (the schema has no general category; ambulance and urgent care make health the
  closest fit).
- Who it applies to: every oleh (F1). Rule: `aliyah_basis` in oleh, ezrach_oleh, katin_chozer, as
  in `health_bring_medications`.
- Rule sketch: no new question.
- Facts:
  - F1 [applies_if / timing] NBN's first-steps page lists "where to turn in emergency situations"
    among the first steps after landing, linking to its emergency-resources page. The 2023 guide
    has an emergency-numbers list in its directory for every reader. No source gives a number of
    days. | value: first week after arrival (our reading) | sources: nbn_first_steps,
    moia_guide_2023
  - F2 [steps] Police 100. | sources: moia_guide_2023 (directory, "מוקדי חירום", printed p.124),
    nbn_emergency_resources, shivat_zion_emergency
  - F3 [steps] Magen David Adom 101. MDA's Hebrew page gives 101 as its emergency number, a text or
    WhatsApp line 052-7000-101 for the deaf and hard of hearing only, and a fax line 1-800-500-101.
    MDA's English page says the text message must give full name, exact address (house number,
    apartment, floor, city) and a short description of the event; the service is only for the deaf
    and hearing impaired. The 2023 guide gives the same three numbers. Guide p.69: an ambulance can
    be called at any hour (cost rules there are out of scope here). | sources: mda_101_he,
    mda_call_for_help_en (same publisher), moia_guide_2023, nbn_emergency_resources (101),
    shivat_zion_emergency (101)
  - F4 [steps] Fire and rescue 102. | sources: moia_guide_2023, nbn_emergency_resources,
    shivat_zion_emergency
  - F5 [steps] Home Front Command 104; it is responsible for guiding the public in national
    emergencies such as rocket or missile attacks and earthquakes (NBN, Shivat Zion). Municipal
    hotline 106 (all three). | sources: moia_guide_2023, nbn_emergency_resources,
    shivat_zion_emergency
  - F6 [steps] The Home Front Command's official app gives alerts, instructions and updates in real
    time by your location and areas you choose, and is available in Hebrew, Arabic, Russian and
    English. Its release notes ask iPhone users to turn off "Offload Unused Apps" so the app is not
    removed for lack of use, and say alerts come as critical alerts even in silent mode. Developer
    listed as Israel Home Front Command; version 6.1.6, 2026-10-06. NBN links to the app for Android
    and Apple. | sources: hfc_app_store (single publisher for every detail); nbn_emergency_resources
    (that the app exists, with links). The Google Play listing (same publisher, updated 2026-09-17)
    has the same description; not added as a source because it is the same publisher.
  - F7 [steps] Ministry of Aliyah information center *2994 or 03-9733333 (all three). Kol Zchut:
    Sunday-Thursday 8:30-16:00, voicemail after hours with a call back within two business days,
    answers in Hebrew, Russian, English, French, Spanish, Portuguese and Amharic. NBN: Sunday-Thursday
    8 am-8 pm. The 2023 guide gives the numbers (and from abroad 972-3-9733333) but no hours or
    languages for this line. | sources: moia_guide_2023, kz_moia, nbn_emergency_resources
  - F8 [steps] Emotional-support line for olim *3201, run by the Ministry of Aliyah with Eran:
    the 2023 guide says it is for olim 18 and over (no limit on years in Israel), up to 5 free
    sessions with a professional, in English, Russian, Amharic, French and Spanish, Sunday-Thursday
    16:00-21:00 (not on holiday eves or holidays), message outside those hours. NBN (2025): *3201,
    Sunday-Thursday 4-9 pm (with a one-off change of hours in a June week). | sources:
    moia_guide_2023, nbn_emergency_resources
- Agreement: F2, F4, F5 three publishers (one a Hebrew official guide, but from 2023); F3 four
  publishers; F6 one publisher (the Home Front Command itself, English store listing); F7 number:
  three publishers, hours conflict, languages single source; F8 number and hours: two publishers,
  languages and age: single (older) source.
- Problems: no police, fire-service or Home Front Command page could be read (see Unfetchable);
  the 2023 guide is older; the *2994 hours differ; Shivat Zion's page shows no year.

Left out on purpose (keep it light): United Hatzalah 1221, Israel Electric 103, Child Online
Protection 105, police non-emergency 110, domestic violence 118, rape crisis 1202/1203, Natal
1-800-363-363, Eran 1201, the health funds' English menu options, NBN Answers *3680, the Ministry of
Health's *5400 line (Hebrew, Arabic, French, Russian, Amharic, English per the 2023 guide p.70) and
its medical interpreting line *5144 (Russian, Arabic, French, Amharic, Tigrinya; not English). All
are in the fetched pages and could feed a later "more hotlines" note; Shivat Zion also recommends
MDA's own app (single source).

## Documents

None.

## Questions needed

None.

## Conflicts

- **Ministry of Aliyah information center hours.** A: Sunday-Thursday 8:30-16:00 (Kol Zchut, updated
  2025-08-14; also shown today in `moia_open_file`). B: Sunday-Thursday 8 am-8 pm (NBN emergency page,
  shown date 2025-06-17). Not a deadline. Newer wins would pick A; the draft task shows no hours, so
  the note stays open. Proposed id MOIA-14.
- **Languages of the *2994 line.** Kol Zchut lists seven including Portuguese; a search-result
  snippet of the gov.il appointment page lists six without Portuguese, but that page was not read,
  so this is not a recorded conflict yet; noted in notes_for_review only.

## Hebrew vs English

- MDA: the Hebrew 101 page gives the fax line and an email address, which the English "call for
  help" page lacks; the English page has the instructions for the text message. They agree on the
  number.
- No Hebrew page of the police, the fire service or the Home Front Command could be read.
- NBN's English page gives *2994 hours that differ from Kol Zchut's Hebrew page (see Conflicts).

## Unfetchable / dead

- https://www.oref.org.il/eng and /heb (Home Front Command): 403 (CloudFront "request blocked") to
  plain fetch and to `fetch-rendered`; every archive snapshot in 2026 is also a 403. Would confirm
  104, the app and the guidance for alerts (F5, F6).
- https://www.oref.org.il/12490-17343-en/pakar.aspx (Home Front Command emergency-numbers page,
  linked by NBN): only archive snapshot (2025-08-18) is a 403.
- https://www.police.gov.il/ : no connection (timeout); archive snapshots in 2026 are only
  redirects. Would confirm 100.
- https://www.102.gov.il/ (fire and rescue): no connection; no archive snapshot since 2025. Would
  confirm 102.
- https://www.mdais.org/ and /en live: answer with a bot challenge (HTTP 247); not retried in a
  browser. Read through archive snapshots of /101 (2026-10-03) and /en/101/call-for-help
  (2026-10-02) instead.
- https://www.gov.il/BlobFolder/generalpage/firststeps_guides/he/lan%20lifnot%20-he.pdf (Ministry of
  Aliyah "where to turn" guide, found by search): gov.il, not fetched; no archive snapshot.
- gov.il pages (not tried, Cloudflare): https://www.gov.il/he/service/contact-moia-service and
  https://www.gov.il/he/service/scheduling_an_appointment_to_the_ministry_of_aliyah_and_integration
  (the *2994 hours and languages, F7).

## Sources

- moia_guide_2023: https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF
  | מדריך לעולה 2023 | publisher: gov_aliyah | kind: official | lang: he | last_updated: 2023-11-08 |
  fetched: 2026-12-12 (owner's copy, `.fetch-cache/g1/moia-guide-2023.txt`; pp.68-70, 81, 124-125
  printed) | translation: none used | notes: older; directory of emergency numbers.
- kz_moia: https://www.kolzchut.org.il/he/משרד_העלייה_והקליטה | משרד העלייה והקליטה | publisher:
  kol_zchut | kind: kol_zchut | lang: he | last_updated: 2025-08-14 | fetched: 2026-12-12 |
  translation: none | cache: kz_moia.txt
- nbn_emergency_resources: https://www.nbn.org.il/life-in-israel/emergency-resources-life-in-israel-2/emergency-resources/
  | Emergency Resources & Preparedness | publisher: nbn | kind: organization | lang: en |
  last_updated: page says 2025-06-17 (dateModified 2026-05-10) | fetched: 2026-12-12 | translation:
  none | notes: the first-steps link .../your-first-steps/emergency-resources/ redirects here |
  cache: nbn_emergency.txt
- nbn_first_steps: https://www.nbn.org.il/your-first-steps-after-making-aliyah/ | Your First Steps
  After Making Aliyah | publisher: nbn | kind: organization | lang: en | last_updated: 2026-11-16 |
  fetched: 2026-12-12 | cache: nbn_first_steps.txt
- shivat_zion_emergency: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000348767-emergency-resources-information-links
  | Emergency Resources: Information & Links | publisher: shivat_zion | kind: organization | lang: en
  | last_updated: none (page says "Modified on Tue, 31 Mar" with no year; recorded as null) |
  fetched: 2026-12-12 | cache: shivatzion.txt
- mda_101_he: https://web.archive.org/web/20261003134347id_/https://www.mdais.org/101 | 101 הזעקת
  עזרה | publisher: mda | kind: organization | lang: he | last_updated: 2026-10-03 (snapshot) |
  fetched: 2026-12-12 | archived_from: https://www.mdais.org/101 | translation:
  https://www.mdais.org/en/101/call-for-help | cache: mda_101_he.txt
- mda_call_for_help_en: https://web.archive.org/web/20261002155222id_/https://www.mdais.org/en/101/call-for-help
  | Call for help - for the deaf only | publisher: mda | kind: organization | lang: en |
  last_updated: 2026-10-02 (snapshot) | fetched: 2026-12-12 | archived_from:
  https://www.mdais.org/en/101/call-for-help | cache: mda_callhelp.txt
- hfc_app_store: https://apps.apple.com/us/app/id1542010719 | Israel Home Front Command (App Store)
  | publisher: home_front_command (listing text by the developer, Israel Home Front Command) | kind:
  official | lang: en | last_updated: 2026-10-06 (version 6.1.6) | fetched: 2026-12-12 | translation:
  Hebrew store listing not fetched | cache: appstore_en.txt
- (not used in YAML) Google Play listing https://play.google.com/store/apps/details?id=com.alert.meserhadash
  | publisher: home_front_command | updated 2026-09-17 | cache: playstore.txt

## Integration notes for the main session

- New task: `emergency_numbers_and_alerts` (content/tasks/health/), priority important, days 0-7
  after arrival, no hard deadline, unverified with 6 open notes. `npm run validate`: no errors.
- Persona effects: every persona whose `aliyah_basis` is oleh, ezrach_oleh or katin_chozer gets one
  more item in the first-week section (phase by the day-7 due date). Persona snapshot or count tests
  that list items may need updating; `not_covered` and `unsure` personas: `unsure` gets it as
  "might apply".
- `src/app/verification.ts` PUBLISHER_NAMES: add `mda: "Magen David Adom"` and
  `home_front_command: "the Home Front Command"` (the test that every publisher in content/ has a
  reader name will fail until then). `shivat_zion`, `gov_aliyah`, `kol_zchut`, `nbn` already exist.
  Also add both to the publisher table in `docs/research/WRITING.md`.
- `docs/content-conflicts.md`: MOIA-14. Ministry of Aliyah information center hours [H1]: Sunday-
  Thursday 8:30-16:00 (Kol Zchut, 2025-08-14) vs 8 am-8 pm (NBN emergency page, 2025-06-17). Shown:
  neither in `emergency_numbers_and_alerts` (no hours); `moia_open_file` shows 8:30-16:00. Affects:
  `emergency_numbers_and_alerts`, `moia_open_file`. (Next free MOIA number is 14; last is MOIA-13.)
- `docs/sources.md`: under "Other official or organization pages that could not be read": oref.org.il
  /eng, /heb and 12490-17343-en/pakar.aspx (403, archive 403); police.gov.il and 102.gov.il (no
  connection; no usable snapshot); mdais.org live (bot challenge, read via archive). Under gov.il
  PDFs with no snapshot: `firststeps_guides/he/lan lifnot -he.pdf`. Add the gov.il pages
  `contact-moia-service` and `scheduling_an_appointment_to_the_ministry_of_aliyah_and_integration`
  to `docs/gov-il-pages.md` (would settle F7). Add the new sources to "Sources by publisher".
- `check-links` was not run (per brief); the archive URLs and the App Store URL should pass.
