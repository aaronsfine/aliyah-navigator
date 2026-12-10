// Finds text a reader should never see: TODO, internal ids (task, document, question and
// checklist item ids) and schema field names. Used by npm run ui-personas; pure, unit-tested.

/** Every property name used anywhere in a JSON schema (recursively). */
export function schemaFieldNames(schema: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(schema)) for (const s of schema) schemaFieldNames(s, out);
  else if (schema && typeof schema === "object") {
    for (const [k, v] of Object.entries(schema)) {
      if ((k === "properties" || k === "patternProperties") && v && typeof v === "object") {
        for (const name of Object.keys(v)) out.add(name);
      }
      schemaFieldNames(v, out);
    }
  }
  return out;
}

/**
 * Words that are internal names. Only names with an underscore are kept: a one-word id or field
 * ("title", "cost") is also an ordinary English word, so finding it in text proves nothing.
 */
export function internalNames(ids: Iterable<string>, fields: Iterable<string>): string[] {
  return [...new Set([...ids, ...fields])].filter((n) => n.includes("_")).sort();
}

/** Problems in a page's text: TODO, a checklist item id (`task@2016`), or an internal name. */
export function findInternalText(text: string, names: readonly string[]): string[] {
  const found: string[] = [];
  if (/\bTODO\b/.test(text)) found.push("TODO");
  const item = /[A-Za-z0-9_]+@(\d{4}|unknown)\b/.exec(text);
  if (item) found.push(`item id ${item[0]}`);
  // A name counts only as a whole word: not inside a longer word or an email address.
  const words = new Set(text.match(/[\w@]+/g) ?? []);
  for (const n of names) if (words.has(n)) found.push(`internal name ${n}`);
  return found;
}
