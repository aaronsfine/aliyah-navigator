// The owner's header rule (2026-12-13): senders and titles count only in a letter's header.
// Letter texts here are fictional (TEST lines, made-up names); the catalog is synthetic.

import { describe, expect, it } from "vitest";
import { splitLetter } from "../../src/letters/header";
import { bestLetter, leadLetter, letterCandidates, matchLetter } from "../../src/letters/match";
import { normalizeLetterText as n } from "../../src/letters/normalize";
import { SYNTHETIC_CATALOG } from "./fixtures/synthetic-catalog";

describe("splitting a letter into header and body", () => {
  it("the top lines end at the first sentence, greeting or subject line", () => {
    const p = splitLetter("TEST\nהמוסד לבדיקה לאומית\nדרישת תשלום בדיקה\nלכבוד פלוני בדיקה\nנמצא כי קיים חוב בדיקה פתוח על שמך.\nדרישת תשלום בדיקה נוספת תישלח.");
    expect(p.header).toBe(n("TEST המוסד לבדיקה לאומית דרישת תשלום בדיקה לכבוד פלוני בדיקה"));
    expect(p.body).toContain(n("נמצא כי קיים חוב"));
    expect(splitLetter("TEST\nשולח בדיקה\nשלום רב\nכותרת בדיקה").header).toBe(n("TEST שולח בדיקה"));
    expect(splitLetter("TEST\nשולח בדיקה\nא.ג.נ.,\nכותרת בדיקה").header).toBe(n("TEST שולח בדיקה"));
  });
  it("the subject line counts in the top lines or right after the greeting, not further down", () => {
    const p = splitLetter("TEST\nשולח בדיקה\nשלום רב,\nהנדון:\nכותרת בדיקה\nגוף המכתב בדיקה.");
    expect(p.header).toBe(n("TEST שולח בדיקה הנדון כותרת בדיקה"));
    expect(p.body).toContain(n("גוף המכתב"));
    const deep = splitLetter("TEST\nשולח בדיקה\nשלום רב,\nבדקנו את חשבונך היטב.\nהנדון: כותרת בדיקה");
    expect(deep.header).toBe(n("TEST שולח בדיקה"));
    // "בנדון זה" (in this matter) is prose; "בנדון:" with a colon is a subject line.
    expect(splitLetter("TEST\nשולח בדיקה\nבנדון זה כותרת בדיקה").titleStarts).not.toContain(n("כותרת בדיקה"));
    expect(splitLetter("TEST\nשולח בדיקה\nבנדון: כותרת בדיקה").titleStarts).toContain(n("כותרת בדיקה"));
  });
  it("a long title line without a period stays in the header; a line of more than 20 words is body", () => {
    const title = "צו בדיקה נכסי החייב הנמצאים בידי צד שלישי על פי סעיפים 7 עד 7ב לפקודת הבדיקה";
    expect(splitLetter(`TEST\nשולח בדיקה\n${title}`).header).toContain(n(title));
    const long = Array.from({ length: 21 }, (_, i) => `מילה${i}`).join(" ");
    expect(splitLetter(`TEST\n${long}\nכותרת בדיקה`).header).toBe("test");
  });
  it("recipient and party lines are in the header but not where a sender is looked for", () => {
    const p = splitLetter("TEST\nשולח בדיקה\nכותרת בדיקה\nאל: עירייה בדיקה (המחזיק)\nהזוכה: עירייה בדיקה");
    expect(p.header).toContain(n("עירייה בדיקה"));
    expect(p.senderArea).toBe(n("TEST שולח בדיקה כותרת בדיקה"));
  });
  it("a paragraph wrapped over lines (OCR, PDF) is body, even with no greeting or period", () => {
    const p = splitLetter("TEST\nשולח בדיקה\nעדכון לחייב\nכותרת בדיקה ארוכה שנשלחה אליך בחודש שעבר\nבוטלה ותישלח הודעה מתוקנת בהמשך החודש");
    expect(p.header).toBe(n("TEST שולח בדיקה עדכון לחייב"));
    // A long letterhead line followed by a catalog title line is not wrapped text.
    const q = splitLetter("TEST\nתאגיד בדיקה והביוב מי בדיקה בעמ\nכותרת בדיקה ארוכה מאוד של הטופס הרשמי\nלכבוד פלוני", ["כותרת בדיקה ארוכה"]);
    expect(q.header).toContain(n("כותרת בדיקה ארוכה מאוד"));
  });
  it("a short recipient line may end in a period; a long one that starts like it is still body", () => {
    expect(splitLetter("TEST\nשולח בדיקה\nלכבוד פלוני בדיקה, רחוב בדיקה, עיר בדיקה.\nכותרת בדיקה").header).toContain(n("כותרת בדיקה"));
    expect(splitLetter("TEST\nשולח בדיקה\nהנתבע קיבל הזמנה ולא הגיש כתב הגנה ולכן ניתן פסק דין בהעדר הגנה.\nכותרת").header).toBe(n("TEST שולח בדיקה"));
  });
  it("text pasted as one long line: the first 15 words and the subject", () => {
    const words = Array.from({ length: 40 }, (_, i) => `מילה${i}`);
    words.splice(25, 0, "הנדון:", "נושא", "בדיקה");
    const p = splitLetter(words.join(" "));
    expect(p.header.split(" ").slice(0, 15)).toEqual(words.slice(0, 15).map(n));
    expect(p.header).toContain(n("הנדון נושא בדיקה"));
    expect(p.body).toContain(n("מילה20"));
  });
});

