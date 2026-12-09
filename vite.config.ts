// Static build of the web app (web/ -> dist/). Content is read from content/ at build time,
// validated, and bundled into the page: the app makes no network requests at runtime.

import { defineConfig, type Plugin } from "vite";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { loadContent } from "./scripts/lib/load-content";
import { validateContent } from "./src/content/validate";
import { cleanSite, repoFromRemote } from "./src/app/site";

const CONTENT_ID = "virtual:content";
const contentDir = join(import.meta.dirname, "content");

function contentPlugin(): Plugin {
  return {
    name: "aliyah-content",
    resolveId: (id) => (id === CONTENT_ID ? "\0" + CONTENT_ID : undefined),
    load(id) {
      if (id !== "\0" + CONTENT_ID) return undefined;
      const { bundle, problems } = loadContent(contentDir);
      const errors = [...problems, ...validateContent(bundle).errors];
      if (errors.length) {
        throw new Error(`content has errors; run npm run validate\n${errors.map((e) => `  ${e.file}: ${e.message}`).join("\n")}`);
      }
      for (const f of [...bundle.questions, ...bundle.tasks, ...bundle.documents]) this.addWatchFile(join(contentDir, f.file));
      const data = {
        questions: bundle.questions.map((f) => f.data),
        tasks: bundle.tasks.map((f) => f.data),
        documents: bundle.documents.map((f) => f.data),
      };
      return `export default ${JSON.stringify(data)};`;
    },
  };
}

/** Output of a git command, or "" (no git, no remote). */
function git(args: string[]): string {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

// Where the site is published from (see src/app/site.ts). On GitHub Actions SITE_REPO is the
// repository and GITHUB_SHA the commit; locally they come from git. SITE_CONTACT_EMAIL is optional.
const site = cleanSite({
  repo: process.env.SITE_REPO || repoFromRemote(git(["remote", "get-url", "origin"])),
  version: (process.env.GITHUB_SHA || git(["rev-parse", "HEAD"])).slice(0, 7) || "dev",
  contact: process.env.SITE_CONTACT_EMAIL || null,
});

export default defineConfig({
  define: { __SITE__: JSON.stringify(site) },
  root: "web",
  base: "./",
  plugins: [contentPlugin()],
  // The bundle is mostly the content itself (about 145 kB gzipped); one file keeps the app offline-simple.
  build: { outDir: "../dist", emptyOutDir: true, chunkSizeWarningLimit: 2000 },
});
