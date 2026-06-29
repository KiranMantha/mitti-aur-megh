# CHANGELOG.md — Mitti aur Megh

## [0.1.0] — 2026-06-29 — Year 1 Prototype

### Added

**Infrastructure**
- Vite 5 + TypeScript + Pixi.js v8.19.0 + pixi-filters 6.1.5 + Howler 2.2.4
- `tsconfig.json` with strict mode, bundler resolution, vite/client types
- `vite.config.ts` with ESNext target, no asset inlining
- `index.html` with full mobile meta tags (viewport, apple-mobile-web-app)
- `src/index.css` with canvas touch-action:none, overflow hidden

**Design Tokens**
- `src/theme.ts` — all colours (drought/restored/UI/season), fonts, sizes, shadows, animation timings, zIndex constants

**Core Systems**
- `core/Component.ts` — Abstract base class: frozen props, deferred build(), typed event emitter, setProps/onPropsChange, teardown/destroy lifecycle
- `core/Scene.ts` — Abstract base scene: mount/unmount, addComponent, update
- `core/SceneManager.ts` — Fade transition (400ms) between scenes via rAF tween
- `core/GameStore.ts` — Typed pub/sub store with unsubscribe; Year 1 state keys
- `core/InputSystem.ts` — Unified keyboard+joystick input; keyboard takes precedence

**Atoms**
- `ui/atoms/Label.ts` — PIXI.Text wrapper with theme font/size/color
- `ui/atoms/ProgressBar.ts` — Track+fill with lerp animation in update()
- `ui/atoms/Icon.ts` — Placeholder colored rounded rect

**Molecules**
- `ui/molecules/Button.ts` — Tappable with press scale animation, emits 'tap'
- `ui/molecules/StatBar.ts` — Label + ProgressBar composite
- `ui/molecules/SeasonBadge.ts` — Season pill with per-season colour
- `ui/molecules/DialogLine.ts` — Portrait + speaker + typewriter body; emits 'typingDone'

**Organisms**
- `ui/organisms/Joystick.ts` — Canvas-drawn, left-half touch zone, passive listeners, self-ticking
- `ui/organisms/HUD.ts` — Water bar + day label + season badge, subscribes to store
- `ui/organisms/DialogSystem.ts` — Queue-based dialog with typewriter, paper-texture box
- `ui/organisms/ActionButtons.ts` — Interact + Notebook buttons, emits events
- `ui/organisms/NotebookPanel.ts` — Slide-in from right, "The Watershed" first entry

**Templates**
- `ui/templates/GameTemplate.ts` — Synchronous slot layout (worldLayer, hudSlot, dialogSlot, joystickSlot, actionSlot, notebookSlot)

**World**
- `world/WorldRenderer.ts` — 8 parallax layers (sky, clouds, far mountains, far trees, mid-ground, terrain, structures, characters, foreground); drought palette; cracked earth pattern; skeletal trees; atmospheric haze; time-of-day tint; drought ColorMatrixFilter
- `world/Player.ts` — 4-directional movement at 180px/s; ellipse shadow beneath feet; DropShadowFilter on container; placeholder body (kurta + pants + head)

**Scenes**
- `scenes/LoadingScene.ts` — 1.2s simulated load, progress bar, fades to game
- `scenes/GameScene.ts` — Mounts all systems; opens Aajoba's 4-line dialog on start

**Entry**
- `src/main.ts` — async app.init(); mobile maxFPS=30; resize handler; boot sequence

### Fixed
- GameTemplate changed from deferred Component to synchronous Container to prevent race condition with GameScene.mount() accessing slots before build() ran
- DialogSystem: separated Graphics background from content Container (v8 deprecation: Graphics cannot have children)
- Button: renamed `_scale` to `_pressScale` to avoid collision with Container's `scale` ObservablePoint
- All Events interfaces extended `Record<string, unknown>` for generic constraint compatibility
