// The letter catalog's schema and validator (L0). Synthetic letters only: every id, phrase and
// source here is made up for the test (ids start with "fake_", URLs are example.org).

import { describe, expect, it } from "vitest";
import { validateLetters } from "../../src/letters/validate";
import { containsPhrase, normalizeLetterText } from "../../src/letters/normalize";
import { LETTER_FACTS } from "../../src/letters/validate";
import letterSchema from "../../schema/letter.schema.json";

const source = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  url: `https://example.org/${id}`,
  title: "Fake page",
  publisher: "fake_publisher",
  kind: "organization",
  language: "en",
  last_updated: null,
  fetched: "2026-12-12",
  ...over,
});

const letter = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  sender: "btl",
  title: { en: "Fake letter" },
  hebrew_title: "מכתב בדיקה",
  priority_score: 5,
  markers: { sender_names: ["שולח בדיקה"], headings: ["כותרת בדיקה"] },
  meaning: { en: "M" },
  action: { en: "A" },
  deadline: { kind: "none" },
  consequences: { en: "C" },
  respond: { en: "R" },
  contacts: [{ name: { en: "Fake office" }, url: "https://example.org/contact" }],
  verification: "unverified",
  verified_by: null,
  last_verified: null,
  sources: [source("fake_src")],
  ...over,
});
const run = (...items: Record<string, unknown>[]) => validateLetters(items.map((data) => ({ file: `letters/${data.id}.yaml`, data })));
const messages = (r: ReturnType<typeof run>) => r.errors.map((e) => e.message);

describe("letter schema and validator", () => {
  it("accepts a minimal unverified letter, with warnings only", () => {
    const r = run(letter("fake_one"));
    expect(messages(r)).toEqual([]);
    expect(r.warnings.map((w) => w.message).join("\n")).toMatch(/unverified/);
    expect(r.letters).toHaveLength(1);
  });

  it("needs a sender name and a heading in Hebrew", () => {
    expect(messages(run(letter("fake_one", { markers: { sender_names: [], headings: ["כותרת"] } }))).join()).toMatch(/sender_names/);
    expect(messages(run(letter("fake_one", { markers: { sender_names: ["שולח"], headings: ["English only"] } }))).join()).toMatch(/headings/);
  });

  it("rejects an unknown sender and a file name that differs from the id", () => {
    expect(messages(run(letter("fake_one", { sender: "fake_sender" }))).join()).toMatch(/sender/);
    const r = validateLetters([{ file: "letters/other.yaml", data: letter("fake_one") }]);
    expect(messages(r).join()).toMatch(/file name must match/);
  });

  it("needs days, what they count from, hard and text for a days deadline, and the text must give the days", () => {
    expect(messages(run(letter("fake_one", { deadline: { kind: "days", days: 30 } }))).join()).toMatch(/required/);
    const bad = { kind: "days", days: 30, counts_from: "letter_date", hard: true, text: { en: "Within a month of the letter" } };
    expect(messages(run(letter("fake_one", { deadline: bad }))).join()).toMatch(/does not mention the 30 days/);
    expect(messages(run(letter("fake_one", { deadline: { ...bad, text: { en: "Within 30 days of the letter's date" } } })))).toEqual([]);
    expect(messages(run(letter("fake_one", { deadline: { kind: "none", days: 3 } }))).length).toBeGreaterThan(0);
  });

  it("accepts on_letter (the letter gives its own date) without days, and rejects days with it", () => {
    expect(messages(run(letter("fake_one", { deadline: { kind: "on_letter", text: { en: "Go on the date printed on the order." } } })))).toEqual([]);
    expect(messages(run(letter("fake_one", { deadline: { kind: "on_letter", days: 3 } }))).length).toBeGreaterThan(0);
  });

  it("rejects a TODO in text the reader sees", () => {
    expect(messages(run(letter("fake_one", { action: { en: "TODO: what to do" } }))).join()).toMatch(/action.en contains a TODO/);
    expect(messages(run(letter("fake_one", { contacts: [{ name: { en: "TODO: office" } }] }))).join()).toMatch(/contacts\[0\]\.name.en contains a TODO/);
  });

  it("checks fact_sources and notes against the facts and sources", () => {
    const r = run(letter("fake_one", { fact_sources: { meaning: ["fake_src"], weather: ["fake_src"], action: ["fake_missing"] } }));
    expect(messages(r).join("\n")).toMatch(/unknown fact "weather"/);
    expect(messages(r).join("\n")).toMatch(/unknown source "fake_missing"/);
  });

  it("keeps the schema's note facts the same as LETTER_FACTS", () => {
    expect(letterSchema.definitions.letterNote.properties.fact.enum).toEqual([...LETTER_FACTS]);
  });

  it("rejects an exclude phrase found inside a required heading, and a translation with other days", () => {
    expect(messages(run(letter("fake_one", { markers: { sender_names: ["שולח"], headings: ["הודעת חוב"], exclude: ["חוב"] } }))).join()).toMatch(/could never match/);
    const d = { kind: "days", days: 30, counts_from: "letter_date", hard: false, text: { en: "Within 30 days", he: "תוך 45 ימים" } };
    expect(messages(run(letter("fake_one", { deadline: d }))).join()).toMatch(/deadline.text.he does not mention/);
  });

  it("rejects an exclude phrase found inside a topic word", () => {
    expect(messages(run(letter("fake_one", { markers: { sender_names: ["שולח"], headings: ["כותרת"], topic: ["נושא בדיקה"], exclude: ["בדיקה"] } }))).join()).toMatch(/could never match/);
  });

  it("rejects a phrase that is both required and excluded, and duplicate ids", () => {
    expect(messages(run(letter("fake_one", { markers: { sender_names: ["שולח"], headings: ["כותרת"], exclude: ["כּוֹתֶרֶת"] } }))).join()).toMatch(/contains the excluded/);
    expect(messages(run(letter("fake_one"), letter("fake_one"))).join()).toMatch(/duplicate id/);
  });

  it("holds source_checked letters to the sourcing rules", () => {
    const r = run(letter("fake_one", { verification: "source_checked", fact_sources: { meaning: ["fake_src"] } }));
    const m = messages(r).join("\n");
    expect(m).toMatch(/markers need an official or law source/);
    expect(m).toMatch(/fact "action" has no usable fact_sources/);
  });

  it("errors on a dead source link", () => {
    const r = validateLetters([{ file: "letters/fake_one.yaml", data: letter("fake_one") }], { deadUrls: new Set(["https://example.org/fake_src"]) });
    expect(messages(r).join()).toMatch(/dead page/);
  });
});

