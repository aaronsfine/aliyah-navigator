// CLI: npm run ui-screenshots [-- <persona> ...]
// Builds the web app and saves screenshots of the home screen, the next step's page (closed and
// with Why? and Sources open) and All my steps, at a phone size (390x844) and a desktop size
// (1280x900), to docs/ui/ (gitignored), so the owner can look at the UI. The browser clock is fixed
// at each persona's "today". Personas run side by side. Fails if a screen does not open.

import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { build, preview } from "vite";
import { chromium } from "playwright";
import { STATE_VERSION, STORAGE_KEY } from "../src/app/state";

const root = join(import.meta.dirname, "..");
const out = join(root, "docs", "ui");
const PERSONAS = process.argv.slice(2).length ? process.argv.slice(2) : ["family", "single_adult", "couple_2023", "retiree"];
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

async function shoot(name: string, vp: (typeof VIEWPORTS)[number]): Promise<void> {
  const data = JSON.parse(readFileSync(join(root, "personas", `${name}.json`), "utf8"));
  const stored = JSON.stringify({ version: STATE_VERSION, answers: data.answers, completed: data.completed ?? {}, review: {}, currentQuestion: null, finished: true });
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date(`${data.today ?? "2026-12-09"}T10:00:00`));
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [STORAGE_KEY, stored] as const);
  await page.goto(url);
  await page.waitForSelector(".checklist.home");
  const shot = async (what: string, fullPage = true) => {
    await page.screenshot({ path: join(out, `${name}-${vp.name}-${what}.png`), fullPage });
    saved++;
  };
  await shot("home-top", false);
  await shot("home");
  await page.evaluate(() => (location.hash = "#list"));
  await page.waitForSelector(".checklist.list");
  await shot("list");
  await page.goBack();
  await page.waitForSelector(".checklist.home");
  const how = page.locator(".hero .how a");
  if (await how.count()) {
    await how.click();
    await page.waitForSelector(".step-view");
    await shot("step");
    await page.evaluate(() => document.querySelectorAll("details.why, details.step-sources").forEach((d) => ((d as HTMLDetailsElement).open = true)));
    await shot("step-open");
  }
  await context.close();
}

try {
  for (const vp of VIEWPORTS) await Promise.all(PERSONAS.map((name) => shoot(name, vp)));
} finally {
  await browser.close();
  await new Promise<void>((resolve) => server.httpServer.close(() => resolve()));
}
console.log(`Saved ${saved} screenshots to docs/ui/.`);
