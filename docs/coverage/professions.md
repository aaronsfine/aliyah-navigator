# Professions coverage map (C4)

Which licensed professions the checklist covers, and which to research next. Built 2026-12-10
on `auto/run-3`, completed in C4b on `auto/run-4`. **No profession was researched for this map**: licensing bodies are named as the
sources below name them, and every score is a judgment, not a fact.

## Sources for the list

| Id | Page | What it gives | Read |
|---|---|---|---|
| L2 | Ministry of Aliyah, "regulated professions", <https://www.gov.il/he/pages/regulated_professions> (official, updated 2026-10-19) | **The list used for the map:** every profession, by licensing body | Owner's browser read, 2026-12-10 (`docs/research/gov-il-pass-4.md`); gov.il answers fetches with 403 |
| L1 | Ministry of Aliyah, procedure 6.116 appendix 2, <https://www.gov.il/BlobFolder/generalpage/employment_draft/he/61161full.pdf> (official, in force 2023-12-20) | 15 groups; adds music teachers and artists, which L2 does not list | 2026-12-10 |
| L3 | Kol Zchut, <https://www.kolzchut.org.il/he/מידע_מקוון_על_הליך_קבלת_הרישיון_לעיסוק_במקצועות_שונים_באתר_משרד_העלייה_והקליטה> (updated 2026-07-27) | Examples only, all on L2 | 2026-12-09 |

The map is complete against L2 (C4b, 2026-12-10). The two professions listed only in L1 are kept
and marked "2023 list only". One name is not settled: L2's sports entry (see the table and
`docs/blockers.md`).

## Coverage levels

- **full**: a task of its own with steps, documents and sources (all are still `unverified`
  drafts; none is `source_checked`).
- **partial**: covered only inside a shared task, a general step (exam-prep course, document
  refund) or a note.
- **none**: no step mentions it.

## Scoring (judgment)

Each input is 1 to 5, set by Claude from the content and research so far, not from data:
**C** how common among olim, **M** how costly a mistake is (lost income, months of delay, work
without a license), **D** how often people ask (from what NBN, Kol Zchut and the Ministry of
Aliyah give their own pages to). Priority = 0.40 C + 0.35 M + 0.25 D, shown with two decimals where the sum ends in 5.
Weights kept by the owner, 2026-12-10.

## The map

Sorted by priority. The licensing body is as L2 names it (L1 for the two 2023-only rows).

