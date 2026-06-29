# Atomic Design Map

Full catalogue of UI elements for Mitti aur Megh, their level, dependencies,
props contract, and events. Load this when adding any new UI element.

## Table of Contents
1. Atoms
2. Molecules
3. Organisms
4. Templates
5. Scenes
6. Naming Conventions
7. Adding a New Element — Checklist

---

## 1. Atoms

Smallest indivisible units. No child Components. No ticker. No store.
Props in → visual out. Parent calls update() if animation is needed.

### Icon
```
Purpose:   Single sprite from atlas, optional tint overlay
Props:     { frame: string, size?: number, tint?: number }
Events:    (none)
Animates:  No
Used by:   Button, InventorySlot, ToolCard, SeasonBadge
```

### Label
```
Purpose:   BitmapText with theme font + size baked in
Props:     { text: string, size?: keyof theme.size, color?: number, align?: 'left'|'center'|'right' }
Events:    (none)
Animates:  No
Used by:   Button, StatBar, DialogLine, CompanionCard, NotebookEntry
Note:      Always BitmapText — never Text (avoids per-change GPU uploads)
```

### ProgressBar
```
Purpose:   Track + fill Graphics, value 0–1
Props:     { width: number, height?: number, value: number,
             trackColor?: number, fillColor?: number, rounded?: boolean }
Events:    (none)
Animates:  Yes — fill width lerps on value change (parent calls update())
Used by:   StatBar, LoadingScene
```

### Divider
```
Purpose:   Horizontal or vertical separator line
Props:     { length: number, direction?: 'h'|'v', color?: number, alpha?: number }
Events:    (none)
Animates:  No
Used by:   NotebookPanel, InventoryPanel, DialogBox
```

### Avatar
```
Purpose:   Portrait sprite + optional circular clip mask
Props:     { frame: string, size?: number, masked?: boolean }
Events:    (none)
Animates:  No
Used by:   DialogLine, CompanionCard
```

### Badge
```
Purpose:   Small coloured circle with a number (item count)
Props:     { count: number, color?: number, size?: number }
Events:    (none)
Animates:  No — hides when count === 0
Used by:   InventorySlot
```

### Tooltip
```
Purpose:   Text bubble that appears on hover, hides on out
Props:     { text: string, maxWidth?: number }
Events:    (none)
Animates:  Yes — fade in/out (parent calls update())
Used by:   ToolCard, InventorySlot, Button (optional)
Note:      Parent controls show/hide by toggling visible
```

### Toast
```
Purpose:   Temporary notification, slides in and auto-dismisses
Props:     { text: string, icon?: string, duration?: number, color?: number }
Events:    { dismissed: void }
Animates:  Yes — slide + fade (self-animating via onPropsChange timer)
Used by:   ToastManager organism
Note:      Timer runs in update() — ToastManager must call update() each frame
```

### NotebookSketch
```
Purpose:   Hand-drawn illustration sprite from atlas (Aajoba's drawings)
Props:     { frame: string, width?: number, height?: number, sepia?: boolean }
Events:    (none)
Animates:  No
Used by:   NotebookEntry, NotebookPanel
```

---

## 2. Molecules

2–3 atoms composed. One clear job. No ticker. No store.
Has internal state only for interaction (hover, pressed). Parent calls update().

### Button
```
Purpose:   Tappable element with label and optional icon
Atoms:     Icon (optional) + Label + Graphics (background)
Props:     { label: string, icon?: string, width?: number, height?: number,
             color?: number, disabled?: boolean }
Events:    { tap: void, hover: boolean }
Animates:  Yes — scale on press (parent must call update())
Used by:   ActionButtons, DialogSystem (skip), NotebookPanel
```

### StatBar
```
Purpose:   Labelled progress bar (water level, trust, skill)
Atoms:     Label (left) + ProgressBar + Label (value, right)
Props:     { label: string, value: number, width: number,
             fillColor?: number, showValue?: boolean }
Events:    (none)
Animates:  Yes — ProgressBar lerps (parent must call update())
Used by:   HUD, CompanionCard
```

### DialogLine
```
Purpose:   One line of dialog: portrait + speaker name + typewriter text
Atoms:     Avatar + Label (speaker) + Label (body, typewriter)
Props:     { speaker: string, text: string, portrait?: string, speed?: number }
Events:    { typingDone: void }
Animates:  Yes — typewriter effect, parent MUST call update() each frame
Used by:   DialogSystem
```

### CompanionCard
```
Purpose:   Companion portrait + name + trust bar
Atoms:     Avatar + Label (name) + StatBar (trust)
Props:     { companionId: string, name: string, trust: number, portrait: string }
Events:    { tap: string }   // emits companionId
Animates:  No
Used by:   CompanionRoster
```

