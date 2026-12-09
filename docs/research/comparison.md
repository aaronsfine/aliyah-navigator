# Comparison: My Aliyah app, Easy-Zechut, skills-il/government-services

Fetched 2026-12-09. Researcher: comparison agent.

Reference research only. Nothing here becomes task content. Facts below come only from pages
fetched in this run; gov.il pages could not be fetched (see "Unfetchable / dead"), so some
questions about the two government tools stay open.

## Summary

- **My Aliyah** is the Ministry of Aliyah and Integration's mobile app (iOS and Android). It
  lists tasks for arrival and the first years, sends reminders, and after sign-in links the
  user to their own ministry file (payments, referrals, documents) and to a personal advisor.
- **Easy-Zechut** is a ministry rights simulator hosted on gov.il. From what we could fetch, it
  asks questions and returns a general estimate of the rights and benefits a person may have; it
  is about entitlements, not a dated task list.
- **skills-il/government-services** is an MIT-licensed collection of instruction files and
  scripts for AI coding/chat agents, including an aliyah skill. It is not an app for olim.

## 1. My Aliyah (government app)

- **Who publishes it.** Store listings name the developer "GOV.IL ISRAEL GOVERNMENT"; the Apple
  seller is the Israel Ministry of Finance; the Play "about the developer" block names the Israel
  National Digital Agency and gives a moia.gov.il support address. The listing text says the
  Ministry of Aliyah and Integration presents the app (S1, S2). Two news reports say the ministry
  launched it with the national digital agency in September 2024 (S4, S5; news, pointer only).
- **What it covers.** A summary of tasks to do on arrival and in the first years after aliyah,
  with reminders when each is due (S1, S2). Version 2.0.0 added a "My File" screen (payments,
  referrals, documents), Student Authority registration with status tracking, profile editing,
  map layers (ulpanim, olim organizations, education programs) and pre-aliyah guidance (S1, S2).
  Earlier versions added notifications for ministry replies and advisor appointment reminders
  (1.3.0) and use without sign-in plus an onboarding guide (1.2.0) (S1). News reports describe a
  system for managing the user's potential entitlements (S4, S5). So it mixes tasks and
  benefits, and also acts as a channel to the ministry.
- **Audience.** The listings say it is currently meant for olim who have already arrived (S1,
  S2), although version notes mention content for people considering aliyah (S1). One Apple review
  (2024-09-29) says sign-in needs an Israeli ID issued only after arrival (S1).
- **How it personalises.** Through identification: after secure sign-in the user sees their own
  file and can message their advisor (S1, S2). The listings do not say what questions, if any, the
  app asks a user who has not signed in.
- **Deadlines / timeline.** Yes in some form: it summarises tasks over time and reminds the user
  when a task is due (S1, S2). The listings do not show how dates are calculated.
- **Sources / verification.** Nothing in the listings or news says that items cite sources or
  show a verification level. As an official ministry app it presents itself as the authority.
- **Privacy model.** Requires sign-in for personal features; personal data (payments, documents,
  inquiries) is the ministry's own record, shown in the app. Both stores show a developer
  declaration of "no data collected" and "no data shared" (S1, S3; Apple notes the label is not
  verified by Apple). How that declaration fits the signed-in features is not explained on the
  pages we fetched; the linked privacy policy was not fetched.
- **Languages.** News reports say six: Hebrew, English, Russian, Spanish, French, Amharic (S4,
  S5); Easy Aliyah's app list also says six (S6). The Apple US listing shows only English (S1).
  Treat as unresolved until the gov.il page is read.
- **Last update.** Google Play: updated 2026-07-01 (S2). Apple: version 2.0.0 dated "Jul 6", year
  not shown (S1). First release 1.0.0 on 2024-07-30 (S1).
- **User feedback (context only).** Apple: 2 ratings, average 1.0 (S1). Play: 3.0 from 25 reviews,
  5K+ downloads; reviews mention sign-in problems (S2).

## 2. Easy-Zechut (ministry rights calculator)

- **Where it is.** gov.il service page `gov.il/<lang>/service/easy-zchut`, with the form at
  `gov.il/Apps/Moia/OnlineForms/aliya-entitlement-calc` (S7). Both are on gov.il and could not be
  fetched; no web.archive.org snapshots exist from 2025 on (CDX empty). So the only fetched
  description is Shivat Zion's help article (S7), a single organization source.
- **What it covers.** A simulator that gives a general estimate of rights the user may be
  entitled to, based on general criteria (S7). It is about benefits and rights, not tasks.
