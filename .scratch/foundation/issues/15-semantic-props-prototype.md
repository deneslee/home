# 15 Prototype: semantic-only props

Status: needs-triage
Type: prototype
Blocked by: 09

Question: is restricting callers to semantic props (no raw `p={12}` etc.) worth it, and how?
- (a) `defaultProps` + convention;
- (b) `@home/ui` re-exports narrowed components + lint bans `@mantine/core` outside `ui`;
- (c) lint bans raw style props.

Prototype (b) on 1–2 shell components; judge complexity against (a)/(c).

Done: answer + recommendation under `## Answer`; if adopted, rule moved into Architecture/Contracts.

## Answer

Keep (a) for the foundation. Use the shared Mantine theme, semantic tokens, component defaults and variants. Keep narrowing at component boundaries that already own a reusable behavior. Revisit workspace-wide enforcement when multiple callers need the same component policy.

| Approach | Finding |
|---|---|
| (a) Theme defaults and convention | Uses the existing theme and native Mantine APIs. Reviews catch visual exceptions. Typechecking cannot distinguish an intentional raw style prop from drift. |
| (b) Narrowed UI exports and import lint | A context-tabs component kept its title, tab labels, active tab and content while accepting only a semantic panel value. Typechecking rejected `p={12}` on the wrapper, and scoped lint rejected a direct `@mantine/core` import. A blanket host rule flagged six other files after this migration, including the host provider and test provider. Adopting it would need more wrappers or deliberate exceptions. |
| (c) Style-prop lint | Could flag specific JSX attributes. A useful policy would need to distinguish Mantine component names and aliases, forwarded/spread props, theme tokens and intentional exceptions. The prototype did not implement this rule. |

The throwaway implementation is `feat/foundation-semantic-props-prototype` at `41b9ee3`. In that worktree, `pnpm typecheck` and the existing route-context test passed. The app's public UI exports and import rules were not changed by this experiment.
