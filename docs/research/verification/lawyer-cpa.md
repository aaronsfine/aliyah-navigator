# V1 verification: lawyers and CPAs

Fetched 2026-12-10. Tasks: `work_license_lawyer`, `work_license_cpa`. Builds on
docs/research/work.md (S9, S11, S12, S30-S34, S40, S41) and docs/research/gov-il-pass-2.md
(Ministry of Aliyah regulated-professions page, updated 2026-10-19, read in a browser).
Fetched text is in `.fetch-cache/v1-lawyer-cpa/` (not committed). All notes below are paraphrased.

Result: both tasks stay `unverified`. What is missing is listed per task.

## New sources

| id | URL | publisher | kind | lang | last updated | fetched |
|---|---|---|---|---|---|---|
| bar_exam_regulations | https://he.wikisource.org/wiki/תקנות_לשכת_עורכי_הדין_(סדרי_בחינות_בדיני_מדינת_ישראל,_באתיקה_מקצועית_החלה_על_עורכי_דין_זרים_ובבחינת_ההסמכה_לעריכת_דין) | gov_justice (made by the Minister of Justice) | law | he | 2026-10-08 (Wikisource revision) | 2026-12-10 |
| bar_foreign_lawyers_en | https://www.israelbar.org.il/english.asp?catid=4698&menu=2 | israel_bar | official | en | none shown | 2026-12-10 |
| cpa_regulations | https://he.wikisource.org/wiki/תקנות_רואי_חשבון | gov_justice (made by the Minister of Justice) | law | he | 2026-04-20 (Wikisource revision; fee amounts marked as updated for 2026) | 2026-12-10 |
| kz_cpa_exam_adjustments | https://www.kolzchut.org.il/he/התאמות_בבחינת_מועצת_רואי_החשבון | kol_zchut | kol_zchut | he | 2025-03-02 | 2026-12-10 |

