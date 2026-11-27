# 01 Workspace restructure

Status: needs-triage
Type: task

Move copied starter from repo root into `apps/web` (`@home/web`); root becomes pnpm workspace (`apps/*`, `packages/*`).

- Root `package.json`: private, `packageManager: pnpm@12.x`, `engines.node`, root scripts delegating to `vp run`.
- `.node-version` → 26 (currently 24.21.0).
- `pnpm-workspace.yaml`: package globs; catalog for shared versions. Fix: devDeps reference `vitest: catalog:` but catalog defines no `vitest`; add pin + `vitest@*` override per Vite+ docs.
- Drop Storybook (`.storybook/`, deps, scripts) and `renovate.json`; stylelint only if CSS remains. Merge stray `.1.gitignore` into `.gitignore`.
- Record starter source commit in `apps/web/README.md`.
- Keep `routeTree.gen.ts` committed.

Done: clean clone → `pnpm install` → `pnpm dev` serves starter page from `apps/web`; `pnpm build` passes.
