// The fields of an item that the reader sees as text, so that placeholders ("TODO: ...") never
// reach them: npm run validate fails on a TODO here. TODO stays allowed in structured fields
// (timing offsets, priority, apostille_needed / translation_needed), which the app shows as
// neutral wording ("Timing not known yet", "not confirmed yet"), and in review notes.

// notes_for_review follow and reason: the Source notes ending of an owner decision ("We chose to follow ...").
const TASK_PATHS = ["title", "summary", "steps", "first_action", "brief", "where.office", "where.online_url", "cost", "notes_if.text", "notes_if.warning", "notes_if.step", "timing.estimate", "timing.trigger", "notes_for_review.follow", "notes_for_review.reason"];
const DOCUMENT_PATHS = ["title", "how_to_obtain", "translation_condition", "notes_for_review.follow", "notes_for_review.reason"];
const QUESTION_PATHS = ["text", "help", "options.label", "unknown_label"];

export const READER_PATHS = { task: TASK_PATHS, document: DOCUMENT_PATHS, question: QUESTION_PATHS } as const;

/** Every string under the reader-facing paths of an item, with where it is. */
export function readerStrings(kind: keyof typeof READER_PATHS, item: unknown): { path: string; text: string }[] {
  const out: { path: string; text: string }[] = [];
  const collect = (v: unknown, path: string) => {
    if (typeof v === "string") out.push({ path, text: v });
    else if (Array.isArray(v)) v.forEach((x, i) => collect(x, `${path}[${i}]`));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) collect(x, `${path}.${k}`);
  };
  for (const spec of READER_PATHS[kind]) {
    // Walk the dotted path; arrays along the way are walked element by element.
    const walk = (v: unknown, keys: string[], path: string) => {
      if (v === undefined || v === null) return;
      if (Array.isArray(v)) return v.forEach((x, i) => walk(x, keys, `${path}[${i}]`));
      if (!keys.length) return collect(v, path);
      if (typeof v === "object") walk((v as Record<string, unknown>)[keys[0]!], keys.slice(1), path ? `${path}.${keys[0]}` : keys[0]!);
    };
    walk(item, spec.split("."), "");
  }
  return out;
}

/** Reader-facing strings that contain a TODO placeholder. */
export function readerTodos(kind: keyof typeof READER_PATHS, item: unknown): string[] {
  return readerStrings(kind, item)
    .filter((s) => /\bTODO\b/.test(s.text))
    .map((s) => `${s.path} contains a TODO, which readers would see: move the gap to notes_for_review and remove it from the text`);
}
