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
  q({ id: "birth_year", order: 5, type: "year", sensitive: true, age_var: "age" }),
  q({ id: "kid_years", order: 6, type: "year_list", sensitive: true, age_var: "kid_ages", item_label: { en: "Child" } }),
];

const task = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  title: { en: "T" },
  category: "id-docs",
  summary: { en: "S" },
  steps: [{ en: "Check the synthetic step." }],
  applies_if: true,
  priority: "important",
  timing: { anchor: "arrival", offset_days: { from: 0, to: 30 }, hard_deadline: false },
  requires: [],
  documents: [],
  verification: "unverified",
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
  translation_needed: "no",
  verification: "unverified",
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

  it("birthday anchor: needs timing.birthday with a year_list question; nothing may be timed from it", () => {
    const bday = (question: string) => ({ anchor: "birthday", birthday: { question, age: 16 }, offset_days: { from: 0, to: 364 }, hard_deadline: false });
    expect(messages(validateContent(bundle([task("ok", { timing: bday("kid_years") })])))).toEqual([]);
    const r = validateContent(
      bundle([
        task("b1", { timing: bday("nobody") }),
        task("b2", { timing: bday("birth_year") }),
        task("b3", { timing: bday("kid_years") }),
        task("after_b3", { timing: { anchor: "task:b3", offset_days: { from: 0, to: 1 }, hard_deadline: false } }),
        task("no_obj", { timing: { anchor: "birthday", offset_days: { from: 0, to: 1 }, hard_deadline: false } }),
      ]),
    );
    expect(messages(r)).toEqual(
      expect.arrayContaining([
        'timing.birthday.question refers to unknown question "nobody"',
        'timing.birthday.question "birth_year" must be a year_list question',
        'timing.anchor refers to "b3", which is timed per birthday (one item per person); not supported',
        expect.stringMatching(/must have required property 'birthday'/),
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
      { in: ["small", { var: "kids" }] },
      { in: [{ var: "status" }, ["a", "b"]] },
      { some: [{ var: "kids" }, { in: [{ var: "" }, ["small", "big"]] }] },
      { and: [{ "!": { var: "has_partner" } }, { or: [{ "==": [{ var: "status" }, "b"] }, { in: ["big", { var: "kids" }] }] }] },
    ];
    for (const rule of rules) expect(checkRule(rule, qmap), JSON.stringify(rule)).toEqual([]);
  });

  it('rejects "in" with a single-answer question on the right (substring test)', () => {
    for (const rule of [{ in: ["a", { var: "status" }] }, { in: [true, { var: "has_partner" }] }]) {
      expect(checkRule(rule, qmap).map((p) => p.message).join("\n"), JSON.stringify(rule)).toMatch(/has a single answer, not a list/);
    }
  });

  it("flags unknown questions, unknown options, wrong operators", () => {
    const cases: [unknown, RegExp][] = [
      [{ "==": [{ var: "statuss" }, "a"] }, /not refer to a known question/],
      [{ "==": [{ var: "status" }, "c"] }, /"c" is not an option of question "status"/],
      [{ in: ["medium", { var: "kids" }] }, /"medium" is not an option of question "kids"/],
      [{ some: [{ var: "kids" }, { "==": [{ var: "" }, "huge"] }] }, /"huge" is not an option/],
      [{ "==": [{ var: "kids" }, "small"] }, /"kids" is a list/],
      [{ "==": [{ var: "has_partner" }, "yes"] }, /boolean answer compared with "yes"/],
      [{ eval: ["x"] }, /unknown or disallowed JSON Logic operator "eval"/],
      [{ log: "x" }, /disallowed/],
      [{ and: [true], or: [false] }, /exactly one operator/],
      [{ missing: ["kids"] }, /"missing" tests for skipped answers; the engine handles/],
      [{ missing_some: [1, ["kids"]] }, /"missing_some" tests for skipped answers/],
      [{ "==": [{ var: "has_partner" }, null] }, /compares with null to test for a skipped answer/],
      [{ "!=": [null, { var: "status" }] }, /compares with null/],
      [{ in: [{ var: "status" }, ["a", null]] }, /compares with null/],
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
  // Synthetic sources: publishers and URLs are test data.
  const src = (id: string, over: Record<string, unknown> = {}) => ({
    id,
    url: `https://example.org/${id}`,
    title: id,
    publisher: id,
    kind: "organization",
    language: "en",
    last_updated: null,
    fetched: "2026-12-09",
    ...over,
  });
  const heOfficial = src("gov_he", { kind: "official", language: "he", publisher: "gov" });
  const enOfficial = src("gov_en", { kind: "official", language: "en", publisher: "gov" });
  const law = src("law", { kind: "law", language: "he", publisher: "knesset" });
  const org = src("org", { publisher: "nbn" });
  const kz = src("kz", { kind: "kol_zchut", language: "he", publisher: "kol_zchut" });
  const FACTS = ["applies_if", "timing", "steps"];
  const allFacts = (ids: string[]) => Object.fromEntries(FACTS.map((f) => [f, ids]));
  const checked = (over: Record<string, unknown> = {}) =>
    task("t1", { verification: "source_checked", sources: [heOfficial, org], fact_sources: allFacts(["gov_he", "org"]), ...over });
  const errs = (t: object, opts = {}) => validateContent(bundle([t]), opts).errors.filter((e) => e.id === "t1").map((e) => e.message);

  it("warns on every unverified task and document, with TODO and review-note counts", () => {
    const r = validateContent(
      bundle([
        // A TODO in a structured field (shown to readers as "not known yet") is only counted.
        task("t1", { timing: { anchor: "arrival", offset_days: { from: 0, to: "TODO" }, hard_deadline: false } }),
        task("t2", { sources: [org], notes_for_review: [{ fact: "timing", issue: "one source", values: [{ value: "30 days", source: "org" }] }] }),
      ]),
    );
    expect(r.errors).toEqual([]);
    expect(r.warnings.map((w) => `${w.kind}:${w.id}:${w.message}`)).toEqual([
      "task:t1:unverified (1 TODO placeholder)",
      "task:t2:unverified (1 open note for review)",
      "document:d1:unverified",
    ]);
    expect(r.stats.taskLevels).toEqual({ unverified: 2, source_checked: 0, human_verified: 0 });
    expect(r.stats.documentLevels).toEqual({ unverified: 1, source_checked: 0, human_verified: 0 });
  });

  it("source_checked: accepted with 2 publishers per fact, one of them Hebrew official or law", () => {
    expect(errs(checked())).toEqual([]);
    expect(errs(checked({ sources: [law, org], fact_sources: allFacts(["law", "org"]) }))).toEqual([]);
    expect(errs(checked({ sources: [heOfficial, kz], fact_sources: allFacts(["gov_he", "kz"]) }))).toEqual([]);
  });

  it("source_checked: two pages from one publisher count as one", () => {
    const e = errs(checked({ sources: [heOfficial, enOfficial], fact_sources: allFacts(["gov_he", "gov_en"]) }));
    expect(e).toContain('source_checked: "timing" needs sources from 2+ different publishers (has 1: gov)');
  });

  it("source_checked: needs a law text or Hebrew official source", () => {
    const e = errs(checked({ sources: [enOfficial, org, kz], fact_sources: allFacts(["gov_en", "org", "kz"]) }));
    expect(e).toContain('source_checked: "applies_if" needs at least one law text or Hebrew official source');
  });

  it("source_checked: every fact the task has needs sources", () => {
    const e = errs(checked({ cost: { en: "Free" }, documents: ["d1"] }));
    expect(e).toEqual(
      expect.arrayContaining([
        'source_checked: "cost" needs sources from 2+ different publishers (has 0)',
        'source_checked: "documents" needs at least one law text or Hebrew official source',
      ]),
    );
  });

  it("source_checked: steps and documents may rest on one law, Hebrew official or Hebrew Kol Zchut source", () => {
    const hard = { applies_if: ["gov_he", "org"], timing: ["gov_he", "org"] };
    const kzEn = src("kz_en", { kind: "kol_zchut", language: "en", publisher: "kol_zchut" });
    const withSoft = (ids: string[]) =>
      checked({ sources: [heOfficial, enOfficial, law, org, kz, kzEn], documents: ["d1"], fact_sources: { ...hard, steps: ids, documents: ids } });
    expect(errs(withSoft(["kz"]))).toEqual([]);
    expect(errs(withSoft(["gov_he"]))).toEqual([]);
    expect(errs(withSoft(["law"]))).toEqual([]);
    // Not enough alone: an organization, an English official page, English Kol Zchut.
    for (const id of ["org", "gov_en", "kz_en"]) {
      expect(errs(withSoft([id])), id).toContain(
        'source_checked: "steps" needs sources from 2+ different publishers (has 1: ' +
          `${id === "org" ? "nbn" : id === "gov_en" ? "gov" : "kol_zchut"}), or one law text, Hebrew official or Hebrew Kol Zchut source`,
      );
    }
  });

  it("source_checked: hard facts still need 2+ publishers, even with a Hebrew official or Kol Zchut source", () => {
    for (const fact of ["applies_if", "timing"]) {
      for (const id of ["gov_he", "kz", "law"]) {
        const e = errs(checked({ sources: [heOfficial, law, org, kz], fact_sources: { ...allFacts(["gov_he", "org"]), [fact]: [id] } }));
        expect(e.join("\n"), `${fact} ${id}`).toMatch(new RegExp(`"${fact}" needs sources from 2\\+ different publishers`));
      }
    }
    const e = errs(checked({ cost: { en: "Free" }, sources: [heOfficial, org], fact_sources: { ...allFacts(["gov_he", "org"]), cost: ["gov_he"] } }));
    expect(e).toContain('source_checked: "cost" needs sources from 2+ different publishers (has 1: gov)');
  });

  it("source_checked: no TODOs and no open review notes", () => {
    expect(errs(checked({ cost: { en: "TODO: cost" }, fact_sources: { ...allFacts(["gov_he", "org"]), cost: ["gov_he", "org"] } }))).toContain(
      "source_checked but 1 TODO placeholder(s) remain",
    );
    expect(errs(checked({ notes_for_review: [{ fact: "timing", issue: "sources disagree" }] }))).toContain(
      "source_checked but 1 open note(s) for review remain; it must stay unverified",
    );
  });

  it("archive copies count only if the snapshot is recent; they need archived_from and the snapshot date", () => {
    const arch = (snapshot: string | null) =>
      src("arch", { url: "https://web.archive.org/web/2026/https://www.gov.il/he/x", archived_from: "https://www.gov.il/he/x", kind: "official", language: "he", publisher: "gov", last_updated: snapshot });
    expect(errs(checked({ sources: [arch("2026-06-01"), org], fact_sources: allFacts(["arch", "org"]) }))).toEqual([]);
    const old = errs(checked({ sources: [arch("2025-06-01"), org], fact_sources: allFacts(["arch", "org"]) }));
    expect(old).toContain('source_checked: "timing" needs sources from 2+ different publishers (has 1: nbn)');
    const undated = errs(task("t1", { sources: [arch(null)] }));
    expect(undated).toContain('source "arch" is an archive copy: last_updated must hold the snapshot date');
    const noOrigin = errs(task("t1", { sources: [{ ...arch("2026-06-01"), archived_from: undefined }] }));
    expect(noOrigin).toContain('source "arch" is an archive copy: archived_from (the original URL) is required');
    expect(errs(task("t1", { sources: [src("x", { archived_from: "https://a.example/" })] }))).toContain(
      'source "x" has archived_from but its url is not a web.archive.org snapshot',
    );
  });

  it("dead links are errors at every level", () => {
    const deadUrls = new Set(["https://example.org/org"]);
    expect(errs(task("t1", { sources: [org] }), { deadUrls })).toContain(
      'source "org" links to a dead page (https://example.org/org); find a working source',
    );
  });

  it("fact_sources and review notes must point at real sources and facts", () => {
    const e = errs(
      task("t1", {
        sources: [org],
        fact_sources: { timing: ["ghost"], cost: ["org"] },
        notes_for_review: [{ fact: "timing", issue: "x", values: [{ value: "1", source: "nope" }] }],
      }),
    );
    expect(e).toEqual(
      expect.arrayContaining([
        'fact_sources.timing refers to unknown source "ghost"',
        'fact_sources lists "cost", which this task does not have',
        'notes_for_review (timing) refers to unknown source "nope"',
      ]),
    );
    expect(errs(task("t1", { sources: [org, org] }))).toContain('duplicate source id "org"');
  });

  it("human_verified needs verified_by, last_verified, a source and no TODO; those fields are only for it", () => {
    expect(errs(task("t1", { verification: "human_verified", verified_by: "Owner", last_verified: "2026-12-01", sources: [org] }))).toEqual([]);
    expect(errs(task("t1", { verification: "human_verified", cost: { en: "TODO" } }))).toEqual(
      expect.arrayContaining([
        "human_verified requires verified_by",
        "human_verified requires last_verified",
        "human_verified requires at least one source",
        "human_verified but 1 TODO placeholder(s) remain",
      ]),
    );
    expect(errs(task("t1", { verified_by: "Me" }))).toContain("verified_by / last_verified are only for human_verified (set by the content owner)");
  });

  it("rejects an unknown level and unknown fact names", () => {
    expect(errs(task("t1", { verification: "verified" })).join("\n")).toMatch(/verification must be equal to one of the allowed values/);
    expect(errs(task("t1", { fact_sources: { deadline: [] } })).join("\n")).toMatch(/fact_sources must match pattern|property name must be valid|must be equal to one of the allowed values/);
  });

  it("documents: a not_applicable fact needs no source and may not be listed", () => {
    const d = (over: Record<string, unknown>) =>
      validateContent(bundle([], { documents: [{ file: "documents/d1.yaml", data: doc("d1", over) }] }))
        .errors.filter((e) => e.id === "d1")
        .map((e) => e.message);
    const base = { verification: "source_checked", sources: [heOfficial, org], apostille_needed: "not_applicable", translation_needed: "not_applicable" };
    expect(d({ ...base, fact_sources: { how_to_obtain: ["gov_he", "org"] } })).toEqual([]);
    expect(d({ ...base, fact_sources: { how_to_obtain: ["gov_he", "org"], apostille_needed: ["gov_he"] } })).toContain(
      'fact_sources lists "apostille_needed", which this document does not have',
    );
    // A real true/false still needs its sources.
    expect(d({ ...base, translation_needed: "yes", fact_sources: { how_to_obtain: ["gov_he", "org"] } }).join("\n")).toMatch(
      /source_checked: "translation_needed" needs sources from 2\+ different publishers/,
    );
    expect(d({ apostille_needed: "n/a" }).join("\n")).toMatch(/apostille_needed/);
  });

  describe("resolved review notes", () => {
    // Synthetic conflict: the law (2026-01-01) vs an organization page (2026-06-01) vs an older
    // Hebrew official page (2025-01-01).
    const lawD = { ...law, last_updated: "2026-01-01" };
    const orgD = { ...org, last_updated: "2026-06-01" };
    const govOld = { ...heOfficial, last_updated: "2025-01-01" };
    const sources = [lawD, orgD, govOld];
    const visible = { notes_if: [{ when: true, text: { en: "Another source says 60 days." } }] };
    const note = (over: Record<string, unknown>) => ({
      fact: "timing",
      issue: "sources disagree on the window",
      values: [{ value: "30 days", source: "law" }, { value: "60 days", source: "org" }],
      resolved: true,
      rule: "law_wins",
      shown_in: "notes_if",
      ...over,
    });
    const withNote = (n: object, over: Record<string, unknown> = {}) =>
      checked({ sources, fact_sources: { ...allFacts(["law", "org"]), notes_if: ["law", "org"] }, ...visible, notes_for_review: [n], ...over });

    it("a settled conflict shown in a visible field does not block source_checked", () => {
      expect(errs(withNote(note({})))).toEqual([]);
      expect(errs(withNote(note({ rule: "newer_wins", values: [{ value: "60", source: "org" }, { value: "30", source: "gov_he" }] })))).toEqual([]);
    });

    it("an open note still blocks it", () => {
      expect(errs(withNote(note({ resolved: false, rule: undefined, shown_in: undefined })))).toContain(
        "source_checked but 1 open note(s) for review remain; it must stay unverified",
      );
      expect(errs(withNote({ fact: "timing", issue: "one source" }))).toHaveLength(1);
    });

    it("law_order lets the statute settle a conflict with a regulation (owner, 2026-12-13), and only with law_wins", () => {
      const reg = { ...lawD, id: "reg" };
      const lawVsLaw = { values: [{ value: "30 days", source: "law" }, { value: "60 days", source: "reg" }] };
      const withReg = (n: object) => withNote(n, { sources: [...sources, reg], fact_sources: { ...allFacts(["law", "org"]), notes_if: ["law", "org", "reg"] } });
      expect(errs(withReg(note(lawVsLaw))).join("\n")).toMatch(/another value also rests on law text/);
      expect(errs(withReg(note({ ...lawVsLaw, law_order: "statute_over_regulation" })))).toEqual([]);
      expect(errs(withNote(note({ rule: "newer_wins", law_order: "statute_over_regulation", values: [{ value: "60", source: "org" }, { value: "30", source: "gov_he" }] }))).join("\n")).toMatch(/law_order is only for law_wins/);
    });

    it("checks the rule against the sources", () => {
      expect(errs(withNote(note({ values: [{ value: "60", source: "org" }, { value: "30", source: "law" }] })))).toContain(
        'notes_for_review (timing, resolved): law_wins: the first value\'s source ("org") must be law text',
      );
      expect(errs(withNote(note({ rule: "newer_wins", values: [{ value: "30", source: "law" }, { value: "60", source: "org" }] })))).toContain(
        'notes_for_review (timing, resolved): newer_wins: the first value\'s source ("law") must be updated later than org',
      );
      expect(errs(withNote(note({ rule: "newer_wins", values: [{ value: "60", source: "org" }, { value: "x", source: "kz" }] }), { sources: [...sources, kz] })).join("\n")).toMatch(
        /newer_wins: every value's source needs a last_updated date \(missing: kz\)/,
      );
      expect(errs(withNote(note({ values: [{ value: "30 days", source: "law" }] })))).toContain(
        "notes_for_review (timing, resolved): a resolved note needs 2+ values from different sources (the conflict)",
      );
    });

    it("never lets newer_wins settle a hard deadline", () => {
      const n = note({ rule: "newer_wins", values: [{ value: "60", source: "org" }, { value: "30", source: "gov_he" }] });
      const hard = { timing: { anchor: "arrival", offset_days: { from: 0, to: 30 }, hard_deadline: true } };
      expect(errs(withNote(n, hard)).join("\n")).toMatch(/newer_wins cannot settle a deadline/);
      expect(errs(withNote(note({}), hard))).toEqual([]);
    });

    it("accepts an owner decision whatever the sources, even on a hard deadline", () => {
      const hard = { timing: { anchor: "arrival", offset_days: { from: 0, to: 30 }, hard_deadline: true } };
      const why = { follow: "the organization", reason: "which the owner chose (synthetic)" };
      const n = note({ rule: "owner_decision", ...why, values: [{ value: "60", source: "org" }, { value: "30", source: "law" }] });
      expect(errs(withNote(n, hard))).toEqual([]);
      // The Source notes ending needs what is followed and why.
      expect(errs(withNote(note({ rule: "owner_decision", values: [{ value: "60", source: "org" }, { value: "30", source: "law" }] }), hard)).join("\n")).toMatch(
        /owner_decision: give follow .* and reason/,
      );
      expect(errs(withNote(note({ rule: "law_wins", ...why }))).join("\n")).toMatch(/follow and reason are only for owner_decision/);
      expect(errs(withNote(note({ rule: "owner_decision", shown_in: "cost" })))).toContain(
        'notes_for_review (timing, resolved): shown_in names "cost", which this item does not have',
      );
      expect(errs(withNote(note({ rule: "decided" }))).join("\n")).toMatch(/rule must be equal to one of the allowed values/);
    });

    it("needs the disclosure to exist, and the rule fields only on resolved notes", () => {
      expect(errs(withNote(note({ shown_in: "cost" })))).toContain('notes_for_review (timing, resolved): shown_in names "cost", which this item does not have');
      expect(errs(withNote(note({ rule: undefined }))).join("\n")).toMatch(/must have required property 'rule'/);
      expect(errs(withNote(note({ resolved: undefined }))).join("\n")).toMatch(/notes_for_review\/0 must NOT be valid/);
      // An unverified item may carry resolved notes too; the warning counts only open ones.
      const r = validateContent(bundle([task("t1", { sources, ...visible, notes_for_review: [note({}), { fact: "cost", issue: "one source" }] })]));
      expect(r.warnings.find((w) => w.id === "t1")?.message).toBe("unverified (1 open note for review)");
    });
  });

  it("documents: translation depends on a condition", () => {
    const d = (over: Record<string, unknown>) =>
      validateContent(bundle([], { documents: [{ file: "documents/d1.yaml", data: doc("d1", over) }] }))
        .errors.filter((e) => e.id === "d1")
        .map((e) => e.message);
    expect(d({ translation_needed: "depends", translation_condition: { en: "Only if not in English." } })).toEqual([]);
    expect(d({ translation_needed: "depends" }).join("\n")).toMatch(/must have required property 'translation_condition'/);
    expect(d({ translation_needed: "yes", translation_condition: { en: "x" } }).join("\n")).toMatch(/must NOT be valid/);
    expect(d({ translation_needed: true }).join("\n")).toMatch(/translation_needed/);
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

// Ajv runs with strictRequired: false so that `required` may name properties that are only
// declared in the parent schema (if/then/else branches, and localized.en which is only
// covered by additionalProperties). Strict mode would reject those schemas at compile time;
// these tests pin down that every such conditional requirement is still enforced.
describe("conditionally required fields (strictRequired: false)", () => {
  const opts = [
    { value: "x", label: { en: "x" } },
    { value: "y", label: { en: "y" } },
  ];
  // Each case adds one question (order 20) to an otherwise valid bundle.
  const questionCases: [string, Partial<Question> & Pick<Question, "type">, RegExp | null][] = [
    ["single with options", { type: "single", options: opts }, null],
    ["single without options", { type: "single" }, /must have required property 'options'/],
    ["multi with options", { type: "multi", options: opts }, null],
    ["multi without options", { type: "multi" }, /must have required property 'options'/],
    ["boolean with options", { type: "boolean", options: opts }, /must NOT be valid/],
    ["date with options", { type: "date", options: opts }, /must NOT be valid/],
    ["year with options", { type: "year", age_var: "a20", options: opts }, /must NOT be valid/],
    ["date with allow_unknown + unknown_label", { type: "date", allow_unknown: true, unknown_label: { en: "?" } }, null],
    ["boolean with allow_unknown", { type: "boolean", allow_unknown: true }, /must NOT be valid/],
    ["single with unknown_label", { type: "single", options: opts, unknown_label: { en: "?" } }, /must NOT be valid/],
    ["year with age_var", { type: "year", age_var: "a20" }, null],
    ["year without age_var", { type: "year" }, /must have required property 'age_var'/],
    ["year_list with age_var + item_label", { type: "year_list", age_var: "a20", item_label: { en: "Child" } }, null],
    ["year_list without age_var", { type: "year_list", item_label: { en: "Child" } }, /must have required property 'age_var'/],
    ["year_list without item_label", { type: "year_list", age_var: "a20" }, /must have required property 'item_label'/],
    ["boolean with age_var", { type: "boolean", age_var: "a20" }, /must NOT be valid/],
    ["year with item_label", { type: "year", age_var: "a20", item_label: { en: "Child" } }, /must NOT be valid/],
    ["text without en", { type: "boolean", text: { he: "x" } as never }, /\/text must have required property 'en'/],
  ];
  for (const [name, over, expected] of questionCases) {
    it(`question: ${name} -> ${expected ? "error" : "ok"}`, () => {
      const b = bundle([]);
      b.questions.push({ file: "questions/q20.yaml", data: q({ id: "q20", order: 20, ...over }) });
      const errs = validateContent(b).errors.filter((e) => e.id === "q20").map((e) => e.message);
      if (expected) expect(errs.join("\n")).toMatch(expected);
      else expect(errs).toEqual([]);
    });
  }

  const timing = (over: Record<string, unknown>) => ({ anchor: "arrival", offset_days: { from: 0, to: 1 }, hard_deadline: false, ...over });
  const taskCases: [string, Record<string, unknown>, RegExp | null][] = [
    ["fixed_date anchor with fixed_date", { timing: timing({ anchor: "fixed_date", fixed_date: "2027-01-01" }) }, null],
    ["fixed_date anchor with TODO fixed_date", { timing: timing({ anchor: "fixed_date", fixed_date: "TODO: date" }) }, null],
    ["fixed_date anchor without fixed_date", { timing: timing({ anchor: "fixed_date" }) }, /must have required property 'fixed_date'/],
    ["arrival anchor with fixed_date", { timing: timing({ fixed_date: "2027-01-01" }) }, /\/timing must NOT be valid/],
    ["task anchor with fixed_date", { timing: timing({ anchor: "task:t0", fixed_date: "2027-01-01" }) }, /\/timing must NOT be valid/],
    ["title without en", { title: { he: "x" } }, /\/title must have required property 'en'/],
    ["step without en", { steps: [{ he: "x" }] }, /\/steps\/0 must have required property 'en'/],
    ["note text without en", { notes_if: [{ when: true, text: { he: "x" } }] }, /\/notes_if\/0\/text must have required property 'en'/],
  ];
  for (const [name, over, expected] of taskCases) {
    it(`task: ${name} -> ${expected ? "error" : "ok"}`, () => {
      const errs = validateContent(bundle([task("t0"), task("t1", over)]))
        .errors.filter((e) => e.id === "t1")
        .map((e) => e.message);
      if (expected) expect(errs.join("\n")).toMatch(expected);
      else expect(errs).toEqual([]);
    });
  }

  it("document: how_to_obtain without en -> error", () => {
    const r = validateContent(bundle([], { documents: [{ file: "documents/d1.yaml", data: doc("d1", { how_to_obtain: { he: "x" } }) }] }));
    expect(messages(r).join("\n")).toMatch(/\/how_to_obtain must have required property 'en'/);
  });
});

describe("exclusive options", () => {
  const qmap = new Map(questions.map((x) => [x.id, x]));

  it("rejects an 'and' that needs an exclusive option together with another option", () => {
    const rules = [
      { and: [{ in: ["none", { var: "kids" }] }, { in: ["small", { var: "kids" }] }] },
      // nested "and" is flattened
      { and: [{ in: ["small", { var: "kids" }] }, { and: [true, { in: ["none", { var: "kids" }] }] }] },
    ];
    for (const rule of rules) {
      expect(checkRule(rule, qmap).map((p) => p.message).join("\n"), JSON.stringify(rule)).toMatch(
        /can never be true: "none" is exclusive in question "kids" and cannot be selected together with "small"/,
      );
    }
  });

  it("accepts 'or', and 'and' over non-exclusive options", () => {
    const rules = [
      { or: [{ in: ["none", { var: "kids" }] }, { in: ["small", { var: "kids" }] }] },
      { and: [{ in: ["small", { var: "kids" }] }, { in: ["big", { var: "kids" }] }] },
      { and: [{ in: ["none", { var: "kids" }] }, { "==": [{ var: "has_partner" }, true] }] },
    ];
    for (const rule of rules) expect(checkRule(rule, qmap), JSON.stringify(rule)).toEqual([]);
  });
});

describe("birth years and computed ages", () => {
  const qmap = new Map(questions.map((x) => [x.id, x]));

  it("accepts age and birth-year comparisons with numbers or TODO thresholds", () => {
    const rules = [
      { "<": [{ var: "age" }, 30] },
      { ">=": [{ var: "age" }, "TODO: threshold"] },
      { "<=": [10, { var: "age" }, 20] },
      { "<": [{ var: "birth_year" }, 1990] },
      { some: [{ var: "kid_ages" }, { "<": [{ var: "" }, "TODO: threshold"] }] },
      { all: [{ var: "kid_years" }, { ">": [{ var: "" }, 2000] }] },
      { in: [3, { var: "kid_ages" }] },
    ];
    for (const rule of rules) expect(checkRule(rule, qmap), JSON.stringify(rule)).toEqual([]);
  });

  it("flags type mismatches", () => {
    const cases: [unknown, RegExp][] = [
      [{ "<": [{ var: "age" }, "eighteen"] }, /age \(age, from birth_year\) is a number; compared with "eighteen"/],
      [{ "==": [{ var: "age" }, true] }, /is a number/],
      [{ "<": [{ var: "kid_ages" }, 5] }, /is a list .* use "some" or "all"/],
      [{ "==": [{ var: "kid_ages" }, 5] }, /is a list/],
      [{ "<": [{ var: "status" }, 5] }, /question "status" is not a number/],
      [{ some: [{ var: "kid_ages" }, { "==": [{ var: "" }, "small"] }] }, /one of the ages .* is a number/],
      [{ "<": [{ var: "ages" }, 5] }, /"ages" does not refer to a known question id or age variable/],
    ];
    for (const [rule, re] of cases) {
      expect(checkRule(rule, qmap).map((p) => p.message).join("\n"), JSON.stringify(rule)).toMatch(re);
    }
  });

  it("show_if through an age variable counts as referencing its question", () => {
    const b = bundle([]);
    b.questions.push({
      file: "questions/early.yaml",
      data: q({ id: "early", order: 4, type: "boolean", show_if: { "<": [{ var: "kid_ages" }, 1] } }),
    });
    // order 4 collides with "kids" too; only the show_if ordering error matters here.
    expect(messages(validateContent(b)).join("\n")).toMatch(/show_if references "kid_years", which is not asked before/);
  });

  it("rejects an age_var that clashes with a question id or another age_var", () => {
    const b = bundle([]);
    b.questions.push({ file: "questions/y1.yaml", data: q({ id: "y1", order: 20, type: "year", age_var: "status" }) });
    b.questions.push({ file: "questions/y2.yaml", data: q({ id: "y2", order: 21, type: "year", age_var: "age" }) });
    const all = messages(validateContent(b)).join("\n");
    expect(all).toMatch(/age_var "status" is already used by a question id/);
    expect(all).toMatch(/age_var "age" is already used by question "birth_year"/);
  });
});

describe("first action and More details (owner rules, simple view round 3)", () => {
  const errs = (over: Record<string, unknown>) => validateContent(bundle([task("t1", over)])).errors.filter((e) => e.id === "t1").map((e) => e.message).join("\n");
  const steps = (n: number) => Array.from({ length: n }, (_, k) => ({ en: `Check synthetic line ${"abcdefgh"[k]}.` }));

  it("rejects a step whose first line isn't a short action, unless it has a first_action", () => {
    expect(errs({ steps: [{ en: "The office is closed." }] })).toContain('must start with a verb that says what to do, not "The"');
    expect(errs({ steps: [{ en: "The office is closed." }], first_action: { en: "Call the synthetic office." } })).toBe("");
    expect(errs({ first_action: { en: "TODO: write it" } })).toContain("first_action.en contains a TODO");
  });

  it("rejects more than 6 lines in Do this, and line numbers that don't exist", () => {
    expect(errs({ steps: steps(6) })).toBe("");
    expect(errs({ steps: steps(8) })).toContain("Do this would show 8 lines, more than 6");
    expect(errs({ steps: steps(8), more_details: [2, 7] })).toBe("");
    expect(errs({ steps: steps(3), more_details: [4] })).toContain("name line 4, but Do this has 3");
    expect(errs({ steps: steps(8), more_details: [1, 7] })).toContain("own first action (line 1)");
    expect(errs({ steps: steps(8), more_details: [2, 7], more_if_full: [2] })).toContain("name the same line twice");
  });
});

describe("TODO placeholders in text readers see (B1.1)", () => {
  it("are errors in a task's title, steps, where, cost and notes", () => {
    const r = validateContent(
      bundle([
        task("t1", {
          title: { en: "TODO: title" },
          steps: [{ en: "Check the synthetic step." }, { en: "TODO: the form" }],
          where: { office: { en: "TODO: office" }, online_url: "TODO: url" },
          cost: { en: "TODO: fee" },
          notes_if: [{ when: true, text: { en: "TODO: note" } }],
        }),
      ]),
    );
    const msgs = r.errors.filter((e) => e.id === "t1").map((e) => e.message.split(" ")[0]);
    expect(msgs).toEqual(["title.en", "steps[1].en", "where.office.en", "where.online_url", "cost.en", "notes_if[0].text.en"]);
  });

  it("are errors in a whenever step's trigger", () => {
    const r = validateContent(bundle([task("t1", { timing: { anchor: "whenever", trigger: { en: "TODO: when" } } })]));
    expect(r.errors.filter((e) => e.id === "t1").map((e) => e.message.split(" ")[0])).toEqual(["timing.trigger.en"]);
  });

  it("are fine in review notes", () => {
    const r = validateContent(bundle([task("t1", { notes_for_review: [{ fact: "steps", issue: "TODO: find the form" }] })]));
    expect(r.errors).toEqual([]);
  });
});

describe("questions with TODO placeholders", () => {
  it("are errors in an option label, which readers see", () => {
    const b = bundle([]);
    b.questions.push({
      file: "questions/st.yaml",
      data: q({ id: "st", order: 20, type: "single", options: [
        { value: "todo_a", label: { en: "TODO: category" } },
        { value: "unsure", label: { en: "Not sure" } },
      ] }),
    });
    const r = validateContent(b);
    expect(r.errors.map((e) => `${e.id}:${e.message.split(" ")[0]}`)).toEqual(["st:options[0].label.en"]);
  });
});

describe("'not sure' options and skipped answers", () => {
  const withUnsure = q({
    id: "basis", order: 20, type: "single", required: true,
    options: [{ value: "x", label: { en: "X" } }, { value: "unsure", label: { en: "Not sure" }, unknown: true }],
  });

  it("rules cannot test for a 'not sure' option", () => {
    const qmap = new Map([...questions, withUnsure].map((x) => [x.id, x]));
    expect(checkRule({ "==": [{ var: "basis" }, "x"] }, qmap)).toEqual([]);
    expect(checkRule({ "==": [{ var: "basis" }, "unsure"] }, qmap).map((p) => p.message).join("\n")).toMatch(
      /"unsure" in question "basis" means "I don't know"; the engine handles/,
    );
  });

  it("'unknown' is only for single questions, at most one, not every option", () => {
    const b = bundle([]);
    b.questions.push({
      file: "questions/m.yaml",
      data: q({ id: "m", order: 20, type: "multi", options: [{ value: "a", label: { en: "a" }, unknown: true }, { value: "b", label: { en: "b" } }] }),
    });
    b.questions.push({
      file: "questions/s.yaml",
      data: q({ id: "s", order: 21, type: "single", options: [{ value: "a", label: { en: "a" }, unknown: true }, { value: "b", label: { en: "b" }, unknown: true }] }),
    });
    const all = messages(validateContent(b)).join("\n");
    expect(all).toMatch(/"unknown" is only meaningful on single questions/);
    expect(all).toMatch(/only one option can be "unknown"/);
    expect(all).toMatch(/every option is "unknown"/);
  });
});

describe("arrival date question", () => {
  it("is required, as a date question", () => {
    const missing = bundle([]);
    missing.questions = missing.questions.filter((f) => (f.data as Question).id !== "arrival_date");
    expect(messages(validateContent(missing))).toContain('a date question with id "arrival_date" is required (timing.anchor "arrival" uses it)');
  });
});

describe("whenever steps (timing.anchor whenever)", () => {
  const w = (id: string, timing: Record<string, unknown> = { anchor: "whenever", trigger: { en: "Before you sign any lease" } }) => task(id, { timing });
  it("accepts a trigger with no offsets or deadline", () => {
    expect(messages(validateContent(bundle([w("w1")])))).toEqual([]);
  });
  it("needs a trigger, and takes no offsets or deadline", () => {
    expect(validateContent(bundle([w("w1", { anchor: "whenever" })])).errors.length).toBeGreaterThan(0);
    expect(validateContent(bundle([w("w1", { anchor: "whenever", trigger: { en: "x" }, offset_days: { from: 0, to: 1 }, hard_deadline: false })])).errors.length).toBeGreaterThan(0);
  });
  it("a dated step needs offsets and a deadline flag, and no trigger", () => {
    expect(validateContent(bundle([task("t1", { timing: { anchor: "arrival" } })])).errors.length).toBeGreaterThan(0);
    expect(validateContent(bundle([task("t1", { timing: { anchor: "arrival", offset_days: { from: 0, to: 1 }, hard_deadline: false, trigger: { en: "x" } } })])).errors.length).toBeGreaterThan(0);
  });
  it("rejects a timing anchor on a whenever step", () => {
    const r = validateContent(bundle([w("w1"), task("t1", { timing: { anchor: "task:w1", offset_days: { from: 0, to: 1 }, hard_deadline: false } })]));
    expect(messages(r).some((m) => m.includes('which has no date ("whenever")'))).toBe(true);
  });
});


describe("timing.first_due and arrives_between", () => {
  const fixed = { anchor: "fixed_date", fixed_date: { month_day: "12-31" }, offset_days: { from: -30, to: 0 }, hard_deadline: true };
  const errors = (...t: object[]) => validateContent(bundle(t)).errors.map((e) => e.message).join("\n");
  const first = (ref: string, more: object = { repeat: "yearly" }) => task("p1", { timing: { ...fixed, ...more, first_due: { task: ref, by: "06-30" } } });
  it("first_due needs a yearly step and another, single task", () => {
    expect(errors(first("t2"), task("t2"))).toBe("");
    expect(errors(first("t2", {}), task("t2"))).toMatch(/first_due needs timing.repeat/);
    expect(errors(first("nope"))).toMatch(/first_due.task must be another task/);
    expect(errors(first("p1"))).toMatch(/first_due.task must be another task/);
    expect(errors(first("t2"), task("t2", { timing: { ...fixed, repeat: "yearly" } }))).toMatch(/no single done date/);
  });
  it("arrives_between runs forward within one year, and not on a yearly step", () => {
    expect(errors(task("t2", { arrives_between: { from: "02-09", to: "08-31" } }))).toBe("");
    expect(errors(task("t2", { arrives_between: { from: "09-01", to: "02-09" } }))).toMatch(/from is after to/);
    expect(errors(task("t2", { arrives_between: { from: "02-09", to: "08-31" }, timing: { ...fixed, repeat: "yearly" } }))).toMatch(/not supported on a yearly/);
  });
});

describe("yearly steps (timing.repeat yearly)", () => {
  const yearly = (id: string, timing: Record<string, unknown> = { anchor: "fixed_date", fixed_date: { month_day: "04-15" }, offset_days: { from: -30, to: 0 }, hard_deadline: true, repeat: "yearly" }) => task(id, { timing });
  it("accepts a fixed month_day date", () => {
    expect(messages(validateContent(bundle([yearly("y1")])))).toEqual([]);
  });
  it("rejects other anchors, a plain date and 29 February", () => {
    expect(validateContent(bundle([yearly("y1", { anchor: "arrival", offset_days: { from: 0, to: 1 }, hard_deadline: false, repeat: "yearly" })])).errors.length).toBeGreaterThan(0);
    expect(validateContent(bundle([yearly("y1", { anchor: "fixed_date", fixed_date: "2027-04-15", offset_days: { from: 0, to: 1 }, hard_deadline: false, repeat: "yearly" })])).errors.length).toBeGreaterThan(0);
    expect(validateContent(bundle([yearly("y1", { anchor: "fixed_date", fixed_date: { month_day: "02-29" }, offset_days: { from: 0, to: 1 }, hard_deadline: false, repeat: "yearly" })])).errors.length).toBeGreaterThan(0);
  });
  it("rejects a step timed from, or requiring, a yearly step", () => {
    const anchored = validateContent(bundle([yearly("y1"), task("t1", { timing: { anchor: "task:y1", offset_days: { from: 0, to: 1 }, hard_deadline: false } })]));
    expect(messages(anchored).some((m) => m.includes("repeats every year"))).toBe(true);
    const required = validateContent(bundle([yearly("y1"), task("t1", { requires: ["y1"] })]));
    expect(messages(required).some((m) => m.includes("repeats every year"))).toBe(true);
  });
});

describe("current_amounts (owner decision 2026-12-13)", () => {
  it("must name one of the task's own sources", () => {
    // Synthetic source with a fake URL.
    const s1 = { id: "s1", url: "https://example.org/s1", title: "s1", publisher: "s1", kind: "organization", language: "en", last_updated: null, fetched: "2026-12-09" };
    const t = task("t1", { sources: [s1] });
    expect(messages(validateContent(bundle([{ ...t, current_amounts: { source: "s1" } }])))).toEqual([]);
    expect(messages(validateContent(bundle([{ ...t, current_amounts: { source: "nope" } }]))).join("\n")).toMatch(/current_amounts.source "nope" is not one of this task's sources/);
  });
});

describe("audit 2026-12-23 (#15)", () => {
  const fixed = (over: Record<string, unknown>, timing: Record<string, unknown> = {}) =>
    task("t1", { timing: { anchor: "fixed_date", fixed_date: { month_day: "04-15" }, offset_days: { from: -30, to: 0 }, hard_deadline: true, ...timing }, ...over });
  const yearlyWarnings = (t: object) => validateContent(bundle([t])).warnings.filter((w) => w.message.includes("timing.repeat"));
  it.each(["Pay it each tax year.", "Register again every year.", "This is a yearly report."])("warns about a dated step that says it comes back but doesn't repeat: %s", (text) => {
    expect(yearlyWarnings(fixed({ summary: { en: text } }))).toHaveLength(1);
    expect(yearlyWarnings(fixed({ steps: [{ en: text }] }))).toHaveLength(1);
    expect(yearlyWarnings(fixed({ summary: { en: text } }, { repeat: "yearly" }))).toHaveLength(0);
    expect(yearlyWarnings(task("t1", { summary: { en: text } }))).toHaveLength(0);
  });
  it("rejects requiring a step that is timed per birthday: the order would be silently dropped", () => {
    const b = task("b1", { timing: { anchor: "birthday", birthday: { question: "kid_years", age: 16 }, offset_days: { from: 0, to: 364 }, hard_deadline: false } });
    expect(messages(validateContent(bundle([b, task("t1", { requires: ["b1"] })]))).some((m) => m.includes('requires "b1", which is timed per birthday'))).toBe(true);
  });
});
