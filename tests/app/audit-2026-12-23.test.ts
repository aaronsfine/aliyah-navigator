// Audit 2026-12-23, #4, #5, #8, #9, #10, #11 and #12. All answers here are synthetic.

import { describe, expect, it } from "vitest";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Question, Task } from "../../src/content/types";
import { buildChecklist } from "../../src/engine";
import { homeView } from "../../src/app/home";
import { planChecklist } from "../../src/app/plan";
import { renderChecklist, renderHome, renderQuestion, renderStep } from "../../src/app/render";
import { emptyState, markDone, markNotDone, parseState, serializeState, setAnswer, settleYearly, setReview, skip, type AppState } from "../../src/app/state";
import { buildChecklistTool } from "../../mcp/src/navigator";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const TODAY = "2026-12-23";
const stateOf = (answers: Record<string, unknown>, more: Partial<AppState> = {}): AppState => ({ ...emptyState(), answers, finished: true, ...more }) as AppState;
const build = (s: AppState) => buildChecklist(repo, { answers: s.answers, today: TODAY, completed: s.completed });
const home = (s: AppState) => homeView(planChecklist(build(s), s, TODAY), s.skipped ?? {}, TODAY);
const find = (s: AppState, id: string) => build(s).items.find((i) => i.task.id === id);
const textOf = (h: { value: string }) => h.value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const single = { aliyah_basis: "oleh", birth_year: 1985, sex: "male", marital_status: "no_partner", children: [], work_situation: ["employee"] };

