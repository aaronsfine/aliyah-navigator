# Topics coverage map (G1)

Every topic that three independent tables of contents list for olim, which of them lists it, what
the checklist covers today, and a priority score. Built 2026-12-11 on `auto/run-6`. **Nothing was
researched for this map**: topics come from the sources' headings and page titles only, and every
score is a judgment, not a fact. Licensed professions are mapped on their own in
`docs/coverage/professions.md` and appear here as one row.

## Sources (tables of contents only)

| Id | Source | What was read | How |
|---|---|---|---|
| G | Ministry of Aliyah, "מדריך לעולה", 9th edition (Jerusalem 2023), <https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF> | The table of contents (book pages 2-6): 80 titles with page numbers. Cells give the printed page. | gov.il answers fetches with a Cloudflare challenge (403, 2026-12-11; not worked around) and the Wayback Machine has no copy. Read from the owner's own download, the copy behind `docs/research/gov-il-pass-3.md`. |
| N | Nefesh B'Nefesh: the checklists "Your First Steps After Making Aliyah" <https://www.nbn.org.il/your-first-steps-after-making-aliyah/>, "First steps cheat sheet" <https://www.nbn.org.il/first-steps-cheat-sheet/>, "The Step-By-Step Aliyah Process" <https://www.nbn.org.il/the-aliyah-process-step-by-step-overview/>; the Life in Israel section <https://www.nbn.org.il/life-in-israel/> | The checklists' headings, and the page addresses under `life-in-israel/`, `making-aliyah/the-aliyah-process/` and `making-aliyah/planning-your-life-in-israel/` in the site's sitemaps (`page-sitemap.xml`, `post-sitemap.xml`, both last modified 2026-12-07 to 2026-12-10): 391 pages. The 97 professions-index pages and the 41 community-guide pages are counted, not listed. Cells give the page's address slug; "FS" means the first-steps checklist. | Plain fetch, 2026-12-11. |
| K | Kol Zchut, portal "עולים", <https://www.kolzchut.org.il/he/עולים> (page id 2224) | The portal's 15 section headings (and 6 subsections) and the 98 article titles it links to. Cells give the article title. | MediaWiki API (`action=parse`), 2026-12-11. |

## How to read the table

- **Coverage**: **full** = a task of its own covers the topic's main steps (every task is still an
  `unverified` draft); **partial** = only a step, a note, a question or a related task touches it;
  **none** = no step mentions it.
- **Score = R + C + A** (0 to 9):
  - **R, reach**: 3 = nearly every oleh; 2 = a large group (parents, employees, renters, US
    citizens); 1 = a small group.
  - **C, cost of a mistake**: 3 = money or a right lost for good, or a legal problem, often with a
    deadline; 2 = money or time lost but recoverable; 1 = inconvenience.
  - **A, asked**: there is no data on what people ask, so this counts how many of the three tables
    of contents list the topic (0 to 3). A topic all three list is assumed to be asked about more.
    Owner question in `docs/blockers.md`.
- One Kol Zchut title linked from the portal, "אשת חיל", names no topic and is not mapped.
- A dash means the source has no heading or page for the topic (it may still mention it in
  passing). A G page marked † is not a table-of-contents entry: it is where `gov-il-pass-3.md`
  found the topic inside a chapter.

## 1. Arrival, status and ID documents

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Documents received at the airport (teudat oleh, temporary Teudat Zehut) | 9 | FS | - | full: `receive_arrival_documents` | 3 | 3 | 2 | 8 |
| Biometric Teudat Zehut | 19 | FS; `biometric-documents`, `how-to-activate-your-new-biometric-teudat-zehut` | הוצאה וחידוש של תעודת זהות | full: `biometric_teudat_zehut` | 3 | 2 | 3 | 8 |
| Travel document and Israeli passport; travel in the first months | - | FS; `obtaining-an-israeli-passport` | הוצאת דרכון או תעודת מעבר לעולים חדשים | full: `teudat_maavar_first`, `israeli_passport_after_first_year`, `travel_first_three_months` | 3 | 2 | 2 | 7 |
| Status types and who is eligible (Law of Return, family members, ezrach oleh, katin chozer, former A-1) | 98 | `the-law-of-return`, `making-aliyah-as-an-ezrach-oleh`, `making-aliyah-as-a-katin-chozer`, `making-aliyah-as-a-former-a-1-visa-holder`, two post-aliyah guides, `how-to-get-an-israeli-passport-as-an-unregistered-ezrach-oleh` | - | partial: question `aliyah_basis`, `change_status_in_israel` | 2 | 3 | 2 | 7 |
| Previous stays in Israel that change benefits | - | `benefits-affected-by-previous-stays-in-israel` | - | none | 1 | 3 | 1 | 5 |
| Making aliyah from within Israel | - | `temporary-resident-a-1-visa` | - | full: `change_status_in_israel` | 1 | 3 | 1 | 5 |
| Checking registry details; reporting a new address | - | - | - | full: `report_registry_details_and_address` | 3 | 2 | 0 | 5 |
| Government online accounts and booking appointments | - | FS; `making-a-government-account`, `scheduling-appointments-for-government-offices`, `accessing-your-misrad-haklita-online-portal` | - | none | 3 | 1 | 1 | 5 |
| Declining Israeli citizenship in the first months | - | - | - | full: `arli_citizenship_declaration` | 1 | 3 | 0 | 4 |
| Replacing lost documents | - | `replacing-lost-documents` | - | partial: the replacement fee in `biometric_teudat_zehut` | 2 | 1 | 1 | 4 |
| Changing your name | - | FS (note under the Teudat Zehut step) | - | none | 1 | 2 | 1 | 4 |
| Family members of olim; marrying a veteran oleh | - | `benefits-for-ben-olim`, `mishpachat-olim-family-with-olim-status`, `benefits-affected-when-marrying-a-veteran-oleh` | - | none | 1 | 2 | 1 | 4 |
| Returning residents (toshav chozer): who counts, rights, health-care waiting period | 87, 87, 89, 90 | `benefits-for-toshavim-chozrim-returning-residents`, `health-insurance-for-returning-citizens-through-bituach-leumi` | תושבים חוזרים | none (`aliyah_basis` says "not covered yet") | 1 | 3 | 3 | 7 |

