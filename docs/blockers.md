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

### G1 decisions still open (`docs/coverage/topics.md`)

- **Before aliyah (score 9):** the map's highest-scoring uncovered topic is the aliyah application
  itself (documents, interview, approval, visa). The checklist already has some pre-move steps
  (shipment, car import). Should it cover the application, or start at the move?
- **Returning residents (score 7):** an earlier owner decision put them out of scope for v1
  (`content/questions/aliyah_basis.yaml`). All three sources list them. Revisit, and when?
- **"How often people ask":** there is no data on questions, so the score counts how many of the
  three tables of contents list a topic. Keep that proxy, or is there a better signal (NBN or
  ministry FAQ lists, hotline topics, community groups)?
- **Advice topics:** choosing a community, pilot trips, budgeting, preparing children. They score
  5 and are not steps with an office or a deadline. Leave them out of the checklist?
- **Batches:** H1 (everyone's first months), H2 (work and money), H3 (family and personal status),
  about 1.0M to 1.8M tokens each. Approve, reorder, or swap topics? Licensed professions continue
  separately from `docs/coverage/professions.md`.
- **The 2023 guide:** gov.il blocks fetches (Cloudflare) and there is no archive copy, so its
  table of contents was read from the owner's own download (the same copy as
  `gov-il-pass-3.md`). Fine to keep using that copy?

## Blocked items

None.

## Resolved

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
