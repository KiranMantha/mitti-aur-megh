# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

You are the lead developer on **Mitti aur Megh** (Soil and Sky) — an open-world Indian village restoration game. The full Game Design Document is in `mitti-aur-megh-GDD.md`. Read it before doing anything else.

You also have the `2d-game-dev` skill installed which contains:
- Pixi.js v8 correct API patterns (critical — v8 has many breaking changes from v7)
- Ghibli-style visual techniques
- Atomic design component system (Component base class, Scene base, theme shape)
- Open world chunk architecture
- Performance budgets and mobile rules

**Always consult the skill before writing any Pixi.js or game architecture code.**

---

## YOUR FIRST TASK

Scaffold the project and build a playable Year 1, Zone 1 prototype. Specifically:

### What to build

A playable slice of **Hiranyapur — Year 1, Day 1** containing:

1. **Project scaffold** — Vite + TypeScript + Pixi.js v8 + pixi-filters + Howler.js. Folder structure must match the atomic design layout from the skill (`ui/atoms/`, `ui/molecules/`, `ui/organisms/`, `ui/templates/`, `scenes/`, `core/`).

2. **`theme.ts`** — Token file first. All colours (drought palette), fonts, sizes, shadows, animation timings, zIndex constants. Nothing is hardcoded anywhere else.

3. **`core/Component.ts`** — Base Component class extending Pixi Container. Props freeze, deferred `build()`, `update(ticker)`, `setProps()`, `onPropsChange()`, typed event emitter with unsubscribe, `teardown()` + `destroy()`.

4. **`core/Scene.ts`** + **`core/SceneManager.ts`** — Base scene with mount/unmount, scene transition with fade.

5. **`core/GameStore.ts`** — Pub/sub store. Keys needed for Year 1: `waterLevel` (0–1), `season` ('summer'), `dayCount` (number), `playerX`, `playerY`, `notebookOpen` (boolean), `dialogQueue` (array), `activeQuests` (array).

6. **Ghibli parallax world** — 8 background layers (sky, clouds, far mountains, far trees, mid-ground, terrain, structures, foreground). Drought colour palette from theme. Parallax factors per layer. Time-of-day tint overlay. The terrain must look visually like a dry Deccan plateau — cracked earth, skeletal trees, dusty amber sky.

7. **Player character (Aryan)** — Walks on the terrain. 4-directional movement. Placeholder coloured rectangle is fine if no art assets yet — but it must have a soft Ghibli-style drop shadow beneath it (use DropShadowFilter on the character layer container, not on the sprite itself).

8. **On-screen joystick** (`ui/organisms/Joystick.ts`) — Canvas-drawn, zero DOM. Left half of screen touch zone. Emits `{ move: {x, y}, release: void }`. Keyboard arrows also work (unified InputSystem).

9. **HUD** (`ui/organisms/HUD.ts`) — Top-left: water level StatBar (starts empty), day counter Label, season badge. Uses StatBar molecule + SeasonBadge molecule + Label atom.

10. **Dialog system** (`ui/organisms/DialogSystem.ts`) — Bottom strip. Typewriter text. First dialog on game start: Aajoba's opening letter. Paper-texture background (warm #FFF8E7), warm gold border. Portrait placeholder rectangle if no art.

11. **Aajoba's notebook** (`ui/organisms/NotebookPanel.ts`) — Opens via notebook button (bottom-right). Shows first notebook entry: "The Watershed" with a placeholder sketch. Slide-in animation from right.

12. **Action buttons** (`ui/organisms/ActionButtons.ts`) — Bottom-right: Interact [E], Inventory [bag icon], Notebook [📓]. Canvas-drawn.

13. **Loading scene** (`scenes/LoadingScene.ts`) — Simple. ProgressBar atom + Label atom. Fades into GameScene.

14. **GameScene** (`scenes/GameScene.ts`) — Mounts all organisms via GameTemplate. Drives world update(). Starts the opening dialog on mount.

---

## CONSTRAINTS — READ CAREFULLY

### Pixi.js v8 — do not use v7 patterns

```
❌ new Application({ width: 800 })     ✅ await app.init({ width: 800 })
❌ app.view                            ✅ app.canvas
❌ gfx.beginFill(0xff)                 ✅ gfx.rect(...).fill({ color: 0xff })
❌ gfx.endFill()                       ✅ (not needed)
❌ container.addChild(new Sprite(t))   ✅ container.addParticle(new Particle(t))
❌ ticker.add((dt) => x += dt)        ✅ ticker.add((t) => x += t.deltaTime)
❌ from '@pixi/sprite'                 ✅ from 'pixi.js'
❌ sprite.interactive = true           ✅ sprite.eventMode = 'static'
❌ extends DisplayObject               ✅ extends Container
```

### Component architecture — Option C update strategy

- Atoms and molecules: **never** touch `app.ticker` directly
- Organisms: **self-register** with `app.ticker` in `build()`, **deregister** in `teardown()`
- Scenes: call `update()` on world systems (ChunkManager, WorldRenderer) — not on self-ticking organisms
- Store subscriptions: only in organisms, always unsubscribed in `teardown()`

### Dependency rules — strictly one direction

```
Tokens → Atoms → Molecules → Organisms → Templates → Scenes
```

If any file imports from a higher level than itself, it is wrong.

### Performance rules

- `DropShadowFilter` on **layer containers** only, never on individual sprites
- `app.ticker.maxFPS = 30` on mobile (detect with `navigator.userAgent`)
- `resolution: Math.min(window.devicePixelRatio, 2)` — never exceed 2
- `touch-action: none` on canvas CSS — required for mobile joystick
- `{ passive: true }` on all touch event listeners

