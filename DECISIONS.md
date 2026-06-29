# DECISIONS.md — Mitti aur Megh

## D001 — GameTemplate is a plain Container, not a Component

**Date:** 2026-06-29  
**Context:** `GameTemplate` was initially a `Component` subclass with deferred `build()`. `GameScene.mount()` accessed template slots immediately after construction, before the deferred `build()` microtask ran, causing `Cannot read properties of undefined (reading 'addChild')`.  
**Decision:** Made `GameTemplate` a plain `Container` subclass with synchronous construction. Slots are available immediately after `new GameTemplate(app)`.  
**Trade-off:** Template no longer participates in the Component lifecycle (no `setProps`, no typed events). This is acceptable because templates are pure layout descriptors with no logic.

---

## D002 — Graphics cannot have children in Pixi v8

**Date:** 2026-06-29  
**Context:** `DialogSystem` was calling `this._bg.addChild(dialogLine)` where `_bg` is a `Graphics`. Pixi v8 emits a deprecation warning: "Only Containers will be allowed to add children in v8.0.0".  
**Decision:** Added a separate `_content: Container` alongside the `_bg: Graphics` background. `_content` is positioned identically to `_bg` and receives the dialog lines.  
**Rule established:** Never call `addChild()` on a `Graphics` object. Use a sibling `Container` for any children that need to be layered over a Graphics background.

---

## D003 — Component Events must extend `Record<string, unknown>`

**Date:** 2026-06-29  
**Context:** TypeScript generic `E extends Record<string, unknown>` requires that event interface types have an index signature. Plain interfaces like `{ tap: void }` don't satisfy this.  
**Decision:** All event interfaces extend `Record<string, unknown>`: `interface ButtonEvents extends Record<string, unknown> { tap: void; }`.  
**Alternative considered:** Loosen the generic to `E extends object` — rejected because `Record<string, unknown>` better communicates intent (event keys are strings with typed values).

---

## D004 — Player shadow uses an ellipse Graphics, not DropShadowFilter

**Date:** 2026-06-29  
**Context:** CLAUDE.md specifies: "DropShadowFilter on the character layer container, not on the sprite itself" AND "Ghibli-style drop shadow beneath character (use DropShadowFilter on the character layer container)".  
**Decision:** Applied DropShadowFilter on the Player's container (which is added to the characters layer). Also drew a separate ellipse shadow graphic beneath the feet for the "grounded" feel. Both exist together — the ellipse gives a close-cast shadow, the filter gives soft ambient shadow.  
**Performance:** Filter is on one Container, not on individual sprites — 1 render pass total.

---

## D005 — Loading progress is simulated (1.2 seconds), not tied to real asset loads

**Date:** 2026-06-29  
**Context:** Year 1 prototype has no external assets to load (all graphics are procedurally drawn). A real asset loader would be a no-op.  
**Decision:** `LoadingScene` simulates progress over 1200ms using `performance.now()`. This gives a polished intro while showing the game's theming before the game world renders.  
**Future:** When real texture atlases are added, replace the simulation with `Assets.load('/assets/world.json', progress => ...)`.

---

## D006 — Organisms self-register with app.ticker, Templates do not

**Date:** 2026-06-29  
**Context:** Per skill reference (component-system.md, Option C): "Organisms self-register with app.ticker in build(), deregister in teardown(). Atoms and molecules do not."  
**Decision:** Applied strictly. All 5 organisms (HUD, DialogSystem, Joystick, ActionButtons, NotebookPanel) register in `build()` and deregister in `teardown()`. Atoms (Label, ProgressBar, Icon) and molecules (Button, StatBar, SeasonBadge, DialogLine) have `update()` methods but never touch the ticker.

---

## D007 — vite@5 instead of latest Vite

**Date:** 2026-06-29  
**Context:** Node.js 20.18.3 is installed. Vite 8 requires Node 22+. pnpm create vite@latest failed with engine mismatch.  
**Decision:** Pinned `vite@5` which supports Node 18+. Vite 5.4.21 was installed. All features needed (HMR, TS, asset handling) work identically.
