# H3: marrying in Israel

Fetched 2026-12-13. Researcher: H3 marriage agent. Draft task:
`content/tasks/family/family_marry_in_israel.yaml` (unverified). Fetched text is in
`.fetch-cache/h3-marriage/` (gitignored); cache file names are given per source below.

## Summary

Jews in Israel marry under Jewish religious law, through the Rabbinate (Rabbinical Courts Jurisdiction
Law ss.1-2). A couple opens a marriage file with a rabbi appointed as marriage registrar; since 2013 the
Ordinance lets a Jewish couple register with any such registrar, wherever they live (s.2A). The file
needs proof of Jewish status and of being single (the jewish-status topic, H3, covers how olim prove it),
witnesses, pre-wedding instruction, and a fee set in regulations (NIS 844 for 2026, 40% off for an oleh
in the first two years). Couples who cannot or will not marry this way can marry in a civil ceremony
abroad and register it at the Population and Immigration Authority; a man and a woman both registered
as having no religion can enter a civil union (brit zugiut) at the Ministry of Justice. Afterwards the
Population Registry must show the marriage (law: report a change within 30 days); Kol Zchut says a
Rabbinate wedding updates it automatically, NBN says to go to the bureau (open conflict).

Existing coverage: `register_foreign_marriage` covers ezrach oleh / katin chozer who married abroad
**before** aliyah (30 days from arrival). The new task covers a wedding **after** aliyah (either route)
and links to that task's document rules by repeating only the step; it does not duplicate the
pre-aliyah case. `army_notify_marriage_or_parenthood` covers telling the army. Proof of Jewish status
is left to the jewish-status task (the step only names it).

## Task candidates

### family_marry_in_israel: If you are getting married: register for the marriage and update your records
- Category: family. Priority optional. Timing `whenever`, trigger "When you plan to get married".
- Rule: `aliyah_basis in [oleh, ezrach_oleh, katin_chozer]` and `marital_status in [partner_not_married,
  no_partner]`. Narrowest available: no question collects religion / Jewish status (see Questions).
