import { oxfmt, oxlint } from 'oxc-config-mantine';
import { defineConfig } from 'vite-plus';

const publicExportsOnly = {
  paths: ['@home/web', '@home/convex'],
  patterns: [
    {
      group: [
        '@home/web/**',
        '@home/ui/**',
        '@home/convex/**',
        '!@home/convex/api',
        '!@home/convex/dataModel',
      ],
      message: 'Import only declared workspace package exports.',
      caseSensitive: true,
    },
  ],
};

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
      '**/.agents/**',
      '**/.claude/**',
      '**/*.{mjs,cjs,js,d.ts,d.mts}',
      '**/dist',
      '**/.output',
      '**/.tanstack',
      '**/routeTree.gen.ts',
      '**/convex/_generated',
    ],
    options: { typeAware: true, typeCheck: true },
    jsPlugins: ['./scripts/workspace-lint.mjs'],
    rules: {
      ...oxlint.rules,
      'workspace/no-relative-package-escape': 'error',
      'eslint/no-restricted-imports': ['error', publicExportsOnly],
    },
  },
});
