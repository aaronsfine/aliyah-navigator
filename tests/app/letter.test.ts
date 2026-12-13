// L-app: the "Explain a letter" screen, saved letters and the deadline arithmetic.
// Letter texts here are fictional (TEST lines, made-up names); the catalog is the real one.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadContent, loadLetters } from "../../scripts/lib/load-content";
import { NEW_SESSION, renderLetter, renderLetterType, savedDue, savedLettersSection } from "../../src/app/letter";
import { renderChecklist } from "../../src/app/render";
import { addLetter, emptyState, MAX_LETTERS, newLetterKey, parseState, removeLetter, serializeState, setLetterDone, STATE_VERSION } from "../../src/app/state";
import type { ContentDocument, Question, Task } from "../../src/content/types";
import { isIsoDate, letterDueDate } from "../../src/letters/deadline";
import { validateLetters } from "../../src/letters/validate";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const letters = validateLetters(loadLetters(join(root, "content")).files).letters;
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
  letters,
};
const TODAY = "2026-12-09";
const byId = (id: string) => letters.find((l) => l.id === id)!;

// A fictional arnona bill (no real names or numbers).
const BILL = "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהודעת תשלום ארנונה כללית\nלכבוד פלונית בדיקה";

describe("letter deadlines", () => {
  it("counts the starting day as day 1 (never later than the real deadline)", () => {
    const bill = byId("arnona_bill");
    expect(bill.deadline).toMatchObject({ kind: "days", days: 90 });
    expect(letterDueDate(bill, "2026-12-01")).toBe("2027-02-28");
    expect(letterDueDate(byId("water_bill"), "2026-12-01")).toBeNull(); // unknown: no arithmetic
  });
  it("accepts only real dates", () => {
    for (const ok of ["2026-02-28", "2028-02-29"]) expect(isIsoDate(ok)).toBe(true);
    for (const bad of ["2026-02-30", "2026-2-1", "yesterday", "", null, 20261201]) expect(isIsoDate(bad)).toBe(false);
  });
  it("a saved letter's due date comes from the confirmed date, or the date typed from the letter", () => {
    expect(savedDue(byId("arnona_bill"), { key: "l1", letter: "arnona_bill", from: "2026-12-01", due: null, done: null })).toBe("2027-02-28");
    expect(savedDue(byId("idf_tzav_rishon"), { key: "l2", letter: "idf_tzav_rishon", from: null, due: "2027-01-10", done: null })).toBe("2027-01-10");
  });
});

describe("saved letters in the stored state", () => {
  it("keeps only the type and dates, and survives a round trip", () => {
    let s = { ...emptyState(), finished: true };
    const key = newLetterKey(s, TODAY);
    s = addLetter(s, { key, letter: "arnona_bill", from: "2026-12-01", due: null, done: null });
    expect(newLetterKey(s, TODAY)).not.toBe(key);
    s = setLetterDone(s, key, TODAY);
    expect(parseState(serializeState(s), repo, TODAY).letters).toEqual([{ key, letter: "arnona_bill", from: "2026-12-01", due: null, done: TODAY }]);
    expect(removeLetter(s, key).letters).toEqual([]);
  });
  it("drops unknown types, bad dates, bad or repeated keys, and any extra fields", () => {
    const raw = JSON.stringify({
      version: STATE_VERSION, answers: {}, completed: {}, review: {}, currentQuestion: null, finished: true,
      letters: [
        { key: "a1", letter: "no_such_letter", from: null, due: null, done: null },
        { key: "a2", letter: "arnona_bill", from: "2026-13-01", due: "soon", done: "x", text: "secret letter text" },
        { key: "a2", letter: "water_bill", from: null, due: null, done: null },
        { key: "<b>", letter: "water_bill", from: null, due: null, done: null },
        "nonsense",
      ],
    });
    expect(parseState(raw, repo, TODAY).letters).toEqual([{ key: "a2", letter: "arnona_bill", from: null, due: null, done: null }]);
  });
  it("keeps at most the last MAX_LETTERS, and states saved before letters existed still load", () => {
    const many = Array.from({ length: MAX_LETTERS + 5 }, (_, i) => ({ key: `k${i}`, letter: "water_bill", from: null, due: null, done: null }));
    const raw = JSON.stringify({ version: STATE_VERSION, answers: {}, completed: {}, review: {}, currentQuestion: null, finished: true, letters: many });
    const kept = parseState(raw, repo, TODAY).letters!;
    expect(kept).toHaveLength(MAX_LETTERS);
    expect(kept[0]!.key).toBe("k5");
    const old = JSON.stringify({ version: STATE_VERSION, answers: {}, completed: {}, review: {}, currentQuestion: null, finished: true });
    expect(parseState(old, repo, TODAY).letters).toEqual([]);
  });
});