- **How it personalises.** The user answers a series of questions after pressing a start button;
  the article does not list the questions (S7).
- **Deadlines / timeline.** Nothing fetched suggests it gives dates or a schedule.
- **Sources / verification.** Results are not a guarantee of ministry assistance; the ministry
  decides eligibility after its own full review (S7). Whether answers cite law or procedures is
  unknown.
- **Privacy model.** Not covered by the fetched article (S7).
- **Languages.** The form opens in Hebrew with a language switch at the top of the site (S7).
- **Last update.** Not known; the Shivat Zion article shows "31 Mar" with no year (S7).
- **Leads to confirm when gov.il is read (search-result snippets only, NOT facts):** anonymous use
  without identification; six languages; topics first steps, housing, employment, Hebrew study,
  welfare, education; links each result to the relevant ministry page; covers returning residents
  as well as olim; the page calls it a simulator that does not check personal data. A separate
  ministry "financial support eligibility calculator" (`service_entitlement_calculator`) appears
  to estimate money amounts (absorption basket and others) and is a different tool.

## 3. skills-il/government-services (GitHub, MIT)

- **What it is.** A public repository of "agent skills" (instruction files plus helper scripts)
  for AI assistants working with Israeli government services: data.gov.il, Bituach Leumi,
  Knesset data, transit, real estate, and more (S8). License MIT (S9). Created 2026-02-23, last
  push 2026-11-30 (S9).
- **Relevant part.** `israeli-aliyah-navigator` (version 1.7.0, last changed 2026-10-08)
  (S10, S11, S12). It is prose guidance for an AI model, organised in steps (pre-arrival,
  arrival, absorption basket, ulpan, housing, banking, tax, Bituach Leumi, licence conversion,
  professional recognition, army, other statuses), with a legal notice that output is AI-made
  and not professional advice (S10). A script builds a priority-labelled checklist from four
  flags: stage, family type (single/couple/family), country (fixed list) and profession (S13). It
  sorts by stage and HIGH/MED priority; it does not compute dates from an arrival date (S13).
- **Sources.** An `evidence.json` file (generated 2026-08-27) links 107 claims to source URLs:
  mostly Kol Zchut (48), gov.il (33) and Shivat Zion (17), a few others including accounting firm
  and real-estate sites (S11). Each claim stores a verbatim snippet of the page text; we do not
  copy page text, so those snippets are not usable by us. There is no per-item verification
  level of the kind this project uses, and some claims rely on sources our rules skip (firm
  blogs).
- **Would we use anything?** Not code or text. At most, its source URL list could be a pointer
  to pages for our researchers to fetch and read themselves; any fact must still come from our
  own fetch. If we ever reuse any of its material (a URL list, structure, wording), MIT requires
  keeping its copyright and license notice, and we should credit the repository in our docs.

## How Aliyah Navigator differs

In our own words, based on this repository's README and CLAUDE.md:

- **Tasks, not benefit amounts.** It produces an ordered checklist of things to do. It does not
  estimate benefit amounts (Easy-Zechut, the ministry financial calculator) and does not show the
  user's own ministry file or payments (My Aliyah).
- **Personalised by a short questionnaire, with skips.** Arrival date, aliyah basis, birth year,
  partner, children's birth years, work situation, shipping. Sensitive questions are optional;
  a skipped or "not sure" answer makes a task show as "might apply" instead of being dropped.
- **Dated windows.** Each task has a window relative to the arrival date (or another task or a
  fixed date), so the checklist is a timeline. My Aliyah also reminds about tasks, but its
  listings do not say how dates are set.
- **Sources and verification shown per item.** Every task and document lists its sources and a
  verification level (unverified / source checked / human verified), and unverified items are
  marked as such. Neither government tool shows this, as far as the fetched pages say.
- **No account; answers stay in the browser.** A static web app with no sign-in and no server
  storage of answers. The flip side: it cannot connect to ministry records, message an advisor,
  register for anything or submit forms, which My Aliyah can.
- **Not official.** Its content is assembled from public sources and can be wrong or behind; the
  government tools speak for the ministry (though Easy-Zechut itself says its results are not
  binding).
- **Languages.** English now; Hebrew/RTL is planned (M4). Both government tools are reported to
  offer six languages.
- **Scope.** Olim only in v1 (including ezrach oleh and katin chozer); returning residents are
  out of scope, while Easy-Zechut appears to cover them too.

