// Persona answer sets for the SYNTHETIC test content (tests/engine/fixture-content.ts).
// Shared by the persona tests and `npm run demo -- --fixture <name>`.

import type { Answers } from "../../src/content/types";

export const FIXTURE_TODAY = "2026-12-09";
const ARRIVAL = "2027-03-01";

export const fixturePersonas: Record<string, Answers> = {
  single_adult: {
    arrival_date: ARRIVAL, status: "status_a", birth_year: 1995, has_partner: false,
    children: [], work: ["employee"], shipping: ["neither"],
  },
  family: {
    arrival_date: ARRIVAL, status: "status_a", birth_year: 1985, has_partner: true,
    children: [2022, 2016, null], work: ["employee"], shipping: ["goods", "vehicle"],
  },
  retiree: {
    arrival_date: ARRIVAL, status: "status_b", birth_year: 1958, has_partner: true,
    children: [], work: ["retired"], shipping: ["goods"],
  },
  student: {
    arrival_date: ARRIVAL, status: "status_a", birth_year: 2004, has_partner: false,
    children: [], work: ["student"], shipping: ["neither"],
  },
  self_employed: {
    arrival_date: null, status: "unsure", birth_year: 1990, has_partner: false,
    children: [], work: ["self_employed"], shipping: ["vehicle"],
  },
  minimal: { arrival_date: null, status: "unsure" },
};