describe("the letter screen", () => {
  const state = { ...emptyState(), finished: true };
  it("before anything is pasted: the form and the privacy line, no result", () => {
    const out = renderLetter(letters, state, TODAY, NEW_SESSION()).value;
    expect(out).toContain("Your letter stays on this device");
    expect(out).toContain('id="letter-photo"');
    expect(out).not.toContain("letter-result");
  });
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/'/g, "&#39;");
  it("a recognized letter: candidates first (This looks like ...), no explanation or deadline until the reader picks", () => {
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text: BILL, explained: true }).value;
    expect(out).toContain(`This looks like: ${esc(byId("arnona_bill").title.en)}`);
    expect(out).toContain('id="letter-candidates-title"');
    expect(out).toContain("What we found in your letter");
    expect(out).toMatch(/Good fit|Possible fit/);
    expect(out).toContain('data-action="letter-choose" data-id="arnona_bill"');
    expect(out).not.toContain('id="letter-card-title"');
    expect(out).not.toContain('name="from"');
    expect(out).toContain("None of these");
    expect(out).toContain("Choose the type yourself");
  });
  it("the reader picks a type: the catalog explanation, what fit, and the deadline form", () => {
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text: BILL, explained: true, chosen: "arnona_bill" }).value;
    expect(out).toContain('id="letter-card-title"');
    expect(out).toContain("You chose this type");
    expect(out).toContain("What we found in your letter");
    expect(out).toContain('name="from"');
    expect(out).toContain(`max="${TODAY}"`);
    expect(out).toContain("Not this letter?");
  });
  it("two types that fit equally well: no lead, both offered, at most 3 candidates", () => {
    // Both titles in the header: a bill and an objection answer.
    const text = "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהודעת תשלום - תשובה להשגה\nארנונה כללית. ועדת הערר.";
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text, explained: true }).value;
    expect(out).not.toContain('id="letter-card-title"');
    expect(out).toContain("It could be one of these");
    expect(out).toContain('data-id="arnona_bill"');
    expect(out).toContain('data-id="arnona_objection_answer"');
    expect(out.match(/class="candidate[ "]/g)!.length).toBeLessThanOrEqual(3);
  });
  it("a title only in the body is not offered (owner's header rule)", () => {
    const text = "TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהנדון: בקשתך\nשלום רב,\nבהמשך להודעת תשלום ארנונה כללית ששלחנו, הודעת תשלום ארנונה כללית מצורפת.";
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text, explained: true }).value;
    expect(out).not.toContain('data-id="arnona_bill" aria-label');
    expect(out).toContain("We couldn&#39;t tell which letter this is");
  });
  it("nothing matches: says so, guesses nothing, and points to the sender found in the text", () => {
    const text = "TEST - מכתב בדיקה, לא אמיתי\nהמוסד לביטוח לאומי\nמכתב כללי על נושא אחר";
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text, explained: true }).value;
    expect(out).toContain("We couldn&#39;t tell which letter this is");
    expect(out).toContain("We won't guess");
    expect(out).toContain("Bituach Leumi");
    expect(out).not.toContain('id="letter-card-title"');
  });
  it("None of these: the honest card even when a type matched", () => {
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text: BILL, explained: true, chosen: "none" }).value;
    expect(out).toContain("This letter isn&#39;t one we know yet");
  });
  it("the pasted text is escaped, never markup", () => {
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text: "</textarea><script>alert(1)</script>", explained: true }).value;
    expect(out).not.toContain("<script>");
    expect(out).toContain("&lt;/textarea&gt;");
  });
  it("the Added line shows only on the type that was added, and takes focus", () => {
    const s = addLetter(state, { key: "l1", letter: "arnona_bill", from: "2026-12-01", due: null, done: null });
    const session = { ...NEW_SESSION(), added: "l1" };
    expect(renderLetterType(letters, s, TODAY, "arnona_bill", session).value).toMatch(/class="added" role="status" tabindex="-1"/);
    const other = renderLetterType(letters, s, TODAY, "water_bill", session).value;
    expect(other).not.toContain('class="added"');
    expect(other).toContain('id="letter-add-water_bill"');
  });
  it("an empty box asks for the text instead of saying the letter is unknown", () => {
    const out = renderLetter(letters, state, TODAY, { ...NEW_SESSION(), text: "  ", explained: true }).value;
    expect(out).toContain("Paste the letter");
    expect(out).not.toContain("guess");
  });
  it("before the questions are answered: explanations, but no Add (the checklist doesn't exist yet)", () => {
    const out = renderLetter(letters, emptyState(), TODAY, { ...NEW_SESSION(), text: BILL, explained: true, chosen: "arnona_bill" }).value;
    expect(out).toContain('id="letter-card-title"');
    expect(out).not.toContain('class="letter-add');
    expect(out).toContain("first answer the questions");
    expect(out).toContain(">Back</a>");
  });
  it("letter cards don't point to Source notes they don't have", () => {
    const out = renderLetterType(letters, state, TODAY, "arnona_bill", NEW_SESSION()).value;
    expect(out).not.toContain("Source notes");
  });
  it("an unknown type in the address gives a plain message", () => {
    expect(renderLetterType(letters, state, TODAY, "no_such_letter", NEW_SESSION()).value).toContain("We don't know this letter type");
  });
});

