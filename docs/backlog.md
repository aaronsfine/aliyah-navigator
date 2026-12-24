# Backlog

Work top to bottom on branch `auto/run-4` (run 1, items 1-6, is on `auto/run-1`; run 2, items
7-8, on `auto/run-2`; run 3, items 9-10, on `auto/run-3`). Each item follows the loop in CLAUDE.md ("Unattended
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

3. [x] **A1: accessibility** (finished by A1.1)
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

## Run 2 (owner decisions of 2026-12-10)

7. [x] **A1.1: focus after a change that empties a section** (A1's blocker; owner: apply the
   suggested fix; no dark theme)
   - Before re-rendering, record the section after the step's section. When the step's section
     is gone, focus that next section's heading (`h2` with `tabindex="-1"` and a visible focus
     ring) with preventScroll; only if there is none, the previous section's heading, then the
     `h1`.
   - ui-smoke keyboard checks: marking done the only step in a section; unchecking the last
     step in an open Done list; "Mark all". Focus lands on the expected heading, the page does
     not jump, and the next Tab goes forward from there.
   - A1's other criteria stay met (axe, keyboard flow, contrast). Drop the dark-mode axe pass,
     since there is no dark theme; keep the light-mode checks.
   - Mark A1 done in this file when A1.1 is done, and move A1 to resolved in `docs/blockers.md`.

8. [x] **C3: kindergarten teachers and English-teacher rules (research and draft only)**
   (owner: cover kindergarten / early-childhood teachers and the English-teacher rules; leave
   special education out)
   - Same criteria as C2: sources under CLAUDE.md's rules, research notes in
     `docs/research/teacher-licensing.md` (or a new file) committed when done, `docs/sources.md`,
     `npm run check-links`, drafts `unverified` with sources and notes, conflicts in
     `docs/content-conflicts.md`, no TODO in reader text, `docs/content-inventory.md` updated.
   - Kindergarten / early childhood: if the sources show a different license route, propose how
     `regulated_profession` should tell the two apart (a new option or a follow-up question) and
     build it only if it is a small, backward-compatible change (stored answers with `teacher`
     still parse); otherwise draft the content under the existing `teacher` option and put the
     question split in `docs/blockers.md`.
   - English teachers: the Director-General's circular on English-teaching licenses and any
     subject-specific rule it sets, as steps or notes on the teaching-license task.
   - Special education stays out; say so in the research notes.

## Run 3 (owner request of 2026-12-10)

9. [x] **P2: teacher persona**
   - A persona `personas/teacher_english_2023.json`: an English teacher, arrived 2023, degree from
     the US.
   - `npm run ui-personas` opens it at both sizes and fails unless the teaching-license notes are
     shown (persona field `expect_text`).
   - Snapshot tests of every repository persona's checklist, with the teacher persona's notes
     checked in the rendered text.

10. [x] **C4: professions coverage map (no research)**
   - `docs/coverage/professions.md`: every regulated profession in Israel from official lists,
     with the licensing body, our current coverage (none / partial / full) and a priority score
     (how common among olim, how costly mistakes are, how often people ask), with the scoring
     method and its inputs stated.
   - The lists come from fetched official pages under CLAUDE.md's source rules; the score inputs
     that are judgment, not fact, are labeled as such.
   - Propose the first batch of 10 for a research workflow, with an estimated token cost and how
     it was estimated.
   - Owner decisions (scoring weights, batch, budget) go to `docs/blockers.md`.

## Run 4 (owner decisions of 2026-12-10)

11. [x] **T2: teacher translation rule (owner decision)**
   - The Ministry of Education's 2026-27 page wins: employment certificates must be in Hebrew;
     degree and teaching documents need a Hebrew translation signed by an Israeli notary; the
     Ministry of Aliyah offers free translation help.
   - One source note: NBN and a January 2025 Knesset remark differ, ending "We follow the Ministry
     of Education's current page." The conflict note is resolved with `rule: owner_decision`.
   - Remove the "ask before paying" wording from `work_teacher_seniority_recognition`,
     `work_teaching_license` and `doc_teaching_certificate_and_transcript`.
   - Seniority step: originals or certified copies, and the principal's signature.
   - Remove the duplicate seniority note from `work_teaching_license`.

12. [x] **C4b: complete the professions map** from the owner's browser read of the Ministry of
   Aliyah's regulated-professions page (2026-12-10, page updated 2026-10-19), recorded like the
   gov-il-pass files. Then mark C4 done.

13. [x] **Q1: the full profession list in the questionnaire**
   - Replace `regulated_profession`'s options with the map's full list, grouped by licensing body,
     with a search box (keyboard and screen-reader usable; ui-smoke and axe cover it).
   - Every answer with no task of its own gets the general licensing and document-refund steps.
   - Stored answers with the old values keep working (no answer silently dropped).
   - Weights stay as they are (owner).

14. [x] **V1: verification passes on the eight professions with draft tasks** (physicians,
   teachers, nurses, lawyers, CPAs, engineers and architects, psychologists, social workers):
   raise each fact to `source_checked` where the sources allow under CLAUDE.md's rules; record what
   is still missing.

