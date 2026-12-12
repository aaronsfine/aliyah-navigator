# L2 letters, part B: IDF, Israel Post, Ministry of Aliyah, customs (ID-01, IP-01, MA-01, MA-02, TX-06)

Fetched 2026-12-12. Researcher: L2 part B agent. Map rows: `docs/coverage/letters.md`, sections
"7. Ministry of Aliyah and Integration", "13. IDF, Israel Post" and "2. Tax Authority".
Raw page text was kept only in the session scratchpad, not in git. Everything below is paraphrase.

| Row | Entry | Outcome |
|---|---|---|
| ID-01 | `content/letters/idf_tzav_rishon.yaml` | Accepted, `unverified` (5 open notes) |
| IP-01 | `content/letters/post_registered_mail_notice.yaml` | Accepted, `unverified` (6 open notes) |
| MA-02 | `content/letters/moia_subsistence_certificate.yaml` | Accepted, `unverified` (6 open notes) |
| MA-01 | `docs/research/letters/drafts/moia_sal_klita_stopped_abroad.yaml` | Held back: no source says a letter exists |
| TX-06 | `docs/research/letters/drafts/customs_parcel_tax_notice.yaml` | Held back: markers rest on Kol Zchut only; the notice may be an SMS from a courier |

No fetched source gives a number of days for any of these: the IDF first order sets its own date (`kind: on_letter`); the others are `kind: unknown`.

