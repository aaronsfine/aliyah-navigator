# Blockers and questions for the owner

Items that could not be finished during an unattended run, and questions that need the owner's
decision. Each entry: the item, what blocks it, what was tried, what is needed.

## Open questions (not blocking)

### The 2027 kindergarten and grade 1 registration season (found 2026-12-24; time-sensitive)

- **What:** `edu_register_next_year` shows 19 January to 8 February 2027, a repeat of last year's dates
  (marked as an estimate). The Registration Regulations 1959, reg. 5, start the season on 1 Shevat for
  20 days, so it moves every year. 1 Shevat is 9 January 2027, and the unreadable 2027/28 booklet shows
  the days 9 and 29: the season is probably **9 to 29 January 2027**. A reader who plans by the shown
  dates could miss it.
- **Needed from the owner:** confirm the dates in the booklet
  (`https://meyda.education.gov.il/files/MinhalPedagogy/amchi/rishumganeytaspah.pdf`), or say to show
  9 to 29 January from the regulations. Later years need the Hebrew date too (the engine repeats a fixed
  month and day), and `arrives_between` of `edu_ask_register_turning_3` moves with it.

### L1: procedure 1.001 snapshot over 12 months old

- **Owner (2026-12-10):** leave it for now; the owner is having the live PDF read separately.

- **What:** `moia_sal_klita` cites the Ministry of Aliyah's procedure 1.001 (eligibility period)
  through a web.archive.org snapshot from 2025-10-30. It was read on 2026-12-09, over 12 months
  after the snapshot, so it falls outside the archive rule.
- **Tried:** the archive's index (2026-12-10) has no newer copy; gov.il answers the checker with
  403 (bot protection, not worked around). The task is already `unverified`; an open note says so.
- **Needed from the owner:** re-read the live PDF
  (`https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/tkufa0100108.pdf`) in a
  browser, or decide to drop the source.

### R1 decisions still open

- **WORK-23 (pharmacists):** the Jerusalem licensing division vs the district physician in the
  Pharmacists Regulations.
- **Pharmacists' minimum age 21** (regulations only) is left out of the reader text.
- **NBN-only steps** (an Israeli lawyer signs the tourist affidavit; extra exam time for olim;
  no online degrees; dentists' permanent license after a year): shown with NBN named.
- **Schools:** separate rules for therapists in schools; not covered.

### R2 decisions still open

- **Publishers:** the Minister of Finance's regulations are `gov_finance`; the Capital Market
  Authority (`gov_capital_market`), the Tax Authority (`gov_tax`) and the Israel Securities
  Authority (`gov_isa`) are counted as separate publishers from them. Is that right?
- **Investment advisers:** the license comes from the Israel Securities Authority (law; WORK-31),
  but the question option is grouped under "Ministry of Finance", as on the Ministry of Aliyah page.
  Regroup it?
- **Insurance and pension agents:** the Authority's 2026 plan proposes a shorter internship for olim
  with a foreign agent license. It is left out of the reader text (the reader is told to ask the
  Authority whether any easing for olim applies). Show it?
- **Tax advisers:** which exams the council holds now (subjects, language, dates), and whether a
  route by training and experience exists. (The internship length is settled: 12 months, below.)
- **Dietitians:** the exam form is cited from NBN's copy of the Ministry of Health form (publisher
  `gov_health`, no date). Acceptable?
- **Browser reads that would raise these drafts:** the gov.il service pages and Israel Securities
  Authority pages listed under "Unreadable in R2" in `docs/sources.md`.

### H1 decisions: provisional answers (2026-12-12, for the owner's review)

The owner asked for a best provisional answer to each H1 question, recorded here, and for work to
go on. Each stands until the owner confirms or changes it.

