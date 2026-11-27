# Convex backend

Run `pnpm --filter @home/convex dev` from the workspace root to run the local backend. On first run, choose local development without an account if Convex prompts you.

The counter is a local development fixture. Its public query and mutation are available without authentication. Keep this deployment local. Import functions through `@home/convex/api` and types through `@home/convex/dataModel`.

The Convex CLI regenerates `convex/_generated` during development. Commit the generated files alongside function and schema changes.
