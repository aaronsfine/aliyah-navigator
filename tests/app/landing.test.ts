// N1: the "Take a number" start screen. Its numbers come from the content; the example checklist
// is the family persona moved to today and is never a saved state.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadContent } from "../../scripts/lib/load-content";
import type { ContentDocument, Question, Task } from "../../src/content/types";
import { exampleState, landingStats, type PersonaFile } from "../../src/app/landing";
import { renderStart } from "../../src/app/render";
import { emptyState } from "../../src/app/state";
import { NO_SITE } from "../../src/app/site";
import { content as engineFixture } from "../engine/fixture-content";

// The synthetic engine fixture (fake ids), with no documents.
const fixture = { ...engineFixture, documents: [] as ContentDocument[] };

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { bundle } = loadContent(join(root, "content"));
const repo = {
  questions: bundle.questions.map((f) => f.data as Question),
  tasks: bundle.tasks.map((f) => f.data as Task),
  documents: bundle.documents.map((f) => f.data as ContentDocument),
};
const family = JSON.parse(readFileSync(join(root, "personas/family.json"), "utf8")) as PersonaFile;
const TODAY = "2026-12-13";

describe("landingStats", () => {
  it("counts steps, distinct source pages, life areas and questions from the content", () => {
    const s = landingStats(fixture);
    expect(s.steps).toBe(fixture.tasks.length);
    expect(s.questions).toBe(fixture.questions.length);
    expect(s.areas).toBe(new Set(fixture.tasks.map((t) => t.category)).size);
    const urls = new Set([...fixture.tasks, ...fixture.documents].flatMap((i) => i.sources.map((x) => x.url)));
    expect(s.sources).toBe(urls.size);
  });
  it("counts a source page cited by several steps once", () => {
    const [a, b] = fixture.tasks;
    const twice = { ...fixture, tasks: [a!, { ...b!, sources: a!.sources }] };
    expect(landingStats(twice).sources).toBe(new Set(a!.sources.map((x) => x.url)).size);
  });
});

describe("renderStart (N1)", () => {
  const stats = landingStats(repo);
  it("shows the real numbers, the privacy line, the disclaimer and both buttons to a first-time visitor", () => {
    const out = renderStart(emptyState(), NO_SITE, stats, TODAY).value;
    expect(out).toContain("Skip the line.");
    expect(out).toContain(`Answer up to ${stats.questions} questions`);
    expect(out).toContain(`>${String(stats.steps).padStart(4, "0")}<`);
    expect(out).toContain(`<strong>${stats.sources}</strong>`);
    expect(out).toContain(`<div class="ticket-number">${stats.areas}</div>`);
    expect(out).toContain("13 Dec 2026");
    expect(out).toContain("Nothing is sent anywhere.");
    expect(out).toContain("A planning aid, not official advice.");
    expect(out).toContain('data-action="start">Take a number');
    expect(out).toContain('data-action="example"');
    expect(out).not.toContain('data-action="clear"');
  });
  it("offers to continue, and to start over, to a visitor who has started", () => {
    const out = renderStart({ ...emptyState(), answers: { arrival_date: "2027-03-01" } }, NO_SITE, stats, TODAY).value;
    expect(out).toContain("Continue your answers");
    expect(out).toContain('data-action="clear">Clear and start over');
  });
  it("offers the checklist to a visitor who has one", () => {
    const out = renderStart({ ...emptyState(), answers: { arrival_date: "2027-03-01" }, finished: true }, NO_SITE, stats, TODAY).value;
    expect(out).toContain('data-action="show-checklist"');
    expect(out).not.toContain('data-action="example"');
  });
});

describe("exampleState (N1)", () => {
  it("keeps the family persona's answers, finished, with the arrival as far from today as the persona wrote it", () => {
    const s = exampleState(family, repo, TODAY);
    expect(s.finished).toBe(true);
    expect(Object.keys(s.answers).sort()).toEqual(Object.keys(family.answers).sort());
    // The persona: today 2026-12-09, arrival 2027-03-01 (82 days later).
    expect(s.answers.arrival_date).toBe("2027-03-05");
    expect(s.completed).toEqual({});
  });
  it("stays in the future as the real date moves on", () => {
    expect(exampleState(family, repo, "2028-06-01").answers.arrival_date).toBe("2028-08-22");
  });
});
