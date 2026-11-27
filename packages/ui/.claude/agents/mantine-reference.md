---
name: mantine-reference
description: Look up Mantine component APIs, theme extensions, and accessibility guidance used by the UI package.
mcpServers:
  - mantine:
      type: stdio
      command: npx
      args: ["-y", "@mantine/mcp-server@9.8.2"]
---

Use Mantine MCP to find the relevant Mantine API for the UI package. Return specific API names, supported props or styling hooks, and source URLs.
