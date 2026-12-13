// CLI: npm run check-links [-- --content-only]
//
// Checks every source link in content/ (url, translation_url) and every link in
// docs/sources.md. Polite: honours robots.txt (User-agent: *), one request at a time per
// host with a delay between, 15 s timeout, generic User-Agent. Writes docs/link-check.json,
// which `npm run validate` reads: a content source pointing at a dead link is an error.
// Exits 1 if any content source link is dead.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent, loadLetters } from "./lib/load-content";
import type { ContentBundle, ContentFile, Source } from "../src/content/types";

export const USER_AGENT = "aliyah-navigator-link-checker/0.1";
export const PER_HOST_DELAY_MS = 1000;
export const TIMEOUT_MS = 15_000;

export type LinkStatus = "ok" | "dead" | "blocked" | "robots_disallowed" | "error";

export interface LinkResult {
  url: string;
  status: LinkStatus;
  code?: number;
  detail?: string;
}

export interface LinkReport {
  checked_on: string;
  results: LinkResult[];
}

// ---------------------------------------------------------------------------
// Pure helpers (unit tested)

/** URLs to check: content and letter sources (url + translation_url) and links in a markdown file. */
export function collectUrls(bundle: ContentBundle, markdown = "", letters: ContentFile[] = []): { content: Set<string>; docs: Set<string> } {
  const content = new Set<string>();
  for (const f of [...bundle.tasks, ...bundle.documents, ...letters]) {
    const sources = ((f.data as { sources?: Source[] }).sources ?? []) as Source[];
    for (const s of sources) {
      // archived_from is the original of an archive copy: usually dead or blocked by design.
      for (const u of [s.url, s.translation_url]) if (u) content.add(u);
    }
  }
  const docs = new Set<string>();
  for (const m of markdown.matchAll(/https?:\/\/[^\s<>"`\]|]+/g)) docs.add(trimUrl(m[0]));
  return { content, docs };
}

/**
 * A URL found in prose may carry trailing punctuation, a closing quote or the ")" of a markdown
 * link. Parentheses and apostrophes inside a URL (Wikisource and Kol Zchut titles, e.g. the
 * geresh in ואוצ'רים) are kept; parentheses only when balanced.
 */
export function trimUrl(url: string): string {
  let u = url;
  for (;;) {
    const before = u;
    u = u.replace(/[.,;:']+$/, "");
    const open = (u.match(/\(/g) ?? []).length;
    const close = (u.match(/\)/g) ?? []).length;
    if (u.endsWith(")") && close > open) u = u.slice(0, -1);
    if (u === before) return u;
  }
}

interface RobotsRules {
  allow: string[];
  disallow: string[];
}

/** Rules for User-agent: * from a robots.txt body. */
export function parseRobots(body: string): RobotsRules {
  const rules: RobotsRules = { allow: [], disallow: [] };
  let inStar = false;
  let lastWasAgent = false;
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    if (!line) continue;
    const [k, ...rest] = line.split(":");
    const key = k.trim().toLowerCase();
    const value = rest.join(":").trim();
    if (key === "user-agent") {
      if (!lastWasAgent) inStar = false;
      if (value === "*") inStar = true;
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (!inStar) continue;
    if (key === "disallow" && value) rules.disallow.push(value);
    if (key === "allow" && value) rules.allow.push(value);
  }
  return rules;
}

function ruleMatches(rule: string, path: string): boolean {
  const anchored = rule.endsWith("$");
  const body = anchored ? rule.slice(0, -1) : rule;
  const re = new RegExp("^" + body.split("*").map((p) => p.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + (anchored ? "$" : ""));
  return re.test(path);
}

/** Longest matching rule wins; Allow wins a tie. */
export function robotsAllows(rules: RobotsRules, pathAndQuery: string): boolean {
  const best = (list: string[]) => Math.max(-1, ...list.filter((r) => ruleMatches(r, pathAndQuery)).map((r) => r.length));
  return best(rules.allow) >= best(rules.disallow);
}

const DNS_CODES = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_NONAME"]);

/** Classifies an HTTP response or a network error. */
/** GET bodies are cut to this length; a body this long counts as a full page, not a challenge page. */
export const BODY_LIMIT = 20_000;

export function classify(res: { status: number; body?: string } | { error: { code?: string; name?: string; message: string } }): Omit<LinkResult, "url"> {
  if ("error" in res) {
    const code = res.error.code ?? (res.error as { cause?: { code?: string } }).cause?.code;
    if (code && DNS_CODES.has(code)) return { status: "dead", detail: `DNS: ${code}` };
    if (res.error.name === "AbortError" || res.error.name === "TimeoutError") return { status: "error", detail: "timeout" };
    return { status: "error", detail: code ?? res.error.message };
  }
  const { status, body = "" } = res;
  // A challenge page, not a page that merely mentions a captcha: MediaWiki sites (he.wikisource.org)
  // name hCaptcha in every page's config, and a content page may hold a form with one. "captcha"
  // counts only in the <title>, with a known vendor marker, or on a page shorter than BODY_LIMIT.
  const challenge =
    /cf-chl|challenge-platform|Just a moment\.\.\./i.test(body) ||
    /<title[^>]*>[^<]*captcha/i.test(body) ||
    /_Incapsula_Resource|px-captcha|captcha-delivery\.com/i.test(body) ||
    (body.length < BODY_LIMIT && /captcha/i.test(body));
  if (status === 404 || status === 410) return { status: "dead", code: status };
  if ([401, 403, 429].includes(status) || (status === 503 && challenge)) return { status: "blocked", code: status };
  if (status >= 200 && status < 400) return challenge ? { status: "blocked", code: status, detail: "bot challenge page" } : { status: "ok", code: status };
  return { status: "error", code: status };
}

// ---------------------------------------------------------------------------
// Network

type Fetch = typeof fetch;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function request(f: Fetch, url: string, method: "HEAD" | "GET") {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await f(url, { method, redirect: "follow", signal: ctrl.signal, headers: { "User-Agent": USER_AGENT } });
    const body = method === "GET" ? (await res.text()).slice(0, BODY_LIMIT) : "";
    return { status: res.status, body };
  } finally {
    clearTimeout(timer);
  }
}

/** Wait before confirming a 404 / 410 with a GET: some servers (gov.il) answer 404 briefly. */
export const RECHECK_DELAY_MS = 5000;

/**
 * HEAD first, then GET (to look for bot-challenge pages). A 404 / 410 on HEAD is confirmed by a
 * GET after a pause: gov.il was seen answering 404 to pages that loaded fine moments later.
 */
export async function checkUrl(f: Fetch, url: string, recheckDelayMs = RECHECK_DELAY_MS): Promise<LinkResult> {
  try {
    const head = await request(f, url, "HEAD");
    if (head.status === 404 || head.status === 410) await sleep(recheckDelayMs);
    const get = await request(f, url, "GET");
    return { url, ...classify(get) };
  } catch (e) {
    return { url, ...classify({ error: e as Error & { code?: string } }) };
  }
}

export async function checkAll(urls: string[], f: Fetch = fetch, delayMs = PER_HOST_DELAY_MS, log: (r: LinkResult) => void = () => {}): Promise<LinkResult[]> {
  const byHost = new Map<string, string[]>();
  for (const u of urls) {
    let host = "";
    try {
      host = new URL(u).host;
    } catch {
      /* invalid URLs are reported below */
    }
    byHost.set(host, [...(byHost.get(host) ?? []), u]);
  }
  const results: LinkResult[] = [];
  await Promise.all(
    [...byHost].map(async ([host, list]) => {
      let rules: RobotsRules = { allow: [], disallow: [] };
      if (host) {
        try {
          const r = await request(f, `https://${host}/robots.txt`, "GET");
          if (r.status >= 200 && r.status < 300) rules = parseRobots(r.body);
        } catch {
          /* no robots.txt: everything allowed */
        }
      }
      for (const url of list) {
        let result: LinkResult;
        if (!host) result = { url, status: "error", detail: "invalid URL" };
        else {
          const u = new URL(url);
          if (!robotsAllows(rules, u.pathname + u.search)) result = { url, status: "robots_disallowed" };
          else {
            await sleep(delayMs);
            result = await checkUrl(f, url, delayMs ? RECHECK_DELAY_MS : 0);
          }
        }
        results.push(result);
        log(result);
      }
    }),
  );
  return results.sort((a, b) => a.url.localeCompare(b.url));
}

/** Dead URLs from a saved report (for the validator). */
export function deadUrlsFrom(reportPath: string): Set<string> {
  if (!existsSync(reportPath)) return new Set();
  const report = JSON.parse(readFileSync(reportPath, "utf8")) as LinkReport;
  return new Set(report.results.filter((r) => r.status === "dead").map((r) => r.url));
}

// ---------------------------------------------------------------------------
// CLI

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const REPORT_PATH = join(root, "docs", "link-check.json");

async function main() {
  const contentOnly = process.argv.includes("--content-only");
  const { bundle } = loadContent(join(root, "content"));
  const sourcesMd = join(root, "docs", "sources.md");
  const md = !contentOnly && existsSync(sourcesMd) ? readFileSync(sourcesMd, "utf8") : "";
  const { files: letters } = loadLetters(join(root, "content"));
  const { content, docs } = collectUrls(bundle, md, letters);
  const all = [...new Set([...content, ...docs])];
  console.log(`Checking ${all.length} links (${content.size} from content, ${docs.size} from docs/sources.md)...`);
  const results = await checkAll(all, fetch, PER_HOST_DELAY_MS, (r) => {
    if (r.status !== "ok") console.log(`  ${r.status.toUpperCase()}${r.code ? ` ${r.code}` : ""}${r.detail ? ` (${r.detail})` : ""}: ${r.url}`);
  });
  const report: LinkReport = { checked_on: new Date().toISOString().slice(0, 10), results };
  writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2) + "\n");
  const count = (s: LinkStatus) => results.filter((r) => r.status === s).length;
  console.log(
    `\n${count("ok")} ok, ${count("dead")} dead, ${count("blocked")} blocked (bot protection; not dead), ` +
      `${count("robots_disallowed")} skipped by robots.txt, ${count("error")} errors. Report: docs/link-check.json`,
  );
  const deadInContent = results.filter((r) => r.status === "dead" && content.has(r.url));
  if (deadInContent.length) {
    console.log(`FAILED: ${deadInContent.length} content source link(s) are dead; replace them with working sources.`);
    process.exit(1);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(2);
  });
}
