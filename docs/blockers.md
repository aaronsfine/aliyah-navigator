# Blockers and questions for the owner

Items that could not be finished during an unattended run, and questions that need the owner's
decision. Each entry: the item, what blocks it, what was tried, what is needed.

## Open questions (not blocking)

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

### H1 decisions still open (`docs/research/h1/`)

- **One-time windows for repeating steps:** `btl_report_stay_abroad` applies before every long trip
  and `housing_rental_lease_check` before every lease, but the engine gives each one window
  (0-365 and 0-60 days from arrival), after which it reads as passed. Both now say in visible text
  that they apply every time. Is that enough, or should the engine get repeating steps?
- **Oleh exemption while abroad:** no source says whether the first-year exemption from Bituach
  Leumi contributions continues while an oleh is abroad. The stay-abroad task is worded for after
  the exemption ends. Ask Bituach Leumi, or leave as is?
- **Ezrach oleh and katin chozer, co-payment discount:** the Ministry of Health's circular defines
  an oleh by the oleh visa or Teudat Oleh; they are told to ask their fund. Keep?
- **Older olim in the co-payment ceiling:** the circular gives the same halved ceiling to a family
  with a member over retirement age; no source says whether the two combine. Nothing is said. OK?
- **Allenby crossing (CUSTOMS-7):** Kol Zchut's 2,000 Jordanian dinars is shown only as a source
  note, with "ask customs at Allenby". The gov.il Allenby page (in `docs/gov-il-pages.md`) would
  settle it.
- **Waiting-period exemption list:** Bituach Leumi lists olim among those exempt from the health
  waiting period after time abroad; the law seems to cover only time before aliyah. Not shown.
- **Ordering:** link the arnona, electricity and water tasks to the lease check (`requires`)?
- **Category:** `emergency_numbers_and_alerts` is filed under health because the schema has no
  general category. Add one (e.g. "everyday")?

## Blocked items

None.

## Resolved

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
