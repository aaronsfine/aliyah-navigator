# From research notes to content YAML: conventions

Read with `docs/research/README.md` (research rules) and `CLAUDE.md` (verification rules).
Validate with `npm run validate`; it enforces most of what follows.

## Publisher ids (independence)

Two sources with the same `publisher` count as one. Use these ids so independence is judged
consistently:

| Publisher | id | kind |
|---|---|---|
| Laws passed by the Knesset (wherever hosted: Knesset site, Nevo, gov.il) | `knesset` | law |
| Regulations / procedures of a ministry (text of the regulation or procedure itself) | the ministry's id below | law |
| Ministry of Aliyah and Integration | `gov_aliyah` | official |
| Population and Immigration Authority | `gov_population` | official |
| Tax Authority (incl. Customs) | `gov_tax` | official |
| Ministry of Transport | `gov_transport` | official |
| Ministry of Education | `gov_education` | official |
| Ministry of Health | `gov_health` | official |
| Ministry of Construction and Housing | `gov_housing` | official |
| Other gov.il bodies | `gov_<short name>` | official |
| National Insurance Institute (btl.gov.il) | `btl` | official |
| Jerusalem / Tel Aviv-Yafo / Haifa municipality | `jerusalem_muni` / `tel_aviv_muni` / `haifa_muni` | official |
| Kol Zchut | `kol_zchut` | kol_zchut |
| Clalit / Maccabi / Meuhedet / Leumit | `clalit` / `maccabi` / `meuhedet` / `leumit` | organization |
| Nefesh B'Nefesh | `nbn` | organization |
| Jewish Agency | `jewish_agency` | organization |
| Yad L'Olim | `yad_lolim` | organization |
| Blue & White Finance | `bluewhite_finance` | organization |
| Easy Aliyah | `easy_aliyah` | organization |
| Magen David Adom | `mda` | organization |
| Home Front Command (IDF) | `home_front_command` | official |
| IDF (recruitment site, mitgaisim) | `idf` | official |
| Water Authority (rules it issues) | `gov_water` | law (rules) / official |
| Ministry of Finance (regulations it issues, e.g. income tax withholding) | `gov_finance` | law |
| Mei Carmel (Haifa-area water company) | `mei_carmel` | organization |
| Ministry of Justice (regulations it issues, e.g. traffic-fine and Fines Collection Center rules) | `gov_justice` | law |
| Enforcement and Collection Authority (incl. the Fines Collection Center; its forms and pages) | `gov_eca` | official |
| Bank of Israel (its directives: law; its guides and pages: official) | `boi` | law / official |
| Israel Employment Service (taasuka.gov.il) | `gov_taasuka` | official |
| US Internal Revenue Service (irs.gov) | `irs` | official |
| FinCEN (fincen.gov; its regulations in 31 CFR: law) | `fincen` | official / law |
| US Congress (statutes: Public Laws, the US Code) | `us_congress` | law |
| US Embassy in Israel | `us_embassy` | official |
| US Department of State (travel.state.gov). The US Embassy is part of it: an item citing both uses `us_state` for both | `us_state` | official |
| Immigration, Refugees and Citizenship Canada (canada.ca) | `canada_ircc` | official |
| Acts of the Parliament of Canada (wherever hosted, e.g. Justice Laws) | `canada_parliament` | law |
| Rabbinical Courts Administration (its forms and gov.il pages) | `gov_rabbinical_courts` | official |
| ITIM (nonprofit for religious services) | `itim` | organization |
| Ministry of Religious Services (its regulations: law) | `gov_religious_services` | law / official |
| Rishon LeZion Religious Council | `rishon_lezion_religious_council` | official |
| Courts Administration / Judicial Authority (its forms, guides and pages; not judgments) | `gov_courts` | official |

Note: a law hosted on Nevo and the same law on the Knesset site are one publisher (`knesset`).
Kol Zchut summarising a law is a different publisher from the law itself.

## Sources in YAML

```yaml
sources:
  - id: kz_he_sal_klita            # short, unique within the item
    url: https://www.kolzchut.org.il/he/...
    title: "..."                    # the page's title (a name, not copied prose)
    publisher: kol_zchut
    kind: kol_zchut
    language: he
    last_updated: 2026-10-14        # date shown on the page; null if none
    fetched: 2026-12-09
    translation_url: https://www.kolzchut.org.il/en/...   # if an other-language version exists
```

Archive copies: `url` is the web.archive.org snapshot, `archived_from` the original URL,
`last_updated` the snapshot date (must be within 12 months of `fetched`).

## Facts

`fact_sources` lists, per fact the task has, the ids of the sources that confirm it:
`applies_if`, `timing`, `steps`, `documents` (if any), `cost` (if present), `where` (if present),
`notes_if` (if present). For documents: `how_to_obtain`, `apostille_needed`, `translation_needed`.