describe("matching with the header rule", () => {
  const demand = "TEST\nהמוסד לבדיקה לאומית\nטופס BD-901\nהנדון: דרישת תשלום בדיקה\nנמצא כי קיים חוב בדיקה פתוח על שמך.";
  it("a title only in the body makes no match", () => {
    const text = "TEST\nהמוסד לבדיקה לאומית\nמכתב כללי\nבהמשך לדרישת תשלום בדיקה ששלחנו, דרישת תשלום בדיקה בוטלה. טופס BD-901.";
    expect(matchLetter(text, SYNTHETIC_CATALOG)).toEqual([]);
  });
  it("a sender only in the body or on a recipient line gives at most a partial fit", () => {
    const text = "TEST\nשולח אחר בדיקה\nהנדון: דרישת תשלום בדיקה\nהעתק נשלח אל המוסד לבדיקה לאומית לידיעה.";
    expect(matchLetter(text, SYNTHETIC_CATALOG).map((m) => [m.letter.id, m.confidence])).toEqual([["fake_payment_demand", "low"]]);
    const recipient = "TEST\nשולח אחר בדיקה\nאל: המוסד לבדיקה לאומית\nהנדון: דרישת תשלום בדיקה";
    expect(matchLetter(recipient, SYNTHETIC_CATALOG).map((m) => m.confidence)).toEqual(["low"]);
  });
  it("another letter's title in the body lowers a close fit to a fit and is reported", () => {
    const [plain] = matchLetter(demand, SYNTHETIC_CATALOG);
    expect(plain!.confidence).toBe("high");
    const [citing] = matchLetter(`${demand}\nלפני כן נשלח כתב תביעה בדיקה.`, SYNTHETIC_CATALOG);
    expect([citing!.letter.id, citing!.confidence, citing!.found.citesOther]).toEqual(["fake_payment_demand", "medium", ["כתב תביעה בדיקה"]]);
    expect(bestLetter(matchLetter(`${demand}\nלפני כן נשלח כתב תביעה בדיקה.`, SYNTHETIC_CATALOG))?.letter.id).toBe("fake_payment_demand");
  });
  it("an excluded phrase in the header rules the entry out; in the body it only makes the match weak", () => {
    const withExclude = { ...SYNTHETIC_CATALOG[0]!, id: "fake_excl", markers: { ...SYNTHETIC_CATALOG[0]!.markers, exclude: ["מילה אסורה"] } };
    expect(matchLetter(`${demand}\nמילה אסורה בגוף המכתב.`, [withExclude]).map((m) => m.confidence)).toEqual(["low"]);
    expect(matchLetter(demand.replace("הנדון: דרישת", "הנדון: מילה אסורה - דרישת"), [withExclude])).toEqual([]);
  });
  it("leads only with a good fit; a possible fit is listed without a lead", () => {
    const ms = matchLetter(demand, SYNTHETIC_CATALOG);
    const best = bestLetter(ms);
    expect(leadLetter(ms)).toBe(best?.confidence === "high" ? best : null);
    const medium = ms.map((m) => ({ ...m, confidence: "medium" as const }));
    expect(leadLetter(medium)).toBeNull();
  });
  it("a title counts only where a title starts, not mid-sentence", () => {
    expect(splitLetter("TEST\nשולח בדיקה\nהודעה על כותרת בדיקה").titleStarts).toContain(n("הודעה על כותרת בדיקה"));
    expect(splitLetter("TEST\nשולח בדיקה - כותרת בדיקה").titleStarts).toContain(n("כותרת בדיקה"));
    // "אל תשלם" (don't pay) is not a recipient line; "אל: פלוני" is.
    expect(splitLetter("TEST\nשולח בדיקה\nאל תשלם את כותרת בדיקה").senderArea).toContain(n("אל תשלם"));
    expect(splitLetter("TEST\nשולח בדיקה\nאל: פלוני").senderArea).not.toContain(n("פלוני"));
    // "אל עיריית ..." addresses the city: not the sender.
    expect(splitLetter("TEST\nשולח בדיקה\nאל עיריית בדיקה").senderArea).not.toContain(n("עיריית"));
    // A part that refers back to a letter cites it; a party line's first part is the party.
    expect(splitLetter("TEST\nשולח בדיקה\nהנדון: כותרת בדיקה ששלחנו בעבר").titleStarts).not.toContain(n("כותרת בדיקה ששלחנו בעבר"));
    expect(splitLetter("TEST\nשולח בדיקה\nהעתק: כותרת בדיקה").titleStarts).toContain(n("כותרת בדיקה"));
  });
  it("offers at most 3 candidates", () => {
    const twins = [1, 2, 3, 4].map((i) => ({ ...SYNTHETIC_CATALOG[0]!, id: `fake_twin_${i}` }));
    const ms = matchLetter(demand, [...SYNTHETIC_CATALOG, ...twins]);
    expect(ms.length).toBeGreaterThan(3);
    expect(letterCandidates(ms)).toHaveLength(3);
    expect(bestLetter(ms)).toBeNull();
  });
});
