// D2 (owner decisions 2026-12-13) in the app: stored yearly ids, the "current amounts" line and the
// statute-over-regulation Source note, against the repository content. Answers are synthetic.

import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Question, Task } from "../../src/content/types";
import { emptyState, parseState, serializeState } from "../../src/app/state";
import { buildChecklist } from "../../src/engine";
import type { Answers } from "../../src/content/types";
import { renderStep } from "../../src/app/render";
import { plainSourceNotes } from "../../src/app/verification";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const TODAY = "2026-12-13";
const answers = { arrival_date: "2024-09-01", aliyah_basis: "oleh", us_person: "yes", work_situation: ["employee"] };

describe("D2 in the app", () => {
  it("keeps a stored date for a year of a yearly step, and drops an id that is not a year", () => {
    const stored = serializeState({
      ...emptyState(),
      answers,
      finished: true,
      completed: { "tax_us_return_and_fbar@2025": "2025-04-10", "tax_us_return_and_fbar@unknown": "2025-04-10" },
    });
    const s = parseState(stored, repo, TODAY);
    expect(s.completed).toEqual({ "tax_us_return_and_fbar@2025": "2025-04-10" });
  });

  it("shows the current-amounts link, saying the page is in Hebrew", () => {
    const state = { ...emptyState(), answers, finished: true };
    const out = renderStep(repo, state, TODAY, "work_employee_rights_check").value;
    expect(out).toMatch(/These amounts change\. For the current minimum wage, see <a [^>]*>Bituach Leumi<\/a> \(in Hebrew\)\./);
  });

  it("says the statute overrides the regulation for the FBAR date (USTAX-1)", () => {
    const t = repo.tasks.find((x) => x.id === "tax_us_return_and_fbar")!;
    expect(plainSourceNotes(t).lines.some((l) => l.text.endsWith("We follow the statute, which overrides the regulation."))).toBe(true);
  });
});

describe("family_register_baby_us_canada notes by citizenship (owner gating 2026-12-13)", () => {
  const notes = (extra: Record<string, unknown>) => {
    const a = { arrival_date: "2027-03-01", aliyah_basis: "oleh", expecting_baby: "yes", ...extra } as Answers;
    const item = buildChecklist(repo, { answers: a, today: TODAY }).items.find((i) => i.task.id === "family_register_baby_us_canada");
    const by = (word: string) => item?.notes.find((n) => n.text.en.startsWith(word))?.status ?? "hidden";
    return { item: !!item, us: by("NBN notes"), canada: by("Canada:") };
  };
  it("US only (us_person no): no Canada note", () => {
    expect(notes({ other_citizenships: ["us"], us_person: "no" })).toMatchObject({ item: true, canada: "hidden" });
  });
  it("Canada only: the Canada note, no US note", () => {
    expect(notes({ other_citizenships: ["canada"], us_person: "no" })).toEqual({ item: true, us: "hidden", canada: "applies" });
  });
  it("US person with citizenships skipped: the US note, the Canada note might apply", () => {
    expect(notes({ us_person: "yes" })).toEqual({ item: true, us: "applies", canada: "maybe" });
  });
  it("US person with no other citizenship: no Canada note", () => {
    expect(notes({ us_person: "yes", other_citizenships: ["none"] })).toMatchObject({ us: "applies", canada: "hidden" });
  });
});

describe("IRS Israel relief note (owner decision H2 #6, 2026-12-13)", () => {
  it("validate warns about its expiry date once it has passed, and not before", async () => {
    const { pastDateProblems } = await import("../../src/content/past-dates");
    const t = repo.tasks.find((x) => x.id === "tax_us_return_and_fbar")!;
    const expiry = (today: string) => pastDateProblems(t, today).filter((p) => p.message.includes("September 30, 2027"));
    expect(expiry("2027-09-30")).toEqual([]);
    expect(expiry("2027-10-01").length).toBeGreaterThan(0);
    expect(expiry("2027-10-01")[0]!.message).toMatch(/end date listed in historical_dates that has now passed/);
    expect(t.historical_dates).toContainEqual({ date: "September 30, 2027", expires: true });
  });
});
