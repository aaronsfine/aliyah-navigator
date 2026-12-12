# PRE1: applying for aliyah (before you move)

Fetched 2026-12-12. Researcher: PRE1 agent. Draft task:
`content/tasks/id-docs/apply_for_aliyah.yaml` (unverified). Fetched text is in
`.fetch-cache/pre1/` (gitignored); cache file names are given per source below.

Owner decision (docs/blockers.md, Resolved, 2026-12-12): one light "before you make aliyah" step
that links to NBN / the Jewish Agency, names the main stages in a line or two, and lists the
documents, reusing `content/documents/`. It does not repeat their process.

## Summary

Aliyah from abroad is applied for before the move. From the US and Canada the application is NBN's
online application, which is a joint application with the Jewish Agency; from the UK, NBN sends
applicants to the Jewish Agency; elsewhere the applicant opens a file with the Jewish Agency (Nativ
in former Soviet Union countries). The stages agree across NBN and the Jewish Agency: open a file,
upload documents, an interview where the originals are shown, an approval email, then the aliyah
visa (not needed with an Israeli passport) and the flight. Ezrach oleh and katin chozer are citizens
and need no aliyah visa, but still have their documents reviewed and their status set before they
move. NBN suggests starting 8-10 months ahead; the Jewish Agency says the process usually takes 3-6
months.

## Task candidates

### apply_for_aliyah: Before you move: apply for aliyah through Nefesh B'Nefesh or the Jewish Agency
- Category: id-docs
- Who it applies to: olim, ezrach oleh and katin chozer who receive their status on arrival (not
  those changing status inside Israel, who apply to the Population Authority:
  `change_status_in_israel`).
- Rule sketch: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `status_in_israel == false`
  (same rule as `receive_arrival_documents`).
