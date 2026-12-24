// Plain-English explanations of rules, answers and checklist decisions. Used by the demo
// CLI, and meant for the UI's "why is this here?" later. English only for now.

import { referencedQuestionIds, ruleVars, usesAge } from "../content/jsonlogic-check";
import type { AnswerValue, Answers, JsonLogicRule, Question, Task } from "../content/types";
import type { AgeReference, Checklist, ChecklistItem } from "./checklist";
import { possibleAges, type RuleResult } from "./rules";

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);

function lit(x: unknown): string {
  if (typeof x === "string") return x.startsWith("TODO") ? `[${x}]` : `"${x}"`;
  return JSON.stringify(x);
}

const COMPARE: Record<string, string> = { "<": "<", "<=": "≤", ">": ">", ">=": "≥", "==": "is", "===": "is", "!=": "is not", "!==": "is not" };

/** A JSON Logic rule as a short readable phrase, e.g. `shipping includes "goods" and age ≥ 65`. */
export function describeRule(rule: unknown): string {
  if (rule === true) return "always";
  if (rule === false) return "never";
  return phrase(rule, "it");
}

function phrase(rule: unknown, item: string): string {
  if (typeof rule === "boolean") return rule ? "yes" : "no";
  if (!isObj(rule) || Object.keys(rule).length !== 1) return Array.isArray(rule) ? rule.map((r) => phrase(r, item)).join(", ") : lit(rule);
  const op = Object.keys(rule)[0];
  const raw = rule[op];
  const args = Array.isArray(raw) ? raw : [raw];
  const d = (x: unknown) => phrase(x, item);
  const group = (x: unknown) => {
    const s = d(x);
    return isObj(x) && ["and", "or"].includes(Object.keys(x)[0]) ? `(${s})` : s;
  };

  switch (op) {
    case "var": {
      const name = Array.isArray(raw) ? raw[0] : raw;
      return name === "" || name == null ? item : String(name);
    }
    case "and":
      return args.map(group).join(" and ");
    case "or":
      return args.map(group).join(" or ");
    case "!":
      return `not ${group(args[0])}`;
    case "!!":
      return d(args[0]);
    case "in":
      if (Array.isArray(args[1])) return `${d(args[0])} is one of ${args[1].map(lit).join(", ")}`;
      return `${d(args[1])} includes ${d(args[0])}`;
    case "some":
    case "all":
    case "none": {
      const quant = { some: "any", all: "every one", none: "none" }[op];
      return `${quant} of ${d(args[0])} has ${phrase(args[1], "it")}`;
    }
    case "if": {
      const parts: string[] = [];
      for (let i = 0; i + 1 < args.length; i += 2) parts.push(`if ${d(args[i])} then ${d(args[i + 1])}`);
      if (args.length % 2 === 1) parts.push(`otherwise ${d(args[args.length - 1])}`);
      return parts.join(", ");
    }
    default:
      if (op in COMPARE) {
        if (args.length === 3) return `${d(args[0])} ${COMPARE[op]} ${d(args[1])} ${COMPARE[op]} ${d(args[2])}`;
        return `${d(args[0])} ${COMPARE[op]} ${d(args[1])}`;
      }
      if (typeof raw !== "object" || raw === null) return `${op}(${lit(raw)})`;
      return `${op}(${args.map(d).join(", ")})`;
  }
}

function ages(year: number, refDate: string): string {
  const a = possibleAges(year, refDate);
  return a.length === 1 ? `age ${a[0]}` : `age ${a[0]} or ${a[1]}`;
}

/** An answer as the user would recognise it. */
export function describeAnswer(q: Question, answer: AnswerValue | undefined, refDate: string, hidden = false): string {
  if (hidden) return "not asked";
  const a = answer ?? null;
  const label = (v: string) => q.options?.find((o) => o.value === v)?.label.en ?? v;
  if (a === null) return q.type === "date" && q.allow_unknown ? "not decided" : "skipped";
  switch (q.type) {
    case "boolean":
      return a ? "yes" : "no";
    case "single":
      return label(a as string);
    case "multi":
      return (a as string[]).map(label).join(", ");
    case "year":
      return `${a} (${ages(a as number, refDate)} on ${refDate})`;
    case "year_list": {
      const list = a as (number | null)[];
      if (list.length === 0) return "none";
      return `${list.map((y) => (y === null ? "birth year not given" : `${y} (${ages(y, refDate)})`)).join(", ")} — ages on ${refDate}`;
    }
    default:
      return String(a);
  }
}

