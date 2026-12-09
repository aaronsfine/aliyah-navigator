// The content bundled by vite.config.ts (validated content/ YAML).
declare module "virtual:content" {
  const content: import("../src/app/render").AppContent;
  export default content;
}
