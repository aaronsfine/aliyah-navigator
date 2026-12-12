# L5 letters, part B: courts and land taxes (CT-01, CT-02, CT-03, TX-01, TX-02)

Fetched 2026-12-13. Researcher: L5 part B agent. Map rows: `docs/coverage/letters.md`, sections
"11. Courts" and "2. Tax Authority". Part A (bank check-restriction letters) is in `l5-a.md`.
Raw page text was kept only in the session scratchpad, not in git. Everything below is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| CT-01 | `content/letters/small_claim_filed.yaml` | Accepted, `unverified` (5 open notes) |
| CT-02 | `content/letters/small_claims_judgment.yaml` | Accepted, `unverified` (5 open notes) |
| CT-03 | `content/letters/civil_claim_filed.yaml` | Accepted, `unverified` (6 open notes) |
| TX-01 | `content/letters/purchase_tax_assessment.yaml` | Accepted, `unverified` (5 open notes) |
| TX-02 | `content/letters/betterment_tax_assessment.yaml` | Accepted, `unverified` (5 open notes) |

Nothing held back. CT-03 was the candidate to hold back (gov.il service pages unreadable), but its
markers rest on the Civil Procedure Regulations 2018 and the courts' own Q&A PDF, not on Kol Zchut,
and the probes below found no confident wrong answer. No real letter of any of these types was seen.

## Sources read (all fetched 2026-12-13)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| REGS-SMALL | he.wikisource.org, תקנות שיפוט בתביעות קטנות (סדרי דין), תשל״ז–1976 (API wikitext; regs 1-18, schedule) | gov_justice | law | he | page revision 2026-03-09 |
| REGS-CIVIL | he.wikisource.org, תקנות סדר הדין האזרחי, התשע״ט–2018 (API wikitext; regs 9-14, 30, 78-81, 129-137, 179, first schedule) | gov_justice | law | he | page revision 2026-10-09 |
| LAW-RET | he.wikisource.org, חוק מיסוי מקרקעין (שבח ורכישה), התשכ״ג–1963 (API wikitext; ss. 1, 7A, 9(e), 73, 78-94C) | knesset | law | he | page revision 2026-09-30 |
| COURTS-DEFENSE | gov.il BlobFolder PDF statement_of_defense_in_small_claims.pdf: the small claims defense form (old Form 3, "second edition") | gov_courts | official | he | none shown |
| COURTS-QA | gov.il BlobFolder PDF commonqa.pdf: the courts' Q&A on the new Civil Procedure Regulations, 1.1.2021 | gov_courts | official | he | dated 1.1.2021 in its title; no update date |
| COURTS-MEDIATION | gov.il BlobFolder PDF attachment1smallclaim.pdf: appendix A, the court's letter referring a small claim to mediation (used only for an adversarial probe) | gov_courts | official | he | none shown |
| TAX-GUIDE | gov.il BlobFolder PDF Guides_knowrightinland_2026.pdf: the Tax Authority's guide for sellers and buyers of land rights, 18th edition, April 2026 (sections ז, ח and the contact page) | gov_tax | official | he | April 2026 (recorded as 2026-04-01; only the month is printed) |
| KZ-SMALL | Kol Zchut: הגשת תביעה קטנה | kol_zchut | kol_zchut | he | 2026-07-01 |
| KZ-PURCH | Kol Zchut: שומת מס רכישה | kol_zchut | kol_zchut | he | 2026-12-06 |
| KZ-SHEVACH | Kol Zchut: שומת מס שבח | kol_zchut | kol_zchut | he | 2026-12-09 |

Kol Zchut's API answered with a Cloudflare challenge (403) this time; the three pages were read as
ordinary pages through a web fetcher instead, and their dates are the "last modified" lines shown.

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| gov.il service pages: filing_a_small_claim, statement_of_defense_in_small_claims, ordinaty-procedure-filing-a-statement-of-claim, real-estate-tax-7013 | 403 Cloudflare. Not worked around. |
| gov.il BlobFolder filing_a_small_claim.pdf (the claim form linked from the regulations) | 404 |
| Kol Zchut API (`/w/he/api.php`) | 403 Cloudflare challenge. Not worked around. |
| he.wikisource.org, חוק בתי המשפט (the small claims ceiling, s. 60; settlement judgments, s. 79A) | API rate limit ("too many requests"); not retried. The ceiling is not stated in any entry. |

## Per letter

### CT-01 Small claim filed against you (`small_claim_filed`)

