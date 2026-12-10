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
