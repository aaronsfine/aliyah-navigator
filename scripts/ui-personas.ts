// CLI: npm run ui-personas
// Builds the web app, then opens the checklist for every personas/*.json answer set in headless
// Chromium, at a phone size (390x844) and a desktop size (1280x900), with the browser clock fixed
// at the persona's "today". Each persona is loaded as stored state that parseState accepts (the
// script checks first that parseState keeps every answer). For each persona and size it fails on:
// horizontal overflow (with every <details> opened), a page error, a request to another origin,
// TODO or an internal id or schema field name in the page text, or an empty checklist. U1: on the
// "Next up" home it also checks the step shown against the engine, on All my steps (#list) that every
// step has exactly one row, and the page of every step (#step/<id>). Personas run a few at a time.
// Prints one ok/FAIL line per persona and size; exits non-zero on any failure.
// Internal names are searched for only when they contain an underscore: one-word ids such as
// `children` or `sex` are ordinary words in reader text. A persona file with no "today" uses the
// fixed DEFAULT_TODAY below (unlike npm run demo, which uses the real date), so runs repeat.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { build, preview } from "vite";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { loadContent, loadLetters } from "./lib/load-content";
import { validateLetters } from "../src/letters/validate";
import { findInternalText, internalNames, schemaFieldNames } from "./lib/page-text";
import { parseState, STATE_VERSION, STORAGE_KEY } from "../src/app/state";
import { buildChecklist } from "../src/engine";
import { planChecklist } from "../src/app/plan";
import { homeView } from "../src/app/home";
import { shortTitle } from "../src/app/render";
import type { Answers, ContentDocument, Question, Task } from "../src/content/types";

const root = join(import.meta.dirname, "..");
const VIEWPORTS = [
  { name: "phone", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 900 },
];
const DEFAULT_TODAY = "2026-12-09"; // for a persona file without "today"

const { bundle } = loadContent(join(root, "content"));
const content = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const letters = validateLetters(loadLetters(join(root, "content")).files).letters;
const ids = [...content.questions, ...content.tasks, ...content.documents, ...letters].map((x) => x.id);
const fields = new Set<string>();
for (const f of readdirSync(join(root, "schema"))) schemaFieldNames(JSON.parse(readFileSync(join(root, "schema", f), "utf8")), fields);
const names = internalNames(ids, fields);

interface Persona {
  name: string;
  today: string;
  answers: Answers;
  completed: Record<string, string>;
  /** Phrases that must appear on the checklist (optional `expect_text` in the persona file). */
  expectText: string[];
}
const personas: Persona[] = readdirSync(join(root, "personas"))
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => {
    const data = JSON.parse(readFileSync(join(root, "personas", f), "utf8"));
    const wrapped = data && typeof data === "object" && "answers" in data;
    return {
      name: f.slice(0, -5),
      today: (wrapped && data.today) || DEFAULT_TODAY,
      answers: wrapped ? data.answers : data,
      completed: (wrapped && data.completed) || {},
      expectText: (wrapped && Array.isArray(data.expect_text) && data.expect_text) || [],
    };
  });

