// Unit tests for the reader-text checks used by npm run ui-personas. Ids here are synthetic.
import { describe, expect, it } from "vitest";
import { findInternalText, internalNames, schemaFieldNames } from "../../scripts/lib/page-text";

describe("schemaFieldNames", () => {
  it("collects property names at any depth", () => {
    const schema = {
      properties: { fake_field: { type: "string" }, nested: { items: { properties: { inner_one: {} } } } },
      $defs: { x: { properties: { def_field: {} } } },
    };
    expect([...schemaFieldNames(schema)].sort()).toEqual(["def_field", "fake_field", "inner_one", "nested"]);
  });
});

describe("internalNames", () => {
  it("keeps only names with an underscore, without duplicates", () => {
    expect(internalNames(["zz_fake_task", "plain"], ["zz_fake_task", "notes_for_review", "title"])).toEqual([
      "notes_for_review",
      "zz_fake_task",
    ]);
  });
});

describe("findInternalText", () => {
  const names = ["zz_fake_task", "applies_if"];
  it("passes plain reader text", () => {
    expect(findInternalText("Open a bank account before you arrive.", names)).toEqual([]);
  });
  it("finds TODO, item ids and internal names", () => {
    expect(findInternalText("See zz_fake_task. TODO: check", names)).toEqual(["TODO", "internal name zz_fake_task"]);
    expect(findInternalText("Due for zz_fake_task@2016", [])).toEqual(["item id zz_fake_task@2016"]);
    expect(findInternalText("x@unknown", [])).toEqual(["item id x@unknown"]);
    expect(findInternalText("field applies_if was empty", names)).toEqual(["internal name applies_if"]);
  });
  it("does not match a name inside a longer word or an email address", () => {
    expect(findInternalText("zz_fake_task_more and me@example.com", names)).toEqual([]);
  });
});
