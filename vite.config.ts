// Static build of the web app (web/ -> dist/). Content is read from content/ at build time,
// validated, and bundled into the page: the app makes no network requests at runtime.

import { defineConfig, type Plugin } from "vite";
import { join } from "node:path";
import { loadContent } from "./scripts/lib/load-content";
import { validateContent } from "./src/content/validate";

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

export default defineConfig({
  root: "web",
  base: "./",
  plugins: [contentPlugin()],
  // The bundle is mostly the content itself (about 145 kB gzipped); one file keeps the app offline-simple.
  build: { outDir: "../dist", emptyOutDir: true, chunkSizeWarningLimit: 2000 },
});
