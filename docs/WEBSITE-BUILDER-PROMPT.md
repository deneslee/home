Build a reusable starter for modular web apps. One user. Desktop-first, usable on phone. Run locally first. Zero recurring hosting cost.

Use a flat monorepo. `apps/web` owns routes and assembles modules. `packages/ui` holds reusable components. `packages/convex` owns schema, queries and writes. Import through public exports. Prefer native APIs. Add shared abstractions only when a real module needs them.

First prove the full path. Show one editable value from Convex using a shared UI component. Edit in one browser tab, see the other update live without refresh. Verify install, run and build. Run fast checks locally and in CI.

Then build a persistent shell around placeholder pages:

- Top bar with menu toggle, mega-menu links and a spotlight trigger that opens a command palette.
- Sidebar with grouped, nested links and settings at bottom. Support icon collapse, hover expansion, resizing and docked or overlay mode.
- Context panel with the same panel controls. Tab or dropdown selects current-page data and metadata.

Keep page content and search results as placeholders. Product features, authentication and deployment come later.
