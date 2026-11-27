import { oxfmt, oxlint } from 'oxc-config-mantine';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    ...oxfmt,
    ignorePatterns: [
      ...oxfmt.ignorePatterns,
      '**/dist',
      '**/.output',
      '**/.tanstack',
      '**/routeTree.gen.ts',
      '**/convex/_generated',
      '.agents',
      '.claude',
      '.scratch',
      '*.html',
      '*.yml',
      '*.json',
      '*.css',
    ],
  },
  lint: {
    ...oxlint,
    ignorePatterns: [
      '**/*.{mjs,cjs,js,d.ts,d.mts}',
      '**/dist',
      '**/.output',
      '**/.tanstack',
      '**/routeTree.gen.ts',
      '**/convex/_generated',
    ],
    options: { typeAware: true, typeCheck: true },
  },
});
