# gov.il pages to read by hand

gov.il blocks automated clients (Cloudflare), so these pages could not be read during C1. Each
would upgrade or settle the tasks listed. They will be read one page at a time in a browser.
The final ranking (by number of tasks each page would upgrade) is filled in at the end of C1;
the content owner asked for the entries below to stay at the top.

## Priority (owner decisions)

1. **Tax Authority notice extending the 2026 Israeli-income exemption window** (notice
   pa281026-1; URL in docs/research/tax.md). Settles the 31 Dec 2026 vs 10 Feb 2027 deadline
   conflict. Tasks: `tax_2026_israeli_income_exemption`.
2. **Customs pages for olim** (Tax Authority customs guide for immigrants, eligibility-extension
   service, customs procedure 10; URLs in docs/research/customs.md). Every customs task is
   unverified without them. Tasks: all `customs_*`.
3. **How "oleh" is defined for tax purposes** (Tax Authority olim guide): whether ezrach oleh and
   katin chozer get the olim tax benefits, if Kol Zchut doesn't settle it. Tasks: all `tax_*`
   that name olim.

## Read so far

**Pass 1 (2026-12-09)**, read one page at a time in a browser by a separate session at the owner's
request; notes in `docs/research/gov-il-pass-1.md`, sources in `docs/sources.md`:

