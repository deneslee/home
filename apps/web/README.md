# Web host

The TanStack Start host was copied from the [Mantine TanStack Start template](https://github.com/mantinedev/mantine-tanstack-start-template/tree/f2a4a3b607624919ab11f19ccffabce7b66e5fb0) at commit `f2a4a3b607624919ab11f19ccffabce7b66e5fb0`.

Run `pnpm dev` from the workspace root to start the host and its local Convex backend. The host reads `VITE_CONVEX_URL` from its environment and defaults to `http://127.0.0.1:3210` in development. When building for local preview, set `VITE_CONVEX_URL` to that address before running `pnpm build`.
