# L3 letters, part B: municipal parking ticket (AR-07), driver's license fee slip (TR-01), vehicle license fee (TR-02)

Fetched 2026-12-12. Researcher: L3 part B agent. Map rows: `docs/coverage/letters.md`, sections
"3. Municipality" (AR-07) and "8. Ministry of Transport" (TR-01, TR-02). Entries:
`content/letters/municipal_parking_ticket.yaml`, `license_renewal_fee_slip.yaml`,
`vehicle_license_fee.yaml`. All three stay `unverified`. None is held back: every entry's sender
names and headings come from law text, an official page or an official sample image. Raw page text
was kept only in the session scratchpad, not in git. Everything below is paraphrase.

## Summary

- **Parking ticket (AR-07).** In law a city parking ticket is a "notice to pay a fine" under the
  Criminal Procedure Law's trial-option chapter (ss. 228-230). The law sets 90 days to pay, 30 days
  to ask the prosecutor (the city) to cancel it (90 if the owner shows someone else drove), and 90
  days to ask to be tried, or 30 days after a refusal. Tel Aviv-Yafo's pages give the same periods.
  Kol Zchut says the new traffic tribunal (from 2026) does not hear city parking tickets.
- **Driver's license fee slip (TR-01).** The Ministry of Transport mails a slip for the renewal fee
  about a month before the license expires. Its sample image of the slip (which, once paid, is the
  temporary license) is the first official sample for a Ministry of Transport letter.
- **Vehicle license fee (TR-02).** Every vehicle's license is renewed yearly by paying a fee; the
  Ministry mails a request at the start of the month before expiry. Late renewals get reminder
  letters, and after about four months renewal moves to the Fines Collection Center.

## Sources read (all fetched 2026-12-12)

| Key | Page | Publisher | Kind | Lang | Last updated |
|---|---|---|---|---|---|
| L-CRIMPROC | Wikisource: חוק סדר הדין הפלילי [נוסח משולב], התשמ"ב-1982 (API wikitext), ss. 228-230 | knesset | law | he | page revision 2026-08-25 |
| TLV-REQ | tel-aviv.gov.il: בקשות בנוגע לדוחות (About/Pages/CancelReports.aspx) | tel_aviv_muni | official | he | none shown |
| TLV-PAY | tel-aviv.gov.il: תשלום דוחות (Residents/Transportation/Pages/Tickets.aspx) | tel_aviv_muni | official | he | none shown |
| KZ-TRAFFIC-APPEAL | Kol Zchut: ערעור על דוח תנועה לתשלום קנס (API) | kol_zchut | kol_zchut | he | 2026-08-10 |
| KZ-TLV-PARK | Kol Zchut: ביטול דוחות חניה לנהג שהוציא תו חניה אזורי בתל אביב (API) | kol_zchut | kol_zchut | he | 2026-03-17 |
| MOT-DL | gov.il: חידוש רישיון נהיגה (service page), web.archive.org copy 2026-08-31 | gov_transport | official | he | page says 2026-07-22 |
| MOT-SLIP | gov.il BlobFolder: TemporaryLicenseExample.png (sample of the slip) | gov_transport | official | he | none shown |
| KZ-RENEW | Kol Zchut: חידוש רישיון נהיגה (API) | kol_zchut | kol_zchut | he | 2026-10-26 |
| MOT-CAR | gov.il: חידוש רישיון רכב (service page), web.archive.org copy 2026-09-22 | gov_transport | official | he | page says 2026-08-20 |
| KZ-FINES-PAY | Kol Zchut: תשלום חוב במרכז לגביית קנסות, אגרות והוצאות (API) | kol_zchut | kol_zchut | he | 2026-07-19 |
| KZ-REFUND | Kol Zchut: החזר אגרת רישוי לרכב (API) | kol_zchut | kol_zchut | he | 2025-07-23 |
| MOT-FEES-2026 | gov.il BlobFolder: the licensing division's April 2026 fee procedure (PDF) | gov_transport | law (procedure) | he | 2026-04 | 

