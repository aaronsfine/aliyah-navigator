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

### V1: timing windows that no source gives (owner decision)

- **Item:** V1 (verification passes on the eight professions).
- **What blocks `source_checked`:** none of the nine licensing tasks can reach it, partly because
  their timing windows (e.g. -365 to 365 days from arrival, or 0 to 365) are our own placement.
  No source gives a time for opening a licensing file, and timing is a hard fact under the rules.
- **What was tried:** every licensing source the passes could read (laws and regulations on
  Wikisource, ministry PDFs, NBN, Kol Zchut). Notes per profession in `docs/research/verification/`.
- **What is needed:** a decision on how to treat a placement window that no source gives (for
  example, allow it when the task has no deadline and the note says it is a suggestion), or leave
  these tasks unverified.

### V1: lawyers, 10 years counted from aliyah (owner decision)

- The Bar Association Law counts the 10 years for the foreign-law route from aliyah; the app
  anchors the step on the arrival date. These are the same for most olim but not for people who
  changed status in Israel. Decide whether to keep the arrival anchor with a note, or leave it
  open (it is an open note on `work_license_lawyer`).

### R1: owner decisions from the health-licensing drafts

The five R1 drafts (`work_license_dentist`, `_pharmacist`, `_physiotherapist`,
`_occupational_therapist`, `_speech_therapist`) are unverified; notes in `docs/research/r1/`.
Decisions that would change them:
- **Fees.** The amounts (e.g. exam NIS 422, application NIS 417; dentists' exams NIS 414/848;
  pharmacists' license NIS 520) rest on the Health Fees Regulations only and change every 1 March.
  Shown now for dentists, pharmacists, physiotherapists and speech therapists; the OT draft leaves
  them out. Show them everywhere (with the March update said), or nowhere?
- **WORK-23 (pharmacists):** accept the Jerusalem licensing division as "where", though the
  Pharmacists Regulations still name the district physician?
- **WORK-24 (physiotherapists and occupational therapists):** the 7-day (procedure) or 14-day (regulations) deadline to ask to
  see a failed exam. The step shows 7 days, per the deadline rule.
- **Pharmacists' minimum age 21** is in the regulations only; it is left out of the reader text.
- **NBN-only steps** (an Israeli lawyer signs the tourist affidavit; extra exam time for olim
  within 7 years; no online degrees; dentists' permanent license after a year on a temporary one):
  shown now with NBN named. Keep them?
- **Schools:** the Ministry of Education has separate rules for therapists who work in schools
  (courses, subsidized hours). A separate task, or leave it out?
- The timing window (-365 to 365 days) is our placement, as in V1.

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
