---
name: 2d-game-dev
description: >
  Expert guidance for building 2D open-world games in the browser using Pixi.js v8,
  TypeScript, and Vite. Use this skill whenever the user wants to build a 2D game,
  canvas-based interactive experience, game prototype, or anything involving sprites,
  tilemaps, particle systems, joystick controls, parallax backgrounds, or game loops.
  Also trigger for: "Ghibli style game", "open world canvas", "on-screen joystick",
  "pixel art game", "2D RPG", "top-down game", "side-scroller", "game with WebGL",
  "Pixi.js", "game performance", "sprite animation", "tilemap", or any request to
  build a playable interactive world. Always consult this skill before writing any
  game-related code — it contains environment-specific architecture patterns, 
  performance budgets, and Pixi.js v8 API details that differ significantly from 
  older versions and from Claude's training data.
---

# 2D Canvas Game Development

Build performant, visually rich 2D games for browser using **Pixi.js v8 + TypeScript + Vite**.
This skill covers architecture, rendering, input, audio, and Ghibli-style visual techniques.

---

## Stack Decision Tree

Read this first — pick the right renderer before writing any code.

```
Does the game need a 3D perspective or true 3D objects?
  YES → Use Three.js (out of scope for this skill)
  NO  ↓

Is this a simple one-screen game (no scrolling world)?
  YES → Pure Canvas 2D API is fine
  NO  ↓

Does it need 100+ sprites, particles, or layered parallax?
  YES → Pixi.js v8 (WebGL + Canvas fallback) ← DEFAULT CHOICE
  NO  → Pixi.js v8 still recommended for consistency

Does it need physics (gravity, collisions, joints)?
  YES → Add Matter.js alongside Pixi.js
  NO  → Custom AABB is sufficient for most games
```

**Default stack for any open-world or multi-scene game:**
```
Pixi.js v8      — Rendering (WebGL)
TypeScript      — Language
Vite            — Build + HMR
Howler.js       — Audio
Matter.js       — Physics (only if needed)
```

---

## Project Setup

```bash
npm create vite@latest my-game -- --template vanilla-ts
cd my-game
npm install pixi.js@^8 howler
npm install -D @types/howler
```

**vite.config.ts:**
```typescript
import { defineConfig } from 'vite';

export default defineConfig({
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.webp', '**/*.mp3', '**/*.ogg'],
  build: {
    target: 'esnext',
    assetsInlineLimit: 0, // never inline game assets as base64
  },
});
```

---

## Core Architecture

Every game built with this skill follows this layered structure. Do not deviate without good reason.

```
src/
├── main.ts               — Entry point, Pixi app init
├── core/
│   ├── Game.ts           — Main game class, ticker, resize
│   ├── SceneManager.ts   — Scene switching (menu, world, UI)
│   └── AssetLoader.ts    — Texture atlas loading
├── world/
│   ├── ChunkManager.ts   — Open world chunk loading/unloading
│   ├── WorldRenderer.ts  — Layer compositing, parallax
│   └── TileMap.ts        — Tile placement and rendering
├── entities/
│   ├── Player.ts         — Player sprite, state machine
│   ├── NPC.ts            — NPC base class
│   └── Structure.ts      — Buildable objects
├── systems/
│   ├── InputSystem.ts    — Keyboard + touch unified input
│   ├── PhysicsSystem.ts  — AABB collision (or Matter.js)
│   ├── ParticleSystem.ts — Weather, dust, water effects
│   └── AudioSystem.ts    — Howler.js wrapper
├── ui/
│   ├── Joystick.ts       — On-screen joystick (canvas-drawn)
│   ├── HUD.ts            — Health, inventory, mini-map
│   └── Notebook.ts       — In-game notebook UI
└── store/
    └── GameStore.ts      — Pub/sub state (world, player, quests)
```

---

## Pixi.js v8 Essentials

### App Initialisation (v8 API — async)

```typescript
import { Application, Assets } from 'pixi.js';

// v8 BREAKING CHANGE: Application.init() is async
const app = new Application();
await app.init({
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: 0x1a1a2e,
  antialias: false,        // keep false for pixel art
  resolution: Math.min(window.devicePixelRatio, 2),
  autoDensity: true,
});
document.body.appendChild(app.canvas);
```

