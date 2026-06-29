# Component System

Base classes, theme shape, lifecycle contract, and Option C update strategy.

## Table of Contents
1. theme.ts — Token Shape
2. Component Base Class
3. Scene Base Class
4. GameStore Integration
5. Lifecycle Contract
6. Option C — Update Flow in Detail
7. Testing Components in Isolation

---

## 1. theme.ts — Token Shape

Single source of truth for all visual decisions.
Atoms, molecules, and organisms read from this — never hardcode values.

```typescript
// theme.ts
export const theme = {

  colour: {
    // Drought → restored progression
    drought:  { soil: 0x6D4C1F, sky: 0xC9A96E, grass: 0x8B6914 },
    restored: { soil: 0x3E2723, sky: 0x64B5F6, grass: 0x388E3C },

    // UI surfaces
    surface:  0xFFF8E7,   // warm paper (notebook, dialog)
    overlay:  0x1A1A1A,   // dark overlay for panels
    border:   0xC8A96E,   // warm gold border

    // Semantic
    primary:  0x4CAF50,   // action / build
    water:    0x4FC3F7,   // water level, hydel
    warning:  0xFF7043,   // monsoon alerts
    muted:    0x8D6E63,   // disabled / hint text

    // Shadows — never pure black in Ghibli style
    shadow: {
      character: 0x2D4A1E,
      building:  0x1A237E,
      ui:        0x1B1B1B,
    },
  },

  font: {
    display: 'GameFontDisplay',   // large headings (BitmapFont)
    body:    'GameFont',          // dialog, labels (BitmapFont)
    mono:    'GameFontMono',      // numbers, measurements (BitmapFont)
  },

  size: {
    // Type scale
    xs:  10,
    sm:  12,
    md:  14,
    lg:  16,
    xl:  20,
    xxl: 28,

    // Spacing
    gap:     8,
    padding: 12,
    radius:  8,    // border radius for panels/buttons

    // UI elements
    buttonH:   44,
    buttonW:   160,
    avatarSm:  40,
    avatarMd:  80,
    slotSize:  56,    // inventory slot
    barH:      10,    // progress bar height
  },

  shadow: {
    // DropShadowFilter options — used by layer containers
    character: { offset: { x: 4, y: 8 },  blur: 6, alpha: 0.28, color: 0x2D4A1E, quality: 3 },
    ui:        { offset: { x: 2, y: 4 },  blur: 4, alpha: 0.20, color: 0x1B1B1B, quality: 2 },
    building:  { offset: { x: 6, y: 10 }, blur: 8, alpha: 0.22, color: 0x1A237E, quality: 3 },
  },

  animation: {
    typewriterMs:  30,    // ms per character in dialog
    fadeMs:        200,   // panel fade in/out
    toastMs:       2500,  // toast auto-dismiss duration
    transitionMs:  400,   // scene transition duration
  },

  zIndex: {
    terrain:    0,
    structures: 1,
    characters: 2,
    particles:  3,
    uiWorld:    4,    // in-world tooltips, build markers
    uiHUD:      5,    // HUD, joystick
    uiPanel:    6,    // notebook, inventory (overlays)
    uiDialog:   7,    // dialog box (always on top of panels)
    uiToast:    8,    // toasts (topmost)
  },

} as const;

export type Theme = typeof theme;
```

---

## 2. Component Base Class

Thin base — ~60 lines. All atoms, molecules, organisms, and templates extend this.

