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
- S1 (staleness report) done: `npm run staleness`, `docs/staleness.md` (270 sources, 60 flagged;
  `doc_btl_form_6101` and `doc_health_fund_registration_form` are `source_checked` on an undated
  record). Reviewer lows left open: sort ties on the oldest last-updated date; the terminal line
  shows one date next to "no last-updated date"; no test of a fresh record of a stale URL; a row's
  title is the first item's.
- L1 (link sweep) done: the checker's challenge test fixed (Wikisource false positives); no dead
  link in use; the old procedure 1.001 snapshot is an owner question in `docs/blockers.md`.

## Run 2 (branch `auto/run-2`, from `auto/run-1`)

Owner decisions of 2026-12-10 recorded in `docs/blockers.md` (Resolved). New items A1.1 and C3 in
`docs/backlog.md`. Work on `auto/run-2`, not `auto/run-1` (CLAUDE.md still names run 1).
- A1.1 done (A1 now done): focus moves to the next section's heading when a change empties a
  section; ui-smoke checks it; dark-mode passes dropped (no dark theme). Reviewer lows left: the
  previous-section fallback is not exercised by ui-smoke; "page stays" allows half a screen.
- C3 done: English-license and kindergarten notes on `work_teaching_license` (unverified; one
  source each, open notes); no `regulated_profession` split (no separate kindergarten route found);
  special education out of scope. Reviewer: no high problems in round 2.

## Run 3 (branch `auto/run-3`, from `auto/run-2`)

- P2 done: `personas/teacher_english_2023.json`, `expect_text` in ui-personas, persona snapshots.
- C4 `[blocked]`: `docs/coverage/professions.md` committed (21 professions from procedure 6.116
  appendix 2, the Ministry of Aliyah page as read in C1.3, and Kol Zchut; scores; a batch of 10;
  2.1M to 5.7M tokens). The full official list needs the owner's browser read; questions in
  `docs/blockers.md`. Reviewer round 1 high (pharmacists credited to a source that doesn't name
  them) fixed, with the mediums and lows.

## Run 4 (branch `auto/run-4`, from `auto/run-3`)

- T2 done: teacher translation rule (owner decision: the Ministry of Education's page wins).
- C4b done, so C4 is done: the map is complete against the Ministry of Aliyah page (owner's browser
  read, `docs/research/gov-il-pass-4.md`). Open: the sports entry's Hebrew name (blockers.md).

- Q1 done: the profession question lists all 44 professions grouped by licensing body, with a
  search box; `work_license_general` and the document refund cover every answer with no task.
- V1 done: all nine licensing tasks stay unverified (placement timing windows; single-publisher
  facts behind gov.il 403s). Notes in `docs/research/verification/`; owner questions in blockers.md.

- R1 done: draft tasks for dentists, pharmacists, physiotherapists, occupational and speech
  therapists (unverified; notes in `docs/research/r1/`; owner decisions in blockers.md).
  Token cost (subagent tokens as reported): research 1,120,816 (dentist 200,475; pharmacist
  214,086; physiotherapist 243,368; occupational therapist 258,398; speech therapist 204,489),
  review 219,128 (two rounds), total 1,339,944, plus the main session's own merging and checks
  (not measured). The C4 estimate for a batch of five was about 1.05M-2.85M.

## Next step

Stopped before R2, as the owner asked: report R1's token cost and wait. R2 (research batch B:
insurance and pension agents, real-estate brokers, tax advisers, investment advisers, dietitians)
starts only when the owner says so.

## Run 5 (branch `auto/run-5`, from `auto/run-4` at `aaecbb1`)

The owner asked for `auto/run-5` from `master` after merging run 4. The merge had not landed after
two hours of polling, so `auto/run-5` was branched from `auto/run-4`'s last commit (the same
content the merge brings in). If `master` gets the merge, `auto/run-5` still merges cleanly on top.

- R2 done: research notes `c1ec0d1` (`docs/research/r2/`), drafts `e6c6e93`. Five unverified tasks:
  `work_license_insurance_pension_agent`, `_real_estate_broker`, `_tax_adviser`,
  `_investment_adviser`, `_dietitian`. `work_license_general` and `work_license_allied_health`
  narrowed. Reader names for the new publishers (`gov_finance`, `gov_capital_market`, `gov_isa`,
  `gov_justice`, `gov_welfare`) with a test; same-publisher sources told apart by year in Source
  notes. Persona `licensed_professions_2026`. Conflicts WORK-25 to WORK-31; owner questions under
  "R2 decisions still open" in `docs/blockers.md` (including WORK-24 for dietitians: 7 days shown
  until confirmed). Reviewer: 3 rounds, no high in round 3 (its medium and first low fixed too).