15. [x] **R1: research batch A**: dentists, pharmacists, physiotherapists, occupational
   therapists, speech therapists (research and draft, as C2). **Report the token cost after R1 and
   stop before R2.**

16. [x] **R2: research batch B**: insurance and pension agents, real-estate brokers, tax advisers,
   investment advisers, dietitians.


17. [x] **D1: owner decisions of 2026-12-10** (done before R2, on `auto/run-4`): suggested windows may be
   `source_checked` (deadlines still need sources); fees shown "as of [date]"; WORK-24 by law,
   then newer; lawyers follow the Bar regulations' wording; sports coaches and instructors;
   "Hypnotist", "Clinical geneticist"; paramedics answer `nurse`.

18. [x] **G1: full coverage map** (owner, 2026-12-11): build `docs/coverage/topics.md` from three
   independent tables of contents: the Ministry of Aliyah's 2023 Hebrew guide (already read,
   `docs/research/gov-il-pass-3.md`), NBN's aliyah checklists and life-in-Israel sections, and
   Kol Zchut's pages for olim. List every topic with the sources that cover it, our coverage (none,
   partial, full) and a priority score (how many olim it affects, how costly a mistake is, how often
   people ask). Group by life area (kids, students, self-employed, retirees, personal status,
   housing, health, US tax, ...). No research yet: build the map, and propose the first three
   content batches with token estimates. Owner decisions go to `docs/blockers.md`.

19. [x] **H1: content batch, everyone's first months** (owner, 2026-12-12; `docs/coverage/topics.md`):
   research and unverified drafts for renting an apartment; the Bituach Leumi account, updating
   details and reporting travel abroad; emergency numbers and hotlines in other languages;
   reporting cash carried into or out of Israel; the oleh discount on health-fund charges. Like R1
   and R2: notes in `docs/research/h1/`, drafts, checks, reviewer, owner questions in
   `docs/blockers.md`; report the token cost.

20. [x] **PRE1: one "before you make aliyah" step** (owner, 2026-12-12): apply through NBN or the
   Jewish Agency, plus the document list, reusing the existing documents. Light: link to their
   process, don't duplicate it.

21. [x] **W1: "Whenever it applies" steps** (owner, 2026-12-12): a step kind with no date
   (`timing.anchor: whenever` with a `trigger`), in its own section "Whenever it applies", always
   available, never passed or overdue. Convert `housing_rental_lease_check` and
   `btl_report_stay_abroad`. Tests. On `auto/run-6`.

22. [x] **U1: the new checklist UI** (owner, 2026-12-12): "Next up" home, compact full list,
   details view, design tokens, the disclosure bug fix, persona screenshots in `docs/ui/`. Add the
   "Whenever it applies" section to the full list and as a single line on the home screen. Branch
   `auto/ui-1` from `auto/run-6` (owner: so it includes H1, PRE1 and W1).

23. [x] **L0: letters scope and catalog map** (owner, 2026-12-12; "Explain this letter", branch
   `auto/letters-1` from `auto/ui-1` once U1 is pushed): agencies olim get letters from and their
   common letter types with a priority score in `docs/coverage/letters.md`; the content schema
   (`content/letters/*.yaml`: sender, type, identifying markers, meaning, action, deadline rule and
   what it counts from, consequences, how to respond or appeal, contacts, sources); validator and
   tests. Decisions provisional in `docs/blockers.md`. The explanation always comes from the
   curated, sourced catalog, never generated text; nothing leaves the device.

24. [x] **L-test: matcher test scaffolding**: synthetic, clearly fictional letter texts (made-up
   names, invalid-format ID numbers, "TEST" in the header) as test fixtures only; each matches
   exactly one catalog entry; near-misses that must not match.

25. [blocked] **L1, L2, ...: letter research batches**: down the catalog by priority, 8-10 letter types
   per batch, unverified drafts. Markers from official sources or official sample forms; deadlines
   and appeal periods from law or an official page. Commit and push after each batch; token cost
   per batch in `docs/progress.md`.
   All seven planned batches (L1-L7, `docs/coverage/letters.md`) were researched and reviewed.
   After the owner's decision of 2026-12-13 (header rule, candidates, flag: item 26a) the 20 L4-L7
   entries held back for matching are back: 45 letter types in the catalog. Still blocked: the rows
   with no official marker (L6, L7) and the three drafts whose markers are on Kol Zchut only (L1,
   L2); they need real letters or official samples (`docs/blockers.md`).

26. [x] **L-app: the letter explainer screen** (after L1 and L2): from the home screen; photo or
   pasted text; OCR on the device (tesseract.js, Hebrew model bundled, no network); matcher;
   explanation card in the new UI style; "Add to my checklist" with the deadline from a letter date
   the user confirms; a clear privacy line; what matched and how confident; pick another type or
   "none of these". ui-personas and accessibility at 390 and 1280.

