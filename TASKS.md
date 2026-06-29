# TASKS.md — Mitti aur Megh

## Phase 1: Year 1 Prototype

Legend: [S=small, M=medium, L=large] | Status: [ ] pending, [x] done, [~] in progress

---

### SCAFFOLD

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T001 | Initialize Vite + vanilla-ts template | S | none | `npm run dev` starts |
| T002 | Install pixi.js@^8 | S | T001 | `import { Application } from 'pixi.js'` compiles |
| T003 | Install pixi-filters | S | T001 | `import { DropShadowFilter } from 'pixi-filters'` compiles |
| T004 | Install howler + @types/howler | S | T001 | `import { Howl } from 'howler'` compiles |
| T005 | Create vite.config.ts with asset include rules | S | T001 | Build target esnext, assetsInlineLimit 0 |
| T006 | Create index.html with mobile meta tags | S | T001 | viewport no-scale, mobile-web-app-capable |
| T007 | Create index.css with canvas touch-action:none | S | T001 | No scroll on touch |
| T008 | Create src/ folder structure (all dirs) | S | T001 | All dirs exist |
| T009 | Create STATUS.md | S | none | File exists |
| T010 | Create CHANGELOG.md | S | none | File exists |
| T011 | Create DECISIONS.md | S | none | File exists |

### TOKENS

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T020 | Create src/theme.ts — colour tokens | S | T001 | All drought/restored/UI colours exported |
| T021 | Create src/theme.ts — font tokens | S | T020 | display, body, mono font names |
| T022 | Create src/theme.ts — size tokens | S | T020 | xs–xxl, gap, padding, radius, buttonH, etc. |
| T023 | Create src/theme.ts — shadow tokens | S | T020 | character, ui, building DropShadowFilter options |
| T024 | Create src/theme.ts — animation tokens | S | T020 | typewriterMs, fadeMs, toastMs, transitionMs |
| T025 | Create src/theme.ts — zIndex tokens | S | T020 | terrain through uiToast |

### CORE

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T030 | Create core/Component.ts — base class | M | T020 | Props freeze, deferred build(), update(), typed event emitter |
| T031 | core/Component.ts — setProps() + onPropsChange() | S | T030 | setProps merges, calls onPropsChange |
| T032 | core/Component.ts — typed emitEvent + onEvent | S | T030 | Generics work, returns unsubscribe fn |
| T033 | core/Component.ts — teardown() + destroy() | S | T030 | destroy calls teardown, clears listeners, super.destroy |
| T040 | Create core/Scene.ts — base scene | M | T030 | mount(), update(), unmount(), addComponent() |
| T041 | Create core/SceneManager.ts — scene switcher | M | T040 | goto() fades out current, mounts new scene |
| T042 | SceneManager fade transitions | S | T041 | Alpha tween using ticker |
| T050 | Create core/GameStore.ts — createStore function | M | T001 | get/set/on/off, typed, returns unsubscribe |
| T051 | GameStore — Year 1 state shape + initial values | S | T050 | All required keys with types |
| T052 | Export singleton gameStore instance | S | T051 | `import { gameStore } from '../core/GameStore'` works |
| T060 | Create core/InputSystem.ts — InputState interface | S | T001 | moveX, moveY, interact, sprint |
| T061 | InputSystem — keyboard listeners (keydown/up) | S | T060 | Arrow + WASD, Space, E, Shift |
| T062 | InputSystem — setJoystickInput() method | S | T060 | Joystick can inject move vector |
| T063 | InputSystem — update() resolves keyboard vs joystick | S | T060 | Keyboard takes precedence when keys active |
| T064 | Export singleton inputSystem instance | S | T063 | Single shared instance |

### ATOMS

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T070 | Create ui/atoms/Label.ts — Text wrapper | M | T030 | Props: text, size, color, align; uses PIXI.Text |
| T071 | Label — onPropsChange updates text/style | S | T070 | setProps({text:'x'}) updates display |
| T080 | Create ui/atoms/ProgressBar.ts — track + fill | M | T030 | Props: width, height, value, colors |
| T081 | ProgressBar — build() draws track and fill | S | T080 | Visible rect pair |
| T082 | ProgressBar — update() lerps fill width | S | T080 | Smooth animation toward target value |
| T083 | ProgressBar — onPropsChange sets target value | S | T080 | setProps({value:0.5}) triggers lerp |
| T090 | Create ui/atoms/Icon.ts — placeholder rect | M | T030 | Props: frame, size, tint; draws colored rect |

