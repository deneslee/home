# Glossary

## Goal
Reusable technical foundation → extensible applications. Start small; grow through real modules and replacement needs. Not a generic application framework upfront.

## Requirements
- Initially one user; browser access from desktop and phone; zero recurring hosting cost, no paid fallback. GitHub Student Developer Pack available; Azure only at no cost.
- Product intent, domain model, features and actual UI design separate from foundation. Host shell (frame and behaviour, placeholder content) is foundation scope; chatbot, real search and actual page content are product scope, deferred.
- Use existing starter/reference implementations; avoid rebuilding framework capabilities.

## Terms
| Term | Meaning |
|---|---|
| Host | Application owning routing, composition and concrete provider selection |
| Module | Cohesive capability with private internals and a small interface; not necessarily a package |
| Package | Independently consumable workspace boundary |
| Technical core | Shared technical mechanisms, not product rules or concrete provider defaults |
| Capability | Functionality a module offers; owns its behavioral contract |
| Seam | Place where behavior can vary without editing callers |
| Adapter | Concrete implementation satisfying a seam |
| Provider | Implementation of a capability at an intentional replacement seam |
| Extension | Trusted contribution to a host; may provide a capability, provider or UI contribution |
| Host shell | Persistent frame around every page: global nav, sidebar, context bar, spotlight. Frame only; no product content |
| Global nav | Top bar: burger, spotlight trigger, mega-menu dropdown nav links |
| Sidebar | Side panel with grouped, nested navigation; settings at bottom. Expanded, collapsed (icons) or hover-expanded; docked (beside content) or undocked (above content); resizable when expanded |
| Context bar | Panel with sidebar behaviour but no nested nav; tab/dropdown header; shows context of current page (e.g. loaded data and its metadata) |
| Spotlight | Command/search palette opened from global nav; UI only until real search exists |
| Fast checks | Typecheck, lint, format, unused-code, unit and simulated-backend tests, build; run locally and on every push/PR |
| Slow checks | Visual/catalog, real-backend integration and end-to-end tests; run separately, not on every push |

## Foundation

The local workspace includes the host shell, reusable UI, a Convex counter for verifying reactivity and fast checks shared with CI. The counter verifies the host-to-backend path by updating a second open tab live. The shell supports desktop panels and phone drawers. See [Architecture](ARCHITECTURE.md) for the implemented boundaries and commands.

Remote access, authentication and deployment are follow-on integration work for the desktop and phone access goal. Product scope remains open.

## Independent module work

Start with the package instructions for ownership, public interfaces, allowed imports, commands and references. For cross-boundary changes, read the relevant [contracts](CONTRACTS.md). Run the root checks before handoff. Package-scoped tool discovery limits what loads into a session. Runtime and filesystem permissions are controlled separately.

## Documentation lifecycle
Keep [Architecture](ARCHITECTURE.md), [Contracts](CONTRACTS.md) and this context aligned with verified implementation. Keep only durable knowledge; fold accepted research outcomes into durable docs, retain useful external evidence links. Remove durable links to temporary research before moving it out. No historical questionnaires/ADRs recreated; ADRs only for new consequential decisions. Archive working research outside reusable starter as desired; no extra index.