MOT-FEES-2026 was read but not used: it sets the fee tables and does not name the mailed notices.
No new publisher ids.

### Unfetchable

- gov.il pages (Cloudflare challenge, 403, or a 301 to it): the driving license renewal guide, the
  fee tables page, the vehicle license renewal and refund service pages. Not worked around. Two
  service pages were read through web.archive.org copies under 12 months old (MOT-DL, MOT-CAR). The
  archive copy of the fee tables page (2026-01-27) has no text (rendered by script); the guide's
  only snapshot is from 2024-02 (too old).
- No Jerusalem or Haifa parking-ticket page came up in search; Kfar Saba's PDFs redirected and were
  not read. Tel Aviv-Yafo is the only city read.
- The renewal list PDF linked from MOT-CAR (archive copy) has almost no text layer.

## What each source says (paraphrased)

### Parking ticket

- **L-CRIMPROC s. 228.** A fine offense is a trial-option offense. A police officer, someone the
  minister authorizes, or a local authority employee the head of the authority authorizes, may hand
  over a notice to pay a fine, on the set form, stating the offense and the fine.
- **s. 229(a).** The person pays within 90 days of service, unless within 30 days of service they
  ask the prosecutor to cancel the notice (for a traffic offense where the owner wants to show who
  drove, parked or held the car, within 90 days), or within 90 days they give notice that they want
  to be tried. Someone who asked for cancellation may still ask to be tried within 30 days of being
  told the prosecutor's decision. The prosecutor's decision on cancellation is final.
- **s. 229(b).** Unpaid on time, with no request to be tried: a late addition, interest and late
  charges are added under the Penal Law, and the fine is collected under its collection rules.
- **s. 229(c)-(e).** The prosecutor may cancel if no offense was committed, someone else committed
  it, or the circumstances don't suit going on; a refusal is sent to the applicant; a late request
  can be heard if the delay was beyond the applicant's control.
- **s. 229(h), (h2).** Paying counts as admitting, being convicted and serving the sentence (unless
  the notice is later canceled). Not paying, with the periods passed and no request (or a request
  refused), counts as a conviction with the fine on the notice.
- **s. 230.** After a request to be tried, a summons is sent within a year; if convicted, the fine
  is not lower than the notice's unless the court finds special reasons.
- **TLV-REQ.** Lists the kinds of ticket: parking tickets (parking where not allowed or against
  signs), the new "decision to impose a fine" notices (bus lanes, scooters and bikes, from February
  2026), and "notice to pay a fine" for other city offenses. Requests only 48 hours after the ticket
  is recorded. Cancellation of a parking or bus-lane ticket: in writing within 30 days of receiving
  it, with reasons and documents; the driver, holder or registered owner may file. A timely request
  pauses collection and late charges. Rented or replacement car: attach the contract. Request to be
  tried: within 90 days of receiving the ticket or 30 days after the prosecutor's answer; it goes to
  the local affairs court, which sends a summons by registered mail. Requests to view video of the
  offense don't stop the legal periods. Contacts: online form, mail or fax to the parking
  department ("אגף החניה"), or per the ticket.
- **TLV-PAY.** Two kinds: "parking or bus-lane ticket" and "city ticket". Pay within 90 days of
  receiving it; payment possible from 48 hours after it was given; credit card by phone, banks,
  post office.
- **KZ-TRAFFIC-APPEAL.** On the 2026 regime: objections to a city's ticket follow the ticket's or the
  city's instructions; the traffic tribunal hears city tickets for traffic violations but not
  parking tickets; a refused objection on a city parking ticket can still lead to a request to be
  tried.
- **KZ-TLV-PARK.** Tel Aviv-Yafo cancels resident-zone ("blue-white") parking tickets given in the
  60 days before the driver got a resident permit for that zone; phone of the parking division.

### Driver's license fee slip

