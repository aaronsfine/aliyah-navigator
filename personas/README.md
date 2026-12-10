# Personas

Answer sets for `npm run demo -- <name>`, against the repository content in `content/`.
They use the current question ids and option values; if you rename an option, update these
files too (`npm test` checks them). `couple_2023` is a married couple with no children who made
aliyah in July 2023 (the month is our choice). `teacher_english_2023` is an English teacher with
a US degree who made aliyah in August 2023 (the month is our choice).
`licensed_professions_2026` (R2) answers five licensed professions at once, so the R2 licensing
tasks are rendered.

File format, also accepted by `npm run demo -- --answers <file.json>`:

```json
{
  "today": "2026-12-09",              // optional, default: the real today
  "answers": { "<question id>": <answer>, ... },
  "completed": { "<task id>": "YYYY-MM-DD" },  // optional: tasks already done
  "expect_text": ["<phrase>", ...]             // optional: npm run ui-personas and npm test
                                               // fail if the checklist doesn't show each phrase
}
```

A bare answers object (`{ "<question id>": <answer>, ... }`) is accepted too.
Skipped questions can be left out or set to `null`.

`npm test` snapshots every persona's checklist (`tests/personas/repo-personas.test.ts`); after a
content change that moves steps, review the snapshot diff and update with `npx vitest -u`.