| Page | Result |
|---|---|
| Tax Authority notice pa281026-1 (priority 1) | Read. TAX-1 resolved: the arrival window ends 10.02.2027. |
| Tax Authority customs guide for olim, chapters 1-8 (priority 2; ranked row 4) | Read. CUSTOMS-1 resolved; eligibility, period, shipments, extensions and car rules applied to all seven `customs_*` tasks. Chapters 9-11 (prohibited and conditional items, contact) not read. |
| Tax Authority olim guide `immigrant-guide-1`, intro and chapters 3, 5, 7 (priority 3) | Read. Credit points: ezrach oleh and katin chozer are eligible. The 2026-2030 exemption: names neither status, so **still open** (owner decision: keep the note). Chapters 2, 4, 6 not read. |
| Ministry of Aliyah tax-reform Q&A `tax-reform-for-new-olim` | Read. Predates the extension notice; confirms the caps and the reporting change. |
| Ministry of Aliyah eligibility definitions, chapters 2, 4, 6 (ranked row 9) | Read. Official tests for oleh, ezrach oleh and katin chozer, applied to `aliyah_basis`, `moia_open_file`, `health_register_fund`. Chapters 3, 5, 7-9 not read. |
| Hebrew "Guide for the New Immigrant" PDF (ranked row 1) | Not read in pass 1 (the browser's PDF viewer exposes no text); read in pass 3 from the owner's download. |

**Pass 2 (2026-12-09)**, read the same way at the owner's request; notes in
`docs/research/gov-il-pass-2.md`:

| Page | Result |
|---|---|
| Population Authority fee table `fees_and_payments` (ranked row 7) | Read. ID card, passport and teudat maavar fees; the teudat maavar fee disagrees with its service page (ID-9). |
| Population Authority biometric ID service (first card for olim, and at 16) | Read. Official timing, documents, office, delivery and cost for the ID-card tasks. |
| Population Authority teudat maavar service | Read. Steps, HFD delivery, 5-year validity; fee conflict ID-9. |
| Population Authority status change from tourist to oleh | Read. Office, documents (apostille, translation), free application. |
| Ministry of Aliyah, after a status change: eligibility check | Read. New step in `change_status_in_israel`. |
| Ministry of Transport licence conversion (new olim) | Read. TRANSPORT-3 settled by its exclusion list; disagrees with the regulation on TRANSPORT-1 and TRANSPORT-2 (law shown). |
| Ministry of Aliyah absorption basket (2026 tables) | Read. MOIA-3/4 answered with the official 2026 table. |
| Ministry of Aliyah ulpan | Read. Deadline conflict MOIA-10 (18 months vs 10 years). |
| Ministry of Aliyah 'nitmachim' income support | Read. The general dmei kiyum tables page was not read. |
| Housing Ministry rent assistance (intro, chapter 3) | Read. MOIA-5 resolved; 2026 amounts. Chapters for earlier arrivals and seniors not read. |
| Ministry of Aliyah regulated professions (ranked row 3) | Read for lawyers, CPAs, engineers/architects, psychologists and teachers; nurses, physicians and other health professions not extracted. |

**Pass 3 (2026-12-09)**: the content owner downloaded the Hebrew "Guide for the New Immigrant" PDF
(ranked row 1) in his own browser and a separate session read it; notes in
`docs/research/gov-il-pass-3.md`. It is the 9th edition, from 2023, so it is used as a second publisher
only where newer sources agree. Applied to `receive_arrival_documents`, `banking_open_account`,
`moia_open_file`, `health_register_fund`, `moia_ulpan`, `moia_private_ulpan_voucher`,
`housing_arnona_oleh_discount`, `housing_rent_assistance_olim`,
`housing_mortgage_eligibility_certificate`, `tax_purchase_tax_oleh`, `doc_temporary_teudat_zehut`
and `doc_teudat_oleh`. New conflicts ID-10 (temporary ID validity) and BANK-1 (bank ID period); the
newer source or the law wins. Facts found only in the guide were not added (currency declaration
above NIS 50,000; 5-business-day replies in the personal area; combining up to 3 mortgage
eligibilities; the population-registry form when no temporary ID is issued).

Still open after pass 1: customs procedure 10 and the customs eligibility-extension service
(priority 2), whether ezrach oleh and katin chozer qualify for the 2026-2030 exemption (priority 3),
and the electric-car comparison (CUSTOMS-2). After pass 2 also: gov.il PDFs (unreadable in the
browser's viewer), the dmei kiyum tables, the Ministry of Aliyah personal area, and the
rent-aid chapters for earlier arrivals and seniors. The ranked list below is from the end of C1 and has
not been re-ranked.

## Ranked list

Every gov.il page that the notes in `docs/research/` list as unfetchable, plus the gov.il pages that
the YAML `notes_for_review` name, merged by URL (pages the notes always cite together, such as the
Hebrew and English versions of one service, share a row). "Ids it would upgrade" are the task and
document ids in `content/` whose unsourced or single-source facts the page would confirm, or whose
conflict it would settle (conflict ids refer to `docs/content-conflicts.md`). Candidates that were
merged into another task are counted under the task that absorbed them (see
`docs/content-inventory.md`, "Reconciliations"); dropped candidates and returning-resident pages
are listed at the bottom with a count of 0. Ranked by count, descending. Reading a page may still
leave an item `unverified` if other facts in it are single-source.

| # | Page (URL or name) | Publisher | What it would confirm | Ids it would upgrade | Count |
|---|---|---|---|---|---|
| 1 | <https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/guide-for-the-new-immigrant-HE.PDF> | gov_aliyah | Hebrew "Guide for the New Immigrant" (no archive snapshot): airport documents, basket, ulpan, housing, health registration | `receive_arrival_documents`, `moia_open_file`, `moia_sal_klita`, `moia_ulpan`, `housing_arnona_oleh_discount`, `housing_arnona_register_payer`, `housing_mortgage_eligibility_certificate`, `housing_water_account`, `housing_electricity_account`, `health_register_fund` | 10 |
| 2 | <https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents><br><https://www.gov.il/he/Departments/General/personal_area> | gov_aliyah | Ministry of Aliyah personal area: opening a file, ulpan and voucher requests, dmei kiyum confirmation, degree-evaluation and exam-prep requests | `moia_open_file`, `moia_ulpan`, `moia_private_ulpan_voucher`, `moia_vocational_voucher`, `btl_health_exemption_extension`, `work_degree_evaluation`, `moia_licensing_exam_prep`, `doc_proof_of_dmei_kiyum` | 8 |
| 3 | <https://www.gov.il/he/Departments/faq/regulated_professions><br><https://www.gov.il/en/pages/regulated_professions> | gov_aliyah | Per-profession licensing information for olim | `work_license_allied_health`, `work_license_cpa`, `work_license_engineer_architect`, `work_license_lawyer`, `work_license_nurse`, `work_license_physician`, `work_license_psychologist`, `work_license_social_worker` | 8 |
| 4 | <https://www.gov.il/he/Departments/Guides/guide-for-immigrants-and-foreign-residents><br><https://www.gov.il/en/Departments/Guides/guide-for-immigrants-and-foreign-residents?chapterIndex=6> | gov_tax | Tax Authority customs guide for olim: who has customs benefits, shipments, item list (settles CUSTOMS-1, CUSTOMS-2), car benefit | `customs_release_household_shipment`, `customs_plan_household_shipment`, `customs_check_file_open`, `customs_extend_eligibility`, `customs_prepare_vehicle_import`, `customs_release_imported_vehicle`, `customs_buy_car_with_oleh_benefit` | 7 |
| 5 | <https://www.gov.il/BlobFolder/policy/noaalmeches10/he/Noal_10_Yavo_Eishi_ACC.pdf> | gov_tax | Customs procedure 10 (personal import for eligible persons): the procedure text behind the oleh exemptions; no archive snapshot | `customs_release_household_shipment`, `customs_plan_household_shipment`, `customs_check_file_open`, `customs_extend_eligibility`, `customs_prepare_vehicle_import`, `customs_release_imported_vehicle`, `customs_buy_car_with_oleh_benefit` | 7 |
| 6 | <https://www.gov.il/BlobFolder/policy/customs-procedures-230817_acc/he/customs_meches24.pdf> | gov_tax | Customs procedure found in search (content unknown); possibly relevant to every customs task; no snapshot | `customs_release_household_shipment`, `customs_plan_household_shipment`, `customs_check_file_open`, `customs_extend_eligibility`, `customs_prepare_vehicle_import`, `customs_release_imported_vehicle`, `customs_buy_car_with_oleh_benefit` | 7 |
| 7 | <https://www.gov.il/he/pages/fees_and_payments> | gov_population | Population Authority fees: teudat maavar, passport, replacement Teudat Zehut, status change | `teudat_maavar_first`, `israeli_passport_after_first_year`, `biometric_teudat_zehut`, `child_teudat_zehut_at_16`, `change_status_in_israel`, `doc_teudat_maavar` | 6 |
| 8 | <https://www.gov.il/he/Departments/General/change-of-status-to-oleh> | gov_aliyah | Ministry of Aliyah follow-up after a status change in Israel | `change_status_in_israel`, `receive_arrival_documents`, `moia_open_file`, `moia_sal_klita`, `health_register_fund` | 5 |
| 9 | <https://www.gov.il/he/Departments/Guides/eligibility_for_assistance_definitions> | gov_aliyah | Official definitions of oleh, ezrach oleh, katin chozer and related statuses, with the prior-stay rules | `receive_arrival_documents`, `moia_sal_klita`, `moia_open_file`, `register_child_born_abroad`, `doc_teudat_oleh`; also the `aliyah_basis` options (dropped candidate `status_categories`) | 5 |
| 10 | <https://www.gov.il/he/pages/immigrant-guide-1> | gov_aliyah | Ministry of Aliyah immigrant guide: tax chapter (form 101, refunds, whether ezrach oleh and katin chozer get olim tax benefits) and banking chapter (Teudat Zakaut rule, transfers) | `tax_credit_points_employee`, `tax_foreign_income_reporting`, `banking_open_account`, `banking_transfer_funds_from_abroad`, `doc_tax_form_101` | 5 |
| 11 | <https://www.gov.il/BlobFolder/generalpage/firststeps_guides_tuota/he/first_steps_HE.pdf><br><https://www.gov.il/BlobFolder/generalpage/information_olim_tuota/he/firststeps_he.pdf> | gov_aliyah | Ministry of Aliyah first-steps guides (no snapshot): airport documents, ID documents, health registration and exemption | `receive_arrival_documents`, `biometric_teudat_zehut`, `teudat_maavar_first`, `health_register_fund`, `btl_health_exemption_extension` | 5 |
| 12 | <https://www.gov.il/he/service/status_change_from_tourist_to_newcomer> | gov_population | Changing status from tourist to oleh: steps, documents, fee | `change_status_in_israel`, `health_register_fund`, `doc_foreign_birth_certificate`, `doc_law_of_return_proof` | 4 |
| 13 | <https://www.gov.il/he/service/biometric_smart_id_request> | gov_population | Biometric Teudat Zehut service | `biometric_teudat_zehut`, `child_teudat_zehut_at_16`, `doc_teudat_zehut_sefach` | 3 |
| 14 | <https://www.gov.il/he/service/request_for_israeli_biometric_travel_document> | gov_population | Teudat maavar service | `teudat_maavar_first`, `travel_first_three_months`, `doc_teudat_maavar` | 3 |
| 15 | <https://www.gov.il/en/service/check-for-eligibility-status> | gov_aliyah | Ministry of Aliyah eligibility-check procedure | `change_status_in_israel`, `moia_open_file`, `moia_sal_klita` | 3 |
| 16 | <https://www.gov.il/he/departments/topics/military_service> | gov (topic page) | Government topic page on military service | `army_check_service_obligation`, `army_tzav_rishon_after_aliyah`, `army_notify_marriage_or_parenthood` | 3 |
| 17 | <https://www.gov.il/en/departments/topics/medicine-licensing/govil-landing-page><br><https://www.gov.il/he/Departments/General/medical-professions-licensing-arar> | gov_health | Ministry of Health licensing of medical professions, and appeals | `work_license_physician`, `work_license_nurse`, `work_license_allied_health` | 3 |
| 18 | <https://www.gov.il/he/departments/policies/first_id_procedure> | gov_population | Procedure 2.18.0001, first Teudat Zehut including minors. C1.1 found its 2021 version on odata.org.il (it settles ID-7); the current gov.il version is needed to rely on it (its validity rule is outdated, ID-8) | `child_teudat_zehut_at_16`, `child_teudat_zehut_turns_16`, `biometric_teudat_zehut` | 3 |
| 19 | <https://www.gov.il/he/service/foreign-degree-evaluation-for-new-olim><br><https://www.gov.il/en/service/foreign-degree-evaluation-for-new-olim><br><https://www.gov.il/en/pages/foreign-degree-evaluation-faq> | gov_aliyah | Ministry of Aliyah degree evaluation for olim: documents, translation rule (WORK-1), fees, timing | `work_degree_evaluation`, `doc_foreign_degree_verified_copies` | 2 |
| 20 | <https://www.gov.il/he/pages/schedule_appointment_for_biometric_docs> | gov_population | Booking an appointment for biometric documents | `biometric_teudat_zehut`, `teudat_maavar_first` | 2 |
| 21 | Procedure 2.18.0013, delivery of the biometric ID (gov.il PDF `procedure_handling_delivery_smart_id_2013/he/2.18.0013_1.pdf`; no snapshot) | gov_population | How the Teudat Zehut is delivered (settles ID-6) | `biometric_teudat_zehut`, `doc_teudat_zehut_sefach` | 2 |
| 22 | PIBA procedure 2.18.0002, first Teudat Zehut for new olim (URL not found) | gov_population | How olim get their first Teudat Zehut and sefach | `doc_teudat_zehut_sefach`, `biometric_teudat_zehut` | 2 |
| 23 | PIBA announcement on the temporary foreign-passport travel relief (URL not found) | gov_population | End date of the relief (settles ID-2) | `travel_first_three_months`, `doc_exit_approval` | 2 |
| 24 | <https://www.gov.il/he/service/tax-relief-new-immigrants><br><https://www.gov.il/en/service/tax-relief-new-immigrants> | gov_tax | Application and simulator for the 2026-2030 exemption; form 116ע; how to claim (TAX-2) | `tax_2026_israeli_income_exemption`, `doc_tax_form_116ain` | 2 |
| 25 | <https://www.gov.il/he/pages/tax-reform-for-new-olim> | gov_aliyah | Ministry of Aliyah page on the olim tax reform; whether ezrach oleh and katin chozer are covered | `tax_2026_israeli_income_exemption`, `tax_foreign_income_reporting` | 2 |
| 26 | <https://www.gov.il/he/service/tax-exemption-eligibility-data> | gov_tax | Checking eligibility for import-tax exemptions | `customs_check_file_open`, `customs_release_household_shipment` | 2 |
| 27 | <https://www.gov.il/he/service/declaration-on-personal-import-of-goods-130> | gov_tax | Personal import declaration (form 130) | `customs_release_household_shipment`, `doc_customs_postal_exemption_form` | 2 |
| 28 | <https://www.gov.il/he/service/tax-difference-in-vehicles> | gov_tax | Tax difference when selling a car bought with an exemption or reduction | `customs_buy_car_with_oleh_benefit`, `customs_release_imported_vehicle` | 2 |
| 29 | <https://www.gov.il/he/Departments/Guides/personal_import_of_vehicles_guide> | gov_tax | Tax Authority guide to personal car import | `customs_prepare_vehicle_import`, `customs_release_imported_vehicle` | 2 |
| 30 | <https://www.gov.il/he/departments/bureaus/tkina2> | gov_transport | Ministry of Transport vehicle standards unit | `customs_prepare_vehicle_import`, `customs_release_imported_vehicle` | 2 |
| 31 | <https://www.gov.il/he/service/convert_driving_license><br><https://www.gov.il/en/service/convert_driving_license> | gov_transport | Licence conversion service: eye test (TRANSPORT-2), documents, fees, branches, heavy classes, the one-year driving limit | `transport_convert_license`, `doc_foreign_driving_license_history` | 2 |
| 32 | <https://www.gov.il/he/service/service_entitlement_calculator><br><https://www.gov.il/en/service/service_entitlement_calculator> | gov_aliyah | Ministry of Aliyah entitlement calculator | `moia_sal_klita`, `moia_dmei_kiyum` | 2 |
| 33 | <https://www.gov.il/he/Departments/General/ulpan_main><br><https://www.gov.il/he/departments/general/heb_studies><br><https://www.gov.il/he/Departments/DynamicCollectors/hebrew_language_institutions> | gov_aliyah | Ulpan and private-ulpan voucher rules and institutions (MOIA-8) | `moia_ulpan`, `moia_private_ulpan_voucher` | 2 |
| 34 | <https://www.gov.il/he/Departments/General/employment_centers><br><https://www.gov.il/he/Departments/General/list_of_employment_centers><br><https://www.gov.il/he/pages/voucher_project> | gov_aliyah | Employment centres and the vocational voucher | `moia_employment_center`, `moia_vocational_voucher` | 2 |
| 35 | <https://www.gov.il/BlobFolder/policy/ulpanim_procedures/he/372.pdf><br>Ulpan procedure 12.191 (URL not captured) | gov_aliyah | Ulpan procedures (snapshots from 2024 or none) | `moia_ulpan`, `moia_private_ulpan_voucher` | 2 |
| 36 | <https://www.gov.il/BlobFolder/generalpage/employment_draft/he/61161full.pdf><br><https://www.gov.il/BlobFolder/generalpage/employment_draft_2/he/6119full.pdf> | gov_aliyah | Employment procedures: vocational voucher, ulpan travel grant (no recent snapshot) | `moia_vocational_voucher`, `moia_ulpan` | 2 |
| 37 | <https://www.gov.il/BlobFolder/generalpage/health_27042020_tuota/he/health_he_2607.PDF><br><https://www.gov.il/BlobFolder/generalpage/health_27042020_tuota/he/briut_HE%20.pdf> | gov_aliyah | Ministry of Aliyah procedure for registering olim with a health fund; post-office fee; the exemption (snapshots 2024 or none) | `health_register_fund`, `btl_health_exemption_extension` | 2 |
| 38 | <https://www.gov.il/he/service/renew_id_appendix> | gov_population | Getting a new sefach (ID appendix) | `edu_register_children_school`, `doc_teudat_zehut_sefach` | 2 |
| 39 | <https://www.gov.il/he/government-service-branches/?officeId=727e39c5-a951-4cd5-9479-07de7f6b64d2><br><https://www.gov.il/he/Departments/DynamicCollectors/agrot_rbc> | gov (Rabbanut) | Rabbanut offices and fee payment (settles ARMY-8) | `army_religious_exemption_women`, `doc_religious_exemption_declaration` | 2 |
| 40 | <https://www.gov.il/he/departments/guides/pension-insurance?chapterIndex=1> | gov (Capital Market / Labor) | Pension insurance guide | `work_pension_employee`, `work_pension_self_employed` | 2 |
| 41 | Ministry of Interior arnona guide (linked from Kol Zchut; URL not captured) | gov_interior | Arnona rules for new residents | `housing_arnona_register_payer`, `housing_arnona_oleh_discount` | 2 |
| 42 | <https://www.gov.il/he/Departments/General/olim_rental_aid><br><https://www.gov.il/he/Departments/General/rental_assistance_to_olim><br><https://www.gov.il/he/pages/rental-assistance-for-olim> | gov_aliyah / gov_housing | Rent assistance rules and tables (MOIA-5) | `housing_rent_assistance_olim` | 1 |
| 43 | <https://www.gov.il/he/service/changing_address><br><https://www.gov.il/he/pages/change_of_address_procedure> | gov_population | Address change service and procedure 2.13.0001 | `report_registry_details_and_address` | 1 |
| 44 | Form MR5, address change (gov.il PDF `changing_address/he/MR5.pdf`; no snapshot) | gov_population | How to report an address change | `report_registry_details_and_address` | 1 |
| 45 | <https://www.gov.il/he/service/application_for_biometric_passport2> | gov_population | Passport service and online payment | `israeli_passport_after_first_year` | 1 |
| 46 | <https://www.gov.il/he/service/change_personal_status> | gov_population | Registering a change in personal status (foreign marriage) | `register_foreign_marriage` | 1 |
| 47 | <https://www.gov.il/he/service/consular_registration_of_a_child_born_abroad_to_israeli_citizens> | gov_population | Registering a child born abroad | `register_child_born_abroad` | 1 |
| 48 | Population Authority entries-and-exits report service (URL not found) | gov_population | Proof of days in Israel for the age-of-arrival rule | `army_check_service_obligation` | 1 |
| 49 | <https://www.gov.il/he/Departments/General/absorption_basket> | gov_aliyah | Current basket amount tables (MOIA-3, MOIA-4) | `moia_sal_klita` | 1 |
| 50 | <https://www.gov.il/he/pages/sal-klita-card> | gov_aliyah | Prepaid basket card given at the airport | `moia_sal_klita` | 1 |
| 51 | <https://www.gov.il/BlobFolder/generalpage/procedures_draft_3/he/14.211.pdf> | gov_aliyah | Basket procedure 14.211: who gets the basket (no snapshot) | `moia_sal_klita` | 1 |
| 52 | <https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/peirut0100107.pdf> | gov_aliyah | Procedure 1.001 ch. 7 (last snapshot 2023): katin chozer prior stay (MOIA-2) | `moia_sal_klita` | 1 |
| 53 | <https://www.gov.il/he/departments/Bureaus?OfficeId=27db3169-ab0e-490c-af70-6d03133cb1f3> | gov_aliyah | Ministry of Aliyah branch list | `moia_open_file` | 1 |
| 54 | <https://www.gov.il/en/service/scheduling_an_appointment_to_the_ministry_of_aliyah_and_integration> | gov_aliyah | Booking a Ministry of Aliyah appointment | `moia_open_file` | 1 |
| 55 | <https://www.gov.il/he/Departments/General/income_insurance_needy><br><https://www.gov.il/he/Departments/General/income_insurance_needy_tables><br><https://www.gov.il/en/pages/havtachat_hacnasa_> | gov_aliyah | Dmei kiyum rules and amount tables (MOIA-6, MOIA-7) | `moia_dmei_kiyum` | 1 |
| 56 | <https://www.gov.il/BlobFolder/policy/nohal_0804_moch/he/documents_nohal_0804.pdf> | gov_housing | Housing Ministry procedure 08/04 (rent aid; archive not checked) | `housing_rent_assistance_olim` | 1 |
| 57 | <https://www.gov.il/he/Departments/General/students_eligibility><br><https://www.gov.il/en/departments/Units/students_authority_maya><br><https://www.gov.il/en/service/online_application_administration_assistance_for_immigrant_students> | gov_aliyah | Student Authority eligibility and applications (mechina for olim folded in) | `moia_student_authority` | 1 |
| 58 | <https://www.gov.il/en/service/personal-educational-consultation-new-immigrants> | gov_aliyah | Educational consultation for olim (mechina) | `moia_student_authority` | 1 |
| 59 | <https://www.gov.il/BlobFolder/guide/preparatory_programs_students/en/taka%20en.pdf> | gov_aliyah | TAKA (mechina for olim) rules (archive not looked up) | `moia_student_authority` | 1 |
| 60 | <https://www.gov.il/he/Departments/General/employment_courses><br><https://www.gov.il/he/Departments/General/employment_contact_details> | gov_aliyah | Licensing-exam preparation courses | `moia_licensing_exam_prep` | 1 |
| 61 | <https://www.gov.il/he/pages/pa281026-1> | gov_tax | Notice of 28.10.2026 extending the exemption window to 10.02.2027 (settles TAX-1; owner priority 1) | `tax_2026_israeli_income_exemption` | 1 |
| 62 | <https://www.gov.il/he/service/application_for_year_of_acclimatization><br><https://www.gov.il/en/service/application_for_year_of_acclimatization> | gov_tax | Form and channel for the acclimatization year | `tax_acclimatization_year` | 1 |
| 63 | <https://www.gov.il/he/service/real-estate-2973b><br><https://www.gov.il/en/service/real-estate-2973b> | gov_tax | Form 2973, purchase-tax relief for olim (TAX-3; whether ezrach oleh and katin chozer qualify) | `tax_purchase_tax_oleh` | 1 |
| 64 | <https://www.gov.il/BlobFolder/service/real-estate-2973b/he/Service_Pages_Real_Estate_Taxation_misui2973.pdf> | gov_tax | Form 2973 PDF (only snapshot is a 403) | `tax_purchase_tax_oleh` | 1 |
| 65 | <https://www.gov.il/he/departments/general/guide-for-seller-right-in-land> | gov_tax | Tax Authority buyer and seller guide | `tax_purchase_tax_oleh` | 1 |
| 66 | <https://www.gov.il/BlobFolder/legalinfo/reforms-immigrants-income-tax-reduction/he/generalInformation_reforms_reformaolim2008_06.pdf> | gov_tax | Background to the 2008 olim tax reform (no snapshot) | `tax_foreign_income_reporting` | 1 |
| 67 | <https://www.gov.il/en/service/apply_for_consultation_tax_benefits_and_entrepreneurship> | gov_aliyah | Tax and business consultation for olim | `tax_open_business_file` | 1 |
| 68 | <https://www.gov.il/he/service/customs-extension-entitlement-newimmigrants> | gov_tax | Extending oleh customs eligibility after 6+ months abroad | `customs_extend_eligibility` | 1 |
| 69 | <https://govforms.gov.il/mw/forms/CarTaxCompletion@taxes.gov.il> | gov_tax | Online form to pay the remaining car tax early | `customs_buy_car_with_oleh_benefit` | 1 |
| 70 | <https://www.gov.il/en/service/application-for-vehicles-personal-import> | gov_transport | Licensing a personally imported vehicle (merged candidate `transport_imported_car_licensing`) | `customs_release_imported_vehicle` | 1 |
| 71 | Ministry of Transport text on converting foreign licences (gov.il PDF under `BlobFolder/legalinfo/1961/he/`; no snapshot) | gov_transport | Procedure-level source for licence conversion | `transport_convert_license` | 1 |
| 72 | <https://www.gov.il/he/service/apply_for_new_driver_drivers_license><br><https://www.gov.il/en/service/apply_for_new_driver_drivers_license> | gov_transport | Online application (tofes yarok) | `transport_convert_license` | 1 |
| 73 | <https://www.gov.il/en/service/drivers_license_photo_stations> | gov_transport | Approved optician list | `transport_convert_license` | 1 |
| 74 | <https://www.gov.il/he/government-service-branches/?officeId=48eaee91-0c97-4ef3-b364-50ae52e3b56f> | gov_transport | Official licensing-office branch list (settles TRANSPORT-3) | `transport_convert_license` | 1 |
| 75 | <https://www.gov.il/he/Departments/faq/qa-new-driver-license> | gov_transport | Questions and answers on new licences | `transport_convert_license` | 1 |
| 76 | <https://www.gov.il/he/Departments/General/table-ranks><br><https://www.gov.il/he/departments/guides/driving_licence_categories> | gov_transport | Licence classes | `transport_convert_license` | 1 |
| 77 | <https://www.gov.il/he/pages/daycare-subsidie><br><https://www.gov.il/he/service/daycare-center-parents-request-degree-of-subsidy> | gov_labor | Daycare subsidy rules and request | `edu_daycare_subsidy_olim` | 1 |
| 78 | <https://www.gov.il/he/service/daycare-registration> | gov_labor | Daycare registration | `edu_daycare_subsidy_olim` | 1 |
| 79 | <https://www.gov.il/he/pages/tuition-daycare-and-supervised-nurseries> | gov_labor | Daycare fees by grade | `edu_daycare_subsidy_olim` | 1 |
| 80 | <https://www.gov.il/BlobFolder/guide/daycare-subsidie/he/daycare_daycare-sub_appendix-4-support-tests.pdf> | gov_labor | Daycare support tests (appendix 4; archive not looked up) | `edu_daycare_subsidy_olim` | 1 |
| 81 | <https://www.gov.il/he/Departments/General/olim_soldiers_lonely_soldiers> | gov_aliyah | Lone-soldier grant conditions and documents | `army_lone_soldier_recognition` | 1 |
| 82 | <https://www.gov.il/he/service/registration_for_national_service> | gov (national service) | Online sherut leumi application | `army_sherut_leumi_option` | 1 |
| 83 | <https://www.gov.il/he/pages/molsa-shill-guide> | gov (national service) | National-service guide | `army_sherut_leumi_option` | 1 |
| 84 | Ministry of Health guidance on bringing medicines for personal use (URL not found) | gov_health | Rules for bringing medicines | `health_bring_medications` | 1 |
| 85 | <https://www.gov.il/he/departments/Units/nursing_unit> | gov_health | Nursing administration | `work_license_nurse` | 1 |
| 86 | https://www.gov.il/en/Departments/Guides/licensing-medical-occupational-therapy (and the -physiotherapy, -speech-therapy, -nutrition guides) | gov_health | Licensing guides for allied health professions | `work_license_allied_health` | 1 |
| 87 | <https://www.gov.il/en/pages/licensing-medical-psychology> | gov_health | Licensing psychologists | `work_license_psychologist` | 1 |
| 88 | <https://www.gov.il/he/service/registration-of-social-workers-new> | gov_labor | Registering social workers | `work_license_social_worker` | 1 |
| 89 | <https://www.gov.il/he/service/foreign_degrees> | gov_justice | Recognition of foreign law degrees (settles WORK-4) | `work_license_lawyer` | 1 |
| 90 | <https://www.gov.il/he/service/registration-of-engineers-and-architects><br><https://www.gov.il/he/service/architects-licensing><br><https://www.gov.il/en/departments/general/licensing-for-new-immigrants> | gov_labor | Registering engineers and architects; documents | `work_license_engineer_architect` | 1 |
| 91 | <https://www.gov.il/he/service/register_for_exams_accountants_council> | gov_justice | CPA Council exam registration (WORK-7) | `work_license_cpa` | 1 |
| 92 | Government decision 2104 of 4.8.2024 (URL not captured) | gov (government decision) | Moving degree evaluation for olim to the Ministry of Aliyah | `work_degree_evaluation` | 1 |
| 93 | <https://www.gov.il/he/pages/mortgage_guide> | gov_housing | Housing Ministry mortgage guide | `housing_mortgage_eligibility_certificate` | 1 |
| 94 | <https://www.gov.il/he/pages/mashkanta-calculator> | gov_housing | Eligibility points calculator | `housing_mortgage_eligibility_certificate` | 1 |
| 95 | <https://www.gov.il/he/departments/topics/mortgage_subject><br><https://www.gov.il/he/pages/benefits_in_apartment_funding> | gov_housing | Mortgage topic pages | `housing_mortgage_eligibility_certificate` | 1 |
| 96 | <https://www.gov.il/BlobFolder/policy/nohal_0801_moch/he/nohal_0801_moch.pdf> | gov_housing | Housing Ministry procedure 08/01 (snapshot 2025-05, too old) | `housing_mortgage_eligibility_certificate` | 1 |
| 97 | <https://www.gov.il/en/service/unemployment_benefits> | btl / gov | Unemployment claim service (folded candidate `btl_unemployment_eligibility`) | `btl_income_support_after_first_year` | 1 |
| 98 | <https://www.gov.il/en/service/establishing-startup-new-immigrants-returning-residents><br><https://www.gov.il/en/service/new-immigrants-returning-residents-business-info-center> | gov_aliyah | Business support (MOIA-9) | (none in v1); dropped candidate `moia_business_support` | 0 |
| 99 | <https://www.gov.il/BlobFolder/policy/housing_procedures/he/5.084.pdf><br>Ministry of Aliyah public-housing eligibility page (URL not captured) | gov_aliyah | Public housing for olim | (none in v1); dropped candidate `housing_public_housing_olim` | 0 |
| 100 | <https://www.gov.il/he/service/appeal-for-transition-between-health-plans> | gov_health | Early switch or cancellation between funds (HEALTH-5) | (none in v1); switching is not a v1 task | 0 |
| 101 | <https://www.gov.il/he/pages/rights-of-patients?chapterIndex=6><br><https://www.gov.il/he/Departments/General/health_call_center> | gov_health | Special-status populations; Ministry of Health call centre | (none in v1); background only | 0 |
| 102 | <https://www.gov.il/en/service/about-my-aliyah-app><br><https://www.gov.il/he/service/about-my-aliyah-app><br><https://www.gov.il/en/service/easy-zchut><br><https://www.gov.il/he/service/easy-zchut><br><https://www.gov.il/Apps/Moia/OnlineForms/aliya-entitlement-calc> | gov_aliyah | My Aliyah app and Easy-Zechut calculator (comparison.md) | (none in v1); product comparison only | 0 |
| 103 | <https://www.gov.il/he/departments/general/returning_residents_whois><br><https://www.gov.il/he/service/application_for_recognition_as_returning_resident><br><https://www.gov.il/he/Departments/Topics/sfirst_steps_for_the_returning_resident><br><https://www.gov.il/he/Departments/Guides/returning-resident-rights><br><https://www.gov.il/he/departments/guides/returning_residents_about_health?chapterIndex=4><br><https://www.gov.il/he/Departments/Guides/customs-guide-for-returning-residents><br><https://www.gov.il/he/service/request-for-entitlement-exemption-for-returning-resident-student><br><https://www.gov.il/BlobFolder/generalpage/procedures_draft_1/he/17001full.pdf> | various | Returning residents (BTL-5, HEALTH-6) | (none in v1); future work, owner decision | 0 |

## Other blocked official pages

Not on gov.il, but official pages that an automated client could not read. Ranked the same way.

| # | Page | Publisher | Problem | What it would confirm | Ids it would upgrade | Count |
|---|---|---|---|---|---|---|
| 1 | <https://www.jerusalem.muni.il/he/residents/arnona/> | jerusalem_muni | 403 bot challenge; no archive snapshot since 2025 | Jerusalem arnona discount rate, form and deadline; payer registration; the previous-authority letter | `housing_arnona_oleh_discount`, `housing_arnona_register_payer`, `doc_previous_authority_arnona_letter`; also dropped `housing_municipal_olim_department` | 3 |
| 2 | https://www.jerusalem.muni.il/he/residents/education/ (and its educational-registration, kindergardens, firstgraderegistration, english-overseas pages) | jerusalem_muni | 403; archive snapshots also 403 | Jerusalem school and kindergarten registration | `edu_register_children_school`, `edu_register_next_year` | 2 |
| 3 | <https://www.hagihon.co.il/><br><https://www.meyavivim.co.il/> | water corporations | HTTP 247; timeout | Opening a water account (Jerusalem, Tel Aviv) | `housing_water_account` | 1 |
| 4 | <https://call.gov.il/infocenter/index?page=content&id=EL12165> | gov_health | Connection failed | Ministry of Health page on olim registering with a fund | `health_register_fund` | 1 |
| 5 | <https://doar.israelpost.co.il/content/health-funds/> | Israel Post | 403 (plain and headless) | Post-office fee for fund registration | `health_register_fund` | 1 |
| 6 | <https://www.iec.co.il/> | Israel Electric Corporation | JavaScript app; no page found | Changing the electricity account holder | `housing_electricity_account` | 1 |
| 7 | <https://haotzarsheli.mof.gov.il/Subject/Pages/Choosing-pension-saving.aspx> | Ministry of Finance | Connection failed | Choosing a pension product | `work_pension_employee` | 1 |
| 8 | <https://students.education.gov.il/towards-academic-studies/academic-degrees-evaluation> | gov_education | Empty shell; rendered answers collapsed | Degree evaluation (pre-2025 route) | `work_degree_evaluation` | 1 |
| 9 | meyda.education.gov.il/files/MinhalPedagogy/amchi/rishumganeytaspah.pdf and rishumyesoditashpah.pdf | gov_education | Fetched; Hebrew text not extractable (needs a human read) | 2027/28 registration dates | `edu_register_next_year` | 1 |
| 10 | <https://fs.knesset.gov.il/globaldocs/MMM/6f5797aa-638b-ed11-8151-005056aac6c3/2_6f5797aa-638b-ed11-8151-005056aac6c3_11_20023.pdf> | knesset (research centre) | Fetched; Hebrew text not extractable | Official second source on housing-loan criteria | `housing_mortgage_eligibility_certificate` | 1 |
| 11 | <https://itur.mof.gov.il/> | Ministry of Finance | JavaScript app | Finding old pension savings | (none in v1); dropped `pension_find_old_savings` | 0 |

## Added in H1 (2026-12-12)

| Page | Would confirm | Ids it would upgrade |
|---|---|---|
| <https://www.gov.il/he/service/customs-84> | Declaring money at entry and exit; the form | `customs_declare_cash_on_arrival` |
| <https://www.gov.il/he/service/online-reporting-allenby-border-crossing> | The Allenby limit (CUSTOMS-7) | `customs_declare_cash_on_arrival` |
| <https://www.gov.il/he/service/private-area-new-immigrants-and-returning-residents> | Changing the bank account the Ministry of Aliyah pays into | `btl_online_account` |
| gov.il `contact-moia-service`, `scheduling_an_appointment_to_the_ministry_of_aliyah_and_integration` | Information center hours and languages (MOIA-14) | `emergency_numbers_and_alerts`, `moia_open_file` |
| <https://www.gov.il/he/Departments/General/health_call_center> | Ministry of Health hotline (low value) | `health_oleh_copay_ceiling` |
