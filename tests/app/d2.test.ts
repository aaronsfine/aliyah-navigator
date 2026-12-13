// D2 (owner decisions 2026-12-13) in the app: stored yearly ids, the "current amounts" line and the
// statute-over-regulation Source note, against the repository content. Answers are synthetic.

import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Question, Task } from "../../src/content/types";
import { emptyState, parseState, serializeState } from "../../src/app/state";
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
    expect(out).toMatch(/These amounts change\. For the current ones, see <a [^>]*>Bituach Leumi<\/a> \(in Hebrew\)\./);
  });

  it("says the statute overrides the regulation for the FBAR date (USTAX-1)", () => {
    const t = repo.tasks.find((x) => x.id === "tax_us_return_and_fbar")!;
    expect(plainSourceNotes(t).lines.some((l) => l.text.endsWith("We follow the statute, which overrides the regulation."))).toBe(true);
  });
});
