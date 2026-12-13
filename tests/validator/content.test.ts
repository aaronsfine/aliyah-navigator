import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import { validateContent } from "../../src/content/validate";
import { deadUrlsFrom, REPORT_PATH } from "../../scripts/check-links";
import { validateAnswers } from "../../src/content/answers";
import type { Question } from "../../src/content/types";

const contentDir = join(dirname(fileURLToPath(import.meta.url)), "../../content");

describe("repository content", () => {
  const { bundle, problems } = loadContent(contentDir);
  const result = validateContent(bundle, { deadUrls: deadUrlsFrom(REPORT_PATH) });

  it("parses and validates with no errors", () => {
    expect(problems).toEqual([]);
    expect(result.errors).toEqual([]);
  });

  it("has a questionnaire of reasonable length, sensitive questions skippable", () => {
    // Cap raised from 8 in C1, and to 30 for the owner's questions of 2026-12-13 (D2). Keep it
    // short; every question beyond the MVP must be optional.
    const qs = bundle.questions.map((f) => f.data as { id: string; sensitive: boolean; required: boolean });
    expect(qs.length).toBeGreaterThanOrEqual(6);
    expect(qs.length).toBeLessThanOrEqual(30);
    for (const q of qs.filter((x) => x.sensitive)) expect(q.required, q.id).toBe(false);
  });

  it("human_verified always carries the owner's sign-off", () => {
    for (const f of [...bundle.tasks, ...bundle.documents]) {
      const d = f.data as { verification: string; verified_by: string | null };
      if (d.verification === "human_verified") expect(d.verified_by, f.file).toBeTruthy();
    }
  });

  it('"none of these" options are exclusive', () => {
    const qs = bundle.questions.map((f) => f.data as Question);
    const prof = qs.find((x) => x.id === "regulated_profession")!;
    expect(prof.options?.find((o) => o.value === "none")?.exclusive).toBe(true);
    const check = (sel: string[]) => validateAnswers(qs, { regulated_profession: sel }, { today: "2026-12-09" });
    expect(check(["none"])).toEqual([]);
    expect(check(["nurse", "teacher"])).toEqual([]);
    expect(check(["none", "nurse"]).map((p) => p.message)).toEqual(['"none" is exclusive and cannot be combined with "nurse"']);
    const work = qs.find((x) => x.id === "work_situation")!;
    expect(work.options?.find((o) => o.value === "not_working")?.exclusive).toBe(true);
  });

  it("asks for birth years, not age bands", () => {
    const qs = bundle.questions.map((f) => f.data as Question);
    expect(qs.find((x) => x.id === "age_band")).toBeUndefined();
    expect(qs.find((x) => x.id === "birth_year")).toMatchObject({ type: "year", required: false, age_var: "age" });
    expect(qs.find((x) => x.id === "children")).toMatchObject({ type: "year_list", required: false, age_var: "children_ages" });
  });
});
