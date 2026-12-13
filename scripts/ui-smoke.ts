// CLI: npm run ui-smoke
// Builds the web app, serves dist/ locally and drives it in headless Chromium: questionnaire
// (Skip, an exclusive option, children), "already here" review (yes / no / not sure), progress
// kept across a reload, "Report a problem" links, the About page, print view, and "Clear my data".
// B1: grouping by due date, rough spans, Source notes collapsed, "mark all as done", question 1.
// The whole flow runs twice: at a desktop size and at a phone size (390x844). Fails if the page requests anything
// from another origin or logs an error. The browser clock is fixed, so results don't depend on
// the real date. Answers are synthetic.

import { build, preview } from "vite";
import { chromium, type Page } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { join } from "node:path";
import { loadContent } from "./lib/load-content";
import { landingStats } from "../src/app/landing";
import type { ContentDocument, Question, Task } from "../src/content/types";

const TODAY = new Date("2026-12-09T10:00:00");
// N1: the start screen's numbers must be the ones counted from the content.
const { bundle } = loadContent(join(import.meta.dirname, "..", "content"));
const STATS = landingStats({
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
});
const ARRIVAL = "2026-09-01"; // three months before TODAY: early windows have passed

const failures: string[] = [];
let size = "";
const check = (ok: boolean, what: string) => {
  console.log(`${ok ? "ok  " : "FAIL"} [${size}] ${what}`);
  if (!ok) failures.push(`[${size}] ${what}`);
};
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 900 }, // the widths of npm run ui-personas
  { name: "phone", width: 390, height: 844 },
];

// Report links need a repository; a synthetic one unless the caller set the real one (CI).
process.env.SITE_REPO ||= "example-owner/aliyah-navigator";

// "runner" loads vite.config.ts through Vite itself (it imports the TypeScript content loader).
await build({ logLevel: "warn", configLoader: "runner" });
const server = await preview({ preview: { port: 4179, strictPort: false }, logLevel: "warn", configLoader: "runner" });
const url = server.resolvedUrls!.local[0]!;
const origin = new URL(url).origin;

const browser = await chromium.launch();
try {
  for (const vp of VIEWPORTS) {
    size = `${vp.name} ${vp.width}x${vp.height}`;
    await flow(vp);
    await keyboardFlow(vp);
  }
} finally {
  await browser.close();
  await new Promise<void>((resolve) => server.httpServer.close(() => resolve()));
}

console.log(failures.length ? `\nFAILED: ${failures.length} check(s)` : "\nUI smoke test passed.");
process.exit(failures.length ? 1 : 0);

/** axe-core (WCAG 2.0-2.2 A and AA rules) on the current screen. The site has no dark theme (owner, 2026-12-10). */
async function axe(page: Page, where: string): Promise<void> {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  const found = r.violations.map((v) => `${v.id} (${v.nodes.length}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")})`);
  check(found.length === 0, `axe finds no problems on ${where}${found.length ? `: ${found.join("; ")}` : ""}`);
}

/**
 * N1: the start screen for a first-time visitor: its numbers are the content's, the privacy line
 * and disclaimer show, it fits the width, axe passes; then the example checklist: read-only,
 * nothing stored, and "Back to the start" returns.
 */
async function startScreen(page: Page, vp: { width: number }): Promise<void> {
  const text = (await page.textContent("body"))!;
  check(await page.locator("h1", { hasText: "Skip the line." }).isVisible(), "start screen: the Take a number page is shown");
  check(text.includes("Nothing is sent anywhere."), "start screen shows the privacy line");
  check(text.includes("A planning aid, not official advice."), "start screen shows the disclaimer");
  check(text.includes(`Answer up to ${STATS.questions} questions`), `start screen: question count is the content's (${STATS.questions})`);
  check((await page.locator(".board-number").textContent()) === String(STATS.steps).padStart(4, "0"), `start screen: Now serving is the step count (${STATS.steps})`);
  check((await page.locator(".ticket-number").textContent())?.trim() === String(STATS.areas), `start screen: the ticket shows the life areas (${STATS.areas})`);
  check((await page.locator(".stamp strong").textContent())?.trim() === String(STATS.sources), `start screen: the stamp shows the cited sources (${STATS.sources})`);
  check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `start screen fits the width at ${vp.width}`);
  check(await page.evaluate(() => document.fonts.check('700 20px "Space Grotesk"') && document.fonts.check('16px "Share Tech Mono"')), "start screen: its fonts are bundled and loaded");
  await axe(page, "the start screen");

  await page.click("[data-action=example]");
  check(await page.locator(".example-banner").isVisible(), "example: the banner says it is an example");
  check(await page.locator("h1", { hasText: "Next up" }).isVisible(), "example: opens on Next up");
  const changing = "input[data-action=toggle-done]:enabled, button[data-action=mark-done]:enabled, button[data-action=clear]:enabled, button[data-action=edit-answers]:enabled, button[data-action=goto-question]:enabled, button[data-action^=review-]:enabled";
  const enabled = await page.locator(changing).count();
  check(enabled === 0, `example: controls that change anything are disabled (${enabled} enabled)`);
  await axe(page, "the example checklist");
  await page.click("[data-action=open-list]");
  check(await page.locator(".example-banner").isVisible() && (await page.locator("input[data-action=toggle-done]").count()) > 0, "example: the full list opens");
  check((await page.locator(changing).count()) === 0, "example: the full list is read-only (Answer this included)");
  const exampleText = (await page.textContent("body"))!;
  check(!/TODO|notes_for_review|applies_if/.test(exampleText), "example: no TODO or internal field names");
  await page.goBack(); // to #example
  await page.waitForFunction(() => location.hash === "#example", undefined, { timeout: 5000 }).catch(() => undefined);
  await page.reload();
  await page.waitForSelector(".example-banner", { timeout: 5000 }).catch(() => undefined);
  check(await page.locator(".example-banner").isVisible(), "example: a reload on #example stays in the example");
  check((await page.evaluate(() => Object.keys(localStorage))).length === 0, "example: nothing is stored");
  await page.click("[data-action=example-leave]");
  check(await page.locator("h1", { hasText: "Skip the line." }).isVisible(), "example: Back to the start returns to the start screen");
  check((await page.evaluate(() => Object.keys(localStorage))).length === 0, "example: still nothing stored after leaving");
}

