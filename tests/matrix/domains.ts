// T1: the values the pairwise persona matrix covers, per question. null = skipped (unknown).
// These are synthetic test inputs chosen to hit boundaries (ages near 18, 22 and 28, arrival
// long ago / recently / soon), not real-world facts. Required questions have no null; arrival_date
// allows "not decided yet" (null). Combinations of work situations are left to the property tests.
// Every value here is checked against the real questions by tests/matrix/matrix.test.ts.

import type { AnswerValue } from "../../src/content/types";

/** The fixed "today" for the matrix snapshots. */
export const MATRIX_TODAY = "2026-12-09";

export const DOMAINS: Record<string, AnswerValue[]> = {
  arrival_date: ["2023-07-01", "2026-09-01", "2027-01-15", "2027-08-01", null],
  aliyah_basis: ["oleh", "ezrach_oleh", "katin_chozer", "not_covered", "unsure"],
  status_in_israel: [true, false, null],
  birth_year: [2009, 2005, 2000, 1985, 1958, null],
  sex: ["female", "male", null],
  marital_status: ["married", "partner_not_married", "no_partner", null],
  marriage_plans: ["yes", "no", "unsure", null],
  expecting_baby: ["yes", "no", "unsure", null],
  has_disability: ["yes", "no", "unsure", null],
  children: [[], [2019], [2012, null], null],
  child_special_needs: ["yes", "no", "unsure", null],
  parents_in_israel: ["yes", "no", "unsure", null],
  work_situation: [["employee"], ["self_employed"], ["planning_self_employed"], ["retired"], ["student"], ["not_working"], null],
  multiple_income_sources: ["yes", "no", "unsure", null],
  employer_location: ["israeli", "foreign", "both", null],
  regulated_profession: [["none"], ["physician"], ["teacher"], ["lawyer", "accountant"], ["other_regulated"], null],
  has_foreign_degree: ["yes", "no", "unsure", null],
  housing_situation: ["renting", "own_home", "absorption_center", "with_family_or_other", "unsure", null],
  home_purchase: ["bought", "plan_to_buy", "no", "unsure", null],
  has_foreign_income_or_assets: ["yes", "no", "unsure", null],
  us_person: ["yes", "no", "unsure", null],
  other_citizenships: [["us"], ["canada"], ["us", "canada"], ["other"], ["none"], null],
  health_fund: ["clalit", "maccabi", "meuhedet", "leumit", "undecided", null],
  shipping: ["household_goods", "none", "unsure", null],
  car_plan: ["import_car", "buy_new_in_israel", "no_car", "unsure", null],
  has_foreign_license: [true, false, null],
};

/** A value's key for coverage bookkeeping ([] and null stay distinct). */
export const valueKey = (v: AnswerValue | undefined): string => JSON.stringify(v ?? null);

/** Every pair (question a, value i, question b, value j) not covered by the answer sets. */
export function missingPairs(sets: Record<string, AnswerValue>[], domains = DOMAINS): string[] {
  const qs = Object.keys(domains);
  const missing: string[] = [];
  for (let a = 0; a < qs.length; a++) {
    for (let b = a + 1; b < qs.length; b++) {
      const seen = new Set(sets.map((s) => `${valueKey(s[qs[a]])}|${valueKey(s[qs[b]])}`));
      for (const va of domains[qs[a]]) {
        for (const vb of domains[qs[b]]) {
          if (!seen.has(`${valueKey(va)}|${valueKey(vb)}`)) missing.push(`${qs[a]}=${valueKey(va)} & ${qs[b]}=${valueKey(vb)}`);
        }
      }
    }
  }
  return missing;
}