```typescript
// core/Component.ts
import { Container, Ticker } from 'pixi.js';

export interface ComponentProps {
  x?:       number;
  y?:       number;
  alpha?:   number;
  visible?: boolean;
  zIndex?:  number;
}

export abstract class Component<
  P extends ComponentProps       = ComponentProps,
  E extends Record<string, any>  = Record<string, never>,
> extends Container {

  protected props: Readonly<P>;
  private _emitListeners = new Map<keyof E, Set<(data: any) => void>>();

  constructor(props: P) {
    super();
    this.props = Object.freeze({ ...props });

    if (props.x       !== undefined) this.x       = props.x;
    if (props.y       !== undefined) this.y       = props.y;
    if (props.alpha   !== undefined) this.alpha   = props.alpha;
    if (props.visible !== undefined) this.visible = props.visible;
    if (props.zIndex  !== undefined) this.zIndex  = props.zIndex;

    // Defer build() so subclass constructors finish first
    Promise.resolve().then(() => this.build());
  }

  // ── Lifecycle ─────────────────────────────────────────────────

  /** Construct all child display objects. Called once after constructor. */
  protected abstract build(): void;

  /** Per-frame update. Atoms/molecules: called by parent. Organisms: called by ticker. */
  update(_ticker: Ticker): void {}

  /** Clean up resources, timers, ticker registrations. Called before destroy(). */
  protected teardown(): void {}

  /** Full cleanup — calls teardown(), clears listeners, destroys children. */
  override destroy(): void {
    this.teardown();
    this._emitListeners.clear();
    super.destroy({ children: true });
  }

  // ── Props ─────────────────────────────────────────────────────

  setProps(next: Partial<P>): void {
    const prev = this.props;
    this.props = Object.freeze({ ...this.props, ...next });
    this.onPropsChange(prev, this.props);
  }

  /** Override to react to prop changes — update only what changed. */
  protected onPropsChange(_prev: Readonly<P>, _next: Readonly<P>): void {}

  // ── Event Emitter (upward) ────────────────────────────────────

  /** Emit an event to parent listeners. */
  protected emitEvent<K extends keyof E>(event: K, data: E[K]): void {
    this._emitListeners.get(event)?.forEach(fn => fn(data));
  }

  /** Subscribe to component events. Returns unsubscribe function. */
  onEvent<K extends keyof E>(event: K, fn: (data: E[K]) => void): () => void {
    if (!this._emitListeners.has(event)) {
      this._emitListeners.set(event, new Set());
    }
    this._emitListeners.get(event)!.add(fn);
    return () => this._emitListeners.get(event)!.delete(fn);
  }
}
```

---

## 3. Scene Base Class

Scenes own organisms and drive update() for world systems (non-self-ticking).

```typescript
// core/Scene.ts
import { Container, Ticker, Application } from 'pixi.js';
import { Component } from './Component';

export abstract class Scene extends Container {
  protected app: Application;
  private _children = new Set<Component>();

  constructor(app: Application) {
    super();
    this.app = app;
  }

  // ── Lifecycle ─────────────────────────────────────────────────

  /** Called when scene becomes active. Mount organisms here. */
  abstract mount(): Promise<void> | void;

  /** Called every frame for world systems not self-ticking.
   *  Organisms self-register with ticker — don't call update() on them here. */
  update(_ticker: Ticker): void {}

  /** Called when scene is leaving. Unmount and clean up. */
  unmount(): void {
    this._children.forEach(c => c.destroy());
    this._children.clear();
  }

  // ── Child Management ──────────────────────────────────────────

  protected addComponent<T extends Component>(component: T): T {
    this._children.add(component);
    this.addChild(component);
    return component;
  }

  protected removeComponent(component: Component): void {
    this._children.delete(component);
    this.removeChild(component);
    component.destroy();
  }
}
```

### SceneManager

```typescript
// core/SceneManager.ts
import { Application, Ticker } from 'pixi.js';
import { Scene } from './Scene';

export class SceneManager {
  private current: Scene | null = null;

  constructor(private app: Application) {
    app.ticker.add((t: Ticker) => this.current?.update(t), undefined, -10);
  }

  async goto(SceneClass: new (app: Application) => Scene): Promise<void> {
    if (this.current) {
      await this.fadeOut();
      this.current.unmount();
      this.app.stage.removeChild(this.current);
    }

    const next = new SceneClass(this.app);
    this.app.stage.addChild(next);
    await next.mount();
    this.current = next;
    await this.fadeIn();
  }

  private fadeOut() { /* tween alpha 1→0 over theme.animation.transitionMs */ }
  private fadeIn()  { /* tween alpha 0→1 over theme.animation.transitionMs */ }
}
```

---

## 4. GameStore Integration

Organisms subscribe in `build()` and unsubscribe in `teardown()`.
Never subscribe in atoms or molecules.

