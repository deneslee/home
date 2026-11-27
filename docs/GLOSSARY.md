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

## Foundation outcome
First get a working local workspace, host, UI package and Convex connection. Verify install/run/build, exports, dependency boundaries and a minimal end-to-end path: host shell renders UI components showing live backend data; a minimal write updates another open tab live. Fast checks run locally and in CI. No product implementation.

Two stages: (1) workspace and backend end-to-end, proving boundaries and checks; (2) host shell. Desktop is primary; phone layout must work, not be polished.

Remote access, authentication and deployment are separate follow-on integration work required for the remote-use goal; not blockers for starting locally. Exact validation/tooling choices remain open.

## Independent module work
Fresh agent should work on one module with minimal relevant context, not project history. Once boundaries/commands exist: scoped instructions for ownership/exclusions, public interface, allowed imports, invariants, verified commands/tests, references and escalation. Root instructions: non-obvious shared constraints only. Cross-boundary changes load adjacent contracts. Scope ≠ permission isolation. Smoke-test fresh-session instruction discovery and whole-app checks; exact agent configuration open.

## Documentation lifecycle
By foundation completion, update [Architecture](ARCHITECTURE.md), [Contracts](CONTRACTS.md) and this context to match actual code. Keep only durable knowledge; fold accepted research outcomes into durable docs, retain useful external evidence links. Remove durable links to temporary research before moving it out. No historical questionnaires/ADRs recreated; ADRs only for new consequential decisions. Archive working research outside reusable starter as desired; no extra index.
