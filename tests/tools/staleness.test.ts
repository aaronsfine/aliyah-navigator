// S1: the staleness report on a SYNTHETIC fixture (fake ids, example.org URLs, invented dates).
import { describe, expect, it } from "vitest";
import { monthsBefore, stalenessMarkdown, stalenessReport, stalenessSummary, type CitingItem } from "../../scripts/lib/staleness";
import type { Source } from "../../src/content/types";

const src = (url: string, fetched: string, last_updated: string | null, publisher = "zz_pub"): Source => ({
  id: `s_${url.length}`,
  url,
  title: `Fake page ${url}`,
  publisher,
  kind: "organization",
  language: "en",
  last_updated,
  fetched,
});
const A = "https://example.org/a";
const B = "https://example.org/b";
const C = "https://example.org/c";
const items: CitingItem[] = [
  { id: "zz_task_one", verification: "source_checked", sources: [src(A, "2026-01-10", "2025-12-01"), src(B, "2026-11-01", "2026-10-01")] },
  { id: "zz_task_two", verification: "unverified", sources: [src(A, "2026-02-01", "2026-01-15"), src(C, "2026-11-20", null)] },
  { id: "zz_doc_three", verification: "source_checked", sources: [src(B, "2026-11-01", null)] },
];
const TODAY = "2026-12-09";

describe("monthsBefore", () => {
  it("goes back whole months and clamps to the month's end", () => {
    expect(monthsBefore("2026-12-09", 6)).toBe("2026-06-09");
    expect(monthsBefore("2026-08-31", 6)).toBe("2026-02-28");
    expect(monthsBefore("2026-03-15", 6)).toBe("2025-09-15");
  });
});

describe("stalenessReport", () => {
  const r = stalenessReport(items, TODAY);
  it("has one row per URL, oldest fetch first, with the oldest fetch and latest update", () => {
    expect(r.rows.map((x) => x.url)).toEqual([A, B, C]);
    expect(r.rows[0]).toMatchObject({ fetched: "2026-01-10", lastUpdated: "2026-01-15", citedBy: ["zz_task_one", "zz_task_two"] });
    expect(r.rows[1]).toMatchObject({ lastUpdated: "2026-10-01", undatedIn: ["zz_doc_three"], citedBy: ["zz_doc_three", "zz_task_one"] });
  });
  it("flags old fetches and missing last-updated dates", () => {
    expect(r.staleBefore).toBe("2026-06-09");
    // B has a date in one item's record but none in another's: the row is flagged.
    expect(r.rows.map((x) => x.flags)).toEqual([["fetched_over_6_months_ago"], ["no_last_updated"], ["no_last_updated"]]);
  });
  it("lists source_checked items that rest on a flagged source", () => {
    // Judged on each item's own records: zz_task_one's B is dated, zz_doc_three's B is not.
    expect(r.checkedOnFlagged).toEqual([
      { id: "zz_doc_three", urls: [B] },
      { id: "zz_task_one", urls: [A] },
    ]);
  });
  it("shows a range when items disagree on the last-updated date", () => {
    const two = stalenessReport(
      [
        { id: "zz_x", verification: "unverified", sources: [src(A, "2026-11-01", "2024-10-10")] },
        { id: "zz_y", verification: "unverified", sources: [src(A, "2026-11-01", "2026-06-29")] },
      ],
      TODAY,
    );
    expect(stalenessMarkdown(two)).toContain("| 2024-10-10 to 2026-06-29 |");
  });
  it("is empty for no sources", () => {
    expect(stalenessReport([], TODAY)).toMatchObject({ rows: [], checkedOnFlagged: [] });
  });
});

describe("output", () => {
  const r = stalenessReport(items, TODAY);
  it("writes a markdown table and the source_checked list", () => {
    const md = stalenessMarkdown(r);
    expect(md).toContain("| 2026-01-10 | 2025-12-01 to 2026-01-15 | fetched over 6 months ago | zz_pub |");
    expect(md).toContain("- `zz_task_one`: <https://example.org/a>");
    expect(md).toContain("No last-updated date recorded: 2.");
    expect(md).toContain("| 2026-11-01 | 2026-10-01; none in `zz_doc_three` | no last-updated date |");
  });
  it("prints a short terminal summary", () => {
    const s = stalenessSummary(r);
    expect(s).toContain("3 sources; 3 flagged");
    expect(s).toContain("source_checked items on a flagged source: zz_doc_three, zz_task_one.");
  });
});
