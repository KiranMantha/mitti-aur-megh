# Open World Architecture

Deep dive: chunk system, spatial hash, entity culling, world state persistence.

## Table of Contents
1. Chunk System (full implementation)
2. Spatial Hash Map
3. Entity Culling
4. World State Persistence
5. World Data Format

---

## 1. Chunk System

```typescript
const CHUNK_SIZE   = 512;    // pixels per chunk
const LOAD_RADIUS  = 2;      // chunks to keep around player
const TILE_SIZE    = 32;     // pixels per tile

interface ChunkData {
  tiles:      number[][];    // 2D grid of tile IDs
  entities:   EntityDef[];   // NPCs, items, structures
  structures: StructureDef[];
}

class ChunkManager {
  private loaded   = new Map<string, PIXI.Container>();
  private loading  = new Set<string>();
  private worldData: Record<string, ChunkData>;

  constructor(
    private layer:     PIXI.Container,
    private tileAtlas: Record<number, PIXI.Texture>,
    worldData:         Record<string, ChunkData>,
  ) {
    this.worldData = worldData;
  }

  private key(cx: number, cy: number) { return `${cx},${cy}`; }

  async update(playerX: number, playerY: number) {
    const cx = Math.floor(playerX / CHUNK_SIZE);
    const cy = Math.floor(playerY / CHUNK_SIZE);

    // Queue loads for visible + adjacent chunks
    for (let dx = -LOAD_RADIUS; dx <= LOAD_RADIUS; dx++) {
      for (let dy = -LOAD_RADIUS; dy <= LOAD_RADIUS; dy++) {
        const k = this.key(cx + dx, cy + dy);
        if (!this.loaded.has(k) && !this.loading.has(k)) {
          this.loading.add(k);
          // Use microtask to avoid blocking frame
          queueMicrotask(() => this.loadChunk(cx + dx, cy + dy));
        }
      }
    }

    // Unload distant chunks
    for (const [k, container] of this.loaded) {
      const [kx, ky] = k.split(',').map(Number);
      if (Math.abs(kx - cx) > LOAD_RADIUS + 1 ||
          Math.abs(ky - cy) > LOAD_RADIUS + 1) {
        this.unloadChunk(k, container);
      }
    }
  }

  private loadChunk(cx: number, cy: number) {
    const k    = this.key(cx, cy);
    const data = this.worldData[k];
    if (!data) { this.loading.delete(k); return; }

    const container = new PIXI.Container();
    container.x     = cx * CHUNK_SIZE;
    container.y     = cy * CHUNK_SIZE;
    container.label = k;   // v8: label replaces name

    // Build tile sprites
    const tilesPerRow = CHUNK_SIZE / TILE_SIZE;
    for (let row = 0; row < tilesPerRow; row++) {
      for (let col = 0; col < tilesPerRow; col++) {
        const tileId  = data.tiles[row]?.[col] ?? 0;
        const texture = this.tileAtlas[tileId];
        if (!texture) continue;
        const tile = new PIXI.Sprite(texture);
        tile.x     = col * TILE_SIZE;
        tile.y     = row * TILE_SIZE;
        container.addChild(tile);
      }
    }

    // Bake to RenderTexture for performance (static tiles only)
    const rt = PIXI.RenderTexture.create({
      width:      CHUNK_SIZE,
      height:     CHUNK_SIZE,
      resolution: 1,
    });
    // Note: app.renderer must be passed in or accessed globally
    // app.renderer.render({ container, target: rt });
    // const baked = new PIXI.Sprite(rt);
    // container.destroy({ children: true });
    // use baked instead...

    this.layer.addChild(container);
    this.loaded.set(k, container);
    this.loading.delete(k);
  }

  private unloadChunk(k: string, container: PIXI.Container) {
    this.layer.removeChild(container);
    container.destroy({ children: true });
    this.loaded.delete(k);
  }

  // Call when a structure is built — update chunk data + visuals
  placeStructure(worldX: number, worldY: number, structure: StructureDef) {
    const cx = Math.floor(worldX / CHUNK_SIZE);
    const cy = Math.floor(worldY / CHUNK_SIZE);
    const k  = this.key(cx, cy);
    if (this.worldData[k]) {
      this.worldData[k].structures.push(structure);
    }
    // If chunk is loaded, add sprite immediately
    const container = this.loaded.get(k);
    if (container) {
      const sprite = new PIXI.Sprite(Assets.get(structure.textureId));
      sprite.x     = worldX - cx * CHUNK_SIZE;
      sprite.y     = worldY - cy * CHUNK_SIZE;
      container.addChild(sprite);
    }
  }
}
```

