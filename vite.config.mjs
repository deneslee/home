import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { oxfmt, oxlint } from 'oxc-config-mantine';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  fmt: {
    ...oxfmt,
    ignorePatterns: [
      ...oxfmt.ignorePatterns,
      'dist',
      '.output',
      '.tanstack',
      'src/routeTree.gen.ts',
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
      'dist',
      '.output',
      '.tanstack',
      'src/routeTree.gen.ts',
    ],
    options: { typeAware: true, typeCheck: true },
  },
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: lazyPlugins(() => [tanstackStart(), react()]),
});
