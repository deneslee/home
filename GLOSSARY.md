# Glossary

## Goal
Reusable technical foundation → extensible applications. Start small; grow through real modules and replacement needs. Not a generic application framework upfront.

## Requirements
- Initially one user; browser access from desktop and phone; zero recurring hosting cost, no paid fallback. GitHub Student Developer Pack available; Azure only at no cost.
- Product intent, domain model, features and actual UI design separate from foundation. Earlier UI shell idea (global nav/search, sidebar, context bar, chatbot) is product scope, deferred.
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

## Foundation outcome
First get a working local workspace, host, UI package and Convex connection. Verify install/run/build, exports, dependency boundaries and a disposable end-to-end technical example. Establish minimal checks and verified commands. No product implementation.

Remote access, authentication and deployment are separate follow-on integration work required for the remote-use goal; not blockers for starting locally. Exact validation/tooling choices remain open.

## Independent module work
Fresh agent should work on one module with minimal relevant context, not project history. Once boundaries/commands exist: scoped instructions for ownership/exclusions, public interface, allowed imports, invariants, verified commands/tests, references and escalation. Root instructions: non-obvious shared constraints only. Cross-boundary changes load adjacent contracts. Scope ≠ permission isolation. Smoke-test fresh-session instruction discovery and whole-app checks; exact agent configuration open.

## Documentation lifecycle
By foundation completion, update [Architecture](docs/ARCHITECTURE.md), [Contracts](docs/CONTRACTS.md) and this context to match actual code. Keep only durable knowledge; fold accepted research outcomes into durable docs, retain useful external evidence links. Remove durable links to temporary research before moving it out. No historical questionnaires/ADRs recreated; ADRs only for new consequential decisions. Archive working research outside reusable starter as desired; no extra index.
