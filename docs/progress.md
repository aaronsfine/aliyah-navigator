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

## Next step

On `auto/run-1`: L1 (link sweep). Found before starting: `scripts/check-links.ts` counts any
"captcha" in the body as a bot challenge, and he.wikisource.org pages now carry
`wgConfirmEditCaptchaNeededForGenericEdit: "hcaptcha"` in their page config, so about 30 law pages
show as blocked although they load. Fix the pattern (with a test), rerun `npm run check-links`,
then handle what is still dead or erroring among cited links: 3 boi.org.il pages failed to
connect once (they loaded on a retry), one web.archive.org snapshot timed out.