### Scene Graph Layers

Always define layers explicitly. Z-order is determined by child index in container.

```typescript
const worldContainer = new PIXI.Container();

// Add in order — lower index = drawn first (behind)
const layers = {
  sky:        new PIXI.Container(),
  mountains:  new PIXI.Container(),
  farTrees:   new PIXI.Container(),
  midGround:  new PIXI.Container(),
  terrain:    new PIXI.Container(),
  structures: new PIXI.Container(),
  character:  new PIXI.Container(),
  particles:  new PIXI.Container(),
  ui:         new PIXI.Container(),   // always on top
};

Object.values(layers).forEach(l => worldContainer.addChild(l));
app.stage.addChild(worldContainer);
```

### Texture Atlas (critical for performance)

**Never load individual PNG files in a game.** Always pack into atlases.

```typescript
// Load atlas (created with TexturePacker or free.texturepacker.com)
await Assets.load('/assets/sprites.json');  // loads spritesheet + png

// Use frames by name
const sprite = new PIXI.Sprite(Assets.get('player-walk-01'));
```

### Sprite Animation

```typescript
// From atlas frames
const frames = ['walk-01', 'walk-02', 'walk-03', 'walk-04']
  .map(f => Assets.get(f));

const player = new PIXI.AnimatedSprite(frames);
player.animationSpeed = 0.15;   // fraction of 60fps
player.play();
```

---

## Rendering: Ghibli Style

Ghibli's visual feel comes from **layered depth + soft shadows + atmospheric colour**. All achievable in Pixi.js without 3D.

### Parallax System

```typescript
// Each background layer scrolls at a different speed
const parallaxLayers = [
  { container: layers.sky,       factorX: 0.0,  factorY: 0.0  },
  { container: layers.mountains, factorX: 0.05, factorY: 0.02 },
  { container: layers.farTrees,  factorX: 0.15, factorY: 0.05 },
  { container: layers.midGround, factorX: 0.4,  factorY: 0.15 },
  // terrain and above: factorX: 1.0 (moves with camera)
];

function updateParallax(cameraX: number, cameraY: number) {
  for (const { container, factorX, factorY } of parallaxLayers) {
    container.x = -cameraX * factorX;
    container.y = -cameraY * factorY;
  }
}
```

### Time-of-Day Colour Tinting

```typescript
// Overlay a full-screen coloured rect with low alpha
// to shift world tone by time of day
const timeOfDay: Record<string, { color: number; alpha: number }> = {
  dawn:    { color: 0xFFB347, alpha: 0.25 },
  morning: { color: 0xFFFFFF, alpha: 0.0  },  // neutral
  noon:    { color: 0xEEF4FF, alpha: 0.12 },  // cool blue
  dusk:    { color: 0xFF7043, alpha: 0.30 },
  night:   { color: 0x1A237E, alpha: 0.55 },
};

const tintOverlay = new PIXI.Graphics();
tintOverlay.rect(0, 0, app.screen.width, app.screen.height);

function setTimeOfDay(time: keyof typeof timeOfDay) {
  const { color, alpha } = timeOfDay[time];
  tintOverlay.fill({ color, alpha });
}
```

### Soft Ghibli Shadows

```typescript
import { DropShadowFilter } from 'pixi-filters';  // npm install pixi-filters

// ⚠️ Apply filters to containers, not individual sprites
// Filtering every sprite individually kills performance
const characterLayer = new PIXI.Container();
characterLayer.filters = [
  new DropShadowFilter({
    offset:  { x: 4, y: 8 },
    blur:    6,
    alpha:   0.28,
    color:   0x2D4A1E,  // green-brown, not black
    quality: 3,
  }),
];
```

### Atmospheric Haze

```typescript
// A subtle gradient overlay on far background layers creates
// the distance haze Ghibli films are known for
function createHazeOverlay(width: number, height: number) {
  const haze = new PIXI.Graphics();
  // Vertical gradient: more haze at horizon (mid-screen)
  haze.rect(0, height * 0.3, width, height * 0.4)
      .fill({ color: 0xC8E6C9, alpha: 0.08 });
  return haze;
}
```

### World Colour Transformation (drought → green)

