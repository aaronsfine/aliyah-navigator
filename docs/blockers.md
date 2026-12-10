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

### C4b: the sports entry on the regulated-professions page

- **What:** the Ministry of Aliyah's page (owner's browser read, 2026-12-10) shows a Ministry of
  Culture and Sport entry, shown in translation as "athletes"; the owner reads it as sports coaches and
  instructors and asked for the Hebrew to be checked. gov.il answers fetches with 403, so it could
  not be checked here. Procedure 6.116 appendix 2 (2023) writes "ספורטאים" (athletes) under the
  sports authority.
- **Needed from the owner:** the Hebrew name on the page, or a choice of label. The map shows both names;
  Q1 will use "Sports coach or instructor" until then.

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
- **C4: professions coverage map.** Owner (2026-12-10): the map was completed from the owner's
  browser read of the Ministry of Aliyah page (C4b, `docs/research/gov-il-pass-4.md`); weights
  kept; batches set (V1, R1, R2); the profession question gets the full list with a search box
  (Q1).
