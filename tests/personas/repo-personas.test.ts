// P2: snapshots of every repository persona's checklist (personas/*.json) against the real
// content/, with each persona's fixed today. The teacher persona also checks that the
// teaching-license notes reach the rendered checklist text.

import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import type { AnswerValue, ContentDocument, Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { planChecklist } from "../../src/app/plan";
import { renderChecklist } from "../../src/app/render";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const content = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const personas = readdirSync(join(root, "personas"))
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => {
    const d = JSON.parse(readFileSync(join(root, "personas", f), "utf8"));
    return { name: f.slice(0, -5), today: d.today as string, answers: d.answers as Record<string, AnswerValue>, expectText: (d.expect_text ?? []) as string[] };
  });

describe("repository personas", () => {
  it.each(personas.map((p) => [p.name, p] as const))("%s: checklist snapshot", (_, p) => {
    const plan = planChecklist(buildChecklist(content, { answers: p.answers, today: p.today }), { review: {} }, p.today);
    const line = (section: string) => (x: { item: { task: { id: string }; status: string; phase: string } }) =>
      `${section} | ${x.item.task.id} | ${x.item.status} | ${x.item.phase}`;
    expect([
      ...plan.review.map(line("review")),
      ...plan.missed.map(line("missed")),
      ...plan.now.map(line("now")),
      ...plan.groups.flatMap((g) => g.items.map(line(g.phase))),
      ...plan.done.map(line("done")),
    ]).toMatchSnapshot();
  });

  it("the teacher persona gets the teaching-license steps and their notes", () => {
    const p = personas.find((x) => x.name === "teacher_english_2023")!;
    expect(p.expectText.length).toBeGreaterThan(0);
    const ids = buildChecklist(content, { answers: p.answers, today: p.today }).items.filter((i) => i.status === "applies").map((i) => i.task.id);
    expect(ids).toEqual(expect.arrayContaining(["work_teaching_license", "work_teacher_seniority_recognition"]));
    const state = { version: 1, answers: p.answers, completed: {}, review: {}, currentQuestion: null, finished: true };
    const text = String(renderChecklist(content as never, state as never, p.today)).replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    for (const t of p.expectText) expect(text, t).toContain(t);
  });
});