- `verification: source_checked` only if every **hard** fact (applies_if, timing, cost, where,
  notes_if; all document facts) has sources from 2+ publishers that agree, one of them `law` or
  a Hebrew `official` page; every **soft** fact (steps, documents) has that or one `law`,
  Hebrew `official` or Hebrew `kol_zchut` source; and nothing is TODO or open for review.
- Otherwise `verification: unverified`, and each problem fact goes in `notes_for_review`:

```yaml
notes_for_review:
  - fact: timing
    issue: single source        # or: sources disagree / figure looks stale (2024 amount) / page unfetchable
    values:
      - { value: "within 90 days of arrival", source: nbn_post_aliyah }
```

- A conflict settled by law text (`law_wins`) or by the most recently updated source
  (`newer_wins`), whose other value is named in a visible field, is kept with `resolved: true`,
  `rule` and `shown_in`, the shown value first. It does not block `source_checked`. Newer-wins never
  settles a deadline; undated sources and "both are shown" stay open (C1.4). A conflict the
  content owner decided is `owner_decision` (C1.5). An `owner_decision` note also gives `follow` (what we follow,
  starting with the visible note's name, to which a year may be added, e.g. `the regulations (2025)`) and `reason` (the decision's
  one-line reason, lower case, e.g. `which are the binding text`). Readers see "We chose to follow
  <follow>, <reason>." at the end of its Source notes line; a test fails if the item's visible text
  says "We follow" something else.

## Scope and owner decisions

- v1 covers olim, including ezrach oleh and katin chozer. Returning residents: inventory only,
  as future work; no tasks, no years-abroad question.
- Rules that differ per health fund (or per bank / municipality) are recorded per organization,
  not as conflicts. A task may use the optional `health_fund` question (chosen or planned, or
  "Not sure") if it needs to.
- A question about receiving the absorption basket has a "Not sure" option (`unknown: true`),
  unless it can be derived from status where the law allows.
- `docs/gov-il-pages.md`: gov.il pages that would upgrade tasks, ranked by how many tasks each
  would upgrade (to be read later in a browser, one page at a time).

## Deadline conflicts

Show the earliest date as the deadline. Put a note (in `notes_if`/summary text the user
sees) that it may have been extended to the later date, and list both sources. A `notes_if`
note about the sources can be marked `source_note: true` (B1): it then shows under the collapsed
"Source notes", and the step's date line says "Sources differ on this date; see Source notes". Keep the item
unverified with the conflict in `notes_for_review` (open), unless law text settles it.

## Writing the task

- **Never invent.** If no fetched source gives a value (a deadline, a cost, an office), leave
  the task unverified and record the gap in `notes_for_review`. In a structured field (a timing
  offset, `apostille_needed`) write `"TODO: <what is missing>"`; in text the reader sees (steps,
  where, cost, notes) leave it out or say plainly whom to ask ("Ask Bituach Leumi which form to
  use"). `npm run validate` fails on a TODO in reader text. Don't turn "as soon as possible"
  into a number of days unless a source gives one; if a source only says "on arrival" or "in
  the first days", use a short window starting at day 0 and say in `notes_for_review` that the
  window is our reading of that wording.
- `timing.hard_deadline: true` only when a source states a legal deadline or a loss of rights.
- A step that comes up again whenever its situation does (before any lease, before each long stay
  abroad) uses `timing: { anchor: whenever, trigger: { en: "Before you sign any lease" } }`, with no
  `offset_days` or `hard_deadline` (owner decision 2026-12-12). It shows under "Whenever it
  applies", with the trigger instead of dates, and is never passed, overdue or checked off. Don't
  use it to avoid finding a date for a one-time step.
- `timing.offset_days` is relative to arrival unless anchored to another task or a fixed date.
  Use `age_on` when the source measures age on a date other than arrival.
- `applies_if` uses only question ids that exist (see `content/questions/`). Write rules for
  real answers only; never test for null or "not sure"; the engine handles skipped answers.
- `steps`, `summary`, `title`: plain English, our own words, second person ("Register...").
- `cost: { en: "Free" }` only if a source says it's free.
- One task per real step someone has to take. Benefits that arrive automatically become a
  task only if the person must check, claim, or provide something.
- File: `content/tasks/<category>/<id>.yaml`, file name = id.
- `notes_if` text that is mainly about the sources (they disagree, one is older, none says
  whether a group qualifies) gets `source_note: true`. A note that gives a rule and merely names
  its source stays a plain note.
- A date in the text that is meant to be in the past (a rule's start, a page's update date, a
  cohort cut-off, last year's season) goes in `historical_dates`, written as in the text.
  `npm run validate` warns about every other past date: when one passes, update the text.
- `priority_if` changes the priority for some answers (B1); presentation only, so no new fact.
- American spelling (license, center, counselor, program, recognized). Source titles stay as
  published.
