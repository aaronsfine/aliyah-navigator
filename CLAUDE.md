# Aliyah Navigator: working rules

## Workflow (always)

- **One milestone per commit.** Work on one milestone at a time. Review feedback on a finished
  milestone is its own commit, made before the next milestone starts.
- **Stop for review.** After each milestone (or round of review changes): `npm test`,
  `npm run typecheck` and `npm run validate` all pass; commit on `master`; then stop and wait
  for review. Do not start the next milestone until asked. Never push; there is no remote.
- **Facts stay TODO.** Never write real-world facts: deadlines, offsets, age thresholds,
  status categories, offices, costs, eligibility, document lists, URLs. Write them as
  `"TODO: <what is needed>"` placeholders; the content owner fills them in from official
  sources and sets `verified: true`. Test fixtures are synthetic, use obviously fake ids,
  and say so in a comment.
- **End-of-milestone report.** At the end of every milestone, tell the user:
  1. what changed,
  2. the exact commands to run it,
  3. what they should see,
  4. one thing to try that would break it.

## Milestones

1. M1: scaffold, content schemas, validator. Done.
2. M2: engine (selection, might apply, scheduling, ordering, phases) and `npm run demo`. Done.
3. M3: UI MVP. Questionnaire with Skip on optional questions, privacy statement, grouped
   checklist, progress in localStorage, "Clear my data", "Unverified" badges, print view.
4. M4: polish and trust. ICS export, "last verified" display, disclaimer, accessibility, mobile, Hebrew/RTL.
5. M5: content tooling. Authoring guide, staleness report, optional spreadsheet → YAML import.

## Commands

```
npm test                 # unit + persona tests
npm run typecheck
npm run validate         # content validator (errors fail; unverified content warns)
npm run demo -- --list   # checklist for a persona or your own answers; see README
```

## Layout

- `content/` YAML content (questions, tasks, documents), validated against `schema/`.
- `src/content/` types, content validator, rule checker, answer validator.
- `src/engine/` rule evaluation (applies / might apply), scheduling, checklist, explanations.
- `scripts/` CLIs (`validate-content.ts`, `demo.ts`). `personas/` demo answer sets for `content/`.
- `tests/` unit tests; `tests/engine/fixture-content.ts` is the synthetic engine fixture.

## Engine rules that are easy to break

- Never evaluate a rule with `null` for an unknown answer (json-logic treats `null < 18` as true).
  Unknown answers are expanded to their possible values in `src/engine/rules.ts`.
- Candidate counts are computed before candidates are built; keep it that way (bounded evaluation).
- The engine is pure: `today` is an input; nothing reads the clock or does I/O.
