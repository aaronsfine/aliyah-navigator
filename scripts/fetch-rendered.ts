// CLI: npm run fetch-rendered -- <url> [<url> ...]
//
// Renders pages that load their content with JavaScript (many gov.il pages) in headless
// Chromium and saves the visible text to .fetch-cache/ (gitignored: fetched page text is
// never committed; only paraphrased notes in docs/research/ are).
// Polite: honours robots.txt (User-agent: *), one page at a time, 2 s between pages.
// Prints, per URL: the saved file, the final URL, the title, and the character count
// (a near-empty result means the page still could not be read).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { parseRobots, robotsAllows } from "./check-links";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const CACHE_DIR = join(root, ".fetch-cache");
const DELAY_MS = 2000;

/** File name for a URL: host + path, safe characters only. */
export function cacheName(url: string): string {
  const u = new URL(url);
  const slug = `${u.host}${decodeURIComponent(u.pathname)}${u.search}`.replace(/[^\p{L}\p{N}._-]+/gu, "_").slice(0, 150);
  return `${slug}.txt`;
}

async function robotsOk(url: string): Promise<boolean> {
  const u = new URL(url);
  try {
    const res = await fetch(`${u.protocol}//${u.host}/robots.txt`);
    if (!res.ok) return true;
    return robotsAllows(parseRobots(await res.text()), u.pathname + u.search);
  } catch {
    return true;
  }
}

async function main() {
  const urls = process.argv.slice(2).filter((a) => /^https?:\/\//.test(a));
  if (!urls.length) {
    console.error("usage: npm run fetch-rendered -- <url> [<url> ...]");
    process.exit(1);
  }
  mkdirSync(CACHE_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ locale: "he-IL" });
  const today = new Date().toISOString().slice(0, 10);
  for (const [i, url] of urls.entries()) {
    if (i) await new Promise((r) => setTimeout(r, DELAY_MS));
    if (!(await robotsOk(url))) {
      console.log(`ROBOTS_DISALLOWED ${url}`);
      continue;
    }
    try {
      const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
      // Archive and app pages keep connections open; wait for quiet, but not forever.
      await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
      await page.waitForTimeout(2000);
      const title = await page.title();
      const text = await page.evaluate(() => document.body?.innerText ?? "");
      const links = await page.evaluate(() =>
        [...document.querySelectorAll("a[href]")].map((a) => `${(a as HTMLAnchorElement).innerText.trim().slice(0, 80)} -> ${(a as HTMLAnchorElement).href}`),
      );
      const file = join(CACHE_DIR, cacheName(url));
      const header = `URL: ${url}\nFINAL_URL: ${page.url()}\nHTTP: ${res?.status() ?? "?"}\nTITLE: ${title}\nFETCHED: ${today}\n\n`;
      writeFileSync(file, `${header}${text}\n\n--- LINKS ---\n${links.join("\n")}\n`);
      console.log(`OK ${res?.status() ?? "?"} ${text.length} chars ${file}`);
    } catch (e) {
      console.log(`ERROR ${url}: ${(e as Error).message.split("\n")[0]}`);
    }
  }
  await browser.close();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(2);
  });
}
