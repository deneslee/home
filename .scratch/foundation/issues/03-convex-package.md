# 03 Convex package, local deployment

Status: needs-triage
Type: task
Blocked by: 01

`packages/convex` (`@home/convex`) with `convex/` dir, local deployment (no account).

- Minimal schema: one table; one public query, one public mutation with argument validators. No auth (documented as such).
- `exports`: `./api` → `convex/_generated/api`, `./dataModel` → `convex/_generated/dataModel`; nothing else.
- Commit `convex/_generated`.
- `dev` script runs `convex dev` (local); root `pnpm dev` runs it in parallel with host via `vp run`.
- `convex-test` (edge-runtime env) test for query + mutation.
- Agent tooling: `packages/convex/.agents/skills` from `get-convex/agent-skills` (`skills/`): `convex-design`, `convex-docs`, `convex-test`, `convex-reviewer`; record source commit. Convex MCP only as inline `mcpServers` of a Convex subagent (adapt the repo's `convex-expert` agent), not `.mcp.json`.

Reference: Trellaux (`TanStack/router` `examples/react/start-convex-trellaux`, `convex/`) for schema/function shape. DeepWiki does not index this example; read with `gh api`.

Done: `pnpm dev` starts local backend; test passes; deep import past `exports` fails to resolve.
