---
id: ADR-0008
title: Repo Markdown records as issue tracker
status: Proposed
date: '2026-11-27'
---

# Repo Markdown records as issue tracker

## Context
Agent skills (Pocock engineering set) assume a configured issue tracker: GitHub Issues by default, or local `.scratch/` files. Planning already lives in repo Markdown records: plan, dated research, grouped questionnaires and ADRs. A second tracker would duplicate status and split decisions across two stores.

## Decision
The existing records are the issue tracker. [`docs/agents/issue-tracker.md`](../agents/issue-tracker.md) maps each skill operation (publish, fetch, map, claim, block, resolve, research output) onto them; `AGENTS.md` points to it. Skills whose output path is hard-coded defer to that mapping. No GitHub issues, triage labels or `.scratch/`. Domain docs are single-context: `docs/adr/`, no `GLOSSARY.md` until a product glossary is approved.

## Alternatives considered
GitHub Issues with triage labels (skill default; `origin` is GitHub); local `.scratch/` tracker (second status store beside the plan); adapting conventions to each skill's defaults.

## Consequences
One home per record type; skills stay close to upstream with small path edits. Claims are not atomic, so parallel sessions need explicit coordination. Specs and tickets stay unauthorized until coding onboarding; revisit this choice then.

## Evidence
- [Documentation practices research](../research/2026-11-26-documentation-practices.md).
