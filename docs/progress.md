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

## Next step

On `auto/run-1`: S1 (staleness report). A draft of `scripts/lib/staleness.ts`, `scripts/staleness.ts`
and `tests/tools/staleness.test.ts` was written in the session scratchpad; if it is gone, write it
from the backlog criteria. Then L1 (link sweep): the 2026-12-10 `npm run check-links` found 4 dead
links (docs only), 56 blocked (many he.wikisource.org pages now answer with a bot challenge) and
8 errors.
