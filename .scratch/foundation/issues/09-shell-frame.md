# 09 Host shell frame

Status: needs-triage
Type: task
Blocked by: 04

Generic shell components in `@home/ui` (props/data driven); host composes them in root layout (`AppShell`): global nav (burger, spotlight trigger, mega-menu slot), sidebar (grouped nested nav, settings at bottom), context bar, main.

Host owns typed nav config (groups, icons, typed `to`) and a placeholder settings route. No product content.

Reference: Mantine AppShell docs/examples (`mantinedev/mantine` `apps/mantine.dev/src/app-shell-examples/`, `pages/core/app-shell.mdx`) via DeepWiki or the Mantine subagent's MCP.

Done: all routes render inside shell; nav config drives sidebar; ui tests for components.
