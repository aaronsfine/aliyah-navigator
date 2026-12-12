# U1: new checklist UI (owner's spec, 2026-12-12)

Saved as given by the owner, with the owner's correction (branch from auto/run-6). The font point,
settled by the house rules, is noted at the end.

Milestone U1: new checklist UI, on a new branch auto/ui-1 from auto/run-6 (owner's correction; not
from master), so it includes H1, PRE1 and the "Whenever it applies" section. Pick the direction the owner
chose: a "Next up" home screen, with the full list behind it.

## Design tokens

Put them in one CSS file as custom properties and use only them:

- background #F6F5F1, cards #FFFFFF, borders #E4E2DA, dividers #EFEDE6
- text #1A1A1A, secondary #4B4B47, done or faint #8A877E
- accent and links #1D4ED8, "due soon" #B45309, Essential #9F1239, done #15803D
- the dark hero card is #1A1A1A with a #FBBF24 badge
- font Inter (Google Fonts, or system-ui as a fallback; update the CSP if needed), radius 12px on
  cards and 999px on pills, 44px minimum touch targets

Every text and background pair must pass 4.5:1 contrast. The axe checks enforce that.

## Home ("Next up")

- A header with the day count ("Day 6 in Israel", or "Arriving in 34 days" before arrival) and a
  progress ring ("5/38").
- One hero card for the single most urgent open step: a due badge, the Essential label if it
  applies, the title, the summary, a "Bring" list taken from the step's documents, and "Mark done"
  and "Details" buttons.
- "Coming up": the next 3 open steps, each with a date block (month and day) and a one-line reason
  or the deadline.
- "No rush": one line counting the long-window steps, with a link.
- "Whenever it applies": a single line counting those steps, with a link to that section of the
  full list.
- "Did you already do these?" stays, above the hero, only when there are passed steps.

## Full list (reached from "All N" or the section links)

- One compact row per step: checkbox, title, then a line with the date or deadline and an Essential
  or Optional tag.
- Tapping a row expands it in place to the summary, "Bring," and links for Full details, N sources
  and Report a problem.
- A sticky header with a progress bar and chips that jump to Now, Week 1, Month 1, Months 2–6,
  Later, Open for a year or more and Whenever it applies, each with its count.
- Show the first 3 rows per section, then "Show N more".
- Done steps show crossed out in faint text.

## Details view

Everything a card shows today (what to do, what to bring, source notes, sources and last checked,
Report a problem). It moves here and stays complete. Nothing is dropped.

## Bug fix

On steps with notes, the "What to do and what to bring" disclosure shows as closed while its bullet
notes still render below it. Notes belong inside the disclosure. Add a test for it.

## Keep

Everything that works: the questionnaire, the grouping and sorting rules, Handled / Didn't need it,
mark-all, focus management, print, Clear my data, no network calls except fonts, and phone layout at
390px.

## Checks

All five must pass. Update ui-personas so each persona checks the home screen (correct hero step,
correct counts) and the full list. Save screenshots of home, the full list and one expanded row for
3 personas at 390 and 1280 to docs/ui/ (gitignored), so the owner can look. The reviewer runs as
usual.

Push to auto/ui-1 and report. Don't merge.

## Settled by other instructions

- Font: Inter is bundled with the site (self-hosted), not loaded from Google Fonts, so the site
  still makes no requests to other sites (CLAUDE.md; ui-smoke enforces it).
