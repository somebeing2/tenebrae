import { defineConfig } from "vite";

const page = (path: string): string => new URL(path, import.meta.url).pathname;

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        rest: page("./index.html"),
        learn: page("./learn.html"),
      },
    },
  },
});
