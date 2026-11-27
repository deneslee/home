---
id: RES-2026-11-26-simplicity-principles
title: Simplicity and module design
status: Concluded
date: '2026-11-26'
---

# Simplicity and module design


## Question / decision informed
Avoid premature abstractions while retaining evolvability. Q14, Q20–Q22, Q26–Q35, Q38; [ADR-0002](../adr/0002-minimal-technical-core.md), [ADR-0005](../adr/0005-provider-composition.md).

## Findings
- [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md): depth (small interface, substantial behavior), locality, leverage, seams/adapters, deletion test; test behavior through interfaces.
- [Karpathy Guidelines community adaptation](https://github.com/multica-ai/andrej-karpathy-skills): avoid speculative complexity, keep changes focused. Not an official Karpathy skill.
- [YAGNI](https://martinfowler.com/bliki/Yagni.html), [evolutionary design](https://martinfowler.com/articles/designDead.html), [wrong abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction), [AHA](https://kentcdodds.com/blog/aha-programming): avoid predicting reuse; keep change affordable; prefer concrete code until abstraction earns its cost.
- [Convex best practices](https://docs.convex.dev/understanding/best-practices/) and [Components](https://docs.convex.dev/components/authoring): prefer framework-native structure, isolate when needed.

## Options and recommendation
General wrappers upfront increase uniformity but hide native semantics and impose needless contracts. Direct APIs with selective seams preserve leverage. Accepted synthesis: module before package, native before custom, concrete before generic, direct before indirect, composition before framework, extract on evidence; no empty architecture. Explicit replacement requirements may justify a seam before a second implementation exists.

## Limitations
Design heuristics, not measured outcomes. Re-evaluate against actual code; do not make rules that prohibit justified exceptions without user review.