- REGS-SMALL: the court is a Magistrate's Court the Minister of Justice authorized as a small
  claims court (reg. 1). A claim is opened by filing a claim (reg. 3); for proceedings opened from
  2025-04-11 its heading has the parties' details and the remedy, its body the place, remedy,
  reasons, documents, witnesses, preferences on a remote hearing or a decision on the papers, and the
  number of small claims filed in the past year, up to five pages, with a truth statement. The court
  clerk attaches a summons (Form 2) to the copy of the claim (reg. 4(a)); the summons invites the
  defendant to file a defense within 30 days of service and to appear on the set date if a defense
  was filed (reg. 4(b)). Defense: the old Form 3, or for new proceedings a heading and body with the
  defendant's response, reasons, documents, witnesses, preferences, truth statement, five pages
  (reg. 5); a counterclaim can be added, and the claimant then has 30 days to answer it; third-party
  notice possible. Fee 1 percent of the claim, at least 50 shekels (reg. 6). If the claim was not
  served by the clerk 60 days before the hearing, the claimant must serve it at least 40 days
  before (reg. 7(b1)). No defense in time: judgment on the claim alone, though the court may still
  hear both sides (reg. 10). Non-attendance: neither side, claim struck out; defendant absent,
  judgment on the claim if the claimant confirms it; claimant absent, claim dismissed (reg. 11).
  Periods count from service; from the hearing if decided in the parties' presence; court recess
  counts (reg. 16A, new proceedings).
- COURTS-DEFENSE: the form is headed with the case number, the hearing date and time and the judge,
  then "the small claims court in ___", then the title "defense", then the defendant's and
  claimant's details, the response, the reasons, and a box for an attached counterclaim.
- KZ-SMALL: ceiling 39,900 shekels as of January 2026 (not used: changes yearly); defense within
  30 days of receiving the claim; without a defense the claimant can ask for a judgment, but the
  court usually lets the defendant argue at the hearing; counterclaim and third party, 30 days;
  lawyers only in special cases or with permission; non-lawyer representatives need permission;
  Arabic interpreter requests 7 days before; online filing on the Judicial Authority's site; free
  volunteer help desks at the courts; phone numbers including *3852 (national information and
  service center).
