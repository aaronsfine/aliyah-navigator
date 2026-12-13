// zod schemas for the tools' inputs and outputs. The SDK turns each into the JSON Schema the model
// sees in tools/list, and checks every call against it before our code runs (a mismatch comes
// back to the model as an isError result naming the field).

import { z } from "zod";
import type { Question } from "../../src/content/types";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
export const isoDate = z.string().regex(ISO_DATE, "a date such as 2027-03-01 (YYYY-MM-DD)");

/** One question's answer, typed from the content (design choice: "typed from content"). */
function answerSchema(q: Question): z.ZodType {
  const values = (q.options ?? []).map((o) => o.value) as [string, ...string[]];
  const base = (() => {
    switch (q.type) {
      case "single":
        return z.enum(values);
      case "multi":
        return z.array(z.enum(values)).min(1);
      case "boolean":
        return z.boolean();
      case "date":
        return isoDate;
      case "year":
        return z.number().int();
      case "year_list":
        return z.array(z.number().int().nullable());
    }
  })();
  const help = q.help ? ` ${q.help.en}` : "";
  const options = q.options ? ` Options: ${q.options.map((o) => `${o.value} = ${o.label.en}`).join("; ")}.` : "";
  return base
    .nullable()
    .optional()
    .describe(`${q.text.en}${help}${options}${q.sensitive ? " Sensitive: only if the person offers it." : ""}`);
}

/** The answers object: one optional property per question; unknown ids are rejected. */
export function answersSchema(questions: Question[]) {
  return z
    .object(Object.fromEntries(questions.map((q) => [q.id, answerSchema(q)])))
    .strict()
    .describe("The person's answers, by question id. Leave out what isn't known: those steps come back as 'might apply'.");
}

// ---------------------------------------------------------------- outputs

const source = z.object({
  title: z.string(),
  publisher: z.string(),
  kind: z.enum(["official", "law", "kol_zchut", "organization"]),
  language: z.string(),
  url: z.string(),
  last_updated: z.string().nullable(),
  fetched: z.string(),
});
const verification = z.enum(["unverified", "source_checked", "human_verified"]);

export const listQuestionsOutput = {
  questions: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      help: z.string().optional(),
      type: z.enum(["single", "multi", "boolean", "date", "year", "year_list"]),
      required: z.boolean(),
      sensitive: z.boolean(),
      options: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      conditional: z.boolean(),
      asked_when: z.string().optional(),
    }),
  ),
  disclaimer: z.string(),
};

export const checklistOutput = {
  today: z.string(),
  arrival_date: z.string().nullable(),
  sections: z.array(
    z.object({
      section: z.string(),
      steps: z.array(
        z.object({
          id: z.string(),
          task_id: z.string(),
          title: z.string(),
          section: z.string(),
          timing_kind: z.string(),
          when: z.string(),
          from_date: z.string().nullable(),
          to_date: z.string().nullable(),
          passed: z.boolean(),
          applies: z.enum(["yes", "might"]),
          depends_on: z.array(z.string()),
          notes: z.array(z.object({ text: z.string(), applies: z.enum(["yes", "might"]) })),
          verification,
          sources_label: z.string(),
          main_source: source.nullable(),
        }),
      ),
    }),
  ),
  step_count: z.number(),
  disclaimer: z.string(),
};

export const stepOutput = {
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  steps: z.array(z.string()),
  timing: z.string(),
  where: z.object({ office: z.string().optional(), online_url: z.string().optional(), appointment_required: z.string().optional() }).nullable(),
  cost: z.string().nullable(),
  notes: z.array(z.string()),
  documents: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      how_to_obtain: z.string(),
      apostille_needed: z.string(),
      translation_needed: z.string(),
      verification,
      sources: z.array(source),
    }),
  ),
  verification,
  verification_meaning: z.string(),
  last_checked: z.string().nullable(),
  sources_label: z.string(),
  source_notes: z.array(z.string()),
  sources: z.array(source),
  disclaimer: z.string(),
};

export const searchOutput = {
  query: z.string(),
  results: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      summary: z.string(),
      verification,
      sources_label: z.string(),
      main_source: source.nullable(),
    }),
  ),
  disclaimer: z.string(),
};
