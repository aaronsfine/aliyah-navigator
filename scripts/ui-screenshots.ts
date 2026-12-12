// CLI: npm run ui-screenshots
// Builds the web app and saves screenshots of the "Next up" home, the full list and one expanded
// row for three personas, at a phone size (390x844) and a desktop size (1280x900), to docs/ui/
// (gitignored), so the owner can look at the new UI (U1). The browser clock is fixed at each
// persona's "today". Fails if a screen does not open.

import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { build, preview } from "vite";
import { chromium } from "playwright";
import { STATE_VERSION, STORAGE_KEY } from "../src/app/state";

const root = join(import.meta.dirname, "..");
const out = join(root, "docs", "ui");
const PERSONAS = ["family", "couple_2023", "retiree"];
const VIEWPORTS = [
  { name: "390", width: 390, height: 844 },
  { name: "1280", width: 1280, height: 900 },
];

mkdirSync(out, { recursive: true });
process.env.SITE_REPO ||= "example-owner/aliyah-navigator";
await build({ logLevel: "warn", configLoader: "runner" });
const server = await preview({ preview: { port: 4191, strictPort: false }, logLevel: "warn", configLoader: "runner" });
const url = server.resolvedUrls!.local[0]!;
const browser = await chromium.launch();
let saved = 0;
try {
  for (const name of PERSONAS) {
    const data = JSON.parse(readFileSync(join(root, "personas", `${name}.json`), "utf8"));
    const stored = JSON.stringify({
      version: STATE_VERSION,
      answers: data.answers,
      completed: data.completed ?? {},
      review: {},
      currentQuestion: null,
      finished: true,
    });
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      await page.clock.setFixedTime(new Date(`${data.today ?? "2026-12-09"}T10:00:00`));
      await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [STORAGE_KEY, stored] as const);
      await page.goto(url);
      await page.waitForSelector(".checklist.home");
      const file = (what: string) => join(out, `${name}-${vp.name}-${what}.png`);
      await page.screenshot({ path: file("home"), fullPage: true });
      await page.evaluate(() => (location.hash = "#list"));
      await page.waitForSelector(".checklist.list");
      await page.screenshot({ path: file("list"), fullPage: true });
      const row = page.locator("section.phase:not([aria-labelledby=sec-review]) li.item.row").first();
      await row.locator("[data-action=toggle-row]").click();
      await row.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, -140)); // below the sticky bar
      await page.screenshot({ path: file("row-expanded") });
      saved += 3;
      await context.close();
    }
  }
} finally {
  await browser.close();
  await new Promise<void>((resolve) => server.httpServer.close(() => resolve()));
}
console.log(`Saved ${saved} screenshots to docs/ui/.`);
