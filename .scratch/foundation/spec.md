# Foundation spec

Status: needs-triage

Implements [Foundation outcome](../../docs/GLOSSARY.md#foundation-outcome). Terms: [Glossary](../../docs/GLOSSARY.md). Rules: [Architecture](../../docs/ARCHITECTURE.md), [Contracts](../../docs/CONTRACTS.md).

## Done when
- Clean clone → `pnpm install` → `pnpm dev` starts host + local Convex.
- Host shell renders `@home/ui` components showing live Convex data; minimal write updates a second open tab live.
- Root fast checks pass locally and in CI.
- Docs match code (documentation lifecycle).

Out of scope: auth, remote access, deployment/hosting, GitHub Pages, slow checks, TanStack DB, real search, chatbot, product content, Postgres/FastAPI.

## Stages
1. **Workspace + backend end-to-end** (01–08): proves boundaries and checks.
2. **Host shell** (09–15): frame and behaviour, placeholder content.
3. **Docs** (16).

## Decisions
| Area | Decision |
|---|---|
| Starter | Mantine TanStack Start template, `master` @ `f2a4a3b607624919ab11f19ccffabce7b66e5fb0` (2026-11-22); source commit recorded in `apps/web` README; no upstream history |
| Workspace | pnpm 12 workspaces; `apps/web` (`@home/web`), `packages/ui` (`@home/ui`), `packages/convex` (`@home/convex`); all private; versions in `pnpm-workspace.yaml` catalog |
| Runtime | Node 26 LTS pinned (`.node-version` + `engines`) |
| Toolchain | Vite+ (`vp`) 1.8: lint (oxlint, type-aware), fmt (oxfmt), test (Vitest), `vp run` workspace tasks; one root `vite.config` with overrides; no Turbo/Nx |
| Template extras | Keep Knip. Drop Storybook, Renovate; stylelint only if CSS remains |
| Dev | Root `pnpm dev` → `vp run` host + `convex dev` in parallel, each owned by its package |
| Convex | Local deployment only (beta, no account). `convex/_generated` committed. Consumers import only `@home/convex/api` and `@home/convex/dataModel` via `exports`; no `src/` entry until needed |
| Data access | Convex Query adapter (`@convex-dev/react-query`) + Start SSR query integration; starter SSR defaults |
| UI / design system | `packages/ui` owns theme, semantic tokens, component `defaultProps`/variants, generic shell components. `@mantine/*` as peer deps. Host owns `MantineProvider`, CSS imports, PostCSS. Callers use semantic props only; enforcement decided after prototype (15) |
| Shell content | Host owns typed nav config (groups, icons, typed `to`) feeding sidebar, mega-menu, spotlight; settings route; context bar content via route `staticData` + route component |
| Shell state | Zustand store created per request, initialised from cookie read during SSR, writes back to cookie. Moves to Convex user settings after auth |
| Boundaries | Package `exports` + TS resolution; lint bans relative escapes across packages, `ui` importing host/convex, deep imports. Dependency-cruiser deferred |
| Tests | Vitest via `vp test`; jsdom + Testing Library for `ui`/`web`; `convex-test` (edge-runtime) for `convex`; one test per boundary. No Playwright |
| Check tiers | Fast checks only (typecheck, lint, fmt, Knip, unit + `convex-test`, build) locally and in one GitHub Actions workflow |
| Agent tooling | Per [Agent tooling placement](../groundwork/issues/07-agent-tooling-placement.md): skills committed in each package's `.agents/skills`, linked into sibling `.claude/skills` by `scripts/link-skills.mjs` (SessionStart hook). Web: copied TanStack Router/Start skills (no Intent), Modern Web Guidance. UI: `mantine-form`; official `@mantine/mcp-server` only in a subagent. Convex: `get-convex/agent-skills` subset; Convex MCP only in a subagent. CI: `github/awesome-copilot` `github-actions-hardening`. No root `.mcp.json`. Research order: Context7 → DeepWiki/`gh` → Exa |
| Reference repos | Per [Reference selection](../groundwork/issues/09-reference-selection.md): no clones, no pins. List: `Refs` line in [RESEARCH.md](../../docs/RESEARCH.md). Read remotely: DeepWiki first, then `gh` (DeepWiki misses example dirs such as Trellaux and unindexed repos). Each ticket names its reference |

## Follow-on (not this spec)
Tooling deep dive (react-doctor, taze, fallow, `vp run` caching, lint rules) · Convex deep dive · agent-tooling setup · density setting · slow checks / UI catalog / Pages · auth, hosting, remote access.

## Tickets
See [issues/](issues/).