- Facts:
  - F1 [applies_if / where] Someone who wants to make aliyah contacts the Jewish Agency's offices in
    their country, or its Global Center in Israel where there is no office, and supplies personal
    documents for the eligibility check; at the end the Jewish Agency recommends that the Israeli
    consulate grant an aliyah visa, and on entry the person gets a Teudat Oleh / Teudat Zakaut. In
    former Soviet Union countries Nativ checks eligibility and gives the visa; in North America,
    NBN. Final status is set in Israel by the Ministry of Aliyah. | sources: S9 (appendix on status
    types, "the aliyah process", pp. 97-98). Agrees with S1, S3, S7, S8.
  - F2 [where] NBN's online application is for North America and lets the applicant complete the
    forms needed for the Jewish Agency's approval; UK applicants contact the Jewish Agency to start
    the formal application (NBN gives phone numbers). | sources: S3 (last updated 2023-08-29). S1
    describes the application "from North America". The owner's brief said NBN for North America
    and the UK: NBN's own page disagrees for the UK (see Problems).
  - F3 [timing] NBN: begin the paperwork 8-10 months before the estimated aliyah date. Jewish Agency:
    from opening the file to the flight usually takes 3-6 months, depending mostly on supplying the
    documents. | sources: S1; S7, S8. Not a conflict (a recommendation and a typical duration). No
    deadline in any source. Window -300 to -30 days: the start is NBN's 10 months; the end (after review)
    follows NBN's advice to apply for the visa 1-2 months before departure. NBN's application page
    (2023) says 6-8 months ahead.
  - F4 [steps] Stages. NBN: application on nbn.org.il, then an NBN aliyah advisor is assigned; upload
    documents for each family member; NBN notifies the Jewish Agency, which decides whether to invite
    you to an interview with a shaliach, where originals are shown and returned; approval ("Mazal
    Tov" letter) by email from the Jewish Agency; aliyah visa (unless you hold an Israeli passport),
    instructions come with the approval; the flight (NBN Flights Department contacts you after the
    flight-benefit approval). Jewish Agency: online questionnaire; an account manager calls within two
    business days; the Aliyah Journey Portal to upload documents and fill in questionnaires; personal
    interview with originals; review by the eligibility department and an approval email; final
    stage: visa if needed, flights for those eligible, notifying Israeli authorities. | sources: S1,
    S7 (Hebrew), S8 (English). Agree.
  - F5 [documents] NBN list (for each family member): passport copy (valid at least a year from the
    aliyah date; Israeli passport too if you have one; anyone with a parent who was an Israeli citizen
    at their birth must get an Israeli passport); long-form birth certificate with both parents' names
    (hospital certificates and the US Consular Report of Birth Abroad are not enough); name-change
    document if relevant; all relevant marital-status certificates (civil marriage, divorce, late
    spouse's death; a ketubah, get or marriage license is not enough); proof of Judaism (a letter
    from a rabbi of a recognized congregation, written in the past year on letterhead, in English or
    Hebrew, ink signature; through a father or grandfather, more documents may be asked for;
    converts get other instructions); supporting statement; family photo; confidentiality waiver
    (one per family); health declaration (each adult; parents for each child under 18; a copy goes to
    the consulate with the visa application); entry/exit form (17+, 7 years before aliyah) with copies
    of all passports for that period as proof of living abroad (other periods for those born in
    Israel or with an earlier A1/aliyah; school, tax or employer records if no passports); personal
    status affidavit (18+; not for those who already have a Teudat Zehut number; notarized and
    apostilled locally, or by an Israeli notary in Israel, or at the Israeli consulate; valid 6
    months from authentication and must be valid on the aliyah day); criminal background check
    ("valid for 6 months" in S1). | sources: S2 (last updated 2025-07-29), S1. Jewish Agency (S7, S8):
    legalized original documents incl. birth certificate, marital-status documents, criminal
    background check, valid passport, proof of connection to Judaism (a rabbi's letter or conversion
    documents); more may be asked for. Agree on the core five.
  - F6 [documents: apostille, translation] Birth, marriage, divorce and death certificates, name
    change and adoption papers, split-aliyah declarations and criminal background checks need an
    apostille (US: the issuing state; federal documents such as FBI checks: the US State Department;
    Canada: the Government of Canada since 2024-01-11; don't notarize before the apostille); Israel
    requires authentication on all official documents in the aliyah process since 2019-01-01.
    Translation: documents in English, French, Russian or Hebrew generally need none (sometimes they
    do, depending on length and nature); others need a notarized translation into English or Hebrew.
    | sources: S4 (apostille), S2 (both). The Ministry of Aliyah's 2023 guide (S9, p. 8-9, documents
    to bring on the flight) agrees that original public documents need an apostille or a chain of
    signatures, and says the background check and a current personal-status document must be issued
    within the last half year.
  - F7 [notes_if] Ezrach oleh: an Israeli citizen born abroad to a parent who was a citizen at the
    birth; does not make aliyah under the Law of Return and needs no aliyah visa; enters and leaves
    Israel on an Israeli passport; status should be determined before moving, by the Jewish Agency
    and the Ministry of Aliyah. Katin chozer: a citizen who left before 14 with a parent and returns
    after 17; no aliyah visa (returns under the Citizenship Law); the Jewish Agency and the Ministry
    review the documents and set the status before the move; NBN advisors guide them through the
    application; documentation requirements through NBN / the Jewish Agency are unchanged. | sources:
    S5, S6 (one publisher). The 2023 guide (S9, pp. 99-100) says an ezrach oleh is handled before
    aliyah like an oleh, so should contact the Jewish Agency in their country (or its Global Center)
    and supply the documents. The guide (pp. 102-103) gives the katin chozer the same advice: before aliyah they are handled like an oleh, so contact the Jewish Agency (or its Global Center) and supply the documents (added after review).
- Agreement: F1, F4: NBN + Jewish Agency + (partly) the Ministry of Aliyah guide. F2: NBN only (UK
  split). F3: no deadline; window is ours. F5: core documents NBN + Jewish Agency; the detail is NBN
  only. F6: apostille NBN + guide; translation NBN only. F7: NBN + guide for the katin chozer too (after review); NBN +
  guide for the ezrach oleh.
- Problems: no law text or Hebrew official page (other than the 2023 guide, older than the rest);
  the gov.il pages on the aliyah visa could not be fetched; organizations' process details can change
  without notice. Item stays unverified.

## Documents

Reused: `doc_law_of_return_proof` (proof of Judaism / eligibility), `doc_foreign_birth_certificate`,
`doc_foreign_marriage_certificate` (marital-status certificates), `doc_police_background_check`.
Not reused: `doc_border_crossing_record` is the Population Authority's record; NBN's entry/exit form
is the applicant's own list, so it stays in the steps.

No new document file. The passport and the personal status affidavit are named in the steps. If the
main session wants a document for the affidavit, a minimal `doc_personal_status_affidavit` would rest
on S2 (18+, three ways to authenticate, valid 6 months and on the aliyah day) and S9 p. 9 (a current
personal-status document issued in the last half year; where a country issues none, a notarized
declaration before an Israeli consul or a notary abroad or in Israel). Its `apostille_needed` would
have to be a TODO (an apostille only if notarized abroad; the schema has no "depends" value), which is
why it was left out.

Updates proposed for the reused documents (not made: outside this item's files):
- `doc_foreign_birth_certificate`: `translation_condition` says no source gives the Jewish Agency's
  rule; S2 now gives NBN's (English, French, Russian, Hebrew generally none; otherwise notarized into
  English or Hebrew). S2 also: long form with both parents' names; hospital certificates and the US
  Consular Report of Birth Abroad are not enough.
- `doc_foreign_marriage_certificate`: title says "with a Hebrew translation" and
  `translation_needed: "yes"` (Population Authority procedure in Israel). For the application from
  abroad NBN accepts English, French, Russian and Hebrew without one, and notarized English
  translations otherwise. Consider `depends` with a condition per procedure. S2: a ketubah, get or
  marriage license is not enough.
- `doc_law_of_return_proof`: its open note "which documents count as proof is not listed" is answered
  in part by S2 and S7/S8 (a rabbi's letter on letterhead from the past year, or conversion
  documents; through a father or grandfather, possibly their birth and marriage certificates).
- `doc_police_background_check`: S1 (valid 6 months) and S9 (issued in the last half year) agree; S4
  says a US FBI check is apostilled by the US State Department and Canadian checks need a Canadian
  apostille. Its `translation_needed` TODO stays open (no source on translation of the check itself,
  beyond S2's general language rule).

## Questions needed

None. `aliyah_basis` and `status_in_israel` cover it. The NBN-or-Jewish-Agency split is by country of
residence; it is stated in the text rather than asked.

## Conflicts

- UK route: owner's brief (NBN for North America and the UK) vs NBN's application page (S3, 2023):
  the NBN application is for North America, UK applicants contact the Jewish Agency. Not a source
  conflict; the task follows S3. Worth the owner's eye.
- Translation of civil certificates: NBN (S2, 2025-07-29: English, French, Russian, Hebrew generally
  no translation; others notarized into English or Hebrew) vs Population Authority procedure for a
  status change in Israel (on `doc_foreign_marriage_certificate` / `doc_foreign_birth_certificate`:
  notarized translation unless Hebrew or Arabic). Different procedures (aliyah from abroad vs in
  Israel), so not a conflict about the same rule; record it if the main session merges the two into
  one document text.

## Hebrew vs English

- Jewish Agency aliyah page, Hebrew (S7) and English (S8): same six stages, same FAQ answers (3-6
  months; same documents; abroad through the Jewish Agency, in Israel through the Population
  Authority). The Hebrew quotes the Law of Return and lists widows and widowers in s.4A as the
  Jewish Agency renders it (the known difference recorded on `doc_law_of_return_proof`). No gaps.
- NBN pages are English only.

## Unfetchable / dead

- gov.il (Population Authority / Ministry of Aliyah) pages on the aliyah visa and the process abroad:
  not tried (gov.il is blocked for automated clients); no specific URL was found on the fetched
  pages (the Jewish Agency links only to the Ministry's landing page
  https://www.gov.il/en/departments/topics/new_immigrants/govil-landing-page). Would upgrade
  `apply_for_aliyah` steps and where.
- Kol Zchut: no page on the aliyah application found. Tried titles (404): עלייה לישראל, אשרת עולה,
  חוק השבות, זכאות לעלייה לפי חוק השבות, עולים חדשים.
- The guide's list of Jewish Agency phone numbers (https://archive.jewishagency.org/he/aliyah/program/5421):
  not fetched (an archive subdomain; not needed).
- Owner's brief: the guide's p. 58 "מועמדים לעלייה" is about the Student Authority's pre-aliyah study
  advice, not the aliyah application; the application is in the appendix on status types, pp. 97-98.

## Not used

- https://www.nbn.org.il/making-aliyah/the-aliyah-process/documents-required-guided/ (last updated
  2026-09-09; cache `nbn-documents-required-guided.txt`): the document list for NBN's Guided Aliyah
  from within Israel (through the Population Authority). Useful for `change_status_in_israel`: a
  police check from every country lived in for over a year for US and UK applicants over 14; NBN
  offers an FBI check with fingerprints and apostille for a fee; the personal status affidavit is
  signed before an Israeli notary in Israel.
- https://www.nbn.org.il/making-aliyah/the-aliyah-process/step-by-step-overview-planning-your-aliyah/
  (no last-updated date shown; published 2021; cache `nbn-step-by-step-overview-planning-your-aliyah.txt`):
  research, a pilot trip 3-6 months ahead, shipping about a month ahead. Not about the application.
- https://www.nbn.org.il/making-aliyah/the-aliyah-process/shlichim-in-north-america/ (last updated
  2025-12-18): list of shlichim, including London and Manchester.

## Sources

- S1: https://www.nbn.org.il/the-aliyah-process-step-by-step-overview/ | The Aliyah Process: Step by Step Overview | publisher: nbn | kind: organization | lang: en | last_updated: 2025-11-23 | fetched: 2026-12-12 | translation: none | cache: `nbn-the-aliyah-process-step-by-step-overview.html`, `nbn-overview.txt`
- S2: https://www.nbn.org.il/documents-you-need/ | Documents You Need | publisher: nbn | kind: organization | lang: en | last_updated: 2025-07-29 | fetched: 2026-12-12 | translation: none | cache: `nbn-documents-you-need.txt`
- S3: https://www.nbn.org.il/aliyah-application/ | Aliyah Application | publisher: nbn | kind: organization | lang: en | last_updated: 2023-08-29 | fetched: 2026-12-12 | translation: none | cache: `nbn-aliyah-application.txt` | notes: old date; the UK line may be out of date
- S4: https://www.nbn.org.il/making-aliyah/the-aliyah-process/apostilles-authentication-of-documents/ | Apostilles & Authentication of Documents | publisher: nbn | kind: organization | lang: en | last_updated: 2026-09-17 | fetched: 2026-12-12 | translation: none | cache: `nbn-apostilles-authentication-of-documents.txt`
- S5: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-an-ezrach-oleh/ | Making Aliyah as an Ezrach Oleh | publisher: nbn | kind: organization | lang: en | last_updated: 2026-07-12 | fetched: 2026-12-12 | translation: none | cache: `nbn-making-aliyah-as-an-ezrach-oleh.txt`
- S6: https://www.nbn.org.il/making-aliyah/the-aliyah-process/making-aliyah-as-a-katin-chozer/ | Making Aliyah as a Katin Chozer | publisher: nbn | kind: organization | lang: en | last_updated: 2026-06-30 | fetched: 2026-12-12 | translation: none | cache: `nbn-making-aliyah-as-a-katin-chozer.txt`
- S7: https://www.jewishagency.org/il/aliyah/ | עלייה לישראל | publisher: jewish_agency | kind: organization | lang: he | last_updated: none shown (page metadata 2026-10-11) | fetched: 2026-12-12 | translation: https://www.jewishagency.org/aliyah/ | cache: `ja-aliyah-he.txt`
- S8: https://www.jewishagency.org/aliyah/ | Aliyah | publisher: jewish_agency | kind: organization | lang: en | last_updated: none shown (page metadata 2026-12-10) | fetched: 2026-12-12 | translation: https://www.jewishagency.org/il/aliyah/ | cache: `ja-aliyah-en.txt`
- S9: https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF | Guide for the New Immigrant, 9th edition, 2023 | publisher: gov_aliyah | kind: official | lang: he | last_updated: 2023-11-08 | fetched: 2026-12-12 | translation: none | cache: `.fetch-cache/g1/moia-guide-2023.txt` (owner's copy) | notes: pp. 8-9 (documents for the flight), 97-98 (the aliyah process), 99-100 (ezrach oleh before aliyah); older than the other sources

## Integration notes for the main session

- Task id: `apply_for_aliyah` (`content/tasks/id-docs/apply_for_aliyah.yaml`), unverified, 7 open
  notes. `npm run validate`: OK, no errors. Window -300 to -30 days (after review: NBN's visa advice, 1-2 months before departure) from arrival, not a hard
  deadline; priority important. `where.online_url` is the Jewish Agency's English aliyah page (it
  serves every country); NBN's application is named in the steps as nbn.org.il.
- Documents reused: `doc_law_of_return_proof`, `doc_foreign_birth_certificate`,
  `doc_foreign_marriage_certificate`, `doc_police_background_check`. New: none (a possible
  `doc_personal_status_affidavit` is described under Documents). Proposed edits to the four reused
  documents are listed under Documents (not made here).
- Conflicts for `docs/content-conflicts.md` (proposed ids):
  - `pre1-uk-route`: owner's brief vs NBN's application page on who handles UK applicants (task
    follows NBN: the Jewish Agency). Owner to confirm.
  - `pre1-translation-abroad-vs-israel`: translation of civil certificates, NBN (from abroad) vs
    Population Authority (in Israel). Only if the reused documents' text is merged; otherwise record
    as a per-procedure difference.
- `docs/sources.md`: no dead links. Unreadable: gov.il aliyah-visa pages (no URL found; blocked
  anyway). Kol Zchut: no page on the application (titles tried, 404) – not dead links, just absent.
- Publisher ids: `nbn`, `jewish_agency`, `gov_aliyah` all exist in `PUBLISHER_NAMES`
  (`src/app/verification.ts`). Nothing to add.
- check-links was not run (as briefed). URLs new to `content/`: S1-S4. S5-S9 are already used by
  other items.
