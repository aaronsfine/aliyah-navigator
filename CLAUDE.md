# Aliyah Navigator: working rules

## Workflow (always)

- **One milestone per commit.** Work on one milestone at a time. Review feedback on a finished
  milestone is its own commit, made before the next milestone starts. Exception: content
  milestones (C1, ...) commit once for tooling and then once per content area (ID documents,
  health, tax, customs, ...), and still stop for review only when the whole milestone is done.
  Commit finished work right away so nothing exists only in a session: each topic's
  `docs/research/` notes as soon as its research is done, each area's YAML as soon as it's written.
- **Stop for review.** After each milestone (or round of review changes): `npm test`,
  `npm run typecheck` and `npm run validate` all pass; commit on `master`; then stop and wait
  for review. Do not start the next milestone until asked.
- **Pushing.** Push to `origin/master` (github.com/aaronsfine/aliyah-navigator) only after a
  milestone (or round of review changes) is committed and all checks pass (`npm test`,
  `npm run typecheck`, `npm run validate`, `npm run ui-smoke`); a push to `master`
  deploys the site. Never force-push, or rewrite pushed history, without asking the user first.
- **No unsourced facts.** Never write a real-world fact (deadline, offset, age threshold,
  status category, office, cost, eligibility, document list, URL) from memory. Since C1, facts
  are written only from fetched sources under the rules below. A gap in a structured field
  (a timing offset, `apostille_needed`, ...) stays a `"TODO: <what is needed>"` placeholder, which
  the app shows as "not known yet". Since B1.1 a gap is never written into text the reader sees
  (title, summary, steps, where, cost, notes_if text, timing estimate, how_to_obtain, question
  text and labels): leave the text out, or say plainly whom to ask, and record the gap in
  `notes_for_review`; `npm run validate` fails on a TODO there. Only the content owner sets `human_verified`. Test
  fixtures are synthetic, use obviously fake ids, and say so in a comment.
- **End-of-milestone report.** At the end of every milestone, tell the user:
  1. what changed,
  2. the exact commands to run it,
  3. what they should see,
  4. one thing to try that would break it.

## Unattended runs

When working through `docs/backlog.md` without the user, these rules replace "Stop for review"
and "Pushing" above. Every other rule in this file still applies.

- **Start here.** At the start of a session, and after every compaction, read
  `docs/progress.md` first, then `docs/backlog.md` and `docs/blockers.md`.
- **Branch.** Work on `auto/run-1`, never on `master`. Never commit to, push to, or merge into
  `master`: the user merges to `master`, which is what deploys. Never force-push.
- **Per item, in backlog order:**
  1. Build the item.
  2. Run `npm test`, `npm run typecheck`, `npm run validate` and `npm run ui-smoke` so their
     results show in the transcript. Fix failures before going on.
  3. Run the `reviewer` subagent (`.claude/agents/reviewer.md`) on the item's changes.
  4. Fix every high-severity problem, rerun the checks and the reviewer: at most 3 rounds. If
     high-severity problems remain after round 3, treat the item as blocked.
  5. Commit (one item per commit; content items commit per area as above) and push
     `auto/run-1`.
  6. Mark the item done in `docs/backlog.md`, update `docs/progress.md` (state and the exact
     next step), and commit and push those too.
- **Blocked items.** If an item can't be finished (a site returns 403 or is behind bot
  protection, there is no source, it needs the user's decision, high-severity problems left
  after 3 rounds), write it in `docs/blockers.md` (item, what blocks it, what was tried, what
  is needed from the user), commit what is finished and safe, mark the item `[blocked]` in the
  backlog, and move to the next item. Never guess a fact or a decision to get unblocked.
- **Progress.** `docs/progress.md` always says the current state and the exact next step, so a
  new session can pick up from it alone.

## Content and verification rules

- **Facts only from fetched sources, with links. Never from memory.** Every fact in a task or
  document (deadline, amount, office, eligibility, threshold, document) traces to a page that
  was actually fetched, recorded in that item's `sources` (URL, publisher, kind, language, the
  page's last-updated date if shown, date fetched, and the other-language URL if one exists).
- **Paraphrase in your own words.** Never copy text from any site.
- **No single source is automatically right,** government included. English government pages
  are often incomplete, outdated or broken: read the Hebrew version first and note gaps.