describe("source_checked letters", () => {
  // Synthetic sources: a law text, a Hebrew official page, a Hebrew Kol Zchut page and an organization.
  const law = source("fake_law", { publisher: "fake_knesset", kind: "law", language: "he" });
  const gov = source("fake_gov", { publisher: "fake_ministry", kind: "official", language: "he" });
  const kz = source("fake_kz", { publisher: "kol_zchut", kind: "kol_zchut", language: "he" });
  const org = source("fake_org", { publisher: "fake_org", kind: "organization", language: "en" });
  const all = ["fake_gov", "fake_kz"];
  const FS: Record<string, string[]> = {
    sender: ["fake_kz"], title: ["fake_kz"], hebrew_title: ["fake_kz"], markers: ["fake_gov"], meaning: ["fake_kz"], action: ["fake_kz"],
    deadline: ["fake_law", "fake_kz"], consequences: all, respond: all, contacts: all,
  };
  const good = (over: Record<string, unknown> = {}) =>
    letter("fake_one", {
      verification: "source_checked",
      sources: [law, gov, kz, org],
      deadline: { kind: "days", days: 30, counts_from: "letter_date", hard: true, text: { en: "Within 30 days" } },
      fact_sources: FS,
      ...over,
    });

  it("accepts a letter that meets every rule", () => {
    expect(messages(run(good()))).toEqual([]);
  });

  it("needs a soft-fact source (not one English organization page) for soft facts", () => {
    const r = run(good({ fact_sources: { ...FS, meaning: ["fake_org"] } }));
    expect(messages(r).join("\n")).toMatch(/"meaning" needs sources from 2\+ different publishers/);
  });

  it("needs two publishers for a hard fact, including \"no deadline\"", () => {
    const fs = { ...FS, consequences: ["fake_gov"] };
    expect(messages(run(good({ fact_sources: fs }))).join("\n")).toMatch(/"consequences" needs sources from 2\+/);
    const none = good({ deadline: { kind: "none" }, fact_sources: { ...FS, deadline: ["fake_kz"] } });
    expect(messages(run(none)).join("\n")).toMatch(/"deadline" needs sources from 2\+/);
  });

  it("needs law text when the deadline is set by law, and an official source for the markers", () => {
    const fs = { ...FS, deadline: ["fake_gov", "fake_kz"], markers: ["fake_kz"] };
    const m = messages(run(good({ fact_sources: fs }))).join("\n");
    expect(m).toMatch(/deadline.hard is true/);
    expect(m).toMatch(/markers need an official or law source/);
  });

  it("does not count an old archive copy as a publisher", () => {
    const old = source("fake_arch", { url: "https://web.archive.org/web/2020/https://example.org/x", archived_from: "https://example.org/x", last_updated: "2020-01-01", publisher: "fake_other", kind: "official", language: "he" });
    const r = run(good({ sources: [law, gov, kz, org, old], fact_sources: { ...FS, respond: ["fake_kz", "fake_arch"] } }));
    expect(messages(r).join("\n")).toMatch(/"respond" needs sources from 2\+/);
  });

  it("checks resolved notes against their rule", () => {
    const note = (over: Record<string, unknown>) => ({ fact: "deadline", issue: "x", resolved: true, values: [{ value: "30", source: "fake_gov" }, { value: "45", source: "fake_kz" }], ...over });
    expect(messages(run(good({ notes_for_review: [note({ rule: "newer_wins", shown_in: "deadline" })] }))).join()).toMatch(/newer_wins cannot settle a deadline/);
    expect(messages(run(good({ notes_for_review: [note({ rule: "law_wins", shown_in: "deadline" })] }))).join()).toMatch(/must be law text/);
    expect(messages(run(good({ notes_for_review: [note({ rule: "law_wins", shown_in: "summary" })] }))).join()).toMatch(/shown_in/);
    expect(messages(run(good({ notes_for_review: [note({ rule: "law_wins", shown_in: "deadline", values: [{ value: "30", source: "fake_law" }, { value: "45", source: "fake_kz" }] })] })))).toEqual([]);
  });

  it("keeps verified_by and last_verified for the owner's human_verified", () => {
    expect(messages(run(good({ verified_by: "someone" }))).join()).toMatch(/only for human_verified/);
    expect(messages(run(letter("fake_one", { verification: "human_verified", verified_by: "fake owner" }))).join()).toMatch(/requires last_verified/);
  });
});

