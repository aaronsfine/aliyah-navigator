import { describe, expect, it } from "vitest";
import { countTodos, findCycles, validateContent } from "../../src/content/validate";
import { checkRule } from "../../src/content/jsonlogic-check";
import type { ContentBundle, Question } from "../../src/content/types";

// Synthetic fixtures. Ids, values and offsets here are test data, not real-world facts.

const q = (over: Partial<Question> & Pick<Question, "id" | "order" | "type">): Question => ({
  text: { en: "Q" },
  required: false,
  sensitive: false,
  ...over,
});

const questions: Question[] = [
  q({ id: "arrival_date", order: 1, type: "date", required: true, allow_unknown: true }),
  q({
    id: "status",
    order: 2,
    type: "single",
    required: true,
    options: [
      { value: "a", label: { en: "A" } },
      { value: "b", label: { en: "B" } },
    ],
  }),
  q({ id: "has_partner", order: 3, type: "boolean", sensitive: true }),
  q({
    id: "kids",
    order: 4,
    type: "multi",
    sensitive: true,
    options: [
      { value: "none", label: { en: "None" }, exclusive: true },
      { value: "small", label: { en: "Small" } },
      { value: "big", label: { en: "Big" } },
    ],
  }),
];

const task = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  title: { en: "T" },
  category: "id-docs",
  summary: { en: "S" },
  steps: [{ en: "step" }],
  applies_if: true,
  priority: "important",
  timing: { anchor: "arrival", offset_days: { from: 0, to: 30 }, hard_deadline: false },
  requires: [],
  documents: [],
  verified: false,
  verified_by: null,
  last_verified: null,
  sources: [],
  ...over,
});

const doc = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  title: { en: "D" },
  how_to_obtain: { en: "H" },
  apostille_needed: false,
  translation_needed: false,
  verified: false,
  verified_by: null,
  last_verified: null,
  sources: [],
  ...over,
});

function bundle(tasks: object[], extra: Partial<ContentBundle> = {}): ContentBundle {
  return {
    questions: questions.map((data) => ({ file: `questions/${data.id}.yaml`, data })),
    tasks: tasks.map((data) => ({ file: `tasks/x/${(data as { id: string }).id}.yaml`, data })),
    documents: [{ file: "documents/d1.yaml", data: doc("d1") }],
    ...extra,
  };
}

const messages = (r: ReturnType<typeof validateContent>) => r.errors.map((e) => e.message);

describe("baseline", () => {
  it("accepts valid content with no errors", () => {
    const r = validateContent(bundle([task("t1"), task("t2", { requires: ["t1"], documents: ["d1"] })]));
    expect(r.errors).toEqual([]);
  });
});

describe("timing.offset_days", () => {
  it("allows negative offsets (before the anchor)", () => {
    const r = validateContent(
      bundle([task("pre", { timing: { anchor: "arrival", offset_days: { from: -90, to: -14 }, hard_deadline: false } })]),
    );
    expect(r.errors).toEqual([]);
  });

  it("allows a window that crosses the anchor", () => {
    const r = validateContent(
      bundle([task("t", { timing: { anchor: "arrival", offset_days: { from: -10, to: 10 }, hard_deadline: false } })]),
    );
    expect(r.errors).toEqual([]);
  });

  it("rejects from > to", () => {
    const r = validateContent(
      bundle([task("t", { timing: { anchor: "arrival", offset_days: { from: -5, to: -20 }, hard_deadline: false } })]),
    );
    expect(messages(r).join("\n")).toMatch(/from \(-5\) is after to \(-20\)/);
  });

  it("rejects non-integer offsets that are not TODO", () => {
    const r = validateContent(
      bundle([task("t", { timing: { anchor: "arrival", offset_days: { from: 1.5, to: "soon" }, hard_deadline: false } })]),
    );
    expect(r.errors.length).toBeGreaterThan(0);
  });

  it("accepts TODO placeholders for offsets", () => {
    const r = validateContent(
      bundle([task("t", { timing: { anchor: "arrival", offset_days: { from: "TODO: x", to: "TODO: y" }, hard_deadline: "TODO" } })]),
    );
    expect(r.errors).toEqual([]);
  });

  it("requires fixed_date exactly when anchor is fixed_date", () => {
    const missing = validateContent(
      bundle([task("t", { timing: { anchor: "fixed_date", offset_days: { from: 0, to: 0 }, hard_deadline: false } })]),
    );
    expect(missing.errors.length).toBeGreaterThan(0);
    const extra = validateContent(
      bundle([task("t", { timing: { anchor: "arrival", fixed_date: "2027-01-01", offset_days: { from: 0, to: 0 }, hard_deadline: false } })]),
    );
    expect(extra.errors.length).toBeGreaterThan(0);
  });
});

