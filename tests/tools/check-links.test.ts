import { describe, expect, it } from "vitest";
import { BODY_LIMIT, checkAll, checkUrl, classify, collectUrls, parseRobots, robotsAllows, USER_AGENT } from "../../scripts/check-links";
import type { ContentBundle } from "../../src/content/types";

describe("classify", () => {
  it.each<[Parameters<typeof classify>[0], string]>([
    [{ status: 200, body: "<html>ok</html>" }, "ok"],
    [{ status: 301 }, "ok"],
    [{ status: 404 }, "dead"],
    [{ status: 410 }, "dead"],
    [{ status: 403 }, "blocked"],
    [{ status: 429 }, "blocked"],
    [{ status: 401 }, "blocked"],
    [{ status: 503, body: "<title>Just a moment...</title>" }, "blocked"],
    [{ status: 200, body: '<div id="cf-chl-widget">' }, "blocked"],
    [{ status: 200, body: '<title>Captcha check</title>' }, "blocked"],
    [{ status: 200, body: '<form><div class="h-captcha"></div></form>' }, "blocked"],
    // A large content page whose config names hCaptcha (MediaWiki) is not a challenge.
    [{ status: 200, body: `<title>Law</title><script>"wgConfirmEditCaptchaNeededForGenericEdit":"hcaptcha"</script>${"x".repeat(BODY_LIMIT)}`.slice(0, BODY_LIMIT) }, "ok"],
    [{ status: 200, body: `<title data-rh="true">Captcha</title>${"x".repeat(BODY_LIMIT)}` }, "blocked"],
    [{ status: 200, body: `<div id="px-captcha"></div>${"x".repeat(BODY_LIMIT)}` }, "blocked"],
    [{ status: 500 }, "error"],
    [{ error: { code: "ENOTFOUND", message: "x" } }, "dead"],
    [{ error: { name: "AbortError", message: "aborted" } }, "error"],
    [{ error: { code: "ECONNRESET", message: "x" } }, "error"],
  ])("%j -> %s", (res, status) => {
    expect(classify(res).status).toBe(status);
  });
});

describe("robots.txt", () => {
  const rules = parseRobots(`
User-agent: Googlebot
Disallow: /

User-agent: *
Disallow: /private/
Disallow: /*.pdf$
Allow: /private/open/
`);
  it("uses only the * group, longest match wins, Allow wins ties", () => {
    expect(rules.disallow).toEqual(["/private/", "/*.pdf$"]);
    expect(robotsAllows(rules, "/he/page")).toBe(true);
    expect(robotsAllows(rules, "/private/x")).toBe(false);
    expect(robotsAllows(rules, "/private/open/x")).toBe(true);
    expect(robotsAllows(rules, "/docs/guide.pdf")).toBe(false);
    expect(robotsAllows(rules, "/docs/guide.pdf?x=1")).toBe(true);
  });
  it("an empty robots.txt allows everything", () => {
    expect(robotsAllows(parseRobots(""), "/anything")).toBe(true);
  });
});

