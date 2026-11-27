# 05 UI package and theme

Status: needs-triage
Type: task
Blocked by: 01

`packages/ui` (`@home/ui`): theme (`createTheme`) with semantic tokens and component `defaultProps`/variants; one presentational component used by 04. `@mantine/core`/`@mantine/hooks` as peer deps. Explicit `exports`.

Host keeps `MantineProvider`, `ColorSchemeScript`, Mantine CSS imports, PostCSS config; imports theme from `@home/ui`.

Agent tooling: `packages/ui/.agents/skills/mantine-form`. Official `@mantine/mcp-server` (`npx -y @mantine/mcp-server`; tools `search_docs`, `get_item_doc`, `get_item_props`, `list_items`, `get_api`) only as inline `mcpServers` of a Mantine subagent (`.claude/agents/`), not `.mcp.json`.

Done: host renders with theme from `@home/ui`; jsdom + Testing Library test for the component; no host/convex imports in `ui`.