```typescript
// Tint the terrain layer based on restoration progress (0–1)
function updateWorldTint(progress: number) {
  // 0 = drought (brown), 1 = fully restored (green)
  const droughtColor = { r: 139, g: 90,  b: 43  };
  const restoredColor = { r: 56,  g: 142, b: 60  };

  const r = Math.round(lerp(droughtColor.r, restoredColor.r, progress));
  const g = Math.round(lerp(droughtColor.g, restoredColor.g, progress));
  const b = Math.round(lerp(droughtColor.b, restoredColor.b, progress));

  layers.terrain.tint = (r << 16) | (g << 8) | b;
}
```

---

## Open World: Chunk System

For worlds larger than a single screen, use chunk-based loading. This is the most important performance system in an open-world game.

```typescript
const CHUNK_SIZE = 512;   // pixels
const LOAD_RADIUS = 2;    // chunks around player to keep loaded

class ChunkManager {
  private loaded = new Map<string, PIXI.Container>();

  private key(cx: number, cy: number) { return `${cx},${cy}`; }

  update(playerX: number, playerY: number) {
    const cx = Math.floor(playerX / CHUNK_SIZE);
    const cy = Math.floor(playerY / CHUNK_SIZE);

    // Load chunks in radius
    for (let dx = -LOAD_RADIUS; dx <= LOAD_RADIUS; dx++) {
      for (let dy = -LOAD_RADIUS; dy <= LOAD_RADIUS; dy++) {
        const k = this.key(cx + dx, cy + dy);
        if (!this.loaded.has(k)) this.loadChunk(cx + dx, cy + dy);
      }
    }

    // Unload distant chunks
    for (const [k, container] of this.loaded) {
      const [kx, ky] = k.split(',').map(Number);
      if (Math.abs(kx - cx) > LOAD_RADIUS + 1 ||
          Math.abs(ky - cy) > LOAD_RADIUS + 1) {
        layers.terrain.removeChild(container);
        this.loaded.delete(k);
      }
    }
  }

  private loadChunk(cx: number, cy: number) {
    const container = new PIXI.Container();
    container.x = cx * CHUNK_SIZE;
    container.y = cy * CHUNK_SIZE;
    // populate container with tiles from world data...
    layers.terrain.addChild(container);
    this.loaded.set(this.key(cx, cy), container);
  }
}
```

---

## Input System

### Unified Input (Keyboard + Touch)

Abstract both into one velocity vector so game logic never checks platform.

```typescript
interface InputState {
  moveX: number;    // -1 to 1
  moveY: number;    // -1 to 1
  interact: boolean;
  sprint: boolean;
}

class InputSystem {
  state: InputState = { moveX: 0, moveY: 0, interact: false, sprint: false };
  private keys = new Set<string>();

  init() {
    window.addEventListener('keydown', e => this.keys.add(e.code));
    window.addEventListener('keyup',   e => this.keys.delete(e.code));
  }

  // Called by Joystick to inject touch input
  setJoystickInput(x: number, y: number) {
    this.state.moveX = x;
    this.state.moveY = y;
  }

  update() {
    // Keyboard overrides joystick when both present
    if (this.keys.size > 0) {
      this.state.moveX = (this.keys.has('ArrowRight') || this.keys.has('KeyD') ? 1 : 0)
                       - (this.keys.has('ArrowLeft')  || this.keys.has('KeyA') ? 1 : 0);
      this.state.moveY = (this.keys.has('ArrowDown')  || this.keys.has('KeyS') ? 1 : 0)
                       - (this.keys.has('ArrowUp')    || this.keys.has('KeyW') ? 1 : 0);
    }
    this.state.interact = this.keys.has('Space') || this.keys.has('KeyE');
    this.state.sprint   = this.keys.has('ShiftLeft');
  }
}
```

### On-Screen Joystick (Canvas-drawn, zero DOM)

