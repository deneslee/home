Build a reusable starter for modular web apps. One user. Desktop-first, usable on phone. Run locally first. Zero recurring hosting cost.

Start from the Mantine TanStack Start template (React, TypeScript). Node 26, pnpm 12 workspaces, Vite+ 1.8. Use Mantine for components and theming. Connect TanStack Query to local Convex via `@convex-dev/react-query` with server-side rendering. Keep shell preferences in Zustand, one store per request, persisted in a cookie.

Use a flat monorepo. `apps/web` owns routes and assembles modules. `packages/ui` holds reusable components. `packages/convex` owns schema, queries and writes. Import through public exports. Prefer native APIs. Add shared abstractions only when a real module needs them.

First prove the full path. `pnpm dev` starts host and backend. Edit a Convex value through a shared UI component in one tab, see it update in another without refresh. Run typecheck, lint, format, Knip, tests and build locally and in GitHub Actions. Use Vitest with Testing Library and jsdom for UI, `convex-test` for backend.

Then build a persistent shell around placeholder pages:

- Top bar with menu toggle, mega-menu links and a spotlight trigger that opens a command palette.
- Sidebar with grouped, nested links and settings at bottom. Support icon collapse, hover expansion, resizing and docked or overlay mode.
- Context panel with the same panel controls. Tab or dropdown selects current-page data and metadata.

Keep page content and search results as placeholders. Product features, authentication and deployment come later.