- Markers: headings are the regulations' names of the two documents; the court's name as printed on
  the official form; topic requires the small claims words (with the prefixes ל and ב, as printed
  in the court's name); a charge sheet and Execution Office names excluded.

### CT-02 Small claims judgment (`small_claims_judgment`)

- REGS-SMALL: "decision" includes a judgment (reg. 1). A decision given in a party's absence can
  be cancelled on a request filed within 30 days of the day it was served, on conditions the court
  sets (reg. 12). The judgment is given at the end of the hearing, or within 7 days; brief reasons;
  it must state how it can be challenged, including the deadline (reg. 15). Permission to appeal a
  judgment, or a decision on a cancellation request: 15 days from the judgment (old), 30 days for
  proceedings opened from 2025-04-11 (reg. 16(a)); if permission is given, the request becomes the
  appeal; the civil regulations' appeal chapter applies (reg. 16(b)-(c)).
- KZ-SMALL: no automatic appeal; a request for permission to appeal to the district court in the
  same district; 15 or 30 days by the opening date; counted from the decision if given in the
  parties' presence, otherwise from delivery; fee; no appeal from a settlement judgment under Courts
  Law s. 79A; cancellation of a judgment given without a defense within 30 days "of the judgment",
  with a justified reason (conflict with reg. 12 on the starting day, see the entry's notes).
- Markers: "פסק דין" is generic, so the topic requires either the appeal words (reg. 15(c) makes a
  judgment state them) or the words for a judgment without a defense or attendance. Execution Office
  names excluded (its warnings quote judgments "given without a defense").

### CT-03 Civil claim in a Magistrate's or District Court (`civil_claim_filed`)

- REGS-CIVIL: a proceeding opens with a claim, answered by a defense, filed within 60 days of
  service of the claim (120 in medical malpractice), extendable for good reason (reg. 9(a)-(b));
  three parts (heading, summary, details) with page limits by court (reg. 9(c)-(d)); the claim's
  heading lists the court, parties, lawyers, contact details, the kind and subject of the claim, the
  remedies and value, the court fee, related proceedings, and the summons on Form 2 (reg. 10); the
  defense's heading includes the court, the case number and the last day for filing it (reg. 12);
  facts not denied explicitly and in detail are treated as admitted, except damages (reg. 14(b));
  fast track for claims up to 75,000 shekels (except class actions, road-accident and bodily-injury
  claims) and evictions from rented property (reg. 78); fast-track defense within 45 days (reg.
  80(a)); eviction defense within 30 days (reg. 81(b)); judgment without a defense: the court may
  ask for proof or give judgment on the claim alone (reg. 130); cancellation of a one-sided decision
  on a request within 30 days of its service (reg. 131); appeal within 60 days of service (reg.
  137); periods count from service, court recess not counted (reg. 179). Form 2 and Form 4A are both
  titled "summons" (Form 4A for a request that opens a proceeding).
- COURTS-QA (2021): the regulations cover Magistrate's, District and Supreme Court civil cases, and
  apply with adjustments to family, labor (some chapters), youth and small claims proceedings; the
  three-part structure; the old opening form was abolished; defense periods 60 / 120 / 45 (fast
  track up to 75,000) / 30 (eviction); appeals within 60 days of service; e-mail after 17:00 counts
  as served the next working day.
- Deadline shown: 30 days (the earliest track), with the other tracks in the text, since a
  defendant may not know the track. Contacts: Kol Zchut's *3852 (named there as the courts'
  national center).

### TX-01 Purchase tax assessment (`purchase_tax_assessment`) and TX-02 Betterment tax assessment (`betterment_tax_assessment`)

- LAW-RET: purchase tax is on the buyer (s. 9(a)) and is treated like the tax (betterment tax) for
  all purposes except some exemptions (s. 9(e)). Declarations within 30 days of the sale (s. 73).
  A declaration counts as a self-assessment; within 20 days the director sends a notice of the tax
  owed under it, which counts as an assessment notice under s. 86 (s. 78(a)); within 8 months the
  director may confirm it, or assess by best judgment where there are reasonable grounds to think
  the declaration wrong, or correct an arithmetic error (s. 78(b)); the same for buyers (s. 78(c)).
  A best-judgment assessment must give reasons and the method, and only after a reasonable chance
  to be heard (s. 79A). No declaration: the director may demand one, then assess (s. 82). The
  assessment notice lists the deductions and additions allowed, the purchase and sale values and the
  tax (s. 86). Objection in writing, reasoned, stating the undisputed tax and how it was calculated,
  within 30 days of delivery of the assessment notice; extension if absent from the country, ill or
  another reasonable cause (s. 87(a)); decision within 8 months, or 30 days after all documents were
  provided, whichever is later, extendable to a year (s. 87(d)); 12 months for an assessment without
  a declaration (s. 87(e)); no decision in time = accepted (s. 87(f)); no rejection without a hearing
  (s. 87(g)); the assessor does not decide the objection (s. 87A). Appeal (arar) to an appeals
  committee within 30 days of delivery of the decision (s. 88); the committee (a judge chairs it)
  can confirm, reduce, raise or cancel (s. 89); appeal on a point of law to the Supreme Court within
  45 days (s. 90). Payment: on a s. 78(a) notice, within 60 days of the sale (or later where s. 51
  applies) (s. 90A); on an assessment notice, the balance within 15 days of delivery; after an
  objection, the undisputed amount within 30 days (s. 91(a)); after a decision on an objection, 15
  days, or 30 for the undisputed amount after an appeal (s. 91(b)); after the committee, 45 days
  (s. 91(b1)). Collection under the Taxes (Collection) Ordinance, including seizure (s. 92).
  Linkage and interest on tax not paid within 60 days of the sale (s. 94); late-payment fine per
  week of delay, starting 14 days after delivery of the assessment (s. 94B; rate conflict, LET-60).
- TAX-GUIDE (April 2026): the same steps in plain words: the notice of the tax amount within 20
  days, deemed an assessment; the office assesses both betterment and purchase tax within 8 months
  by the self-assessment or best judgment, inviting the seller or buyer first; the assessment notice
  details the assessment and the tax; objection within 30 days on form 7013, detailed, with the
  undisputed amount, online only (since 2020-09-01) through a lawyer's Shevach.net or the Tax
  Authority's website; decision within 8 months (or a year); appeal to the appeals committee at the
  district court within 30 days, with a fee; Supreme Court within 45 days; correction within 4 years
  on form 7085; payment of self-assessed tax within 60 days of the deal, the balance of an
  assessment within 15 days, the undisputed amount within 30 days after an objection; linkage and
  interest; fines (0.2 percent a week for late payment); the information center at *4954 extension
  2, 1-2222-4954 and 02-5656400.
- KZ-PURCH / KZ-SHEVACH: the notice of the tax amount within 20 days; best-judgment assessments
  with a hearing; objection within 30 days on form 7013, reasoned, with the undisputed amount;
  decision (purchase page: within a year; betterment page: 8 months, extendable by 4); deemed
  accepted; appeal to the committee within 30 days, fee; Supreme Court 45 days; correction within 4
  years on form 7085; *4954. Neither page gives payment dates or late consequences.
- Markers: headings are the law's names for the notices; sender names are the real estate taxation
  office's names (not "רשות המסים", which income tax letters also carry); topic requires purchase or
  betterment tax; the objection decision, appeals committee papers (which name the appellant) and
  income tax letters (the assessing officer) are excluded. A notice that names both taxes ties.

## Probes (scratch, against the full catalog including part A's bank entries)

16 fictional letters (`fixtures.ts`, kept outside git for the parent to merge): 10 positives (two
per entry) and 6 near-misses (a traffic court summons, a traffic tribunal decision, an Execution
Office warning quoting a small claims judgment given without a defense, an arnona objection answer, a
Bituach Leumi claim decision that mentions a labor court claim, a purchase-tax notice quoting the
seller's betterment assessment). All pass: each confident match set equals the expected one, and
the purchase/betterment quote ties (the reader picks).

15 adversarial letters that mention the headings in passing (an income tax assessment crediting
betterment tax, an appeals committee decision, a decision on an objection, a lawyer's warning before
suing, the small claims mediation letter, a small claims hearing decision, a judgment in absence
quoting the summons, a summons warning of a judgment in absence, a Magistrate's civil judgment, a
mortgage letter, a family court claim, a labor court claim, an Execution Office fixed-sum warning, a
tax clearance letter, a Form 4A request): no confident wrong single answer. A judgment in absence
that quotes "הזמנה לדין" ties with the claim; a summons that warns of a judgment "בהעדר הגנה" is read
as the claim (high) with the judgment shown as a lower alternative.