```typescript
class Joystick {
  private baseX = 120;
  private baseY: number;      // set to screenH - 120
  private radius = 60;
  private knobRadius = 28;
  private knobX = 0;
  private knobY = 0;
  private touching = false;
  private touchId: number | null = null;

  constructor(private app: PIXI.Application, private input: InputSystem) {
    this.baseY = app.screen.height - 120;
    this.setupTouch();
  }

  private setupTouch() {
    const canvas = this.app.canvas;
    canvas.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: true });
    canvas.addEventListener('touchmove',  this.onTouchMove.bind(this),  { passive: true });
    canvas.addEventListener('touchend',   this.onTouchEnd.bind(this),   { passive: true });
  }

  private onTouchStart(e: TouchEvent) {
    for (const t of Array.from(e.changedTouches)) {
      // Only claim touch in left half of screen
      if (t.clientX < this.app.screen.width / 2 && this.touchId === null) {
        this.touchId = t.identifier;
        this.touching = true;
        this.updateKnob(t.clientX, t.clientY);
      }
    }
  }

  private onTouchMove(e: TouchEvent) {
    for (const t of Array.from(e.changedTouches)) {
      if (t.identifier === this.touchId) this.updateKnob(t.clientX, t.clientY);
    }
  }

  private onTouchEnd(e: TouchEvent) {
    for (const t of Array.from(e.changedTouches)) {
      if (t.identifier === this.touchId) {
        this.touchId = null;
        this.touching = false;
        this.knobX = 0;
        this.knobY = 0;
        this.input.setJoystickInput(0, 0);
      }
    }
  }

  private updateKnob(clientX: number, clientY: number) {
    const rect = this.app.canvas.getBoundingClientRect();
    const scaleX = this.app.screen.width  / rect.width;
    const scaleY = this.app.screen.height / rect.height;
    const dx = (clientX - rect.left) * scaleX - this.baseX;
    const dy = (clientY - rect.top)  * scaleY - this.baseY;
    const dist = Math.min(Math.hypot(dx, dy), this.radius);
    const angle = Math.atan2(dy, dx);
    this.knobX = Math.cos(angle) * dist;
    this.knobY = Math.sin(angle) * dist;
    this.input.setJoystickInput(
      this.knobX / this.radius,
      this.knobY / this.radius,
    );
  }

  draw(gfx: PIXI.Graphics) {
    if (!this.touching) return;
    gfx.clear();
    // Base ring
    gfx.circle(this.baseX, this.baseY, this.radius)
       .stroke({ color: 0xffffff, alpha: 0.25, width: 2 })
       .fill({ color: 0x000000, alpha: 0.15 });
    // Knob
    gfx.circle(
         this.baseX + this.knobX,
         this.baseY + this.knobY,
         this.knobRadius,
       )
       .fill({ color: 0xffffff, alpha: 0.45 });
  }
}
```

---

## Particle System

Use `PIXI.ParticleContainer` for weather — it is GPU-instanced and handles 100k+ particles.

```typescript
const rainContainer = new PIXI.ParticleContainer(5000, {
  position: true,
  alpha: true,
  scale: false,   // disable unused features for perf
  rotation: false,
  tint: false,
});

// Particle pool — reuse objects, never new() in the game loop
const pool: PIXI.Sprite[] = Array.from({ length: 5000 }, () => {
  const s = new PIXI.Sprite(Assets.get('raindrop'));
  s.alpha = 0;
  rainContainer.addChild(s);
  return s;
});
```

---

## Performance Rules

Follow these strictly. Violating them causes frame drops that are hard to diagnose later.

| Rule | Detail |
|---|---|
| **Texture atlases always** | One atlas load = one draw call for all sprites in it |
| **Filters on containers** | Never apply DropShadowFilter to individual sprites |
| **Max 20 filtered containers** | Each filtered container is an off-screen render pass |
| **ParticleContainer for weather** | Regular Container with 1000+ children will lag |
| **Viewport culling** | Anything outside screen bounds: `sprite.visible = false` |
| **Object pooling** | Never `new PIXI.Sprite()` inside the game loop |
| **Static backgrounds: RenderTexture** | Bake non-animating backgrounds into a single texture |
| **Cap devicePixelRatio at 2** | `resolution: Math.min(devicePixelRatio, 2)` |
| **Delta time movement** | Always `velocity * delta` never `velocity` alone |

### Performance Budget

| Metric | Target | Mobile Target |
|---|---|---|
| Frame rate | 60 fps | 30 fps |
| Draw calls | < 50 | < 30 |
| Active sprites on screen | < 500 | < 200 |
| Particle count | < 5,000 | < 1,000 |
| Chunk load time | < 100ms | < 150ms |
| JS heap | < 256 MB | < 128 MB |

### Dynamic Quality Scaling