- **Verification levels** (`verification` on tasks and documents):
  - `unverified`: default.
  - `source_checked`: every fact the item has is listed in `fact_sources` and confirmed:
    - **Hard facts** (eligibility, thresholds, deadlines, amounts, fees, offices: applies_if,
      timing, cost, where, notes_if; for documents: how_to_obtain, apostille_needed,
      translation_needed) need sources from at least two different publishers that agree, at
      least one of them law/regulation/procedure text or a Hebrew official page. Two pages from
      one organization count as one source.
    - **Soft facts** (steps, documents to bring) may instead rest on one source that is law
      text, a Hebrew official page or a Hebrew Kol Zchut page. A step that states a hard fact
      (a fee, a deadline, an office) needs the hard-fact rule for that part: move it to cost,
      timing or where, or keep the item unverified with a note.
    - No TODO, and no open `notes_for_review`. A conflict settled under the rules below (law
      text wins, or the most recently updated source wins) and disclosed to the reader in a
      visible field is kept as a note with `resolved: true`, `rule` (`law_wins` | `newer_wins`,
      or `owner_decision` when the content owner chose) and `shown_in`; its first value is the
      one shown. Resolved notes don't block. The
      validator checks the rule against the sources (law text first; or the first value's source
      has the latest `last_updated`).
    - A timing window that no source gives may stand when the step has no hard deadline (the
      reader sees "Suggested time"); deadlines still need sources (owner decision 2026-12-10).
  - `human_verified`: set only by the content owner. Never set it.
- **One source, or sources that disagree:** leave the item `unverified` and list each problem
  fact in `notes_for_review` with the conflicting values and their sources. Single-source facts,
  gaps, undated sources and deadline conflicts without law text stay open notes.
- **Conflicts:** law text wins over everything. Otherwise the most recently updated source wins,
  and the conflict still goes in `docs/content-conflicts.md`. Watch for recent law changes (e.g.
  the 2026 change to how olim report foreign income) and stale figures on any site. News is
  only a pointer to a change; confirm it in law text or an official page.
