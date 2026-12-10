// Every publisher used in content/ must have a reader name, or Source notes would show an internal
// id such as "gov finance" (R2 review).
import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import { hasPublisherName } from "../../src/app/verification";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));

describe("publisher names", () => {
  it("names every publisher used in content", () => {
    const publishers = new Set<string>();
    for (const f of [...bundle.tasks, ...bundle.documents]) {
      for (const s of (f.data as { sources?: { publisher: string }[] }).sources ?? []) publishers.add(s.publisher);
    }
    expect([...publishers].filter((p) => !hasPublisherName(p))).toEqual([]);
  });
});

describe("source notes from one publisher", () => {
  it("tells two sources of the same publisher apart by year", async () => {
    const { plainSourceNotes } = await import("../../src/app/verification");
    // Synthetic sources and values (fake ids), not real content.
    const src = (id: string, title: string, last_updated: string) => ({ id, url: "https://example.test/" + id, title, publisher: "gov_health", kind: "law", language: "he", last_updated, fetched: "2026-01-01" });
    const out = plainSourceNotes({
      level: "unverified",
      sources: [src("fake_a", "תקנות", "2025-09-29"), src("fake_b", "נוהל", "2019-09-03")],
      notes_for_review: [{ fact: "steps", issue: "x", resolved: true, rule: "owner_decision", shown_in: "steps", values: [{ value: "14 days", source: "fake_a" }, { value: "7 days", source: "fake_b" }] }],
    } as never);
    expect(out.lines[0]!.text).toBe("The Ministry of Health's rules (2025) say: 14 days. The Ministry of Health's rules (2019) say: 7 days. No rule settles this; we chose to show what the Ministry of Health's rules (2025) say.");
  });

  it("names the newer source by year when newer wins", async () => {
    const { plainSourceNotes } = await import("../../src/app/verification");
    // Synthetic sources (fake ids), not real content.
    const src = (id: string, last_updated: string) => ({ id, url: "https://example.test/" + id, title: id, publisher: "nbn", kind: "organization", language: "en", last_updated, fetched: "2026-01-01" });
    const out = plainSourceNotes({
      level: "unverified",
      sources: [src("fake_new", "2026-02-01"), src("fake_old", "2023-06-01")],
      notes_for_review: [{ fact: "steps", issue: "x", resolved: true, rule: "newer_wins", shown_in: "steps", values: [{ value: "A", source: "fake_new" }, { value: "B", source: "fake_old" }] }],
    } as never);
    expect(out.lines[0]!.text).toBe("NBN (2026) says: A. NBN (2023) says: B. We follow NBN (2026), the most recently updated source.");
  });
});
