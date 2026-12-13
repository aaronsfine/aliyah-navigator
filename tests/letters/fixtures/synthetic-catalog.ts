// A synthetic letter catalog for matcher tests. TEST FIXTURE ONLY: every id starts with "fake_",
// every Hebrew phrase contains "בדיקה" (test) and is made up, and the sources are example.org.
// Nothing here describes a real letter, and none of it is bundled into the app.

import type { LetterType } from "../../../src/letters/types";

const base = {
  title: { en: "Fake letter" },
  hebrew_title: "מכתב בדיקה",
  priority_score: 1,
  meaning: { en: "Fake meaning" },
  action: { en: "Fake action" },
  deadline: { kind: "none" as const },
  consequences: { en: "Fake consequences" },
  respond: { en: "Fake respond" },
  contacts: [{ name: { en: "Fake office" }, url: "https://example.org/contact" }],
  verification: "unverified" as const,
  verified_by: null,
  last_verified: null,
  sources: [{ id: "fake_src", url: "https://example.org/fake", title: "Fake", publisher: "fake_publisher", kind: "organization" as const, language: "en", last_updated: null, fetched: "2026-12-12" }],
};

export const SYNTHETIC_CATALOG: LetterType[] = [
  {
    ...base,
    id: "fake_payment_demand",
    sender: "btl",
    markers: {
      sender_names: ["המוסד לבדיקה לאומית"],
      headings: ["דרישת תשלום בדיקה"],
      supporting: ["חוב בדיקה פתוח"],
      form_numbers: ["BD-901"],
      exclude: ["תזכורת בדיקה"],
    },
  },
  {
    ...base,
    id: "fake_payment_reminder",
    sender: "btl",
    markers: {
      sender_names: ["המוסד לבדיקה לאומית"],
      headings: ["תזכורת בדיקה"],
      supporting: ["חוב בדיקה פתוח"],
    },
  },
  {
    ...base,
    id: "fake_court_claim",
    sender: "courts",
    markers: {
      sender_names: ["בית משפט בדיקה"],
      headings: ["כתב תביעה בדיקה"],
      supporting: ["הזמנה לדיון בדיקה"],
    },
  },
  {
    ...base,
    id: "fake_tax_assessment",
    sender: "municipality",
    markers: {
      sender_names: ["עיריית בדיקה", "עירית בדיקה"],
      headings: ["הודעת שומה בדיקה", "בהודעת שומה בדיקה"],
      form_numbers: ["SH-42"],
      exclude: ["השגה בדיקה התקבלה"],
    },
  },
];