## Sources read (all fetched 2026-12-12)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| IDF-TZAV | mitgaisim.idf.il, כתבות / צו ראשון / איך להתכונן לצו הראשון? | idf | official | he | 2021-11-01 (on page) |
| IDF-FAQ | https://www.mitgaisim.idf.il/faq/ שאלות ותשובות | idf | official | he | none shown |
| IDF-FORMS | mitgaisim.idf.il/טפסים-שימושיים/ (forms list; only used to see the medical questionnaire's name) | idf | official | he | none shown |
| LAW-SSL | he.wikisource.org, חוק שירות בטחון [נוסח משולב], התשמ"ו-1986 (API wikitext; ss.3, 5, 12, 43, 46, 55) | knesset | law | he | page revision 2026-09-27 |
| LAW-POSTAL | he.wikisource.org, חוק הדואר, התשמ"ו-1986 (API wikitext; ss.1 definition of the company, 56A) | knesset | law | he | page revision 2026-10-29 |
| NBN-TZAV | https://www.nbn.org.il/nbnlsp/joining-the-israeli-army-tzav-rishon-first-notice-and-drafting/ (redirect from the Aliyahpedia URL) | nbn | organization | en | 2023-03-30 |
| BTL-OLIM-HE | https://www.btl.gov.il/ZcuyotAsdience/oleChdash/Pages/rishum.aspx רישום לקופת חולים ותשלום דמי ביטוח | btl | official | he | none shown |
| BTL-OLIM-HMO | btl.gov.il English page "Registration to HMO and payment of insurance contributions - New Olim" | btl | official | en | none shown |
| KZ-SAL | Kol Zchut: סל קליטה (article page; the API answered 403) | kol_zchut | kol_zchut | he | 2026-10-21 (on page) |
| KZ-IMPORT | Kol Zchut: זכותון בנושא יבוא אישי (חבילות מחו"ל) | kol_zchut | kol_zchut | he | 2026-11-09 (on page) |
| KZ-SERVICE | Kol Zchut: המצאה (מסירת מסמך רשמי לנמען) במסגרת הליכי הוצאה לפועל | kol_zchut | kol_zchut | he | 2026-03-22 (on page) |
| MOIA-14.211 | https://www.gov.il/BlobFolder/generalpage/procedures_draft_3/he/14.211.pdf (basket procedure, dated 2020-06-10) | gov_aliyah | law | he | downloaded, but **not read**: the Hebrew has no extractable text layer and no page renderer was available |

## Unfetchable or not used

| URL / site | What happened |
|---|---|
| Kol Zchut API (`/w/he/api.php`) | 403 Cloudflare challenge in this run (plain curl and WebFetch). Not worked around. The article pages themselves answered 200 and were read instead; their "last updated" line is printed on the page. |
| https://www.israelpost.co.il/, https://doar.israelpost.co.il/ | 403, Israel Post's "access blocked" page (Cloudflare). Not worked around. |
| gov.il pages (absorption basket, customs guide for olim) | 301 to a Cloudflare challenge (403). Not worked around. Only the BlobFolder PDF above downloaded. |
| web.archive.org | CDX and snapshot requests answered 503 "Temporarily Offline" during this run; no archive copies used. |
| Kol Zchut page צו ראשון | 404 (no such page). |

## Per letter

### ID-01 First call-up order, tzav rishon (`idf_tzav_rishon`)

- What it is (IDF-TZAV): the order (also called the summons) gives the day and hour to come and a
  personal login code for the personal area of the mitgaisim site. There you upload medical
  documents and diagnoses, fill in a data-check questionnaire up to 3 days before, and later see
  your results (about 3 months after). A booklet and bus vouchers come with it. The medical
  questionnaire comes with the summons by mail; the family doctor fills in height, weight, blood
  pressure and pulse; valid 3 months; send it about two weeks before. Bring the summons, valid ID
  (Israeli ID card, Israeli passport, Israeli driver's license, teudat oleh or a 'shoher' card),
  parents' personal details and foreign passport if any, and the signed questionnaire; without them
  the day can't be completed. Stations: data check, computer tests, interview (sets the Hebrew
  score), medical exam (sets the profile).
- IDF-FAQ: service center 1111 extension 1; move a call-up with the button in the personal area or
  Meitav's WhatsApp line; postpone or bring forward enlistment via 1111 and a reasoned request
  through the site; a lost order: come with valid ID; documents up to two weeks before; repeated
  no-shows bring a warning order (come within 48 hours, by 9:00) and then an arrest order, which is
  also a bar on leaving the country, carried out by police at home; quality data appear about 14
  working days after the first order.
- LAW-SSL: an officer may call a candidate by order to register (s.3) and to a fitness exam (s.5);
  the candidate must come at the time and place set. Not coming to the exam allows a call-up to
  service before fitness is set (s.12). Not fulfilling a duty under the law: 2 years in prison
  (s.46(a)(1)); 5 years with intent to evade (s.46(b)). A personal order sent by registered mail to
  the registered address counts as known 72 hours after mailing; by regular mail, the same unless
  shown otherwise (s.55(e)). Candidates may not go abroad without a permit (s.43; not used).
- NBN-TZAV (2023-03-30): the order goes to the address on the teudat zehut; notices also come via
  the site, SMS and email; it gives date, hour and a personal code; the medical questionnaire must
  go back within 14 days of receipt; 1111 for scores; olim usually get it 6-12 months after aliyah
  (not used in reader text).
- Conflict (open note): when to send the medical questionnaire. IDF: about two weeks before the
  appointment (shown). NBN: within 14 days of receipt. Neither is law; not a deadline.
- Gaps: the printed heading and sender line (no sample); the WhatsApp number; IDF-TZAV is over 5
  years old.
- Markers: sender names and the heading forms come from the IDF site and the law. Excludes (from
  IDF-FAQ names): warning order, arrest order, Yom HaMea (with the prefixed forms the matcher
  needs), enlistment order; added in review: medical results ("תוצאות הבדיקה הרפואית"), "הפרופיל
  הרפואי שנקבע", "השלמת הליכי", reserve duty ("מילואים", "צו קריאה"). Headings also include
  "מוזמן/מוזמנת לצו הראשון".

### IP-01 Registered-mail notice (`post_registered_mail_notice`)

- LAW-POSTAL s.56A (added in 5777, 2016-17): the sender must mark a registered item clearly with its
  name (the state and its bodies, defined as government ministries and their units, the police, the
  fire and rescue authority, courts and tribunals, appear as "the State of Israel", without an
  address), its address, and whether a presumption of delivery under any law may apply. A
  licensee may not accept a registered item without these. A licensee that leaves a
  "registered-mail notice" must show those details in it. The law defines the notice: it tells the
  addressee of a registered item and invites them to collect it, when delivery against signature at
  the address was not possible. The company is "חברת דואר לישראל בע״מ" (s.1).
- LAW-SSL s.55(e)(2): an IDF order sent by registered mail counts as known 72 hours after mailing
  (used as the example in "consequences").
- KZ-SERVICE: the Execution Office sends most documents through Israel Post by registered mail
  with a delivery confirmation; a refusal is noted by the carrier and counts as full delivery.
- KZ-IMPORT: calls the company "חברת דואר ישראל" and links an Israel Post page on
  doar.israelpost.co.il.
- Gaps (open notes): no sample; Israel Post's site blocked, so where to collect, what ID to bring
  and how long items are held are not sourced; the action only points to the notice. "דואר ישראל"
  as a marker rests on Kol Zchut. Other postal licensees are not covered.
- Exclude "מכס", "מסי יבוא": a notice about a parcel that owes import taxes (TX-06) is a different
  letter.

### MA-02 Certificate of receiving subsistence payments (`moia_subsistence_certificate`)

- BTL-OLIM-HE: a new oleh (including a returning minor or ezrach oleh) with no income or under 688
  shekels a month (from 2026-01-01) is exempt from national insurance contributions for 12 months
  from aliyah and from health insurance contributions for 6 months; 6 more months of the health
  exemption (12 in all) if subsistence payments (דמי קיום) are paid by the Ministry of Absorption;
  to get it, send a certificate of receiving them (אישור על קבלת דמי קיום) to the collection
  department of the nearest branch, or through the website (links to the online documents page); the
  extra exemption only covers months in which the payments were made. Page header: *6050,
  04-8812345.
- BTL-OLIM-HMO (English counterpart): the same rule and figure.
- KZ-SAL: the ministry's phone *2994; it calls the second-half-of-year payments "הבטחת קיום".
- **For the owner:** this Hebrew page is the Hebrew counterpart that L1 did not find for
  BTL-OLIM-HMO; it could close the L1 open note on the olim health-contribution exemption (in
  `btl_debt_balance_notice`, `btl_debt_reminder` and the held-back booklet draft).
- Gaps (open notes): who issues the certificate and how to get it (gov.il blocked); its printed
  heading; deadline; consequences and respond rest on Bituach Leumi only; *2994 on Kol Zchut only.
- Excludes: Bituach Leumi letters that ask for the certificate ("נא לשלוח", "יש לשלוח",
  "להמציא", ...) or are about a debt ("תזכורת", "יתרת חוב", ...).

### MA-01 Sal klita payments stopped (held back)

- KZ-SAL: travel abroad stops the basket payments while abroad; they resume only for those who
  return within the first year of aliyah; go to the local branch with the passport showing the entry
  date and ask to resume; usually a 14-day wait after return; cites procedure 14.211 (entries and
  exits).
- No fetched source says the ministry sends a letter when payments stop. The procedure PDF
  downloaded but could not be read (no text layer). gov.il pages blocked.
- Held back: there is no letter to recognize, so no heading or sender line can be sourced. The draft
  keeps the rule for a future task or entry. Needed: the ministry's page or procedure read in a
  browser, or a redacted sample showing that such a letter exists.

### TX-06 Customs / import tax on a parcel (held back)

- KZ-IMPORT: VAT above 75 dollars (purchase tax on some items), customs on some items above 500
  dollars, importer rules above 1,000 dollars and for tobacco and alcohol at any value; pay in cash
  at the post office on pickup, or ahead by card in the Tax Authority's app for parcel taxes with a
  reference number; most couriers notify by SMS or email and let you pay ahead; express and courier
  parcels are paid to the courier at delivery; Israel Post and couriers charge a fee; appeals and
  refunds online in the Tax Authority's personal area; phone line *4954 for postal parcels.
- No fetched source gives the notice's heading, sender line or look; the notice may come from
  Israel Post or a courier (often by SMS or email), so it may not be a Tax Authority letter at all.
  Official pages (gov.il customs, Israel Post) were blocked.
- Held back under the owner's marker rule (markers only from Kol Zchut). Needed: a Tax Authority or
  Israel Post page, or a redacted sample, and a decision whether courier messages belong in the
  catalog.

## Matcher check (scratch, not committed)

16 fictional fixtures (ids with letters, "TEST" on the first line) run against all 17 entries then
in `content/letters`: each entry fixture is the best match (medium or high) with no other medium
or high match; each near-miss (IDF warning order, Yom HaMea call, enlistment order, arrest order,
first-order wording without an IDF sender, a parcel-tax post notice, a Bituach Leumi letter asking
for the certificate, a Ministry of Aliyah basket letter) matches nothing; an arnona demand sent by
registered mail stays `arnona_first_demand`, and a Bituach Leumi reminder that names the
certificate stays `btl_debt_reminder`.
