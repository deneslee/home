# 09 Host shell frame

Status: resolved
Type: task
Blocked by: 04

Generic shell components in `@home/ui` (props/data driven); host composes them in root layout (`AppShell`): global nav (burger, spotlight trigger, mega-menu slot), sidebar (grouped nested nav, settings at bottom), context bar, main.

Host owns typed nav config (groups, icons, typed `to`) and a placeholder settings route. No product content.

Done: all routes render inside shell; nav config drives sidebar; ui tests for components.

## Answer

Implemented in `7d1c5e8`. Shell component tests, host typecheck, and build passed.
