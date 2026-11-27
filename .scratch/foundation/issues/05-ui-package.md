# 05 UI package and theme

Status: resolved
Type: task
Blocked by: 01

`packages/ui` (`@home/ui`): theme (`createTheme`) with semantic tokens and component `defaultProps`/variants; one presentational component used by 04. `@mantine/core`/`@mantine/hooks` as peer deps. Explicit `exports`.

Host keeps `MantineProvider`, `ColorSchemeScript`, Mantine CSS imports, PostCSS config; imports theme from `@home/ui`.

Done: host renders with theme from `@home/ui`; jsdom + Testing Library test for the component; no host/convex imports in `ui`.

## Answer

Implemented in `cbf5b84`. The host consumed the package theme. The live counter component passed its jsdom test.