```typescript
function detectQuality(): 'high' | 'medium' | 'low' {
  const gpu = (navigator as any).gpu;
  const mem = (navigator as any).deviceMemory ?? 4;
  if (mem <= 2) return 'low';
  if (mem <= 4) return 'medium';
  return 'high';
}

const quality = detectQuality();
const particleMax = { high: 5000, medium: 1500, low: 400 }[quality];
const shadowLayers = { high: true, medium: true, low: false }[quality];
```

---

## Game Store (Pub/Sub State)

Lightweight reactive state — no framework needed.

```typescript
type Listener<T> = (value: T) => void;

function createStore<T extends object>(initial: T) {
  const state = { ...initial };
  const listeners = new Map<keyof T, Set<Listener<any>>>();

  return {
    get<K extends keyof T>(key: K): T[K] { return state[key]; },

    set<K extends keyof T>(key: K, value: T[K]) {
      state[key] = value;
      listeners.get(key)?.forEach(fn => fn(value));
    },

    on<K extends keyof T>(key: K, fn: Listener<T[K]>) {
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(fn);
      return () => listeners.get(key)!.delete(fn);  // unsubscribe
    },
  };
}

// Usage
const gameStore = createStore({
  waterLevel:       0,       // 0–1, drives world colour
  restorationScore: 0,       // total structures built
  season:           'summer' as 'summer' | 'monsoon' | 'winter' | 'autumn',
  activeQuest:      null as string | null,
  playerX:          0,
  playerY:          0,
});

// React to water level change anywhere
gameStore.on('waterLevel', level => updateWorldTint(level));
```

---

## Audio

```typescript
import { Howl, Howler } from 'howler';

class AudioSystem {
  private sounds = new Map<string, Howl>();

  load(id: string, src: string[], loop = false) {
    this.sounds.set(id, new Howl({ src, loop, volume: 0.6 }));
  }

  play(id: string) { this.sounds.get(id)?.play(); }
  stop(id: string) { this.sounds.get(id)?.stop(); }

  // Crossfade ambient tracks (season transitions)
  crossfade(fromId: string, toId: string, duration = 2000) {
    const from = this.sounds.get(fromId);
    const to   = this.sounds.get(toId);
    if (!from || !to) return;
    to.volume(0); to.play();
    const start = performance.now();
    const tick = () => {
      const t = Math.min((performance.now() - start) / duration, 1);
      from.volume(1 - t);
      to.volume(t);
      if (t < 1) requestAnimationFrame(tick);
      else from.stop();
    };
    requestAnimationFrame(tick);
  }
}
```

---

## UI Controls Layout (Canvas-drawn)

Never use HTML elements for game UI. Draw everything in Pixi.js.

```
┌────────────────────────────────────────┐
│                                        │
│              GAME WORLD                │
│                                        │
│                            ┌─────────┐ │
│                            │INTERACT │ │
│                            │   [A]   │ │
│  ◯  (joystick base)        └─────────┘ │
│  ●  (knob — appears on touch)          │
│                   ┌────┐  ┌────┐      │
│                   │ 🎒 │  │ 📓 │      │
│                   └────┘  └────┘      │
└────────────────────────────────────────┘
```

- **Left zone (< 50% width):** Joystick touch area
- **Right zone (> 50% width):** Action buttons (canvas-drawn `PIXI.Graphics` circles)
- **Bottom right:** Inventory + Notebook buttons
- All UI in a dedicated top-level `PIXI.Container` with `eventMode = 'static'`

---

## Component Architecture — Atomic Design in Pixi

Pure canvas games need reusable components just as much as web apps. We use **Atomic Design** mapped to Pixi's `Container` system — no framework needed.

### The Five Levels

```
Tokens      →  theme.ts          Design language: colours, fonts, spacing, shadows
Atoms       →  ui/atoms/         Smallest indivisible units. No child components.
Molecules   →  ui/molecules/     2–3 atoms composed. One clear job.
Organisms   →  ui/organisms/     Full feature blocks. Own state. Talk to GameStore.
Templates   →  ui/templates/     Screen layouts. Position organisms, no logic.
Scenes      →  scenes/           Full screens. Mount organisms. Drive update() tree.
```

### Folder Structure