| Profession | Licensing body | `regulated_profession` today | Coverage | C | M | D | Priority |
|---|---|---|---|---|---|---|---|
| Physicians | Ministry of Health | `physician` | full (`work_license_physician`, exam prep, document refund) | 4 | 5 | 5 | 4.6 |
| Teachers and kindergarten teachers | Ministry of Education | `teacher` | full for teachers (`work_teaching_license`, `work_teacher_seniority_recognition`); kindergarten teachers partial (a note, C3) | 5 | 3 | 5 | 4.3 |
| Nursing (nurses and paramedics) | Ministry of Health | `nurse` ("Nurse or paramedic") | full for nurses (`work_license_nurse`); paramedics answer `nurse` (owner decision 2026-12-10) and get a note to ask the Ministry of Health which parts apply | 4 | 4 | 4 | 4.0 |
| Engineers (B.Sc./M.Sc.) and architects | Ministry of Labor | `engineer_or_architect` | full (`work_license_engineer_architect`) | 4 | 3 | 4 | 3.65 |
| Lawyers | Israel Bar Association | `lawyer` | full (`work_license_lawyer`, exam prep) | 3 | 4 | 4 | 3.6 |
| Psychologists | Ministry of Health | `psychologist` | full (`work_license_psychologist`) | 3 | 4 | 4 | 3.6 |
| Physiotherapists | Ministry of Health | `physiotherapist` (Q1) | partial: own draft task (R1), unverified | 3 | 4 | 4 | 3.6 |
| CPAs (CPA Council) | Ministry of Justice | `accountant` | full (`work_license_cpa`, exam prep) | 3 | 4 | 4 | 3.6 |
| Occupational therapists | Ministry of Health | `occupational_therapist` (Q1) | partial: own draft task (R1), unverified | 3 | 4 | 3 | 3.35 |
| Speech therapists | Ministry of Health | `speech_therapist` (Q1) | partial: own draft task (R1), unverified | 3 | 4 | 3 | 3.35 |
| Dentists | Ministry of Health | `dentist` | partial: own draft task (R1), exam prep; unverified | 2 | 5 | 3 | 3.3 |
| Practical engineers and technicians | Ministry of Labor | `other_regulated` | partial (document refund only) | 3 | 3 | 3 | 3.0 |
| Social workers | Ministry of Welfare | `social_worker` | full (`work_license_social_worker`) | 3 | 3 | 3 | 3.0 |
| Pension advisers, insurance agents and pension marketers | Ministry of Finance | `insurance_pension_agent` | partial: own draft task (R2), document refund; unverified | 2 | 4 | 3 | 2.95 |
| Pharmacists | Ministry of Health | `pharmacist` | partial: own draft task (R1), exam prep; unverified | 2 | 4 | 3 | 2.95 |
| Electricians | Ministry of Labor | `other_regulated` | partial (document refund only) | 2 | 4 | 3 | 2.95 |
| Investment advisers, investment marketers and portfolio managers | Ministry of Finance | `investment_adviser` | partial: own draft task (R2), document refund; unverified | 2 | 4 | 2 | 2.7 |
| Medical imaging (radiographers) | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 2 | 4 | 2 | 2.7 |
| Dietitians | Ministry of Health | `dietitian` | partial: own draft task (R2), document refund; unverified | 2 | 3 | 3 | 2.6 |
| Real-estate brokers (Registrar of Real Estate Brokers) | Ministry of Justice | `real_estate_broker` | partial: own draft task (R2), document refund; unverified | 2 | 3 | 3 | 2.6 |
| Public and heavy vehicle drivers | Ministry of Transport | `other_regulated` | partial (document refund only) | 2 | 3 | 3 | 2.6 |
| Tax advisers | Ministry of Finance | `tax_adviser` | partial: own draft task (R2), document refund; unverified | 2 | 3 | 2 | 2.35 |
| Optometrists | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 2 | 3 | 2 | 2.35 |
| Medical laboratory workers | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 2 | 3 | 2 | 2.35 |
| Dental technicians | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 2 | 3 | 2 | 2.35 |
| Veterinarians | Ministry of Agriculture | `veterinarian` | partial (exam prep, document refund) | 1 | 4 | 2 | 2.3 |
| Tour guides | Ministry of Tourism | `other_regulated` | partial (document refund only) | 2 | 2 | 3 | 2.25 |
| Dental assistants | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 2 | 2 | 2 | 2.0 |
| Music teachers | Ministry of Education (2023 list only) | `teacher` | partial (the general teaching-license task; the 2023 list names a separate music-teaching supervision) | 2 | 2 | 2 | 2.0 |
| Artists | Professional classification committees (2023 list only) | `other_regulated` (our assumption) | partial (document refund only) | 2 | 2 | 2 | 2.0 |
| Orthoptists | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Clinical geneticists | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Medical technicians | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Chiropractors | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Physician assistants | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Pharmacist assistants | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Podiatrists | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Clinical criminologists | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 3 | 1 | 1.7 |
| Surveyors | Survey of Israel (MAPI) | `other_regulated` | partial (document refund only) | 1 | 3 | 1 | 1.7 |
| Hypnotists | Ministry of Health | `allied_health` (our assumption) | partial (only the general Ministry of Health step and the document refund; not named in the shared task) | 1 | 2 | 1 | 1.35 |
| Private investigators | Ministry of Justice | `other_regulated` | partial (document refund only) | 1 | 2 | 1 | 1.35 |
| Sports coaches and instructors (owner decision 2026-12-10; the 2023 procedure writes ספורטאים) | Ministry of Culture and Sport | `other_regulated` | partial (document refund only) | 1 | 1 | 1 | 1.0 |

## After Q1

Coverage above is as it was before Q1. Since Q1 every profession on the list is its own answer, and
each one with no task of its own gets `work_license_general` (find the licensing body; the body is
named for each answer) and the document refund.

## Research batches (owner decision, 2026-12-10)

The owner kept the weights and set the batches (backlog items V1, R1, R2):

- **V1:** verification passes on the eight professions with draft tasks (physicians, teachers,
  nurses, lawyers, CPAs, engineers and architects, psychologists, social workers).
- **R1, batch A:** dentists, pharmacists, physiotherapists, occupational therapists, speech
  therapists.
- **R2, batch B:** insurance and pension agents, real-estate brokers, tax advisers, investment
  advisers, dietitians. The token cost of R1 is reported before R2 starts. Done in R2 (drafts,
  unverified).

The questionnaire's profession question is to list every profession above, grouped by licensing
body, with a search box; an answer with no task of its own gets the general licensing and
document-refund steps (backlog item Q1).

## Estimated token cost (original C4 estimate, batch of 10)

The owner set batches of five (R1, R2): about half the figures below per batch. The real cost of
R1 is reported before R2.

Basis: what C2 and C3 (one profession each, research and draft) used in this session:
fetch agents 20k to 80k tokens each (two or three per profession, so 40k to 240k), reviewer rounds 35k to 65k each
(two per item), and the main thread's reading, drafting and checking, roughly 100k to 200k.

| | Per profession | Batch of 10 |
|---|---|---|
| Fetch and research agents | 40k to 240k | 0.4M to 2.4M |
| Reviewer (2 rounds) | 70k to 130k | 0.7M to 1.3M |
| Main thread (drafting, checks, docs) | 100k to 200k | 1.0M to 2.0M |
| **Total** | **210k to 570k** | **about 2.1M to 5.7M** |

Professions behind gov.il 403s (most of them) cost more when a page needs a browser read by the
owner, and less where Kol Zchut or NBN cover them well. Splitting "other health professions" into
four professions counts as four in practice, which pushes the batch toward the top of the range.