Read but not added as a source (nothing in the tasks rests on them alone):
- Bar rules on proving Hebrew and exam fees (כללי לשכת עורכי הדין (ידיעה בשפה העברית ...), התשכ"ב-1962),
  he.wikisource.org, revision 2026-03-09. Hebrew is proved by an Israeli bagrut or by passing the
  Bar's Hebrew exam, or another way the Bar allows for special reasons. Fees: Hebrew exam and each
  written Dinei Yisrael exam NIS 160; final exam NIS 520. No mention of passing law exams in Hebrew
  as an exemption.
- Kol Zchut prep course for the Dinei Yisrael exams (S12, 2025-08-14) and for the CPA exams (S11,
  2025-08-14), re-fetched; unchanged from work.md.

Re-fetched, unchanged: Bar Association Law (Wikisource revision 2026-08-25), CPA Law (2026-01-27),
Bar procedure for olim (dated 27.09.2023), Bar adjustments page (no date), Kol Zchut Bar exam
adjustments (2026-08-31).

## work_license_lawyer

| Fact | Sources | Rule met? |
|---|---|---|
| applies_if: foreign legal education counts if the institution is recognized by an official the Minister of Justice appoints (s.25(2), 25F(b)), or if licensed abroad with 2+ years as lawyer or judge (s.25(3)) | law (knesset); Ministry of Aliyah (gov_aliyah, he official); Bar procedure and NBN still name the Hebrew University | Yes. Conflict C4 resolved, law_wins (unchanged). |
| timing: 10 years from aliyah to start the internship, for the final-exam exemption | law s.38(a); Ministry of Aliyah | Sources agree. Open note stays: the law counts from aliyah, the app from the arrival date. |
| steps: 9 exams (legal Hebrew + 8 subjects) | exam regulation 4 lists the 8 subjects; Bar procedure: legal Hebrew plus 8; Ministry: 9 | Yes |
| steps: exams twice a year | regulation 1(a) (at least twice a year); Bar procedure (winter and summer) | Yes |
| steps: Bar can exempt from a subject when the foreign law is similar | regulation 6(a), (b) | Yes (soft fact, law text). New sentence. |
| steps: under 2 years' practice: legal Hebrew + 6 of 8 before the internship | law s.26(2) (may register as intern with two exams left); Bar procedure; Ministry | Yes |
| steps: licensed with 2+ years: legal Hebrew first, the rest during the internship; all before the final exam | law s.26(3), 37A, 38(b); Bar procedure; Ministry | Yes |
| steps: passing 6 of 8 in Hebrew exempts from legal Hebrew | Ministry of Aliyah only | No: single publisher, and a threshold. Open note. |
| steps: internship 12 months; Bar may shorten to 6 months for licensed + 2 years, or 4+ years of unlicensed practice the Bar recognizes | law s.35(a)-(b), 25G; Ministry (4 years, 2024 amendment) | Yes. See "WORK-10" below. |
| documents | Bar procedure (he official); NBN | Yes (soft fact) |
| where: the Israel Bar | law (Bar registers interns, holds exams); Bar procedure; NBN | Yes |
| notes_if: final-exam exemption (5 years licensed lawyer/judge, or 7 years unlicensed recognized practice; internship within 10 years of aliyah) | law s.38(a); Ministry; NBN (5 years only) | Yes. Conflict C5 resolved, law_wins (unchanged). |
| notes_if: foreign-lawyer registration (foreign license + 5 recent years, or 7 years recognized unlicensed practice; ethics exam; insurance or other guarantee; foreign law only) | law s.98B, 98F; Bar English page; Ministry (7 years) | Yes |
| notes_if: adjustments in the final bar exam if aliyah was within 7 years: extra time, paper non-legal dictionary; request form + copy of oleh certificate by email to the interns department before registration closes | Kol Zchut (2026-08-31); the Bar's page confirms only the form and the email | No: the 7 years and the kinds of adjustment are Kol Zchut only. Open note. |

Missing for source_checked: a second publisher for (1) the legal-Hebrew exemption after 6 of 8 in
Hebrew and (2) the 7-year adjustment window; and (3) a decision on the arrival-date vs aliyah-date
note on timing.

### WORK-10 is not a conflict
The earlier note said the law gives 2 years and the Ministry 4 years for a shorter internship. The
current s.35(b) (2024 amendment) has both: licensed abroad with 2+ years as lawyer or judge, or 4+
years practicing as a lawyer abroad under that country's rules without a license, with the
experience recognized by the Bar under s.25G. The Ministry's 4 years describes the second group.
The resolved note was removed and step 4 now gives both groups. The same amendment added the
unlicensed 7-year group to the final-exam exemption (s.38(a)) and to foreign-lawyer registration
(s.98F(a)(1)), which explains the Ministry's "7 years" sentence; the old source note ("exempt from
the bar exams") was wrong in its scope and was replaced by two notes from the law.

### Kol Zchut: adjustments are for the final exam
Kol Zchut's page is about the final certification exam (בחינת ההסמכה), not the Dinei Yisrael
exams. The reader text now says "the final bar exam".

## work_license_cpa

| Fact | Sources | Rule met? |
|---|---|---|
| applies_if / summary: adult, exams passed or exempted, internship of 2+ years in Israel or abroad | CPA Law s.4(a) (knesset); Ministry; NBN | Yes |
| timing: 0-365 days from arrival | none | No: our placement. Open note. (Unchanged; work.md.) |
| steps: open a file; request exemptions online with proof of training | regulations 20(a), 49B; Kol Zchut (Council tells you which exams after you send documents); NBN | Yes |
| steps: licensed abroad, resident and practicing there 2+ years: Council can exempt from all exams except business law, corporate and commercial law, and tax | regulation 19(d)(2); Ministry (lists tax as tax A and tax B) | Yes. Wording changed: "can exempt" (the regulation is discretionary) and the residence condition added. |
| steps: degree that covered an exam's subjects can earn an exemption, but not from six core exams | regulation 19(d)(1) | Yes (soft fact, law text). New sentence. |
| steps: exams twice a year | regulation 4(a); Kol Zchut adjustments page | Yes |
| steps: internship at least 2 years; Council may approve internship abroad; Ministry: 6 months to 2 years for olim | CPA Law s.4(a)(3); regulation 28; Ministry; NBN | Yes. Conflict C7 resolved, law_wins (unchanged). |
| documents | regulation 20(a) (documents proving training), 19(d) (license, residence, 2 years' practice); NBN | Yes (soft fact) |
| where: CPA Council | CPA Law s.2A; Ministry; Kol Zchut; NBN | Yes |
| cost: exemption request NIS 353 | regulation 47(a)(1)(c) (2026 amounts; updated each January, reg. 47(b)) vs NBN NIS 105 each, max 735, waived after 2 years' experience | Conflict, law_wins. The regulation waives the fee only for graduates of a recognized Israeli CPA program. |
| notes_if: adjustments for olim within 10 years: 45 extra minutes per part if Hebrew is not the mother tongue | Ministry (2026-10-19) vs Kol Zchut (2025-03-02: 30 min per part open, 15 min per part multiple choice, dictionary); regulation 8(b) allows adjustments for olim and non-Hebrew speakers without an amount | 10 years: Ministry + Kol Zchut agree. Amount: conflict, newer_wins (shown in a source note). |
| notes_if: Ministry of Aliyah prep course | Kol Zchut only (two pages) | No: single publisher. Open note. |

Missing for source_checked: a source for the timing window (or an owner decision to keep it as a
placement), and a second publisher for the prep-course pointer.

## Conflicts (for docs/content-conflicts.md)

- CPA exemption-request fee. Regulations (reg. 47(a)(1)(c), 2026 amounts): NIS 353 per request; no
  fee only for an Israeli CPA program the Council recognizes. NBN accounting page (2025-11-23): NIS
  105 per request, at most NIS 735, no fee for CPAs with 2 years' experience. Law wins; NBN's figures
  are shown in a source note.
- CPA extra exam time for olim. Ministry of Aliyah regulated-professions page (2026-10-19): 45
  minutes per part, within 10 years, Hebrew not the mother tongue. Kol Zchut (2025-03-02): 30 minutes
  per part of open-question exams, 15 per part of multiple-choice exams, and a dictionary, within 10
  years. Regulation 8(b) fixes no amount. Newer wins (not a deadline); both shown.
- WORK-10 (lawyer internship: 2 vs 4 years): not a conflict on re-reading s.35(b); see above.

## Unfetchable

- https://www.gov.il/he/service/foreign_degrees (Justice Ministry, recognition of foreign law
  degrees): 403. Would confirm C4 for `work_license_lawyer`.
- https://www.gov.il/he/departments/units/recognition-of-oreign-law-degrees (Justice Ministry unit
  page): 403. A web.archive.org snapshot exists (2026-03-13) but gov.il HTML snapshots are empty
  shells (docs/research/README.md); not tried.
- https://www.gov.il/he/service/register_for_exams_accountants_council (CPA Council exam
  registration): bot challenge page. Would settle the extra-time conflict and the prep course for
  `work_license_cpa`.
- https://www.israelbar.biz/files/mitmachim/barexam_dec26/barexam_guidelines_july26.pdf (Bar
  guidelines for adjustments in the final exam, July 2026): downloaded, but its Hebrew text has no
  usable text layer (pdftotext gives only digits and punctuation; no OCR tool available). Would
  confirm the 7-year window for `work_license_lawyer`.