describe("requires and anchors", () => {
  it("rejects unknown requires and anchor targets", () => {
    const r = validateContent(
      bundle([
        task("t1", { requires: ["ghost"] }),
        task("t2", { timing: { anchor: "task:phantom", offset_days: { from: 0, to: 1 }, hard_deadline: false } }),
      ]),
    );
    expect(messages(r)).toEqual(
      expect.arrayContaining([
        'requires unknown task "ghost"',
        'timing.anchor refers to unknown task "phantom"',
      ]),
    );
  });

  it("rejects self references", () => {
    const r = validateContent(
      bundle([
        task("t1", { requires: ["t1"] }),
        task("t2", { timing: { anchor: "task:t2", offset_days: { from: 0, to: 1 }, hard_deadline: false } }),
      ]),
    );
    expect(messages(r)).toEqual(expect.arrayContaining(["requires itself", "timing.anchor refers to itself"]));
  });

  it("detects a requires-only cycle", () => {
    const r = validateContent(bundle([task("a", { requires: ["b"] }), task("b", { requires: ["a"] })]));
    expect(messages(r).filter((m) => m.startsWith("dependency cycle"))).toHaveLength(1);
  });

  it("detects a cycle mixing requires and anchor edges", () => {
    const r = validateContent(
      bundle([
        task("a", { requires: ["b"] }),
        task("b", { timing: { anchor: "task:c", offset_days: { from: 0, to: 1 }, hard_deadline: false } }),
        task("c", { requires: ["a"] }),
      ]),
    );
    const cycles = messages(r).filter((m) => m.startsWith("dependency cycle"));
    expect(cycles).toHaveLength(1);
    expect(cycles[0]).toContain("a -> b -> c -> a");
  });

  it("rejects unknown document references", () => {
    const r = validateContent(bundle([task("t", { documents: ["nope"] })]));
    expect(messages(r)).toContain('documents references unknown document "nope"');
  });
});

describe("ids and files", () => {
  it("rejects duplicate ids and file name mismatch", () => {
    const b = bundle([task("t1")]);
    b.tasks.push({ file: "tasks/y/t1.yaml", data: task("t1") });
    b.tasks.push({ file: "tasks/y/wrong_name.yaml", data: task("t3") });
    const r = validateContent(b);
    expect(messages(r).join("\n")).toMatch(/duplicate task id "t1"/);
    expect(messages(r).join("\n")).toMatch(/file name must match id \("t3.yaml"\)/);
  });

  it("rejects unknown properties (catches typos like depends_on)", () => {
    const r = validateContent(bundle([task("t", { depends_on: ["x"] })]));
    expect(messages(r).join("\n")).toMatch(/additional properties "depends_on"/);
  });
});

describe("JSON Logic rules", () => {
  const qmap = new Map(questions.map((x) => [x.id, x]));

  it("accepts valid rule shapes", () => {
    const rules = [
      { "==": [{ var: "status" }, "a"] },
      { "==": [{ var: "has_partner" }, true] },
      { "==": [{ var: "has_partner" }, null] },
      { in: ["small", { var: "kids" }] },
      { in: [{ var: "status" }, ["a", "b"]] },
      { some: [{ var: "kids" }, { in: [{ var: "" }, ["small", "big"]] }] },
      { and: [{ "!": { var: "has_partner" } }, { or: [{ "==": [{ var: "status" }, "b"] }, { missing: ["kids"] }] }] },
    ];
    for (const rule of rules) expect(checkRule(rule, qmap), JSON.stringify(rule)).toEqual([]);
  });

  it("flags unknown questions, unknown options, wrong operators", () => {
    const cases: [unknown, RegExp][] = [
      [{ "==": [{ var: "statuss" }, "a"] }, /not refer to a known question/],
      [{ "==": [{ var: "status" }, "c"] }, /"c" is not an option of question "status"/],
      [{ in: ["medium", { var: "kids" }] }, /"medium" is not an option of question "kids"/],
      [{ some: [{ var: "kids" }, { "==": [{ var: "" }, "huge"] }] }, /"huge" is not an option/],
      [{ "==": [{ var: "kids" }, "small"] }, /multi-select/],
      [{ "==": [{ var: "has_partner" }, "yes"] }, /is boolean/],
      [{ eval: ["x"] }, /unknown or disallowed JSON Logic operator "eval"/],
      [{ log: "x" }, /disallowed/],
      [{ and: [true], or: [false] }, /exactly one operator/],
      [{ missing: ["nobody"] }, /"nobody" in missing/],
      [{ var: "" }, /empty var outside an iteration/],
    ];
    for (const [rule, re] of cases) {
      const problems = checkRule(rule, qmap).map((p) => p.message).join("\n");
      expect(problems, JSON.stringify(rule)).toMatch(re);
    }
  });

  it("reports rule problems on tasks, notes and question show_if", () => {
    const b = bundle([
      task("t", {
        applies_if: { "==": [{ var: "ghost" }, 1] },
        notes_if: [{ when: { in: ["nope", { var: "kids" }] }, text: { en: "n" } }],
      }),
    ]);
    b.questions.push({
      file: "questions/later.yaml",
      data: q({ id: "later", order: 9, type: "boolean", show_if: { "==": [{ var: "unknown_q" }, true] } }),
    });
    const all = messages(validateContent(b)).join("\n");
    expect(all).toMatch(/applies_if .*ghost/);
    expect(all).toMatch(/notes_if\[0\]\.when .*"nope"/);
    expect(all).toMatch(/show_if .*unknown_q/);
  });

  it("show_if may only reference earlier questions", () => {
    const b = bundle([]);
    b.questions.push({
      file: "questions/first_ish.yaml",
      data: q({ id: "first_ish", order: 5, type: "boolean", show_if: { "==": [{ var: "later_q" }, true] } }),
    });
    b.questions.push({ file: "questions/later_q.yaml", data: q({ id: "later_q", order: 6, type: "boolean" }) });
    expect(messages(validateContent(b)).join("\n")).toMatch(/not asked before this question/);
  });
});

