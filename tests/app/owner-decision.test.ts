// Owner decisions (rule owner_decision) end their Source notes line with "We chose to follow <follow>,
// <reason>." The visible text must never contradict that line: when an item's visible text says
// "We follow X", every owner decision in that item must follow the same X (follow may add the year).
// And follow must point at the shown value's source (first value), never at another value's source.
import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Task } from "../../src/content/types";
import { readerStrings } from "../../src/content/reader-text";
import { plainSourceNotes, sourceName } from "../../src/app/verification";

const { bundle } = loadContent(join(dirname(fileURLToPath(import.meta.url)), "../../content"));
const items: { kind: "task" | "document"; item: Task | ContentDocument }[] = [
  ...bundle.tasks.map((f) => ({ kind: "task" as const, item: f.data as Task })),
  ...bundle.documents.map((f) => ({ kind: "document" as const, item: f.data as ContentDocument })),
];
const owned = items.filter(({ item }) => (item.notes_for_review ?? []).some((n) => n.resolved && n.rule === "owner_decision"));

describe("owner decisions in Source notes", () => {
  it("content has owner decisions to check", () => {
    expect(owned.length).toBeGreaterThan(0);
  });

  it.each(owned.map((o) => [o.item.id, o] as const))("%s: the ending names what is followed and why, and agrees with the visible text", (_id, { kind, item }) => {
    const visible = readerStrings(kind, item)
      .filter((s) => !s.path.startsWith("notes_for_review"))
      .flatMap((s) => [...s.text.matchAll(/\bWe follow ([^;.]+)/g)].map((m) => m[1]!.trim()));
    const lines = plainSourceNotes(item).lines.map((l) => l.text);
    for (const n of (item.notes_for_review ?? []).filter((x) => x.resolved && x.rule === "owner_decision")) {
      expect(n.follow, "follow").toBeTruthy();
      expect(n.reason, "reason").toBeTruthy();
      const ending = `We chose to follow ${n.follow}, ${n.reason}.`;
      expect(lines.some((l) => l.endsWith(ending)), ending).toBe(true);
      for (const v of visible) expect(n.follow!.startsWith(v), `visible "We follow ${v}" vs Source notes "${ending}"`).toBe(true);
      const byId = new Map(item.sources.map((x) => [x.id, x]));
      const values = n.values ?? [];
      const first = byId.get(values[0]!.source)!;
      const follow = n.follow!.toLowerCase();
      for (const v of values.slice(1)) {
        const other = byId.get(v.source)!;
        if (other.publisher === first.publisher) {
          // Same publisher: told apart by year ("the regulations (2025)" vs a 2019 procedure).
          const year = String(other.last_updated ?? "").slice(0, 4);
          if (year && year !== String(first.last_updated ?? "").slice(0, 4)) expect(follow, `follow names the other source's year ${year}`).not.toContain(year);
        } else {
          expect(follow, `follow names another value's source (${sourceName(other)})`).not.toContain(sourceName(other).replace(/^the /i, "").toLowerCase());
        }
      }
      // Positive link: follow names the first source's publisher or a word of its title, unless every
      // value comes from a different organization (per-organization rules, such as health funds).
      const perOrganization = new Set(values.map((v) => byId.get(v.source)!.publisher)).size === values.length && values.length > 2;
      if (!perOrganization) {
        const words = [sourceName(first).replace(/^the /i, "").replace(/'s rules$/, ""), ...first.title.split(/\W+/).filter((w) => w.length >= 5)];
        expect(words.some((w) => follow.includes(w.toLowerCase().replace(/s$/, ""))), `follow "${n.follow}" vs first source ${first.id}`).toBe(true);
      }
    }
    for (const l of lines) expect(l).not.toContain("No rule settles this");
  });
});
