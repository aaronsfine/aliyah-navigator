# Progress

Read this first at the start of every session and after every compaction.

## Current state (2026-12-10)

- The owner approved the unattended-run setup (`.claude/agents/reviewer.md`, `docs/backlog.md`,
  `docs/blockers.md`, this file, the "Unattended runs" section of CLAUDE.md, and the Layout
  bullets put back). It is committed and pushed on `master`. M3, M4 deploy, B1.1 and C1.4 are
  still waiting for the owner's review.
- Branch `auto/run-1` created from that `master` commit and pushed.
- P1 (persona UI checks, `npm run ui-personas`) done: commit `9e7850b`, reviewer found no high or
  medium problems.
- T1 (test coverage) done: commit `c49fe2e`. Pairwise matrix (59 sets) with snapshots, 5,000-run
  fast-check properties in 8 shards (`npm test` about 70-80 s on this 4-core machine), and an engine
  fix (a skipped date no longer hides an already-false condition). Reviewer: no problems in round 2.
- A1 (accessibility) blocked after 3 review rounds: commit `480e90d`. axe and keyboard checks in
  ui-smoke are in and pass; what's left (focus when a change empties a whole section) and the
  dark-theme question are in `docs/blockers.md`.
- C2 (teacher licensing, research and draft) done: research `fea27ce`, content `1558bd5`. New draft
  task `work_teacher_seniority_recognition`, document `doc_teaching_certificate_and_transcript`,
  Shivat Zion added to `work_teaching_license`; scope questions for the owner in
  `docs/blockers.md`. Reviewer: no high problems in round 2.
- S1 (staleness report) done: `npm run staleness`, `docs/staleness.md` (270 sources, 60 flagged;
  `doc_btl_form_6101` and `doc_health_fund_registration_form` are `source_checked` on an undated
  record). Reviewer lows left open: sort ties on the oldest last-updated date; the terminal line
  shows one date next to "no last-updated date"; no test of a fresh record of a stale URL; a row's
  title is the first item's.
- L1 (link sweep) done: the checker's challenge test fixed (Wikisource false positives); no dead
  link in use; the old procedure 1.001 snapshot is an owner question in `docs/blockers.md`.

## Run 2 (branch `auto/run-2`, from `auto/run-1`)

Owner decisions of 2026-12-10 recorded in `docs/blockers.md` (Resolved). New items A1.1 and C3 in
`docs/backlog.md`. Work on `auto/run-2`, not `auto/run-1` (CLAUDE.md still names run 1).
- A1.1 done (A1 now done): focus moves to the next section's heading when a change empties a
  section; ui-smoke checks it; dark-mode passes dropped (no dark theme). Reviewer lows left: the
  previous-section fallback is not exercised by ui-smoke; "page stays" allows half a screen.
- C3 done: English-license and kindergarten notes on `work_teaching_license` (unverified; one
  source each, open notes); no `regulated_profession` split (no separate kindergarten route found);
  special education out of scope. Reviewer: no high problems in round 2.

## Run 3 (branch `auto/run-3`, from `auto/run-2`)

- P2 done: `personas/teacher_english_2023.json`, `expect_text` in ui-personas, persona snapshots.
- C4 `[blocked]`: `docs/coverage/professions.md` committed (21 professions from procedure 6.116
  appendix 2, the Ministry of Aliyah page as read in C1.3, and Kol Zchut; scores; a batch of 10;
  2.1M to 5.7M tokens). The full official list needs the owner's browser read; questions in
  `docs/blockers.md`. Reviewer round 1 high (pharmacists credited to a source that doesn't name
  them) fixed, with the mediums and lows.

## Run 4 (branch `auto/run-4`, from `auto/run-3`)

- T2 done: teacher translation rule (owner decision: the Ministry of Education's page wins).
- C4b done, so C4 is done: the map is complete against the Ministry of Aliyah page (owner's browser
  read, `docs/research/gov-il-pass-4.md`). Open: the sports entry's Hebrew name (blockers.md).

- Q1 done: the profession question lists all 44 professions grouped by licensing body, with a
  search box; `work_license_general` and the document refund cover every answer with no task.
- V1 done: all nine licensing tasks stay unverified (placement timing windows; single-publisher
  facts behind gov.il 403s). Notes in `docs/research/verification/`; owner questions in blockers.md.

- R1 done: draft tasks for dentists, pharmacists, physiotherapists, occupational and speech
  therapists (unverified; notes in `docs/research/r1/`; owner decisions in blockers.md).
  Token cost (subagent tokens as reported): research 1,120,816 (dentist 200,475; pharmacist
  214,086; physiotherapist 243,368; occupational therapist 258,398; speech therapist 204,489),
  review 219,128 (two rounds), total 1,339,944, plus the main session's own merging and checks
  (not measured). The C4 estimate for a batch of five was about 1.05M-2.85M.

## Next step

Stopped before R2, as the owner asked: report R1's token cost and wait. R2 (research batch B:
insurance and pension agents, real-estate brokers, tax advisers, investment advisers, dietitians)
starts only when the owner says so.
