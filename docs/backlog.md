# Backlog

Work top to bottom on branch `auto/run-1`. Each item follows the loop in CLAUDE.md ("Unattended
runs"). Mark an item `[x]` only when every done criterion holds and its commit is pushed. A
blocked item gets `[blocked]` and an entry in `docs/blockers.md`; move on to the next one.

Every item also has these done criteria: `npm test`, `npm run typecheck`, `npm run validate`
and `npm run ui-smoke` pass; the reviewer reports no high-severity problem; the branch is pushed.

## Items

1. [x] **P1: persona UI checks** (proposed; first because the reviewer uses it)
   - `npm run ui-personas` builds the app, seeds each `personas/*.json` answer set (through the
     questionnaire or stored state that `parseState` accepts), and opens the checklist in
     headless Chromium at 390x844 and 1280x900 with a fixed clock.
   - For each persona and width it fails on: horizontal overflow, a page error, a request to
     another origin, `TODO` or an internal id (task, item or question id, schema field name) in
     the page text, or an empty checklist.
   - It prints one `ok`/`FAIL` line per persona and width, and exits non-zero on any failure.
   - Documented in CLAUDE.md's Commands section.

2. [x] **T1: test coverage**
   - A pairwise persona matrix: 40 to 60 answer sets generated so that every pair of values of
     any two questions appears in at least one set (unknown/skipped counts as a value). The
     generator and its output are committed; a test checks the pairwise coverage holds.
   - A snapshot per matrix persona (sections, item ids, statuses, phases) against the real
     `content/`, with a fixed `today`. Snapshots are read through once and committed; the
     commit message says they were reviewed.
   - `fast-check` added as a dev dependency. Property tests run at least 5,000 random answer
     sets (and random `today` values around the arrival date) and check:
     - nothing whose window has passed is in "To do now";
     - no army draft obligation is shown for a person at or above the age where the content's
       own rule stops it (22+ as given; the test reads the threshold from the content rule, and
       if content and 22 disagree that goes in `docs/blockers.md`, not into the test);
     - no exemption or benefit step is shown outside its arrival-date window as the content
       defines it;
     - every shown step has at least one source;
     - no `TODO` and no internal tags (ids, `task@year`, schema field names,
       `notes_for_review` issue text) in the rendered output;
     - every Essential step is placed in exactly one section;
     - an item is "might apply" only when at least one answer it depends on is unknown.
   - A property failure found along the way is fixed (or, if fixing needs a content decision,
     logged in `docs/blockers.md` and the property marked `.skip` with a link to the entry).
   - `npm test` stays under two minutes on this machine.

3. [blocked] **A1: accessibility**
   - `@axe-core/playwright` (or `axe-core` injected) runs in `npm run ui-smoke` on the
     questionnaire, the checklist, an opened step with Source notes, and the About page, at both
     widths; any violation fails the run.
   - A keyboard-only flow in ui-smoke: answer every question, open a step, mark it done, open
     Source notes, and use "Clear my data", with only Tab, Shift+Tab, Enter, Space and arrows;
     every focused element shows a visible focus indicator.
   - Focus order follows reading order; after each screen change focus moves to the new
     screen's heading.
   - Text and UI contrast meet WCAG 2.2 AA in light and dark mode (checked by axe, plus a check
     of focus rings and the verification label).
   - Everything that fails is fixed, not skipped.

4. [x] **C2: teacher licensing (research and draft only)**
   - Sources gathered under CLAUDE.md's rules (Hebrew official pages first, then Kol Zchut, then
     others; fetch ladder; no getting around bot protection). Paraphrased notes in
     `docs/research/teacher-licensing.md`, committed as soon as the research is done.
   - Sources added to `docs/sources.md`; dead links logged there; `npm run check-links` run.
   - Draft tasks/documents in `content/` with `verification: unverified`, every fact with its
     `sources`, every gap or conflict in `notes_for_review` (and `docs/content-conflicts.md`),
     no TODO in reader text.
   - Anything that needs an owner decision (scope, which professions or levels, how it ties to
     `regulated_profession`) goes in `docs/blockers.md`, and the draft leaves it out.
   - `docs/content-inventory.md` lists the new items.

5. [x] **S1: staleness report** (proposed)
   - `npm run staleness` lists every source by date fetched and page last-updated date, oldest
     first, and flags sources fetched more than 6 months ago, sources with no last-updated date,
     and `source_checked` items that rest on a flagged source.
   - Output to the terminal and `docs/staleness.md`; unit tests on a synthetic fixture.
   - No content changes in this item.

6. [x] **L1: link sweep** (proposed)
   - Run `npm run check-links`. For each dead or blocked source, find a working page under the
     source rules (same publisher's new URL, Hebrew page, or archive snapshot within 12 months)
     and update the source; log each dead link in `docs/sources.md`.
   - An item whose fact no longer has a working source drops to `unverified` with a note.
   - Where no replacement exists, log it in `docs/blockers.md`.
   - `docs/link-check.json` shows no dead link still in use.
