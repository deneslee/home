# Agent tooling catalog

Type: research
Status: resolved

## Question

Which skills, plugins and MCP servers exist per stack area, and which are high quality? Areas: React best practices (not Vercel/Next.js-centric), TypeScript, TanStack Router/Start/Query (incl. TanStack Intent), Convex (official plugin/skills/MCP), Mantine (MCP, llms.txt), Vite+/Oxc, Zustand, Vitest/Testing Library, accessibility, Context7, GitHub (`gh` skill), docs/library lookup. Per item: source, maintainer (official?), freshness, what it adds over plain docs, install mechanism, context cost.

## Answer

Findings: branch `research/agent-tooling-catalog` (4e0c2e1), file `docs/research/2026-11-27-agent-tooling-catalog.md`. Proposals only; placement decided in Agent tooling placement.

- React: skip Vercel react-best-practices (21/70 rules Next/RSC/SWR-bound); no official React skill; community React 19 skills conflict with Query/Convex fetching. Use react.dev llms.txt via Context7.
- TypeScript: official `typescript-lsp` plugin broken on TS 7 (no `tsserver`); community alternatives immature.
- TanStack: Intent consumer mode with `@tanstack/*` allowlist (23 skills ship in router/start packages); Query via llms.txt pages.
- Convex: Convex MCP (dev deployment only) + hand-picked `convex/agent-skills` subset; skip Convex plugin as default (telemetry default-on reading `.env.local`, MCP pinned old convex, Next/shadcn quickstart).
- Mantine: official `@mantine/mcp-server` + `mantine-form` skill; skip `llms-full.txt` (4.9 MB).
- Vite+/Oxc: reference AGENTS.md shipped in vite-plus package; adapt Oxc lint/format hook to `vp`.
- Zustand: pmndrs docs MCP or llms.txt; skip community skill.
- Vitest/Testing Library: Vitest llms.txt + AI guide; Anthony Fu vitest skill optional; Testing Library via Context7.
- Accessibility: Modern Web Guidance skill (set Baseline target); Chrome DevTools MCP for browser checks; skip Deque Axe MCP.
- Docs/GitHub: Context7 at user scope (free 1k calls/month); `gh` CLI; skip GitHub MCP plugin.
- Caution: Intent, Convex plugin, TanStack CLI, Context7 inject instruction blocks; review against thin-instructions rule.
