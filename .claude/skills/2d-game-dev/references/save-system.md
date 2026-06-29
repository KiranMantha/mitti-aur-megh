# Save System

localStorage-based game persistence. Saves automatically, restores on browser revisit.

## Table of Contents
1. What to Save vs What Not To
2. SaveData Shape
3. SaveSystem Class
4. GameStore Integration — Auto-Save
5. Startup Boot Sequence
6. Migration — Handling Old Save Versions
7. Save Slots (optional)
8. Common Mistakes

---

## 1. What to Save vs What Not To

Not everything in GameStore needs to persist. Separate durable state from transient state.

```
SAVE TO LOCALSTORAGE              DO NOT SAVE
────────────────────────────────  ──────────────────────────────
playerX, playerY                  dialogQueue (runtime only)
dayCount                          toastQueue (runtime only)
season                            notebookOpen (UI state)
waterLevel                        inventoryOpen (UI state)
restorationScore                  craftingOpen (UI state)
structures (built positions)      playerVelocityX/Y
questProgress                     currentAnimation frame
companionTrust                    particlePositions
inventoryParts                    camera position (derive from player)
notebookPages (unlocked)          activeDialog (re-trigger on load)
activeQuests
chunkStates (tiles modified)
settings (volume, quality, hints)
saveVersion                       ← always include for migration
savedAt                           ← timestamp for display
```

**Rule of thumb:** if losing it would mean replaying hours of content → save it.
If it can be derived or re-triggered → don't save it.

---

## 2. SaveData Shape

```typescript
// core/SaveData.ts

export const SAVE_VERSION = 1;   // increment when shape changes

export interface StructureSave {
  id:      string;    // e.g. 'gabion-dam'
  worldX:  number;
  worldY:  number;
  level:   number;    // 0 = built, 1 = upgraded, etc.
}

export interface QuestState {
  status:   'active' | 'complete' | 'failed';
  step:     number;
  flags:    Record<string, boolean>;
}

export interface SaveData {
  // Meta
  saveVersion: number;
  savedAt:     number;    // Date.now()

  // Player
  playerX: number;
  playerY: number;

  // World progress
  dayCount:         number;
  season:           'summer' | 'monsoon' | 'autumn' | 'winter';
  waterLevel:       number;          // 0–1
  restorationScore: number;

  // Built structures
  structures: StructureSave[];

  // Quests
  questProgress:  Record<string, QuestState>;
  activeQuests:   string[];          // quest IDs
  notebookPages:  string[];          // unlocked page IDs

  // Companions
  companionTrust: Record<string, number>;    // 0–100

  // Inventory
  inventoryParts: Record<string, number>;   // partId → count

  // Chunk modifications (tiles the player changed)
  chunkStates: Record<string, unknown>;

  // Settings
  settings: {
    musicVolume:  number;
    sfxVolume:    number;
    hintLevel:    'full' | 'half' | 'torn';
    quality:      'high' | 'medium' | 'low';
  };
}

export const DEFAULT_SAVE: SaveData = {
  saveVersion:      SAVE_VERSION,
  savedAt:          0,
  playerX:          400,
  playerY:          300,
  dayCount:         1,
  season:           'summer',
  waterLevel:       0,
  restorationScore: 0,
  structures:       [],
  questProgress:    {},
  activeQuests:     ['M1.1'],    // first quest starts immediately
  notebookPages:    ['the-watershed'],
  companionTrust:   { ramabai: 0, suresh: 0, pinky: 0, makarand: 0, devraj: 0 },
  inventoryParts:   {},
  chunkStates:      {},
  settings: {
    musicVolume: 0.6,
    sfxVolume:   0.8,
    hintLevel:   'full',
    quality:     'high',
  },
};
```

---

## 3. SaveSystem Class

