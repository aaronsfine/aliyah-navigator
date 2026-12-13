// Node-only: reads content/**/*.yaml into a ContentBundle.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { parse } from "yaml";
import type { ContentBundle, ContentFile } from "../../src/content/types";

export interface LoadProblem {
  file: string;
  message: string;
}

function listYaml(dir: string): string[] {
  let out: string[] = [];
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of entries.sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out = out.concat(listYaml(full));
    else if (/\.ya?ml$/i.test(name)) out.push(full);
  }
  return out;
}

function readAll(contentDir: string, sub: string, problems: LoadProblem[]): ContentFile[] {
  return listYaml(join(contentDir, sub)).flatMap((full) => {
    const file = relative(contentDir, full).replace(/\\/g, "/");
    try {
      return [{ file, data: parse(readFileSync(full, "utf8")) }];
    } catch (e) {
      problems.push({ file, message: `YAML parse error: ${(e as Error).message}` });
      return [];
    }
  });
}

export function loadContent(contentDir: string): { bundle: ContentBundle; problems: LoadProblem[] } {
  const problems: LoadProblem[] = [];
  const read = (sub: string) => readAll(contentDir, sub, problems);
  return {
    bundle: { questions: read("questions"), tasks: read("tasks"), documents: read("documents") },
    problems,
  };
}

/** content/letters/*.yaml: the letter catalog ("Explain this letter"), validated separately. */
export function loadLetters(contentDir: string): { files: ContentFile[]; problems: LoadProblem[] } {
  const problems: LoadProblem[] = [];
  return { files: readAll(contentDir, "letters", problems), problems };
}