---

## 2. Spatial Hash Map

O(1) lookup of entities and structures by world position. Essential for large worlds.

```typescript
class SpatialHash<T> {
  private cells = new Map<string, Set<T>>();
  private cellSize: number;

  constructor(cellSize = 256) {
    this.cellSize = cellSize;
  }

  private key(x: number, y: number) {
    return `${Math.floor(x / this.cellSize)},${Math.floor(y / this.cellSize)}`;
  }

  insert(x: number, y: number, item: T) {
    const k = this.key(x, y);
    if (!this.cells.has(k)) this.cells.set(k, new Set());
    this.cells.get(k)!.add(item);
  }

  remove(x: number, y: number, item: T) {
    this.cells.get(this.key(x, y))?.delete(item);
  }

  // Get all items within radius of a point
  query(x: number, y: number, radius: number): T[] {
    const results: T[] = [];
    const cellR = Math.ceil(radius / this.cellSize);
    const cx    = Math.floor(x / this.cellSize);
    const cy    = Math.floor(y / this.cellSize);

    for (let dx = -cellR; dx <= cellR; dx++) {
      for (let dy = -cellR; dy <= cellR; dy++) {
        const cell = this.cells.get(`${cx + dx},${cy + dy}`);
        if (cell) results.push(...cell);
      }
    }
    return results;
  }
}

// Usage
const entityHash = new SpatialHash<Entity>(256);
entityHash.insert(entity.x, entity.y, entity);

// Find all entities near player for interaction
const nearby = entityHash.query(player.x, player.y, 80);
```

---

## 3. Entity Culling

Only update and render entities visible on screen:

```typescript
function isOnScreen(
  x: number, y: number,
  cameraX: number, cameraY: number,
  screenW: number, screenH: number,
  margin = 64,
): boolean {
  return x > cameraX - margin
      && x < cameraX + screenW + margin
      && y > cameraY - margin
      && y < cameraY + screenH + margin;
}

// In game loop
app.ticker.add(() => {
  for (const entity of allEntities) {
    const visible = isOnScreen(
      entity.x, entity.y,
      camera.x, camera.y,
      app.screen.width, app.screen.height,
    );
    entity.sprite.visible = visible;
    if (visible) entity.update(ticker.deltaTime);
    // Off-screen entities: no update, no draw
  }
});
```

---

## 4. World State Persistence

Save/load the entire world state to localStorage (or IndexedDB for large worlds):

```typescript
interface WorldState {
  version:        number;
  playerX:        number;
  playerY:        number;
  dayCount:       number;
  season:         string;
  waterLevel:     number;
  structures:     StructureSave[];
  questProgress:  Record<string, QuestState>;
  companionTrust: Record<string, number>;
  inventoryParts: Record<string, number>;
  notebookPages:  string[];
}

class SaveSystem {
  private static KEY = 'mitti-aur-megh-save';

  static save(state: WorldState) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify({
        ...state,
        savedAt: Date.now(),
      }));
    } catch (e) {
      // localStorage full — use IndexedDB fallback
      console.warn('Save failed, switching to IndexedDB');
    }
  }

  static load(): WorldState | null {
    const raw = localStorage.getItem(this.KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as WorldState;
    } catch {
      return null;
    }
  }

  // Auto-save every 60 seconds and on significant events
  static startAutoSave(getState: () => WorldState) {
    setInterval(() => this.save(getState()), 60_000);
  }
}
```

---

## 5. World Data Format

Chunk data stored as compact JSON. Tile IDs map to atlas frame names.

```typescript
// world/chunk-0,0.json
{
  "tiles": [
    [1, 1, 2, 2, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 2, 3, 3, 1, 1, 1, 0, 0, 0, 1, 1, 1, 2, 1],
    // ... 16×16 grid for 512px chunk at 32px tiles
  ],
  "entities": [
    { "type": "npc", "id": "makarand", "x": 280, "y": 190 }
  ],
  "structures": []
}

// Tile ID map
const TILE_IDS: Record<number, string> = {
  0: 'cracked-earth',
  1: 'dry-soil',
  2: 'dry-grass',
  3: 'stone',
  4: 'moist-soil',   // appears after water restored
  5: 'green-grass',
  6: 'water-shallow',
  7: 'water-deep',
};
```
