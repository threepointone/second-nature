import { defineConfig } from "cf/config";

// Static files only: `npm run deploy` builds ./dist and uploads it.
export default defineConfig({
  worker: {
    name: "second-nature",
    compatibilityDate: "2026-12-17",
    domains: ["secondnature.sunilpai.dev"],
  },
});
