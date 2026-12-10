// Q1: the profession question's full list. Old stored answers must still parse, and every
// profession gets a licensing step and the document refund (synthetic answers; real content).

import { describe, expect, it } from "vitest";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import type { Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const content = { questions: bundle.questions.map((f) => f.data as Question), tasks: bundle.tasks.map((f) => f.data as Task) };
const q = content.questions.find((x) => x.id === "regulated_profession")!;
const values = (q.options ?? []).filter((o) => !o.exclusive).map((o) => o.value);

// The values before Q1 (stored answers may hold any of them).
const OLD = ["physician", "dentist", "pharmacist", "nurse", "allied_health", "psychologist", "social_worker", "lawyer", "accountant", "engineer_or_architect", "teacher", "veterinarian", "other_regulated", "none"];
const LICENSING = /^work_license_|^work_teaching_license$/;

describe("Q1: regulated_profession", () => {
  it("keeps every value stored answers may hold", () => {
    const all = (q.options ?? []).map((o) => o.value);
    for (const v of OLD) expect(all, v).toContain(v);
  });

  it("groups every option except the exclusive one", () => {
    for (const o of q.options ?? []) expect(!!o.group, o.value).toBe(!o.exclusive);
  });

  it.each(values)("%s gets a licensing step and the document refund", (v) => {
    const ids = buildChecklist(content, { answers: { aliyah_basis: "oleh", birth_year: 1990, regulated_profession: [v] }, today: "2026-12-09" })
      .items.filter((i) => i.status === "applies").map((i) => i.task.id);
    expect(ids.filter((id) => LICENSING.test(id)).length, `${v}: ${ids.join(", ")}`).toBeGreaterThan(0);
    expect(ids).toContain("moia_license_docs_refund");
  });
});
