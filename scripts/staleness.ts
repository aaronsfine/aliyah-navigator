// CLI: npm run staleness [-- --today YYYY-MM-DD]
// Lists every source cited in content/ by fetch date and last-updated date, oldest first, and
// flags sources fetched more than 6 months ago, sources with no last-updated date, and
// source_checked items that rest on a flagged source. Prints a summary and writes
// docs/staleness.md. Changes no content.

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadContent } from "./lib/load-content";
import { stalenessMarkdown, stalenessReport, stalenessSummary, type CitingItem } from "./lib/staleness";
import { localToday } from "../src/app/format";
import { isIsoDate } from "../src/content/answers";

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const i = args.indexOf("--today");
const today = i >= 0 ? args[i + 1] : localToday();
if (!isIsoDate(today)) {
  console.error(`--today needs a date (YYYY-MM-DD), got ${JSON.stringify(today)}`);
  process.exit(2);
}

const { bundle, problems } = loadContent(join(root, "content"));
if (problems.length) {
  console.error(problems.map((p) => `${p.file}: ${p.message}`).join("\n"));
  process.exit(1);
}
const items = [...bundle.tasks, ...bundle.documents].map((f) => f.data as CitingItem);
const report = stalenessReport(items, today);
writeFileSync(join(root, "docs", "staleness.md"), stalenessMarkdown(report));
console.log(stalenessSummary(report));
console.log("Wrote docs/staleness.md");
