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
| `timing.anchor` | `arrival`, `fixed_date` (+ `timing.fixed_date`: a date, or a date relative to arrival such as `{ month_day: "04-30", years_ahead: 1 }` = 30 April of the year after arrival), `birthday` (+ `timing.birthday: { question, age }`: one item per birth year in a year_list answer, id `<task>@<year>`, timed from 1 January of the year that person reaches `age`; offsets count days of a 365-day year; an unknown birth year gives one undated `<task>@unknown` item that might apply), or `task:<id>` (timed from another task; not from a birthday task). |
| `timing.offset_days` | `{from, to}` signed day window relative to the anchor. **Negative = before** (e.g. pre-arrival tasks). |
| `timing.estimate` | Optional text, set when the dates are an estimate (e.g. last year's season repeated). The window is then shown as estimated, with this text. |
| `requires` | Ordering-only prerequisites (no timing implied). |
| `verification` | `unverified`, `source_checked` (hard facts confirmed by 2+ publishers, one of them law text or a Hebrew official page; steps and documents to bring may rest on one law, Hebrew official or Hebrew Kol Zchut source) or `human_verified` (content owner only, with `verified_by` + `last_verified`). Rules in CLAUDE.md. |
| `sources`, `fact_sources`, `notes_for_review` | Sources with publisher, kind, language, dates; which sources back each fact; problems (single source, conflicts). A conflict settled by law text or by the most recently updated source, and disclosed in a visible field, is a note with `resolved: true`, `rule` (`law_wins` / `newer_wins` / `owner_decision`) and `shown_in`: it stays listed but does not block `source_checked`. |

Documents have `how_to_obtain`, `apostille_needed` (true / false) and `translation_needed` (`yes` /
`no`, or `depends` with a short `translation_condition`). Either can be `not_applicable`, e.g. for a
document issued in Israel; a `not_applicable` fact needs no source.

Question types: `single`, `multi` (options may be `exclusive`, e.g. "Neither": answers can't combine
it with anything else), `boolean`, `date`, `year` (a birth year) and `year_list` (one optional birth
year per person, e.g. children; `[]` = none). `year` / `year_list` questions name an `age_var`: rules
use the computed age(s), e.g. `{">=": [{"var": "age"}, 30]}` or
`{"some": [{"var": "children_ages"}, {"<": [{"var": ""}, 5]}]}`. Thresholds live in the rules.
Answers are checked by `validateAnswers` (`src/content/answers.ts`).

**Skipped answers in rules.** Write rules for real answers only. Don't test for `null`, use
`missing`, or compare with a "Not sure" option (`unknown: true`); the validator rejects all three.
The engine tries every possible value of an unknown answer: if the rule's result depends on it,
the task is listed as **might apply**. A rule with a `TODO` in it also shows as might apply.

Facts not yet sourced are written as strings starting with `TODO`. Content is written only from
fetched sources (see CLAUDE.md); the evidence is in `docs/research/`, the task list in
`docs/content-inventory.md`, conflicts in `docs/content-conflicts.md` and sources in `docs/sources.md`.

## Engine (`src/engine`)

`buildChecklist({questions, tasks}, {answers, today, completed?})` → ordered, grouped checklist. No UI, no I/O.

- **Selection**: `applies_if` is evaluated three ways (applies / might apply / not applicable), see above.
  Unknown inputs are: skipped answers, "Not sure", a child without a birth year, and the age from a birth
  year (one of two ages unless the reference date is 31 Dec). A skipped children answer is tried with
  0–4 children.
- **Ages** are computed on the date named by the task's optional `age_on`: `arrival` (default),
  `today`, or `window_start` (the day the task's window opens). With no arrival date, today stands
  in for it; if the window can't be placed, the arrival date is used. It can also be a fixed
  calendar date relative to one of those, e.g. `{ month_day: "12-31", year_starts: "09-01" }` =
  31 December of the September-to-August year containing arrival (`base`, `years_ahead` optional).
  The dates come from the task's sources. `age_on` is only allowed on tasks whose rules use an age.
- **Part of the year**: `arrives_between` limits a step to people arriving between two days of any year;
  it leaves the list after the second one unless it was done. An unknown arrival date "might apply".
- **Bounded**: only the questions a rule uses are expanded, candidate counts are computed before
  anything is built, and a rule with more than 20,000 combinations is split at and / or / not and
  its parts evaluated alone (a part still over the limit "might apply"). Worst case is about 50 ms
  per rule; a checklist with every question skipped builds in well under a second.
- **Timing**: `arrival` offsets give days relative to arrival (dates too, once arrival is known).
  `task:<id>` opens with that task's window and closes `to` days after it closes, or counts from its
  completion date once checked off. `fixed_date` gives dates. TODO timing → "unplaced".
- **Order**: prerequisites (`requires` + `task:` anchors) first, then priority (TODO last), then window
  start, then id. Cycles throw `DependencyCycleError`.
- **Phases** (B1: by when a step is due, i.e. its window's last day, in days from arrival): before
  arrival (< 0), first week (by day 7), first month (by day 30), months 2–6 (by day 182), later,
  "open for a year or more" (any window of 365+ days, essential steps first), unplaced. An
  essential step that opens on arrival and is due by day 90 goes in the first month at the latest:
  it should be done right away. These are display groupings, not legal deadlines.
- **Priority** can depend on answers: `priority_if` (the first rule that certainly holds sets it;
  e.g. the army steps are optional for arrivals aged 22+, who are not drafted).

## Web app (`web/`, `src/app/`)

A static page; answers stay in the browser (localStorage) and nothing is sent anywhere. Content is
validated and bundled at build time (`vite.config.ts`), so the built `dist/` works offline.

- **Questionnaire**: one question at a time, Back / Skip (optional questions only) / Next; questions
  hidden by `show_if` are skipped. Personal questions say so. Invalid input explains itself.
- **Checklist**: "To do now" (window open today or opening within 14 days, except windows of a
  year or more that don't end within 60 days; a deadline or essential step ending within 14 days
  is marked "Due soon"), then the phases, documents, done, and what doesn't apply. Each step shows
  its timing (times over 60 days as a month or a rough span: "ends Jan 2037", "about 3 years
  ago"), the summary, what to do and bring, its notes, then a collapsed "Source notes" (notes
  marked `source_note` and the "Sources differ" line; a date the sources disagree on keeps a short
  visible pointer), and a neutral label "Based on N sources · last checked DATE" (N = publishers;
  DATE = the newest `fetched` date of that step's own sources) with the sources and review notes
  behind it.
- **Already here**: a step whose window has passed is never shown as overdue. It asks "Did you do
  this?": yes = done (dated the window's last day), no = "You may have missed this" with what to
  do now and who to ask, not sure = stays open with a note. "I did all of these" marks every
  unanswered one done at once (each dated as its own Yes would be).
- **Print** opens the steps and hides the buttons. **Clear my data** removes everything stored.
- **Report a problem with this step** (on every step and document): a plain link to GitHub's
  new-issue page with the step's title, id, verification label and the site version filled in.
  None of the person's answers go into it (birthday items report the content task, not the
  child's year), and nothing is sent until they submit the issue on GitHub. Shown only when the
  build knows the repository (`SITE_REPO`, or the `origin` remote).
- **About** (`#about`, linked in the footer): what the site is, that it is not official, how
  sources and verification work, privacy, and how to report problems (plus an e-mail address if
  `SITE_CONTACT_EMAIL` is set at build time).

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` runs on every push and pull request: `npm run validate`,
`npm run typecheck`, `npm test`, `npm run ui-smoke`, then `npm run build`. Any failure stops
it. A push to `master` then publishes `dist/` to GitHub Pages. The CSP is the `<meta>` tag in
`web/index.html` (GitHub Pages can't set response headers). `npm run check-links` is not run in
CI; it contacts the source sites and is run by hand.

Build-time settings (all optional locally): `SITE_REPO` (`owner/name`, defaults to the GitHub
`origin` remote; in CI the repository itself), `SITE_CONTACT_EMAIL` (a repository variable).

## Commands

```
npm install
npm run validate     # content validator; errors fail, unverified content is a warning
npm test             # unit tests
npm run typecheck
npm run demo -- family                      # checklist for personas/family.json (content/)
npm run demo -- --answers my-answers.json   # your own answers (format: personas/README.md)
npm run demo -- --fixture minimal           # synthetic test content, where rules are real shapes
npm run demo -- --list                      # personas; options: --today YYYY-MM-DD, --verbose
npm run check-links                         # check source links; dead ones fail npm run validate
npm run fetch-rendered -- <url>             # render a JavaScript page into .fetch-cache/ (gitignored)
npm run dev                                 # web app at http://localhost:5173 (Vite)
npm run build && npm run preview            # static build in dist/, served locally
npm run ui-smoke                            # build + headless browser check of the main flows
npm run mcp                                 # MCP server on stdio for AI assistants (docs/learning/mcp.md)
```

`npm run demo` prints the phases, tasks in order with their windows, why each task is on the
list (or might apply), and with `--verbose`, why the others don't apply.
