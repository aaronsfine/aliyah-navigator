import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import { validateContent } from "../../src/content/validate";

const contentDir = join(dirname(fileURLToPath(import.meta.url)), "../../content");

describe("repository content", () => {
  const { bundle, problems } = loadContent(contentDir);
  const result = validateContent(bundle);

  it("parses and validates with no errors", () => {
    expect(problems).toEqual([]);
    expect(result.errors).toEqual([]);
  });

  it("has the MVP questionnaire (6–8 questions), sensitive ones skippable", () => {
    const qs = bundle.questions.map((f) => f.data as { id: string; sensitive: boolean; required: boolean });
    expect(qs.length).toBeGreaterThanOrEqual(6);
    expect(qs.length).toBeLessThanOrEqual(8);
    for (const q of qs.filter((x) => x.sensitive)) expect(q.required, q.id).toBe(false);
  });

  it("no task or document is marked verified without the owner's sign-off", () => {
    // Guard for placeholder content: anything verified must have passed the verification checks above.
    for (const f of [...bundle.tasks, ...bundle.documents]) {
      const d = f.data as { verified: boolean; verified_by: string | null };
      if (d.verified) expect(d.verified_by, f.file).toBeTruthy();
    }
  });
});