```typescript
// core/SaveSystem.ts
import { SaveData, DEFAULT_SAVE, SAVE_VERSION } from './SaveData';
import { migrate } from './SaveMigration';

const STORAGE_KEY = 'mitti-aur-megh-save';

export class SaveSystem {

  // ── Read ────────────────────────────────────────────────────────

  static load(): SaveData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SAVE };

      const parsed = JSON.parse(raw) as SaveData;

      // Migrate if save is from an older version
      if (parsed.saveVersion !== SAVE_VERSION) {
        return migrate(parsed);
      }

      // Deep merge with DEFAULT_SAVE to fill any missing keys
      // (guards against partial saves from very old versions)
      return deepMerge(DEFAULT_SAVE, parsed);

    } catch (e) {
      console.warn('[SaveSystem] Corrupt save data — starting fresh.', e);
      return { ...DEFAULT_SAVE };
    }
  }

  static hasSave(): boolean {
    return localStorage.getItem(STORAGE_KEY) !== null;
  }

  // ── Write ───────────────────────────────────────────────────────

  static save(data: SaveData): boolean {
    try {
      const payload: SaveData = {
        ...data,
        saveVersion: SAVE_VERSION,
        savedAt:     Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      return true;
    } catch (e) {
      // localStorage full (quota ~5MB) or in private browsing
      console.warn('[SaveSystem] Save failed:', e);
      return false;
    }
  }

  static delete(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  // ── Debug ───────────────────────────────────────────────────────

  static getSavedAt(): Date | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as SaveData;
      return new Date(parsed.savedAt);
    } catch { return null; }
  }

  static getSizeKB(): number {
    const raw = localStorage.getItem(STORAGE_KEY) ?? '';
    return Math.round((raw.length * 2) / 1024 * 10) / 10;   // UTF-16 = 2 bytes/char
  }
}

// Simple deep merge — DEFAULT_SAVE fills gaps, parsed data wins on conflicts
function deepMerge<T extends object>(defaults: T, overrides: Partial<T>): T {
  const result = { ...defaults };
  for (const key in overrides) {
    const v = overrides[key];
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      result[key] = deepMerge(
        (defaults[key] ?? {}) as object,
        v as object,
      ) as T[typeof key];
    } else if (v !== undefined) {
      result[key] = v as T[typeof key];
    }
  }
  return result;
}
```

---

## 4. GameStore Integration — Auto-Save

The store snapshot drives saves. SaveSystem never reads from Pixi or the scene graph directly.

### Extend GameStore with save keys

```typescript
// core/GameStore.ts  (additions)
import { SaveSystem } from './SaveSystem';
import { SaveData, DEFAULT_SAVE } from './SaveData';

// Load save on startup — call this before creating GameScene
export function initStoreFromSave(): void {
  const save = SaveSystem.load();

  gameStore.set('playerX',          save.playerX);
  gameStore.set('playerY',          save.playerY);
  gameStore.set('dayCount',         save.dayCount);
  gameStore.set('season',           save.season);
  gameStore.set('waterLevel',       save.waterLevel);
  gameStore.set('restorationScore', save.restorationScore);
  gameStore.set('structures',       save.structures);
  gameStore.set('questProgress',    save.questProgress);
  gameStore.set('activeQuests',     save.activeQuests);
  gameStore.set('notebookPages',    save.notebookPages);
  gameStore.set('companionTrust',   save.companionTrust);
  gameStore.set('inventoryParts',   save.inventoryParts);
  gameStore.set('chunkStates',      save.chunkStates);
  gameStore.set('settings',         save.settings);
}

// Snapshot current store into SaveData shape
export function snapshotSave(): SaveData {
  return {
    saveVersion:      1,
    savedAt:          0,    // SaveSystem fills this
    playerX:          gameStore.get('playerX'),
    playerY:          gameStore.get('playerY'),
    dayCount:         gameStore.get('dayCount'),
    season:           gameStore.get('season'),
    waterLevel:       gameStore.get('waterLevel'),
    restorationScore: gameStore.get('restorationScore'),
    structures:       gameStore.get('structures'),
    questProgress:    gameStore.get('questProgress'),
    activeQuests:     gameStore.get('activeQuests'),
    notebookPages:    gameStore.get('notebookPages'),
    companionTrust:   gameStore.get('companionTrust'),
    inventoryParts:   gameStore.get('inventoryParts'),
    chunkStates:      gameStore.get('chunkStates'),
    settings:         gameStore.get('settings'),
  };
}
```