describe("a status the guide doesn't cover (#4)", () => {
  const s = stateOf({ ...single, aliyah_basis: "not_covered", arrival_date: "2027-02-01" });
  it("home and All my steps say so, never that nothing is due", () => {
    for (const out of [renderHome(repo, s, TODAY), renderChecklist(repo, s, TODAY)]) {
      expect(textOf(out)).toContain("This guide doesn't cover your situation yet".replace("'", "&#39;"));
      expect(textOf(out)).not.toMatch(/Nothing is due soon|these don&#39;t apply to you/);
      expect(out.value).toContain('data-action="goto-question" data-q="aliyah_basis"');
    }
  });
  it("so does the MCP checklist", () => {
    expect(buildChecklistTool(repo, s.answers, TODAY).text).toMatch(/doesn't cover/);
  });
  it("others don't see it", () => {
    expect(renderHome(repo, stateOf({ ...single, arrival_date: "2027-02-01" }), TODAY).value).not.toContain("cover your situation");
  });
});

describe("Not sure on a passed step (#5)", () => {
  const base = stateOf({ ...single, arrival_date: "2026-09-26" });
  const plan = planChecklist(build(base), base, TODAY);
  const unsure = stateOf(base.answers, { review: Object.fromEntries(plan.review.map((p) => [p.item.task.id, "not_sure" as const])) });
  it("doesn't push steps that are due now off the home screen", () => {
    expect(home(base).hero!.item.window!.toDate! >= TODAY).toBe(true);
    expect(home(unsure).hero!.item.task.id).toBe(home(base).hero!.item.task.id);
    expect(home(unsure).then!.item.task.id).toBe(home(base).then!.item.task.id);
  });
  it("still comes up as the next step once the open ones are set aside", () => {
    const now = planChecklist(build(unsure), unsure, TODAY).now.map((p) => p.item.task.id);
    const s = now.reduce((acc, id) => skip(acc, id, TODAY), unsure);
    expect(home(s).hero).toMatchObject({ passed: true, review: "not_sure" });
  });
});

describe("a step that a legal deadline is counted from asks for its date (#8)", () => {
  const me = { ...single, work_situation: ["self_employed"] };
  const open = stateOf({ ...me, arrival_date: "2026-12-01" });
  it("next to Done on its page, with no date filled in", () => {
    const out = renderStep(repo, open, TODAY, "tax_open_business_file").value;
    expect(out).toMatch(/<input type="date" name="done-on"[^>]*max="2026-12-23"/);
    expect(out).not.toMatch(/name="done-on"[^>]*value=/);
    expect(textOf({ value: out })).toContain("is counted from it");
  });
  it("and next to Yes, once its time has passed", () => {
    const late = stateOf({ ...me, arrival_date: "2026-06-01" });
    expect(renderStep(repo, late, TODAY, "tax_open_business_file").value).toMatch(/review-box[\s\S]*name="done-on"[\s\S]*data-action="review-yes"/);
  });
  it("also when only the pension's first deadline still depends on it (2026-12-24)", () => {
    const s = stateOf({ ...me, arrival_date: "2026-03-01" }, { completed: { btl_open_self_employed_file: "2026-08-10" } });
    const out = textOf(renderStep(repo, s, TODAY, "tax_open_business_file"));
    expect(out).toContain("depends on it");
    expect(find(s, "work_pension_self_employed@2026")).toBeDefined();
    const opened = markDone(s, "tax_open_business_file", "2026-08-10");
    expect(find(opened, "work_pension_self_employed@2026")).toBeUndefined();
    expect(find(opened, "work_pension_self_employed@2027")).toBeDefined();
  });
  it("other steps don't ask", () => {
    expect(renderStep(repo, open, TODAY, "health_register_fund").value).not.toContain('name="done-on"');
    expect(renderStep(repo, open, TODAY, "banking_open_account").value).not.toContain('name="done-on"');
  });
});

describe("a yearly step marked before the arrival date was known (#9)", () => {
  const id = "tax_us_return_and_fbar";
  const before = stateOf({ ...single, us_person: "yes" });
  const arrive = (s: AppState) => settleYearly(setAnswer(s, "arrival_date", "2027-02-01"), repo.tasks);
  it("keeps the date on its first year, and can be undone", () => {
    const s = arrive(markDone(before, id, TODAY));
    expect(s.completed).toEqual({ [`${id}@2027`]: TODAY });
    expect(find(s, `${id}@2027`)!.completedOn).toBe(TODAY);
    expect(find(markNotDone(s, `${id}@2027`), `${id}@2027`)!.completedOn).toBeNull();
    expect(find(setReview(s, `${id}@2027`, "no"), `${id}@2027`)!.completedOn).toBeNull();
  });
  it("moves Not now and a review answer the same way, and never replaces the year's own answer", () => {
    expect(arrive(skip(before, id, TODAY)).skipped).toEqual({ [`${id}@2027`]: TODAY });
    expect(arrive(stateOf(before.answers, { review: { [id]: "not_sure" } })).review).toEqual({ [`${id}@2027`]: "not_sure" });
    expect(arrive(stateOf(before.answers, { completed: { [id]: "2026-01-01", [`${id}@2027`]: TODAY } })).completed).toEqual({ [`${id}@2027`]: TODAY });
  });
  it("also for data stored earlier", () => {
    const old = stateOf({ ...before.answers, arrival_date: "2027-02-01" }, { completed: { [id]: TODAY } });
    expect(parseState(serializeState(old), repo, TODAY).completed).toEqual({ [`${id}@2027`]: TODAY });
  });
  it("leaves it alone while arrival isn't decided", () => {
    expect(settleYearly(markDone(before, id, TODAY), repo.tasks).completed).toEqual({ [id]: TODAY });
  });
});

describe("the first IDF notice, for parents aged 18 to 21 (#10)", () => {
  // As army_check_service_obligation says: single men are drafted; married with children, and mothers, are not.
  const id = "army_tzav_rishon_after_aliyah";
  const status = (over: Record<string, unknown>) => find(stateOf({ ...single, arrival_date: "2027-02-01", birth_year: 2007, children: [2026], ...over }), id)?.status;
  it("is on the list of an unmarried father", () => {
    expect(status({})).toBe("applies");
    expect(status({ marital_status: "partner_not_married" })).toBe("applies");
  });
  it("is not on the list of a married father or a mother", () => {
    expect(status({ marital_status: "married" })).toBeUndefined();
    expect(status({ sex: "female" })).toBeUndefined();
  });
  it("might apply when it isn't known whether a father is married", () => {
    expect(status({ marital_status: null })).toBe("maybe");
  });
});

describe("answers that contradict each other (#11)", () => {
  const s = (over: Record<string, unknown>) => stateOf({ ...single, arrival_date: "2026-11-01", us_person: "no", other_citizenships: ["us"], ...over });
  it("US citizen in one answer and not in the other: pointed out on home and All my steps", () => {
    for (const out of [renderHome(repo, s({}), TODAY).value, renderChecklist(repo, s({}), TODAY).value]) {
      expect(out).toContain("Two of your answers don't fit together");
      expect(out).toContain('data-q="us_person"');
      expect(out).toContain('data-q="other_citizenships"');
    }
  });
  it.each([{ us_person: "yes" }, { us_person: null }, { other_citizenships: ["none"] }, { other_citizenships: null }])("not for %j", (over) => {
    expect(renderHome(repo, s(over), TODAY).value).not.toContain("fit together");
  });
});

describe("skipping a question that has an answer (#12)", () => {
  const q = repo.questions.find((x) => x.id === "birth_year")!;
  it("the button says that it removes the answer", () => {
    expect(renderQuestion(repo, stateOf({ birth_year: 1985 }), TODAY, q).value).toMatch(/data-action="skip">Remove my answer</);
    expect(renderQuestion(repo, stateOf({ birth_year: null }), TODAY, q).value).toMatch(/data-action="skip">Skip this question</);
    expect(renderQuestion(repo, emptyState(), TODAY, q).value).toMatch(/data-action="skip">Skip this question</);
  });
});
