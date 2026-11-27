# 01 Workspace restructure

Status: needs-triage
Type: task

Move copied starter from repo root into `apps/web` (`@home/web`); root becomes pnpm workspace (`apps/*`, `packages/*`).

- Root `package.json`: private, `packageManager: pnpm@12.x`, `engines.node`, root scripts delegating to `vp run`.
- `pnpm-workspace.yaml`: package globs.
- Record starter source commit in `apps/web/README.md`.

Prerequisite: [Groundwork map](../../groundwork/map.md) implemented (Node 26, Yarn/template cleanup, dependency update, catalog fixes, tooling, references happen there at repo root first).
- Keep `routeTree.gen.ts` committed.
- Root package (currently `home`) becomes the private workspace root; app is `@home/web`. Move app-only deps to `apps/web`.
- Agent tooling: `scripts/link-skills.mjs` links every `**/.agents/skills` (skip `node_modules`) into the sibling `.claude/skills`; gitignore `**/.claude/skills/`; knip ignore `**/.agents/**`. Add `apps/web/.agents/skills`: TanStack Router/Start skills copied from the installed `@tanstack/router-core`, `start-client-core`, `react-start` `skills/` dirs (subset: data loading, search params, server functions, SSR; record versions), plus Modern Web Guidance.

Reference: Vite+ monorepo template (`voidzero-dev/vite-plus` `packages/cli/templates/monorepo`): `apps/*`, `packages/*`, `tools/*`; root `ready: vp check && vp run -r test && vp run -r build`; `catalogMode: prefer`. Check via DeepWiki.

Done: clean clone → `pnpm install` → `pnpm dev` serves starter page from `apps/web`; `pnpm build` passes; session start links root and `apps/web` skills.