/** WCAG contrast ratio of the first match's text color against its nearest opaque background. */
async function contrastOf(page: Page, selector: string): Promise<number> {
  return page.locator(selector).first().evaluate((el) => {
    const rgb = (c: string) => (c.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number);
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    let bg = "rgb(255, 255, 255)";
    for (let n: Element | null = el; n; n = n.parentElement) {
      const c = getComputedStyle(n).backgroundColor;
      if (c && c !== "transparent" && !c.startsWith("rgba(0, 0, 0, 0")) { bg = c; break; }
    }
    const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(rgb(bg))].sort((x, y) => y - x);
    return (a + 0.05) / (b + 0.05);
  });
}

/** Controls on the checklist screens smaller than the spec's 44px touch target (U1). Links inside a sentence are exempt. */
async function smallTargets(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>(
      ".checklist button, .checklist summary, .checklist label.check, .checklist a.button, .row-links a, .back-link, .report a, .up a, .site-footer a",
    )]
      .filter((el) => el.getClientRects().length > 0)
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.height < 43.5 || r.width < 24)
      .slice(0, 5)
      .map(({ el, r }) => `${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`),
  );
}

async function flow(vp: { width: number; height: number }): Promise<void> {
  // A new page is a new browser context: nothing stored from the other run.
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  const fitsWidth = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  await page.addInitScript("window.__name = (f) => f;"); // tsx's helper, for page.evaluate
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
  await startScreen(page, vp);
  await page.click("[data-action=start]");

  let skipped = 0;
  for (let i = 0; i < 60; i++) {
    const form = page.locator("#question-form");
    if (!(await form.count())) break;
    const qid = await form.getAttribute("data-q");
    const submit = () => page.click("#question-form button[type=submit]");
    if (qid === "arrival_date") {
      await axe(page, "a question");
      check((await page.locator("#question-form").textContent())!.includes("When did you arrive, or when do you plan to?"), "question 1 reads right for people already here");
      check(await fitsWidth(), "a question fits the screen width");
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
    } else if (qid === "regulated_profession") {
      // Q1: grouped by licensing body, with a search box. Checked, then skipped (no change to the list).
      await axe(page, "the grouped profession question");
      check((await page.locator("fieldset.option-group").count()) >= 10, "the profession question is grouped by licensing body");
      await page.check('input[value="dentist"]');
      await page.fill("input[data-filter=options]", "therap");
      const visible = await page.locator("label.option:visible").allTextContents();
      check(
        visible.length >= 3 && visible.every((t) => /therap/i.test(t) || /Dentist|None of these/.test(t)),
        `the search shows only matching professions, plus checked ones (${visible.map((t) => t.trim()).join(", ")})`,
      );
      check(/\d+ of \d+ match\./.test((await page.locator("#filter-count").textContent()) ?? ""), "the search says how many match");
      check(await fitsWidth(), "the grouped question fits the screen width");
      await page.press("input[data-filter=options]", "Enter");
      check((await page.locator("#question-form").getAttribute("data-q")) === "regulated_profession", "Enter in the search box does not submit the question");
      await page.fill("input[data-filter=options]", "");
      check((await page.locator("label.option:visible").count()) === (await page.locator("label.option").count()), "clearing the search shows every profession again");
      await page.click("[data-action=skip]");
      skipped++;
    } else {
      await page.click("[data-action=skip]");
      skipped++;
    }
  }
  check(skipped > 5, `optional questions can be skipped (${skipped} skipped)`);

  await page.waitForSelector(".checklist.home");
  const body = () => page.textContent("body").then((t) => t ?? "");
  const shown = (selector: string, state: "visible" | "detached" = "visible") =>
    page.waitForSelector(selector, { state, timeout: 5000 }).then(() => true, () => false);
  // U1: the "Next up" home. Day count, progress ring, passed steps above the hero, then the hero.
  check(/Day \d+ in Israel/.test(await body()), "home: the day count is shown");
  const ringBefore = (await page.locator(".ring").getAttribute("aria-label")) ?? "";
  check(/^\d+ of \d+ steps with a date done$/.test(ringBefore), `home: the progress ring says how many steps with a date are done (${ringBefore})`);
  check((await page.locator(".ring-label").textContent())?.trim() === "steps with a date done", "home: the progress ring's label says what it counts");
  // U2: Clear my data is in the privacy card, not the top action row.
  check((await page.locator(".toolbar [data-action=clear]").count()) === 0 && (await page.locator(".privacy [data-action=clear]").count()) === 1, "home: Clear my data is in Your privacy, not the top row");
  // U2: two columns at 1100px and wider (Next up and Coming up left, the other cards right); one below.
  const cols = await page.evaluate(() => {
    const m = document.querySelector(".home-main")?.getBoundingClientRect();
    const s = document.querySelector(".home-side")?.getBoundingClientRect();
    return m && s ? { side: s.left >= m.right - 1, below: s.top >= m.bottom - 1 } : null;
  });
  check(!!cols && (vp.width >= 1100 ? cols.side : cols.below), `home: ${vp.width >= 1100 ? "two columns, the cards on the right" : "one column, the cards below Coming up"}`);
  // U2: on a phone the hero's description is at most 3 lines (the rest is in Details).
  if (vp.width < 640) {
    const lines = await page.evaluate(() => {
      const p = document.querySelector(".hero-summary") as HTMLElement | null;
      return p ? Math.round(p.getBoundingClientRect().height / parseFloat(getComputedStyle(p).lineHeight)) : 0;
    });
    check(lines >= 1 && lines <= 3, `home: the hero's description shows at most 3 lines on a phone (${lines})`);
  }
  check(
    await page.evaluate(() => {
      const r = document.querySelector("#sec-review");
      const h = document.querySelector("#sec-hero");
      return !!r && !!h && !!(r.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING);
    }),
    "home: Did you already do these? comes before the hero",
  );
  check((await page.locator(".hero [data-action=mark-done]").count()) === 1 && (await page.locator(".hero a.button").count()) === 1, "home: the hero has Mark done and Details");
  check((await page.locator(".coming-up li.up").count()) <= 3 && (await page.locator(".coming-up li.up").count()) > 0, "home: Coming up lists up to 3 steps");
  check((await page.locator("[data-target=sec-whenever]").count()) === 1, "home: Whenever it applies is one line with a link");
  check(await fitsWidth(), "home fits the screen width");
  const smallHome = await smallTargets(page);
  check(smallHome.length === 0, `home: every control is at least 44px tall${smallHome.length ? `: ${smallHome.join("; ")}` : ""}`);
  await axe(page, "the home screen");
  const heroTitle = await page.locator("#sec-hero").textContent();
  await page.click(".hero [data-action=mark-done]");
  const n = (label: string) => Number(label.split(" ")[0]);
  check(
    n((await page.locator(".ring").getAttribute("aria-label")) ?? "") === n(ringBefore) + 1 && (await page.locator("#sec-hero").textContent()) !== heroTitle,
    "home: Mark done counts the step and shows the next one",
  );
  check(await page.evaluate(() => document.activeElement?.id === "sec-hero"), "home: after Mark done, focus is on the new hero");
  // The full list, from "All N steps".
  await page.click(".all-steps [data-action=open-list]");
  await page.waitForSelector(".checklist.list");
  check(new URL(page.url()).hash === "#list", "the full list has its own address");
  check(!/overdue/i.test(await body()), "no OVERDUE anywhere");
  check(/Based on \d+ sources? · last checked/.test(await body()), "verification shown as a neutral label");
  check(await fitsWidth(), "the checklist fits the screen width");
  check((await body()).includes("Arrival: 1 Sep 2026 (about 3 months ago)"), "times over 60 days are shown as a rough span");
  // Grouped by when steps are due: the 10-year ulpan window is in its own section, not "To do now".
  check((await page.locator("section[aria-labelledby=sec-long_running] #item-moia_ulpan").count()) === 1, "a 10-year window is under Open for a year or more");
  const ulpanWhen = (await page.locator("#item-moia_ulpan p.when").textContent()) ?? "";
  check(/ends [A-Z][a-z]{2} \d{4}/.test(ulpanWhen) && !/\d{3,} days/.test(ulpanWhen), "a far end date is shown as a month");
  // A row expands in place, with its notes inside (the U1 disclosure fix).
  const travel = page.locator("#item-travel_first_three_months");
  check(!(await travel.locator(".row-more").isVisible()), "a row starts closed");
  await travel.locator("[data-action=toggle-row]").click();
  check(
    (await travel.locator(".row-more").isVisible()) && (await travel.locator("[data-action=toggle-row]").getAttribute("aria-expanded")) === "true",
    "tapping a row expands it in place",
  );
  const smallList = await smallTargets(page);
  check(smallList.length === 0, `full list: every control is at least 44px tall${smallList.length ? `: ${smallList.join("; ")}` : ""}`);
  // Chips jump to their section.
  await page.click(".chips [data-target=sec-long_running]");
  check(await page.evaluate(() => document.activeElement?.id === "sec-long_running"), "a chip jumps to its section");
  // Show N more.
  const more = page.locator("[data-action=show-more]").first();
  if (await more.count()) {
    const sec = (await more.getAttribute("data-section"))!;
    const visible = () => page.locator(`section[aria-labelledby="${sec}"] li.item:visible`).count();
    const before = await visible();
    await more.click();
    check((await visible()) > before, `Show N more shows the rest of the section (${before} -> ${await visible()})`);
  }
  // The details view: everything about the step, source notes collapsed.
  await travel.locator(".row-links a").first().click();
  await page.waitForSelector(".step-view");
  check(new URL(page.url()).hash === "#step/travel_first_three_months", "Full details opens the step's own page");
  // Source notes start closed; the instructions come before them.
  const notes = page.locator("details.source-notes");
  check((await notes.count()) > 0 && (await page.locator("details.source-notes[open]").count()) === 0, "Source notes are collapsed");
  check(!(await notes.first().locator("ul.notes, p.calm-note").first().isVisible()), "source disagreements are hidden until opened");
  // Source notes are plain sentences: no reviewers' ids or rule tags (B1.1).
  const notesText = (await notes.evaluateAll((ds) => ds.map((d) => d.textContent ?? "").join("\n")));
  check(/We follow the law\./.test(notesText) && !/\b[A-Z]{2,9}-\d+\b|(law|newer) wins|TODO/.test(notesText), "Source notes are in plain words");
  check(!/TODO/.test(await body()), "no TODO anywhere on the page");
  await axe(page, "the checklist");
  // The verification label and the Source notes summary are small muted text: check them directly.
  for (const sel of ["details.verification > summary", "details.source-notes > summary"]) {
    const ratio = await contrastOf(page, sel);
    check(ratio >= 4.5, `${sel} has text contrast of at least 4.5:1 (${ratio.toFixed(2)})`);
  }
  await notes.first().locator("summary").click();
  await axe(page, "the details view with Source notes open");
  await notes.first().locator("summary").click();
  check(await fitsWidth(), "the details view fits the screen width");
  const smallStep = await smallTargets(page);
  check(smallStep.length === 0, `details view: every control is at least 44px tall${smallStep.length ? `: ${smallStep.join("; ")}` : ""}`);
  await page.goBack();
  check(await shown(".checklist.list"), "Back from a step returns to the full list");

  const review = page.locator("section[aria-labelledby=sec-review] li.item");
  // Optional and information-only steps ask "Handled, or didn't need it?" instead (B1.1).
  const light = page.locator("section[aria-labelledby=sec-review] li.item:has([data-action=review-handled])");
  check((await light.count()) > 0, "optional passed steps ask Handled, or didn't need it?");
  const lightId = (await light.first().getAttribute("id"))!;
  await page.click(`[id="${lightId}"] [data-action=review-handled]`);
  check(((await page.locator(`section.done-list [id="${lightId}"]`).textContent()) ?? "").includes("handled"), "Handled moves it to Done, marked handled");
  const asked = page.locator("section[aria-labelledby=sec-review] li.item:has([data-action=review-yes])");
  const ids: string[] = [];
  for (let k = 0; k < Math.min(3, await asked.count()); k++) ids.push((await asked.nth(k).getAttribute("id"))!);
  check(ids.length === 3, "passed windows are asked about (Did you already do these?)");
  const yesButton = page.locator(`[id="${ids[0]}"] [data-action=review-yes]`);
  await yesButton.scrollIntoViewIfNeeded();
  const yBefore = await page.evaluate(() => window.scrollY);
  await yesButton.click();
  const yMoved = (await page.evaluate(() => window.scrollY)) - yBefore;
  check(Math.abs(yMoved) < vp.height / 2, `clicking Yes keeps the page in place (moved ${yMoved}px)`);
  await page.click(`[id="${ids[1]}"] [data-action=review-no]`);
  await page.click(`[id="${ids[2]}"] [data-action=review-not-sure]`);
  check((await page.locator(`section.done-list [id="${ids[0]}"]`).count()) === 1, "yes moves it to Done");
  check((await page.locator(`section[aria-labelledby=sec-missed] [id="${ids[1]}"]`).count()) === 1, "no moves it to You may have missed these");
  check((await page.locator(`[id="${ids[1]}"]`).textContent())!.includes("What to do now"), "a missed item says what to do now");
  check((await page.locator(`[id="${ids[2]}"] .review-box.unsure`).count()) === 1, "not sure keeps it open with a note");

  // Mark all the remaining passed steps as done at once (confirm is accepted by the dialog handler).
  const left = await review.count();
  const doneBefore = await page.locator("section.done-list li.item").count();
  check(left > 1 && (await page.locator("[data-action=review-all-yes]").isVisible()), `one button marks all passed steps done (${left} left)`);
  await page.click("[data-action=review-all-yes]");
  check((await page.locator("section[aria-labelledby=sec-review]").count()) === 0, "after Mark all, nothing is left to ask about");
  check((await page.locator("section.done-list li.item").count()) === doneBefore + left, "every one of them is in Done");
  check((await page.locator(`section[aria-labelledby=sec-missed] [id="${ids[1]}"]`).count()) === 1, "answers given one by one are kept");

  // Report links are plain links to GitHub, never followed here (that would leave the site).
  const reports = await page.locator("p.report a").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  const prefix = `https://github.com/${process.env.SITE_REPO}/issues/new?title=`;
  check(reports.length > 10 && reports.every((h) => h.startsWith(prefix)), `each step has a Report a problem link (${reports.length})`);
  check(reports.every((h) => !decodeURIComponent(h).includes(ARRIVAL)), "report links contain no answers");
  // The link only changes the hash; the About view is drawn by the hashchange handler, which runs
  // after the click returns. Wait for the view itself, never read the page straight after a click.
  await page.click("footer.site-footer a[href='#about']");
  check(
    (await shown("section.about")) && new URL(page.url()).hash === "#about" &&
      /Not official/.test(await body()) && /How sources and verification work/.test(await body()),
    "About page opens from the footer",
  );
  await axe(page, "the About page");
  await page.goBack();
  check(
    (await shown("section.about", "detached")) && (await shown(".checklist")) && new URL(page.url()).hash !== "#about",
    "Back returns to the checklist",
  );

  await letterFlow(page, vp);

  await page.reload();
  check((await page.locator(`section[aria-labelledby=sec-missed] [id="${ids[1]}"]`).count()) === 1, "progress is kept after a reload");

  await page.emulateMedia({ media: "print" });
  check(!(await page.locator("[data-action=clear]").isVisible()), "print view hides the buttons");
  await page.emulateMedia({ media: "screen" });

  // N1: a returning visitor opens the example from the address, then Back: their own Next up again.
  await page.goto(`${url}#example`);
  await page.waitForSelector(".example-banner", { timeout: 5000 }).catch(() => undefined);
  check(await page.locator(".example-banner").isVisible(), "a returning visitor can open #example");
  await page.goBack();
  await page.waitForFunction(() => !document.querySelector(".example-banner"), undefined, { timeout: 5000 }).catch(() => undefined);
  check((await page.locator(".example-banner").count()) === 0 && (await page.locator("input[data-action=toggle-done]:enabled").count()) > 0, "Back from the example shows the reader's own checklist again");
  check((await page.evaluate(() => Object.keys(localStorage))).length === 1, "the example left the reader's stored state alone");

  // N1: "Start screen" on Next up opens the start screen without clearing anything.
  await page.click('a[href="#start"]');
  await page.waitForSelector("[data-action=show-checklist]", { timeout: 5000 }).catch(() => undefined);
  check((await page.locator("[data-action=show-checklist]").count()) === 1, "Start screen opens the start screen, with See my checklist");
  check((await page.evaluate(() => Object.keys(localStorage))).length === 1, "Start screen alone clears nothing");
  await axe(page, "the start screen for a returning visitor");
  await page.goBack();
  await page.waitForSelector("h1:has-text('Next up')", { timeout: 5000 }).catch(() => undefined);
  check(await page.locator("h1", { hasText: "Next up" }).isVisible(), "Back from the start screen returns to Next up");

  await page.click("[data-action=clear]");
  check((await page.evaluate(() => Object.keys(localStorage))).length === 0, "Clear my data leaves nothing stored");
  check((await body()).includes("Take a number"), "after clearing, the start screen is shown");

  check(foreign.length === 0, `no requests to other sites${foreign.length ? `: ${foreign.join(", ")}` : ""}`);
  check(errors.length === 0, `no errors in the page${errors.length ? `: ${errors.join("; ")}` : ""}`);
  await context.close();
}

