# 03 Convex package, local deployment

Status: resolved
Type: task
Blocked by: 01

`packages/convex` (`@home/convex`) with `convex/` dir, local deployment (no account).

- Minimal schema: one table; one public query, one public mutation with argument validators. No auth (documented as such).
- `exports`: `./api` → `convex/_generated/api`, `./dataModel` → `convex/_generated/dataModel`; nothing else.
- Commit `convex/_generated`.
- `dev` script runs `convex dev` (local); root `pnpm dev` runs it in parallel with host via `vp run`.
- `convex-test` (edge-runtime env) test for query + mutation.

Done: `pnpm dev` starts local backend; test passes; deep import past `exports` fails to resolve.

## Answer

Implemented in `09d3032`. Local anonymous deployment and code generation ran on Windows. The query/mutation test and private deep-import check passed.