- Facts:
  - F1 [steps/summary] Marriage and divorce of Jews in Israel (citizens or residents) are under the
    rabbinical courts' exclusive jurisdiction and are conducted under Torah law (law ss.1-2). Kol Zchut:
    Jews can marry in Israel only through the Rabbinate; Israel has no civil marriage except for people
    with no religion. | rabbinical_courts_jurisdiction_law, kz_jewish_marriage, kz_marriage_abroad.
    Agree: 2 publishers incl. law.
  - F2 [where / hard] A Jewish couple may register with any rabbi appointed as a marriage registrar,
    regardless of where they live or where the wedding is (Ordinance s.2A, 2013). NBN: register at your
    local religious council; bring a teudat ravakut from your own council if you live outside the
    registering council's area. | marriage_registration_ordinance vs nbn_registering_for_marriage.
    Conflict MAR-1 (law wins; shown).
  - F3 [timing] When to open the file: NBN 90 to 21 days before the wedding; Rishon LeZion religious
    council 3 months to 45 days before (later needs special approval). Treated as per-council rules;
    no Ministry/Chief Rabbinate source read. | nbn_registering_for_marriage, rishon_council_marriage_guide.
    Disagree on the late limit (MAR-2).
  - F4 [steps] Documents: Teudat Zehut, three passport photos each, birth certificate at some branches,
    proof of Judaism and of being single (letter from a recognized rabbi abroad; converts bring conversion
    papers and a rabbi's letter), parents' ketubot, divorce or death certificate if relevant, the hall's
    kashrut certificate; missing documents can follow before the wedding. | nbn_registering_for_marriage.
    Rishon council agrees on the parents' marriage certificate and on proof of Judaism where in doubt
    (checked by the rabbinical court). Mostly single source.
  - F5 [steps] Two witnesses who know each partner is single, not close relatives. | NBN only.
  - F6 [steps] Bride and groom are referred to separate instructors on family purity before the wedding.
    | nbn_registering_for_marriage, rishon_council_marriage_guide (fee covers groom's and bride's
    instruction). Agree: 2 publishers (one a religious council, Hebrew official).
  - F7 [steps] Mikveh: NBN says the religious council requires the bride to immerse on the eve of the
    wedding as the end of her family-purity studies; she gets a form signed there, which the officiating
    rabbi asks for. Written neutrally, attributed to NBN. | NBN only.
  - F8 [steps] Own rabbi must be approved by the council to officiate (NBN); Rishon council: an outside
    rabbi must be on the authorized list and fill its "blue form". | 2 publishers agree in substance.
  - F9 [steps] After the wedding: ketubah copy to the council within 3 days; certificate ready about 2
    weeks later at the council. | NBN only.
  - F10 [cost / hard] Fee for registering and arranging a marriage: NIS 844 (schedule item 1(a), amounts
    "updated for 2026"); marriage-agreement verification NIS 327; opening a file with no wedding NIS 210;
    amounts change every January 1 by CPI (reg. 8). 40% discount if one partner is: a soldier in regular
    (not career) service, national service, needy (welfare certificate), student or yeshiva student up to
    30, new immigrant (an Israeli resident in the first two years after aliyah), disabled (BTL or MoD
    certificate), blind or visually impaired (reg. 3). | religious_services_fees_regs, kz_fee_discount
    (40%, same groups, refund if missed: KZ only), nbn_registering_for_marriage (40%, oleh in first two
    years; fee NIS 709, stale). Amount: law only + stale NBN (MAR-3, law wins). Discount: 3 publishers agree.
  - F11 [steps / hard] A resident must report a change in registry details within 30 days (Population
    Registry Law s.17). | law_population_registry; kz_marriage_abroad (30 days, offence).
  - F12 [notes_if] Registry update after a Rabbinate wedding: KZ (2026-01-25) automatic, go only to change
    surname; NBN (2026-06-04) visit or mail to the bureau, free; bring both IDs, passport, Rabbanut
    certificate, photos and forms for a name change. | kz_status_change vs nbn_registering_for_marriage.
    Conflict MAR-4 (open). Free: both agree.
  - F13 [steps] Civil marriage abroad by an Israeli citizen or resident (incl. oleh certificate holders)
    must be registered at the local bureau: both go if both Israeli, else the Israeli spouse; both IDs,
    Israeli passports, original certificate with apostille (or mission verification) and notarized Hebrew
    translation; KZ includes same-sex couples. | kz_marriage_abroad, kz_status_change (one publisher);
    existing register_foreign_marriage has the PIBA procedure 2.11.0001 for the same rule.
  - F14 [notes_if] Civil union: a man and a woman, both 18+, Israeli residents, registered as having no
    religion, not related or married, register with the Ministry of Justice's couplehood registrar for a
    fee; treated as married except for status-for-spouse rules and an 18-month wait for adoption /
    surrogacy. | civil_union_law s.2, kz_civil_union. Agree (law + KZ). KZ adds a 40% fee discount for an
    oleh in the first two years (KZ only; not used).
  - F15 [steps] Ministry of Aliyah update: bring updated IDs with sefach, Teudat Oleh, joint bank details
    if both olim; two olim get one joint Teudat Oleh; married to an Israeli, the Teudat Oleh is stamped.
    | NBN only.

## Sources

| id | URL | title | publisher | kind | lang | last updated | cache |
|---|---|---|---|---|---|---|---|
| marriage_registration_ordinance | he.wikisource.org/wiki/פקודת_הנישואין_והגירושין_(רישום) | פקודת הנשואין והגירושין (רישום) | knesset | law | he | 2025-05-27 | ws_פקודת_* |
| rabbinical_courts_jurisdiction_law | he.wikisource.org/wiki/חוק_שיפוט_בתי_דין_רבניים_(נישואין_וגירושין) | (title) תשי״ג–1953 | knesset | law | he | 2025-12-30 | ws_חוק_שיפוט_* |
| religious_services_fees_regs | he.wikisource.org/wiki/תקנות_שירותי_הדת_היהודיים_(אגרות_שירותים) | תשע״ד–2013 | gov_religious_services (new) | law | he | 2026-10-05 | ws_fees_regs |
| (not cited) jewish_religious_services_law | he.wikisource.org/wiki/חוק_שירותי_הדת_היהודיים | s.7(b) fee power | knesset | law | he | 2026-12-13 | ws_חוק_שירותי_* |
| law_population_registry | he.wikisource.org/wiki/חוק_מרשם_האוכלוסין | s.17 | knesset | law | he | 2026-11-29 | ws_registry |
| civil_union_law | he.wikisource.org/wiki/חוק_ברית_הזוגיות_לחסרי_דת | התש״ע–2010 | knesset | law | he | 2024-09-23 | ws_brit |
| kz_fee_discount | kolzchut.org.il/he/הנחה_בתשלום_אגרת_רישום_נישואין_ברבנות | | kol_zchut | kol_zchut | he | 2025-10-28 | kz_fee_discount |
| kz_jewish_marriage | kolzchut.org.il/he/נישואין_בין_יהודים | (portal) | kol_zchut | kol_zchut | he | 2025-11-05 | kz_jews |
| kz_status_change | kolzchut.org.il/he/שינוי_מצב_אישי_במרשם_האוכלוסין_עקב_נישואין,_גירושין_או_התאלמנות | | kol_zchut | kol_zchut | he | 2026-01-25 | kz_status_change |
| kz_marriage_abroad | kolzchut.org.il/he/רישום_נישואים_אזרחיים_שנערכו_מחוץ_לישראל | | kol_zchut | kol_zchut | he | 2026-07-01 | kz_abroad |
| kz_civil_union | kolzchut.org.il/he/ברית_זוגיות_לחסרי_דת | | kol_zchut | kol_zchut | he | 2025-10-05 | kz_brit_zugiut |
| nbn_registering_for_marriage | nbn.org.il/life-in-israel/government-services/registering-for-marriage/ | Registering for Marriage | nbn | organization | en | 2026-06-04 | nbn_registering |
| rishon_council_marriage_guide | mdrl.org.il/הנחיות-פתיחת-תיק-נישואין/ | הנחיות פתיחת תיק נישואין | rishon_lezion_religious_council (new) | official | he | 2020-04-01 | mdrl_guidelines (also mdrl = council's marriage index, 2023-10-04, not cited) |
| (not cited) itim guide | itim.org.il/לפרוץ-את-הבירוקרטיה-... | | itim (advocacy) | organization | he | 2026-08-25 | itim; vague, says registration is "as a rule" by residence, which the Ordinance s.2A no longer requires |

All fetched 2026-12-13. No English versions of the Kol Zchut or law pages; NBN has a Hebrew site link but
no Hebrew version of this page was checked.

## Conflicts

- MAR-1 (where): Ordinance s.2A any registrar regardless of residence vs NBN "local religious council".
  Law wins; shown.
- MAR-2 (timing): file window NBN 90-21 days vs Rishon council 3 months-45 days. Per-council rule? Open.
- MAR-3 (cost): NIS 844 (regulations, 2026) vs NIS 709 (NBN, stale). Law wins; shown.
- MAR-4 (registry update after Rabbinate wedding): KZ automatic vs NBN go to the bureau. Open; shown
  as a source note, step says to check the sefach.

## Pages that failed

- gov.il procedure 2.11.0001 (web.archive.org 20260316 snapshot): fetched, but text not extractable
  (Hebrew font without a text layer). Would settle MAR-4.
- gov.il "תעודה וכתובה גיליון 6" (Chief Rabbinate newsletter PDF, direct BlobFolder fetch worked):
  no Hebrew text layer either.
- Not tried (gov.il HTML, JavaScript apps): Ministry of Religious Services marriage-registration service
  page, list_of_religious_councils_and_their_heads, the mikve landing page, PIBA personal-status
  service page. Would upgrade family_marry_in_israel (timing, steps, MAR-4).
- Kol Zchut guessed titles (רישום_לנישואין etc.) 404; found the real pages by search.

## For the main session

- **New publisher ids:** `gov_religious_services` = "the Ministry of Religious Services" (its regulations:
  law); `rishon_lezion_religious_council` = "the Rishon LeZion Religious Council" (official). Add to
  WRITING.md and `src/app/verification.ts` names.
- **Conflict entries (docs/content-conflicts.md), prefix MAR-:** MAR-1 (resolved, law_wins, shown in
  steps), MAR-2 (open, timing window per council), MAR-3 (resolved, law_wins, NBN fee stale), MAR-4 (open,
  automatic registry update). In the YAML, MAR-1 and MAR-3 are still open notes: the main session can
  mark them `resolved: true, rule: law_wins, shown_in: steps / cost` if the conflict ids are added.
- **Owner questions:** (1) Add a question on religion / Jewish status (shared with the jewish-status
  topic) so the Rabbinate steps show only to Jewish couples and the civil-union note only to people
  registered with no religion? (2) Keep the fee figure (changes every January 1; NIS 844 is the 2026
  amount and will be stale in under three weeks) or show only the 40% oleh discount?
  (3) Cover same-sex couples (KZ: civil marriage abroad is registered) and other religious courts in a
  separate task, or leave out?
- **Questions needed:** `religion` or `jewish_status` (single; e.g. jewish, no_religion, other; sensitive,
  optional, "Not sure"). Coordinate with the jewish-status researcher. No change made.
- **Follow-up:** `register_foreign_marriage` could add a line pointing to this task for marriages after
  aliyah (not edited here).
- Rough token use: about 110k.
