import { copyFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import jsconfigPaths from "vite-jsconfig-paths";

// Vercel sirve 404.html con estado 404 en las rutas sin archivo ni rewrite
const notFoundPage = () => ({
  name: "not-found-page",
  apply: "build",
  writeBundle({ dir }) {
    copyFileSync(join(dir, "index.html"), join(dir, "404.html"));
  },
});

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          [
            "babel-plugin-styled-components",
            {
              displayName: true,
              fileName: false,
            },
          ],
        ],
      },
    }),
    jsconfigPaths(),
    notFoundPage(),
  ],
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  build: {
    outDir: "build",
  },
  server: {
    port: 3000,
    open: false,
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