describe("TODO in any reader-visible language", () => {
  it("rejects a TODO in a translation, the Hebrew title or a marker", () => {
    expect(messages(run(letter("fake_one", { title: { en: "Fake", he: "TODO" } }))).join()).toMatch(/title.he contains a TODO/);
    expect(messages(run(letter("fake_one", { hebrew_title: "TODO מכתב" }))).join()).toMatch(/hebrew_title contains a TODO/);
  });

  it("matches the deadline's days as a whole number", () => {
    const d = { kind: "days", days: 30, counts_from: "letter_date", hard: false, text: { en: "Within 300 days" } };
    expect(messages(run(letter("fake_one", { deadline: d }))).join()).toMatch(/does not mention the 30 days/);
  });
});

describe("normalizing letter text", () => {
  it("drops niqqud, punctuation and final-letter forms, and matches whole words", () => {
    expect(normalizeLetterText("שָׁלוֹם, עוֹלִים!")).toBe("שלומ עולימ");
    expect(normalizeLetterText('דו"ח')).toBe("דוח");
    const t = normalizeLetterText("הודעה: דרישת תשלום מס' 12");
    expect(containsPhrase(t, "דרישת תשלום")).toBe(true);
    expect(containsPhrase(t, "תשלו")).toBe(false);
  });

  it("splits words at a maqaf, and never adds a prefix (markers list prefixed forms)", () => {
    expect(normalizeLetterText("בית־משפט")).toBe("בית משפט");
    const t = normalizeLetterText("מכתב תביעה ומחשבון");
    expect(containsPhrase(t, "כתב תביעה")).toBe(false);
    expect(containsPhrase(t, "חשבון")).toBe(false);
    expect(containsPhrase(normalizeLetterText("בהודעה על חוב"), "בהודעה")).toBe(true);
  });
});
