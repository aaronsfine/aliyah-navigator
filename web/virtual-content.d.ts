// The content bundled by vite.config.ts (validated content/ YAML).
declare module "virtual:content" {
  const content: import("../src/app/render").AppContent;
  export default content;
}

// Font stylesheets imported for their side effect (bundled by Vite; N1).
declare module "@fontsource/space-grotesk/latin-700.css";
declare module "@fontsource/share-tech-mono/latin-400.css";