### MOLECULES

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T100 | Create ui/molecules/Button.ts — tappable | M | T070, T090 | Label + bg rect, eventMode static |
| T101 | Button — press scale animation in update() | S | T100 | Scale pulses on tap |
| T102 | Button — emits 'tap' event | S | T100 | onEvent('tap', fn) works |
| T103 | Button — disabled state (grey, no events) | S | T100 | disabled prop greys out |
| T110 | Create ui/molecules/StatBar.ts — label + bar | M | T070, T080 | Props: label, value, width, fillColor |
| T111 | StatBar — update() drives ProgressBar.update() | S | T110 | Parent calls update(), bar animates |
| T120 | Create ui/molecules/SeasonBadge.ts | S | T070 | Props: season; shows season name + color tint |
| T121 | SeasonBadge — colour per season | S | T120 | Summer=amber, monsoon=blue, etc. |
| T130 | Create ui/molecules/DialogLine.ts — typewriter | M | T070, T090 | Props: speaker, text, portrait, speed |
| T131 | DialogLine — build() lays out avatar rect + name + body | S | T130 | Visual structure correct |
| T132 | DialogLine — update() advances typewriter by deltaTime | S | T130 | Characters appear over time |
| T133 | DialogLine — emits 'typingDone' when complete | S | T130 | Event fires at end of string |
| T134 | DialogLine — skip() method shows full text immediately | S | T130 | Tap during typing = instant reveal |

### WORLD

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T140 | Create world/WorldRenderer.ts — container setup | M | T020 | 8 layer containers in order |
| T141 | WorldRenderer — parallax factor per layer | S | T140 | Constants array with factorX values |
| T142 | WorldRenderer — draw drought sky background | M | T140 | sky=0xC9A96E gradient rect |
| T143 | WorldRenderer — draw clouds layer (simple shapes) | M | T140 | 3-4 soft cloud blobs |
| T144 | WorldRenderer — draw far mountains (polygon) | M | T140 | Silhouette in 0xA0785A |
| T145 | WorldRenderer — draw far trees (skeletal, drought) | M | T140 | Bare stick trees in 0x8B6914 |
| T146 | WorldRenderer — draw mid-ground terrain hills | M | T140 | Rolling hills in mid colours |
| T147 | WorldRenderer — draw terrain (cracked earth) | L | T140 | Cracked soil pattern in 0x6D4C1F |
| T148 | WorldRenderer — atmospheric haze overlay on far layers | S | T140 | 0xC9A96E at 8% alpha |
| T149 | WorldRenderer — time-of-day tint overlay rect | S | T140 | Full-screen rect at low alpha |
| T150 | WorldRenderer — update(ticker, camX, camY) shifts layers | S | T141 | Each layer shifts by cam * factor |
| T151 | WorldRenderer — ColorMatrixFilter for drought desaturation | S | T140 | Saturate(-0.45) on world container |
| T160 | Create world/Player.ts — placeholder rect | M | T030, T060 | Colored rect 32×48, positioned on terrain |
| T161 | Player — ellipse drop shadow beneath feet | S | T160 | Dark warm-brown ellipse, not DropShadowFilter |
| T162 | Player — update() reads InputSystem.state | S | T160 | Moves at speed * deltaTime |
| T163 | Player — world bounds clamping | S | T160 | Can't walk off world edge |
| T164 | Player — notifies gameStore of playerX/Y | S | T160 | gameStore.set on move |

### ORGANISMS

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T170 | Create ui/organisms/Joystick.ts — Graphics-drawn | M | T030, T060 | Canvas-drawn, no DOM |
| T171 | Joystick — touch listeners on app.canvas (passive) | S | T170 | Left-half touch zone |
| T172 | Joystick — onTouchStart/Move/End with identifier | S | T170 | Multi-touch safe |
| T173 | Joystick — updateKnob() clamps to radius, calls InputSystem | S | T170 | Knob never exceeds base radius |
| T174 | Joystick — self-registers with ticker in build() | S | T170 | Redraws every frame |
| T175 | Joystick — deregisters in teardown() | S | T170 | No leak on destroy |
| T176 | Joystick — draw() called in update() | S | T170 | Only visible when touching |
| T180 | Create ui/organisms/HUD.ts | M | T110, T120 | Water bar + day label + season badge |
| T181 | HUD — build() creates StatBar, Label, SeasonBadge | S | T180 | All children visible top-left |
| T182 | HUD — subscribes to waterLevel, season, dayCount | S | T180 | Store changes update children |
| T183 | HUD — self-registers ticker, drives StatBar.update() | S | T180 | Water bar lerps smoothly |
| T184 | HUD — unsubscribes all in teardown() | S | T180 | No store listener leak |
| T190 | Create ui/organisms/DialogSystem.ts | L | T130 | Queue-based, typewriter, bottom strip |
| T191 | DialogSystem — build() creates paper-texture bg rect | S | T190 | FFF8E7 bg, C8A96E border |
| T192 | DialogSystem — subscribes to dialogQueue | S | T190 | Auto-shows when queue non-empty |
| T193 | DialogSystem — showNext() displays next entry | S | T190 | Advances through queue |
| T194 | DialogSystem — tap on dialog box advances/dismisses | S | T190 | Pointer event on container |
| T195 | DialogSystem — self-registers ticker, drives DialogLine | S | T190 | Typewriter advances each frame |
| T196 | DialogSystem — hides when queue empty | S | T190 | visible=false after last entry |
| T197 | DialogSystem — emits 'dialogComplete' | S | T190 | Event fires after last entry dismissed |
| T200 | Create ui/organisms/ActionButtons.ts | M | T100 | Interact + Inventory + Notebook buttons |
| T201 | ActionButtons — canvas-drawn button backgrounds | S | T200 | 3 rounded rects bottom-right |
| T202 | ActionButtons — Notebook button emits openNotebook | S | T200 | Sets gameStore.notebookOpen=true |
| T203 | ActionButtons — self-registers ticker, drives Button.update() | S | T200 | Press animation works |
| T204 | ActionButtons — deregisters in teardown() | S | T200 | No ticker leak |
| T210 | Create ui/organisms/NotebookPanel.ts | L | T070, T030 | Full overlay, slide-in from right |
| T211 | NotebookPanel — build() creates paper bg, close button | S | T210 | Panel visible on right side |
| T212 | NotebookPanel — first notebook entry content hardcoded | S | T210 | "The Watershed" title + body text |
| T213 | NotebookPanel — subscribes to notebookOpen | S | T210 | Opens/closes on store change |
| T214 | NotebookPanel — slide-in/out animation via x tween | M | T210 | Smooth slide from right edge |
| T215 | NotebookPanel — close button sets notebookOpen=false | S | T210 | Tapping X closes panel |
| T216 | NotebookPanel — self-registers ticker for slide animation | S | T210 | Smooth slide each frame |
| T217 | NotebookPanel — deregisters in teardown() | S | T210 | No ticker leak |

