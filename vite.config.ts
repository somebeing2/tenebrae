import { defineConfig } from "vite";

const page = (path: string): string => new URL(path, import.meta.url).pathname;

// GitHub Pages serves project sites from /<repo>/, Manus static hosting from "/".
const base = process.env.PAGES_BASE ?? "/";

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      input: {
        rest: page("./index.html"),
        learn: page("./learn.html"),
      },
    },
  },
});
