# Content audit

## Audit 2026-12-09

### Method

- **Scope:** every item at `verification: source_checked` when the audit started
  (`grep -rl "verification: source_checked" content/`): 1 task and 6 documents, 7 items in all.
  The usual sample is 5-10 random tasks, but only one task was at `source_checked`, so the audit
  covers all 7 items and does not sample.
- **Independence:** the auditor did not write any of this content and did not read
  `docs/research/`, `docs/content-inventory.md` or any agent summary. Each item was judged only
  from its YAML and the live pages.
- **Per fact and source:** each fact listed in `fact_sources` was split into its separate claims,
  and every listed source was opened on 2026-12-09. Each claim was marked **confirmed** (the page
  says what the YAML says), **differs** (the page says something else), **not found** (the page
  doesn't say it) or **could not open**.
- **Pass rule:** every claim is confirmed by at least two different publishers (pages from one
  organization count once), at least one of them law text or a Hebrew official page, and no
  source differs. Otherwise the item is downgraded to `unverified` with one `notes_for_review`
  entry per failed fact, each starting "audit 2026-12-09:".
- **How pages were read:** WebFetch for HTML pages and Hebrew Wikisource. The Tel Aviv education
  page loads its document list with JavaScript, so it was read with `npm run fetch-rendered`.
  WebFetch cannot reach web.archive.org, so the archived Population Authority PDF was downloaded
  once with curl. Its Hebrew text cannot be extracted, so its pages were rendered to images and
  read. Nothing from nevo.co.il or gov.il HTML was fetched. No more than one request per second
  went to any host.

### work_pension_self_employed (task)

Sources: `economic_efficiency_law_2017` (Knesset law text on Hebrew Wikisource, ch. B) and
`kz_self_employed_pension` (Kol Zchut, updated 2026-11-15).

| Fact | Claim | Source | Result | Note |
|---|---|---|---|---|
| applies_if | self-employed; age 21+ | economic_efficiency_law_2017 | confirmed | s.3(a); under 21 at end of tax year exempt, s.4(1)(a) |
| applies_if | self-employed; age 21+ | kz_self_employed_pension | confirmed | ages 21-60; does not say when age is measured |
| timing | by end of tax year (31 Dec) | economic_efficiency_law_2017 | confirmed | s.3(c), end of the tax year |
| timing | by end of tax year (31 Dec) | kz_self_employed_pension | confirmed | end of the tax year |
| timing | starts after 6 months of VAT registration; July openers start next year | economic_efficiency_law_2017 | confirmed | s.4(1)(c) |
| timing | same | kz_self_employed_pension | confirmed | FAQ gives the same July/June rule |
| steps | kitzba (annuity) fund | economic_efficiency_law_2017 | confirmed | provident fund for annuity, s.2 |
| steps | kitzba (annuity) fund | kz_self_employed_pension | confirmed | annuity savings component |
| steps | 4.45% up to half the average wage, 12.55% from half to full, nothing above | economic_efficiency_law_2017 | confirmed | s.3(a) |
| steps | same | kz_self_employed_pension | confirmed | with 2026 figures |
| steps | employee pension amounts (own and employer share) are subtracted | economic_efficiency_law_2017 | confirmed | s.3(b), paid for insured (salary) income |
| steps | same | kz_self_employed_pension | confirmed | both shares, worked example |
| steps | late payments don't count for that year | economic_efficiency_law_2017 | confirmed | s.3(d) |
| steps | same | kz_self_employed_pension | not found | gives only the deadline |
| notes_if | exempt at early-retirement age | economic_efficiency_law_2017 | confirmed | s.4(1)(b), age not stated |
| notes_if | same | kz_self_employed_pension | not found | says "up to age 60" and does not use the term |
| notes_if | exempt if under 6 months of VAT registration | both | confirmed | |
| notes_if | never applies to those 55+ at commencement | economic_efficiency_law_2017 | confirmed | s.4(2) |
| notes_if | same | kz_self_employed_pension | confirmed | 55+ on 1 January 2017 |
| notes_if | osek patur and osek murshe treated the same | economic_efficiency_law_2017 | confirmed | no distinction; any first registration as an osek |
| notes_if | same | kz_self_employed_pension | confirmed | says so explicitly |
| notes_if | warning by registered post | economic_efficiency_law_2017 | confirmed | s.6(c) |
| notes_if | same | kz_self_employed_pension | not found | does not say how the warning is sent |
| notes_if | only if income is above 12 times the minimum wage | economic_efficiency_law_2017 | confirmed | s.6(a) |
| notes_if | same | kz_self_employed_pension | not found | gives a fixed NIS 77,326.2 (2026) with no link to the minimum wage |
| notes_if | 90 days to pay; fine NIS 500 | both | confirmed | law s.6, s.7 |
| notes_if | fine indexed every 1 January | economic_efficiency_law_2017 | confirmed | s.8 |
| notes_if | same | kz_self_employed_pension | not found | says updated yearly by the index, with no date |

**Outcome: downgraded.** Late payments not counting (steps), and registered post, the
12-times-minimum-wage threshold, the 1 January indexing and the early-retirement-age exemption
(notes_if) are confirmed only by the law text.

### doc_lease_or_purchase_contract

| Claim | Source | Result | Note |
|---|---|---|---|
| signed lease or purchase contract; needed to register as arnona payer | ta_arnona_switching | confirmed | |
| same | nbn_arnona | confirmed | lease or ownership contract |
| needed for the oleh arnona discount | nbn_arnona | confirmed | lease of 12+ months or proof of ownership |
| same | ta_arnona_switching | not found | mentions only carrying over an existing discount |
| proof of address for school registration | ta_education_forms | confirmed | rendered page |
| same | nbn_school_registration | confirmed | lease valid for a full year |
| same | kz_kindergarten_registration, kz_school_registration | confirmed | a lease copy if the arnona isn't in the parent's name |
| TA: full lease of at least 1 year with both parties, address, period, signatures | ta_arnona_switching | confirmed | |
| same | any non-TA source | not found | only the 12-month minimum is on nbn_arnona and nbn_school_registration |
| TA school: lease starting within 3 months accepted | ta_education_forms | confirmed | |
| same | any non-TA source | not found | |
| TA buyers: signed purchase contract and ID copies | ta_arnona_switching | confirmed | |
| same | any non-TA source | not found | |
| NBN: lease at least 12 months | nbn_arnona | confirmed | |

**Outcome: downgraded.** The oleh-discount use is on NBN only, and the Tel Aviv details are on
Tel Aviv municipality pages only (one publisher).

### doc_tax_form_2402

| Claim | Source | Result | Note |
|---|---|---|---|
| money held abroad before aliyah, foreign-currency fixed deposit, interest tax-free | order_fx_deposit | confirmed | s.2; fixed term of at least 3 months |
| same | kz_olim_tax_benefits | confirmed | |
| declaration on form 2402 within 14 days of first opening | order_fx_deposit | confirmed | s.2(4) |
| same | kz_olim_tax_benefits | confirmed | |
| declaration given to the bank | kz_olim_tax_benefits | confirmed | |
| same | order_fx_deposit | not found | does not say to whom the declaration is made |

**Outcome: downgraded.** Giving the form to the bank is on Kol Zchut only.

### doc_btl_form_5025

| Claim | Source | Result | Note |
|---|---|---|---|
| automatic payment | btl_olim_children, btl_olim_children_en | confirmed | one publisher (btl) |
| same | nbn_benefits_timetable | confirmed | |
| using Ministry of Aliyah data | btl_olim_children, btl_olim_children_en | confirmed | |
| same | nbn_benefits_timetable | not found | |
| same | kz_child_allowance | not found | its general text says automatic payment is based on hospital data |
| if not paid after 2 months, file a personal claim | btl (he, en) | confirmed | |
| same | nbn_benefits_timetable | confirmed | |
| form number 5025 | btl_olim_children_en | confirmed | the Hebrew page links the form without a number |
| same | kz_child_allowance, nbn_benefits_timetable | confirmed | |
| hand in at the children's department of the nearest branch | btl_olim_children (en: nearest branch) | confirmed | |
| same | nbn_benefits_timetable | not found | website only |
| same | kz_child_allowance | not found | |
| or send online with the send-documents service | btl_olim_children | confirmed | |
| same | nbn_benefits_timetable | confirmed | |

**Outcome: downgraded.** The Ministry of Aliyah data basis and branch submission are confirmed
only by Bituach Leumi pages. (Kol Zchut gives a 12-month claim window; the YAML doesn't
contradict it.)

### doc_btl_form_6101

| Claim | Source | Result | Note |
|---|---|---|---|
| 6101 is how a non-worker tells Bituach Leumi | btl_not_working_definition | confirmed | links the multi-year report form (file 6101) |
| same | kz_ni_not_working | confirmed | links T6101 |
| online on the BTL website | btl_not_working_definition | confirmed | |
| same | kz_ni_not_working | confirmed | online version |
| on paper, at the nearest branch | btl_not_working_definition | confirmed | notify at the nearest branch |
| same | kz_ni_not_working | confirmed | print, then hand in, post or fax to the branch |

**Outcome: passed.**

### doc_health_fund_registration_form

| Claim | Source | Result | Note |
|---|---|---|---|
| register with a fund at the Ministry of Aliyah desk at the airport | btl_olim_health_registration, btl_registration_olim | confirmed | the form itself is not mentioned |
| same | kz_health_insurance | confirmed | absorption advisers at the airport |
| same | nbn_first_steps | confirmed | registered at the airport, given a form |
| post office within 90 days, show Teudat Zehut, fee | btl_registration_channels | confirmed | ID and fee; 90 days from the olim pages |
| same | kz_health_fund_registration | confirmed | oleh registers in the first 3 months; ID and fee |
| online on the BTL website | btl (olim pages) | confirmed | |
| same | kz_health_fund_registration, kz_health_insurance | confirmed | |
| online is free, needs a personal Israeli credit card; print the confirmation | btl_registration_channels | confirmed | |
| same | kz_health_fund_registration | confirmed | |
| online from about 3 weeks after arrival | btl_olim_health_registration, btl_registration_olim | confirmed | |
| same | kz_health_insurance | confirmed | |
| after 90 days only at the nearby BTL branch | btl_olim_health_registration, btl_registration_olim | confirmed | |
| same | kz_health_insurance | confirmed | |
| keep your copy and take it to a fund branch | kz_health_fund_registration, kz_health_insurance | confirmed | |
| same | nbn_first_steps | confirmed | bring the form to the fund's branch |

**Outcome: passed.** NBN does not describe the post-office or online routes; the other sources
cover them.

### doc_foreign_marriage_certificate

| Fact | Claim | Source | Result | Note |
|---|---|---|---|---|
| how_to_obtain | original certificate from the civil authority | piba_procedure_2_11_0001 | confirmed | s.3.5, original public document |
| how_to_obtain | same | kz_marriage_abroad | confirmed | |
| how_to_obtain | same | nbn_personal_status | confirmed | original certificate; issuing authority not stated |
| how_to_obtain / apostille_needed | apostille | kz_marriage_abroad, nbn_personal_status | confirmed | |
| how_to_obtain / apostille_needed | same | piba_procedure_2_11_0001 | not found | "authenticated as required", pointing to procedure 1.3.0001 (not audited) |
| how_to_obtain | Israeli consulate if no apostille | kz_marriage_abroad | confirmed | says Israeli embassy |
| how_to_obtain | same | piba_procedure_2_11_0001, nbn_personal_status | not found | |
| how_to_obtain / translation_needed | notarised Hebrew translation unless in Hebrew or Arabic | piba_procedure_2_11_0001 | confirmed | s.3.5 |
| how_to_obtain / translation_needed | same | kz_marriage_abroad | confirmed | |
| how_to_obtain | short English certificate may be accepted without translation | kz_marriage_abroad | confirmed | at the clerk's discretion |
| how_to_obtain | same | piba_procedure_2_11_0001, nbn_personal_status | not found | |

**Outcome: downgraded.** The consulate route and the English-certificate exception are on
Kol Zchut only. The apostille has two publishers, but neither is law text or a Hebrew official page.

### Totals

| Items audited | Passed | Downgraded |
|---|---|---|
| 7 (1 task, 6 documents) | 2 (doc_btl_form_6101, doc_health_fund_registration_form) | 5 (work_pension_self_employed, doc_lease_or_purchase_contract, doc_tax_form_2402, doc_btl_form_5025, doc_foreign_marriage_certificate) |

No source contradicted a downgraded item. Every downgrade is for a claim confirmed by only one
publisher (or, for the apostille, by no law text or Hebrew official page). Every source opened;
the archived Population Authority PDF had to be read as page images.
