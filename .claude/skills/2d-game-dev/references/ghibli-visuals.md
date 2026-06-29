# Ghibli Visual Techniques

Colour palettes, layering, lighting, and animation techniques for achieving
the warm, desaturated, "not straining on eyes" aesthetic of the reference image.

## Design Philosophy — Why It Feels Pleasant

The reference image works because of five principles applied simultaneously:

1. **Saturation reduction** — every hue is pulled 30–40% toward warm grey. Nothing is pure red, green, or blue. Even vivid accent colours are somewhat muted.
2. **Warm ambient light** — everything shares a golden undertone. Shadows are warm brown, never cold grey. Temperature harmony prevents visual friction.
3. **Soft outlines** — character outlines are dark warm brown (#483828), not black. Building outlines are lighter still. Edges feel part of the scene.
4. **Accent discipline** — vivid colours (flowers, laundry, pots) cover <5% of the image. They pop because everything else is restrained. Life signals, not noise.
5. **Atmospheric depth** — far layers have reduced contrast and shift toward sky colour. Each layer lighter and less saturated than the one in front.

---

## Master Colour Palette

Extracted directly from the reference image. Use these — do not substitute with CSS defaults or pure RGB values.

### Sky + Atmosphere
```
Sky mid:        #7BB8D4   soft cerulean — never pure blue
Sky light:      #B8D4E8   horizon fade
Cloud:          #F2F0E8   creamy warm white — never pure white
Mountain mist:  #C8DEDE   desaturated blue-green
Far trees:      #8AAE9E   muted sage
Forest deep:    #5A8A6A   dark olive
```

### Vegetation + Water
```
Foliage light:  #A8C870   yellow-green, desaturated
Foliage mid:    #7AAA58   the primary leaf colour
Foliage dark:   #4A7840   deep shadow canopy
River light:    #B8D0C0   cool grey-teal — river reflects sky
River mid:      #88A8A8   slightly deeper, still muted
River shadow:   #607878   deepest water — cool but warm-shifted
```

### Structures + Ground
```
Brick:          #C06840   warm terracotta — not pure orange
Plaster warm:   #D4A880   aged wall surface
Plaster light:  #E8D8C0   sun-hit wall face
Stone path:     #B8A888   pebble and stone neutral
Stone dark:     #786858   shadow stone
Roof tile:      #584838   dark aged tile
```

### Characters
```
Skin highlight: #C89870   sun-touched warm
Skin mid:       #A87848   the base skin tone
Skin shadow:    #785830   warm shadow — never grey
Clothing cool:  #6888A0   desaturated blue-grey (indigo, teal)
Clothing warm:  #907060   desaturated sienna (kurta, sari)
Outline:        #483828   dark warm brown — NEVER pure black
```

### Accent Colours — "Life Signals"
Used sparingly. <5% of screen area at any time. These are what draw the eye.
```
Red accent:     #D84848   flowers, sindoor, pottery glaze
Ochre accent:   #D8A030   turmeric, festival colour, ripe fruit
Yellow accent:  #E8D070   marigold, mustard, sunlight patches
Blue accent:    #5898D8   water containers, clothing detail
Pink accent:    #C870A0   bougainvillea, dupatta
Green accent:   #78C878   fresh produce, new leaves
```

### UI + Notebook
```
Paper:          #F5ECD7   aged parchment — all dialog boxes, notebook
Paper dark:     #E8D8B8   slightly aged inner panels
Border:         #C4956A   warm clay border — all UI frames
Shadow UI:      #3A2A10   dark brown for UI drop shadows
```

---

## Layer Depth System

8-layer parallax setup. Each layer lighter and less saturated as it recedes.

```typescript
const LAYERS = [
  { name: 'sky',           parallaxX: 0.00, tintShift: 0.00 },  // #7BB8D4
  { name: 'clouds',        parallaxX: 0.02, tintShift: 0.05 },  // #B8D4E8 — slightly lighter
  { name: 'far-mountains', parallaxX: 0.06, tintShift: 0.15 },  // #C8DEDE — hazy, toward sky
  { name: 'far-trees',     parallaxX: 0.12, tintShift: 0.10 },  // #8AAE9E — desaturated
  { name: 'mid-ground',    parallaxX: 0.35, tintShift: 0.00 },  // #5A8A6A — full colour returns
  { name: 'terrain',       parallaxX: 1.00, tintShift: 0.00 },  // full local colour
  { name: 'structures',    parallaxX: 1.00, tintShift: 0.00 },
  { name: 'characters',    parallaxX: 1.00, tintShift: 0.00 },
  { name: 'foreground',    parallaxX: 1.15, tintShift: 0.00 },  // slight overshoot
  { name: 'ui',            parallaxX: 0.00, tintShift: 0.00 },  // fixed
];

// Apply atmospheric haze to far layers
// Blend each layer toward the sky colour (#7BB8D4) by tintShift amount
function applyAtmosphericHaze(layer: Container, shift: number) {
  if (shift === 0) return;
  const matrix = new ColorMatrixFilter();
  // Desaturate proportional to distance
  matrix.saturate(-shift * 0.8, true);
  // Brighten slightly (air scattering)
  matrix.brightness(1 + shift * 0.15, true);
  layer.filters = [matrix];
}
```

---

## Time of Day — Tint Overlays

Full-screen overlay rect at low alpha. Shifts the entire world tone.

```typescript
const timeOfDay = {
  earlyMorning: { color: 0xFFE8C0, alpha: 0.20 },   // golden pre-sunrise
  morning:      { color: 0xFFFFFF, alpha: 0.00 },   // neutral — no overlay
  noon:         { color: 0xF0F8FF, alpha: 0.08 },   // very slight blue-white
  afternoon:    { color: 0xFFE890, alpha: 0.10 },   // warm golden hour approaching
  dusk:         { color: 0xFF9050, alpha: 0.28 },   // amber dusk
  twilight:     { color: 0x8060A0, alpha: 0.25 },   // purple twilight
  night:        { color: 0x203060, alpha: 0.55 },   // deep blue night
};
```

---

## Season Colour Shifts (ColorMatrixFilter on world container)

```typescript
// Summer — drought: desaturated, warm, slightly dim
droughtMatrix.saturate(-0.45, false);
droughtMatrix.brightness(0.88, false);
// Result: the master palette above becomes dustier and more ochre-dominant

// Post-monsoon restored: vivid, lush
restoredMatrix.saturate(0.20, false);
restoredMatrix.brightness(1.05, false);
// Result: foliage pops, sky deepens, river shimmers
```

---

## Character Visual Rules

Based on the reference image characters (the woman cooking, elderly woman seated,
children in water, couple standing):

### Outline System
```
Body outline:     1.5px, #483828 (dark warm brown)
Face outline:     1px,   #5C3D2E (slightly lighter)
Clothing outline: 1px,   same hue as clothing, 60% darker
Hair outline:     1px,   #2A1A08 (darkest warm brown)

RULE: outline colour is always the same hue family as what it surrounds,
just much darker. Never a universal black outline.
```

### Shadow Under Characters
```typescript
// Soft ellipse beneath character feet — NOT a DropShadowFilter
// DropShadowFilter is for UI containers only
const shadow = new Graphics();
shadow.ellipse(0, 0, charWidth * 0.6, charWidth * 0.15)
      .fill({ color: 0x483828, alpha: 0.30 });

// Position at character feet
shadow.x = char.x;
shadow.y = char.y + char.height * 0.48;

// Squish when character is "jumping" (if applicable)
const groundDist = Math.max(0, groundY - char.y);
shadow.scale.x = 1 - groundDist * 0.004;
shadow.alpha   = 0.30 * shadow.scale.x;
```

### Colour Count Per Character Sprite
```
Maximum 5 colour families:
  1. Skin (highlight / mid / shadow = 3 values, 1 family)
  2. Hair (highlight / mid = 2 values)
  3. Primary clothing (highlight / mid / shadow)
  4. Secondary clothing or accessory (1–2 values)
  5. Outline (1 value)

Total unique hex values per sprite: 8–12 maximum
```

---

## Structure Visual Rules

Based on the reference building (brick lower, plaster upper, tiled roof, balcony):

### Wall Materials
```
Brick wall:     #C06840 base + hand-painted texture overlay
                Darker joints between bricks: #784028 (1px lines)
                Highlight on top edge of each brick: #D88060

Plaster wall:   #D4A880 base
                Subtle noise/grain texture at 15% alpha
                Slight darkening at ground contact: #B88860
                Sun-hit face (top): #E8D8C0

Roof tile:      #584838 base
                Darker at ridge: #3A2820
                Lighter at edge: #786858
                Each tile slightly different shade (hand-painted feel)
```

### Vegetation on Structures
The reference has flowers, creepers, and pot plants on the balcony and roof.
This is essential — it softens hard edges and signals life.

```
Always add at least one plant element to any structure:
- Pot plants on window sills
- Creeper growing at wall corners
- Flowers on roof edge
- Small tree or shrub at building base

These use the green and accent colour families and cost very little to render.
```

---

## "Life Signal" Details

The reference image rewards exploration with tiny details. These are the things
that make a village feel lived-in rather than a static backdrop:

```
Essential life signals (always present):
  Steam rising from cooking
  Laundry on a line (uses all accent colours)
  Pot plants + flowers (red, pink, yellow accents)
  Children doing something active
  An elderly person doing something quiet

World-state signals (change over time in Mitti aur Megh):
  Drought state:  cracked soil, leafless trees, empty river, still air
  Year 2:         small green shoots near bunds, some water visible
  Year 3:         river flowing, more green, birds visible
  Year 4:         lights in windows at dusk, mill turning
  Year 5:         full richness — laundry, flowers, cooking, children playing

The restoration is legible without any UI — purely from visual density of
life signals in the scene.
```

---

## Wind Animation

```typescript
let windPhase    = 0;
let windStrength = 0.25;   // drought: very little wind. monsoon: 0.8–1.2

app.ticker.add((ticker) => {
  windPhase += ticker.deltaTime * 0.018 * windStrength;

  // All foliage sprites share this value
  const sway = Math.sin(windPhase);   // -1 to 1

  for (const leaf of foliageSprites) {
    // Phase offset per sprite prevents synchronised movement
    const localSway = Math.sin(windPhase + leaf.phaseOffset);
    leaf.rotation = localSway * 0.03 * windStrength;
    // Foreground foliage sways more than far foliage
    if (leaf.layerDepth > 4) leaf.x = leaf.baseX + localSway * 1.5;
  }

  // Tree canopy: pivot at base, sway top
  for (const tree of treeSprites) {
    tree.rotation = Math.sin(windPhase + tree.phaseOffset) * 0.025 * windStrength;
  }
});
```

---

## Water Visual

River in the reference: cool grey-teal, slightly reflective, stones visible beneath.

```typescript
// Tile scrolling for river flow
let waterOffset = 0;

app.ticker.add((ticker) => {
  waterOffset += 0.25 * ticker.deltaTime;
  if (waterOffset > 64) waterOffset = 0;

  for (const tile of waterTiles) {
    tile.tilePosition.x = waterOffset;
    tile.tilePosition.y = waterOffset * 0.2;
  }
});

// Water colour: #88A8A8 base, slightly animated alpha for shimmer
// Stone visibility: semi-transparent water tiles over stone sprites beneath
// River starts as dry sandy bed (#B8A888) in Year 1
// Darkens and becomes more blue-teal as restoration progresses
```

---

## Particle Effects

### Cooking Steam (life signal)
```typescript
// Small, slow, rising particles above cooking areas
// Colour: #F2F0E8 (cloud white), alpha 0.4–0.0 as it rises
// Count: 5–8 particles per source
// Very subtle — just enough to signal activity
```

### Dust Motes (drought state)
```typescript
// Slow horizontal drift at mid-screen height
// Colour: #D4A880 (warm plaster dust)
// Alpha: 0.08–0.18 (barely visible — subliminal warmth)
// Count: 20–40 across full scene
// Disappear as restoration progresses
```

### Water Ripples (children in river)
```typescript
// Expanding concentric circles from character feet
// Colour: #B8D0C0 (river light)
// 6-frame sprite animation, pooled
// Triggered by character movement in water zones
```

### Fireflies (evening, Year 3+)
```typescript
// Appear at dusk time-of-day in restored zones
// Colour: warm yellow-white #F5E870
// GlowFilter on character layer container (not individual sprites)
// Count: 8–15, slow erratic movement
// Signal that nature has returned
```
