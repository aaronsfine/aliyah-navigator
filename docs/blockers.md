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

### C4: professions coverage map (`docs/coverage/professions.md`)

- **Status:** `[blocked]` in the backlog: the map is committed, but its first criterion (every
  profession from official lists) needs the owner's browser read.
- **What:** the map lists 21 professions from three sources. It is not complete: no readable
  official page lists every licensed profession.
- **Tried:** the Ministry of Aliyah's procedure 6.116 appendix 2 (read), its regulated-professions
  page (403 to fetches, no archive copy; read in a browser in C1.3, so only its profession names are
  known), the Ministry of Health's health-professions pages and the Registration and Licensing
  Administration's page (403, no archive copy), Kol Zchut (examples only).
- **Needed from the owner:**
  1. Read <https://www.gov.il/he/pages/regulated_professions> (the map's L2; the FAQ form
     <https://www.gov.il/he/Departments/faq/regulated_professions> should be the same list) in a browser (or save it
     as a file) so the list can be completed, and the Ministry of Health and Registration and
     Licensing Administration lists if possible.
  2. Approve or change the score weights (0.40 common among olim, 0.35 cost of a mistake, 0.25
     how often asked) and the 1-5 judgments.
  3. Approve or change the first batch of 10, and the budget (estimated 2.1M to 5.7M tokens).
  4. Professions with no option of their own (technicians, electricians, investment advisers,
     real-estate brokers, tax advisers) would add `regulated_profession` options: yes or no.
  5. Whether verification passes for the eight professions that already have draft tasks come
     before or after the batch.

## Blocked items

None.

## Resolved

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
