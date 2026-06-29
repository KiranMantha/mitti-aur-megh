# PROJECT_PLAN.md — Mitti aur Megh

## Architecture Overview

```
Browser → Vite dev server → TypeScript → Pixi.js v8 (WebGL)
```

### Layer Stack (bottom → top)

```
app.stage
└── SceneManager.current (Scene extends Container)
    ├── WorldContainer (WorldRenderer)
    │   ├── sky layer          (parallaxX: 0.00)
    │   ├── clouds layer       (parallaxX: 0.02)
    │   ├── far-mountains      (parallaxX: 0.06)
    │   ├── far-trees          (parallaxX: 0.12)
    │   ├── mid-ground         (parallaxX: 0.35)
    │   ├── terrain            (parallaxX: 1.00)
    │   ├── structures         (parallaxX: 1.00)
    │   ├── characters         (parallaxX: 1.00) ← Player here
    │   └── foreground         (parallaxX: 1.15)
    └── UIContainer (GameTemplate)
        ├── HUD                (top-left)
        ├── DialogSystem       (bottom strip)
        ├── Joystick           (bottom-left)
        ├── ActionButtons      (bottom-right)
        └── NotebookPanel      (overlay, zIndex: uiPanel)
```

### Dependency Graph (one direction only)

```
theme.ts → atoms → molecules → organisms → templates → scenes
              ↑         ↑           ↑           ↑
           core/     core/       GameStore    SceneManager
        Component  Component
```

### Data Flow

```
InputSystem (keyboard + touch)
    │ moveX, moveY
    ▼
Player.update(ticker) → updates x/y → gameStore.set('playerX', ...)
    │
    ▼
WorldRenderer.update(cameraX, cameraY) → parallax shift

gameStore
    ├── waterLevel    → HUD.waterBar
    ├── season        → HUD.seasonBadge
    ├── dayCount      → HUD.dayLabel
    ├── dialogQueue   → DialogSystem
    ├── notebookOpen  → NotebookPanel
    └── playerX/Y     → WorldRenderer (camera)
```

## Implementation Milestones

### Milestone 0: Planning (this document)
- PROJECT_PLAN.md ✓
- ROADMAP.md ✓
- TASKS.md ✓
- ARCHITECTURE.md ✓

### Milestone 1: Scaffold + Tokens
- Vite + TypeScript + Pixi.js v8 + pixi-filters + Howler.js
- theme.ts with all design tokens

### Milestone 2: Core Infrastructure
- core/Component.ts (base class)
- core/Scene.ts + SceneManager.ts
- core/GameStore.ts (pub/sub)
- core/InputSystem.ts (keyboard + joystick unified)

### Milestone 3: Atoms
- ui/atoms/Label.ts (BitmapText wrapper)
- ui/atoms/ProgressBar.ts (track + fill)
- ui/atoms/Icon.ts (sprite placeholder)

### Milestone 4: Molecules
- ui/molecules/Button.ts
- ui/molecules/StatBar.ts
- ui/molecules/SeasonBadge.ts
- ui/molecules/DialogLine.ts

### Milestone 5: World
- world/WorldRenderer.ts (8 parallax layers, drought palette, tint overlay)
- world/Player.ts (4-dir movement, shadow ellipse)

### Milestone 6: Organisms
- ui/organisms/Joystick.ts (canvas-drawn, touch + keyboard)
- ui/organisms/HUD.ts
- ui/organisms/DialogSystem.ts (typewriter, queue)
- ui/organisms/ActionButtons.ts
- ui/organisms/NotebookPanel.ts (slide-in)

### Milestone 7: Scenes
- ui/templates/GameTemplate.ts
- scenes/LoadingScene.ts (ProgressBar + fade)
- scenes/GameScene.ts (mounts everything, opening dialog)
- main.ts (app init, SceneManager start)

## Key Assumptions

1. No art assets yet — all sprites are colored Graphics rectangles
2. BitmapFont not loaded — using Text with fallback system font for prototype (will swap)
3. No audio in prototype (Howler.js installed but unused)
4. Single static scene — no chunk system for Year 1 prototype
5. Camera follows player (WorldRenderer shifts by player offset)

## Risks

| Risk | Mitigation |
|---|---|
| pixi-filters v6 API changes | Check npm version, import from 'pixi-filters' |
| BitmapText needs pre-installed font | Use PIXI.Text as fallback, note for swap |
| Mobile touch viewport scaling | Set touch-action:none on canvas, use getBoundingClientRect for coordinate transform |
| Ticker leak in organisms | Strict teardown() rule, destroy test after implementation |
