// SYNTHETIC TEST CONTENT. Ids, rules, age thresholds, offsets and dates below are made-up
// test data chosen to exercise the engine; none of them is a real-world fact.

import type { ContentBundle, Question, Task } from "../../src/content/types";

const label = (en: string) => ({ en });
const q = (over: Partial<Question> & Pick<Question, "id" | "order" | "type">): Question => ({
  text: label("Q"),
  required: false,
  sensitive: false,
  ...over,
});

export const questions: Question[] = [
  q({ id: "arrival_date", order: 1, type: "date", required: true, allow_unknown: true }),
  q({
    id: "status",
    order: 2,
    type: "single",
    required: true,
    options: [
      { value: "status_a", label: label("A") },
      { value: "status_b", label: label("B") },
      { value: "unsure", label: label("Not sure"), unknown: true },
    ],
  }),
  q({ id: "birth_year", order: 3, type: "year", sensitive: true, age_var: "age" }),
  q({ id: "has_partner", order: 4, type: "boolean", sensitive: true }),
  q({ id: "children", order: 5, type: "year_list", sensitive: true, age_var: "children_ages", item_label: label("Child") }),
  q({
    id: "work",
    order: 6,
    type: "multi",
    sensitive: true,
    options: [
      { value: "employee", label: label("Employee") },
      { value: "self_employed", label: label("Self-employed") },
      { value: "retired", label: label("Retired") },
      { value: "student", label: label("Student") },
      { value: "not_working", label: label("Not working"), exclusive: true },
    ],
  }),
  q({
    id: "shipping",
    order: 7,
    type: "multi",
    options: [
      { value: "goods", label: label("Goods") },
      { value: "vehicle", label: label("Vehicle") },
      { value: "neither", label: label("Neither"), exclusive: true },
    ],
  }),
];

type TaskOver = Partial<Omit<Task, "timing">> & { timing?: Partial<Task["timing"]> };

export function task(id: string, over: TaskOver = {}): Task {
  const { timing, ...rest } = over;
  return {
    id,
    title: label(id),
    category: "id-docs",
    summary: label("S"),
    steps: [label("Check the synthetic step.")],
    applies_if: true,
    priority: "important",
    requires: [],
    documents: [],
    verification: "unverified",
    verified_by: null,
    last_verified: null,
    sources: [],
    ...rest,
    timing: { anchor: "arrival", offset_days: { from: 0, to: 30 }, hard_deadline: false, ...timing },
  };
}

const at = (from: number, to: number) => ({ offset_days: { from, to } });
const inWork = (v: string) => ({ in: [v, { var: "work" }] });

export const tasks: Task[] = [
  task("prep_docs", { priority: "critical", timing: at(-60, -14), documents: ["doc_a"] }),
  task("register", { priority: "critical", timing: { ...at(0, 7), hard_deadline: true }, requires: ["prep_docs"], documents: ["doc_a", "doc_b"] }),
  task("health_fund", { timing: { anchor: "task:register", ...at(0, 14) } }),
  task("bank", { timing: at(0, 30), requires: ["register"] }),
  task("partner_docs", { applies_if: { "==": [{ var: "has_partner" }, true] }, timing: at(-30, -1) }),
  task("young_children", {
    applies_if: { some: [{ var: "children_ages" }, { "<": [{ var: "" }, 6] }] },
    timing: at(7, 60),
    requires: ["register"],
  }),
  task("any_children", {
    applies_if: { some: [{ var: "children_ages" }, { ">=": [{ var: "" }, 0] }] },
    timing: at(14, 90),
    requires: ["register"],
  }),
  task("senior", { applies_if: { ">=": [{ var: "age" }, 65] }, timing: at(31, 120) }),
  task("young_adult", {
    applies_if: { and: [{ ">=": [{ var: "age" }, 18] }, { "<": [{ var: "age" }, 27] }] },
    timing: at(30, 90),
  }),
  task("self_employed", {
    applies_if: inWork("self_employed"),
    priority: "critical",
    timing: { ...at(0, 30), hard_deadline: true },
    requires: ["register"],
  }),
  task("employee", { applies_if: inWork("employee"), timing: at(0, 30) }),
  task("student", { applies_if: inWork("student"), timing: at(7, 45) }),
  task("retired", { applies_if: inWork("retired"), priority: "optional", timing: at(31, 90) }),
  task("shipping_goods", {
    applies_if: { in: ["goods", { var: "shipping" }] },
    timing: at(-90, 60),
    notes_if: [{ when: { in: ["vehicle", { var: "shipping" }] }, text: label("vehicle note") }],
  }),
  task("status_a_only", { applies_if: { "==": [{ var: "status" }, "status_a"] }, timing: at(0, 30) }),
  task("annual_report", {
    applies_if: inWork("self_employed"),
    timing: { anchor: "fixed_date", fixed_date: "2027-04-30", ...at(-30, 0), hard_deadline: true },
  }),
  task("later_review", { priority: "optional", timing: at(200, 365) }),
];

export const content = { questions, tasks };

/** The same content as a validator bundle, to check the fixture itself is valid content. */
export function asBundle(): ContentBundle {
  const doc = (id: string) => ({
    id,
    title: label("D"),
    how_to_obtain: label("H"),
    apostille_needed: false,
    translation_needed: "no",
    verification: "unverified",
    verified_by: null,
    last_verified: null,
    sources: [],
  });
  return {
    questions: questions.map((data) => ({ file: `questions/${data.id}.yaml`, data })),
    tasks: tasks.map((data) => ({ file: `tasks/x/${data.id}.yaml`, data })),
    documents: ["doc_a", "doc_b"].map((id) => ({ file: `documents/${id}.yaml`, data: doc(id) })),
  };
}