## 2. Ministry of Aliyah services and first-year money

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Absorption basket (sal klita) | 21, 22 | FS; `setting-up-your-sal-klita`, `sal-klita-calculator` | סל קליטה | full: `moia_sal_klita` | 3 | 3 | 3 | 9 |
| Opening a file and meeting the absorption adviser | 14 | FS; `misrad-haaliyah-vhaklita` | משרד העלייה והקליטה | full: `moia_open_file` | 3 | 2 | 3 | 8 |
| Income support for months 7-12 (dmei kiyum) | 47 | `how-to-notify-bituach-leumi-of-dmei-kiyum` | תשלום הבטחת קיום לעולים מתחת לגיל 65 | full: `moia_dmei_kiyum` | 2 | 3 | 3 | 8 |
| Summary and timetable of benefits | 25 | `timetable-of-aliyah-benefits-for-olim-chadashim` | - | partial: the checklist itself | 3 | 1 | 2 | 6 |
| Extending rights after army service, study or time abroad | - | `extension-of-rights-for-olim` | - | partial: `customs_extend_eligibility` (customs only) | 2 | 2 | 1 | 5 |
| Income support for particular situations (pregnancy, single parent, illness, caring for a relative, disability) | - | - | five "תשלום הבטחת קיום ..." pages | partial: `moia_dmei_kiyum` (general case) | 1 | 2 | 1 | 4 |
| Grant for olim in crisis | - | - | מענק לעולים ותושבים חוזרים במצבי משבר | none | 1 | 2 | 1 | 4 |
| Ministry of Aliyah emotional-support hotline | - | - | מוקד משרד העלייה והקליטה לסיוע ותמיכה נפשית לעולים | none | 2 | 1 | 1 | 4 |
| Municipal absorption coordinator | - | FS | - | none | 2 | 1 | 1 | 4 |
| Complaints to the Ministry of Aliyah and the State Comptroller | 96, 97 | - | - | none | 1 | 1 | 1 | 3 |
| Grant for olim who fled emergency areas | - | - | מענק כספי לעולים שנמלטו מאזורי חירום (עליית חירום) | none | 1 | 1 | 1 | 3 |

## 3. Banking and moving money

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Opening a bank account | 13 | FS; `opening-a-bank-account-in-israel`, `a-guide-to-navigating-the-israeli-banking-system-some-practical-tips` | - | full: `banking_open_account` | 3 | 3 | 2 | 8 |
| Moving money to Israel; converting currency | - | `money-transfer-and-currency-conversion`, `when-to-convert-your-foreign-currency-in-shekels`, `money-changers-in-israel-are-they-safe`, `is-your-currency-broker-abroad-secure` | - | full: `banking_transfer_funds_from_abroad` | 3 | 2 | 1 | 6 |
| Reporting cash carried into or out of Israel | 20 | - | - | full: `customs_declare_cash_on_arrival` (H1) | 2 | 3 | 1 | 6 |
| Investments and accounts abroad | - | four pages under `finances/investments` | - | partial: `tax_foreign_income_reporting` (reporting only) | 2 | 3 | 1 | 6 |
| Wills, inheritance and trusts | - | `wills-inheritance-where-theres-a-will-theres-a-way`, `israeli-trust-law` | - | none | 2 | 2 | 1 | 5 |
| Foreign-currency deposit declaration (form 2402) | - | - | - | full: `tax_fx_deposit_declaration` | 2 | 2 | 0 | 4 |
| Debts, loans or a mortgage left abroad | - | `making-aliyah-and-juggling-debt-loans-or-a-mortgage` | - | none | 1 | 2 | 1 | 4 |

