import { defineConfig } from "vite";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    target: "es2022"
  },
  plugins: [
    {
      name: "copy-root-static",
      writeBundle(options) {
        const rootDir = process.cwd();
        const outDir = options.dir || resolve(rootDir, "dist");
        mkdirSync(outDir, { recursive: true });
        for (const file of ["manifest.webmanifest", "sw.js", "roads.geojson"]) {
          const src = resolve(rootDir, file);
          if (existsSync(src)) {
            copyFileSync(src, resolve(outDir, file));
          }
        }
      }
    }
  ]
});