## Unfetchable / dead

- https://www.gov.il/en/service/about-my-aliyah-app and https://www.gov.il/he/service/about-my-aliyah-app : gov.il (Cloudflare), not attempted; no archive snapshot since 2025. Would confirm languages, features and privacy wording.
- https://www.gov.il/he/service/easy-zchut and https://www.gov.il/en/service/easy-zchut : gov.il, not attempted; no snapshot since 2025. Would confirm what Easy-Zechut asks, its topics, languages and privacy.
- https://www.gov.il/Apps/Moia/OnlineForms/aliya-entitlement-calc : gov.il form, not attempted; no snapshot. Would show the actual questions.
- https://www.gov.il/en/service/service_entitlement_calculator : gov.il, not attempted. Separate financial-support calculator.
- My Aliyah privacy policy (linked from the Play listing): not fetched.

## Sources

- S1: https://apps.apple.com/us/app/my-aliyah/id6569262746 | My Aliyah (App Store, US) | publisher: apple_app_store (listing text by gov_aliyah) | kind: official | lang: en | last_updated: version 2.0.0, "Jul 6" (year not shown) | fetched: 2026-12-09 | translation: none | notes: developer-supplied text; privacy label self-declared, not verified by Apple
- S2: https://play.google.com/store/apps/details?id=com.myJourney&hl=en | My Aliyah (Google Play) | publisher: google_play (listing text by gov_aliyah) | kind: official | lang: en | last_updated: 2026-07-01 | fetched: 2026-12-09 | translation: none | notes: developer-supplied text
- S3: https://play.google.com/store/apps/datasafety?id=com.myJourney&hl=en | My Aliyah data safety | publisher: google_play | kind: official | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: developer declaration
- S4: https://www.jpost.com/aliyah/article-822366 | Jerusalem Post article on the app launch | publisher: jpost | kind: news | lang: en | last_updated: 2024-09-29 | fetched: 2026-12-09 | translation: none | notes: news, pointer only
- S5: https://www.ynetnews.com/article/sjf25gwac | New app provides instant services for new immigrants to Israel | publisher: ynetnews | kind: news | lang: en | last_updated: none shown (image path 2024-09-19) | fetched: 2026-12-09 | translation: none | notes: news, pointer only
- S6: https://www.easyaliyah.com/apps | Aliyah apps library | publisher: easy_aliyah | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: private company; one-line description of My Aliyah; first 100,000 characters read
- S7: https://shivatzion-support.freshdesk.com/en/support/solutions/articles/501000348825--easy-rights-eligibility-calculator | "Easy-Rights" Eligibility Calculator | publisher: shivat_zion | kind: organization | lang: en | last_updated: "31 Mar" (year not shown) | fetched: 2026-12-09 | translation: none | notes: only fetched description of Easy-Zechut; single source
- S8: https://github.com/skills-il/government-services | skills-il/government-services (README) | publisher: skills_il | kind: organization | lang: en | last_updated: none shown on page | fetched: 2026-12-09 | translation: none | notes:
- S9: https://api.github.com/repos/skills-il/government-services | repository metadata | publisher: skills_il | kind: organization | lang: en | last_updated: pushed 2026-11-30 | fetched: 2026-12-09 | translation: none | notes: license MIT
- S10: https://raw.githubusercontent.com/skills-il/government-services/master/israeli-aliyah-navigator/SKILL.md | israeli-aliyah-navigator SKILL.md | publisher: skills_il | kind: organization | lang: en | last_updated: last commit on folder 2026-10-08 | fetched: 2026-12-09 | translation: SKILL_HE.md in same folder | notes:
- S11: https://raw.githubusercontent.com/skills-il/government-services/master/israeli-aliyah-navigator/evidence.json | evidence.json | publisher: skills_il | kind: organization | lang: en | last_updated: generated 2026-08-27 | fetched: 2026-12-09 | translation: none | notes: 107 claims with verbatim snippets
- S12: https://raw.githubusercontent.com/skills-il/government-services/master/israeli-aliyah-navigator/metadata.json | metadata.json | publisher: skills_il | kind: organization | lang: en/he | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: version 1.7.0
- S13: https://raw.githubusercontent.com/skills-il/government-services/master/israeli-aliyah-navigator/scripts/aliyah-checklist.py | aliyah-checklist.py | publisher: skills_il | kind: organization | lang: en | last_updated: none shown | fetched: 2026-12-09 | translation: none | notes: read as text, not run
