# Items to carry into docs/sources.md (compiled at the end of C1)

- Dead: the English Tax Authority olim information sheet PDF (found by `npm run check-links`
  while writing documents; it was only a translation_url and was removed from
  doc_tax_form_2402). URL in docs/link-check.json.

# Conflicts to carry into docs/content-conflicts.md

- health_register_fund (status received in Israel): 90 days from the status date (National
  Health Insurance Law s.3A, BTL) vs from arrival (Kol Zchut). Law wins; task unverified.

# More dead links (npm run check-links, 2026-12-09)

- https://www.btl.gov.il/English%20Homepage/Benefits/Unemployment%20Insurance/Pages/Conditionsofeligibility.aspx
  (404; BTL's English unemployment-eligibility page). It was only the English counterpart
  (translation_url) of a Hebrew BTL page, so it was removed from btl_income_support_after_first_year,
  moia_dmei_kiyum and btl_open_self_employed_file. The Hebrew page is live.
- Not dead, but unreachable from the checker: three boi.org.il pages (connection failed) and two
  web.archive.org snapshots (connect timeout). 35 links answer with bot-challenge pages
  (mostly he.wikisource.org law pages, which researchers read through a web fetcher).
- First run reported seven gov.il PDFs as 404; they load fine (gov.il answered 404 briefly).
  check-links now confirms a 404 with a GET after a pause.