## 4. Israeli tax

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Exemption on foreign income and reporting it | 51 | `taxation-in-israel-general-information` | פטור ממס הכנסה לעולים חדשים ולתושבים חוזרים ותיקים; הטבות מס לעולים | full: `tax_foreign_income_reporting` | 2 | 3 | 3 | 8 |
| Oleh tax credit points | 51 | - | נקודות זיכוי ממס הכנסה לעולה חדש | full: `tax_credit_points_employee`, `tax_annual_return_self_employed` | 3 | 2 | 2 | 7 |
| 2026-2030 exemption on Israeli income | - | - | - | full: `tax_2026_israeli_income_exemption` | 3 | 3 | 0 | 6 |
| Several jobs: tax coordination (tium mas) | - | `tium-mas-coordination-of-income-tax` | - | none | 2 | 2 | 1 | 5 |
| Reading a pay slip | - | `understanding-israeli-salary-stubs` | - | none | 3 | 1 | 1 | 5 |
| Tax issues for olim from Canada | - | `general-tax-issues-when-making-aliyah-from-canada` | - | none | 1 | 3 | 1 | 5 |
| Capital gains tax | - | `capital-gains-tax` | - | none | 1 | 2 | 1 | 4 |
| Tax break for living in the periphery | - | `periphery-tax-break` | - | none | 1 | 2 | 1 | 4 |
| Acclimatization year | - | - | - | full: `tax_acclimatization_year` | 1 | 2 | 0 | 3 |

## 5. US tax and US benefits

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| US tax filing and reporting from Israel | - | `us-tax-compliance` | - | partial: an FBAR note in `banking_open_account` | 2 | 3 | 1 | 6 |
| US Social Security while living in Israel | - | `us-social-security-in-israel` | - | partial: `btl_us_social_security_exemption` (the Bituach Leumi side) | 1 | 3 | 1 | 5 |
| Social-security agreements between countries | - | - | שמירת זכויות בביטוח הלאומי במעבר בין מדינות אמנה | partial: `btl_us_social_security_exemption` | 1 | 3 | 1 | 5 |
| Registering a baby born in Israel with the US or Canada; a minor's passport at the consulate | - | `registering-a-baby-with-the-israeli-u-s-or-canadian-governments`, `applying-for-a-new-passport-for-a-minor-at-the-israeli-consulate` | - | none | 1 | 2 | 1 | 4 |
| US visas for family members who are not US citizens | - | `visas-to-the-u-s-for-individuals-without-u-s-citizenship`, `applying-for-visas` | - | none | 1 | 1 | 1 | 3 |

