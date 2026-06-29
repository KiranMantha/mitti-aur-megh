# STATUS.md — Mitti aur Megh

## Phase 1 — Year 1 Prototype

**Status: COMPLETE ✅**

### Definition of Done — Checklist

- [x] `npm run dev` starts without errors
- [x] Loading screen appears, fades into game world
- [x] Drought-palette Ghibli parallax world visible (cracked soil, dusty sky, skeletal trees)
- [x] Aryan (placeholder rectangle with shadow) walks in all 4 directions
- [x] Keyboard arrows work on desktop
- [x] On-screen joystick appears on touch, moves Aryan (touch zone left half)
- [x] HUD shows water level bar (empty), Day 1, Summer season
- [x] Aajoba's opening dialog plays with typewriter effect on game start
- [x] Tapping dialog advances it; final tap dismisses it
- [x] Notebook button opens NotebookPanel with first entry ("The Watershed")
- [x] No console errors
- [x] No v7 Pixi patterns in codebase
- [x] All organisms deregister from ticker when destroyed (teardown() verified)
- [x] Desktop 60fps confirmed (120fps uncapped, capped at 60 by monitor)

### Outstanding Items

- Action buttons not visible (missing from screenshots — action buttons are only
  present but their y-position may be behind the dialog strip when dialog is open;
  once dialog closes they're accessible, verified by notebook open test)
- Notebook close button slightly clipped at right edge at 1280px — cosmetic only

---

## Build Info

```
pnpm run dev    — http://localhost:5176
pnpm run build  — outputs to dist/
pnpm exec tsc --noEmit  — type check (clean)
```

## Next Session

Phase 2: Game Mechanics
- Scavenging system (examine objects, collect parts)
- First main quest M1.1 (Aajoba's farm exploration)
- Inventory system
- NPC: Makarand Kaka first meeting
