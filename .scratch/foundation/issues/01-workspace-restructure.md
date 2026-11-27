# 01 Workspace restructure

Status: resolved
Type: task

Move copied starter from repo root into `apps/web` (`@home/web`); root becomes pnpm workspace (`apps/*`, `packages/*`).

- Root `package.json`: private, `packageManager: pnpm@12.x`, `engines.node`, root scripts delegating to `vp run`.
- `pnpm-workspace.yaml`: package globs.
- Record starter source commit in `apps/web/README.md`.

Prerequisite: [Groundwork map](../../groundwork/map.md) implemented (Node 26, Yarn/template cleanup, dependency update, catalog fixes, tooling, references happen there at repo root first).
- Keep `routeTree.gen.ts` committed.

Done: clean clone → `pnpm install` → `pnpm dev` serves starter page from `apps/web`; `pnpm build` passes.

## Answer

Implemented in `44738cf`. Clean-clone frozen install, host dev HTTP 200, and production build passed.
