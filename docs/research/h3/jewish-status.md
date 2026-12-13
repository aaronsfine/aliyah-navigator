# H3: proving Jewish status (birur yahadut)

Fetched 2026-12-13. Researcher: H3 jewish-status agent. Draft task:
`content/tasks/family/family_prove_jewish_status.yaml` (unverified). Fetched text is in
`.fetch-cache/h3-jewish-status/` (gitignored); cache file names are given per source below.

## Summary

Marriage and divorce of Jews in Israel are under the exclusive jurisdiction of the rabbinical courts
and are conducted under Jewish law (Rabbinical Courts Jurisdiction (Marriage and Divorce) Law ss.1-2).
When a couple registers to marry through the Rabbinate, each partner has to prove being Jewish; the
Population Registry entry does not count (ITIM). Proof at the marriage registration office is
usually the parents' Israeli Rabbinate marriage certificate; failing that, a letter from an Orthodox
rabbi abroad whom the Rabbinate recognizes (ITIM, NBN, Kol Zchut). Without an accepted document,
the person goes through birur yahadut (clarification of Judaism) at the regional rabbinical court
nearest home: open a file with the courts' form, meet a clarification investigator with original
documents, then a short hearing before a judge; appeal to the Great Rabbinical Court within 30 days
(Kol Zchut). The courts' form says a request can be made at any age and any time, not tied to a
wedding date, and early is often better.

