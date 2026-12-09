// CLI: npm run ui-smoke
// Builds the web app, serves dist/ locally and drives it in headless Chromium: questionnaire
// (Skip, an exclusive option, children), "already here" review (yes / no / not sure), progress
// kept across a reload, "Report a problem" links, the About page, print view, and "Clear my data". Fails if the page requests anything
// from another origin or logs an error. The browser clock is fixed, so results don't depend on
// the real date. Answers are synthetic.

import { build, preview } from "vite";
import { chromium } from "playwright";

const TODAY = new Date("2026-12-09T10:00:00");
const ARRIVAL = "2026-09-01"; // three months before TODAY: early windows have passed

const failures: string[] = [];
const check = (ok: boolean, what: string) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${what}`);
  if (!ok) failures.push(what);
};

// Report links need a repository; a synthetic one unless the caller set the real one (CI).
process.env.SITE_REPO ||= "example-owner/aliyah-navigator";

// "runner" loads vite.config.ts through Vite itself (it imports the TypeScript content loader).
await build({ logLevel: "warn", configLoader: "runner" });
const server = await preview({ preview: { port: 4179, strictPort: false }, logLevel: "warn", configLoader: "runner" });
const url = server.resolvedUrls!.local[0]!;
const origin = new URL(url).origin;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });
  await page.clock.setFixedTime(TODAY);
  const foreign: string[] = [];
  const errors: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith(origin)) foreign.push(r.url());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("dialog", (d) => void d.accept());

  await page.goto(url);
  check((await page.textContent("body"))!.includes("never sent anywhere"), "start screen shows the privacy statement");
  await page.click("text=Start");

  let skipped = 0;
  for (let i = 0; i < 60; i++) {
    const form = page.locator("#question-form");
    if (!(await form.count())) break;
    const qid = await form.getAttribute("data-q");
    const submit = () => page.click("#question-form button[type=submit]");
    if (qid === "arrival_date") {
      await page.click("#question-form button[type=submit]"); // nothing entered: an error, no crash
      check(await page.locator(".error").isVisible(), "a required question explains what is missing");
      await page.fill("input[type=date]", ARRIVAL);
      await submit();
    } else if (qid === "aliyah_basis") {
      check((await page.locator("[data-action=skip]").count()) === 0, "a required question has no Skip");
      await page.check('input[value="oleh"]');
      await submit();
    } else if (qid === "birth_year") {
      await page.fill("input[name=v]", "1990");
      await submit();
    } else if (qid === "children") {
      await page.click("[data-action=add-entry]");
      await page.locator('input[name="y"]').first().fill("2016");
      await submit();
    } else if (qid === "work_situation") {
      await page.check('input[value="employee"]');
      await page.check('input[value="not_working"]');
      check(!(await page.isChecked('input[value="employee"]')), "an exclusive option clears the others");
      await page.check('input[value="employee"]');
      await submit();
    } else {
      await page.click("[data-action=skip]");
      skipped++;
    }
  }
  check(skipped > 5, `optional questions can be skipped (${skipped} skipped)`);

  await page.waitForSelector(".checklist");
  const body = () => page.textContent("body").then((t) => t ?? "");
  check(!/overdue/i.test(await body()), "no OVERDUE anywhere");
  check(/Based on \d+ sources? · last checked/.test(await body()), "verification shown as a neutral label");

  const review = page.locator("section[aria-labelledby=sec-review] li.item");
  const ids: string[] = [];
  for (let k = 0; k < Math.min(3, await review.count()); k++) ids.push((await review.nth(k).getAttribute("id"))!);
  check(ids.length === 3, "passed windows are asked about (Did you already do these?)");
  await page.click(`[id="${ids[0]}"] [data-action=review-yes]`);
  await page.click(`[id="${ids[1]}"] [data-action=review-no]`);
  await page.click(`[id="${ids[2]}"] [data-action=review-not-sure]`);
  check((await page.locator(`section.done-list [id="${ids[0]}"]`).count()) === 1, "yes moves it to Done");
  check((await page.locator(`section[aria-labelledby=sec-missed] [id="${ids[1]}"]`).count()) === 1, "no moves it to You may have missed these");
  check((await page.locator(`[id="${ids[1]}"]`).textContent())!.includes("What to do now"), "a missed item says what to do now");
  check((await page.locator(`[id="${ids[2]}"] .review-box.unsure`).count()) === 1, "not sure keeps it open with a note");

  // Report links are plain links to GitHub, never followed here (that would leave the site).
  const reports = await page.locator("p.report a").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  const prefix = `https://github.com/${process.env.SITE_REPO}/issues/new?title=`;
  check(reports.length > 10 && reports.every((h) => h.startsWith(prefix)), `each step has a Report a problem link (${reports.length})`);
  check(reports.every((h) => !decodeURIComponent(h).includes(ARRIVAL)), "report links contain no answers");
  // The link only changes the hash; the About view is drawn by the hashchange handler, which runs
  // after the click returns. Wait for the view itself, never read the page straight after a click.
  const shown = (selector: string, state: "visible" | "detached" = "visible") =>
    page.waitForSelector(selector, { state, timeout: 5000 }).then(() => true, () => false);
  await page.click("footer.site-footer a[href='#about']");
  check(
    (await shown("section.about")) && new URL(page.url()).hash === "#about" &&
      /Not official/.test(await body()) && /How sources and verification work/.test(await body()),
    "About page opens from the footer",
  );
  await page.goBack();
  check(
    (await shown("section.about", "detached")) && (await shown(".checklist")) && new URL(page.url()).hash !== "#about",
    "Back returns to the checklist",
  );

  await page.reload();
  check((await page.locator(`section[aria-labelledby=sec-missed] [id="${ids[1]}"]`).count()) === 1, "progress is kept after a reload");

  await page.emulateMedia({ media: "print" });
  check(!(await page.locator("[data-action=clear]").isVisible()), "print view hides the buttons");
  await page.emulateMedia({ media: "screen" });

  await page.click("[data-action=clear]");
  check((await page.evaluate(() => Object.keys(localStorage))).length === 0, "Clear my data leaves nothing stored");
  check((await body()).includes("Start"), "after clearing, the start screen is shown");

  check(foreign.length === 0, `no requests to other sites${foreign.length ? `: ${foreign.join(", ")}` : ""}`);
  check(errors.length === 0, `no errors in the page${errors.length ? `: ${errors.join("; ")}` : ""}`);
} finally {
  await browser.close();
  await new Promise<void>((resolve) => server.httpServer.close(() => resolve()));
}

console.log(failures.length ? `\nFAILED: ${failures.length} check(s)` : "\nUI smoke test passed.");
process.exit(failures.length ? 1 : 0);