let failures = 0;
const line = (ok: boolean, label: string, why: string[]) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok ? "" : `: ${why.join("; ")}`}`);
  if (!ok) failures++;
};

process.env.SITE_REPO ||= "example-owner/aliyah-navigator"; // report links need a repository
await build({ logLevel: "warn", configLoader: "runner" });
const server = await preview({ preview: { port: 4189, strictPort: false }, logLevel: "warn", configLoader: "runner" });
const url = server.resolvedUrls!.local[0]!;
const origin = new URL(url).origin;
const browser = await chromium.launch();

const jobs: (() => Promise<[boolean, string, string[]]>)[] = [];
try {
  for (const vp of VIEWPORTS) line(...(await startAndExample(vp)));
  for (const p of personas) {
    const stored = JSON.stringify({
      version: STATE_VERSION,
      answers: p.answers,
      completed: p.completed,
      review: {},
      currentQuestion: null,
      finished: true,
    });
    // The app drops answers that no longer fit the content; a persona must survive intact.
    const kept = parseState(stored, content, p.today);
    const given = Object.entries(p.answers).filter(([, v]) => v !== null && v !== undefined).map(([k]) => k);
    const dropped = given.filter((k) => !(k in kept.answers));
    for (const vp of VIEWPORTS) {
      const label = `[${p.name} ${vp.width}x${vp.height}]`;
      if (dropped.length) {
        line(false, label, [`stored answers not accepted by parseState: ${dropped.join(", ")}`]);
        continue;
      }
      const built = buildChecklist(content, { answers: kept.answers, today: p.today, completed: kept.completed });
      const home = homeView(planChecklist(built, kept, p.today), {}, p.today);
      const expected = { hero: home.hero ? shortTitle(home.hero.item.task) : null, steps: built.items.map((i) => i.task.id) };
      jobs.push(() => check(p, stored, vp, expected));
    }
  }
  // Four pages at a time: enough to finish sooner, few enough not to time out on a laptop.
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) line(...(await job()));
  }));
} finally {
  await browser.close();
  await new Promise<void>((resolve) => server.httpServer.close(() => resolve()));
}

console.log(failures ? `\nFAILED: ${failures} persona check(s)` : `\nAll ${personas.length} personas pass at ${VIEWPORTS.length} sizes.`);
process.exit(failures ? 1 : 0);

/**
 * N1: the start screen and the example checklist (#example, the family persona) for a visitor with
 * nothing stored: no overflow, no page errors, no other-origin requests, no TODO or internal field
 * names, and nothing stored afterwards.
 */
async function startAndExample(vp: { width: number; height: number }): Promise<[boolean, string, string[]]> {
  const label = `[start screen and example ${vp.width}x${vp.height}]`;
  const why: string[] = [];
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date(`${DEFAULT_TODAY}T10:00:00`));
  const errors: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith(origin)) why.push(`request to another site: ${r.url()}`);
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const [where, hash] of [["start screen", ""], ["example", "#example"], ["example full list", "#list"]] as const) {
    if (hash === "") await page.goto(url);
    else await page.evaluate((h) => (location.hash = h), hash);
    await page.waitForTimeout(200);
    const text = (await page.textContent("body")) ?? "";
    if (/TODO|notes_for_review|applies_if|fact_sources/.test(text)) why.push(`${where}: TODO or an internal field name in the text`);
    if (!(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1))) why.push(`${where}: wider than the screen`);
    if (hash && !(await page.locator(".example-banner").isVisible())) why.push(`${where}: no example banner`);
  }
  if ((await page.evaluate(() => Object.keys(localStorage))).length) why.push("something was stored");
  if (errors.length) why.push(`page errors: ${errors.join("; ")}`);
  await context.close();
  return [why.length === 0, label, why];
}

interface Expected {
  /** The hero step's title, or null when nothing is open. */
  hero: string | null;
  /** Every step's id: one row each on All my steps, and a page of its own. */
  steps: string[];
}

async function check(p: Persona, stored: string, vp: { width: number; height: number }, expected: Expected): Promise<[boolean, string, string[]]> {
  const label = `[${p.name} ${vp.width}x${vp.height}]`;
  const why: string[] = [];
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date(`${p.today}T10:00:00`));
  const foreign: string[] = [];
  const errors: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith(origin)) foreign.push(r.url());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [STORAGE_KEY, stored] as const);
  await page.goto(url);
  /** Opens every disclosure, row and hidden row, then checks overflow and the page text. */
  const pageText = async (where: string) => {
    await page.evaluate(() => {
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      document.querySelectorAll("[hidden]").forEach((e) => e.removeAttribute("hidden"));
    });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) why.push(`${where}: horizontal overflow of ${overflow}px`);
    const text = await page.evaluate(() => {
      const b = document.body.cloneNode(true) as HTMLElement;
      b.querySelectorAll("script, style").forEach((e) => e.remove());
      return b.textContent ?? "";
    });
    why.push(...findInternalText(text, names).map((x) => `${where}: ${x}`));
    return text;
  };
  // The "Next up" home.
  try {
    await page.waitForSelector(".checklist.home", { timeout: 5000 });
  } catch {
    why.push("the home screen did not open");
  }
  const hero = (await page.locator("#sec-hero").textContent())?.trim() ?? "";
  if (expected.hero !== null && hero !== expected.hero) why.push(`home: hero is "${hero}", expected "${expected.hero}"`);
  if (expected.hero === null && hero !== "Nothing is due soon") why.push(`home: hero is "${hero}" with nothing open`);
  await pageText("home");
  // The full list.
  await page.evaluate(() => (location.hash = "#list"));
  try {
    await page.waitForSelector(".checklist.list", { timeout: 5000 });
  } catch {
    why.push("the full list did not open");
  }
  const items = await page.locator(".checklist li.item.row").count();
  if (items === 0) why.push("empty checklist");
  if (items !== expected.steps.length) why.push(`full list has ${items} rows, expected ${expected.steps.length} (one per step)`);
  let text = await pageText("full list");
  for (const id of expected.steps) {
    await page.evaluate((x) => (location.hash = `#step/${encodeURIComponent(x)}`), id);
    try {
      await page.waitForSelector(`[id="item-${id}"].details`, { timeout: 5000 });
      text += await pageText(`step ${id}`);
    } catch {
      why.push(`step ${id}: its page did not open`);
    }
  }
  for (const t of p.expectText) if (!text.includes(t)) why.push(`expected text not shown: "${t}"`);
  // L-app: the letter screen and every letter type's explanation, with this persona's data stored
  // (with the flag that shows them).
  const axe = async (where: string) => {
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    for (const v of r.violations) why.push(`${where}: axe ${v.id} (${v.nodes.length})`);
  };
  // "Explain a letter" is behind the ?letters=1 flag (owner decision 2026-12-13).
  await page.goto(`${url}?letters=1#letter`);
  try {
    await page.waitForSelector(".letter-view #letter-form", { timeout: 5000 });
    await axe("letter screen");
    await pageText("letter screen");
  } catch {
    why.push("the letter screen did not open");
  }
  for (const [i, l] of letters.entries()) {
    await page.evaluate((id) => (location.hash = `#letter/${id}`), l.id);
    try {
      await page.waitForSelector(`.letter-card #letter-add-${l.id}`, { timeout: 5000 });
    } catch {
      why.push(`letter ${l.id}: the explanation did not open`);
      continue;
    }
    if (i === 0) await axe(`letter ${l.id}`);
    await pageText(`letter ${l.id}`);
  }
  if (foreign.length) why.push(`requests to other sites: ${foreign.join(", ")}`);
  if (errors.length) why.push(`page errors: ${errors.join("; ")}`);
  await context.close();
  return [why.length === 0, `${label} ${items} steps`, why];
}