- **Oleh exemption while abroad:** keep the stay-abroad step worded for everyone ("unless you are
  still within the oleh exemption") with the open note; ask Bituach Leumi when a browser read or a
  call is possible.
- **Ezrach oleh and katin chozer, co-payment discount:** keep the visible "ask your fund" note.
- **Older olim in the co-payment ceiling:** say nothing about combining the two halvings until a
  source does.
- **Allenby crossing (CUSTOMS-7):** keep Kol Zchut's figure as a source note with "ask customs at
  Allenby"; the gov.il Allenby page stays on the browser-read list.
- **Waiting-period exemption list:** not shown (the law reads as covering only time before aliyah).
- **Ordering:** no `requires` link from the arnona and utility tasks; the lease check becomes a
  "whenever it applies" step, so there is no date to order against.
- **Category:** `emergency_numbers_and_alerts` stays under health; no new category for one task.

### PRE1 decisions: provisional answers (2026-12-12, for the owner's review)

- **UK applicants (PRE-1):** shown as going through the Jewish Agency, as NBN's application page
  says (the brief had grouped the UK with NBN). Confirm.
- **Personal status affidavit:** named in the steps, not a document of its own (whether it needs
  an apostille is not settled).
- **Translations:** the reused documents keep the Population Authority's rules for use in Israel;
  `apply_for_aliyah` adds NBN's rule for the application and says the two can differ.
- **Window:** 300 to 30 days before arrival (NBN: start 8-10 months before; apply for the visa
  1-2 months before departure).
- **Citizens (ezrach oleh, katin chozer):** the document list stays, with a note that some may not
  apply and to ask NBN or the Jewish Agency.

### U1 decisions: provisional answers (2026-12-12, for the owner's review)

- **Font:** Inter is bundled with the site (`@fontsource-variable/inter`, OFL), not loaded from
  Google Fonts, so the site still makes no request to another site.
- **Done text:** crossed out in the secondary text color with a faint line, not in the faint color:
  #8A877E is 3.6:1 on white and fails the 4.5:1 rule the spec also asks for.
- **Progress ring:** counts every step that can be done; "Whenever it applies" steps (never done)
  are left out, and the home says so. "All N steps" counts every step.
- **Home "Did you already do these?":** first 3 steps, then "Show N more" (like the list), with
  "Mark all" kept, so the hero is not pushed far down for someone who arrived long ago.
- **Hero:** the first step of "To do now", or else of the nearest dated section (never one open for
  a year or more, a "whenever" step or one not yet scheduled).
- **Print:** prints the full list with every row open, including each step's instructions.
- **Touch targets:** buttons, checkboxes (through their label), and links that stand alone are
  44px tall; links inside a sentence are not.

### L0 decisions: provisional answers (2026-12-12, for the owner's review)

The owner asked for the best proposal, recorded as provisional (`docs/coverage/letters.md`).

- **Scope:** letters olim commonly get in their first years, from all 15 senders in the map,
  including costly-but-rarer ones (Execution Office, courts, banks), ordered by score. Private
  senders are kept where a source describes the letter (banks, water corporations, the employer's
  Form 106); others wait for sources.
- **One entry per letter:** a reminder, a demand and a balance notice are separate entries when a
  source names them separately (the matcher tells them apart with `exclude` phrases).
- **Markers:** no fetched page shows an official sample letter, and gov.il is behind bot
  protection. Entries stay `unverified` until an official source confirms their markers; the
  validator warns until then. Short Hebrew headings and sender names (a few words, such as the
  letter's name) are labels, not copied text.
- **Matching is exact:** a marker matches whole words, after removing niqqud and punctuation and
  treating final letters as regular ones; no Hebrew prefix is assumed, because an optional prefix
  makes "מכתב תביעה" (a lawyer's letter) match the court claim's "כתב תביעה". Markers list each
  prefixed form they need.
- **Owner samples:** redacted real letters from the owner would help the most; if supplied they
  stay out of git (like `.fetch-cache/`) and are used only to confirm markers, never shown.
- **Second publisher for deadlines:** law text from the Knesset or Nevo where readable, otherwise
  a gov.il page read by the owner in a browser (as in C1.2).
- **Reach (R):** a judgment, as in G1, until real numbers exist.
- **Nothing leaves the device:** OCR in the browser (tesseract.js with the Hebrew model bundled);
  the app never sends a letter's text or image anywhere.

### L1 decisions: provisional answers (2026-12-12, for the owner's review)

- **Deadlines in months:** the schema counts deadlines in days. The Bituach Leumi appeal limits
  (12 months to the labor court, 6 months to the claims committee) are months in the sources, so
  `btl_benefit_claim_decision` gives them in "How to respond" and its deadline stays "not known
  yet" (no date to add to the checklist). Owner: add a months unit, or keep this.
- **Which letter wins when phrases overlap:** `exclude` lists make the later letter in a debt's
  sequence win (a reminder that mentions a coming demand is read as the demand; a bill that says
  "pay at once" as the immediate demand). Readers can always pick another type. To confirm with
  real samples.
- **Generic sender names for cities:** arnona entries match any city by the word "עיריית" and the
  law's terms (local council, the local authority, the arnona manager). Regional councils are
  not covered yet (no source names their letters).
- **Olim health-contribution exemption** (in the Bituach Leumi debt and booklet entries) rests on
  Bituach Leumi's English olim page only; no Hebrew counterpart was found. Kept, with an open note.
- **Objecting to an oleh discount decision:** no deadline shown (`docs/content-conflicts.md`
  LET-3).
- **Publisher ids for regulations:** the 1969 and 1977 National Insurance regulations are recorded
  as `gov_justice` and `gov_welfare`, the arnona discount regulations as `knesset`; WRITING.md says
  regulations count as the issuing ministry. Only affects how publishers are counted; to confirm
  when an entry moves to `source_checked`.
- **Payment booklet for people who don't work (BL-04) is held back:** its name ("פנקס מקדמות")
  is on Kol Zchut only; no Bituach Leumi page or law text read so far names it, so its markers
  break the rule that markers come from official sources. The draft is kept in
  `docs/research/letters/drafts/btl_contributions_booklet.yaml` (not loaded). Needed: a Bituach
  Leumi page or form that names the booklet, or a redacted sample from the owner.
- **Topic words:** arnona entries also need the word arnona (in any of its forms) somewhere in the
  letter, and the Bituach Leumi reminder needs a debt word, so a city's parking fine or water bill,
  or a reminder to send claim documents, is not explained as one of these.
- **"תזכורת" (reminder)** is a common word; with the sender's name it marks the Bituach Leumi
  debt reminder. Other senders' reminders will need their own entries and excludes.

### L2 decisions: provisional answers (2026-12-12, for the owner's review)

- **Held back** (drafts in `docs/research/letters/drafts/`, not loaded):
  - MA-01 (sal klita payments stopped while abroad): no source says a letter is sent; the Ministry
    of Aliyah's procedure PDF has no readable text.
  - TX-06 (customs tax on a parcel): markers on Kol Zchut only; the notice may be a courier's SMS
    or email rather than a letter. Owner: should such messages be in the catalog at all?
- **New deadline kind `on_letter`:** for letters that set their own date and time (the IDF first
  call-up order); the app asks the reader to enter the date printed on the letter. The registered
  mail notice stays "not known yet" (how long the post office holds an item is not sourced).
- **Deadlines counted from a bill's due date** (asking to review a water bill: 30 days from the due
  date) are in "How to respond" only: the schema counts from the letter's date, its delivery or a
  decision. Owner: add "due date" as a starting point, or keep this.
- **Water company names:** only Mei Carmel's own name is confirmed; letters from other companies
  match through "התאגיד" / "תאגיד המים" or with low confidence (the reader picks). Most Form 106
  certificates print the employer's name, so they may match with low confidence too.
- **Combined council bills** (arnona and water on one bill) match neither entry; the reader picks.
- **Equal matches give no single answer** (matcher change, all letters): when the two best types
  fit with the same confidence, the app shows both and the reader picks, instead of choosing on a
  small score difference. Known cost: an arnona bill whose appeal-rights paragraph names the arnona
  manager's answer, and an objection answer that quotes the bill, show both (90-day vs 30-day
  routes) for the reader to pick. A later improvement could prefer the heading found in the
  letter's first lines; owner to decide.
- **The water-disconnection debt threshold** is indexed every two years; no current figure was
  confirmed, so the text gives none.
- **Form 106 deadline** is "not known yet" (no source says there is none), though the form asks
  nothing of the reader.
- **Hebrew Bituach Leumi olim page** (`btl.gov.il/ZcuyotAsdience/oleChdash/Pages/rishum.aspx`) was
  found in L2: the Hebrew counterpart for the olim health-contribution exemption that the L1
  entries cite from the English page. To add to those entries in a later pass.

### H2 and H3 decisions

Answered by the owner on 2026-12-13: see "Owner decisions, 2026-12-13, H2/H3/N1" under Resolved
(backlog item D2 applies them).

Still open from H2: also for a browser read (gov.il 403): the Ministry of Labor's terms-notice and complaint pages, the
Tax Authority's online tax-coordination page, the Ministry of Aliyah's Maalot, business information
line and startup pages.

Still open from H3: also for a browser read (gov.il, 403 or not tried): the rabbinical courts' Jewish-status service page
(rbc-jewish-confirmation), the Ethiopian-community clarification page (providing_jewish_certificates),
the list of religious councils, the Ministry of Religious Services marriage-registration service page,
the Population Authority's personal-status service page and procedure 2.11.0001 (MAR-4), naming a
baby (naming_baby) and procedure 2.2.0001 on registering births, the Ministry of Health's
completion-of-vaccines, vaccination-records-recovery, family-health-centers-call-center and
vaccine-guidelines-db pages, the Ministry of Transport's disability_parking_badge service page, its
terms guide and procedure PDF (amended June 11, 2026), and the Ministry of Aliyah's pages on olim with
disabilities.

### Revacha step (backlog item 32, H3 #10) [blocked]

- **What blocks it:** the owner's decision (2026-12-13) is to build it only once the Hebrew Ministry
  of Welfare page on Revacha has been read. gov.il pages return 403 to automated fetches in this
  project (the earlier gov.il facts came from pages the owner read in a browser,
  `docs/research/gov-il-pass-*.md`), and trying to get around that is not allowed.
- **What was tried:** nothing fetched in run 8: the decision itself defers the step.
- **Needed from the owner:** the Hebrew Ministry of Welfare page on Revacha read in a browser (its
  text or a saved copy in `.fetch-cache/`), then the go-ahead to build the step.

### D2 notes on two decisions

- **H2 #6 (IRS relief note):** the expiry date is recorded in `historical_dates` as an end date,
  `{ date: "September 30, 2027", expires: true }`: a plain listed date is never warned about, so an
  entry marked `expires` is recorded there but `npm run validate` still warns once it has passed
  (from October 1, 2027; test in `tests/app/d2.test.ts`).
- **H2 #8 (pensions abroad):** no change needed: `tax_foreign_income_exemption_end` already tells the
  reader to get advice from an accountant or tax adviser before moving or withdrawing a pension or
  retirement account abroad.

### D2 follow-ups (run 8, for the owner; nothing blocked)

- **Marriage fee link (H2 #2):** no official page with the current fee was fetched (the fee is in the
  regulations, read on Wikisource), so `family_marry_in_israel` shows the fee "as of January 1, 2026"
  with no "current amounts" link. A link needs an official page (the Ministry of Religious Services or
  a religious council) read in a browser.
- **Compensation cap in `work_employee_rights_check`:** shown "as of July 2011" (the law's base
  index), with "so the current cap is higher"; no fetched source gives the current figure and no
  official page with it was found to link. The step's "current amounts" link is for the minimum wage.
- **Source notes are not gated by answers:** in `family_register_baby_us_canada`, a US-only family
  still sees the Canada source line under Source notes (and the reverse). Accept, or should Source
  notes follow the note's own condition?
- **Yearly steps repeat their notes:** the IRS Israel relief note (dated 2026-09-30 to 2027-09-30)
  shows on every year's US return item; it names its own dates.
- **Rabbinical courts' link:** `https://www.gov.il/he/service/rbc-jewish-confirmation` returns 403 to
  automated fetches; it was read from a web.archive.org snapshot of 2026-03-13 and is the right page
  (`docs/research/h3/jewish-status.md`). It also says the service is free (JS-2, still open).

## Blocked items

## Resolved

### Owner decisions, 2026-12-24 (audit of 2026-12-23; branch `round-2/audit-answers`)

- **A child who turns 3 only in the coming school year, arriving after the winter season:** a step with
  no deadline, `edu_ask_register_turning_3`, for that case only. How and by when such a child is
  registered is still an open question in `docs/research/education.md`; no date is given.
- **Self-employed pension in the arrival year:** follow the step's own note. A business opened from July
  has its first deadline the next year (`timing.first_due`). The opening day is the date given when the
  business step is marked done; until then the arrival date stands in, so someone who arrived before July
  still sees that year's deadline.
- **US answers that contradict each other:** pointing out the contradiction is enough. Closed.
- **Shared address:** stays on `github.io` for now. The site moves to its own domain before it is shared
  widely (backlog item 33). Closed here.

### Owner decisions, 2026-12-13, H2/H3/N1 (run 8; backlog D2 and N1)

H2 (questions in the H2 list, now answered):
1. Add an optional question: more than one job or income source. `tax_coordination` shows only to
   those who answer yes.
2. Amounts that change every year: show each one with "as of [date]", the same as the fees decision
   of 2026-12-10, plus a link to the official calculator or page where there is one.
3. Add an optional `employer_location` question (Israeli employer / foreign employer / both).
   `btl_unemployment_benefit` warns about foreign-employer work.
4. Add yearly recurrence to the engine: a step can repeat every year by a fixed date ("every year
   by April 15"). Use it for `tax_us_return_and_fbar` and the self-employed return. With tests.
5. USTAX-1: yes. The later statute wins over the regulation (`law_wins`).
6. Keep the IRS Israel relief note with its expiry date, recorded in `historical_dates` so
   `npm run validate` warns once it has passed. (Applied as an end-date entry,
   `{ date: "September 30, 2027", expires: true }`: see "D2 notes on two decisions".)
7. Publish `moia_business_support` with its source note. Add "planning to be self-employed" as an
   option on the existing self-employment question, and show the step to that option too.
8. "Get advice" on pensions abroad is enough.

H3:
1. Add optional questions, each with honest help text about what it is used for: `expecting_baby`;
   `other_citizenships` (multi-select; also gates the US tax steps, not only
   `family_register_baby_us_canada`); plans to marry in Israel (yes / no / not sure; gates
   `family_marry_in_israel` and `family_prove_jewish_status`; no question about religion);
   `has_disability`.
2. Widen `child_special_needs`: first rewrite its help text so the promise covers both uses, then
   drive `btl_disabled_child_allowance` from it.
3. Amounts: same rule as H2 #2. Show the marriage fee with its year, and the 40% oleh discount.
4. One factual line on the marriage step: a civil marriage abroad is registered for same-sex couples
   too (cite Kol Zchut). Other religious courts stay out.
5. TC-1: no cost line; add a source note on the conflict.
6. Vaccination records: "Bring the record; ask the station whether it needs a translation." The
   missing source is a TODO in the research notes only, never in reader text.
7. Keep both age-5 steps. The school vaccinations step says Tipat Chalav covers the earlier ones.
8. Burial stays out.
9. Rabbinical courts: link the gov.il page only, no phone numbers or email.
10. Revacha: a separate step later, once the Hebrew Ministry of Welfare page has been read (not in
    D2).

N1 ("Take a number" landing page; was blocked in run 7 for lack of a definition): defined by the
design in `docs/specs/n1-take-a-number.html`. Start screen for first-time visitors (no saved
answers); returning visitors go straight to Next up with "Start over" still available. "Take a
number" starts the questionnaire; "See an example checklist" opens the family persona read-only,
saving nothing. Every number is real and computed from content at build time, or dropped. Fonts
bundled locally; keep the disclaimer and the privacy line; ui-smoke, ui-personas and axe pass at
both sizes.

### Owner decisions, 2026-12-12 (H1, evening)

- **Repeating steps:** add a "whenever it applies" kind of step to the engine: no date, its own
  section ("Whenever it applies"), always available, never passed or overdue. Convert
  `housing_rental_lease_check` and `btl_report_stay_abroad`, with tests.
- **The other H1 questions:** provisional answers above, for review.
- **Order:** PRE1, then the repeating steps, then the UI block on `auto/ui-1` (from `auto/run-6`),
  with the section in the full list and as one line on the home screen.

### Owner decisions, 2026-12-12 (G1, `docs/coverage/topics.md`)

- **Before aliyah:** add one light "before you make aliyah" step: apply through NBN or the Jewish
  Agency, with the document list, reusing the existing documents. Don't duplicate their process.
  (Backlog PRE1.)
- **Returning residents:** stay out until after beta feedback.
- **"How often people ask":** keep the source count for now; switch to real report counts once
  GitHub issues and tester feedback exist.
- **Advice topics** (choosing a community, pilot trips, budgeting, preparing children): stay out.
- **Batches:** H1, H2 and H3 approved, one batch at a time, starting with H1.
- **The 2023 guide:** keep using the owner's downloaded copy.

### Owner decisions, 2026-12-11 (applied on `auto/run-5`)

- **Tax advisers (WORK-30):** the law (sec. 10(a)(4)) sets the internship at 12 months in Israel;
  shown in the summary and the step.
- **Dietitians (WORK-24):** law wins: 14 days to ask to see a failed exam, with the Ministry of
  Health procedure's 7 days in a source note. Physiotherapists and occupational therapists already
  show the same; their notes now cite this decision.

### Owner decisions, 2026-12-10 (applied on `auto/run-4`, item D1)

- **Suggested windows:** a timing window that no source gives may be `source_checked` when the
  step has no hard deadline (the reader sees "Suggested time"); deadlines still need a source.
  The "our placement" timing notes were closed, except where a real deadline exists
  (`tax_open_business_file`, `work_pension_employee`) or another single-source timing fact is
  recorded (`moia_license_docs_refund`, `work_license_nurse`, `work_license_pharmacist`).
- **Fees:** shown with "as of [date]" (the staleness report covers the yearly change).
- **WORK-24:** law wins, then newer. Both sources are law text, so the newer regulations win:
  14 days, with the procedure's 7 days in a source note.
- **Lawyers:** follow the Bar regulations' wording ("within 10 years of aliyah"); the anchor note
  was closed. A source note stays only where the sources really differ (C5, NBN).
- **Sports entry:** sports coaches and instructors.
- **Labels:** "Hypnotist", "Clinical geneticist"; paramedics answer `nurse` ("Nurse or paramedic").
- Still open from R1: pharmacists' "where" (WORK-23), the minimum age 21, NBN-only steps, and
  schools for therapists (under Open questions).

- **A1: dark theme.** Owner (2026-12-10): no dark theme.
- **A1: focus after a change that empties a section.** Owner (2026-12-10): apply the suggested
  fix. Done in A1.1 (run 2): focus goes to the next section's heading still there, then the
  previous one, then the page heading; ui-smoke checks Mark all, the only step in a section, and
  the last step in an open Done list.
- **C2: teacher-licensing scope.** Owner (2026-12-10): cover kindergarten / early-childhood
  teachers and the English-teacher rules; leave special education out. Backlog item C3 (run 2).
  Questions (3) and (4): C3 found no separate license route for kindergarten teachers (the
  ministry's olim page describes none; NBN adds only the head-teacher degree), so
  `regulated_profession` keeps one `teacher` option, and the integration year and Hebrew exemption
  stay inside `work_teaching_license`. The kindergarten and English rules are notes there.
- **C4: professions coverage map.** Owner (2026-12-10): the map was completed from the owner's
  browser read of the Ministry of Aliyah page (C4b, `docs/research/gov-il-pass-4.md`); weights
  kept; batches set (V1, R1, R2); the profession question gets the full list with a search box
  (Q1).

## L-app decisions (owner to confirm)

- **What is stored.** Only the letter type, the date the reader confirmed (or a date typed from the
  letter), and the day it was marked done, in `localStorage` with the rest of the state. The text
  and the photo are never stored; they are gone on reload. At most 50 saved letters.
- **Deadline arithmetic.** For "N days from X", the starting day counts as day 1, so the date shown
  is from + N - 1: never later than the real deadline under any reading. The reader is told this.
  A date in the future can't be entered as the letter's or delivery date.
- **Where saved letters show.** A "Letters you're dealing with" section on Next up and the full
  list, separate from the steps (they are not checklist tasks and don't count in the progress ring).
- **OCR size.** The text reader adds about 4 MB (one of three engine builds, chosen by the browser)
  plus the 0.6 MB Hebrew model, loaded only when a photo is chosen. Photos are read as they are (no
  cropping or rotation); the reader is asked to check and fix the text before explaining it.
- **Unverified letters.** All 17 letter types are unverified drafts; the card shows the usual
  neutral verification label and sources, and a line to follow the letter itself.

- **Left from review (low).** "What this letter means" for a type already saved still offers Add
  (duplicates possible); ui-personas runs axe on the empty letter screen and the first letter type
  only (ui-smoke covers the explained card and saved letters at both sizes). Before the
  questionnaire is finished, letters can be explained but not added.

## L3 decisions (owner to confirm)

- **7 entries, not 8.** The double fine (TF-04) is a field on the new fine notice (the 2025 notice
  form states whether a double fine was imposed), so `traffic_fine_notice` explains it; a separate
  entry would always tie with it.
- **Gaps.** Police parking tickets (e.g. a disabled spot) have no entry: the parking entry is for
  city tickets and the trial-option entry rules out parking offenses. A traffic-court summons that
  doesn't name the court may still be read as a trial-option ticket. No printed sample of any of
  these letters was seen; markers come from law text, the official forms and official pages.
- **Parking late charge.** Tel Aviv-Yafo's page says a timely cancellation request pauses late
  charges; the Criminal Procedure Law (s. 229(d)) says a refused request leaves the late charge as
  if it was never filed. The reader text follows the law.

## L4 blocked: Execution Office letters (held back after 3 review rounds)

- **Item:** L4 (batch 4 of item 25), the six Execution Office entries: `execution_warning`
  (EX-01 + EX-02), `execution_warning_fixed_sum` (EX-03), `execution_garnishment` (EX-06),
  `execution_restriction_notice` (EX-04 + BK-04), `execution_arrest_warning` (EX-05),
  `execution_means_investigation` (EX-07). `fines_center_installment_decision` (TF-05) passed and
  is in the catalog.
- **What blocks it:** after review round 3 a high-severity problem remained: the first warning's
  printed title is the single word "אזהרה", which other Execution Office letters also contain
  (a registrar's payment-order decision with "אזהרה:" in its body is read with high confidence as
  the first warning, with the wrong deadlines). Mediums of the same kind: one-way title excludes
  still give confident wrong answers between the warning, restriction, bring-in and means letters;
  a decision cancelling a garnishment reads as the garnishment.
- **What was tried:** one-way excludes of other forms' titles (round 1), then full-title excludes
  only and shared file words so overlaps end as ties (rounds 2-3). Each fix moved the problem: the
  forms' printed bodies are not online (only their titles are in the regulations' schedule), so
  the markers can't be tested against real wording.
- **What is needed from you:** a few real (redacted) Execution Office letters, or the forms' full
  text, to set markers from; or a decision to match "אזהרה" only when it is the letter's own title
  line (a matcher change: headings counted only in the first lines). The drafts, research notes
  and 22 test letters are kept in `docs/research/letters/drafts/l4/` (`fixtures.ts.txt`).

- **Update 2026-12-13:** the six Execution Office entries returned to the catalog under the owner's header rule (see "Letters: owner
  decision 2026-12-13 applied"); its test letters are back in `tests/letters/fixtures/letters.ts`.

## L5 blocked in part: small claims, bank check restrictions, land taxes (held back after 3 rounds)

- **Kept in the catalog:** `civil_claim_filed` (CT-03) and `bank_aggravated_restriction_notice`
  (BK-03): no reviewer finding against either in the last round.
- **Held back** in `docs/research/letters/drafts/l5/` (with 30 test letters in `fixtures.ts.txt`):
  `small_claim_filed`, `small_claims_judgment` (CT-01, CT-02), `bank_returned_checks_warning`,
  `bank_restricted_account_notice` (BK-01, BK-02), `purchase_tax_assessment`,
  `betterment_tax_assessment` (TX-01, TX-02). Each pair is held back together: the problems are
  between the two letters of a pair (a judgment that quotes the claim; a restriction notice that
  names the earlier warning; a notice about one tax that names the other).
- **What blocks them:** after round 3 the reviewer still found confident wrong single answers
  (a restriction notice mentioning the earlier warning read as the warning; a court decision
  warning that a judgment "will be given" read as the judgment; a purchase-tax notice to "הקונה"
  naming the seller's betterment tax read as betterment tax) and a regression (the judgment's
  required closing line about leave to appeal was excluded). Each round's excludes fixed the
  probes and broke other wording: the printed forms are not online, so the markers can't be set
  against real letters.
- **What is needed from you:** redacted real letters of these kinds, or a matcher change so a
  heading counts only on the letter's own title lines (the same decision as "L4 blocked"; with
  it, a letter that quotes another letter's title in its body would no longer match that title).

- **Update 2026-12-13:** all six entries returned to the catalog under the owner's header rule (see "Letters: owner
  decision 2026-12-13 applied"); its test letters are back in `tests/letters/fixtures/letters.ts`.

## L6 rows held back (no official marker)

- **TX-03** (demand to file an annual return): the Ordinance gives the power (s. 131(a)(6)), but no
  source gives the letter's title, a sample or a reply period; "1301" alone is on every return letter.
- **TX-05** (advance-payment booklet): only Kol Zchut names "פנקס מקדמות"; the law names no booklet,
  and Bituach Leumi sends a booklet of the same name.
- **TX-11** (VAT reminder or late-report fine): the fine is in the VAT Law (s. 94), but no source names
  or shows the notice.
- **BL-07** (Bituach Leumi offset from a benefit): the law allows offsets (National Insurance Law
  s. 312), but no source names an offset letter or says one is sent; the only marker would be the
  bare word "קיזוז".
- **Tried:** law text on he.wikisource, Kol Zchut, gov.il (403; web.archive copies where they exist),
  btl.gov.il. Notes in `docs/research/letters/l6-a.md` and `l6-b.md`.
- **Needed from you:** a redacted real letter or an official sample of each kind.

## L6 blocked in part: income tax assessment, work grant decision, Bituach Leumi garnishment (held back after 3 rounds)

- **Kept in the catalog:** `tax_work_grant_repayment_demand` (TX-10; repay within 90 days, work
  grant law s. 13(a)): no high finding against it in the last round.
- **Held back** in `docs/research/letters/drafts/l6/` (with 41 test letters in `fixtures.ts.txt`):
  `income_tax_assessment_notice` (TX-04 and TX-08), `tax_work_grant_decision` (TX-09),
  `btl_garnishment_order` (BL-08), `btl_garnishment_cancelled` (BL-09).
- **What blocks them:** after round 3 the reviewer still found confident wrong single answers:
  other collectors' garnishment orders and cancellations (Tax Authority, councils, water companies,
  the Fines Center) that mention Bituach Leumi, read as Bituach Leumi's; letters that quote the
  assessment notice (real estate tax in another spelling, a return receipt, an objection decision,
  lawyers' and accountants' letters) read as the notice; claim receipts, reminders and objection
  decisions read as the work grant decision. Each round's excludes closed the probes and opened new
  holes (spelling variants, abbreviations).
- **What is needed from you:** redacted real letters of these kinds, or the matcher decision already
  asked for under "L4 blocked" (headings and senders count only on the letter's own top lines).
- **Also changed for the hold-back:** Bituach Leumi's existing debt letters now exclude phrases
  only a garnishment order or its cancellation has, so an order is not read as a payment demand.

- **Update 2026-12-13:** the four entries returned to the catalog under the owner's header rule (see "Letters: owner
  decision 2026-12-13 applied"); its test letters are back in `tests/letters/fixtures/letters.ts`.

## L7 rows held back (no official marker)

- **AR-05** (warning before garnishment): no official title; the law's step before seizure is the
  s. 4 written demand (form 1), which is `arnona_first_demand`. "התראה לפני עיקול" comes only from a
  search snippet.
- **AR-08, AR-09** (kindergarten placement; notice to register late): the registration regulations
  cover both (placement appeal within 7 days, reg. 21(a); register within 7 days of the notice,
  reg. 24(a)), but call each only "a written notice": no title to match on.
- **HF-01, HF-02, HF-03** (health fund letters): no source names or describes these letters.
- **PA-01, PA-02** (Population Authority notices): gov.il 403 to plain fetch and headless; the
  web.archive copy is an empty JavaScript shell.
- **ID-02** (IDF enlistment date): the Defense Service Law gives the order no title; NBN's page has
  no heading. The IDF recruitment site was not tried.
- **Needed from you:** redacted real letters or official samples of these kinds. Notes in
  `docs/research/letters/l7.md`.

## L7 blocked: municipal arnona garnishment order (AR-10)

- **Held back** in `docs/research/letters/drafts/l7/` (with its 36 test letters in
  `fixtures.ts.txt`): `arnona_garnishment_order`. Its title is form 9's official title (Taxes
  (Collection) Regulations), and its facts were checked by the reviewer.
- **What blocks it:** review round 1 found 21 confident wrong answers, all this entry: income tax,
  VAT, Bituach Leumi, Execution Office, Fines Center and water company orders that name a city as the
  third party or creditor; cancellations in other wording; arnona bills and decisions that warn of
  an order; city orders for other debts that mention arnona. Every collector uses form 9 and the
  matcher finds a sender anywhere in the text, so the same failure held back L6's Bituach Leumi
  order. More excludes did not converge in L4-L6, so it was held back after round 1, not patched.
- **What is needed from you:** the matcher decision asked for under "L4 blocked" (senders and
  headings count only on the letter's top lines). With it, this entry and L6's garnishment entries
  are likely to work as drafted.

- **Update 2026-12-13:** `arnona_garnishment_order` returned to the catalog under the owner's header rule (see "Letters: owner
  decision 2026-12-13 applied"); its test letters are back in `tests/letters/fixtures/letters.ts`.

## L5-L7 re-review: the kept entries held back too

- A reviewer pass on the committed catalog after the L5-L7 hold-backs found that the three entries
  kept from L5 and L6 now confidently took letters that used to tie with their held-back siblings:
  `civil_claim_filed` took small-claims summonses and judgments (wrong defense deadline);
  `bank_aggravated_restriction_notice` took a Bank of Israel answer to the reader's own query;
  `tax_work_grant_repayment_demand` took garnishment orders, offsets and claim receipts. All three
  had already had 3 review rounds, so they are held back as well (`docs/research/letters/drafts/l5`,
  `l6`; their test letters in `drafts/fixtures-kept-then-held.ts.txt`). L5, L6 and L7 add no letter
  type to the catalog.
- Older entries (`arnona_first_demand`, `arnona_demand_immediate`, `fines_center_demand` and the
  four `btl_*` debt entries) confidently took garnishment orders once the order entries were held
  back. Fixed by excluding garnishment-order and cancellation wording (form 9's title and its
  variants, "צו עקול" and "עקול" (spelled without the yod), "בידי צד שלישי", cancellation phrases;
  the bare heading "צו עיקול" is deliberately not excluded, because real demands warn of an order in
  those words; Execution Office names for the
  arnona and Fines Center entries). A demand that warns of an order in those words now matches
  nothing; that is recorded in each entry's notes.
- What unblocks the drafts is unchanged: real letters, or the top-lines matcher decision (see "L4
  blocked").

- **Update 2026-12-13:** the three entries are back in the catalog, and the garnishment-wording excludes
  added to the older entries in this section and the next were removed (the header rule replaces them).

## Letters: garnishment documents are matched as the bill or demand they cite (decided 2026-12-13; see below)

- **What:** no garnishment order or cancellation is in the catalog (every such entry is a held-back
  draft). A final review of the committed catalog showed that an order or cancellation citing an
  earlier bill, ticket or demand can be read as that bill or demand. Example: a city's order that
  cites the arnona bill, read as the bill with pay-by advice when the money is already frozen.
- **Done:** every entry whose sender can garnish (arnona, water, parking, traffic fines, Fines Center,
  the four Bituach Leumi debt entries) now excludes form 9's title and its variants, the usual order
  instructions ("הנכם מצווים", "מורה לעקל", "נא לעכב", "מעוקלים", ...), cancellation and release
  phrases and Execution Office names. The reviewer's 45 probe letters are test letters, and none
  gives a confident wrong answer. A real demand that warns of an order in those exact words now gets
  "not sure", which is recorded in each entry's notes.
- **What remains:** an order headed only "צו עיקול", worded with an instruction verb not on the list,
  can still be read as the letter it cites. The reviewer judged that a phrase list can't close this.
- **What is needed from you:** the matcher decision from "L4 blocked" (a sender and title count only
  on the letter's top lines). With it, an order's own heading decides the match, the garnishment
  drafts in `docs/research/letters/drafts/` can return, and most of these exclusions can go.
  Until then, consider this before merging `auto/letters-1` to `master`.

- **Update (seizure rule, a partial stopgap):** the 14 bill, demand, ticket and decision entries whose
  sender can garnish exclude a list of whole-word forms of the root ע-ק-ל (עיקול, לעקל, עוקל,
  מעוקלים, ...). Real demands, reminders and decisions that warn of a seizure now get "not sure" (8 test
  letters marked "seizure rule"), a large recall loss on the main debt entries.
- **It does not close the gap.** The last review (51 new fictional letters, 37 confident wrong single
  answers) showed:
  - other inflections and prefixed forms (העיקולים, והעיקול, תעוקל, מעוקלת) and seizure worded
    without the root (הקפאת כספים, עיכוב כספים, תפיסת רכב, שעבוד, הליכי אכיפה) still match;
  - the cause is wider than garnishment: a heading counts anywhere in the text, so any letter that
    mentions a catalog title is read as that entry: a court claim or summons citing an arnona demand
    or a parking ticket, an appeals committee decision, a reply rejecting a ticket cancellation, a
    police answer to an objection, a tax assessment citing Form 106, an IDF exemption mentioning
    tzav rishon, an Execution Office warning with Bituach Leumi as creditor;
  - three more entries from garnishing senders (`arnona_objection_answer`,
    `arnona_oleh_discount_decision`, `btl_benefit_claim_decision`) have no seizure rule.
- **So the committed letter catalog (25 types from L1-L3) gives confident wrong answers on letters
  that quote a catalog title.** Exclusion lists don't converge (every review round since L4 found new
  wording). **Do not merge `auto/letters-1` to `master` without deciding this.**
- **Options for you:** (a) the top-lines matcher change ("L4 blocked"): senders and headings count only
  on the letter's first lines; (b) show letter matches only as "possible types" for the reader to
  confirm, never as one confident answer; (c) hide "Explain a letter" until real letters are tested.
  Each is a product decision, so I have not made it.

## Letters: owner decision 2026-12-13 applied (header rule, candidates, flag): blocked after 3 review rounds

- **Decision:** (a) senders and titles count only in the letter's header; (b) never one settled
  answer, at most 3 candidates and "None of these", the reader picks first; (c) "Explain a letter"
  only with `?letters=1` until the owner says otherwise. Applied on `auto/letters-1`.
- **Header (`src/letters/header.ts`), my reading of "the first lines and the subject line":** the
  top lines run from the first line to the first line that reads as running text, at most 10 lines,
  ending at the subject line ("הנדון", or "בנדון:" with a colon, among those lines or right after
  the greeting that ends them; a subject word further down is prose). A title counts only where a
  header line, or a part of one after " - ", "|", ":" or the subject word, starts, after at most 3
  openers such as "הודעה על" or "זימון": a title quoted mid-sentence never counts. Running text is: a greeting ("שלום רב", "א.ג.נ."); 3+ words ending in
  a period (a recipient or party line of up to 10 words may end in one); 6+ words ending in a comma;
  more than 20 words; 3+ words ending in a colon (a list follows); or the first of two lines that run on into each other (6+ words each, no
  closing punctuation or digits, the second not a party, "field: value" or catalog-title line), as
  OCR and text copied from a PDF break a paragraph. Plus the subject line ("הנדון", "בנדון", ...)
  A sender's name doesn't count on recipient or party lines ("לכבוד", "לידי", "העתק"; "אל",
  "הזוכה", "החייב", "המחזיק", ... only with a colon, so "אל תשלם" is a sentence), except for court papers, which are addressed to the court. Text
  pasted as one line: its first 15 words and the 12 after the subject word. These are heuristics
  tested only on fictional letters: **please test them on real letters**.
- **Body mentions:** a title only in the body makes no match. Another type's title (two or more
  words) in the body lowers a good fit to a possible fit and is listed to the reader ("Also mentions
  another letter"). An entry's excluded phrase rules it out when it is in the header; in the body it
  makes the match weak: still offered as a candidate, never the lead. So a body mention never hides
  the reader's letter from the candidates.
- **Screen:** after "Explain this letter" the reader sees "This looks like: X" (only when one
  candidate is a good fit: sender, title and another detail of that type, and nothing else is as
  good) or "It could be one of these" (review round 2: a possible fit never leads), up to 3 candidates with what fit,
  "This is my letter" buttons, "None of these" and the full list. The explanation and the "Add to
  my checklist" deadline form show only after a pick.
- **Flag:** without `?letters=1` there is no button, `#letter` opens nothing, the About page leaves
  the letter section out, and saved letters are not shown (they stay stored).
- **Stopgaps removed:** the seizure-word rule (508af2e) and the garnishment-order, cancellation and
  Execution Office excludes added to 14 older entries during the hold-backs (L6 to the final
  re-review) are gone; those entries are back to their L5 markers plus the changes below.
- **Returned:** the 20 entries held back for matching in L4-L7 (`docs/research/letters/drafts/l4`
  to `l7`), with their test letters: 45 letter types, all unverified. Still held back:
  `btl_contributions_booklet`, `moia_sal_klita_stopped_abroad`, `customs_parcel_tax_notice` (markers
  or the letter itself not from an official source, unchanged), and the rows with no official marker
  (L6, L7).
- **Marker changes with the header rule:** `water_disconnection_decision` (Form 8 has no heading:
  the caption s. 120(d) requires is the heading, the decision phrases are required anywhere);
  `bank_returned_checks_warning` (the regulations' name "התראה" is the heading, the reg. 7(a)
  statement is required anywhere); new excludes on `income_tax_assessment_notice` (real-estate tax
  spellings, objection decisions, lawyers' and accountants' letters), `arnona_garnishment_order`
  (other cancellation spellings, other city debts, other collectors), `civil_claim_filed` (a small
  claim on a Magistrate's letterhead), `municipal_parking_ticket` (the city's answer to a
  cancellation request), the four Bituach Leumi debt entries and the two arnona demands (a
  lawyer's letter for the collector), `arnona_oleh_discount_decision` (seizure words: a garnishment
  of the discount refund); `btl_debt_reminder` needs a debt word, not just "contributions", and
  rules out "there is no debt" wording.
- **Review round 2 (2026-12-13):** 17 wrong leads in a new batch of 54 letters (titles quoted
  mid-sentence, "לנדון"/"בנדון זה" in the body, "אל תשלם" read as a recipient line, a list under a
  colon line, a greeting in one long pasted line). Fixed by the title-start, subject and colon
  rules above, and by leading only with a good fit. After the fixes, on the screen's lead: the new
  54 give 48 right, 0 wrong, 6 no lead; round 1's 54 give 31 right, 0 wrong, 23 no lead (listed as
  candidates); the owner's 51 give 0 wrong; older sets give 2 already-known cases (below).
- **Known gaps (fictional test letters):** a title quoted mid-line in letterhead OCR ("עיריית בדיקה
  אגף הגבייה הודעת תשלום ...") is not found, so that letter gets no candidate. A letter whose own title contains another type's title
  can still lead with that type: a work grant decision titled "... - דרישה להחזר" leads with the
  repayment demand; a city's form-9 order for a non-arnona debt that names arnona (even "not
  arnona") leads with the arnona garnishment order. A wrapped paragraph whose second line is short,
  or has digits, is not caught, so a title it cites can still count. The reader confirms the type,
  and the card names what fit. **Recall losses** ("We couldn't tell" or only a weak candidate, with
  the full list to choose from): a Bituach Leumi decision whose only marker ("פקיד התביעות") is in
  the body; a bank's notice quoting a garnishment order; a title and a sentence on one line; a
  letterhead line ending in a period; more than 10 letterhead lines without a subject line; a long
  pasted line whose first 15 words are letterhead; OCR noise in the subject word; a letter whose
  body has one of its type's excluded phrases (for example a bill that says a demand will follow);
  seizure letters without the form's title (for example just "צו עיקול").
- **Needed from you:** test with real (redacted) letters at `?letters=1`, then say when the flag
  can go.
- **Review round 3 and status (2026-12-13):** round 3 found 5 wrong good-fit leads in 23 new
  letters: "אל עיריית ..." (a letter sent to the city) read as from the city; subject lines that
  refer back ("בנדון: מכתב דרישה ששלחנו בעבר, החוב שולם"); "על מכתב דרישה ..." read as a title
  behind the opener "על"; a title after " - " on a "לכבוד" line. Fixed after the round: "אל" before
  an addressee word is a recipient line; a title part with a word that refers back (ששלחנו,
  שנשלחה, שקיבלת, בוטל(ה), בטעות, שולם, ...) is not a title; "על", "בדבר" and "בעניין" count only
  after "הודעה"/"הודעת"; a party line's first part is never a title; a date before a title is
  skipped. With those fixes all four probe sets (the owner's 51; 54, 54 and 23 review letters, now
  test fixtures) give 0 wrong leads, apart from W9 below. These fixes had no fourth review: CLAUDE.md
  allows 3 rounds, so the item is `[blocked]`.
  Also known: most plain catalog letters without a supporting phrase (a possible fit) get no lead
  and are listed as candidates; letterheads of two long lines with no digits are still read as a
  wrapped paragraph (no candidate); a letter quoted as "הנך מוזמן לחקירת יכולת" has no heading for
  that wording.
- **Needed from you (item 26a):** test at `?letters=1` with real letters; then either accept the
  round-3 fixes, or ask for a fourth review round.