### InventorySlot
```
Purpose:   Single draggable item slot in inventory grid
Atoms:     Icon + Badge (count) + Graphics (background, highlight)
Props:     { partId: string | null, count?: number, highlighted?: boolean }
Events:    { tap: string, longPress: string }   // emits partId
Animates:  Yes — highlight pulse (parent must call update())
Used by:   InventoryPanel, CraftingScreen
```

### SeasonBadge
```
Purpose:   Current season with icon + label, tint shifts by season
Atoms:     Icon + Label
Props:     { season: 'summer'|'monsoon'|'autumn'|'winter', showLabel?: boolean }
Events:    (none)
Animates:  No — colour is set immediately on prop change
Used by:   HUD
```

### NotebookEntry
```
Purpose:   Single entry in the notebook: sketch + title + preview text
Atoms:     NotebookSketch + Label (title) + Label (preview)
Props:     { id: string, title: string, preview: string, sketch: string,
             locked?: boolean }
Events:    { tap: string }   // emits entry id
Animates:  No
Used by:   NotebookPanel
```

### ToolCard
```
Purpose:   Crafted tool preview: icon + name + material hint
Atoms:     Icon + Label (name) + Label (materials, muted) + Tooltip (details)
Props:     { toolId: string, name: string, materials: string, icon: string }
Events:    { tap: string }   // emits toolId
Animates:  No
Used by:   CraftingScreen
```

---

## 3. Organisms

Full feature blocks. Self-register with app.ticker (Option C).
Subscribe/unsubscribe GameStore in build()/teardown().
Compose molecules and atoms. Never reference sibling organisms directly.

### HUD
```
Purpose:   Persistent heads-up display during gameplay
Molecules: StatBar (water) + SeasonBadge + Label (day counter)
Store subs: waterLevel, season, dayCount
Self-ticks: Yes — drives StatBar update() for lerp animation
Emits:     (none — display only)
Position:  Top-left, always visible during GameScene
```

### Joystick
```
Purpose:   On-screen virtual joystick, left half of screen
Atoms:     None — draws directly with Graphics
Store subs: (none)
Self-ticks: Yes — redraws knob position each frame
Emits:     { move: { x: number, y: number }, release: void }
Position:  Bottom-left, visible during gameplay
Note:      Handles raw touch events directly on app.canvas (lowest latency)
```

### ActionButtons
```
Purpose:   Right-side action buttons (interact, inventory, notebook)
Molecules: Button × 3
Store subs: interactTarget (highlights interact button when near object)
Self-ticks: Yes — drives Button update() for press animation
Emits:     { interact: void, openInventory: void, openNotebook: void }
Position:  Bottom-right
```

### DialogSystem
```
Purpose:   Manages queue of dialog entries with typewriter effect
Molecules: DialogLine + Button (skip)
Store subs: dialogQueue
Self-ticks: Yes — drives DialogLine update() for typewriter
Emits:     { dialogComplete: void, choiceMade: number }
Position:  Bottom strip, above joystick
Note:      Hides itself when queue is empty
```

### NotebookPanel
```
Purpose:   Full notebook overlay — entry list + selected entry detail
Molecules: NotebookEntry list (scrollable) + NotebookSketch (large) + Label (body)
Store subs: notebookPages, notebookOpen
Self-ticks: Yes — drives scroll animation
Emits:     { close: void }
Position:  Full screen overlay, zIndex: uiPanel
```

### InventoryPanel
```
Purpose:   Scavenged parts grid with counts
Molecules: InventorySlot grid (4×N)
Store subs: inventoryParts, inventoryOpen
Self-ticks: Yes — drives slot highlight pulses
Emits:     { partSelected: string, close: void }
Position:  Full screen overlay, zIndex: uiPanel
```

### CraftingScreen
```
Purpose:   Drag-and-connect crafting puzzle
Molecules: InventorySlot (parts) + ToolCard (result preview) + Button (craft)
Store subs: inventoryParts, craftingOpen
Self-ticks: Yes — drives drag animation, slot highlights
Emits:     { craftingSuccess: string, craftingFailed: void, close: void }
Position:  Full screen overlay, zIndex: uiPanel
Note:      Most complex organism — see crafting-mechanics.md when building
```

### CompanionRoster
```
Purpose:   List of companion cards (trust overview)
Molecules: CompanionCard × 5
Store subs: companionTrust, companionRosterOpen
Self-ticks: No — static display
Emits:     { companionSelected: string, close: void }
Position:  Slide-in panel from right
```