### Auto-Save Triggers

```typescript
// core/AutoSave.ts
import { gameStore, snapshotSave } from './GameStore';
import { SaveSystem } from './SaveSystem';
import { Ticker } from 'pixi.js';

const AUTO_SAVE_INTERVAL_MS = 60_000;   // every 60 seconds

export class AutoSave {
  private elapsed = 0;
  private _tick: (() => void) | null = null;

  constructor(private app: { ticker: Ticker }) {}

  start() {
    this._tick = this.app.ticker.add((t) => {
      this.elapsed += t.deltaMS;
      if (this.elapsed >= AUTO_SAVE_INTERVAL_MS) {
        this.elapsed = 0;
        this.save('auto');
      }
    });
  }

  stop() {
    if (this._tick) {
      this.app.ticker.remove(this._tick);
      this._tick = null;
    }
  }

  save(trigger: 'auto' | 'manual' | 'checkpoint') {
    const ok = SaveSystem.save(snapshotSave());
    if (ok && trigger !== 'auto') {
      // Show toast for manual / checkpoint saves
      gameStore.set('toastQueue', [
        ...gameStore.get('toastQueue'),
        { text: 'Game saved', icon: 'icon-save', duration: 2000 },
      ]);
    }
  }
}
```

### Save Triggers to Wire Up

```typescript
// In GameScene or the relevant organism:

// 1. Auto-save every 60 seconds (AutoSave class handles this)
const autoSave = new AutoSave(app);
autoSave.start();

// 2. Save on significant events — subscribe via GameStore
gameStore.on('structures', () => autoSave.save('checkpoint'));
gameStore.on('questProgress', () => autoSave.save('checkpoint'));
gameStore.on('notebookPages', () => autoSave.save('checkpoint'));
gameStore.on('dayCount', () => autoSave.save('checkpoint'));

// 3. Save on page unload — catches tab close / refresh
window.addEventListener('beforeunload', () => {
  SaveSystem.save(snapshotSave());
});

// 4. Save on visibility change — catches mobile app switching
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    SaveSystem.save(snapshotSave());
  }
});
```

---

## 5. Startup Boot Sequence

This is the correct order in `main.ts`:

```typescript
// main.ts
import { Application, extensions, CullerPlugin } from 'pixi.js';
import { SceneManager }       from './core/SceneManager';
import { initStoreFromSave }  from './core/GameStore';
import { SaveSystem }         from './core/SaveSystem';
import { LoadingScene }       from './scenes/LoadingScene';
import { GameScene }          from './scenes/GameScene';
import { MainMenuScene }      from './scenes/MainMenuScene';

extensions.add(CullerPlugin);

const app = new Application();
await app.init({
  resizeTo:    window,
  resolution:  Math.min(window.devicePixelRatio, 2),
  autoDensity: true,
  background:  0x1a1a2e,
});
document.body.appendChild(app.canvas);

const scenes = new SceneManager(app);

// Boot: load save BEFORE any scene mounts
initStoreFromSave();

// Decision: continue or new game?
if (SaveSystem.hasSave()) {
  // Has an existing save — go straight to game
  await scenes.goto(LoadingScene);     // loads assets
  await scenes.goto(GameScene);        // restores world from store (already hydrated)
} else {
  // First time — show main menu
  await scenes.goto(MainMenuScene);
}
```

### How GameScene Restores State