describe("collectUrls", () => {
  it("takes source urls and translation urls from content, not archived originals; links from markdown", () => {
    const bundle: ContentBundle = {
      questions: [],
      documents: [],
      tasks: [{ file: "t.yaml", data: { sources: [
        { url: "https://a.example/he", translation_url: "https://a.example/en" },
        { url: "https://web.archive.org/web/2026/https://b.example/", archived_from: "https://b.example/" },
      ] } }],
    };
    const md = "| [x](https://c.example/page). | see https://d.example/x, and <https://e.example/y> |";
    const { content, docs } = collectUrls(bundle, md);
    expect([...content]).toEqual(["https://a.example/he", "https://a.example/en", "https://web.archive.org/web/2026/https://b.example/"]);
    expect([...docs]).toEqual(["https://c.example/page", "https://d.example/x", "https://e.example/y"]);
  });

  it("collects letter sources too", () => {
    // Synthetic letter file (example.org URLs).
    const letters = [{ file: "letters/fake_one.yaml", data: { sources: [{ url: "https://f.example/he", translation_url: "https://f.example/en" }] } }];
    const { content } = collectUrls({ questions: [], documents: [], tasks: [] }, "", letters);
    expect([...content]).toEqual(["https://f.example/he", "https://f.example/en"]);
  });

  it("keeps balanced parentheses inside urls (Wikisource / Kol Zchut titles)", () => {
    const law = "https://he.example/wiki/Rules_(Service)_(Fees)";
    const geresh = "https://kz.example/he/Vouchers_(Vouch'ers)_for_olim";
    const md = `<${law}> and [law](${law}), also (see ${law}). and [p](https://x.example/a_(b)). <${geresh}> 'https://q.example/z'`;
    const { docs } = collectUrls({ questions: [], documents: [], tasks: [] }, md);
    expect([...docs]).toEqual([law, "https://x.example/a_(b)", geresh, "https://q.example/z"]);
  });
});

describe("checkUrl / checkAll (mocked fetch)", () => {
  const fakeFetch = (routes: Record<string, number | Error>) => {
    const calls: { url: string; method: string; ua: string }[] = [];
    const f = (async (url: string, init: RequestInit) => {
      calls.push({ url, method: String(init.method), ua: (init.headers as Record<string, string>)["User-Agent"] });
      const r = routes[url];
      if (r instanceof Error) throw r;
      if (r === undefined) return new Response("", { status: 404 });
      return new Response(r === 200 ? "fine" : "", { status: r });
    }) as unknown as typeof fetch;
    return { f, calls };
  };

  it("HEAD then GET, with the generic User-Agent", async () => {
    const { f, calls } = fakeFetch({ "https://a.example/ok": 200 });
    expect(await checkUrl(f, "https://a.example/ok")).toEqual({ url: "https://a.example/ok", status: "ok", code: 200 });
    expect(calls.map((c) => c.method)).toEqual(["HEAD", "GET"]);
    expect(calls.every((c) => c.ua === USER_AGENT)).toBe(true);
  });

  it("a 404 on HEAD is confirmed by a GET; DNS failures are dead", async () => {
    const { f, calls } = fakeFetch({});
    expect((await checkUrl(f, "https://a.example/gone", 0)).status).toBe("dead");
    expect(calls.map((c) => c.method)).toEqual(["HEAD", "GET"]);
    // A transient 404 on HEAD followed by a good GET is ok (seen on gov.il).
    let n = 0;
    const flaky = (async () => new Response(n++ === 0 ? "" : "fine", { status: n === 1 ? 404 : 200 })) as unknown as typeof fetch;
    expect((await checkUrl(flaky, "https://a.example/flaky", 0)).status).toBe("ok");
    const dns = Object.assign(new Error("getaddrinfo"), { code: "ENOTFOUND" });
    expect((await checkUrl(fakeFetch({ "https://nohost.example/": dns }).f, "https://nohost.example/", 0)).status).toBe("dead");
  });

  it("honours robots.txt and fetches it once per host", async () => {
    const robots = "User-agent: *\nDisallow: /secret";
    const calls: string[] = [];
    const f = (async (url: string) => {
      calls.push(url);
      return new Response(url.endsWith("robots.txt") ? robots : "fine", { status: 200 });
    }) as unknown as typeof fetch;
    const results = await checkAll(["https://h.example/secret/x", "https://h.example/open", "https://h.example/open2"], f, 0);
    expect(results.map((r) => `${r.url} ${r.status}`)).toEqual([
      "https://h.example/open ok",
      "https://h.example/open2 ok",
      "https://h.example/secret/x robots_disallowed",
    ]);
    expect(calls.filter((u) => u.endsWith("robots.txt"))).toHaveLength(1);
    expect(calls.some((u) => u.includes("/secret"))).toBe(false);
  });
});
