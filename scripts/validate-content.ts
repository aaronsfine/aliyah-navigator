// CLI: npm run validate [-- --quiet] [-- --today YYYY-MM-DD]
// Exits 1 on errors. Warnings (e.g. unverified content, dates in the text that have passed)
// never fail the run. --today sets the date past dates are measured against (default: today).

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent, loadLetters } from "./lib/load-content";
import { validateLetters } from "../src/letters/validate";
import { validateContent, type Issue } from "../src/content/validate";
import { deadUrlsFrom, REPORT_PATH } from "./check-links";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const quiet = process.argv.includes("--quiet");
const todayArg = process.argv[process.argv.indexOf("--today") + 1];
const now = new Date();
const today = process.argv.includes("--today")
  ? todayArg!
  : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
  console.error(`--today must be YYYY-MM-DD, got ${JSON.stringify(todayArg)}`);
  process.exit(2);
}

const { bundle, problems } = loadContent(join(root, "content"));
// Dead links found by `npm run check-links` (docs/link-check.json) are errors.
const result = validateContent(bundle, { deadUrls: deadUrlsFrom(REPORT_PATH), today });

// The letter catalog (content/letters/), checked by its own validator.
const letterLoad = loadLetters(join(root, "content"));
const letterResult = validateLetters(letterLoad.files, { deadUrls: deadUrlsFrom(REPORT_PATH), today });
const asIssue = (i: { level: "error" | "warning"; file?: string; id?: string; message: string }): Issue => ({ ...i, kind: "content" });

const loadErrors: Issue[] = [...problems, ...letterLoad.problems].map((p) => ({ level: "error", kind: "content", file: p.file, message: p.message }));
const errors = [...loadErrors, ...result.errors, ...letterResult.errors.map(asIssue)];
result.warnings.push(...letterResult.warnings.map(asIssue));

const fmt = (i: Issue) => `  ${i.file ?? "-"}${i.id ? ` [${i.id}]` : ""}: ${i.message}`;

if (errors.length) {
  console.log(`\nERRORS (${errors.length})`);
  errors.forEach((i) => console.log(fmt(i)));
}
if (result.warnings.length && !quiet) {
  console.log(`\nWARNINGS (${result.warnings.length})`);
  result.warnings.forEach((i) => console.log(fmt(i)));
}

const s = result.stats;
console.log(
  `\n${s.questions} questions, ${s.tasks} tasks, ${s.documents} documents. ` +
    `Unverified: ${s.unverifiedTasks}/${s.tasks} tasks, ${s.unverifiedDocuments}/${s.documents} documents.`,
);
const lv = (l: Record<string, number>) => `${l.human_verified} human_verified, ${l.source_checked} source_checked, ${l.unverified} unverified`;
console.log(`Tasks: ${lv(s.taskLevels)}. Documents: ${lv(s.documentLevels)}.`);
console.log(`${letterResult.letters.length} letter types (unverified: ${letterResult.letters.filter((l) => l.verification === "unverified").length}).`);
console.log(
  s.pastDates
    ? `Dates in the past (${today}): ${s.pastDates} (warnings marked "past date"; fix the text or list them in historical_dates).`
    : `Dates in the past (${today}): none.`,
);
console.log(errors.length ? `FAILED with ${errors.length} error(s).` : "OK (no errors).");
process.exit(errors.length ? 1 : 0);
