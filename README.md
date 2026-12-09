# Aliyah Navigator

A questionnaire produces a personalized checklist of bureaucratic tasks for new immigrants to Israel.
Static web app; answers stay in the browser.

## Content

All content lives in `content/` as YAML and is validated against `schema/*.schema.json`.

- `content/questions/<id>.yaml` — questionnaire (MVP: 7 questions). Sensitive questions must be optional.
- `content/tasks/<category>/<id>.yaml` — checklist tasks.
- `content/documents/<id>.yaml` — documents referenced by tasks.

Key task fields:

| Field | Meaning |
|---|---|
| `applies_if` | [JSON Logic](https://jsonlogic.com) rule over answers (`{"var": "<question_id>"}`). Skipped answers are `null`. |
| `timing.anchor` | `arrival`, `fixed_date` (+ `timing.fixed_date`), or `task:<id>` (timed from another task). |
| `timing.offset_days` | `{from, to}` signed day window relative to the anchor. **Negative = before** (e.g. pre-arrival tasks). |
| `requires` | Ordering-only prerequisites (no timing implied). |
| `verified`, `verified_by`, `last_verified`, `sources` | Content sign-off. `verified: true` needs all four filled and no `TODO` left. |

Question types: `single`, `multi` (options may be `exclusive`, e.g. "Neither": answers can't combine
it with anything else), `boolean`, `date`, `year` (a birth year) and `year_list` (one optional birth
year per person, e.g. children; `[]` = none). `year` / `year_list` questions name an `age_var`: rules
use the computed age(s), e.g. `{">=": [{"var": "age"}, 30]}` or
`{"some": [{"var": "children_ages"}, {"<": [{"var": ""}, 5]}]}`. Thresholds live in the rules.
Answers are checked by `validateAnswers` (`src/content/answers.ts`).

Facts not yet filled in are written as strings starting with `TODO`. The current tasks are
placeholders (`example_*`) that exercise the schema shapes only; they contain no real-world facts.
Age thresholds and the immigration status categories (`aliyah_basis`) are `TODO` placeholders.

## Commands

```
npm install
npm run validate     # content validator; errors fail, unverified content is a warning
npm test             # unit tests
npm run typecheck
```
