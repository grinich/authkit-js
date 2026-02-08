import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { 'authkit-react': 'src/index.tsx' },
  format: ['iife'],
  globalName: 'AuthKitReact',
  dts: true,
  minify: true,
  external: [], // Bundle everything
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
  outDir: 'dist',
});
