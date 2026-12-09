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
    // Cap raised from 8 in C1: real rules need more information. Keep it short; every
    // question beyond the MVP must be optional.
    const qs = bundle.questions.map((f) => f.data as { id: string; sensitive: boolean; required: boolean });
    expect(qs.length).toBeGreaterThanOrEqual(6);
    expect(qs.length).toBeLessThanOrEqual(25);
    for (const q of qs.filter((x) => x.sensitive)) expect(q.required, q.id).toBe(false);
  });

  it("human_verified always carries the owner's sign-off", () => {
    for (const f of [...bundle.tasks, ...bundle.documents]) {
      const d = f.data as { verification: string; verified_by: string | null };
      if (d.verification === "human_verified") expect(d.verified_by, f.file).toBeTruthy();
    }
  });

  it('shipping: "neither" is exclusive with the other options', () => {
    const qs = bundle.questions.map((f) => f.data as Question);
    const shipping = qs.find((x) => x.id === "shipping")!;
    expect(shipping.options?.find((o) => o.value === "neither")?.exclusive).toBe(true);
    const check = (sel: string[]) => validateAnswers(qs, { shipping: sel }, { today: "2026-12-09" });
    expect(check(["neither"])).toEqual([]);
    expect(check(["household_goods", "vehicle"])).toEqual([]);
    for (const other of ["household_goods", "vehicle"]) {
      expect(check(["neither", other]).map((p) => p.message)).toEqual([`"neither" is exclusive and cannot be combined with "${other}"`]);
    }
  });

  it("asks for birth years, not age bands", () => {
    const qs = bundle.questions.map((f) => f.data as Question);
    expect(qs.find((x) => x.id === "age_band")).toBeUndefined();
    expect(qs.find((x) => x.id === "birth_year")).toMatchObject({ type: "year", required: false, age_var: "age" });
    expect(qs.find((x) => x.id === "children")).toMatchObject({ type: "year_list", required: false, age_var: "children_ages" });
  });
});