/**
 * L-app: "Explain a letter", behind the ?letters=1 flag (owner decision 2026-12-13). Without the flag
 * there is no button and #letter shows nothing of it. With it, a pasted (fictional) arnona bill gets
 * candidates first ("This looks like ..."), no explanation until the reader picks; the picked type is
 * explained from the catalog, adds its deadline to the checklist, and only the type and dates are
 * stored; "None of these" gives the honest no-match card. On the desktop size, a photo is read by the
 * bundled OCR (worker, engine and Hebrew model all from this site: the foreign-request check covers it).
 */
async function letterFlow(page: Page, vp: { width: number; height: number }): Promise<void> {
  const fitsWidth = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  const body = () => page.textContent("body").then((t) => t ?? "");
  await page.evaluate(() => { location.hash = ""; });
  await page.locator(".checklist.home").waitFor();
  check((await page.locator("[data-action=open-letter]").count()) === 0, "without ?letters=1 there is no Explain a letter button");
  await page.evaluate(() => { location.hash = "#letter"; });
  await page.locator(".checklist.home").waitFor();
  check((await page.locator(".letter-view").count()) === 0, "without ?letters=1, #letter does not open the letter screen");
  await page.goto(`${url}?letters=1`);
  await page.locator(".checklist.home").waitFor();
  await page.click("[data-action=open-letter]");
  await page.locator(".letter-view h1").waitFor();
  check(new URL(page.url()).hash === "#letter", "Explain a letter opens from Next up (#letter)");
  check(/stays on this device/.test(await page.locator(".letter-privacy").textContent() ?? ""), "the letter screen says the letter stays on the device");
  await axe(page, "the letter screen");
  const secret = "פלונית בדיקה";
  await page.fill("#letter-text", `TEST - מכתב בדיקה, לא אמיתי\nעיריית בדיקה\nהודעת תשלום ארנונה כללית\nלכבוד ${secret}\nסכום לתשלום: בדיקה`);
  await page.click("#letter-form button[type=submit]");
  await page.locator("#letter-candidates-title").waitFor();
  const lead = (await page.locator("#letter-candidates-title").textContent()) ?? "";
  check(/^This looks like:/.test(lead) && /arnona/i.test(lead), `a pasted arnona bill is offered as a candidate first (${lead})`);
  check(await page.evaluate(() => document.activeElement?.id === "letter-candidates-title"), "focus moves to the candidates heading");
  check((await page.locator(".letter-card").count()) === 0 && (await page.locator(".letter-add").count()) === 0, "no explanation or deadline before the reader picks a type");
  const cands = await page.locator(".candidate").count();
  check(cands >= 1 && cands <= 3 && (await page.locator(".letter-candidates [data-action=letter-choose][data-id=none]").count()) === 1, `at most 3 candidates and a None of these button (${cands})`);
  check(await fitsWidth(), "the candidates fit the screen width");
  await axe(page, "the letter candidates");
  await page.click(".candidate.lead [data-action=letter-choose]");
  await page.locator("#letter-card-title").waitFor();
  check((await page.locator("#letter-card-title").textContent())?.includes("arnona") ?? false, `the chosen type is explained (${await page.locator("#letter-card-title").textContent()})`);
  check(/You chose this type/.test(await page.locator(".letter-card").textContent() ?? "") && (await page.locator(".letter-card .match-info").count()) === 1, "the card says the reader chose it and what fit");
  check(await fitsWidth(), "the letter card fits the screen width");
  const small = await smallTargets(page);
  check(small.length === 0, `letter screen: every control is at least 44px tall${small.length ? `: ${small.join("; ")}` : ""}`);
  await axe(page, "the letter explanation");
  const from = page.locator(".letter-add input[name=from]");
  await from.fill((await from.getAttribute("max"))!);
  await page.click(".letter-add button[type=submit]");
  await page.locator(".added").waitFor();
  check(/last day to respond/.test((await page.locator(".added").textContent()) ?? ""), "Add to my checklist gives the last day to respond");
  check(await page.evaluate(() => document.activeElement?.classList.contains("added") ?? false), "focus moves to the Added confirmation");
  const stored = await page.evaluate(() => Object.values(localStorage).join(" "));
  check(stored.includes("arnona_bill") && !stored.includes(secret) && !stored.includes("הודעת"), "only the letter type and dates are stored, never the text");
  await page.click("[data-action=letter-choose][data-id=none]");
  await page.locator("#letter-none-title").waitFor();
  check(/won't guess/.test(await body()), "None of these gives the honest no-match card");
  await page.click(".letter-view .back-link");
  await page.locator(".checklist.home").waitFor();
  const row = page.locator(".saved-letters .letter-row");
  check((await row.count()) === 1 && /arnona/i.test((await row.textContent()) ?? ""), "the added letter is on Next up");
  await page.goto(url);
  await page.locator(".checklist.home").waitFor();
  check((await page.locator(".saved-letters").count()) === 0, "without the flag, saved letters are not shown");
  await page.goto(`${url}?letters=1`);
  await page.locator(".checklist.home").waitFor();
  check((await row.count()) === 1, "a saved letter is kept when the site is opened without the flag");
  await axe(page, "Next up with a saved letter");
  await row.locator("[data-action=letter-remove]").click();
  check((await page.locator(".saved-letters").count()) === 0, "Remove takes the letter off the checklist");

  if (vp.width < 1000) {
    await page.goto(url);
    await page.locator(".checklist.home").waitFor();
    return;
  }
  // OCR: a picture of a short Hebrew line, drawn in the page. The exact text isn't checked (that
  // depends on the model); the reader must finish and fill the box, with no outside requests.
  await page.click("[data-action=open-letter]");
  await page.locator(".letter-view h1").waitFor();
  const png = await page.evaluate(() => {
    const c = document.createElement("canvas");
    c.width = 900; c.height = 200;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#000"; g.font = "48px sans-serif"; g.direction = "rtl"; g.textAlign = "right";
    g.fillText("הודעת תשלום ארנונה", 860, 110);
    return c.toDataURL("image/png").split(",")[1]!;
  });
  await page.setInputFiles("#letter-photo", { name: "letter.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") });
  await page.waitForFunction(() => /Done\.|couldn't read/.test(document.querySelector(".ocr-status")?.textContent ?? ""), null, { timeout: 120_000 });
  const status = (await page.locator(".ocr-status").textContent()) ?? "";
  const read = await page.locator("#letter-text").inputValue();
  check(status.startsWith("Done") && read.trim().length > 0, `a photo is read on the device (${read.trim().slice(0, 40)})`);
  await page.goto(url);
  await page.locator(".checklist.home").waitFor();
}

/**
 * A1: the main flow with the keyboard only (Tab, Shift+Tab, Enter, Space, arrows, and typing in
 * the date and year fields). Every element that gets focus must show a visible focus ring (an
 * outline of at least 2px with 3:1 contrast against the page), Tab must follow reading order, and
 * after each screen change focus must be on the new screen's heading.
 */
async function keyboardFlow(vp: { width: number; height: number }): Promise<void> {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  // tsx names functions with a __name helper; functions sent to page.evaluate need it in the page.
  await page.addInitScript("window.__name = (f) => f;");
  await page.clock.setFixedTime(TODAY);
  page.on("dialog", (d) => void d.accept());
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  const problems = new Set<string>();

  /** Facts about the focused element: a selector-ish label, its focus ring, its place in the page. */
  const focused = () =>
    page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const w = window as unknown as { __lastFocus?: Element };
      // Moving between the parts of one field (a date's month, day and year) stays on one element.
      // Tab from the last element wraps to the first one: that is not a step backwards.
      const tabbable = [...document.querySelectorAll<HTMLElement>("a[href], button, input, summary, select, textarea, [tabindex]:not([tabindex='-1'])")]
        .filter((x) => x.offsetParent !== null);
      const wrapped = el === tabbable[0] && w.__lastFocus === tabbable[tabbable.length - 1];
      const after =
        !w.__lastFocus || w.__lastFocus === el || wrapped || !document.contains(w.__lastFocus) ||
        !!(w.__lastFocus.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      w.__lastFocus = el;
      const cs = getComputedStyle(el);
      const rgb = (c: string) => (c.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number);
      const lum = ([r, g, b]: number[]) => {
        const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      let bg = "rgb(255, 255, 255)";
      for (let n: Element | null = el.parentElement; n; n = n.parentElement) {
        const c = getComputedStyle(n).backgroundColor;
        if (c && c !== "transparent" && !c.startsWith("rgba(0, 0, 0, 0")) { bg = c; break; }
      }
      const [l1, l2] = [lum(rgb(cs.outlineColor)), lum(rgb(bg))].sort((a, b) => b - a);
      return {
        label: `${el.tagName.toLowerCase()}${el.getAttribute("data-action") ? `[${el.getAttribute("data-action")}]` : ""}${(el as HTMLInputElement).type ? `[${(el as HTMLInputElement).type}]` : ""} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40)}"`,
        ring: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2,
        contrast: (l1 + 0.05) / (l2 + 0.05),
        after,
        heading: /^H[1-3]$/.test(el.tagName),
      };
    });
  const press = async (key: string) => {
    await page.keyboard.press(key);
    const f = await focused();
    if (!f) return null;
    if (!f.heading && !f.ring) problems.add(`no visible focus ring on ${f.label}`);
    if (!f.heading && f.ring && f.contrast < 3) problems.add(`focus ring contrast ${f.contrast.toFixed(2)} on ${f.label}`);
    if (key === "Tab" && !f.after) problems.add(`Tab went backwards to ${f.label}`);
    return f;
  };
  /** Tab (or Shift+Tab) until the focused element matches `selector`. */
  const tabTo = async (selector: string, key = "Tab") => {
    // 800: with the profession question skipped, every licensing step is listed as "might apply" (R1).
    for (let i = 0; i < 800; i++) {
      await press(key);
      if (await page.evaluate((s) => document.activeElement?.matches(s) ?? false, selector)) return true;
    }
    problems.add(`could not reach ${selector} with ${key}`);
    return false;
  };
  const onHeading = async (where: string) => {
    const tag = await page.evaluate(() => document.activeElement?.tagName ?? "");
    if (tag !== "H1") problems.add(`focus not on the heading after opening ${where} (on ${tag || "nothing"})`);
    await page.evaluate(() => ((window as unknown as { __lastFocus?: Element }).__lastFocus = document.activeElement ?? undefined));
  };

  await page.goto(url);
  await tabTo("[data-action=start]");
  await page.keyboard.press("Enter");
  await page.waitForSelector("#question-form");
  for (let i = 0; i < 60; i++) {
    const form = page.locator("#question-form");
    if (!(await form.count())) break;
    await onHeading("a question");
    const qid = await form.getAttribute("data-q");
    if (qid === "arrival_date") {
      await tabTo("input[type=date]");
      await page.keyboard.type("09012026"); // US order, month first: 1 Sep 2026
      await tabTo("#question-form button[type=submit]");
    } else if (qid === "aliyah_basis") {
      await tabTo("input[type=radio]");
      await press("ArrowDown"); // arrows move between options and select one
      await press("ArrowUp");
      await tabTo("#question-form button[type=submit]");
    } else if (qid === "birth_year") {
      await tabTo("input[name=v]");
      await page.keyboard.type("1990");
      await tabTo("#question-form button[type=submit]");
    } else if (qid === "status_in_israel") {
      await tabTo("input[type=radio]"); // a yes/no question
      await press("Space");
      await tabTo("#question-form button[type=submit]");
    } else if (qid === "children") {
      // Add two birth years, then remove the first: focus goes to each new field.
      await tabTo("[data-action=add-entry]");
      await press("Enter");
      await page.keyboard.type("2016");
      await tabTo("[data-action=add-entry]");
      await press("Enter");
      await page.keyboard.type("2019");
      await tabTo("[data-action=remove-entry]", "Shift+Tab");
      await press("Enter");
      check((await page.locator('input[name="y"]').count()) === 1, "keyboard: birth years can be added and removed");
      await tabTo("#question-form button[type=submit]");
    } else if (qid === "work_situation") {
      await tabTo('input[value="employee"]');
      await press("Space");
      await tabTo("#question-form button[type=submit]");
    } else if (qid === "regulated_profession") {
      // The search box is reachable by keyboard and filters as you type.
      await tabTo("input[data-filter=options]");
      await page.keyboard.type("nurse");
      check((await page.locator("label.option:visible").count()) < 5, "keyboard: typing in the search box filters the professions");
      await tabTo("[data-action=skip]");
    } else {
      await tabTo("[data-action=skip]");
    }
    await page.keyboard.press("Enter");
    await page.waitForFunction((q) => document.querySelector("#question-form")?.getAttribute("data-q") !== q, qid);
  }
  await page.waitForSelector(".checklist.home");
  await onHeading("the home screen");

  // Answer "Did you do this?" with the keyboard: the page must not jump, and focus stays in the list.
  await tabTo("section[aria-labelledby=sec-review] [data-action=review-yes]");
  const yesItem = await page.evaluate(() => document.activeElement?.closest("li.item")?.id ?? "");
  const before = await page.evaluate(() => window.scrollY);
  await press("Enter");
  const after = await page.evaluate(() => ({
    y: window.scrollY,
    inReview: !!document.activeElement?.closest("section[aria-labelledby=sec-review]"),
  }));
  check(Math.abs(after.y - before) < vp.height / 2, `keyboard: answering Yes keeps the page in place (moved ${after.y - before}px)`);
  check(after.inReview && (await page.locator(`section[aria-labelledby=sec-review] [id="${yesItem}"]`).count()) === 0, "keyboard: after Yes, focus is on the next step to answer");

  // The full list, from the home screen's "All N steps".
  await tabTo(".all-steps [data-action=open-list]");
  await press("Enter");
  await page.waitForSelector(".checklist.list");
  await onHeading("the full list");
  check((await page.locator(`section.done-list [id="${yesItem}"]`).count()) === 1, "keyboard: the step answered Yes is in Done on the full list");

  // Expand a row, go back to its checkbox and mark it done.
  const item = page.locator("section.phase:not([aria-labelledby=sec-review]) li.item:has(input[data-action=toggle-done])").first();
  const itemId = (await item.getAttribute("id"))!;
  const taskId = itemId.slice("item-".length);
  await tabTo(`[id="${itemId}"] [data-action=toggle-row]`);
  await press("Enter");
  check((await page.locator(`[id="${itemId}"] [data-action=toggle-row]`).getAttribute("aria-expanded")) === "true", "keyboard: Enter expands a row");
  await tabTo(`[id="done-${taskId}"]`, "Shift+Tab");
  const beforeDone = await page.evaluate(() => window.scrollY);
  await press("Space");
  const afterDone = await page.evaluate(() => window.scrollY);
  check(Math.abs(afterDone - beforeDone) < vp.height / 2, `keyboard: marking a step done keeps the page in place (moved ${afterDone - beforeDone}px)`);
  check(await page.locator(`[id="done-${taskId}"]`).isChecked(), "keyboard: Space marks a step done");
  check(
    await page.evaluate(() => {
      const a = document.activeElement;
      return !!a && a !== document.body && !a.closest("details:not([open])") && !!a.closest(".checklist");
    }),
    "keyboard: after marking a step done, focus stays on a visible step",
  );

  // With the Done list open: marking a step done, and unchecking one in the Done list, move the
  // step far away. Focus must stay in the section it was in, and the page must not move.
  const sectionOf = () => page.evaluate(() => {
    const sec = document.activeElement?.closest("section");
    return sec ? sec.getAttribute("aria-labelledby") || sec.className : "";
  });
  await tabTo("section.done-list > details > summary");
  await press("Enter");
  check(await page.locator("section.done-list > details").evaluate((d) => (d as HTMLDetailsElement).open), "keyboard: Enter opens the Done list");
  await tabTo("section:not(.done-list) input[data-action=toggle-done]:not(:checked)", "Shift+Tab");
  for (const [what, key] of [["marking a step done", "Space"], ["unchecking a step in the Done list", "Space"]] as const) {
    if (what.startsWith("unchecking")) await tabTo("section.done-list input[data-action=toggle-done]:checked");
    const sec = await sectionOf();
    const y = await page.evaluate(() => window.scrollY);
    await press(key);
    const moved = (await page.evaluate(() => window.scrollY)) - y;
    const nowSec = await sectionOf();
    check(Math.abs(moved) < vp.height / 2 && nowSec === sec, `keyboard, Done list open: ${what} keeps focus in its section and the page in place (${sec} -> ${nowSec}, moved ${moved}px)`);
    const next = await press("Tab");
    const tabSec = await sectionOf();
    check(tabSec === sec, `keyboard, Done list open: the next Tab after ${what} goes on in the same section (${tabSec}, ${next?.label ?? "nothing"})`);
    await press("Shift+Tab");
  }
  await tabTo("section.done-list > details > summary", "Shift+Tab"); // close it again
  await press("Enter");

  // A change that empties a whole section: focus goes to the heading of the next section that is
  // still there (or the previous one), the page does not move, and the next Tab goes on from there.
  const placeOfFocus = () =>
    page.evaluate(() => {
      const keyOf = (x: Element) => x.getAttribute("aria-labelledby") || x.className;
      const secs = [...document.querySelectorAll("section.checklist > section")];
      const own = document.activeElement?.closest("section.checklist > section");
      const i = own ? secs.indexOf(own) : -1;
      return { own: own ? keyOf(own) : "", order: [...secs.slice(i + 1), ...secs.slice(0, Math.max(i, 0)).reverse()].map(keyOf) };
    });
  const emptiesSection = async (what: string, key: string) => {
    const before = await placeOfFocus();
    const y = await page.evaluate(() => window.scrollY);
    await page.keyboard.press(key);
    await page.waitForTimeout(50);
    const after = await page.evaluate((b) => {
      const keyOf = (x: Element) => x.getAttribute("aria-labelledby") || x.className;
      const secs = [...document.querySelectorAll("section.checklist > section")];
      const a = document.activeElement;
      const sec = a?.closest("section.checklist > section");
      return {
        ownGone: !secs.some((x) => keyOf(x) === b.own),
        expected: b.order.find((k) => secs.some((x) => keyOf(x) === k)) ?? "",
        sec: sec ? keyOf(sec) : "",
        onHeading: !!a && (a.tagName === "H2" || (a.tagName === "SUMMARY" && !!a.querySelector("h2"))),
        label: a ? `${a.tagName} "${(a.textContent ?? "").trim().slice(0, 40)}"` : "nothing",
      };
    }, before);
    const moved = (await page.evaluate(() => window.scrollY)) - y;
    check(after.ownGone, `keyboard: ${what} empties its section (${before.own})`);
    check(
      after.onHeading && after.sec === after.expected && Math.abs(moved) < vp.height / 2,
      `keyboard: after ${what}, focus is on the heading of the next section still there and the page stays (${before.own} -> ${after.sec}, expected ${after.expected}, on ${after.label}, moved ${moved}px)`,
    );
    const landed = await focused(); // also records it as the last focus for the Tab-order check
    if (landed && !landed.ring) problems.add(`no visible focus ring on ${landed.label} after ${what}`);
    if (landed?.ring && landed.contrast < 3) problems.add(`focus ring contrast ${landed.contrast.toFixed(2)} on ${landed.label} after ${what}`);
    const next = await press("Tab");
    check(!!next?.after, `keyboard: the next Tab after ${what} goes forward (${next?.label ?? "nothing"})`);
  };
  const reviewCount = await page.locator("section[aria-labelledby=sec-review] li.item").count();
  check(reviewCount > 1, `keyboard: there are several steps to review for "Mark all" (${reviewCount})`);
  // "Mark all" is near the top of a long page: start from the page heading and Tab forward.
  await page.locator("h1").focus();
  await page.evaluate(() => ((window as unknown as { __lastFocus?: Element }).__lastFocus = document.activeElement ?? undefined));
  if (reviewCount > 1 && (await tabTo("[data-action=review-all-yes]"))) await emptiesSection('"Mark all"', "Enter");

  // The only step left in a section: mark the others done with the mouse, then the last by keyboard.
  const smallest = await page.evaluate(() => {
    const secs = [...document.querySelectorAll("section.phase")].filter((x) => x.getAttribute("aria-labelledby") !== "sec-review");
    const counts = secs.map((x) => [x.getAttribute("aria-labelledby") ?? "", x.querySelectorAll("input[data-action=toggle-done]:not(:checked)").length] as const).filter(([, n]) => n > 0);
    counts.sort((a, b) => a[1] - b[1]);
    return counts[0]?.[0] ?? "";
  });
  const boxes = (sel: string) => page.locator(sel);
  const inSmallest = `section[aria-labelledby="${smallest}"] input[data-action=toggle-done]:not(:checked)`;
  while ((await boxes(inSmallest).count()) > 1) await boxes(inSmallest).first().click();
  await boxes(inSmallest).first().focus();
  await emptiesSection("marking done the only step in a section", "Space");

  // The last step in an open Done list: uncheck the others with the mouse, then the last by keyboard.
  const doneOpen = () => page.locator("section.done-list > details").evaluate((d) => (d as HTMLDetailsElement).open);
  if (!(await doneOpen())) await page.locator("section.done-list > details > summary").click();
  const inDone = "section.done-list input[data-action=toggle-done]:checked";
  while ((await boxes(inDone).count()) > 1) await boxes(inDone).first().click();
  await boxes(inDone).first().focus();
  await emptiesSection("unchecking the last step in an open Done list", "Space");

  // Source notes open with Enter.
  await tabTo("details.source-notes > summary");
  await press("Enter");
  check((await page.locator("details.source-notes[open]").count()) === 1, "keyboard: Enter opens Source notes");

  // Clear my data. The native confirm box is accepted by the dialog handler (it has no page keys).
  if (await tabTo("[data-action=clear]", "Shift+Tab")) {
    await page.keyboard.press("Enter");
    await page.waitForSelector("[data-action=start]", { timeout: 5000 }).catch(() => undefined);
  }
  check((await page.evaluate(() => Object.keys(localStorage))).length === 0, "keyboard: Clear my data works from the keyboard");
  await onHeading("the start screen");

  check(problems.size === 0, `keyboard: focus is always visible and in reading order${problems.size ? `: ${[...problems].join("; ")}` : ""}`);
  check(errors.length === 0, `keyboard: no errors in the page${errors.length ? `: ${errors.join("; ")}` : ""}`);
  await context.close();
}
