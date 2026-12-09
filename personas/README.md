# Personas

Answer sets for `npm run demo -- <name>`, against the repository content in `content/`.
They use the current question ids and option values; if you rename an option, update these
files too (`npm test` checks them). `couple_2023` is a married couple with no children who made
aliyah in July 2023 (the month is our choice).

File format, also accepted by `npm run demo -- --answers <file.json>`:

```json
{
  "today": "2026-12-09",              // optional, default: the real today
  "answers": { "<question id>": <answer>, ... },
  "completed": { "<task id>": "YYYY-MM-DD" }   // optional: tasks already done
}
```

A bare answers object (`{ "<question id>": <answer>, ... }`) is accepted too.
Skipped questions can be left out or set to `null`.
