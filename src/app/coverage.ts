// Two things the app says about the answers themselves, before any step: the guide doesn't cover this
// status, and two answers that can't both be right. They only compare the reader's own answers; what
// each step needs stays in the content's rules. Used by the web app and the MCP server.

import type { Answers } from "../content/types";

/** The status answer that no step covers yet (content/questions/aliyah_basis.yaml, owner decision). */
export const STATUS_QUESTION_ID = "aliyah_basis";
export const isNotCovered = (answers: Answers): boolean => answers[STATUS_QUESTION_ID] === "not_covered";
export const NOT_COVERED_TITLE = "This guide doesn't cover your situation yet";
export const NOT_COVERED_TEXT =
  "Its steps are for new immigrants (olim), ezrach oleh and katin chozer, so your list is empty. " +
  "That doesn't mean there is nothing for you to do, or that you have no deadlines.";

export interface AnswerConflict {
  text: string;
  questionIds: string[];
}

/** Answers that contradict each other. The steps still follow the content's rules (owner decision 2026-12-13, H3 #1). */
export function answerConflicts(a: Answers): AnswerConflict[] {
  const other = a.other_citizenships;
  if (a.us_person === "no" && Array.isArray(other) && (other as string[]).includes("us")) {
    return [
      {
        text: "You said you have US citizenship, and also that you are not a US citizen or US tax resident. Steps for US citizens are left out until you change one of them.",
        questionIds: ["us_person", "other_citizenships"],
      },
    ];
  }
  return [];
}