```
src/
├── theme.ts                    ← Tokens (single source of truth)
├── core/
│   ├── Component.ts            ← Base class (all levels extend this)
│   ├── Scene.ts                ← Base scene class
│   └── GameStore.ts            ← Pub/sub store
├── ui/
│   ├── atoms/                  ← Icon, Label, ProgressBar, Badge, Toast ...
│   ├── molecules/              ← Button, StatBar, DialogLine, InventorySlot ...
│   ├── organisms/              ← HUD, Joystick, DialogSystem, NotebookPanel ...
│   └── templates/              ← GameTemplate, MenuTemplate, NotebookTemplate ...
└── scenes/                     ← GameScene, MainMenuScene, LoadingScene ...
```

### Strict Dependency Rules

Dependencies flow **downward only**. Never import upward.

```
Tokens        →  nothing
Atoms         →  Tokens only
Molecules     →  Atoms + Tokens
Organisms     →  Molecules + Atoms + Tokens + GameStore
Templates     →  Organisms (type hints only, no logic)
Scenes        →  Templates + Organisms + GameStore + Core
```

If you find yourself importing a Scene into an Organism — something is wrong.

### Update Strategy — Option C (Hybrid)

**Organisms self-register with `app.ticker`. Atoms and molecules do not.**

```
app.ticker
    │
    ├── Organism A (self-registered)
    │     calls update() on its child molecules/atoms manually
    │
    └── Organism B (self-registered)
          calls update() on its child molecules/atoms manually
```

- Atoms and molecules are **dumb visual primitives** — they have an `update(delta)` method but never call `app.ticker` themselves
- Organisms are **self-contained units** — they register in `build()` and deregister in `teardown()`
- Scenes call `update()` on organisms they own that are **not** self-registering (e.g. world systems)

```typescript
// Organism self-registers (Option C pattern)
class DialogSystem extends Component {
  private _tick!: () => void;

  protected build() {
    // ... build children ...
    this._tick = app.ticker.add(t => this.update(t));
  }

  update(ticker: Ticker) {
    this.activeLine?.update(ticker);   // manually drives child molecule
  }

  protected teardown() {
    app.ticker.remove(this._tick);    // ALWAYS deregister on destroy
  }
}
```

### Component Communication Pattern

Components never reference each other directly. All cross-component communication goes through **GameStore** (pub/sub):

```
Button (molecule) emits 'tap'
    → Organism listens, calls gameStore.set('notebookOpen', true)
        → NotebookPanel organism subscribes, opens itself
```

This keeps the dependency graph clean and components independently testable.

### What Belongs Where — Quick Reference

| Element | Level | Self-ticks? | Touches Store? |
|---|---|---|---|
| Icon, Label, ProgressBar | Atom | ❌ | ❌ |
| Button, StatBar, DialogLine | Molecule | ❌ | ❌ |
| HUD, Joystick, DialogSystem | Organism | ✅ | ✅ |
| GameTemplate, MenuTemplate | Template | ❌ | ❌ |
| GameScene, MenuScene | Scene | drives organisms | ✅ |

For full implementation patterns — base Component class, Scene class, theme shape, and lifecycle detail — see `references/component-system.md`.

For the complete atomic map with all UI elements for this game — see `references/atomic-design.md`.

---

## Save System — localStorage Persistence

Game state persists across browser sessions via localStorage. When the player revisits the game, it resumes exactly where they left off.

### Architecture

```
GameStore (runtime truth)
    ↕  hydrated on load / snapshotted on save
SaveData (plain JSON shape)
    ↕  read / written
localStorage  key: 'mitti-aur-megh-save'
```

**Key files:**
```
core/SaveData.ts        — SaveData interface, DEFAULT_SAVE, SAVE_VERSION
core/SaveSystem.ts      — load(), save(), hasSave(), delete()
core/SaveMigration.ts   — version-to-version migration steps
core/AutoSave.ts        — ticker-based 60s auto-save + event triggers
```

### What to Save vs What Not To

```
SAVE                              DO NOT SAVE
──────────────────────────────    ──────────────────────────
playerX, playerY                  dialogQueue (runtime)
dayCount, season                  toastQueue (runtime)
waterLevel, restorationScore      notebookOpen / UI panels open
structures (built positions)      playerVelocity
questProgress, activeQuests       particlePositions
notebookPages (unlocked)          currentAnimation frame
companionTrust                    camera position (derived)
inventoryParts
chunkStates (modified tiles)
settings (volume, quality, hints)
saveVersion  ← always include
savedAt      ← timestamp
```

