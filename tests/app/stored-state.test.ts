// Audit 2026-12-23, #1, #6, #7 and #9: stored answers survive bad dates, unreadable data and a second tab.
// All answers here are synthetic.

import { describe, expect, it } from "vitest";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Question, Task } from "../../src/content/types";
import { validateAnswers } from "../../src/content/answers";
import { dateInPeriod } from "../../src/engine/dates";
import { readAnswer } from "../../src/app/questions";
import { emptyState, parseState, readState, serializeState, STORAGE_KEY, type AppState } from "../../src/app/state";
import { createStore, type StorageLike } from "../../src/app/store";
import { renderQuestion, UNREADABLE_BANNER } from "../../src/app/render";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const TODAY = "2026-12-23";
const arrivalQ = repo.questions.find((q) => q.id === "arrival_date")!;
const stateOf = (answers: Record<string, unknown>, more: Partial<AppState> = {}): AppState =>
  ({ ...emptyState(), answers, finished: true, ...more }) as AppState;

const memory = (initial?: string): StorageLike & { value: () => string | null } => {
  const m = new Map<string, string>(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k), value: () => m.get(STORAGE_KEY) ?? null };
};

describe("a mistyped year in a date answer (#1)", () => {
  const form = (v: string) => ({ get: (n: string) => (n === "v" ? v : null), getAll: () => [] });
  it("a two-digit year is not a date at all", () => {
    expect(readAnswer(arrivalQ, form("0026-05-01"), TODAY).ok).toBe(false);
  });
  it.each(["0206-05-01", "1206-05-01", "9999-12-31", "2206-05-01"])("%s is refused with a year range", (v) => {
    const r = readAnswer(arrivalQ, form(v), TODAY);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.message).toMatch(/year between \d{4} and \d{4}/);
    expect(validateAnswers(repo.questions, { arrival_date: v }, { today: TODAY })).toHaveLength(1);
  });
  it.each(["1960-05-01", "2026-05-01", "2030-01-01"])("%s is accepted", (v) => {
    expect(readAnswer(arrivalQ, form(v), TODAY)).toEqual({ ok: true, value: v });
  });
  it("the date field has a range", () => {
    expect(renderQuestion(repo, emptyState(), TODAY, arrivalQ).value).toMatch(/type="date"[^>]*min="\d{4}-01-01"[^>]*max="\d{4}-12-31"/);
  });
  it("a bad date already stored loses only that answer", () => {
    const s = parseState(serializeState(stateOf({ arrival_date: "0206-05-01", aliyah_basis: "oleh", birth_year: 1985 }, { completed: { banking_open_account: "2026-12-01" } })), repo, TODAY);
    expect(s.answers).toEqual({ aliyah_basis: "oleh", birth_year: 1985 });
    expect(s.completed).toEqual({ banking_open_account: "2026-12-01" });
    expect(s.finished).toBe(true);
  });
  it("calendar dates keep four-digit years", () => {
    expect(dateInPeriod("0206-05-01", "12-31")).toBe("0206-12-31");
  });
});

describe("saved data that can't be read is never overwritten (#1)", () => {
  const broken: [string, string][] = [
    ["not JSON", "{oops"],
    ["another version", JSON.stringify({ version: 99, answers: { aliyah_basis: "oleh" } })],
    ["not an object", "[1]"],
  ];
  it.each(broken)("%s: reported, kept, and saving waits for the reader", (_, raw) => {
    expect(readState(raw, repo, TODAY).readable).toBe(false);
    const storage = memory(raw);
    const store = createStore(storage, repo);
    expect(store.load(TODAY)).toEqual(emptyState());
    expect(store.unreadable()).toBe(true);
    store.save(stateOf({ aliyah_basis: "oleh" }));
    expect(storage.value()).toBe(raw);
    store.replace(stateOf({ aliyah_basis: "oleh" }));
    expect(store.unreadable()).toBe(false);
    expect(JSON.parse(storage.value()!).answers).toEqual({ aliyah_basis: "oleh" });
  });
  it("an unexpected error while reading is treated the same way", () => {
    const raw = serializeState(stateOf({ aliyah_basis: "oleh" }));
    const bad = { ...repo, tasks: [{ ...repo.tasks[0]!, timing: null } as unknown as Task] };
    expect(readState(raw, bad, TODAY)).toMatchObject({ readable: false });
  });
  it("nothing stored, or good data, is readable", () => {
    expect(readState(null, repo, TODAY).readable).toBe(true);
    expect(readState(serializeState(stateOf({ aliyah_basis: "oleh" })), repo, TODAY).readable).toBe(true);
  });
  it("the reader is told, with one button to replace the old data", () => {
    expect(UNREADABLE_BANNER.value).toContain("haven't changed");
    expect(UNREADABLE_BANNER.value).toContain('data-action="replace-unreadable"');
  });
});

describe("two tabs on the same data (#6)", () => {
  const start = serializeState(stateOf({ aliyah_basis: "oleh" }));
  it("a tab sees another tab's change before it saves over it", () => {
    const storage = memory(start);
    const [a, b] = [createStore(storage, repo), createStore(storage, repo)];
    const sa = a.load(TODAY);
    b.load(TODAY);
    a.save({ ...sa, completed: { banking_open_account: TODAY } });
    expect(a.changed()).toBe(false);
    expect(b.changed()).toBe(true);
    expect(b.load(TODAY).completed).toEqual({ banking_open_account: TODAY });
    expect(b.changed()).toBe(false);
  });
  it("a tab sees that another tab cleared the data", () => {
    const storage = memory(start);
    const [a, b] = [createStore(storage, repo), createStore(storage, repo)];
    a.load(TODAY);
    b.load(TODAY);
    a.clear();
    expect(b.cleared()).toBe(true);
    expect(b.load(TODAY)).toEqual(emptyState());
    expect(b.cleared()).toBe(false);
  });
  it("blocked storage never looks changed", () => {
    const no = (): never => { throw new Error("blocked"); };
    const store = createStore({ getItem: no, setItem: no, removeItem: no }, repo);
    expect(store.load(TODAY)).toEqual(emptyState());
    store.save(stateOf({}));
    expect([store.changed(), store.cleared(), store.unreadable()]).toEqual([false, false, false]);
  });
  it("a save that fails keeps the last known data, and doesn't look like a change", () => {
    const storage = memory(start);
    const store = createStore({ ...storage, setItem: () => { throw new Error("full"); } }, repo);
    store.load(TODAY);
    store.save(stateOf({}));
    expect(store.changed()).toBe(false);
  });
});