- R2 token cost (subagent tokens): research 919,797, review 351,874; total 1,271,671.
  - Research: insurance and pension agents 220,534; real-estate brokers 149,288; tax advisers
    167,546; investment advisers 202,808; dietitians 179,621.
  - Review: round 1 187,353; round 2 92,113; round 3 72,408.

- Owner fixes of 2026-12-11 (on `auto/run-5`): the tax adviser task states the law's 12-month
  internship in Israel; dietitians show 14 days to ask to see a failed exam (law wins), with the
  procedure's 7 days in a source note, like physiotherapists and occupational therapists (their notes
  now cite the decision). `docs/blockers.md` Resolved.

## Run 6 (branch `auto/run-6`, from `master` at `f192149`)

- 2026-12-11: the owner approved a one-time merge of `auto/run-5` into `master` by Claude
  (fast-forward, all five checks passed, pushed). Deploy run 48783381134: success.
- G1 done: `2fae0fe`, `docs/coverage/topics.md`. 156 topics in 21 life areas from the 2023 guide's
  table of contents (read from the owner's download; gov.il serves a Cloudflare challenge),
  NBN's checklists and Life in Israel sitemap pages, and Kol Zchut's olim portal. 52 full,
  21 partial, 83 none. Batches proposed: H1 everyone's first months (about 1.0M-1.5M tokens),
  H2 work and money (1.2M-1.8M), H3 family and personal status (1.05M-1.6M). Owner questions
  under "G1 decisions still open" in `docs/blockers.md`. Reviewer: round 1 one high (bagrut
  marked "none" though a task covers it) and three mediums, all fixed; round 2 no high or medium,
  its low fixed. Review cost 187,495 subagent tokens.

- 2026-12-12: owner's G1 decisions recorded in `docs/blockers.md` (Resolved); backlog H1, PRE1,
  H2, H3 added (`477d3e8`).
- H1 done: research notes `b6633a2` (`docs/research/h1/`), drafts in the next commit. Six unverified
  tasks: `housing_rental_lease_check`, `btl_online_account`, `btl_report_stay_abroad`,
  `emergency_numbers_and_alerts`, `customs_declare_cash_on_arrival`, `health_oleh_copay_ceiling`.
  Publisher names `mda`, `home_front_command`. Conflicts MOIA-14, BTL-6, HEALTH-7, CUSTOMS-7 to 10,
  HOUSING-3. Owner questions under "H1 decisions still open" in `docs/blockers.md`. Reviewer:
  round 1 one high (stay-abroad cost ignored the oleh exemption) and five mediums, fixed; round 2
  no high, its medium and low fixed.
- H1 token cost (subagent tokens as reported): research 880,096 (renting 166,533; Bituach Leumi
  206,196; emergency numbers 152,928; cash 140,212; health-fund ceiling 214,227), review 302,690
  (round 1 145,343; round 2 157,347); total 1,182,786, plus the main session's own work (not
  measured). Estimate was about 1.0M-1.5M.

- PRE1 done: `apply_for_aliyah` (unverified; window 300 to 30 days before arrival; reuses four
  documents; ezrach oleh and katin chozer notes). Conflict PRE-1 (UK applicants). Provisional
  answers under "PRE1 decisions" in `docs/blockers.md`. Reviewer: round 1 no high, five mediums
  fixed; round 2 no high, one medium (the guide covers the katin chozer too) and lows fixed.
  Cost: research 172,288, review 140,712 (85,493 + 55,219); total 312,999 subagent tokens.
- 2026-12-12 evening: the owner's order is PRE1, then W1 ("Whenever it applies"), then U1 on
  `auto/ui-1` (from `auto/run-6`; spec `docs/specs/u1-ui.md`), then the letter explainer (L0,
  L-test, L1..., L-app) on `auto/letters-1` from `auto/ui-1`. L0's research map was drafted in the
  session scratchpad (229,287 subagent tokens) and goes into `docs/coverage/letters.md` on
  `auto/letters-1`.