### MiniMap
```
Purpose:   Live overhead view of player + built structures
Atoms:     (none — draws directly to RenderTexture)
Store subs: playerX, playerY, structures, season
Self-ticks: Yes — re-renders RenderTexture every 30 frames
Emits:     { tap: { worldX: number, worldY: number } }
Position:  Top-right corner, small
Note:      RenderTexture must be destroyed when organism is destroyed
```

### QuestTracker
```
Purpose:   Active quest list (3 max shown)
Molecules: Label × N + Icon × N
Store subs: activeQuests
Self-ticks: No — updates on store change only
Emits:     (none)
Position:  Top-right, below MiniMap
```

### ToastManager
```
Purpose:   Manages toast notification queue, stacks them
Atoms:     Toast × (queue length)
Store subs: toastQueue
Self-ticks: Yes — drives Toast update() for animations
Emits:     (none)
Position:  Top-center, zIndex: uiToast
```

---

## 4. Templates

Position organisms on screen. No logic, no store, no ticker.
Think of them as layout descriptors — slot positions only.

### GameTemplate
```
Slots:
  worldLayer      — full screen, z: terrain–particles
  hud             — top-left
  minimap         — top-right
  questTracker    — top-right, below minimap
  toastManager    — top-center
  dialogSystem    — bottom strip
  joystick        — bottom-left
  actionButtons   — bottom-right
```

### MenuTemplate
```
Slots:
  background      — full screen (blurred game world or static art)
  logo            — top-center
  buttonList      — center
  footer          — bottom-center (version, credits)
```

### NotebookTemplate
```
Slots:
  sidebar         — left 35% (NotebookPanel entry list)
  main            — right 65% (selected entry sketch + text)
  closeButton     — top-right
```

### CraftingTemplate
```
Slots:
  partsPanel      — left 40% (InventoryPanel subset)
  workspace       — center 35% (drag-connect area)
  resultPanel     — right 25% (ToolCard + craft button)
  closeButton     — top-right
```

---

## 5. Scenes

Full screens. Mount organisms via their template. Drive world update().
Subscribe to SceneManager transitions.

### GameScene
```
Template:  GameTemplate
Organisms: HUD, Joystick, ActionButtons, DialogSystem,
           MiniMap, QuestTracker, ToastManager
World:     WorldRenderer, ChunkManager, Player, NPCManager
Overlays:  NotebookPanel, InventoryPanel, CraftingScreen,
           CompanionRoster (mounted on demand, unmounted when closed)
```

### MainMenuScene
```
Template:  MenuTemplate
Organisms: (none — direct molecule use)
Molecules: Button × 3 (New Game, Continue, Settings)
```

### LoadingScene
```
Template:  (none — simple centered layout)
Atoms:     ProgressBar + Label
Note:      Minimal — no organisms, no store subscriptions
```

---

## 6. Naming Conventions

```
LEVEL         FILE NAME           CLASS NAME         EXAMPLE
──────────────────────────────────────────────────────────────
Atom          PascalCase.ts       PascalCase          ProgressBar.ts
Molecule      PascalCase.ts       PascalCase          StatBar.ts
Organism      PascalCase.ts       PascalCase          HUD.ts
Template      PascalCase.ts       PascalCase          GameTemplate.ts
Scene         PascalCase.ts       PascalCase          GameScene.ts

Props type    inline interface    {ClassName}Props    HUDProps
Events type   inline interface    {ClassName}Events   ButtonEvents
Store key     camelCase string    waterLevel          'waterLevel'
Atom frame    kebab-case          icon-water          'icon-water'
```

---

## 7. Adding a New Element — Checklist

Before writing code, answer these questions:

```
1. WHAT LEVEL IS IT?
   □ Only displays? No composition? → Atom
   □ Composes 2–3 atoms? One job? → Molecule
   □ Has store subscription? Self-ticks? → Organism
   □ Positions organisms? → Template

2. DOES IT ALREADY EXIST?
   □ Check this file — avoid duplicating
   □ Can an existing atom/molecule be extended via props instead?

3. WHAT ARE ITS DEPENDENCIES?
   □ List every import — does it respect the dep rules?
   □ Does it import anything at a higher level than itself?

4. WHAT DOES IT EMIT?
   □ Define the Events type before writing build()
   □ Are events specific enough? ('tap' is too generic — 'partSelected' is better)

5. WHAT STORE KEYS DOES IT TOUCH?
   □ Atoms/molecules: none (enforce this)
   □ Organisms: list all subscriptions — remember to unsubscribe in teardown()

6. DOES IT SELF-TICK?
   □ Atom/molecule: always NO
   □ Organism: YES if it animates; NO if purely reactive to store changes

7. WHERE DOES IT LIVE IN THE TREE?
   □ Which organism or scene owns it?
   □ Which template positions it?
```
