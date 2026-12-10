# Blockers and questions for the owner

Items that could not be finished during an unattended run, and questions that need the owner's
decision. Each entry: the item, what blocks it, what was tried, what is needed.

## Open questions (not blocking)

### A1: should the site have a dark theme?

- **What:** the app has no dark theme. With the system set to dark mode, the page still shows its
  light colors. A1's contrast checks (axe and the direct label checks in `npm run ui-smoke`) run
  in both modes and pass, but in dark mode they check the same light page.
- **Tried:** nothing built: a dark theme is a design choice, not an accessibility fix.
- **Needed from the owner:** yes or no to a dark theme. If yes, the existing dark-mode checks in
  ui-smoke will cover it.

### C2: scope of teacher licensing (draft leaves these out)

- **What:** the C2 drafts (`work_teacher_seniority_recognition`,
  `doc_teaching_certificate_and_transcript`, additions to `work_teaching_license`) cover school
  teachers in general. The sources say nothing specific about kindergarten teachers or special
  education. The Ministry of Education page links a Director-General's circular on English-teaching
  licenses and mentions subject-specific supplements set by subject inspectors (not read).
- **Tried:** the 2026-27 Ministry of Education teachers page, Shivat Zion's article, a search for
  a Kol Zchut page (none found). The ministry's PDF outline is scanned images (unreadable here).
- **Needed from the owner:** (1) are kindergarten and special-education teachers in scope, and
  do they get their own steps? (2) should subject-specific rules (English teachers, subject
  supplements) be covered? (3) should the integration year and the Hebrew exemption be their own
  steps, or stay inside `work_teaching_license`? (4) `regulated_profession` has one `teacher`
  option: split it (for example kindergarten / school) only if (1) says so.

### L1: procedure 1.001 snapshot over 12 months old

- **What:** `moia_sal_klita` cites the Ministry of Aliyah's procedure 1.001 (eligibility period)
  through a web.archive.org snapshot from 2025-10-30. It was read on 2026-12-09, over 12 months
  after the snapshot, so it falls outside the archive rule.
- **Tried:** the archive's index (2026-12-10) has no newer copy; gov.il answers the checker with
  403 (bot protection, not worked around). The task is already `unverified`; an open note says so.
- **Needed from the owner:** re-read the live PDF
  (`https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/tkufa0100108.pdf`) in a
  browser, or decide to drop the source.

## Blocked items

### A1: accessibility: focus after a change that empties a section

- **Status:** `[blocked]` after 3 review rounds (CLAUDE.md, "Unattended runs"). Committed and safe:
  axe on a question, the checklist (also with Source notes open) and the About page at 390x844 and
  1280x900 in light and dark mode; the keyboard-only flow (every question type, opening a step,
  marking it done, Source notes, the Done list, Clear my data) with visible-focus, contrast and
  reading-order checks; focus kept in place after a step changes, with no page jump, when the
  step's section still exists. All four checks pass.
- **What blocks it:** the reviewer's round 3 high problem. When a change empties a step's whole
  section (marking the only step in a section done; unchecking the last step in an open Done
  list), the step and its neighbors are gone, so `keepFocus` in `web/main.ts` falls back to the
  page heading at the top. The page doesn't move, but the next Tab jumps to the top of a long
  page. Before A1 every in-place change lost focus this way, so this is not a regression, but
  it doesn't meet "focus order follows reading order".
- **Tried:** round 1 focused the step (page jumped to the closed Done list); round 2 used
  preventScroll and the next step (failed with the Done list open); round 3 kept focus within the
  step's own section (fails when that section disappears).
- **Suggested fix (needs another round, not a decision):** record the section that follows the
  step's section before re-rendering; when nothing is left in the old section, focus that next
  section's heading (an `h2` with `tabindex="-1"` and a visible ring) with preventScroll, and
  only then the `h1`. Add ui-smoke keyboard checks for the two cases above and for "Mark all".