26a. [blocked] **Letters: owner decision of 2026-12-13** ("Letters: garnishment documents ..." in
   `docs/blockers.md`): (a) senders and titles count only in the header (top lines and subject
   line); body mentions don't match and lower a close fit; (b) never one settled answer: up to 3
   candidates and "None of these", the reader picks before the explanation and deadline show;
   (c) "Explain a letter" only with `?letters=1` until the owner says otherwise. Rerun the review
   with the 51 problem letters plus new ones, drop the seizure-word stopgap, return the held-back
   drafts that pass.

27. [x] **H2: content batch, work and money** (owner-approved; after H1): see
   `docs/coverage/topics.md`.

28. [x] **H3: content batch, family and personal status** (owner-approved; after H2): see
   `docs/coverage/topics.md`.

29. [x] **U2: UI fixes from the owner's review of `docs/ui`** (owner, 2026-12-13):
   1. Next up shows the NBN step (due in 52 days) while Coming up lists "Plan your lift" due 31 Dec,
      which is sooner. Next up must be the not-done step with the earliest deadline, Essential
      breaking ties. If the current rule is deliberate, explain it in the report instead.
   2. The progress ring says 0/55 and the button says "All 57 steps"; with 2 "Whenever it applies"
      steps and 3 not yet scheduled, 52 would be expected. Make the counts consistent, and make the
      progress label say what it counts.
   3. Move "Clear my data" out of the top action row into the "Your privacy" card.
   4. On mobile, clamp the Next up description to 3 lines with the rest behind Details. Keep the
      Bring list.
   5. At 1100px and wider, two columns: Next up and Coming up on the left; the No rush, Whenever it
      applies and Not yet scheduled cards on the right.
   6. First week lists "Bring medications" and "Prepare source-of-funds documents", whose windows
      close on arrival day. They belong in "Before you arrive". Fix the grouping rule (`phaseOf` in
      `src/engine/schedule.ts`) so any step due on or before arrival day is "Before you arrive", not
      just these two steps, and add a test for it.
   7. `docs/learning/mcp.md` section 10: Claude Desktop (Microsoft Store install) now reads
      `%LOCALAPPDATA%\Claude-Data\<package id>\claude_desktop_config.json` (the same file as its
      `preferences`), not the old `%LOCALAPPDATA%\Packages\<package id>\LocalCache\Roaming\Claude\`.
      Update the setup steps to match, and add to troubleshooting: check
      `%LOCALAPPDATA%\Claude\Logs\main.log` for `[user-data-move]` to see which folder Desktop uses.
   Re-capture the `docs/ui` screenshots (`npm run ui-screenshots`) after the change.

## Run 8 (owner decisions of 2026-12-13)

30. [x] **N1: the "Take a number" landing page** (owner, 2026-12-13; was blocked in run 7 for lack of
   a definition). Design: `docs/specs/n1-take-a-number.html` (an HTML mockup: layout, copy, fonts,
   colors).
   - The start screen for first-time visitors (no saved answers). Returning visitors go straight to
     Next up, with a "Start over" path still available.
   - "Take a number" starts the questionnaire. "See an example checklist" opens the family persona
     read-only, without saving anything.
   - Every number on it is real and computed from content at build time (sources-checked count,
     steps count, "Now serving", ...). No made-up figures; a number that can't be computed honestly
     is dropped.
   - Fonts bundled locally, no outside requests. Keep the disclaimer and the privacy line. Passes
     ui-smoke, ui-personas and axe at 390 and 1280.

31. [x] **D2: owner decisions of 2026-12-13 (H2/H3)**: apply the decisions recorded under "Owner
   decisions, 2026-12-13, H2/H3/N1" in `docs/blockers.md` (Resolved): new optional questions
   (`multiple_income_sources`, `employer_location`, `expecting_baby`, `other_citizenships`,
   marriage plans, `has_disability`), "planning to be self-employed", `child_special_needs` help
   text and the disabled-child step, yearly recurrence in the engine (US return and FBAR, the
   self-employed return) with tests, amounts "as of [date]" with official links, USTAX-1
   `law_wins`, the same-sex marriage line, TC-1 source note, the vaccination-record wording, the
   age-5 line, the rabbinical courts' link. Revacha (H3 #10) is a later item.

33. [ ] **Own domain, before any public launch** (owner, 2026-12-24): the site moves from the shared
   `github.io` address to a domain of its own before it is shared widely. On the shared address every
   Pages site of the same owner can read this site's saved answers (they are in the same localStorage).
   - Before the move: decide what happens to answers saved at the old address (localStorage doesn't
     move with the site), and what the old address shows.
   - Needs from the owner: the domain. Don't launch publicly until this is done.

32. [blocked] **Revacha (H3 #10, owner 2026-12-13):** a separate step on recognizing a disability before
   aliyah (Revacha, Ministry of Welfare), once the Hebrew Ministry of Welfare page on gov.il has been
   read (it needs a browser read: gov.il returns 403 to automated fetches). Not started.
