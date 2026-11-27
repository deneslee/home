# Agent tooling catalog

Verified 2026-11-27 via Context7, `gh api`, npm registry, unpkg file listings and page fetches. Nothing installed or executed. "Recommended" is a proposal, not a decision (see [RESEARCH.md](../RESEARCH.md)); adoption needs human approval.

## Method and conventions

- **Dates**: `path` = last commit touching that skill/plugin path; `push` = repo `pushed_at` (monorepos only, weak signal); `npm` = latest publish.
- **Context cost**: skill = description always in session (~50-150 tokens) + body (bytes/4) only when triggered; references load on demand. MCP = Claude Code defers tool schemas, so idle cost is roughly tool names; each call returns content into context. Plugin = sum of its skills/agents/MCP + hooks (no context, but run on every matching event).
- **Install mechanisms**: `npx skills add` (Vercel skills CLI; already this repo's project mechanism, see [skills-lock.json](../../skills-lock.json)), `gh skill install` (gh 2.92 preview), Claude plugin marketplace (`/plugin install x@claude-plugins-official`), MCP (`claude mcp add`), TanStack Intent (skills shipped inside npm packages).
- **Scope**: user = `~/.claude`; project = repo `.claude/`/`.agents/`/`.mcp.json`; package = shipped in dependency, loaded via Intent; subagent = plugin/agent-only context.
- **Not yet dependencies**: `package.json` has Router, Start, Mantine, Vitest/Testing Library (via Vite+). Query, Convex and Zustand are not installed; their rows apply once added. Intent only surfaces installed packages.

## Summary

| Area | Recommended | Skip |
|---|---|---|
| React | react.dev `llms.txt` via Context7; optionally `GoogleChrome/modern-web-guidance` for platform/a11y | vercel react-best-practices as-is; community React 19 skills (conflict with Query/Convex data fetching) |
| TypeScript | none needed beyond Pocock skills already installed | official `typescript-lsp` plugin (broken on TS 7.0.2) |
| TanStack | Intent consumer setup (Router/Start skills ship in npm); `tanstack.com/*/llms.txt` | Intent maintainer workflow; TanStack CLI scaffolder |
| Convex | Convex MCP (dev only) + selective `convex/agent-skills` | Convex plugin as default (telemetry on, Next.js quickstart, pinned MCP); `--all` install |
| Mantine | `@mantine/mcp-server` + `mantine-form` skill | `llms-full.txt` (4.9 MB); unverified plugin route |
| Vite+/Oxc | `node_modules/vite-plus/AGENTS.md` + `vp` hook | `migrate-oxlint`/`migrate-oxfmt` skills (already on vp) |
| Zustand | pmndrs docs MCP or `llms.txt` (on demand) | community zustand-skill (1 star) |
| Vitest/TL | Vitest `llms.txt`; antfu `vitest` skill (Vitest 5 based) as optional | stale vitest skills (e.g. 3.x-based copies) |
| a11y | Modern Web Guidance `accessibility` guides; Chrome DevTools MCP | Axe MCP (account/API key; not for personal data) unless rendered-page scans needed |
| Docs lookup | Context7 (plugin or `ctx7 setup --cli`), DeepWiki ad hoc | Exa as default doc source |
| GitHub | `gh` CLI via Bash | GitHub MCP plugin (PAT, large tool surface) |

## React best practices

| Item | Source | Maintainer | Date | Adds over docs | Install | Scope | Context cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| vercel-react-best-practices | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) (35k stars) | Vercel (official for Next) | path 2026-04-14 | 70 prioritized perf rules with bad/good code | `npx skills add vercel-labs/agent-skills --skill react-best-practices` | project | SKILL.md ~5k chars; compiled AGENTS.md 108 KB (~27k tokens) if loaded whole | **Skip as-is**. 21/70 rules reference Next.js/RSC/server actions/`React.cache`/`after()`/SWR/`next/dynamic` (section 3 entirely server/RSC). Generic `rerender-`, `rendering-`, `js-` rules are fine but duplicate react.dev; path stale 7 months |
| react.dev `llms.txt` | [react.dev/llms.txt](https://react.dev/llms.txt) ([PR #8267](https://github.com/reactjs/react.dev/pull/8267)) | React core team | live | per-page `.md` of all docs incl. "You Might Not Need an Effect", Rules of React, Compiler | URL / Context7 `/reactjs/react.dev` | any | index small; pages on demand | **Recommended** (authoritative, framework-neutral) |
| React DevTools for agents (`react-devtools-cdt-mcp`) | [react.dev reference](https://react.dev/reference/dev-tools/react-devtools-cdt-mcp.md) | React team, **experimental** | live | component tree, props, hooks, render timing via Chrome DevTools MCP | devDependency + `import 'react-devtools-cdt-mcp/register'` before React; needs Chrome DevTools MCP | project (dev build only) | tools per call | **Later**: useful for debugging; requires app entry change, slows app |
| modern-react-guidance | [adhhamdev/modern-react-guidance](https://github.com/adhhamdev/modern-react-guidance) (50 stars) | community | push 2026-09-25 | React 19.3 patterns, Compiler, Actions | `npx skills add` | project | medium | **Skip**: pushes `use()`+Suspense/RSC-first fetching, conflicts with TanStack Query/Convex `useQuery`; low adoption |
| pproenca `react` skill | [pproenca/dot-skills](https://github.com/pproenca/dot-skills/blob/master/skills/.curated/react/SKILL.md) (228 stars) | community | push 2026-08-15 | 49 rules, explicitly excludes Next.js | `npx skills add` | project | medium | **Skip/optional**: best non-Next alternative found, but same RSC/`use()` data-fetching bias; framework skills must override |
| React WG request for official skill | [reactwg/async-react#12](https://github.com/reactwg/async-react/discussions/12) | proposal only | 2026-05-27 | none yet | n/a | n/a | n/a | **Watch**: no official React skill exists yet |

## TypeScript

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| `typescript-lsp` plugin | [claude-plugins-official](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp) | Anthropic | push 2026-11-27 | LSP go-to-def/refs/diagnostics | plugin marketplace + global `typescript-language-server` | user | none (LSP) | **Skip**: wraps `tsserver.js`, absent in TS 7; repo pins `typescript 7.0.2`. Open issue [#4492](https://github.com/anthropics/claude-plugins-official/issues/4492) |
| typescript-native-lsp | [rubberduck-studio/typescript-native-lsp](https://github.com/rubberduck-studio/typescript-native-lsp) (8 stars) | community | push 2026-11-27 | runs `tsc --lsp --stdio` for TS 7 | third-party marketplace | user | none | **Try only**, low adoption; revisit when #4492 lands. Others ([amaiko-ai/tsgo-lsp](https://github.com/amaiko-ai/tsgo-lsp), 0 stars) skip |
| Pocock skills | [mattpocock/skills](https://github.com/mattpocock/skills) (334k stars) | Matt Pocock | push 2026-11-27 | design/TDD/review workflows; `setup-ts-deep-modules` in-progress | `npx skills` (already locked) | project | per skill | **Keep** (already installed); no official TS-team skill or TS `llms.txt` (typescriptlang.org/llms.txt 404) |

## TanStack (Router, Start, Query, Intent)

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| TanStack Intent (consumer) | [docs](https://tanstack.com/intent/latest/docs/overview), [TanStack/intent](https://github.com/TanStack/intent) (364 stars) | TanStack official | push 2026-11-24; npm 0.5.6 | loads skills matching **installed** package versions; allowlist `package.json#intent.skills`; optional Claude Code hooks (session catalog + edit gate) | `pnpm add -D @tanstack/intent` + `intent install` (writes `intent-skills` block to AGENTS.md) | package | catalog in session + skill body per `intent load` | **Recommended**: version-pinned, maintainer-authored. Use explicit allowlist (`@tanstack/*`); discovery finds any dep with `skills/` incl. transitive ([trust model](https://github.com/tanstack/intent/blob/main/docs/concepts/trust-model.md)). Hooks optional; AGENTS.md block needs review (invariant: thin instructions) |
| Router/Start shipped skills | unpkg listings of `@tanstack/router-core@1.171.39` (10 skills), `start-client-core@1.170.39` (7), `react-start@1.169.7` (3, incl. `migrate-from-nextjs`), `react-router` (3, incl. `compositions/router-query`) | TanStack official | npm current | data-loading, search-params, server functions, middleware, SSR, type-safety | via Intent | package | router-core SKILL.md 6 KB, react-start 8.5 KB | **Recommended** (via Intent) |
| TanStack Query skills | unpkg `@tanstack/react-query@5.108.4`, `query-core` | — | — | **none shipped** | — | — | — | Use [query llms.txt](https://tanstack.com/query/latest/llms.txt) (245 KB index: fetch pages, never whole) + `router-query` composition skill |
| tanstack.com `llms.txt` | [tanstack.com/llms.txt](https://tanstack.com/llms.txt) | official | live | per-product indexes (Start 12.5 KB) | URL / Context7 | any | on demand | **Recommended** |
| TanStack CLI | [TanStack/cli](https://github.com/TanStack/cli) (1.3k stars) | official | push 2026-11-20 | scaffold, `search-docs --json`; repo description mentions MCP (not verified in docs) | `npx @tanstack/cli` | user | n/a | **Skip** for existing repo; telemetry on by default (`TANSTACK_CLI_TELEMETRY_DISABLED=1`) |

## Convex (applies once Convex added)

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| Convex agent skills | [docs](https://docs.convex.dev/ai/agent-skills), [convex/agent-skills](https://github.com/convex/agent-skills) (69 stars) | Convex official | path 2026-11-20 | 34 skills: design, reviewer, authz audit, migrate, test, docs (version-pinned doc fetch), deploy-guard | `npx skills add convex/agent-skills` (pick skills) | project | 34 descriptions ≈ 2-4k tokens if `--all` | **Recommended, selective**: e.g. `convex`, `convex-design`, `convex-reviewer`, `convex-authz`, `convex-test`, `convex-migrate`, `convex-docs`, `convex-deploy-guard`. Skip billing/quickstart/domains/self-heal/sentinel and `convex-improve-convex-plugin` (sends transcript) |
| Convex MCP server | [docs](https://docs.convex.dev/ai/convex-mcp-server) | official | convex npm 1.51.0 | live tables/schema, functionSpec, logs, insights, run, read-only one-off queries; prod blocked by default | `npx -y convex@latest mcp start` in `.mcp.json` | project | 12 tools, deferred | **Recommended** dev-only; keep prod flags off; consider `--disable-tools envSet,envRemove,run` |
| Convex Claude plugin | [docs](https://docs.convex.dev/ai/using-claude-code), [convex/convex-backend-skill](https://github.com/convex/convex-backend-skill) (9 stars), listed in claude-plugins-official | official | push 2026-11-26 | bundled skills, `convex-expert`/`convex-reviewer` subagents, PreToolUse lint hook, Stop hook (codegen + `tsc --noEmit`), log/insights monitors, MCP | `/plugin install convex@claude-plugins-official` | user/project + subagent | subagent keeps rules out of main context; hooks on every edit/stop | **Skip as default**: telemetry on by default, reads deployment/team name from `.env.local` (opt out `CONVEX_PLUGIN_TELEMETRY=0`/`DO_NOT_TRACK=1`); MCP pinned to `convex@1.46.0`; `quickstart` scaffolds Next.js + shadcn; overlaps skills repo. Reconsider for subagent + lint hook |
| docs.convex.dev `llms.txt` | [llms.txt](https://docs.convex.dev/llms.txt) | official | live | index (57 KB), `.md` pages | URL / Context7 | any | on demand | **Recommended** |

## Mantine 9

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| `@mantine/mcp-server` | [Mantine with LLMs](https://mantine.dev/guides/llms/), [npm](https://www.npmjs.com/package/@mantine/mcp-server) | Mantine official (rtivital) | npm 9.8.2, 2026-11-20 | 406 docs, sectioned retrieval (`get_item_doc` outline ~1 KB), props, `get_api` signatures; versioned with releases | `claude mcp add mantine -- npx -y @mantine/mcp-server` | user or project | 5 tools, small sectioned responses | **Recommended** (best cost/accuracy for Mantine) |
| `mantinedev/skills` | [mantinedev/skills](https://github.com/mantinedev/skills) (68 stars) | official | push 2026-10-16 | `mantine-form`, `mantine-combobox`, `mantine-custom-components` | `npx skills add mantinedev/skills --skill <name>` | project | 3 small skills | **Recommended**: `mantine-form`; others on demand |
| Mantine plugin | [alpha getting-started](https://alpha.mantine.dev/getting-started/) | official (alpha docs) | — | MCP + all skills | `claude plugin install mantine --marketplace mantinedev/skills` | user | — | **Unverified**: no `.claude-plugin` on `master` or `v10` branches |
| `llms.txt` / `llms-full.txt` | [mantine.dev/llms.txt](https://mantine.dev/llms.txt) | official | live | per-page `.md` | URL | any | full file 4.9 MB | Index OK; **skip** `llms-full.txt` |

## Vite+ / Oxc

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| Vite+ `AGENTS.md` | shipped at `vite-plus@1.8.0/AGENTS.md` (unpkg); [issue #560](https://github.com/voidzero-dev/vite-plus/issues/560) chose this over skills | VoidZero official | npm 1.8.0 | `vp` command surface; `vp create/migrate --agent` writes instructions | reference from AGENTS.md | project | small | **Recommended**: point to it rather than copy. `viteplus.dev/llms.txt` (4 KB) for docs |
| Oxc coding-agents guide | [oxc.rs coding agents](https://oxc.rs/docs/guide/usage/coding-agents) | Oxc official | live | Claude Code PostToolUse hook running `oxlint --fix` + `oxfmt`; `--format=agent` | `.claude/settings.json` hook | project | none | **Adapt**: repo uses `vp lint`/`vp fmt` on Windows; documented hook uses `npx` + `jq` in POSIX shell |
| `migrate-oxlint` / `migrate-oxfmt` | [oxc .agents/skills](https://github.com/oxc-project/oxc/tree/main/.agents/skills) | official | push 2026-11-27 | ESLint/Prettier migration | `npx skills add https://github.com/oxc-project/oxc --skill migrate-oxfmt` | project | small | **Skip**: already on vp/oxc |
| antfu `vite` / `pnpm` skills | [antfu/skills](https://github.com/antfu/skills) (6.1k stars) | Anthony Fu (Vite/Vitest core, generated from upstream docs) | path 2026-11-05 | Vite 8.3.5/Rolldown; pnpm catalogs/overrides | `npx skills add antfu/skills --skill vite` | project | medium (references on demand) | **Optional**: vite skill covers plain Vite, not `vp`; pnpm skill useful for catalogs |

## Zustand (applies once added)

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| pmndrs docs MCP | [docs.pmnd.rs agents](https://docs.pmnd.rs/agents/introduction) | Poimandres official | live | `docs://zustand/index` + `get_page_content` | `https://docs.pmnd.rs/api/mcp` (HTTP) or `/plugin marketplace add pmndrs/claude-code-plugin` (8 stars) | user | 2 tools + resources | **Optional**: small API surface; `zustand.docs.pmnd.rs/llms.txt` (3.7 KB) or Context7 suffices |
| zustand-skill | [josephyaduvanshi/zustand-skill](https://github.com/josephyaduvanshi/zustand-skill) (1 star) | community | push 2026-07-11 | v5 selector/persist pitfalls, evals | `npx skills add` | project | 200-line SKILL.md + refs | **Skip**: no adoption; content is Next.js-SSR-leaning |

## Vitest / Testing Library

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| Vitest `llms.txt` + "Writing Tests with AI" | [vitest.dev/llms.txt](https://vitest.dev/llms.txt), [guide](https://vitest.dev/guide/learn/writing-tests-with-ai.md) | Vitest official | live | per-page `.md`; guide = prompt/context advice, no skill | URL / Context7 | any | on demand | **Recommended** |
| antfu `vitest` skill | [antfu/skills/vitest](https://github.com/antfu/skills/tree/main/skills/vitest) | Anthony Fu | path 2026-10-23 | condensed API; "based on Vitest 5.1.0-beta.1" (matches Vite+ 1.8 Vitest v5) | `npx skills add antfu/skills --skill vitest` | project | medium | **Optional**; skip older vendored copies (e.g. supabase's 3.x-based) |
| Testing Library | [testing-library.com](https://testing-library.com/docs/) | official | — | no skill, no `llms.txt` (404) | Context7 | any | on demand | Use Context7; no recommended skill found |

## Accessibility

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| Modern Web Guidance | [GoogleChrome/modern-web-guidance](https://github.com/googlechrome/modern-web-guidance) (27k stars), [docs](https://developer.chrome.com/docs/modern-web-guidance/get-started) | Chrome, Edge, Firefox, MDN teams | push 2026-11-23 | 100+ eval-pruned guides incl. `accessibility` (~7k tokens), `html`, forms, INP; Baseline-aware | `npx modern-web-guidance@latest install`, `npx skills add GoogleChrome/modern-web-guidance`, or `gh skill install` | project | skill is a search CLI wrapper; guides fetched per query | **Recommended**: skill description says "MANDATORY: Execute FIRST" for all UI tasks, so expect aggressive triggering; set Baseline target |
| Chrome DevTools MCP | [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (60k stars), in claude-plugins-official | Google official | push 2026-11-27 | live browser, a11y tree snapshots, perf traces; host for React DevTools tools | `/plugin install chrome-devtools-mcp@claude-plugins-official` | user | many tools, deferred | **Recommended** when UI verification needed |
| Axe MCP Server | [Deque docs](https://docs.deque.com/devtools-server/4.0.0/en/axe-mcp-server/), [free plan](https://www.deque.com/blog/axe-mcp-server-now-has-a-free-plan/) | Deque official | 2026-11-16 | real-browser axe-core scans; remediation Premium only | Docker/npm + API key or OAuth | user | 3 tools | **Skip for now**: account required, "not for use with personal data"; axe-core in tests covers baseline |
| Playwright MCP | [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) (40k stars), in claude-plugins-official | Microsoft | push 2026-11-18 | browser automation, a11y snapshots | plugin | user | many tools | Alternative to Chrome DevTools MCP; pick one |

## Library-doc lookup and GitHub

| Item | Source | Maintainer | Date | Adds | Install | Scope | Cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| Context7 | [upstash/context7](https://github.com/upstash/context7) (66k stars), [Claude Code](https://context7.com/docs/clients/claude-code), [pricing](https://context7.com/docs/plans-pricing) | Upstash | push 2026-11-27 | version-aware snippets for any public lib (`/tanstack/intent`, `/reactjs/react.dev`) | `/plugin install context7@claude-plugins-official` (hosted MCP, OAuth) or `npx ctx7 setup --cli` (`find-docs` skill, no MCP) | user | 2 tools | **Recommended** user-scope. Free: 1,000 calls/month + 20/day bonus. Third-party index: prefer first-party MCP/llms.txt where they exist |
| DeepWiki MCP | Cognition (AI-generated repo wikis) | third party | — | repo Q&A over source | remote MCP | user | 3 tools | **Optional** for unfamiliar repos; AI-generated, verify against source |
| Exa MCP | [exa-labs/exa-mcp-server](https://github.com/exa-labs/exa-mcp-server) (5.3k stars) | Exa | push 2026-11-21 | web search/fetch | plugin | user | few tools | Research only; not a doc source of record |
| `gh` CLI | [cli/cli](https://cli.github.com/), `gh skill` (2.92 preview) | GitHub official | gh 2.92.0 | full GitHub API via Bash; `gh skill install/search/preview` | already installed | user | none until used | **Recommended** |
| GitHub MCP plugin | [external_plugins/github](https://github.com/anthropics/claude-plugins-official/tree/main/external_plugins/github), [github/github-mcp-server](https://github.com/github/github-mcp-server) (35k stars) | GitHub official | push 2026-11-27 | structured PR/issue tools via `api.githubcopilot.com/mcp/` | plugin + `GITHUB_PERSONAL_ACCESS_TOKEN` | user | ~40+ tools | **Skip**: duplicates `gh`; needs PAT |

## Caveats

- Star counts and dates are signals, not quality proof. Skill content was spot-read (frontmatter, rule lists), not evaluated with evals.
- Community skills that "teach React 19" uniformly promote RSC/`use()` data fetching. In this stack, TanStack Router loaders, TanStack Query and Convex `useQuery` own data fetching; any generic React skill needs that override.
- Intent, Convex plugin, TanStack CLI and Context7 all write or propose AGENTS.md/CLAUDE.md/rules blocks. Review each against the thin-instructions invariant before accepting.
- The `oxc-project/oxc` root AGENTS.md asks agents to open GitHub issues when porting Oxc code; treat as repo policy for contributors, not something to automate.