```typescript
// In an organism:
import { gameStore } from '../../core/GameStore';

class HUD extends Component<HUDProps> {
  private _unsubs: Array<() => void> = [];

  protected build() {
    // Build children...

    // Subscribe — store returns unsubscribe fn
    this._unsubs.push(
      gameStore.on('waterLevel', v => this.waterBar.setValue(v)),
      gameStore.on('season',     s => this.seasonBadge.setSeason(s)),
      gameStore.on('dayCount',   d => this.dayLabel.setText(`Day ${d}`)),
    );
  }

  protected teardown() {
    this._unsubs.forEach(u => u());   // unsubscribe all
    this._unsubs = [];
  }
}
```

---

## 5. Lifecycle Contract

Full lifecycle for every component:

```
new Component(props)
    │
    ▼
constructor()         — set props, apply layout, defer build()
    │
    ▼
build()               — create child display objects, wire Pixi events,
    │                   organisms: register with ticker + store
    │
    ▼  (while alive)
update(ticker)        — called per frame
    │                   atoms/molecules: called by parent
    │                   organisms: called by own ticker registration
    │
    ▼
setProps(next)        — merge props, call onPropsChange()
    │
    ▼
onPropsChange()       — update only what changed (targeted redraws)
    │
    ▼
destroy()
    │
    ├── teardown()    — organisms: remove ticker, unsubscribe store
    ├── clear listeners
    └── super.destroy({ children: true })
```

### Key Rules

- `build()` runs **once** — never recreate children in `onPropsChange()`, update them
- `teardown()` must mirror everything done in `build()` — ticker add = ticker remove
- `emitEvent()` is the only way a component communicates upward
- `setProps()` is the only way a parent communicates downward
- Never call `destroy()` on a component that's still in the scene graph — `removeChild()` first

---

## 6. Option C — Update Flow in Detail

```
app.ticker (Pixi's loop)
    │
    ├── Organism: HUD
    │     └── registered in build(), drives:
    │           waterBar.update(t)     ← molecule
    │           seasonBadge.update(t)  ← molecule
    │
    ├── Organism: DialogSystem
    │     └── registered in build(), drives:
    │           activeLine.update(t)   ← molecule
    │             └── line internally drives:
    │                   speakerLabel.update(t)  ← atom (if needed)
    │
    ├── Organism: Joystick
    │     └── registered in build() — draws itself each frame
    │
    └── Scene.update(t)   ← SceneManager calls this
          └── worldRenderer.update(t)   ← not a Component, world system
              chunkManager.update(playerX, playerY)
```

### What Self-Registers vs What Doesn't

```
SELF-REGISTERS with app.ticker    DOES NOT self-register
──────────────────────────────    ──────────────────────
HUD                               All atoms
DialogSystem                      All molecules
Joystick                          Templates
ActionButtons                     Scenes (SceneManager drives them)
NotebookPanel (when open)
InventoryPanel (when open)
MiniMap
QuestTracker
```

### Pause Support

Because organisms self-register, pausing is granular:

```typescript
// Pause just the dialog (cutscene)
dialogSystem.pause();   // internally: app.ticker.remove(this._tick)

// Pause everything (menu open)
app.ticker.stop();

// Resume
app.ticker.start();
```

---

## 7. Testing Components in Isolation

Because atoms and molecules don't touch the ticker or store, they're pure functions of props:

```typescript
// test/atoms/ProgressBar.test.ts
import { Application } from 'pixi.js';
import { ProgressBar } from '../../ui/atoms/ProgressBar';

test('fill width matches value prop', async () => {
  const app = new Application();
  await app.init({ width: 800, height: 600 });

  const bar = new ProgressBar({ width: 200, value: 0.5 });
  await Promise.resolve();  // let build() run

  // fill width should be 100px (50% of 200)
  expect(bar.fillWidth).toBe(100);

  bar.destroy();
  app.destroy({ releaseGlobalResources: true });
});
```

Organisms need a mock store — inject it via constructor or a test helper:

```typescript
// For organisms, pass a mock store in tests
import { createStore } from '../../core/GameStore';

const mockStore = createStore({ waterLevel: 0, season: 'summer' });
const hud = new HUD({ store: mockStore });
```
