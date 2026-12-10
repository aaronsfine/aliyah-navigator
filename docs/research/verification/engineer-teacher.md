# V1 verification: engineers and architects, teachers

Backlog item V1. Tasks: `work_license_engineer_architect`, `work_teaching_license`,
`work_teacher_seniority_recognition`. Pass date: 2026-12-10. All notes are in our own words; fetched
text stays in `.fetch-cache/` (`.fetch-cache/v1eng/`).

## Result

| Task | Level | What blocks `source_checked` |
| --- | --- | --- |
| `work_license_engineer_architect` | unverified | timing (no source); single-source thresholds inside steps (2026 shortening rule, degree lengths, "1 year in Israel"); registration documents from a stale NBN page only |
| `work_teaching_license` | unverified | timing (no source); applies_if (statuses); notes_if: WORK-11 (extra hours), the ulpan Dalet wording, the English note (one publisher), the kindergarten note (NBN only) |
| `work_teacher_seniority_recognition` | unverified | timing (no source); where (Ministry of Education only) |

Timing blocks all three: each task's window is our placement, timing is a hard fact, and no source
gives a time. Even with every other fact settled, none of them can be `source_checked` until a
source gives a time or the rules allow an owner-set placement.

## work_license_engineer_architect

Sources in the item (E-ids for this file):

- E1 `gov_aliyah_regulated_professions`: <https://www.gov.il/he/pages/regulated_professions> |
  gov_aliyah | official | he | last updated 2026-10-19 | read 2026-12-09 in a browser (gov-il-pass-2).
- E2 `engineers_architects_law`: Engineers and Architects Law 1958 on Wikisource | knesset | law | he |
  2026-02-09 | 2026-12-09.
- E3 `engineers_architects_regs_licensing` (**new**): Engineers and Architects Regulations
  (Licensing and Reserved Activities) 1967, <https://he.wikisource.org/wiki/תקנות_המהנדסים_והאדריכלים_(רישוי_וייחוד_פעולות)>
  | gov_labor (ministerial regulations; corrected in review) | law | he | last updated 2026-02-11 (Wikisource revision; the amendment is in Kovetz
  Takanot 12260 of 11.2.2026, p. 1072) | fetched 2026-12-10.
- E4 `engineers_architects_regs_conditions` (**new**): Engineers and Architects Regulations
  (Conditions for Licensing) 2007, <https://he.wikisource.org/wiki/תקנות_המהנדסים_והאדריכלים_(תנאים_לרישוי)>
  | gov_labor | law | he | 2026-01-25 | 2026-12-10.
- E5 `engineers_architects_regs_registration` (**new**): Engineers and Architects Regulations
  (Registration) 1960, <https://he.wikisource.org/wiki/תקנות_המהנדסים_והאדריכלים_(רישום_בפנקס)> |
  gov_labor | law | he | 2026-01-20 | 2026-12-10.
- E6 `moia_procedure_6116` (new to this task; already used by other tasks): MoIA procedure 6.116,
  appendix 2, <https://www.gov.il/BlobFolder/generalpage/employment_draft/he/61161full.pdf> |
  gov_aliyah | law | he | 2023-12-20 | 2026-12-09 (cached copy re-read 2026-12-10).
- E7 `registrar_licensing_procedure`: registrar's licensing procedure PDF | gov_labor | law | he |
  2023-10-22 | 2026-12-09 (cached copy re-read).
- E8 `registrar_architects_guide`: 2015 guide | gov_labor | official | he | none (March 2015).
- E9 `nbn_civil_engineering` | nbn | organization | en | 2023-05-30.
- E10 `nbn_architecture` | nbn | organization | en | 2026-02-02.

Per fact:

- **applies_if** (registration needs a foreign degree recognized by the minister): E2 sec. 9(a)(2B),
  E1, E9. Two publishers, law text. **Meets the rule.**
- **timing** (0 to 365 days from arrival, not a deadline): no source. **Fails.** Searched E1 to E10
  and Kol Zchut (its sitemap has no page on engineer or architect registration).
- **where** (the Registrar of Engineers and Architects): E2 sec. 8 (the minister appoints the
  registrar, who keeps the register), E7, E6 (Ministry of Labor, registrar of engineers and
  architects), E10. **Meets the rule** (knesset, gov_labor, gov_aliyah, nbn).
- **documents** (verified degree copies, experience letters): E7 (education documents, experience
  declarations signed by the employer, proof of experience abroad), E5 reg. 2 (the certificates and
  documents proving the right to register). Soft fact with law text. **Meets the rule.**
- **steps** (soft, but they hold hard thresholds):
  - 3 years of registration before a license: E3 reg. 2(a), E7. **Single publisher** (both Ministry of Labor; corrected in review).
  - 36 months of experience: E7, E1. Meets.
  - Up to 2 years abroad count: E3 reg. 2(c) (the remaining period shrinks by the full months worked
    abroad, if at least 1 year abroad came before registration and at least 1 year of work after
    it), E7, E1. Meets.
  - At least 1 full year in Israel: E7 and E8 (one publisher). E3 reg. 2(c) asks for a year of work
    after registration without saying where. **Single publisher**: open note.
  - Exam for structural civil engineering, architecture, landscape architecture, chemical
    engineering: E4 reg. 4 (lists exactly these), E7. **Single publisher** (both Ministry of Labor; corrected in review).
  - Degree lengths (4 years engineering, 5 architecture): E1 only; E2 says "at least a bachelor's
    degree". **Single source**: open note.
  - **New: the 2026 shortening rule.** E3 reg. 2(d), added by the February 2026 amendment: an oleh
    who worked at least 5 years abroad in structural civil engineering or architecture before aliyah
    can have the remaining registration period shortened by the registrar, to no less than 6
    months; "oleh" means 10 years have not yet passed since the oleh certificate on the day the
    internship request is made. E7 (2023) predates it; E1 (2026-10-19) doesn't mention it.
    **Single source** (law): added as its own step; open note.
  - Registration documents (registrar's questionnaire, notarized diploma copy, ID or oleh
    certificate, fee, transcripts recommended): E9 only (2023). E5 confirms only a form, the
    certificates proving the right to register (reg. 2) and the registration fee (reg. 3: 113
    shekels in 2026; the amount is not shown in content). **Open note.**

