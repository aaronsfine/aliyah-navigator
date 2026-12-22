# Simple view

The first real tester said the plan was too hard to follow: good content, too much of it at once.
Goal of this milestone (branch `simple-view`, from `auto/run-8`): within 10 seconds of opening the
plan, a tired reader knows the one thing to do next, where to do it and what to bring.

## The five worst places to get lost (before)

Looked at with the family and single_adult personas at 390x844 (today: 9 Dec 2026).

1. **The home screen answers ten questions at once.** Before the step itself come a progress ring,
   a day count, two dates, "62 steps: 55 with a date, 4 whenever they apply, 3 not yet scheduled"
   and three buttons. The step's own title starts halfway down the first screen. The page is 2,394px tall
   for the family and 2,869px for the single adult: about three phone screens.
2. **The one step that matters is cut off and doesn't say where.** Its description stops
   mid-sentence ("purchase tax and VAT (or at reduced..."), there is no "where", and a step with nothing
   to bring says nothing about it.
3. **Seven places to go next.** Under the step come three "Coming up" cards, then "No rush",
   "Whenever it applies" and "Not yet scheduled", each with its own link, then "All 62 steps". For the
   single adult, "Whenever it applies" alone is a 13-line paragraph about marriage, babies and
   disability.
4. **The full list is a wall.** It is about 24,000px tall on a phone (29 screens), with sections named by
   three different ideas (when, how long, how sure). Every section starts open. The single adult
   sees 76 steps, half of them professional licenses that may not apply.
5. **A step's page has no fixed shape.** "What to do" can be nine long items (applying for aliyah is
   1,100 words). Rules, exceptions, tips and warnings look the same, so "sharing a lift is illegal" has the
   same weight as "ask for quotes". The date is at the top, where to go is near the bottom, and
   some steps have no "Where" at all.

## What it is now

- **Your next step** (home): one step with its first action ("Do this:"), Where, Bring, By when, "Done"
  and "Not now"; then one quiet line, "Then: <the step after it> (by <date>)", and "See all my steps". The
  footer is one row (Change answers, Privacy, About, Report a problem) and a one-line disclaimer; Clear my
  data is inside Privacy. Bring is left out when a step lists nothing to bring.
- **A step's page**: Important (only when there is something), Do this, Where, Bring, By when, the
  buttons, then "Why?" and "Sources", closed.
- **All my steps**: titles and dates in groups. Only the group of the next step starts open.
- **Questions**: one per screen (as before), each with its reason, and "Skip this question".

## Rules it follows

- **Short versions** are the optional `brief` of a task (`title`, `warning`, `steps`, `where`,
  `bring`), written only from that task's own text, notes and documents. The full text is never changed or
  removed: it moves into "Why?". `notes_if[].warning` is a note in one sentence, shown at the top for
  the readers it applies to. `npm run validate` fails on a number in a short version that the full
  text doesn't have (`src/content/brief.ts`). A person still has to check the wording.
- **A step without a short version hides nothing**: its summary, notes, cost and document texts stay
  open under "Costs, limits and exceptions", and a sentence at the top points there.
- **Not now** (`state.skipped`) never marks a step done. A step set aside is in its own group, and
  the home screen links to it. A deadline or Essential step in its last 14 days is set aside for that day
  only, then comes back.
- **What comes next** is the U2 order (earliest last day first), then steps open for a year or more
  that surely apply. Before, those were only in the "No rush" box, so with the box gone they could be missed.
- **Groups** (`stepGroups`, `src/app/home.ts`): each step is in exactly one. The engine's phases
  haven't changed. A step that opens before arrival and ends by arrival day ("Pack your medicine") is
  under "Before you fly". Months 2 to 6, later, and open for a year or more are all "Later".
  "Only if it applies to you" has the "whenever" steps, and the long or undated steps that only might apply.
  Near steps that only might apply stay with their dates and say so.
- **Groups beyond the five asked for**, shown only when they have something in them: "Check these" (dates
  that have passed: unanswered first, then the ones you may have missed), "Not now" and "Done". A step
  that applies but has no date yet has no group of its own: it is at the end of the open group, and
  says it has no date. After the groups come the closed lists "All the papers you need" and "Not on your list".