Existing coverage: `family_marry_in_israel` (another H3 agent, same batch) covers registering to
marry and lists "proof that you are Jewish and single" among the documents, pointing to this topic.
`register_foreign_marriage` covers a marriage abroad (NBN's ishur nisuin note). `doc_law_of_return_proof`
is the Law of Return proof for aliyah (a different process, Population Authority / Jewish Agency); it is
not reused. The new task does not repeat registering to marry; it covers only the proof.

Burial: no fetched page says an oleh must prove Jewish status for burial (ITIM's adult burial guide does
not mention it). Not covered; recorded as a gap. Divorce: ITIM has a page saying a person asked to prove
Jewish status in a rabbinical-court divorce should consult ITIM; nothing more, not covered.

## Task candidates

### family_prove_jewish_status: Prove your Jewish status to the Rabbinate when you register to marry
- Category: family
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` (narrowest available). Timing `whenever`,
  trigger "When you plan to register to marry in Israel, or the Rabbinate asks you to prove that you are
  Jewish". Priority optional.
- Facts:
  - F1 [applies_if] Marriage and divorce of Jews in Israel (citizens or residents) are under the
    rabbinical courts' exclusive jurisdiction and conducted under Jewish law (law ss.1-2). Kol Zchut:
    Jews can marry in Israel only through the rabbinical system. | sources: law_rabbinical_courts_jurisdiction,
    kz_marriage_jews. Agree: 2 publishers incl. law.
  - F2 [applies_if / steps] Each partner must prove being Jewish when registering to marry; a Jewish
    entry in the Population Registry does not suffice. | sources: itim_proof_marriage (both points);
    kz_ishur_yahadut (proof needed from anyone registering without parents' Rabbinate marriage
    certificate or ketubah). Registry point: ITIM only.
  - F3 [steps] At the marriage registration office, proof is one of: parents' Israeli Rabbinate marriage
    certificate; a sibling's Rabbinate marriage certificate (with ID and appendix of sibling and mother);
    a maternal relative's (with birth/ID documents showing the link); a letter from a rabbi abroad
    recognized by the Rabbinate. | sources: itim_proof_marriage (full list); kz_ishur_yahadut (Orthodox
    ketubah or Orthodox rabbi's letter from abroad may suffice, depending on the country);
    nbn_registering_marriage (letter from a recognized rabbi abroad; parents' ketubot). Parents' certificate
    and rabbi's letter agree (3 publishers); sibling / relative certificates ITIM only.
  - F4 [steps] The rabbi's letter: Orthodox rabbi on the Rabbinate's list of recognized rabbis, confirming
    the person or their parents are Jewish; official letterhead; how the rabbi knows the family; if no such
    rabbi, an Orthodox rabbinical court in the country of origin, usually for a fee; mainly practical for
    olim from North and South America and Western Europe, hard for the former Soviet Union. | sources:
    itim_proof_marriage; NBN: letter states Jewish and born to a Jewish mother. Details ITIM only.
  - F5 [notes_if] Single status in the letter: ITIM only if living abroad or made aliyah less than 6
    months before registering; NBN always. Conflict JS-1.
  - F6 [steps] Kol Zchut recommends asking the marriage office whether a confirmation from the community
    rabbi or court abroad can replace the court process; in some countries of origin (e.g. North America)
    it can. ITIM: checking in advance that documents are recognized saves time. | sources:
    kz_birur_yahadut, itim_proof_marriage. Agree on the advice; North America example Kol Zchut only.
  - F7 [steps / where] Without an accepted document: birur yahadut file at the regional rabbinical court
    nearest home. | sources: kz_birur_yahadut, rbc_birur_form (court per the local jurisdiction rules),
    kz_ishur_yahadut, itim_proof_marriage. Agree (Kol Zchut, rabbinical courts, ITIM).
  - F8 [steps] Opening the file: the courts' request form plus a copy of ID (with appendix), passport or
    driving license; by email to the clarification department (yaadut@rbc.gov.il) or at the court office
    near home; remote filing first needs the courts' form consenting to electronic delivery of court
    documents (filled once while a file is active). Kol Zchut also gives fax 02-6203766; information center
    *5889 ext. 3 (Kol Zchut, form) or *4558 (form, ITIM). | sources: rbc_birur_form, kz_birur_yahadut,
    itim_proof_marriage. Agree. Hebrew official (form) + Kol Zchut.
  - F9 [steps] Request at any age, any time, no need to wait for a wedding date; early is often better
    while evidence and witnesses are available. A clarification can help first-degree relatives; the
    confirmation may help maternal relatives who ask. | sources: rbc_birur_form only (Hebrew official,
    soft fact).
  - F10 [steps / documents] Documents: originals of birth certificates (applicant, mother, maternal
    grandmother; form: also parents, grandparents, siblings, uncles), parents' and maternal grandparents'
    marriage certificates or ketubot, an Israeli rabbinical court confirmation for a maternal relative,
    family photos with Jewish symbols; helpful: foreign records stating Jewish origin (divorce, death,
    adoption, paternity, studies, property, army service, work book, party card), letters from recognized
    rabbis, Red Cross WWII migration records. | sources: rbc_birur_form, kz_birur_yahadut,
    itim_proof_marriage. Agree.
  - F11 [steps] Meeting with a clarification investigator; bring all originals; the investigator's
    recommendation goes to the judges; documents are checked by Rabbinate staff who read the source
    language and sent to experts if forgery is suspected (Kol Zchut); ask the clerk to scan originals and
    keep them (ITIM); the investigator may refer to Shorashim or ask for more documents (ITIM). | sources:
    rbc_birur_form, kz_birur_yahadut, itim_proof_marriage. Core agrees; details single-source as noted.
  - F12 [steps] Hearing before a judge, a few minutes on average (Kol Zchut); bring mother or maternal
    grandmother (Kol Zchut, ITIM). | sources: kz_birur_yahadut, itim_proof_marriage.
  - F13 [steps / hard] Appeal to the Great Rabbinical Court of Appeals in Jerusalem within 30 days of the
    decision, with reasons and new documents (address King George 24). | sources: kz_birur_yahadut only.
  - F14 [cost / hard] Kol Zchut: no fee for birur yahadut. ITIM: the registrar's referral to the court
    exempts from a 250 NIS fee. A rabbinical court abroad usually charges (ITIM). | Conflict JS-2.
  - F15 [notes_if] Exemption: if a first-degree maternal relative already went through birur yahadut at an
    Israeli rabbinical court. | sources: kz_birur_yahadut, rbc_birur_form (relative's confirmation as an
    attachment). Agree.
  - F16 [notes_if] Olim from Ethiopia: separate clarification with appointed rabbis. | sources:
    kz_birur_yahadut, itim_proof_marriage. Agree.
  - F17 [notes_if] A registrar who refers to the court must give written reasons; country of origin alone
    is not a reason; ITIM offers advice. | sources: itim_proof_marriage only.
  - Not used: ITIM's figures (about 4,000 clarifications a year; over 95% end with a confirmation), its
    criticism of DNA tests and of the process, and its 2021 petition on relatives' files (advocacy, single
    source, not a step).
- Agreement: F1, F3 (core), F6 (advice), F7, F8, F10, F12, F15, F16 agree across 2+ publishers. Single
  source: F2 registry point, F3 sibling/relative certificates, F4 details, F9 (form, Hebrew official, soft),
  F13 (Kol Zchut), F17 (ITIM). Independence caveat: Kol Zchut's three pages credit ITIM for their original
  text, so Kol Zchut and ITIM may not be independent.

## Documents

None new and none reused. The birth and marriage certificates for birur are family records (mother's and
grandmother's), not the reader's own `doc_foreign_birth_certificate`; they are listed in the steps. A
future `doc_rabbi_letter_jewish_status` (letter from a recognized rabbi abroad) could be shared with
`family_marry_in_israel`.

## Questions needed

- The rule cannot tell who is Jewish or who plans to marry in Israel. Proposed (sensitive, optional):
  `religious_marriage_plan` (single: `yes_planning`, `maybe_later`, `no`, plus "Not sure" with
  `unknown: true`), "Do you plan to marry in Israel through the Rabbinate?". An alternative that also
  serves `family_marry_in_israel`: `jewish_under_halacha` (single: yes / no / not sure; sensitive). Owner
  decision; asking about religion is sensitive.

## Conflicts

- JS-1 (proposed). Single status in the rabbi's letter: "only if the person lives abroad or made aliyah less
  than six months before registering" (ITIM, modified 2026-02-22) vs "the letter must state that you are
  single" with no condition (NBN Registering for Marriage, modified 2026-06-04). Not law text; NBN is newer,
  but both are shown in a source note. Open.
- JS-2 (proposed). Fee for birur yahadut: "no fee" (Kol Zchut, 2025-07-31) vs "registrar's referral to get
  the 250 NIS fee exemption" (ITIM, 2026-02-22). They may not contradict (a fee may apply without a
  referral), but no source states the rule; the courts' form says nothing. Both shown in `cost`. Open.
- Not a conflict: phone numbers. Kol Zchut gives *5889 ext. 3, ITIM *4558; the courts' form gives both.

## Hebrew vs English

- All Hebrew sources agree on the core process. ITIM's page links an English version ("EN" in its menu),
  not fetched. NBN (English only) covers only the rabbi's letter and parents' ketubot at registration; it
  does not mention birur yahadut at the rabbinical court.

## Unfetchable / not fetched

- https://www.gov.il/he/service/rbc-jewish-confirmation (rabbinical courts' service page): 403 (gov.il).
  Would add the official wording for `where`, `cost` and the process; upgrade `family_prove_jewish_status`.
  Add to docs/gov-il-pages.md.
- https://www.gov.il/he/Departments/General/providing_jewish_certificates (Ethiopian-community
  clarification, linked by ITIM): gov.il, not tried.
- https://www.gov.il/he/departments/general/list_of_religious_councils_and_their_heads (linked by NBN):
  gov.il, not tried.
- No fetched page gives the Chief Rabbinate's list of recognized rabbis abroad.
- Kol Zchut pages guessed before reading links (בירור_יהדות_לצורך_נישואין, הוכחת_יהדות, רישום_לנישואין): 404;
  not real pages, not cited.
- web.archive.org CDX briefly answered "Temporarily Offline" once; a retry worked.

## Sources

- law_rabbinical_courts_jurisdiction: https://he.wikisource.org/wiki/חוק_שיפוט_בתי_דין_רבניים_(נישואין_וגירושין)
  | חוק שיפוט בתי דין רבניים (נישואין וגירושין), תשי״ג–1953 (ss.1-2) | publisher: knesset | kind: law |
  lang: he | last_updated: 2025-12-30 (last Wikisource revision) | fetched: 2026-12-13 | translation: none |
  cache: law_jurisdiction.json, law_jurisdiction.txt
- rbc_birur_form: https://web.archive.org/web/20260508144446id_/https://www.gov.il/BlobFolder/service/rbc-jewish-confirmation/he/request%20judaism.pdf
  (archived_from the gov.il BlobFolder URL) | טופס בקשה ומסירת פרטים לצורך בירור יהדות, form 304-031-05,
  version 05/11/2022 | publisher: gov_rabbinical_courts (proposed) | kind: official | lang: he |
  last_updated: 2026-05-08 (snapshot) | fetched: 2026-12-13 | cache: rbc_form.pdf, rbc_form2.txt, rbc_form_rev.txt
- kz_birur_yahadut: https://www.kolzchut.org.il/he/בירור_יהדות | בירור יהדות | kol_zchut | kol_zchut | he |
  2025-07-31 | 2026-12-13 | none | cache: kz_birur.html/.txt | credits ITIM for the original text
- kz_ishur_yahadut: https://www.kolzchut.org.il/he/אישור_יהדות | אישור יהדות | kol_zchut | he | 2025-09-09 |
  2026-12-13 | cache: kz_ishur | credits ITIM
- kz_marriage_jews: https://www.kolzchut.org.il/he/נישואין_בין_יהודים | נישואין בין יהודים (portal) | kol_zchut |
  he | 2025-11-05 | 2026-12-13 | cache: kz_nisuin | names ITIM among aid organizations
- itim_proof_marriage: https://itim.org.il/guides-and-info/הוכחת-יהדות-לנישואין/ | הוכחת יהדות לנישואין |
  itim (proposed) | organization | he | 2026-02-22 (article modified time) | 2026-12-13 | English version
  linked, not fetched | cache: itim_proof_marriage
- itim_birur (not cited): https://www.itim.org.il/בירור-יהדות/ | ITIM policy page on clarifications | itim | he |
  2026-02-22 | cache: itim_birur
- itim_marriage_abroad_couples, itim_proof_divorce, itim_burial, itim_open_file (not cited; read for
  coverage): itim.org.il/guides-and-info/{רישום-לנישואין-לזוגות-מחול, הוכחת-יהדות-בגירושין, קבורה-מבוגרים,
  פתיחת-תיק-ברבנות}/ | itim | he | 2026-01-22 to 2026-02-22 | cache: same names
- nbn_registering_marriage: https://www.nbn.org.il/life-in-israel/government-services/registering-for-marriage/
  | Registering for Marriage | nbn | organization | en | 2026-06-04 | 2026-12-13 | cache: nbn_marriage
- nbn_personal_status (not cited; already in register_foreign_marriage):
  https://www.nbn.org.il/life-in-israel/government-services/approval-of-personal-status/ | nbn | en |
  2023-07-16 | cache: nbn_personal_status

## For the main session

- **New publisher ids** (add to docs/research/WRITING.md and to `PUBLISHER_NAMES` in
  src/app/verification.ts; a test checks every publisher has a reader name):
  - `gov_rabbinical_courts` = "the rabbinical courts" (Rabbinical Courts Administration; its forms and
    gov.il pages), official.
  - `itim` = "ITIM" (ITIM, nonprofit for religious services), organization.
- **Conflict entries** (docs/content-conflicts.md): JS-1 (single status in the rabbi's letter: ITIM vs
  NBN) and JS-2 (birur fee: Kol Zchut "no fee" vs ITIM "250 NIS exemption with referral"), both open,
  item `family_prove_jewish_status`.
- **Owner questions** (docs/blockers.md, optional): (1) Add a sensitive optional question so this step
  and `family_marry_in_israel` reach only readers it fits (see Questions needed)? (2) Show the courts'
  information-center phone numbers and email in the step (done in the draft) or link the gov.il page only?
  (3) Burial: no source found that olim must prove Jewish status for burial; leave out?
- **Cross-link:** `family_marry_in_israel` could mention this step in its documents step (another agent's
  file, not edited). docs/gov-il-pages.md: add rbc-jewish-confirmation.
- **Questions:** none changed.
- **Snapshots:** persona and matrix snapshots will change for this new task; not updated here.

## Run 8 (2026-12-13): the rabbinical courts' service page

`https://www.gov.il/he/service/rbc-jewish-confirmation` returns 403 to a plain fetch and to
`npm run fetch-rendered`, so it was read from the web.archive.org snapshot of 2026-03-13
(`rbc_birur_page`; the page itself says it was updated 2025-07-24). Paraphrased:

- It is the courts' service for applying to open a Jewish status clarification (birur yahadut), at
  any age and not only close to a wedding; the confirmation then holds for marriage and other uses.
- Apply with the courts' request form plus documents (ID or passport with the appendix; parents' or
  maternal relatives' marriage documents; original birth certificates of the applicant and relatives;
  an Israeli rabbinical court confirmation for a maternal relative if there is one; family photos),
  sent by email to the clarification center or handed in at the court's office. A meeting with an
  investigator and then a hearing follow; bring the originals to the meeting.
- The page says the service is free (added to JS-2 in `docs/content-conflicts.md`; JS-2 stays open).
- Earlier relatives' clarifications can help close relatives; say so when applying.

Reader text is unchanged (owner decision H3 #9: link the page only, no phone numbers or email).
