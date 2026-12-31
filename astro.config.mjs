// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Static site: every page is built to HTML at build time. The game is a
// React island that hydrates in the browser.
export default defineConfig({
  site: "https://linkedin-queens-game.vercel.app",
  integrations: [react()],
});
