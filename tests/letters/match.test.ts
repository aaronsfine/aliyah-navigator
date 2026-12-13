// The letter matcher against synthetic letters (L-test). Fixtures are fictional; see
// tests/letters/fixtures/. Real catalog entries (content/letters) need at least one fixture each.

import { describe, expect, it } from "vitest";
import { join } from "node:path";
import { readdirSync, readFileSync } from "node:fs";
import { bestLetter, matchLetter } from "../../src/letters/match";
import { validateLetters } from "../../src/letters/validate";
import { loadLetters } from "../../scripts/lib/load-content";
import { SYNTHETIC_CATALOG } from "./fixtures/synthetic-catalog";
import { LETTER_FIXTURES } from "./fixtures/letters";

const real = validateLetters(loadLetters(join(__dirname, "../../content")).files).letters;
const catalogOf = (c: "synthetic" | "real") => (c === "synthetic" ? SYNTHETIC_CATALOG : real);

describe("synthetic fixtures", () => {
  it("are clearly fictional: TEST in the header, no ID number in a real format", () => {
    for (const f of LETTER_FIXTURES) {
      if (!f.text) continue;
      expect(f.text.split("\n")[0], f.name).toContain("TEST");
      // A real Israeli ID is 9 digits (or fewer, padded); fixtures never hold a run of 5+ digits.
      expect(f.text, f.name).not.toMatch(/\d{5,}/);
    }
  });

  it("are never imported by the app (src/ and web/)", () => {
    const files = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : /\.(ts|js|html)$/.test(e.name) ? [join(dir, e.name)] : []));
    const app = [...files(join(__dirname, "../../src")), ...files(join(__dirname, "../../web")), join(__dirname, "../../vite.config.ts")];
    for (const f of app) expect(readFileSync(f, "utf8"), f).not.toMatch(/(from\s+|import\s*\(\s*|import\s+)["'][^"']*tests\//);
  });

  it("the synthetic catalog passes the validator", () => {
    const r = validateLetters(SYNTHETIC_CATALOG.map((data) => ({ file: `letters/${data.id}.yaml`, data })));
    expect(r.errors).toEqual([]);
  });
});

describe("matching letters", () => {
  for (const f of LETTER_FIXTURES) {
    it(`${f.expect ? "matches exactly one entry" : "matches no entry with confidence"}: ${f.name}`, () => {
      const matches = matchLetter(f.text, catalogOf(f.catalog));
      const confident = matches.filter((m) => m.confidence !== "low");
      if (f.expect) {
        // The expected entry wins; any other entry that fits (listed in alsoFits) fits less well, and
        // the app lists it under "Not this letter?".
        expect(confident.map((m) => m.letter.id).sort()).toEqual([f.expect, ...(f.alsoFits ?? [])].sort());
        expect(bestLetter(matches)?.letter.id).toBe(f.expect);
      } else {
        expect(confident.map((m) => m.letter.id).sort()).toEqual([...(f.candidates ?? [])].sort());
        expect(bestLetter(matches)).toBeNull();
      }
    });
  }

  it("reports what it found and how sure it is", () => {
    const [m] = matchLetter(LETTER_FIXTURES[0]!.text, SYNTHETIC_CATALOG);
    expect(m!.confidence).toBe("high");
    expect(m!.found.formNumbers).toEqual(["BD-901"]);
    expect(m!.found.senderNames).toEqual(["המוסד לבדיקה לאומית"]);
    const low = matchLetter("TEST\nהנדון: דרישת תשלום בדיקה", SYNTHETIC_CATALOG);
    expect(low.map((x) => [x.letter.id, x.confidence])).toEqual([["fake_payment_demand", "low"]]);
  });

  it("accepts a medium match (sender and heading only)", () => {
    const f = LETTER_FIXTURES.find((x) => x.name.includes("medium confidence"))!;
    const best = bestLetter(matchLetter(f.text, SYNTHETIC_CATALOG));
    expect([best?.letter.id, best?.confidence]).toEqual(["fake_court_claim", "medium"]);
  });

  it("picks the stronger of two entries that both match", () => {
    // A fake relative of the demand with the same sender and heading but no other markers.
    const relative = { ...SYNTHETIC_CATALOG[0]!, id: "fake_demand_relative", markers: { sender_names: ["המוסד לבדיקה לאומית"], headings: ["דרישת תשלום בדיקה"] } };
    const matches = matchLetter(LETTER_FIXTURES[0]!.text, [...SYNTHETIC_CATALOG, relative]);
    expect(matches.map((m) => [m.letter.id, m.confidence])).toEqual([["fake_payment_demand", "high"], ["fake_demand_relative", "medium"]]);
    expect(bestLetter(matches)?.letter.id).toBe("fake_payment_demand");
  });

  it("ranks a medium match above a low one however many headings the low one has", () => {
    const many = { ...SYNTHETIC_CATALOG[2]!, id: "fake_many_headings", markers: { sender_names: ["שולח אחר בדיקה"], headings: ["כתב תביעה בדיקה", "בית משפט בדיקה", "נתבע", "פלוני בדיקה", "TEST"] } };
    const text = LETTER_FIXTURES.find((x) => x.name.includes("medium confidence"))!.text;
    const matches = matchLetter(text, [...SYNTHETIC_CATALOG, many]);
    expect(matches[0]!.letter.id).toBe("fake_court_claim");
  });

  it("never matches an entry whose topic words are all missing", () => {
    const withTopic = { ...SYNTHETIC_CATALOG[2]!, id: "fake_topic_claim", markers: { ...SYNTHETIC_CATALOG[2]!.markers, topic: ["נושא בדיקה"] } };
    const text = LETTER_FIXTURES.find((f) => f.expect === "fake_court_claim")!.text;
    expect(matchLetter(text, [withTopic])).toEqual([]);
    expect(matchLetter(`${text}\nנושא בדיקה`, [withTopic]).map((m) => m.letter.id)).toEqual(["fake_topic_claim"]);
  });

  it("gives no single answer when two entries tie", () => {
    const twin = { ...SYNTHETIC_CATALOG[2]!, id: "fake_court_claim_twin" };
    const text = LETTER_FIXTURES.find((f) => f.expect === "fake_court_claim")!.text;
    expect(bestLetter(matchLetter(text, [...SYNTHETIC_CATALOG, twin]))).toBeNull();
  });
});

describe("the real catalog", () => {
  it("has a fixture letter for every entry, matching exactly that entry", () => {
    const covered = new Set(LETTER_FIXTURES.filter((f) => f.catalog === "real").map((f) => f.expect));
    expect(real.filter((l) => !covered.has(l.id)).map((l) => l.id)).toEqual([]);
  });

  it("never matches a synthetic letter (the fixtures are not real letters)", () => {
    for (const f of LETTER_FIXTURES.filter((x) => x.catalog === "synthetic")) {
      expect(matchLetter(f.text, real).filter((m) => m.confidence !== "low"), f.name).toEqual([]);
    }
  });
});