const AGE_BASE_TEXT = {
  arrival: "the arrival date",
  today: "today",
  window_start: "the day this task's window opens",
} as const;

function describeAgeReference(ref: AgeReference): string {
  const on = ref.ageOn;
  const base =
    typeof on === "string"
      ? AGE_BASE_TEXT[on]
      : `${on.month_day} of the ${on.year_starts && on.year_starts !== "01-01" ? `year starting ${on.year_starts}` : "calendar year"}` +
        `${on.years_ahead ? ` + ${on.years_ahead}` : ""} containing ${AGE_BASE_TEXT[on.base ?? "arrival"]}`;
  const fallback =
    ref.ageReferenceFallback === "arrival_unknown"
      ? " (arrival date not set; counted from today)"
      : ref.ageReferenceFallback === "window_start_unknown"
        ? " (window can't be placed; used the arrival date instead)"
        : "";
  return `ages on ${base}, ${ref.ageReferenceDate}${fallback}`;
}

const MAYBE_TEXT: Record<NonNullable<RuleResult["reason"]>, string> = {
  unknown_answers: "the answer depends on information you skipped or aren't sure of",
  placeholder: "the rule still has a TODO placeholder",
  too_many_combinations: "too many unknown answers to check every combination",
  rule_error: "the rule failed to evaluate (content bug)",
};

interface ExplainInput {
  questions: Question[];
  answers: Answers;
  checklist: Checklist;
}

function answerLines(rule: JsonLogicRule, ref: AgeReference, input: ExplainInput, only?: string[]): string[] {
  const qs = new Map(input.questions.map((q) => [q.id, q]));
  const hidden = new Set(input.checklist.hiddenQuestions);
  const ids = only ?? [...referencedQuestionIds(rule, ruleVars(input.questions))].filter((id) => qs.has(id)).sort();
  return ids.map((id) => `${id}: ${describeAnswer(qs.get(id)!, input.answers[id], ref.ageReferenceDate, hidden.has(id))}`);
}

/** The part of the year a task is for (Task.arrives_between), if it has one. */
function arrivalLine(task: Task, input: ExplainInput): string[] {
  const p = task.arrives_between;
  return p ? [`only for arrivals from ${p.from} to ${p.to}, until ${p.to} of that year (arrival: ${input.checklist.arrivalDate ?? "not decided"})`] : [];
}

/** Why a task is on the checklist (or marked might apply), as lines of text. */
export function explainItem(item: ChecklistItem, input: ExplainInput): string[] {
  const rule = item.task.applies_if;
  if (rule === true && !item.task.arrives_between) return ["applies to everyone"];
  const lines = [`rule: ${describeRule(rule)}`, ...arrivalLine(item.task, input)];
  const vars = ruleVars(input.questions);
  if (item.status === "applies") {
    const used = answerLines(rule, item, input);
    if (used.length) lines.push(`your answers: ${used.join("; ")}`);
  } else {
    lines.push(`might apply: ${MAYBE_TEXT[item.maybeReason ?? "unknown_answers"]}`);
    if (item.uncertainQuestions.length) lines.push(`depends on: ${answerLines(rule, item, input, item.uncertainQuestions).join("; ")}`);
  }
  if (usesAge(rule, vars)) lines.push(describeAgeReference(item));
  return lines;
}

/** Why a task is not on the checklist. */
export function explainExcluded(entry: Checklist["excluded"][number], input: ExplainInput): string[] {
  const rule = entry.task.applies_if;
  if (rule === false) return ["never applies (rule is false)"];
  const lines = [`rule: ${describeRule(rule)}`, ...arrivalLine(entry.task, input)];
  const used = answerLines(rule, entry, input);
  if (used.length) lines.push(`your answers: ${used.join("; ")}`);
  if (usesAge(rule, ruleVars(input.questions))) lines.push(describeAgeReference(entry));
  return lines;
}
