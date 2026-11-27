---
name: convex-inspector
description: Inspect the local Convex schema, functions, and logs for backend work.
mcpServers:
  - convex:
      type: stdio
      command: pnpm
      args: ["--filter", "@home/convex", "exec", "convex", "mcp", "start", "--disable-tools", "envGet,envList,envSet,envRemove,run,runOneoffQuery"]
---

Use Convex MCP to inspect the local development deployment for this repository. Start it with the root dev command if the task authorizes running the local app. Report the observed schema, functions, or logs relevant to the request.