- W1 done: `timing.anchor: whenever` with a `trigger` (schema, validator, engine phase
  "whenever", app section "Whenever it applies": never passed, overdue, urgent or done, no
  checkbox; a stored done date is ignored). `housing_rental_lease_check` and
  `btl_report_stay_abroad` converted. Tests in `tests/engine/whenever.test.ts`,
  `tests/app/whenever.test.ts`, validator. Reviewer: round 1 one high (a stored done date still
  showed as done) and two mediums, fixed; round 2 no high or medium. Review cost about 67,198 +
  round 2 subagent tokens (main-session build work not measured).

## U1 (branch `auto/ui-1`, from `auto/run-6` at `0a668cc`)

- U1 done: the "Next up" home (day count, progress ring, hero with Bring and Mark done, Coming up,
  lines for No rush, Whenever it applies and Not yet scheduled), the full list at `#list` (compact
  rows that expand in place, sticky progress bar and section chips, 3 rows then "Show N more"),
  the details view at `#step/<id>` (everything a step has), design tokens in `web/tokens.css`,
  Inter bundled, 44px touch targets, the disclosure fix (notes inside the expanding part, tested).
  ui-smoke and ui-personas check the home (hero and counts against the engine) and the full list;
  `npm run ui-screenshots` saves 18 PNGs to `docs/ui/` (gitignored). Provisional choices under
  "U1 decisions" in `docs/blockers.md`. Reviewer: round 1 one high (touch targets) and five
  mediums, fixed; round 2 no high, two mediums and lows fixed.
- U1 token cost: review 138,491 subagent tokens (86,071 + 52,420); the build was the main
  session's own work (not measured by the harness).

## Letter explainer (branch `auto/letters-1`, from `auto/ui-1` at `b2da62a`)

- L0 done: `docs/coverage/letters.md` (15 senders, 65 letter types with R+C+A scores, sources,
  batches L1-L7, the catalog schema, open questions), `schema/letter.schema.json`,
  `src/letters/` (types, text normalizing, validator on the shared verification helpers; run by
  `npm run validate`), `tests/letters/validate.test.ts`. Provisional answers under "L0 decisions"
  in `docs/blockers.md` (markers exact, prefixed forms listed; entries unverified until an official
  source shows their markers). Reviewer: round 1 four highs (verification rules), fixed; round 2 no
  high, two mediums and lows fixed.
- L0 token cost: research map 229,287; review 86,488 + 62,863; total 378,638 subagent tokens.
- W1 review round 2 was 45,059 subagent tokens.

- L-test done: `src/letters/match.ts` (`matchLetter`: a heading is required, the sender's name
  makes it medium, a supporting phrase or form number makes it high, an excluded phrase rules it out;
  `bestLetter`: one medium or high answer, or none on a tie), `tests/letters/fixtures/` (a synthetic
  catalog and fictional letters with TEST headers and impossible ID numbers, near-misses included),
  `tests/letters/match.test.ts` (each fixture matches exactly one entry or none; every real entry
  in `content/letters` must have a fixture; the app never imports the fixtures). Reviewer: no high;
  two mediums (test gaps) and lows fixed.
- L-test token cost: review 36,643 subagent tokens.

- L1 done (batch 1 of item 25): 9 letter types in `content/letters/`, all unverified drafts:
  Bituach Leumi debt balance notice, reminder, payment demand, benefit-claim decision, overpaid
  benefit repayment; arnona bill (90 days to object, from the law), oleh discount decision, first
  demand, demand to pay at once. The non-workers' payment booklet (BL-04) is held back (its name is
  on Kol Zchut only; draft in `docs/research/letters/drafts/`). New marker group `topic` (a subject
  word must appear). Fixture letters for each entry plus 13 near-misses and overlaps. Notes in
  `docs/research/letters/`; decisions under "L1 decisions" in `docs/blockers.md`; conflicts
  LET-1..3. `check-links` now covers letter sources (0 dead). Reviewer: round 1 two highs
  (booklet markers, generic arnona markers), fixed; round 2 no high, mediums and lows fixed.
- L1 token cost: research 466,653 (Bituach Leumi 258,614, arnona 208,039); review 105,459 +
  69,049; total 641,161 subagent tokens.

- L2 done (batch 2 of item 25): 8 letter types, all unverified drafts: water disconnection
  warning (21 days, the Water Authority's rules and their official form texts) and decision (30
  days), water bill, arnona objection answer (30 days to appeal, law), Form 106, IDF first order
  (new deadline kind `on_letter`: the order gives its own date), registered mail notice, subsistence
  certificate. Held back: sal klita stopped abroad (no source says a letter exists) and the customs
  parcel notice (markers on Kol Zchut only). Matcher: equal-confidence matches give no single
  answer (the reader picks). 17 letter types in the catalog. Decisions under "L2 decisions" in
  `docs/blockers.md`; conflicts LET-4, LET-5. Reviewer: round 1 four highs, round 2 three highs
  (caused by round-1 excludes), round 3 no high; mediums and lows fixed or recorded.
