# 06 Boundary enforcement

Status: needs-triage
Type: task
Blocked by: 02, 03, 05

Lint rules (oxlint; minimal alternative only if oxlint lacks a needed rule):
- no relative imports escaping a package;
- `@home/ui` must not import `@home/web` or `@home/convex`;
- no deep imports past declared `exports`.

Knip catches unused exports/deps per workspace. Dependency-cruiser deferred.

Done: each rule fails `pnpm check` on an injected violation.
