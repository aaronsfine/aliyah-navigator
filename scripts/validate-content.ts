// CLI: npm run validate [-- --quiet]
// Exits 1 on errors. Warnings (e.g. unverified content) never fail the run.

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "./lib/load-content";
import { validateContent, type Issue } from "../src/content/validate";
import { deadUrlsFrom, REPORT_PATH } from "./check-links";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const quiet = process.argv.includes("--quiet");

const { bundle, problems } = loadContent(join(root, "content"));
// Dead links found by `npm run check-links` (docs/link-check.json) are errors.
const result = validateContent(bundle, { deadUrls: deadUrlsFrom(REPORT_PATH) });

const loadErrors: Issue[] = problems.map((p) => ({ level: "error", kind: "content", file: p.file, message: p.message }));
const errors = [...loadErrors, ...result.errors];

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
console.log(errors.length ? `FAILED with ${errors.length} error(s).` : "OK (no errors).");
process.exit(errors.length ? 1 : 0);