- **MOT-DL.** Driving without a valid license is forbidden. New driver: renew after two years;
  then for 5 years; then until 70 (private, light truck, tractor, motorcycle); medical checks from 75
  for private licenses (from 60 for professional ones); military licenses renew separately. A month
  before expiry, the slip for paying the license fee is sent; no need to wait for it. Ways to pay:
  personal area, Ministry site, payment apps, self-service machines, *4515, bank transfer, post
  office (payment shows after 14 days). Temporary license sent by email or issued after paying;
  check the top corner for a photo referral. Call center *4515, from abroad +972-3-9695678.
- **MOT-SLIP.** The sample slip shows the Ministry's name and logo, "אגף הרישוי", a number field, a
  "valid until" field (Hebrew and English), name, address, ID number, license grades, "from year",
  a glasses-or-lenses line, "permits and restrictions", an amount to pay, and a box pointing to the
  photo stations. No title line in the crop.
- **KZ-RENEW.** Agrees: the slip comes about a month before expiry; pay before expiry; the driver is
  responsible for checking it arrived. If it didn't, call *4515 or go to a licensing office (extra
  charge). Payment ways as above; a slip paid and stamped at a bank or post office can serve as a
  temporary license. Permanent license by mail about a month after paying; call 08-9949700 if not
  received after 30 days. Not renewed for over two years: expires automatically; a year or more:
  theory test again. Differs from MOT-DL on who renews under 70 (LET-20).

### Vehicle license fee

- **MOT-CAR.** Every vehicle's license is renewed yearly (old vehicles every half year with a test
  certificate); no renewal while a safety recall is open. Pay before expiry, at most 60 days
  before; a request to renew is mailed at the start of the month before expiry; no need to wait for
  it. Not renewed: letters about one, two and three months after expiry; after about four months
  renewal is at the Fines Collection Center. The amount in the online systems governs over the mailed
  form (index changes). Payment ways; up to 12 credit installments; *5678 automated line. Test: a
  private car yearly, new cars exempt for the first 3 years (new rental or leased cars, 2), rental
  and leased cars every two years; cars 15 years or older need a brake check first. Driving a vehicle
  with an expired license is forbidden. The new license takes effect only after full payment and a
  passed test. Call center *4515, from abroad +972-3-9695678.
- **KZ-FINES-PAY.** The Fines Collection Center collects, among others, vehicle license fees set by
  the Ministry of Transport and city parking fines. Debtors identify by ticket number and car number
  for a parking ticket.
- **KZ-REFUND.** Partial refund of the vehicle license fee when the car is off the road with a police
  notice, totaled, stolen and not recovered within a month, the owner died or was hospitalized over a
  month, the car was seized, the license was deposited, a double payment, or a disabled driver's
  reduced fee; request through the government personal area.

## Markers and near relatives

- Parking ticket: heading "הודעת תשלום קנס" (the law's name; TLV uses it), with a parking word as
  topic, because the city's other fines use the same notice. "דוח חניה" is only supporting: a permit
  approval letter can mention canceled parking tickets. Excludes: police, the new-regime notice,
  and the Fines Collection Center's name and demand headings. Arnona entries already exclude
  "דוח חניה" and "קנס".
- License slip: "היתרים והגבלות" (printed on the sample) and the Ministry's names for the slip and
  fee. Excludes the medical-exam form and Fines Center demands.
- Vehicle fee: the Ministry page's names for the renewal and fee. Excludes the Fines Center's full
  name and demand headings, so a Center demand for an unpaid fee is not read as this letter.

## Open questions for the owner

- No printed sample of any of the three letters (the slip sample is cropped). Redacted real letters
  would confirm the headings.
- The license slip's and vehicle notice's deadlines are "not known yet" with the rule shown (pay
  before the current license expires); the date is on the current license, not necessarily on the
  letter.
- Who renews a driver's license under 70 (LET-20): needs the Traffic Regulations.
