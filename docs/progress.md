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
- T1 started: `tests/matrix/domains.ts` and `scripts/gen-matrix.ts` (58 pairwise answer sets in
  `tests/matrix/matrix.json`), not committed yet.

## Next step

On `auto/run-1`: continue T1 (test coverage): matrix coverage test and snapshots, then fast-check
property tests, following the loop in CLAUDE.md ("Unattended runs").