GameScene reads from GameStore (already hydrated by `initStoreFromSave()`).
No special "load" path needed — the store IS the source of truth.

```typescript
// scenes/GameScene.ts
async mount() {
  // WorldRenderer reads playerX/playerY from store → camera starts at saved position
  // HUD reads waterLevel, dayCount, season from store → correct values immediately
  // Player spawns at store.playerX / store.playerY
  // ChunkManager loads chunks around stored player position
  // QuestTracker reads activeQuests from store
  // Previously built structures are re-rendered from store.structures

  // Only show opening dialog if day 1 (fresh game)
  if (gameStore.get('dayCount') === 1 && !SaveSystem.hasSave()) {
    this.dialogSystem.queue(openingDialog);
  }
}
```

---

## 6. Migration — Handling Old Save Versions

When you add new fields in a future version, old saves won't have them.
`deepMerge` handles most cases. For structural changes, write explicit migrations.

```typescript
// core/SaveMigration.ts
import { SaveData, DEFAULT_SAVE, SAVE_VERSION } from './SaveData';

export function migrate(old: SaveData): SaveData {
  let data = { ...old };

  // v1 → v2: companionTrust changed from number to object
  if (data.saveVersion < 2) {
    data = {
      ...data,
      // example: flatten old nested structure
      companionTrust: DEFAULT_SAVE.companionTrust,
      saveVersion: 2,
    };
  }

  // v2 → v3: added chunkStates
  if (data.saveVersion < 3) {
    data = {
      ...data,
      chunkStates: {},
      saveVersion: 3,
    };
  }

  // Always merge with defaults to catch any new fields
  return {
    ...DEFAULT_SAVE,
    ...data,
    saveVersion: SAVE_VERSION,
  };
}
```

**Rule:** every time you add a key to `SaveData`, bump `SAVE_VERSION` and add a migration step.

---

## 7. Save Slots (Optional — Add Later)

If multiple save slots are needed (e.g. "New Game" without losing old save):

```typescript
// Use indexed keys
const key = (slot: number) => `mitti-aur-megh-save-${slot}`;

// Slot 0 = auto-save, Slots 1–3 = manual
localStorage.setItem(key(0), JSON.stringify(data));
localStorage.getItem(key(1));
```

Keep this out of scope for now — single save is simpler and sufficient for MVP.

---

## 8. Common Mistakes

### Saving Pixi objects directly

```typescript
// WRONG — Pixi objects are not serialisable
SaveSystem.save({ sprite: this.playerSprite });

// CORRECT — save plain data only
SaveSystem.save({ playerX: this.player.x, playerY: this.player.y });
```

### Saving too frequently

```typescript
// WRONG — saves every frame
app.ticker.add(() => SaveSystem.save(snapshotSave()));

// CORRECT — auto-save interval + event triggers only
gameStore.on('structures', () => autoSave.save('checkpoint'));
```

### Not handling localStorage full

```typescript
// WRONG — no error handling
localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

// CORRECT — SaveSystem.save() returns boolean
const ok = SaveSystem.save(snapshotSave());
if (!ok) showToast('Could not save — storage full');
```

### Not saving on tab close

```typescript
// Easy to forget — catches refresh, close, navigation
window.addEventListener('beforeunload', () => {
  SaveSystem.save(snapshotSave());
});

// Also needed for mobile (tab switching = visibilitychange)
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    SaveSystem.save(snapshotSave());
  }
});
```

### Saving transient UI state

```typescript
// WRONG — notebookOpen is runtime UI state, not progress
save.notebookOpen = gameStore.get('notebookOpen');

// CORRECT — only save durable game progress
// notebookOpen resets to false naturally on every load
```

### Forgetting version on first save

```typescript
// WRONG — no version means migration can't work
localStorage.setItem(key, JSON.stringify({ playerX: 100 }));

// CORRECT — always include saveVersion
// SaveSystem.save() always stamps this automatically
```
