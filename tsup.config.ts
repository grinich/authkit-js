import { defineConfig } from "tsup";

export default defineConfig({
  entry: { authkit: "src/authkit.ts" },
  format: ["iife"],
  splitting: false,
  sourcemap: true,
  dts: true, // Generate .d.ts file
  minify: false,
  outExtension: () => ({ js: ".js" }),
  clean: false,
  outDir: "docs",
});