- **First action** (owner, round 3): every step opens with a verb and at most 12 words, on the home card and
  at the top of Do this. It is the first step's first sentence, or `first_action` when that isn't one. It says
  only what the full text says. `npm run validate` fails without one (`src/content/first-action.ts`, with
  the list of verbs; "Know" and "Understand" aren't on it).
- **Do this has at most 6 lines** (owner, round 3), the ones that change most what to do, bring or when. The rest
  are under the closed "More details", above "Why?": `more_details` lists them by number. The reader's own lines
  (`notes_if[].step`) come first: `more_if_full` lists the general lines that make room for them. On a step
  without a short version, the Important box at the top points to More details.

## The first 10 steps of the family persona

All ten have a short version: `customs_plan_household_shipment`, `apply_for_aliyah`,
`edu_register_next_year`, `banking_transfer_funds_from_abroad`, `receive_arrival_documents`,
`health_bring_medications`, `customs_declare_cash_on_arrival`, `banking_open_account`,
`emergency_numbers_and_alerts`, `customs_check_file_open`.

Three are still long, because cutting more would hide a deadline, a cost or a right:

- `edu_register_next_year`: different rules for ages 3 to 6, for grades 7 and 10, for missing the
  season and for arriving after it. The dates are last year's.
- `apply_for_aliyah`: three organizations depending on the country, and papers that expire or need
  an apostille.
- `customs_plan_household_shipment`: six separate limits that can cost the tax exemption.

For the owner to check:

- **Rule for "Why?"** (owner, round 2): a detail that changes what to do, what to bring or when stays in
  Do this or Bring. One that is only for some readers is `notes_if[].step`, added to Do this for them.
  - **Back in Do this, Bring or Where:** parcels and flight luggage that don't count as shipments; one spouse
    signing at the bank with a power of attorney, and the survivorship form; the NIS 10 basic fee track;
    updating an account you already have; Tel Aviv-Yafo's registration months and lease rule; the hours and languages
    of the hotlines and the second number. Also, found by checking all ten: when a birth
    certificate needs no apostille, the FBI check for US citizens, asking to change a school placement, choosing
    a health fund at the airport, what to text to 052-7000-101, Bank Leumi's own rules, and what
    an ezrach oleh, katin chozer or US citizen does differently.
  - **Still only in "Why?"**, because they change none of the three: the estimated cost of a lift and its
    insurance; the reporting of cash deposits over NIS 50,000 (the bank reports it, not the reader); an older guide's
    1 Tevet cut-off (the law uses 31 December); that registration is free; how school places are given
    out; what the Teudat Zehut costs and how it is delivered (it has its own step).
- **Word explanations that are not from a source**: "apostille (a certificate that a public document
  is genuine)", "affidavit (a signed form about your family status)", "arnona (the city's property tax)",
  "Kol Zchut (a rights website)". They explain a word and are not rules.
- **Hebrew names** are given only where a source we fetched has them: תעודת זהות, תעודת עולה,
  סל קליטה, קופת חולים. "Sefach" and "Note of Future Bank Account" are missing theirs.

## Questions that could be cut or asked later (nothing removed)

There are 26 questions. "Later" means asking inside the step that needs the answer.

- **Ask later:** `health_fund` (only changes notes on three steps), `employer_location` (only a note on
  unemployment benefit), `multiple_income_sources` (one step), `parents_in_israel` (one army step),
  `marriage_plans` and `expecting_baby` (two steps each, and they can become true at any time),
  `home_purchase` (two steps, both open for years), `has_foreign_degree` (one step).
- **Could be merged:** `us_person` and `other_citizenships` ask about US citizenship twice.
  `shipping` and `car_plan` could be one "What are you bringing?" question.
- **Think about:** `has_disability` and `child_special_needs` are sensitive and lead to one and two
  steps. A line in the plan ("Do you or your child have a disability? See what you can get") could do the same
  without asking.
- **Keep:** `arrival_date`, `aliyah_basis`, `status_in_israel`, `birth_year`, `sex`, `marital_status`,
  `children`, `work_situation`, `regulated_profession` (without it, 23 licensing steps might apply),
  `housing_situation`, `has_foreign_income_or_assets`, `has_foreign_license` (a one-year deadline).
