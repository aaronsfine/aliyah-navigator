# Research notes: brief and format

These notes are the evidence behind the content in `content/`. One file per topic. They are
written in our own words; no text is copied from any site. Fetched page text itself is never
committed (it lives in the gitignored `.fetch-cache/`).

## Decisions from the content owner (C1)

- **Scope for v1: olim**, including ezrach oleh (citizen oleh) and katin chozer (minor
  returning citizen). **Returning residents are out of scope**: note their differences briefly
  as future work in the inventory, don't build tasks for them, and don't propose a
  years-abroad question.
- **Per-fund rules are not conflicts.** Where each health fund (or bank, or municipality) has its
  own rules, record them per organization and don't pick a winner. A conflict is two sources
  disagreeing about the *same* rule.
- **Absorption basket:** a question about receiving it needs a "Not sure" option, or should be
  derived from status where the law allows.
- **gov.il:** don't try to get around the block. List each gov.il page you would have used under
  "Unfetchable", with the task ids it would upgrade; they will be read later, one page at a time.

## Rules for researchers

1. **Only facts from pages you actually fetched in this run.** Never fill a gap from memory or
   general knowledge. If you couldn't fetch it, it is not a fact; record it as a gap.
2. **Hebrew first.** Read the Hebrew page, then the English one. Record where the English is
   missing information, outdated, contradicts the Hebrew, or has broken links.
3. **No single source is automatically right**, government included. For each fact, try to get
   at least two independent publishers (two pages of one organization count as one), and at
   least one of them law/regulation/procedure text or a Hebrew official page.
4. **Source priority:** law and regulation text (Knesset, Wikisource, procedure documents; not Nevo, see rule 7) is the
   highest authority. Then official sites (gov.il, btl.gov.il, municipalities), Kol Zchut
   (Hebrew first; follow its citations to the law), and organizations (nbn.org.il incl.
   Aliyahpedia and per-status guides, Yad L'Olim, Blue & White Finance, Easy Aliyah help center,
   jewishagency.org). Skip social media, law-firm and relocation-company blogs, and news (news
   only to discover a recent law change, which must then be confirmed in law or an official page).
5. **Be polite.** Respect robots.txt. At most one request per second per host. Don't crawl
   whole sites; use sitemaps, guide indexes and search to find the relevant pages.
6. **gov.il blocks automated clients** (Cloudflare 403), in plain fetch, headless browser and
   web fetch alike. Do not try to get around it. Instead:
   - gov.il **PDFs** (gov.il/BlobFolder/...): look for a web.archive.org snapshot from the last
     12 months (CDX API: `https://web.archive.org/cdx/search/cdx?url=<url>&from=2025&output=json&fl=timestamp,original,statuscode`).
     Fetch it as `https://web.archive.org/web/<timestamp>id_/<original>`. Record it with
     `archived_from` = original URL, `last_updated` = the snapshot date.
   - gov.il **HTML pages** are JavaScript apps; their archive snapshots are empty shells. List
     the ones you would have used under "Unfetchable" (with the URL, from search results or
     links on other pages) so the content owner can supply them.
   - Other blocked sites (jerusalem.muni.il, bluewhitefinance.com, help.easyaliyah.com
     currently answer with bot challenges): try once, then a recent archive snapshot, then list
     as unfetchable.
7. **Law text: don't use Nevo.** nevo.co.il's robots.txt disallows all crawlers (and names AI
   agents explicitly), so never fetch it. Read laws and regulations on Hebrew Wikisource
   (he.wikisource.org, which hosts the consolidated text with amendments) or on the Knesset site
   (main.knesset.gov.il, fs.knesset.gov.il for Reshumot/bill PDFs). Kol Zchut's English section
   was removed in 2023 and its search/API are disallowed: use its sitemap or web search.
8. **Watch for change.** Note each page's last-updated date when shown. Flag figures that look
   stale (e.g. an amount for an earlier year) and recent law changes, such as the 2026 change
   to how olim report foreign income.
9. **Paraphrase.** Short identifiers (a form number, an office name, an amount) are fine;
   sentences are not.
10. Fetch date for this research: **2026-12-09**.

## Questionnaire today (rules may use these ids)

`arrival_date` (date; may be in the past), `aliyah_basis` (single; categories TODO, to be
replaced from sources), `birth_year` (year → derived `age`), `has_partner` (boolean),
`children` (list of birth years → derived `children_ages`), `work_situation` (multi: employee,
self_employed, retired, student, not_working), `shipping` (multi: household_goods, vehicle,
neither). If a rule needs something we don't ask, propose a question (id, type, options,
whether it's sensitive) under "Questions needed".

Task categories: id-docs, health, tax, housing, banking, benefits, army, work, family,
transport, education.

## File format: `docs/research/<topic>.md`

```
# <Topic>

Fetched 2026-12-09. Researcher: <topic agent>.

## Summary
<3–6 lines: what an oleh must do in this area, in our words>

## Task candidates

### <proposed_task_id>: <short title>
- Category: <category>
- Who it applies to: <in words; cite facts below>
- Rule sketch: <in terms of the question ids above, or proposed new ones>
- Facts:
  - F1 [applies_if] <paraphrased fact> | value: <the specific value> | sources: S1, S4
  - F2 [timing] <e.g. within N days of arrival; or a window; deadline vs recommended> | sources: ...
  - F3 [steps] ...
  - F4 [documents] ...
  - F5 [cost] ...
  - F6 [where] <office / online service> ...
- Agreement: <for each fact: agreed by which publishers; or "single source"; or "conflict">
- Problems: <single-source facts, conflicts with the values and sources, stale figures>

## Documents
<documents the tasks need: name, how to obtain, apostille/translation needed, with facts + sources as above>

## Questions needed
<id, type, options, sensitive?, which tasks need it, why>

## Conflicts
<fact, value A (source, date), value B (source, date), which should win under the rules
(law > most recently updated), why>

## Hebrew vs English
<page pairs where English is missing info, outdated, contradicts, or has broken links>

## Unfetchable / dead
<URL, what happened (403, bot challenge, 404, timeout), and what it would have been used for>

## Sources
- S1: <url> | <title> | publisher: <id, e.g. kol_zchut, btl, nbn, knesset, nevo, gov_aliyah, tel_aviv_muni> | kind: official|law|kol_zchut|organization | lang: he|en | last_updated: <date or none shown> | fetched: 2026-12-09 | translation: <other-language url or none> | archived_from: <original url, if an archive copy> | notes: <reliability>
```
