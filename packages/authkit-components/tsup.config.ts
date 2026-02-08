import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { 'authkit-components': 'src/index.ts' },
  format: ['iife', 'esm'],
  dts: true,
  minify: true,
  clean: true,
  outDir: 'dist',
});