describe("saved letters on the checklist", () => {
  it("with the letters flag off (no catalog), saved letters are not shown", () => {
    const s = addLetter({ ...emptyState(), finished: true }, { key: "l1", letter: "arnona_bill", from: null, due: null, done: null });
    expect(savedLettersSection([], s, TODAY)).toBeNull();
  });
  it("shows each with its due date, open ones first, and a passed date as passed", () => {
    let s = { ...emptyState(), finished: true };
    s = addLetter(s, { key: "l1", letter: "water_bill", from: null, due: null, done: "2026-12-01" });
    s = addLetter(s, { key: "l2", letter: "arnona_bill", from: "2026-09-01", due: null, done: null });
    const out = savedLettersSection(letters, s, TODAY)!.value;
    expect(out.indexOf("data-key=\"l2\"")).toBeLessThan(out.indexOf("data-key=\"l1\""));
    expect(out).toContain("this date has passed");
    expect(out).toContain("No date saved");
    expect(savedLettersSection(letters, emptyState(), TODAY)).toBeNull();
  });
  it("appears on the full list", () => {
    const s = addLetter({ ...emptyState(), finished: true, answers: { aliyah_basis: "oleh", arrival_date: "2026-09-01" } }, { key: "l1", letter: "arnona_bill", from: "2026-12-01", due: null, done: null });
    expect(renderChecklist(repo, s, TODAY).value).toContain("Letters you're dealing with");
  });
});

describe("nothing leaves the device", () => {
  it("the OCR module loads its worker, engine and Hebrew model from this site only", () => {
    const ocr = readFileSync(join(root, "web/ocr.ts"), "utf8");
    expect(ocr).toContain("workerBlobURL: false");
    expect(ocr).toContain('cacheMethod: "none"');
    for (const key of ["workerPath", "corePath", "langPath"]) expect(ocr).toMatch(new RegExp(`${key}: \`\\$\\{base\\}`));
    expect(ocr).not.toMatch(/https?:\/\//);
  });
  it("the letter code makes no network requests", () => {
    for (const f of ["src/app/letter.ts", "web/ocr.ts", "src/letters/match.ts", "src/letters/deadline.ts"]) {
      expect(readFileSync(join(root, f), "utf8")).not.toMatch(/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
    }
  });
});
