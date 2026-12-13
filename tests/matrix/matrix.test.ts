// T1: the pairwise persona matrix (tests/matrix/matrix.json, from scripts/gen-matrix.ts).
// Checks that every pair of values is covered and every set is valid for the real questions,
// then snapshots each set's checklist against the real content/ with a fixed today.
// The answer sets are synthetic; the snapshots record what the engine does with them.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import { validateAnswers } from "../../src/content/answers";
import type { AnswerValue, Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { planChecklist } from "../../src/app/plan";
import { DOMAINS, MATRIX_TODAY, missingPairs } from "./domains";

const here = dirname(fileURLToPath(import.meta.url));
const { bundle } = loadContent(join(here, "../../content"));
const content = { questions: bundle.questions.map((f) => f.data as Question), tasks: bundle.tasks.map((f) => f.data as Task) };
const matrix = JSON.parse(readFileSync(join(here, "matrix.json"), "utf8")) as { today: string; sets: Record<string, AnswerValue>[] };

describe("pairwise persona matrix", () => {
  it("has 40 to 80 answer sets and covers every pair of values", () => {
    expect(matrix.today).toBe(MATRIX_TODAY);
    expect(matrix.sets.length).toBeGreaterThanOrEqual(40);
    expect(matrix.sets.length).toBeLessThanOrEqual(80); // 80 since D2 (26 questions, 7 work situations)
    expect(missingPairs(matrix.sets)).toEqual([]);
  });

  it("covers every question, and every value is valid for it", () => {
    expect(Object.keys(DOMAINS).sort()).toEqual(content.questions.map((q) => q.id).sort());
    for (const s of matrix.sets) expect(validateAnswers(content.questions, s, { today: MATRIX_TODAY })).toEqual([]);
  });

  it.each(matrix.sets.map((s, i) => [String(i + 1).padStart(2, "0"), s] as const))("set %s: checklist snapshot", (_, answers) => {
    const c = buildChecklist(content, { answers, today: MATRIX_TODAY });
    const plan = planChecklist(c, { review: {} }, MATRIX_TODAY);
    const line = (section: string) => (p: { item: { task: { id: string }; status: string; phase: string } }) =>
      `${section} | ${p.item.task.id} | ${p.item.status} | ${p.item.phase}`;
    expect([
      ...plan.review.map(line("review")),
      ...plan.missed.map(line("missed")),
      ...plan.now.map(line("now")),
      ...plan.groups.flatMap((g) => g.items.map(line(g.phase))),
      ...plan.done.map(line("done")),
    ]).toMatchSnapshot();
  });
});
