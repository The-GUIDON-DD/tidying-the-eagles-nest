import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "tidying-the-eagles-nest",
    compatibilityDate: "2026-08-03",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./workers/app.ts",
    observability: {
      enabled: true,
    },
  },
});
