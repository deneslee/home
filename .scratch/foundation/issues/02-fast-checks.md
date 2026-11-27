# 02 Root fast checks with Vite+

Status: resolved
Type: task
Blocked by: 01

One root `vite.config` (lint/fmt overrides per package). Root `pnpm check` runs fast checks across workspace via `vp run`: typecheck, lint, fmt check, Knip (workspace-aware config), tests, build.

Done: `pnpm check` passes, and fails on an injected lint/type/format/unused-export error. Commands recorded in root README/AGENTS.

## Answer

Implemented in `6823055`. Verified type, lint, format, and unused-code failure probes through the root checks.