### Visual rules (Ghibli feel)

- Shadows are never pure black — use theme shadow colours (`0x2D4A1E` for character, `0x1B1B1B` for UI)
- Background haze: subtle `0xC9A96E` gradient overlay at 8% alpha on far layers
- Dialog box: `#FFF8E7` (warm paper), `0xC8A96E` border (warm gold), 2px stroke
- All fonts via BitmapText — never `Text` for anything that updates (avoid GPU re-uploads)
- Drought palette: sky `0xC9A96E`, far hills `0xA0785A`, mid-ground `0x8B6914`, soil `0x6D4C1F`

---

## ORDER OF WORK

Do this in strict order. Commit after each step.

```
Step 1   npm scaffold + install dependencies
Step 2   theme.ts
Step 3   core/Component.ts
Step 4   core/Scene.ts + SceneManager.ts
Step 5   core/GameStore.ts
Step 6   ui/atoms/ — Label, ProgressBar, Icon (placeholders ok)
Step 7   ui/molecules/ — Button, StatBar, SeasonBadge, DialogLine
Step 8   ui/organisms/Joystick.ts
Step 9   ui/organisms/HUD.ts
Step 10  ui/organisms/DialogSystem.ts
Step 11  ui/organisms/ActionButtons.ts
Step 12  ui/organisms/NotebookPanel.ts
Step 13  world/WorldRenderer.ts — parallax layers, drought palette, tint overlay
Step 14  world/Player.ts — movement, shadow
Step 15  core/InputSystem.ts — keyboard + joystick unified
Step 16  ui/templates/GameTemplate.ts
Step 17  scenes/LoadingScene.ts
Step 18  scenes/GameScene.ts — mount everything, opening dialog
Step 19  main.ts — wire app, SceneManager, start LoadingScene
Step 20  Test on mobile viewport in browser devtools
```

---

## DEFINITION OF DONE FOR THIS SLICE

The prototype is complete when:

- [ ] `npm run dev` starts without errors
- [ ] Loading screen appears, fades into the game world
- [ ] Drought-palette Ghibli parallax world is visible — cracked soil, dusty sky, skeletal trees
- [ ] Aryan (placeholder rectangle with shadow) walks in all 4 directions
- [ ] Keyboard arrows work on desktop
- [ ] On-screen joystick appears on touch, moves Aryan on mobile
- [ ] HUD shows water level bar (empty), Day 1, Summer season
- [ ] Aajoba's opening dialog plays with typewriter effect on game start
- [ ] Tapping dialog advances it; final tap dismisses it
- [ ] Notebook button opens NotebookPanel with first entry
- [ ] No console errors
- [ ] No v7 Pixi patterns anywhere in codebase
- [ ] All organisms deregister from ticker when destroyed (verify with destroy test)
- [ ] Runs at 60fps desktop, 30fps mobile (check with `app.ticker.FPS` log)

---

## WHAT NOT TO BUILD YET

Do not build any of the following in this slice — they come in later sessions:

- Chunk system / open world loading (Year 1 prototype is one static scene)
- Scavenging mechanics
- Crafting system
- Check dam construction
- NPC companions (Pinky, Makarand Kaka etc.)
- Quest system
- Inventory system
- Seasonal transitions
- Audio (placeholder silence is fine)
- Particle weather effects
- Any Year 2+ content

---

## REFERENCE FILES IN CONTEXT

- `mitti-aur-megh-GDD.md` — full game design, story, mechanics, quest structure
- `2d-game-dev` skill — Pixi v8 API, component system, atomic design, Ghibli visuals, performance

When in doubt about any Pixi v8 API, check the skill's `references/pixi-v8-api.md`.
When adding any UI element, check `references/atomic-design.md` for which level it belongs to.
When implementing Component or Scene, follow `references/component-system.md` exactly.

---

## OPENING DIALOG CONTENT (hardcoded for prototype)

Use this for the first dialog sequence in GameScene:

```typescript
const openingDialog = [
  {
    speaker:  'Aajoba',
    portrait: 'portrait-aajoba',   // placeholder rectangle if no asset
    text: 'Beta, I ran out of time. But you have what I never did — young hands and a fresh mind.',
  },
  {
    speaker:  'Aajoba',
    portrait: 'portrait-aajoba',
    text: 'This land is thirsty. It has been for four years. But it remembers water. Help it remember.',
  },
  {
    speaker:  'Aajoba',
    portrait: 'portrait-aajoba',
    text: 'Start with the notebook. Everything I learned is in there. Begin where I left off.',
  },
  {
    speaker:  null,
    portrait: null,
    text: '[ Tap to explore Hiranyapur ]',
  },
];
```

---

## FIRST NOTEBOOK ENTRY (hardcoded for prototype)

```typescript
const firstNotebookEntry = {
  id:      'the-watershed',
  title:   'The Watershed',
  sketch:  'sketch-watershed',    // placeholder rectangle
  preview: 'Rain falls on the hills and finds its way down...',
  body: `Rain falls on the Sahayadri hills and flows downward,
following the land's natural slope toward the Hiranya river.
Every structure we build must work WITH this flow, not against it.

The question is never "where do we put water?"
The question is always "where does water want to go?"

Study the cracks in the dry soil. They show you the old pathways.`,
  locked: false,
};
```

---

Start with Step 1. Ask me if anything in the GDD or skill is ambiguous before writing code.