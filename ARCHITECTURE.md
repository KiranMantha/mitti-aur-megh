# ARCHITECTURE.md — Mitti aur Megh

## Stack

| Layer | Technology | Version |
|---|---|---|
| Renderer | Pixi.js | v8 (async init) |
| Language | TypeScript | 5.x |
| Build | Vite | 5.x |
| Filters | pixi-filters | 6.x |
| Audio | Howler.js | 2.x (placeholder) |

## Folder Structure

```
src/
├── main.ts                    Entry: init app, SceneManager, LoadingScene
├── theme.ts                   Design tokens (colours, fonts, sizes, zIndex)
├── core/
│   ├── Component.ts           Base class (extends Container)
│   ├── Scene.ts               Base scene class
│   ├── SceneManager.ts        Fade transitions between scenes
│   ├── GameStore.ts           Pub/sub reactive state
│   └── InputSystem.ts         Unified keyboard + joystick input
├── world/
│   ├── WorldRenderer.ts       8 parallax layers, drought palette, camera
│   └── Player.ts              Aryan: movement, ellipse shadow
├── ui/
│   ├── atoms/
│   │   ├── Label.ts           BitmapText wrapper
│   │   ├── ProgressBar.ts     Track + animated fill
│   │   └── Icon.ts            Sprite or rectangle placeholder
│   ├── molecules/
│   │   ├── Button.ts          Tappable with label, press animation
│   │   ├── StatBar.ts         Label + ProgressBar
│   │   ├── SeasonBadge.ts     Season icon + label
│   │   └── DialogLine.ts      Portrait + speaker + typewriter body
│   ├── organisms/
│   │   ├── Joystick.ts        Canvas-drawn joystick, left half touch zone
│   │   ├── HUD.ts             Top-left: water bar, day, season
│   │   ├── DialogSystem.ts    Bottom strip: dialog queue with typewriter
│   │   ├── ActionButtons.ts   Bottom-right: Interact, Inventory, Notebook
│   │   └── NotebookPanel.ts   Full-overlay notebook, slide-in from right
│   └── templates/
│       └── GameTemplate.ts    Layout descriptor, positions organisms
└── scenes/
    ├── LoadingScene.ts        ProgressBar + Label, fades into GameScene
    └── GameScene.ts           Mounts all organisms, opens dialog
```

## Component Lifecycle

```
new Component(props)
    │ constructor — freeze props, apply layout
    ▼
Promise.resolve().then(() => build())
    │ build — create children, register ticker (organisms only)
    │
    ▼ (per frame)
update(ticker)
    │ atoms/molecules: called by parent organism
    │ organisms: called by own ticker registration
    │
    ▼
destroy()
    ├── teardown() — deregister ticker, unsubscribe store
    └── super.destroy({ children: true })
```

## Store Keys (Year 1 prototype)

```typescript
{
  waterLevel:   number,    // 0–1
  season:       string,    // 'summer'
  dayCount:     number,    // starts 1
  playerX:      number,
  playerY:      number,
  notebookOpen: boolean,
  dialogQueue:  DialogEntry[],
  activeQuests: string[],
}
```

## Dependency Rules

```
theme.ts      → (nothing)
atoms         → theme only
molecules     → atoms + theme
organisms     → molecules + atoms + theme + GameStore
templates     → organisms (layout only, no logic)
scenes        → templates + organisms + GameStore + core
core          → (nothing, or pixi.js)
world         → core + theme + GameStore
```

Violations of these rules are bugs, not style issues.

## Camera System

WorldRenderer holds camera position. Player position drives camera:

```
camera.x = playerX - screen.width / 2
camera.y = playerY - screen.height / 2
```

Each parallax layer shifts by `camera * layerFactor`.

## Update Tree

```
app.ticker
├── Joystick (self)     — redraws knob
├── HUD (self)          — drives StatBar lerp
├── DialogSystem (self) — drives typewriter
├── ActionButtons (self)— drives button press anim
├── NotebookPanel (self)— drives slide anim (when open)
└── SceneManager → GameScene.update(t)
      └── worldRenderer.update(t, player.x, player.y)
            └── parallax shift per layer
```