describe("questions", () => {
  it("sensitive questions cannot be required", () => {
    const b = bundle([]);
    b.questions.push({ file: "questions/s.yaml", data: q({ id: "s", order: 10, type: "boolean", sensitive: true, required: true }) });
    expect(validateContent(b).errors.length).toBeGreaterThan(0);
  });

  it("choice questions need options; others must not have them", () => {
    const b = bundle([]);
    b.questions.push({ file: "questions/c.yaml", data: q({ id: "c", order: 10, type: "single" }) });
    b.questions.push({
      file: "questions/d.yaml",
      data: q({ id: "d", order: 11, type: "boolean", options: [{ value: "x", label: { en: "x" } }, { value: "y", label: { en: "y" } }] }),
    });
    const errs = validateContent(b).errors;
    expect(errs.some((e) => e.id === "c")).toBe(true);
    expect(errs.some((e) => e.id === "d")).toBe(true);
  });

  it("rejects duplicate order", () => {
    const b = bundle([]);
    b.questions.push({ file: "questions/dup.yaml", data: q({ id: "dup", order: 2, type: "boolean" }) });
    expect(messages(validateContent(b)).join("\n")).toMatch(/order 2 is also used/);
  });
});

describe("verification", () => {
  const filled = {
    verified: true,
    verified_by: "Content Owner",
    last_verified: "2026-12-01",
    sources: [{ url: "https://example.org/source", title: "Source" }],
  };

  it("warns on every unverified task and document, with TODO counts", () => {
    const r = validateContent(bundle([task("t1", { title: { en: "TODO: title" } }), task("t2")]));
    expect(r.errors).toEqual([]);
    expect(r.warnings.map((w) => `${w.kind}:${w.id}:${w.message}`)).toEqual([
      "task:t1:unverified (1 TODO placeholder)",
      "task:t2:unverified",
      "document:d1:unverified",
    ]);
    expect(r.stats.unverifiedTasks).toBe(2);
    expect(r.stats.unverifiedDocuments).toBe(1);
  });

  it("accepts a fully verified task without warnings for it", () => {
    const r = validateContent(bundle([task("t1", filled)]));
    expect(r.errors).toEqual([]);
    expect(r.warnings.filter((w) => w.id === "t1")).toEqual([]);
  });

  it("rejects verified: true without sources, date, verifier, or with TODOs left", () => {
    const r = validateContent(
      bundle([task("t1", { verified: true, verified_by: null, last_verified: null, sources: [], cost: { en: "TODO: cost" } })]),
    );
    expect(messages(r)).toEqual(
      expect.arrayContaining([
        "verified: true requires at least one source",
        "verified: true requires last_verified",
        "verified: true requires verified_by",
        "verified: true but 1 TODO placeholder(s) remain",
      ]),
    );
  });

  it("countTodos walks nested values", () => {
    expect(countTodos({ a: "TODO", b: ["x", "TODO: y", { c: "TODO" }], d: "not TODO" })).toBe(3);
  });
});

describe("findCycles", () => {
  it("returns no cycles for a DAG and ignores dangling edges", () => {
    const g = new Map([
      ["a", ["b"]],
      ["b", ["c", "missing"]],
      ["c", []],
    ]);
    expect(findCycles(g)).toEqual([]);
  });
});
