# Professions coverage map (C4)

Which licensed professions the checklist covers, and which to research next. Built 2026-12-10
on `auto/run-3`. **No profession was researched for this map**: licensing bodies are named as the
sources below name them, and every score is a judgment, not a fact.

## Sources for the list

| Id | Page | What it gives | Read |
|---|---|---|---|
| L1 | Ministry of Aliyah, procedure 6.116 "אישור השתתפות בקורסים", appendix 2 "institutions that grant a license or set a certification track", <https://www.gov.il/BlobFolder/generalpage/employment_draft/he/61161full.pdf> (official, published and in force 2023-12-20) | 15 profession groups and their licensing bodies (ministry names as the procedure writes them, some outdated: "Ministry of Education and Culture", "Ministry of Labor") | 2026-12-10 (text extracted from the PDF) |
| L2 | Ministry of Aliyah, "regulated professions" page, <https://www.gov.il/he/pages/regulated_professions> (official, updated 2026-10-19) | Per-profession pages; the ones noted are lawyers, CPAs, engineers and architects, psychologists, teachers and kindergarten teachers, investment advisers and managers, tax advisers, nurses, physicians, other health professions | Read in a browser in C1.3 (`docs/research/gov-il-pass-2.md`, S11); the checker gets 403 and the archive has no copy |
| L3 | Kol Zchut, page on the Ministry of Aliyah's licensing information site, <https://www.kolzchut.org.il/he/מידע_מקוון_על_הליך_קבלת_הרישיון_לעיסוק_במקצועות_שונים_באתר_משרד_העלייה_והקליטה> (updated 2026-07-27) | Examples only: medicine, nursing, law, electricians, real-estate brokerage, teaching, accounting | 2026-12-09 |

**Not complete.** No readable official page lists every licensed profession. L2 is the closest
(one page per profession) but could not be read in full here; the Ministry of Health's list of
health professions and the Registration and Licensing Administration's page (מינהל אסדרת עיסוקים,
engineers, technicians, electricians and others) answered 403, with no archive copy. Finishing the
list is an owner question in `docs/blockers.md`.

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
Aliyah give their own pages to). Priority = 0.40 C + 0.35 M + 0.25 D, to one decimal (two where rounding would hide an order: 2.95).
The weights are an owner question.

## The map

