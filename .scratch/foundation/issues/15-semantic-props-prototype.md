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