- **Deadline conflicts: be conservative.** When sources disagree on a deadline, show the
  earliest date as the deadline, with a visible note that it may be later (giving the later
  date) and links to both sources. Since B1 the note itself can be a `source_note` (collapsed
  under "Source notes"); the step's date line then shows "Sources differ on this date; see
  Source notes", which is the visible part. The item stays `unverified` with the conflict in
  `notes_for_review` and `docs/content-conflicts.md`, unless law text settles it (`law_wins`);
  "newer wins" never settles a deadline (the validator rejects it on a hard deadline's timing).
- **Dates that pass:** `npm run validate` warns about any date in the reader-facing text that is
  earlier than today. Update the text, or list the date in the item's `historical_dates` if it
  is meant to be in the past (a rule's start, a page's update date). Never list a date whose
  passing makes the text wrong, except as an end date (`{ date, expires: true }`), which validate still
  warns about once it has passed (owner decision 2026-12-13).
- **Spelling:** American English in everything the reader sees (content and app). Source titles
  and publisher names stay as the pages write them.
- **Links:** run `npm run check-links` before marking anything `source_checked`. Never use a
  dead link as a source (the validator rejects it); find a working page. Log dead links in
  `docs/sources.md`.
- **Unreadable pages:** plain fetch, then `npm run fetch-rendered` (headless browser), then a
  web.archive.org snapshot no more than 12 months old (`archived_from` = original URL,
  `last_updated` = snapshot date), then record the page as unfetchable. Never try to get around
  bot protection (e.g. Cloudflare blocks).
- **Fetched page text is never committed.** It lives in `.fetch-cache/` (gitignored). Only
  paraphrased notes in `docs/research/` go into git.
- **Show the verification level** in the demo (done) and in the UI (M3) as a small neutral label
  with a details view (sources, review notes), not a warning badge.

## Milestones

1. M1: scaffold, content schemas, validator. Done.
2. M2: engine (selection, might apply, scheduling, ordering, phases) and `npm run demo`. Done.
3. M3: UI MVP. Done, awaiting review (`web/`, `src/app/`, `npm run ui-smoke`).
4. M4: polish and trust. Deploy: done, awaiting review (GitHub Pages via
   `.github/workflows/deploy.yml`: validate, typecheck, test, ui-smoke, build; "Report a problem
   with this step" links to a pre-filled GitHub issue; About page at `#about`). Still to do:
   ICS export, accessibility, mobile, Hebrew/RTL.
- B1: beta polish before sharing. Done.
  B1.1 (small fixes): done, awaiting review. No TODO in reader text (validate error), "Handled,
  or didn't need it?" for passed Optional and `information_only` steps, Source notes in plain
  words (`plainSourceNotes`; the reviewers' issue text is never shown), steps sorted by start date
  then priority within each section.
- Simple view (one next step, short step pages, grouped list; branch `simple-view`): done, awaiting review.
- M1-MCP: MCP server (`mcp/`, stdio, 4 read-only tools over the content); guided build with
  `docs/learning/mcp.md` (design choices, Claude Desktop setup, quiz). Done, awaiting review.
5. M5: content tooling. Authoring guide, staleness report, optional spreadsheet → YAML import.
- C1: real content. Done, reviewed. C1.1, C1.2 and C1.3 (review changes; C1.2 and C1.3 apply the
  gov.il pages read in a browser, `docs/research/gov-il-pass-1.md` and `gov-il-pass-2.md`): done.
  C1.4 (resolved review notes, translation `depends`, the 2023 Hebrew guide in
  `gov-il-pass-3.md`): done, awaiting review. Sourced tasks and documents, docs/sources.md,
  docs/content-inventory.md, docs/content-conflicts.md, docs/gov-il-pages.md, docs/content-audit.md.

## Commands

```
npm test                 # unit + persona tests
npm run typecheck
npm run validate         # content validator (errors fail; unverified content warns)
npm run demo -- --list   # checklist for a persona or your own answers; see README
npm run mcp              # the MCP server on stdio (an MCP host starts it; see docs/learning/mcp.md)
npm run check-links      # dead / blocked source links -> docs/link-check.json (read by validate)
npm run staleness        # sources oldest first, flags (fetched 6+ months ago, no last-updated
                         # date, source_checked items on them) -> terminal and docs/staleness.md
npm run fetch-rendered -- <url>   # render a JavaScript page headless into .fetch-cache/
npm run dev              # the web app (Vite dev server); npm run build -> dist/, npm run preview
npm run ui-smoke         # build, then drive the app in headless Chromium (fixed clock)
npm run ui-screenshots   # build, save home / step / All my steps PNGs for 4 personas to docs/ui/ (gitignored)
npm run ui-personas      # build, open each personas/*.json checklist at 390x844 and 1280x900:
                         # fails on overflow, page errors, other-origin requests, TODO or
                         # internal ids/field names in the text, or an empty checklist
```

## Layout

- `content/` YAML content (questions, tasks, documents), validated against `schema/`.
- `src/content/` types, content validator, rule checker, answer validator.
- `src/engine/` rule evaluation (applies / might apply), scheduling, checklist, explanations.
- `scripts/` CLIs (`validate-content.ts`, `demo.ts`). `personas/` demo answer sets for `content/`.
- `src/app/` the web app's pure parts: stored state, "already here" plan, questionnaire, renderer
  (HTML strings, escaped by the `html` template tag). `web/` the browser entry (`main.ts`), page and styles.
  `vite.config.ts` bundles validated `content/` at build time: the app makes no network requests.
- `mcp/src/` the MCP server: `navigator.ts` (tool logic, pure), `schemas.ts` (zod), `server.ts` (stdio).
- `tests/` unit tests; `tests/engine/fixture-content.ts` is the synthetic engine fixture.

## Engine rules that are easy to break

- Never evaluate a rule with `null` for an unknown answer (json-logic treats `null < 18` as true).
  Unknown answers are expanded to their possible values in `src/engine/rules.ts`.
- Candidate counts are computed before candidates are built; keep it that way (bounded evaluation).
- The engine is pure: `today` is an input; nothing reads the clock or does I/O.
- Phases go by when a step is due (its window's last day), not when it opens; a window of 365+
  days goes in `long_running`; an essential step opening on arrival and due by day 90 goes in
  `first_month` at the latest (`phaseOf` in `src/engine/schedule.ts`). Approved by the owner in B1.
- A `whenever` task (timing.anchor `whenever`, a `trigger` instead of offsets) has no window and
  goes in the `whenever` phase; nothing may be timed from it (the validator rejects it).
- A yearly task (`timing.repeat: yearly`, a fixed `month_day` date) becomes one item per year
  (`<task>@<year of the due date>`), from the first after arrival up to the next one still to come
  (at most `YEARLY_ITEMS`; without a legal deadline only the last one and the next). A calendar `age_on`
  counted from arrival moves with the year, so each year is decided on its own ages; nothing may be timed from it or require it (the validator rejects it).
- `timing.first_due` (yearly tasks): the first year is one in which another task was done by a given day;
  while that task isn't done, arrival stands in for its day. Never drop a deadline on any other guess.
- `arrives_between` limits a step to arrivals in part of any year. It only picks readers: never show it as a date.
- A `birthday` task becomes several items (`<task>@<year>`, `<task>@unknown`) after selection;
  item ids are not always content task ids (completion is keyed by item id).

## MCP server rules that are easy to break

- stdout carries only MCP messages: log with `console.error`, never `console.log`, in `mcp/`.
- No network and no writes: content is read once at start; tests stub `fetch` and fail if it's called.
- Every tool answer ends with `DISCLAIMER` and carries sources; reader text only (no
  `notes_for_review[].issue`, no TODO), built with the web app's helpers in `src/app/`.
- A model-fixable problem is a `ToolProblem` (an `isError: true` result saying what to fix), not a throw.

## Web app rules that are easy to break

- Everything rendered goes through the `html` template tag (it escapes by default); use `raw()`
  only for constants.
- Nothing may leave the browser: no fetch, no outside fonts or scripts (the page's CSP blocks them;
  `npm run ui-smoke` fails on any request to another origin). Answers live only in localStorage.
- Read and write the saved state only through `src/app/store.ts`: it never saves over data it couldn't
  read until the reader chooses to, and notices when another tab saved or cleared. In `web/main.ts`
  every handler that changes state calls `upToDate()` first, and `today` can change while a tab is open.
- A step that a legal deadline is timed from (`task:<id>` anchor) or starts from (`timing.first_due`) asks for the date it was done
  (`doneOnField`); never stamp today on it.
- "Clear my data" must not save again afterwards. Stored state is re-checked against the content
  on every load (`parseState`); never trust it.
- A passed window is never shown as overdue (see `src/app/plan.ts`); every item is in one section.
- Simple view (`docs/simple-view.md`; it replaced the U1/U2 screens): `checklist` is the home with
  one next step (`renderHome`, `homeView` in `src/app/home.ts`), `#list` is All my steps
  (`renderChecklist`, titles and dates in `stepGroups`, only the next step's group open; passed steps are in "Check these", undated ones in the open group), `#step/<id>`
  a step's page (`renderStep`: Do this, Where, Bring, By when, then closed More details, Why? and Sources). Styles
  use only the tokens in `web/tokens.css`; controls are 44px touch targets (ui-smoke measures
  them). Inter is bundled (`@fontsource-variable/inter`), never loaded from another site.
- Short versions: a task's optional `brief`, `notes_if[].warning` and `notes_if[].step` only shorten that
  task's own text; the full text stays, under "Why?". Anything that changes what to do, what to bring or
  when must be in Do this or Bring, not only in "Why?" (owner; `notes_if[].step` = a Do this line for the
  readers the note applies to). Never hide what could cost the reader a deadline, money or a
  right: warnings and date conflicts go at the top (`warningsOf`), and a step without a `brief` hides
  nothing. Changing a task's facts means checking its `brief` too (the validator compares only numbers).
- Every step needs a first action (a verb, at most 12 words: the first step's first sentence, or
  `first_action`), and Do this shows at most 6 lines (`more_details`, `more_if_full`; the rest go under
  "More details"). The validator checks both (`src/content/first-action.ts`).
- "Not now" (`state.skipped`) is never "done"; an urgent step is set aside for that day only.
- "Whenever it applies" steps are always under "Only if it applies to you": never passed, overdue,
  urgent or done, and no Done button (`src/app/plan.ts`, `src/app/render.ts`).
- Passed Optional and `information_only` steps ask "Handled, or didn't need it?"; "mark all" marks
  them `handled`, never done with a date, so nothing implies what the reader did.
- Readers never see `notes_for_review[].issue` (reviewers' text with internal ids): Source notes are
  built from the notes' values, publishers and rule in `src/app/verification.ts`.
- "Report a problem" links (`src/app/site.ts`) carry only the content task's id and title, never
  answers or item ids (`task@year` holds a child's birth year). Never follow them in ui-smoke.
- The site is deployed only by the workflow after all checks pass; never deploy by hand (see Pushing).
- N1 start screen ("Take a number", `renderStart`, `src/app/landing.ts`; design
  `docs/specs/n1-take-a-number.html`): shown to visitors with no finished checklist; returning
  visitors open on their next step and reach it from All my steps with "Start screen" (`#start`, which clears nothing; its
  "Clear and start over" button clears). Every number on it comes from `landingStats` (steps, distinct cited
  source pages, life areas, questions): never type a figure into it. "See an example checklist"
  (`#example`) shows `personas/family.json` moved to today (`exampleState`): never saved (`save()`
  does nothing while `example` is on) and its changing controls are disabled. Space Grotesk and
  Share Tech Mono are bundled (`@fontsource/*`), like Inter.
- "Explain a letter" (`#letter`, `#letter/<id>`, `src/app/letter.ts`): explanations come only from the
  validated catalog (`content/letters`, bundled by `vite.config.ts`). The letter's text and photo stay in
  memory; only `state.letters` (type, dates, done) is stored. OCR (`web/ocr.ts`) loads tesseract.js,
  its engine and the Hebrew model from `dist/ocr/` (copied by the `ocrPlugin`), never a CDN:
  `workerBlobURL: false`, `cacheMethod: "none"`. Owner decision 2026-12-13: senders and titles count
  only in the letter's header (top lines and subject line, `src/letters/header.ts`; senders not on
  recipient or party lines); the screen never gives a settled answer: at most 3 candidates
  ("This looks like ..." only for a good fit, `leadLetter`; titles count only where a header line or part starts) and "None of these", and the explanation and
  deadline show only after the reader picks. The feature is visible only with `?letters=1` in the
  address until the owner says otherwise (`web/main.ts`); ui-smoke and ui-personas use the flag.