### TEMPLATES

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T220 | Create ui/templates/GameTemplate.ts | M | T030 | Positions all organisms with named slots |
| T221 | GameTemplate — worldLayer slot (full screen, z:0) | S | T220 | WorldRenderer goes here |
| T222 | GameTemplate — hud slot (top-left) | S | T220 | HUD positioned at 16,16 |
| T223 | GameTemplate — dialogSystem slot (bottom strip) | S | T220 | At screen bottom, full width |
| T224 | GameTemplate — joystick slot (bottom-left) | S | T220 | In UI layer, not world |
| T225 | GameTemplate — actionButtons slot (bottom-right) | S | T220 | Positioned bottom-right |
| T226 | GameTemplate — notebookPanel slot (overlay) | S | T220 | zIndex uiPanel |

### SCENES

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T230 | Create scenes/LoadingScene.ts | M | T040, T070, T080 | ProgressBar + "Loading…" label, centered |
| T231 | LoadingScene — simulated load progress (0→1 in 1.5s) | S | T230 | Bar fills over time |
| T232 | LoadingScene — transitions to GameScene on complete | S | T230 | SceneManager.goto(GameScene) called |
| T240 | Create scenes/GameScene.ts — mount all organisms | L | T040, T220 | All organisms mounted via GameTemplate |
| T241 | GameScene — mount WorldRenderer | S | T240 | Parallax world visible |
| T242 | GameScene — mount Player | S | T240 | Aryan placeholder visible on terrain |
| T243 | GameScene — mount HUD | S | T240 | Water bar, day, season visible |
| T244 | GameScene — mount DialogSystem | S | T240 | Dialog strip visible |
| T245 | GameScene — mount Joystick | S | T240 | Joystick visible on touch |
| T246 | GameScene — mount ActionButtons | S | T240 | Buttons visible bottom-right |
| T247 | GameScene — mount NotebookPanel | S | T240 | Panel hidden initially |
| T248 | GameScene — on mount: push opening dialog to gameStore | S | T240 | Aajoba's 4-line dialog plays on start |
| T249 | GameScene — update() calls worldRenderer.update() | S | T240 | Parallax moves with player |

### ENTRY POINT

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T250 | Create main.ts — init Application | M | T001 | await app.init(), canvas appended |
| T251 | main.ts — mobile device pixel ratio cap | S | T250 | resolution: Math.min(dpr, 2) |
| T252 | main.ts — mobile maxFPS = 30 | S | T250 | Detects mobile userAgent |
| T253 | main.ts — create SceneManager, goto LoadingScene | S | T250 | App starts with loading screen |
| T254 | main.ts — window resize handler | S | T250 | app.renderer.resize on resize |

### POLISH

| ID | Task | Size | Deps | Acceptance |
|---|---|---|---|---|
| T260 | DropShadowFilter on character layer container | S | T160 | Theme shadow.character config applied |
| T261 | Verify no v7 Pixi patterns (grep check) | S | all | No beginFill, app.view, etc. in src/ |
| T262 | Verify all organisms deregister ticker on destroy | S | all | Each organism has teardown() with remove |
| T263 | Test on mobile viewport in browser devtools | M | all | Joystick works, 30fps, no console errors |
| T264 | Check FPS log (desktop 60, mobile 30) | S | all | app.ticker.FPS logged every 5s |
| T265 | Create STATUS.md with current phase | S | all | Phase 1 complete checklist |
