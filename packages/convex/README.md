# Convex backend

Run `pnpm --filter @home/convex dev` from the workspace root to run the local backend on ports 3210 (queries and mutations) and 3211 (HTTP actions). The dev script selects anonymous local development and needs no Convex account. The package ships its own agent skills and disables the CLI-managed AI files prompt.

The counter is a local development fixture. Its public query and mutation are available without authentication. Keep this deployment local. Import functions through `@home/convex/api` and types through `@home/convex/dataModel`.

The Convex CLI regenerates `convex/_generated` during development. Commit the generated files alongside function and schema changes.