## work_teaching_license

Sources: T1 `moe_olim_teachers` (gov_education, official, he, re-read 2026-12-10: unchanged, still
titled 5787 / 2026-27, no update date), `moe_teacher_booklet_2017`, `nbn_teaching`,
`nbn_degree_recognition`, `shivat_zion_teacher_license`, `moe_english_license_0418`,
`nbn_preschool`, `knesset_joint_committee_2025_01_20`, `gov_aliyah_regulated_professions`, and
`moia_procedure_6116` (new to this task).

- **applies_if**: immigrant teachers. T1, NBN, Shivat Zion agree. **Open:** no source says whether
  the route covers ezrach oleh and katin chozer (T1's document list names the oleh certificate or the
  returning-resident certificate).
- **timing**: placement. **Fails** (no source).
- **where** (district counselor for immigrant teachers): T1, Shivat Zion, NBN, procedure 6.116
  (Ministry of Education, immigrant-teacher department, through a district supervisor), the
  Ministry of Aliyah page (the immigrant-teachers unit). **Meets the rule.**
- **documents**: T1 (Hebrew official). **Meets** (soft).
- **steps**: soft facts on T1 (Hebrew official). Hard parts: one third of a position and the 30-hour
  workshop (T1 and Shivat Zion agree), the 1 January 2025 split for degree evaluation (T1, NBN degree
  recognition, the Ministry of Aliyah page). **Meets the rule**; the old open note on steps was
  closed. NBN's remark that a teacher may start before the license is not in our text.
- **notes_if** (hard):
  - Recognition rules: T1, Shivat Zion. Meets.
  - 120-hour Hebrew course and exemptions: T1, Shivat Zion. Meets, except the ulpan Dalet wording
    (open note).
  - English license: standing instruction 0418 only (one publisher). Open.
  - Kindergarten: NBN only. Open.
  - Translation: owner decision (T2, 2026-12-10), resolved note kept; the shown rule (notarized
    Hebrew translation, free help from the Ministry of Aliyah) is in T1 and Shivat Zion.
  - Extra hours: WORK-11 open (T1 vs Shivat Zion and the 2017 booklet).

## work_teacher_seniority_recognition

- **applies_if**: T1 (seniority abroad counts), NBN teaching (experience abroad is recognized for
  salary). **Meets the rule.**
- **timing**: placement; T1 says only that you can apply before you start work. **Fails.**
- **where** (online system, district counselor): T1 only. **Fails** (one publisher). NBN, Shivat
  Zion and the Ministry of Aliyah page say nothing about where to send it.
- **steps**: soft facts on T1 (Hebrew official): **meets**; the old single-source note on steps was
  closed. The Hebrew-only rule is the owner's decision (resolved note).
- **documents**: T1. Meets.
- **notes_if**: the resolved owner-decision note; the note's own sources are T1, NBN and the
  Knesset protocol. Meets.

## New sources

E3, E4, E5 above (Wikisource, knesset, law, he, fetched 2026-12-10). E6 is new to these two tasks
but already in `docs/sources.md` through other tasks.

## Conflicts

- **Engineers, olim's internship year in Israel** (new). A: E3 reg. 2(d) (law, amended 11.2.2026):
  for an oleh with 5+ years abroad in structural engineering or architecture, the registrar can
  shorten the registration period to no less than 6 months. B: E7 (registrar's procedure, law,
  2023-10-22): olim in those fields must do a full internship year in Israel. Both are law text; the
  regulation is newer and higher in rank: A shown (resolved note, `newer_wins`). The registrar's
  procedure has not been updated since.
- C6 (existing) gets more support: E3 reg. 2(c) has no aliyah-date window either.

## Unfetchable or unreadable

- <https://www.gov.il/he/service/registration-of-engineers-and-architects> and
  <https://www.gov.il/he/service/architects-licensing>: 403 (2026-12-10). No archive copy of their
  attachments (CDX search found none). Would give the registration documents and fee.
- <https://high-tech.macam.ac.il/wp-content/uploads/2026/03/vetek_hagasha.pdf> (a college's seniority
  instructions) and <https://meyda.education.gov.il/files/Applications/mcr/ishurei_hasaka_tashav.pdf>
  (Ministry of Education employment certificates): loaded, but the Hebrew text doesn't extract (font
  encoding); not used. Kovetz Takanot 12260 (<https://olaw.org.il/takanot/takanot-12260.pdf>) the
  same: only its date and page number came through.
- The teachers' service regulations (תקנון שירות עובדי הוראה), sec. 1.29.3.2 (seniority): not found
  in a readable form.
