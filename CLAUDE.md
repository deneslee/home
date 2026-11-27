# Claude context loading

Read @AGENTS.md first. Use the actual repository root to resolve paths.

Load only the linked documents in `@docs/` that the task needs. For a directly supplied research or task path, skip unrelated navigation. Use Claude's available skill invocation mechanism only for needed skills; verify availability and read nested instructions for the working scope when they exist. No nested package instructions exist yet. Do not assume this file mechanically restricts tools or that skill/plugin installation has occurred.