### Four Save Triggers — Wire All of Them

```typescript
// 1. Auto-save every 60 seconds
const autoSave = new AutoSave(app);
autoSave.start();

// 2. Checkpoint on significant progress
gameStore.on('structures',    () => autoSave.save('checkpoint'));
gameStore.on('questProgress', () => autoSave.save('checkpoint'));
gameStore.on('notebookPages', () => autoSave.save('checkpoint'));
gameStore.on('dayCount',      () => autoSave.save('checkpoint'));

// 3. Tab close / browser refresh  ← most commonly forgotten
window.addEventListener('beforeunload', () => {
  SaveSystem.save(snapshotSave());
});

// 4. Mobile app-switch  ← also commonly forgotten
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') SaveSystem.save(snapshotSave());
});
```

### Boot Sequence — Correct Order

```typescript
// main.ts — order matters
initStoreFromSave();              // hydrate store FIRST

if (SaveSystem.hasSave()) {
  await scenes.goto(LoadingScene);
  await scenes.goto(GameScene);   // GameScene reads hydrated store
} else {
  await scenes.goto(MainMenuScene);
}
```

GameScene never has a special "load" path — it always reads from GameStore.
`initStoreFromSave()` makes the store look identical whether it's a fresh game or a resume.

### Version Your Save Shape

Every time `SaveData` gains or changes a field:
1. Bump `SAVE_VERSION` constant
2. Add a migration step in `SaveMigration.ts`
3. `deepMerge(DEFAULT_SAVE, parsed)` handles new fields automatically

Full implementation: `references/save-system.md`

---

## Common Pitfalls

- **v8 API change:** `app.init()` is async — always `await app.init()`
- **v8 Graphics API:** `gfx.beginFill()` is removed — use `gfx.fill({ color, alpha })`
- **v8 filters import:** `import { DropShadowFilter } from 'pixi-filters'` (separate package)
- **Touch events on canvas:** Add `{ passive: true }` to prevent scroll jank
- **Joystick during scroll:** Only claim touches in designated screen zones
- **Asset loading order:** Always `await Assets.load()` before creating sprites
- **Container vs ParticleContainer:** `ParticleContainer` children must all use the same texture
- **RenderTexture disposal:** Call `.destroy()` when removing baked backgrounds to free GPU memory
- **Mobile viewport:** Add `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">` and `touch-action: none` on canvas
- **Organism ticker leak:** Always `app.ticker.remove(this._tick)` in `teardown()` — forgetting this is the most common organism bug
- **Upward imports:** Atoms must never import from molecules or above — breaks the dependency graph
- **Store in atoms/molecules:** Only organisms touch GameStore — atoms and molecules are pure visual primitives
- **Direct component refs:** Organisms must not hold references to sibling organisms — communicate via GameStore only
- **Save: Pixi objects are not serialisable** — only save plain data (numbers, strings, arrays, plain objects)
- **Save: missing `beforeunload`** — without it, tab close loses the last session's progress
- **Save: missing `visibilitychange`** — without it, mobile app-switching loses progress
- **Save: no version field** — always include `saveVersion` or migration becomes impossible
- **Save: saving too often** — never save every frame; use 60s auto-save + checkpoint triggers only

---

## Reference Files

For deeper topics, read the relevant reference file:

- `references/pixi-v8-api.md` — Full Pixi.js v8 API, v7→v8 breaking changes, Graphics, Filters
- `references/ghibli-visuals.md` — Colour palettes, shadow techniques, wind shaders, season transitions
- `references/open-world.md` — Chunk system deep dive, spatial hash map, entity culling
- `references/mobile-perf.md` — Dynamic quality, texture compression, battery-aware rendering
- `references/component-system.md` — Component base class, Scene base, theme shape, lifecycle (load when building UI)
- `references/atomic-design.md` — Full atomic map for this game, dependency rules, naming conventions (load when adding new UI elements)
- `references/save-system.md` — localStorage save/load, SaveData shape, auto-save triggers, migration, boot sequence (load when implementing persistence)