- L2 token cost: research 494,387 (part A 247,912, part B 246,475); review 121,339 + 84,527 +
  69,089; total 769,342 subagent tokens.

- L-app done (item 26): "Explain a letter" from Next up (`#letter`, `#letter/<id>`): photo read
  on the device (tesseract.js 7 with the Hebrew model, served from `dist/ocr/`, no CDN) or pasted
  text; the explanation from the catalog with what matched and how sure; "Not this letter?",
  "Choose the type yourself", "None of these" (honest no-match card with the sender's contacts);
  "Add to my checklist" with the last day worked out from a confirmed date (from + N - 1); saved
  letters (type and dates only) on Next up and the full list; About page section and licenses.
  ui-smoke runs the flow at 390 and 1280 and a real OCR run; ui-personas opens every letter type.
  Reviewer: round 1 no high, 6 mediums fixed, lows fixed or recorded ("L-app decisions").
- L-app token cost: review 86,947 subagent tokens (the build used no subagents).

- L3 done (batch 3 of item 25): 7 letter types, all unverified drafts: the new administrative
  traffic fine notice (30 days to object, law; covers the double fine), the trial-option ticket (30
  days to ask for cancellation, law), the Fines Collection Center demand (date on the letter), the
  traffic tribunal decision, the city parking ticket (30 days, law), the license renewal fee slip
  and the vehicle license fee (no fixed days). 24 letter types in the catalog. Decisions and gaps
  under "L3 decisions" in `docs/blockers.md`; LET-20. Reviewer: round 1 one high (a traffic-court
  summons read as a ticket), round 2 no high; mediums fixed.
- L3 token cost: research 500,316 (part A 270,674, part B 229,642); review 140,891 + 71,255;
  total 712,462 subagent tokens.

- L4 blocked in part (batch 4 of item 25): `fines_center_installment_decision` (TF-05; objection
  within 30 days, law) is in the catalog (25 letter types). The six Execution Office entries (9
  catalog types with two merges) are held back in `docs/research/letters/drafts/l4/` after 3 review
  rounds: the first warning's one-word title "אזהרה" gives confident wrong answers between
  Execution Office letters, and the forms' printed text isn't online to test against. Details and
  what is needed under "L4 blocked" in `docs/blockers.md`.
- L4 token cost: research 590,570 (part A 294,918, part B 295,652); review 150,020 + 53,474 +
  67,627; total 861,691 subagent tokens.

- L5 blocked in part (batch 5 of item 25): `civil_claim_filed` (CT-03; defense within 30 days of
  delivery) and `bank_aggravated_restriction_notice` (BK-03) are in the catalog (27 letter types).
  Six entries are held back in pairs in `docs/research/letters/drafts/l5/` after 3 review rounds
  (small claim and its judgment; the returned-checks warning and the bank's restriction notice;
  purchase and betterment tax): each round's excludes fixed the probes and broke other real
  wording. Details and what is needed under "L5 blocked" in `docs/blockers.md`.
- L5 token cost: research 531,737 (part A 267,279, part B 264,458); review 131,886 + 92,659 +
  73,570; total 829,852 subagent tokens.

- L6 blocked in part (batch 6 of item 25): `tax_work_grant_repayment_demand` (TX-10; repay within
  90 days, law s. 13(a)) is in the catalog (28 letter types). Held back after 3 review rounds in
  `docs/research/letters/drafts/l6/`: the income tax assessment notice (TX-04/TX-08), the work grant
  decision (TX-09), Bituach Leumi's garnishment order and its cancellation (BL-08, BL-09). Held back
  for lack of an official marker: TX-03, TX-05, TX-11, BL-07. Details under "L6 rows held back" and
  "L6 blocked" in `docs/blockers.md`.
- L6 token cost: research 524,511 (part A 266,501, part B 258,010); review 100,508 + 87,401 +
  68,672; total 781,092 subagent tokens.

- L7 blocked (batch 7 of item 25): no new letter type. `arnona_garnishment_order` (AR-10, form 9's
  title) was held back after review round 1 (21 confident wrong answers: other collectors' form-9
  orders naming a city, the same overlap that held back L6's Bituach Leumi order); the other nine
  rows have no official marker. Details under "L7 blocked" and "L7 rows held back" in
  `docs/blockers.md`.
- L7 token cost: research 183,811; review 79,285; total 263,096 subagent tokens.
- Item 25 marked `[blocked]` in `docs/backlog.md`: all seven planned batches are handled.

- Re-review of the committed catalog after the hold-backs (Stop-hook request): the three entries
  kept from L5/L6 were held back too (25 letter types, all from L1-L3); every entry whose sender can
  garnish now excludes garnishment-order, cancellation and Execution Office wording; the reviewer's
  probes are test letters. A residual gap (orders headed only "צו עיקול" in other wording) needs the
  owner's matcher decision: "Letters: garnishment documents ..." in `docs/blockers.md`. Review cost:
  111,524 + 72,589 = 184,113 subagent tokens.

- Seizure rule (508af2e) and a final review: the review found 37 confident wrong answers in 51 new
  letters across most of the 25 types. The cause is structural (a heading counts anywhere in the
  text), so exclusion lists can't close it. Recorded with options under "Letters: garnishment
  documents ..." in `docs/blockers.md`; the merge of `auto/letters-1` should wait for that decision.
  Review cost: 72,589 + the final pass (not reported).

- Item 26a (owner decision of 2026-12-13: header rule, up to 3 candidates and "None of these",
  `?letters=1` flag) built and **blocked after 3 review rounds**. Round 1: 8 wrong leads in 54 new
  letters (wrapped text); round 2: 17 of 54 (titles quoted mid-sentence, body subject words);
  round 3: 5 of 23 ("אל עיריית" recipient lines, subject lines citing another letter, "על" opener).
  Each round's highs were fixed; the round-3 fixes are made and give 0 wrong leads on all four
  probe sets (owner's 51, 54, 54, 23: now test fixtures), but they had no fourth review. The
  screen leads ("This looks like") only with a good fit; possible fits are listed without a lead.
  The seizure stopgap is gone; all 20 held-back L4-L7 drafts are back in `content/letters/` (45
  types). The feature is hidden on the live site without `?letters=1`. Details, known gaps and
  what's needed: "Letters: owner decision 2026-12-13 applied" in `docs/blockers.md`. Review cost:
  112,111 + 122,689 + 158,593 = 393,393 subagent tokens (main thread not measured).

**Next step:** wait for the owner: test "Explain a letter" at `?letters=1` with real letters, and
say whether to run a fourth review round on the round-3 fixes or accept them (item 26a is
`[blocked]`). Item 27 (H2) is next in the backlog but is outside this run's goal.

## Run 7 (branch `auto/run-7`, from `auto/mcp-1` at `de814a5`)

- 2026-12-13: the owner approved a one-time merge: `auto/letters-1` merged into `auto/mcp-1`
  (`b5ce63e`, package files kept from both sides), then `master` fast-forwarded and deployed (green;
  "Explain a letter" hidden on the live site without `?letters=1`). Run 7's goal: U2, N1, H2, H3.
- U2 done (`8b7d7aa`): Next up by earliest deadline (Essential breaks ties), progress counts steps
  with a date, Clear my data in Your privacy, 3-line hero clamp on phones, two columns at 1100px,
  `docs/ui` re-captured. Reviewer: no high; mediums and lows fixed. Review cost 65,174 subagent
  tokens.
- N1 `[blocked]`: not defined anywhere (`docs/blockers.md` "N1").
- H2 done: research notes `345c87e`, drafts `1c483b0`, review fixes `3e37a2e` and the next commit.
  Six unverified tasks: `work_employee_rights_check`, `tax_coordination`, `btl_unemployment_benefit`
  (whenever steps), `tax_us_return_and_fbar`, `moia_business_support`,
  `tax_foreign_income_exemption_end`. Publisher names `gov_taasuka`, `irs`, `fincen`, `us_congress`,
  `us_embassy`. Conflicts WORK-32, TAX-5, USTAX-1, USTAX-2, MOIA-15 (MOIA-9, BTL-2 updated). Owner
  questions under "H2 decisions" in `docs/blockers.md`. Reviewer: round 1 one high (content
  inventory and sources not updated) and six mediums, fixed; round 2 no high, two mediums (a source
  note overstating NBN, one long sentence) and lows fixed.
- H2 token cost (subagent tokens): research 940,178; review 136,076 + 89,928; fixes 175,981; total
  1,342,163 (estimate 1.2M-1.8M).
- H3 done: research notes `97da508`, drafts `105a659`, review fixes `736c016` and the next commit.
  Eight unverified tasks: `family_new_baby_israel`, `family_register_baby_us_canada`,
  `family_prove_jewish_status`, `family_marry_in_israel`, `btl_disability_olim`,
  `btl_disabled_child_allowance` (whenever steps), `health_tipat_chalav_register`,
  `health_school_vaccinations`. Publisher names `us_state`, `canada_ircc`, `canada_parliament`,
  `gov_rabbinical_courts`, `itim`, `gov_religious_services`, `rishon_lezion_religious_council`.
  Conflicts PB-1, PB-2, JS-1, JS-2, MAR-1 to MAR-4, TC-1 to TC-3, DIS-1. Owner questions under
  "H3 decisions" in `docs/blockers.md` (new questions: expecting a baby, other citizenships,
  religion or marriage plans, disability; the `child_special_needs` help text). Reviewer: round 1
  two highs (demo tests timing out in the full suite; the disabled-child step used a sensitive
  question whose help text promises a single use) and eight mediums, fixed; round 2 no high, one
  medium (ezrach oleh and katin chozer families dropped from the disabled-child step) and lows fixed.
- H3 token cost (subagent tokens): research 976,987; integration 160,504; review 152,133 +
  102,921; fixes 153,555; total 1,546,100 (estimate 1.05M-1.6M).
- Open low: `docs/coverage/topics.md` marks the H3 topics covered but not the H2 ones.

**Next step:** run 7 is finished: U2, H2 and H3 done, N1 blocked (not defined). Wait for the owner:
review and merge `auto/run-7`, answer "N1", "H2 decisions" and "H3 decisions" in `docs/blockers.md`.

## Run 8 (branch `auto/run-8`, from `master` at `25e9e36`)

- 2026-12-13: the owner approved fast-forwarding `master` to `auto/run-7` (`25e9e36`); pushed, deploy
  run 49128060791 green. Owner decisions on H2, H3 and N1 recorded in `docs/blockers.md` (Resolved,
  "Owner decisions, 2026-12-13, H2/H3/N1"); backlog N1 defined (item 30) and D2 added (item 31).
- N1 done: the "Take a number" start screen (`renderStart`, `src/app/landing.ts`, design
  `docs/specs/n1-take-a-number.html`). Numbers from the content: steps (Now serving), life areas
  (the ticket; the mockup's "001" dropped as made up), distinct cited source pages (the stamp says
  "Cited", not "Checked": only 2 items are source_checked), questions ("up to N"). The example
  checklist (`#example`) is the family persona moved to today, read-only and never saved. Next up's
  toolbar has "Start screen" (`#start`); the start screen's "Clear and start over" clears. Space
  Grotesk and Share Tech Mono bundled. ui-smoke and ui-personas cover the start screen and the
  example at 390 and 1280 (axe included). Reviewer: no high; five mediums (Back from the example,
  "Answer this" in the example, a sources claim, two "Start over" labels, missing checks) and
  three lows fixed. Review cost 89,325 subagent tokens.

- D2 done (`340b194`, `bb2a4d0`, `ee5345c` and the next commit): yearly steps in the engine
  (`timing.repeat: yearly`, `<task>@<year>`, at most 4 years, leap-year safe windows) for the US
  return/FBAR and the self-employed return; USTAX-1 resolved (`law_wins` with
  `law_order: statute_over_regulation`); six optional questions (`marriage_plans`, `expecting_baby`,
  `has_disability`, `multiple_income_sources`, `employer_location`, `other_citizenships`),
  `planning_self_employed`, `child_special_needs` widened, and the gating; `current_amounts` links and
  "as of" amounts; the same-sex marriage line; TC-1 Source note; vaccination-record wording; the age-5
  line; the rabbinical courts' gov.il link only. Family persona answers the new questions. Reviewer:
  round 1 one high (other_citizenships help text) and six mediums, fixed; round 2 no high, two
  mediums and two lows fixed. Follow-ups for the owner: "D2 follow-ups" in `docs/blockers.md`.
  Review cost 141,911 + 61,882 subagent tokens.

**Next step:** run 8 is finished (A, B, N1 and D2 done). Wait for the owner: review and merge
`auto/run-8`; item 32 (Revacha) is blocked on a browser read of the Hebrew Ministry of Welfare page
(`docs/blockers.md`).