## 6. Health

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Registering with a health fund | 15, 64, 64 | FS; `kupot-cholim`, `overview-of-israeli-healthcare-system` | ביטוח בריאות | full: `health_register_fund`, `health_activate_membership` | 3 | 3 | 3 | 9 |
| Health-insurance exemption at Bituach Leumi and what follows it | 20 | FS (Bituach Leumi) | פטור מתשלום דמי ביטוח לאומי לעולים חדשים | full: `btl_health_exemption_extension`, `btl_report_not_working` | 3 | 3 | 3 | 9 |
| Pregnancy and birth | - | `pregnancy-and-birth` | תשלום הבטחת קיום לעולה בהיריון (income support only) | full: `family_new_baby_israel`, `family_register_baby_us_canada` (H3); also income support for pregnant olim in `moia_dmei_kiyum` and `btl_income_support_after_first_year` | 2 | 3 | 2 | 7 |
| Supplementary and private health insurance | - | `private-health-insurance-in-israel`, `the-advantages-of-private-health-insurance` | - | full: `health_supplementary_insurance` | 3 | 2 | 1 | 6 |
| Oleh discount on health-fund charges | 67 | - | הפחתה בתקרת התשלום לעולים חדשים עבור שירותי בריאות בקופות החולים | full: `health_oleh_copay_ceiling` (H1) | 2 | 2 | 2 | 6 |
| Child development, tipat chalav, vaccinations | 67 | `tipat-chalav`, `childhood-vaccinations-flu-shots`, `child-healthcare` | - | full: `health_tipat_chalav_register`, `health_school_vaccinations` (H3) | 2 | 2 | 2 | 6 |
| Disability: allowances, parking cards, services | - | `parking-cards-for-disabled-individuals`, `government-offices-assisting-disabled-individuals` | קצבת שירותים מיוחדים וקצבת נכות לעולים; דירות נכסי רכישה (נ"ר) לנכים | full: `btl_disability_olim`, `btl_disabled_child_allowance` (H3) | 1 | 3 | 2 | 6 |
| Dental care | - | `dental-care` | - | none | 3 | 1 | 1 | 5 |
| Bringing medications | - | - | - | full: `health_bring_medications` | 2 | 2 | 0 | 4 |
| Switching health fund | - | `switching-kupot-cholim` | - | none | 2 | 1 | 1 | 4 |
| Interpreting for patients | - | - | שירותי תרגום למטופל במערכת הבריאות | none | 2 | 1 | 1 | 4 |
| Travel insurance; reimbursement for treatment | - | `travelers-health-insurance`, `reimbursement-for-medical-treatment` | - | none | 2 | 1 | 1 | 4 |
| Hiring a foreign care worker | - | `hiring-a-foreign-care-worker` | - | none | 1 | 2 | 1 | 4 |
| Medical cannabis; organ donation | - | `cannabis-in-israel`, `transplant-and-organ-donation` | - | none | 1 | 1 | 1 | 3 |

## 7. Housing and the home

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Rent assistance | 35 | `rental-assistance`, `rent-subsidy-offices` | סיוע בשכר דירה לעולים; מוקד סיוע בשכר דירה לעולים | full: `housing_rent_assistance_olim` | 3 | 3 | 3 | 9 |
| Renting an apartment (finding one, the lease, guarantees) | 34 | `renting-in-israel`, `your-new-home-in-israel-rent-buy-where`, `online-resources-for-housing` | - | full: `housing_rental_lease_check` (H1) | 3 | 3 | 2 | 8 |
| Oleh mortgage | 35 | `mortgage-benefits-in-israel`, `a-guide-to-different-types-of-mortgages-in-israel`, `aliyah-when-to-take-out-a-mortgage` | סיוע ברכישת דירה (משכנתא) לעולים | full: `housing_mortgage_eligibility_certificate` | 2 | 3 | 3 | 8 |
| Arnona (municipal tax) and the oleh discount | 21† | FS; `arnona-reduced-municipal-tax` | הנחה בארנונה לעולים חדשים | full: `housing_arnona_oleh_discount`, `housing_arnona_register_payer` | 3 | 2 | 3 | 8 |
| Buying an apartment (the process, buying off plan, registering ownership) | 34 | `a-10-step-guide-to-purchasing-an-apartment-in-israel`, `buying-an-apartment-on-paper-protect-your-money`, `when-do-i-really-own-my-home`, `ownership-structure-of-homes-in-israel` | - | partial: question `home_purchase`, `tax_purchase_tax_oleh`, `housing_mortgage_eligibility_certificate` | 2 | 3 | 2 | 7 |
| Purchase tax for olim | 38† | `planning-your-aliyah-purchase-tax` | הנחה במס רכישה לעולים | full: `tax_purchase_tax_oleh` | 1 | 3 | 3 | 7 |
| Utilities: electricity, water, gas | - | `electricity-gas-and-water`, `israels-electricity-reform-what-it-means-for-you` | - | partial: `housing_electricity_account`, `housing_water_account`; a gas note in `housing_arnona_register_payer` | 3 | 2 | 1 | 6 |
| Setting up a home ("the Israeli home") | 91 | `tips-for-setting-up-a-home`, `setting-up-a-home-glossary-of-terms` | - | partial: the utility and arnona tasks | 3 | 1 | 2 | 6 |
| Public housing for olim | 35 | - | דיור ציבורי לעולים | none | 1 | 2 | 2 | 5 |
| Housing in the first period | 15 | - | - | none | 1 | 2 | 1 | 4 |
| Phone, internet and TV | - | `phones-internet-and-tv` | - | none | 3 | 1 | 1 | 5 |
| Home and car insurance | - | `buying-insurance-for-your-home-and-car` | - | none | 2 | 2 | 1 | 5 |
| Employing a nanny or housekeeper | - | `registering-a-childcare-provider-or-housekeeper` | - | none | 1 | 2 | 1 | 4 |
| Choosing a community (advice, not a step) | - | `how-to-find-your-community-in-israel`, `top-five-things-to-consider-when-choosing-a-community`, community guide (41 pages) | - | none | 3 | 1 | 1 | 5 |

## 8. Hebrew

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Ulpan and its funding | 16, 40 | `ulpan-and-hebrew-learning-resources-online`, `hebrew-ulpan-online-why-its-popularity-has-skyrocketed` | מימון לימודי השפה העברית באולפן לעולים חדשים | full: `moia_ulpan`, `moia_private_ulpan_voucher` | 3 | 2 | 3 | 8 |

Hebrew for children at school is under section 11.

## 9. Work

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Professional licenses | 43 | professions index (97 pages) | מידע מקוון על הליך קבלת הרישיון ...; 9 pages (3 on exam accommodations, 6 on prep courses) | full for 20 professions: see `docs/coverage/professions.md` | 2 | 3 | 3 | 8 |
| Employee rights, benefits, resigning and dismissal | - | `employee-benefits`, `employee-rights-related-links`, `notice-of-resignation-dismissal`, `womens-rights-in-the-workplace` | איסור אפליית עובד בשל ארץ מוצאו | none | 3 | 2 | 2 | 7 |
| Job search and employment counseling | 46 | `managing-the-job-search`, `adjusting-your-resume-for-the-israeli-market`, `finding-employment-over-50` | מרכז תעסוקה לעולים ותושבים חוזרים | full: `moia_employment_center` | 2 | 1 | 3 | 6 |
| Vocational training and retraining vouchers | 47 | `voucher-program-for-olim-and-toshavim-chozrim` | השתתפות במימון הכשרה מקצועית (ואוצ'רים) לעולים ותושבים חוזרים; תוכנית שוברים להכשרה מקצועית; הכשרה במסלול כיתה במפעל | full: `moia_vocational_voucher` | 2 | 1 | 3 | 6 |
| Degree evaluation | 41 | `degree-recognition`, `ph-d-recognition` | - | full: `work_degree_evaluation` | 2 | 2 | 2 | 6 |
| Unemployment benefit | - | `unemployment-benefits-for-new-olim`, `unemployment-procedures` | - | partial: notes in `moia_dmei_kiyum` and `btl_income_support_after_first_year` | 2 | 3 | 1 | 6 |
| Registering at the employment service | - | `lishkat-hataasuka-employment-office` | פטור מהתייצבות בלשכת התעסוקה לצורך קבלת הבטחת הכנסה | partial: a step in `btl_income_support_after_first_year` | 2 | 2 | 2 | 6 |
| Pension as an employee | - | - | - | full: `work_pension_employee` | 3 | 3 | 0 | 6 |
| Scientists: the Center for Absorption in Science; research scholarships | 53, 53, 53 | `the-center-for-integration-in-science` | - | none | 1 | 2 | 2 | 5 |
| Salary funding for employers who hire olim | 48 | - | - | none | 1 | 2 | 1 | 4 |
| Artists and athletes | 48 | - | מענק כספי חד פעמי לעולים ותושבים חוזרים המוכרים כספורטאים או מאמנים מקצועיים עולים | none | 1 | 1 | 2 | 4 |
| Fair representation of olim in the civil service | - | - | ייצוג הולם לעולים חדשים בקרב העובדים בשירות המדינה | none | 1 | 1 | 1 | 3 |

## 10. Self-employed and business

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Opening a business file (VAT and income tax) | - | `running-a-small-business-in-israel` | - | full: `tax_open_business_file` | 2 | 3 | 1 | 6 |
| Ministry of Aliyah help setting up a business | 49 | `resources-for-entrepreneurs` | - | none | 2 | 2 | 2 | 6 |
| Bituach Leumi self-employed file | - | - | - | full: `btl_open_self_employed_file` | 2 | 3 | 0 | 5 |
| Annual tax return | - | - | - | full: `tax_annual_return_self_employed` | 2 | 3 | 0 | 5 |
| Self-employed pension | - | - | - | full: `work_pension_self_employed` | 2 | 3 | 0 | 5 |

## 11. Children and family

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| School registration | 18 | FS; `school-registration`, `finding-schools-for-your-children-an-introduction`, `olehs-guide-to-navigating-the-israeli-school-system` | תלמידים עולים ותושבים חוזרים | full: `edu_register_children_school`, `edu_register_next_year` | 2 | 3 | 3 | 8 |
| Daycare and the daycare subsidy | 18 | `maon-and-daycare-tuition-subsidies` | סיוע להורים שהם עולים חדשים במימון מעונות יום ומשפחתונים | full: `edu_daycare_subsidy_olim` | 2 | 2 | 3 | 7 |
| Child allowance | 20 | FS; `monthly-child-benefits-from-bituach-leumi` | מינוי מקבל קצבת ילדים | full: `btl_child_allowance_check` | 2 | 2 | 3 | 7 |
| Help for oleh pupils (Hebrew hours, support) | 50 | `hebrew-learning-for-kids` (3 pages), `helping-your-child-overcome-the-language-barrier` | תלמידים עולים ותושבים חוזרים | full: `edu_hebrew_support_school` | 2 | 2 | 3 | 7 |
| Matriculation (bagrut) accommodations for olim | - | `bagrut-matriculation-exam-leniencies-for-olim` | הקלות בבחינות הבגרות לתלמידים עולים (and two older-procedure pages) | partial: a sourced bagrut note in `edu_hebrew_support_school` | 1 | 3 | 2 | 6 |
| Special education | - | `children-with-special-needs-what-you-need-to-know`, two "making aliyah with a child with special needs" pages, special-education section (6 pages) | - | full: `edu_special_needs_oleh` | 1 | 3 | 1 | 5 |
| Kindergarten (gan) | - | `sending-your-child-to-gan-municipal-pre-school-kindergarten` | - | partial: `edu_register_children_school` | 2 | 2 | 1 | 5 |
| Savings for Every Child | - | - | תוכנית "חיסכון לכל ילד" | none | 2 | 2 | 1 | 5 |
| A child's first Teudat Zehut at 16 | - | - | - | full: `child_teudat_zehut_at_16`, `child_teudat_zehut_turns_16` | 2 | 2 | 0 | 4 |
| A child born abroad to an Israeli citizen | - | `registering-a-newborn-born-to-an-israeli-abroad` | - | full: `register_child_born_abroad` | 1 | 2 | 1 | 4 |
| School costs | - | `school-expenses` | - | none | 2 | 1 | 1 | 4 |
| Single parents: daycare, study grant | - | - | סיוע להורים עצמאיים (הורים יחידים) במימון מעונות יום ומשפחתונים; מענק לימודים למשפחות שבראשן הורה עצמאי | none | 1 | 2 | 1 | 4 |
| Teens and youth (choosing a school, youth groups, after-school, preparing children) | - | `top-ten-considerations-before-making-aliyah-with-a-teen`, `tenuot-noar-youth-groups`, `guide-to-choosing-after-school-activities`, `preparing-a-child-for-a-big-move` | - | none | 1 | 1 | 1 | 3 |
| Programs for young people at risk | - | - | תוכנית סל"ע ...; פרויקט ח"ן ... | none | 1 | 1 | 1 | 3 |

## 12. Students and young adults

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Student Authority tuition funding | 54, 54 | `student-authority-tuition-benefits` (2 pages) | המינהל לסטודנטים עולים; מימון שכר לימוד לסטודנטים עולים; סטודנטים עולים | full: `moia_student_authority` | 2 | 3 | 3 | 8 |
| Pre-academic programs (mechina) | - | `university-mechina`, `taka-the-pre-academic-program` | - | partial: `moia_student_authority` | 1 | 2 | 1 | 4 |
| Entrance exams (psychometric, YAEL Hebrew test) | - | `psychometric-exams-sat-exams-and-preparatory-courses`, `the-yael-test-for-hebrew-proficiency` | - | none | 1 | 2 | 1 | 4 |
| Recognition of a foreign high-school diploma | - | `recognition-of-high-school-diplomas` | - | none | 1 | 2 | 1 | 4 |
| Scholarships, loans and student housing | 54 | `scholarships-and-loans-for-university-and-college-students`, `scholarships-and-funding-for-student-housing` | - | none | 1 | 2 | 2 | 5 |
| Teen olim (Naale, university subsidies) | - | `naale-and-aliyah`, `university-subsidies-for-teen-olim` | - | none | 1 | 2 | 1 | 4 |
| Studying in Israel: medical school, English-language programs | - | `medical-school-in-israel`, `english-language-university-programs` | - | none | 1 | 1 | 1 | 3 |

## 13. Army and national service

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Who must serve; first call-up | 59, 59 | - | - | full: `army_check_service_obligation`, `army_tzav_rishon_after_aliyah`, `army_older_olim_info`, `army_volunteer_22_27`, `army_child_approaching_draft_age`, `army_notify_marriage_or_parenthood`, `army_religious_exemption_women` | 2 | 3 | 1 | 6 |
| Lone soldiers | 60 | - | חיילים בודדים; מענק מטעם משרד העלייה והקליטה לחייל בודד ... | full: `army_lone_soldier_recognition` | 1 | 3 | 2 | 6 |
| National service (sherut leumi) | 63 | two sherut-leumi pages | - | full: `army_sherut_leumi_option` | 1 | 2 | 2 | 5 |
| Academic reserve for olim (atuda) | 62 | - | - | none | 1 | 2 | 1 | 4 |
| Reserve duty | 63 | - | - | none | 1 | 2 | 1 | 4 |

## 14. Retirees and older olim

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Special old-age benefit | - | - | גמלת זיקנה מיוחדת לעולים ולתושבים חוזרים | full: `btl_special_old_age_benefit` | 1 | 3 | 1 | 5 |
| Pensions from abroad and retirement planning | - | `planning-your-retirement`, `retirees`, `retirement-consultants`, `how-to-make-your-retirement-dreams-a-reality` | - | none | 1 | 3 | 1 | 5 |
| Senior citizen card and benefits for seniors | 82 | FS (cheat sheet: senior citizens); `how-to-obtain-your-israeli-senior-citizen-card` | אירוח אזרחים ותיקים בפסח | none | 1 | 1 | 3 | 5 |
| Help for older olim | - | `resources-assistance-for-the-elderly`, `the-challenges-faced-by-mature-olim` | - | none | 1 | 2 | 1 | 4 |

## 15. Personal status, marriage and religion

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Proving Jewish status (for marriage and other records) | - | `approval-of-personal-status` | בירור יהדות; אישור יהדות | full: `family_prove_jewish_status` (H3) | 2 | 3 | 2 | 7 |
| Marrying in Israel (Rabbinate registration, the oleh fee discount) | - | `registering-for-marriage` | נישואין; נישואין בין יהודים; הנחה בתשלום אגרת רישום נישואין ברבנות | full: `family_marry_in_israel` (H3) | 2 | 2 | 2 | 6 |
| Registering a marriage held abroad | - | - | רישום נישואין אזרחיים שנערכו מחוץ לישראל | full: `register_foreign_marriage` | 2 | 2 | 1 | 5 |
| Conversion | 95, 95, 95 | - | גיור ממלכתי בחינם | none | 1 | 2 | 2 | 5 |
| Divorce | - | - | גירושין; גירושין בין יהודים; התרת נישואין | none | 1 | 3 | 1 | 5 |
| Civil union for people with no religion | - | - | ברית זוגיות לחסרי דת; התרת ברית הזוגיות לחסרי דת | none | 1 | 2 | 1 | 4 |
| Same-sex couples | - | `lgbtq-and-same-sex-couples-in-israel` | - | none | 1 | 2 | 1 | 4 |

## 16. Driving and cars

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Converting a foreign driving license | 92, 92 | FS; `converting-your-foreign-drivers-license` | המרת רישיון נהיגה זר לרישיון נהיגה ישראלי | full: `transport_convert_license` | 3 | 3 | 3 | 9 |
| Buying a new car with the oleh benefit | - | `buying-a-car-passport-to-passport`, `buying-a-vehicle-in-israel`, `customs-benefits-for-a-car-purchased-or-imported` | - | full: `customs_buy_car_with_oleh_benefit` | 2 | 3 | 1 | 6 |
| Getting a first license in Israel (theory-test accommodations) | 93 | - | התאמות בבחינת התיאוריה של משרד הרישוי | none | 1 | 2 | 2 | 5 |
| Importing a car | - | `importing-a-vehicle` | - | full: `customs_prepare_vehicle_import`, `customs_release_imported_vehicle` | 1 | 3 | 1 | 5 |
| Owning a car: annual registration, transfer of ownership, buying used | - | `car-registration-renewal-rishayon-rechev`, `transfer-of-car-ownership`, `buying-a-used-car-in-israel-working-safely-with-a-private-broker` | - | none | 2 | 2 | 1 | 5 |
| Public transport | - | `public-transportation-online-resources` | - | none | 3 | 1 | 1 | 5 |
| Renewing a driving license | - | `renewing-your-drivers-license` | - | none | 2 | 1 | 1 | 4 |

## 17. Customs, shipping and pets

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Customs benefits and the household shipment (lift) | 29 | `understanding-customs-benefits`, `shipping-guide`, shipping-appliances (6 pages), `meches-customs-tax` | - | full: `customs_plan_household_shipment`, `customs_check_file_open`, `customs_release_household_shipment`, `customs_extend_eligibility` | 2 | 3 | 2 | 7 |
| Postal packages | - | `importing-goods-by-postal-packages` | - | partial: `doc_customs_postal_exemption_form` in `customs_release_household_shipment` | 2 | 2 | 1 | 5 |
| Pets | - | `making-aliyah-with-pets`, `caring-for-your-pet-in-israel`, `tips-for-making-your-pets-aliyah-a-success` | - | none | 2 | 2 | 1 | 5 |
| Buying online from abroad | - | `saving-money-by-buying-online-in-israel` | - | none | 2 | 1 | 1 | 4 |
| Precious metals, commercial goods, musical instruments | - | `importing-precious-metals-to-israel`, `commercial-imports`, `shipping-musical-instruments` | - | none | 1 | 1 | 1 | 3 |

## 18. Bituach Leumi (general)

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Bituach Leumi online account, updating details, reporting travel abroad, monthly payments | 20, 71 | FS; `create-a-bituach-leumi-account`, `update-personal-details-in-bituach-leumi`, `notify-bituach-leumi-of-travel`, `set-up-monthly-payments` | המוסד לביטוח לאומי | full: `btl_online_account`, `btl_report_stay_abroad` (H1); also `btl_report_not_working`, `btl_health_exemption_extension` | 3 | 2 | 3 | 8 |
| Income support after the first year | - | - | - | full: `btl_income_support_after_first_year` | 1 | 3 | 0 | 4 |

## 19. Everyday life, safety and rights

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Emergency numbers and hotlines in other languages | 68, 70 | FS (emergency situations); `emergency-resources` | - | full: `emergency_numbers_and_alerts` (H1) | 3 | 2 | 2 | 7 |
| Voting | - | `israeli-elections-2026-what-every-oleh-should-know`, `the-israeli-elections` | - | none | 3 | 1 | 1 | 5 |
| Consumer rights | 84 | - | ביטול עסקה שנעשתה באינטרנט או בטלפון | none | 2 | 1 | 2 | 5 |
| Welfare services | 71, 71 | - | - | none | 1 | 2 | 1 | 4 |
| Interpreters in court and in school hearings | - | - | תרגום במסגרת דיון בהליך אזרחי בבית המשפט; נוכחות מתורגמן בדיונים על הרחקת תלמידים | none | 1 | 2 | 1 | 4 |
| Firearm license | - | `licensing-a-firearm-in-israel` | - | none | 1 | 2 | 1 | 4 |
| Discrimination and racism complaints | - | - | איסור לשון הרע על רקע מוצא או גזע; הגשת תלונה בשל גילויי גזענות ואפליה ... | none | 1 | 1 | 1 | 3 |

## 20. Before aliyah

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| The aliyah application: documents, interview, approval, visa | 58 | step-by-step overview (6 steps); `step-by-step-overview-planning-your-aliyah`, `documents-required-guided`, `apostilles-authentication-of-documents` | הסוכנות היהודית | full: `apply_for_aliyah` (PRE1; light, links to NBN and the Jewish Agency) | 3 | 3 | 3 | 9 |
| Documents to bring on the flight | - | `documentation-to-bring-on-aliyah-flight` | - | partial: the foreign documents in `content/documents/` (birth and marriage certificates, degrees) | 3 | 3 | 1 | 7 |
| Flights and luggage | - | flights-and-logistics (5 pages) | - | none | 3 | 1 | 1 | 5 |
| Pilot trip; budgeting and financial planning | - | `planning-a-pilot-trip`, `budgeting-for-aliyah` (2 pages), `the-abcs-of-aliyah-financial-planning` | - | none (advice, not a step) | 3 | 1 | 1 | 5 |

## 21. Particular communities

| Topic | G | N | K | Coverage | R | C | A | Score |
|---|---|---|---|---|---|---|---|---|
| Olim from Ethiopia (confirming Jewish status, recognition as Prisoners of Zion) | - | - | יוצאי אתיופיה; בירור יהדות ליוצאי אתיופיה; הכרה בעולים מאתיופיה ... | none | 1 | 2 | 1 | 4 |
| Prisoners of Zion | - | - | אסירי ציון והרוגי מלכות; הרשות לאסירי ציון והרוגי מלכות; חוק התגמולים לאסירי ציון ... | none | 1 | 2 | 1 | 4 |
| Compensation for families of the Yemenite, Mizrahi and Balkan children | - | - | פיצוי חד פעמי למשפחות ילדי תימן, המזרח והבלקן | none | 1 | 1 | 1 | 3 |

## Summary

- 156 topics in 21 life areas. Coverage: 52 full, 21 partial, 83 none (as built in G1; H1,
  2026-12-12, then covered its five topics, and PRE1 the aliyah application: 58 full, 20 partial,
  78 none; H3, 2026-12-13, then covered its five topics: 63 full, 19 partial, 74 none). Every "full" topic is
  still an `unverified` draft.
- Uncovered or partly covered topics scoring 6 or more:

| Score | Topic | Coverage |
|---|---|---|
| 9 | The aliyah application (before aliyah) | none (scope question) |
| 8 | Renting an apartment | none |
| 8 | Bituach Leumi account, updating details, travel abroad | partial |
| 7 | Returning residents | none (scope question) |
| 7 | Status types and eligibility | partial |
| 7 | Proving Jewish status | none |
| 7 | Pregnancy and birth | partial |
| 7 | Employee rights, benefits, dismissal | none |
| 7 | Emergency numbers and hotlines | none |
| 7 | Buying an apartment | partial |
| 7 | Documents to bring on the flight | partial |
| 6 | Reporting cash at the border; oleh discount on health-fund charges; child development, tipat chalav and vaccinations; disability; Ministry of Aliyah help setting up a business; marrying in Israel | none |
| 6 | US tax filing; registering at the employment service; unemployment benefit; bagrut accommodations (already sourced); investments abroad; utilities; setting up a home; summary of benefits | partial |

## Proposed content batches

Each batch is research plus unverified drafts, run like R1 and R2: one research note per topic in
`docs/research/`, drafts, the checks, the reviewer, owner questions in `docs/blockers.md`. The two
scope questions (before aliyah, returning residents) are left out until the owner decides.

**Token estimates** come from R1 and R2, the only measured batches of five: research 149k to 258k
subagent tokens per topic (R1 1.12M, R2 0.92M), review 219k to 352k per batch (two or three
rounds), 1.27M to 1.34M per batch in all, plus the main session's own work (not measured).
Broad topics here (several offices and publishers) are estimated above that range, up to 320k;
narrow ones (one benefit, one office) below it, from 120k.

### Batch H1: everyone's first months (5 topics; about 1.0M to 1.5M tokens)

| Topic | Score | Why now | Research estimate |
|---|---|---|---|
| Renting an apartment | 8 | Most olim rent first; a lease mistake costs money | 220k-320k (contract, guarantees, tenant rights; several publishers) |
| Bituach Leumi account, updating details, reporting travel abroad | 8 | Partly covered; ties the existing BTL tasks together | 180k-260k |
| Emergency numbers and hotlines in other languages | 7 | Every reader; cheap to source | 120k-180k |
| Reporting cash carried into or out of Israel | 6 | Only the 2023 guide lists it; no step mentions it | 120k-180k |
| Oleh discount on health-fund charges | 6 | Money the reader may not claim | 150k-220k |

Research 790k to 1.16M, review 220k to 350k: about 1.0M to 1.5M.

### Batch H2: work and money (5 topics; about 1.2M to 1.8M tokens)

| Topic | Score | Why now | Research estimate |
|---|---|---|---|
| Employee rights, pay slips and tax coordination | 7 (+ 5, 5) | Every employee; merges three rows | 220k-320k |
| Unemployment benefit and registering at the employment service | 6 + 6 | Partly covered by notes; a task of its own instead | 200k-300k |
| US tax filing and reporting from Israel | 6 | Large share of this app's readers; goes beyond the FBAR note at the bank; US sources (IRS) | 220k-320k |
| Ministry of Aliyah help setting up a business | 6 | Self-employed group already has four tasks | 150k-220k |
| Investments and accounts abroad | 6 | Partly covered by foreign-income reporting | 200k-300k |

Research 990k to 1.46M, review 220k to 350k: about 1.2M to 1.8M.

### Batch H3: family and personal status (5 topics; about 1.05M to 1.6M tokens)

| Topic | Score | Why now | Research estimate |
|---|---|---|---|
| Pregnancy and birth (including registering the baby with the US or Canada) | 7 (+ 4) | Only income support is covered; NBN and Kol Zchut list it | 200k-300k |
| Proving Jewish status | 7 | Pairs with marrying in Israel; Kol Zchut and NBN both list it | 180k-260k |
| Marrying in Israel | 6 | Pairs with proving Jewish status | 150k-220k |
| Tipat chalav and childhood vaccinations | 6 | Every family with small children | 120k-180k |
| Disability: allowances, parking cards, services | 6 | Uncovered; NBN and Kol Zchut list it | 180k-260k |

Research 830k to 1.22M, review 220k to 350k: about 1.05M to 1.6M. (Bagrut accommodations, also 6, are already a note in `edu_hebrew_support_school`.)

All three batches: about 3.3M to 4.9M tokens. For comparison, C4 estimated 1.05M to 2.85M for a
batch of five professions; R1 came in at 1.34M and R2 at 1.27M, in the lower part of that range.
