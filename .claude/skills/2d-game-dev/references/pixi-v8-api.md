# Pixi.js v8 API Reference

Key differences from v7 and patterns used in this skill.

## Table of Contents
1. Breaking Changes from v7
2. Graphics API (completely rewritten)
3. Filters
4. Assets API
5. Events
6. RenderTexture

---

## 1. Breaking Changes from v7

| v7 | v8 |
|---|---|
| `new PIXI.Application({ ... })` (sync) | `await app.init({ ... })` (async) |
| `app.view` | `app.canvas` |
| `gfx.beginFill(0xff0000)` | `gfx.fill({ color: 0xff0000 })` |
| `gfx.lineStyle(2, 0xff0000)` | `gfx.stroke({ width: 2, color: 0xff0000 })` |
| `gfx.endFill()` | not needed |
| `gfx.drawRect(x,y,w,h)` | `gfx.rect(x,y,w,h).fill(...)` (chainable) |
| `gfx.drawCircle(x,y,r)` | `gfx.circle(x,y,r).fill(...)` |
| `Loader.shared.load(...)` | `await Assets.load(...)` |
| `PIXI.filters.BlurFilter` | `import { BlurFilter } from 'pixi.js'` |
| `sprite.interactive = true` | `sprite.eventMode = 'static'` |
| `sprite.buttonMode = true` | `sprite.cursor = 'pointer'` |

---

## 2. Graphics API (v8)

Graphics in v8 are immutable path descriptors — build then fill/stroke.

```typescript
const gfx = new PIXI.Graphics();

// Rectangle
gfx.rect(x, y, width, height).fill({ color: 0x4CAF50, alpha: 1 });

// Rounded rectangle
gfx.roundRect(x, y, w, h, radius).fill({ color: 0x81C784 });

// Circle
gfx.circle(cx, cy, radius)
   .fill({ color: 0x2E7D32, alpha: 0.8 })
   .stroke({ color: 0x1B5E20, width: 2, alpha: 1 });

// Complex path
gfx.moveTo(0, 0)
   .lineTo(100, 0)
   .lineTo(50, 80)
   .closePath()
   .fill({ color: 0xFFA000 });

// Clear and redraw (for dynamic shapes like joystick)
gfx.clear();
gfx.circle(x, y, r).fill({ color: 0xffffff, alpha: 0.4 });
```

---

## 3. Filters

```bash
npm install pixi-filters
```

```typescript
import {
  DropShadowFilter,
  GlowFilter,
  BloomFilter,
  MotionBlurFilter,
  ColorOverlayFilter,
} from 'pixi-filters';
import { BlurFilter, ColorMatrixFilter } from 'pixi.js';

// Drop shadow (Ghibli character shadows)
container.filters = [new DropShadowFilter({
  offset:  { x: 4, y: 8 },
  blur:    6,
  alpha:   0.28,
  color:   0x2D4A1E,
  quality: 3,          // 1–5, higher = more blur passes
})];

// Glow (for water, fireflies, hydel lights)
sprite.filters = [new GlowFilter({
  distance: 15,
  outerStrength: 2,
  innerStrength: 0,
  color: 0x4FC3F7,
  quality: 0.5,
})];

// Colour matrix (drought desaturation effect)
const matrix = new ColorMatrixFilter();
matrix.saturate(-0.6);   // -1 = greyscale, 0 = normal, 1 = vivid
layers.terrain.filters = [matrix];

// Performance: batch filters on one parent container
// WRONG: 50 sprites each with DropShadowFilter = 50 render passes
// RIGHT: one container with DropShadowFilter = 1 render pass
```

---

## 4. Assets API

```typescript
import { Assets } from 'pixi.js';

// Load a texture atlas (most common)
await Assets.load('/assets/sprites.json');

// Load multiple atlases
await Assets.load([
  '/assets/terrain.json',
  '/assets/characters.json',
  '/assets/ui.json',
]);

// Load with progress callback
await Assets.load('/assets/world.json', (progress) => {
  loadingBar.width = progress * 400;
});

// Get texture by frame name (after atlas load)
const texture = Assets.get('player-idle-01');
const sprite  = new PIXI.Sprite(texture);

// Preload next chunk in background
Assets.backgroundLoad('/assets/chunk-east.json');

// Unload when chunk is removed (free GPU memory)
Assets.unload('/assets/chunk-far.json');
```

---

## 5. Events (v8)

```typescript
// Interactive sprite
sprite.eventMode = 'static';   // receives pointer events
sprite.cursor    = 'pointer';

sprite.on('pointerdown', (e: PIXI.FederatedPointerEvent) => {
  const { x, y } = e.global;   // screen position
  console.log('clicked at', x, y);
});

// Container that passes events to children
container.eventMode = 'passive';  // default — children can still be interactive

// Block events (e.g., UI panel blocking world clicks)
panel.eventMode = 'static';
panel.on('pointerdown', e => e.stopPropagation());
```

---

## 6. RenderTexture (Baking Static Backgrounds)

Bake expensive static layers into a single texture — reduces draw calls from N sprites to 1.

```typescript
// Create render texture at chunk size
const rt = PIXI.RenderTexture.create({
  width:  512,
  height: 512,
  resolution: 1,    // don't use devicePixelRatio for world textures
});

// Render a container into the texture
app.renderer.render({ container: chunkContainer, target: rt });

// Display as a single sprite
const baked = new PIXI.Sprite(rt);
layers.terrain.addChild(baked);

// IMPORTANT: destroy when chunk unloads
rt.destroy(true);   // true = also destroy base texture
baked.destroy();
```