| Profession | Licensing body (as the source names it) | Source | `regulated_profession` option | Coverage | C | M | D | Priority |
|---|---|---|---|---|---|---|---|---|
| Physicians (רופאים) | Ministry of Health, medical professions department | L1, L2, L3 | `physician` | full (`work_license_physician`, exam prep, document refund) | 4 | 5 | 5 | 4.6 |
| Teachers (מורים) | Ministry of Education, immigrant-teachers unit, through the district supervisor (מפקח מחוזי) | L1, L2, L3 | `teacher` | full (`work_teaching_license`, `work_teacher_seniority_recognition`) | 5 | 3 | 5 | 4.3 |
| Nurses (אחיות) | Ministry of Health, nursing division | L1, L2, L3 | `nurse` | full (`work_license_nurse`) | 4 | 4 | 4 | 4.0 |
| Other health professions (מקצועות פרה-רפואיים): the examples (physiotherapy, occupational and speech therapy, dietetics) are from our question's label and NBN, not L1 or L2 | Ministry of Health, medical professions department | L1, L2 | `allied_health` | partial (one shared task, `work_license_allied_health`, no per-profession steps) | 4 | 4 | 4 | 4.0 |
| Engineers and architects (מהנדסים ואדריכלים) | Registrar of Engineers and Architects (L1: Ministry of Labor) | L1, L2 | `engineer_or_architect` | full (`work_license_engineer_architect`) | 4 | 3 | 4 | 3.7 |
| Lawyers (עורכי דין) | Israel Bar Association | L1, L2, L3 | `lawyer` | full (`work_license_lawyer`, exam prep) | 3 | 4 | 4 | 3.6 |
| CPAs (רואי חשבון) | CPA Council (מועצת רואי החשבון) | L1, L2, L3 | `accountant` | full (`work_license_cpa`, exam prep) | 3 | 4 | 4 | 3.6 |
| Psychologists (פסיכולוגים) | Ministry of Health (Psychologists' Council, L2) | L1, L2 | `psychologist` | full (`work_license_psychologist`) | 3 | 4 | 4 | 3.6 |
| Dentists (רופאי שיניים) | Ministry of Health, dental health department | L1 | `dentist` | partial (shared allied-health task, exam prep) | 2 | 5 | 3 | 3.3 |
| Social workers (עובדים סוציאליים) | L1: social workers' association / Ministry of Labor (outdated wording) | L1 | `social_worker` | full (`work_license_social_worker`) | 3 | 3 | 3 | 3.0 |
| Kindergarten teachers (גננות) | Ministry of Education, immigrant-teachers unit | L1, L2 | `teacher` | partial (a note on `work_teaching_license`, C3) | 3 | 3 | 3 | 3.0 |
| Engineering technicians and technicians (הנדסאים וטכנאים) | Unit for registering technicians (L1: Ministry of Labor) | L1 | `other_regulated` | partial (document refund only) | 3 | 3 | 3 | 3.0 |
| Pharmacists (רוקחים) | not named in L1, L2 or L3 (our task `work_license_allied_health` cites NBN and Kol Zchut for it) | none of L1-L3 | `pharmacist` | partial (shared allied-health task, exam prep) | 2 | 4 | 3 | 2.95 |
| Electricians (חשמלאים) | not named in the sources read | L3 | `other_regulated` | partial (document refund only) | 2 | 4 | 3 | 2.95 |
| Investment advisers and managers (יועצי ומנהלי השקעות) | the regulator L2 points to (not extracted) | L2 | `other_regulated` | partial (document refund only) | 2 | 4 | 2 | 2.7 |
| Real-estate brokers (מתווכי נדל"ן) | not named in the sources read | L3 | `other_regulated` | partial (document refund only) | 2 | 3 | 3 | 2.6 |
| Tax advisers (יועצי מס) | the regulator L2 points to (not extracted) | L2 | `other_regulated` | partial (document refund only) | 2 | 3 | 2 | 2.4 |
| Veterinarians (וטרינרים) | L1: Ministry of Agriculture | L1 | `veterinarian` | partial (exam prep, document refund) | 1 | 4 | 2 | 2.3 |
| Music teachers (מורים למוסיקה) | Ministry of Education, national supervision of music teaching | L1 | `teacher` | partial (they get the general teaching-license task and the document refund, but L1 lists them apart, so that route may not apply) | 2 | 2 | 2 | 2.0 |
| Artists (אמנים) | professional classification committees run by the Ministry of Aliyah | L1 | none | none | 2 | 2 | 2 | 2.0 |
| Athletes (ספורטאים) | L1: Ministry of Education, sports authority | L1 | none | none | 1 | 1 | 1 | 1.0 |

## Proposed first research batch (10)

Chosen by priority **and** gap: a profession with no task of its own (only a shared task or the
general document-refund step), comes
before one that already has a draft task. The draft tasks (physicians, teachers, nurses, lawyers,
CPAs, engineers, psychologists, social workers) need verification passes instead, which is a
different workflow.

1. Other health professions: split into per-profession steps (physiotherapy, occupational
   therapy, speech therapy, dietetics first). Priority 4.0, partial.
2. Dentists. 3.3, partial.
3. Kindergarten teachers: confirm or correct the C3 note. 3.0, partial.
4. Engineering technicians and technicians. 3.0, partial (document refund only).
5. Pharmacists. 2.95, partial.
6. Electricians. 2.95, partial (document refund only).
7. Investment advisers and managers. 2.7, partial (document refund only).
8. Real-estate brokers. 2.6, partial (document refund only).
9. Tax advisers. 2.4, partial (document refund only).
10. Veterinarians. 2.3, partial.

Items 4 and 6 to 9 would add options to `regulated_profession` (today they are all
`other_regulated`): a content-model change for the owner to approve.

## Estimated token cost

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
