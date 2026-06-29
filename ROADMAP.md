# ROADMAP.md — Mitti aur Megh

## Phase 1 — Playable Year 1, Zone 1 Prototype (CURRENT)

Goal: A playable slice of Hiranyapur — Year 1, Day 1.

### Definition of Done

- [ ] `npm run dev` starts without errors
- [ ] Loading screen appears, fades into game world
- [ ] Drought-palette Ghibli parallax world visible (cracked soil, dusty sky, skeletal trees)
- [ ] Aryan (placeholder rectangle with shadow) walks in all 4 directions
- [ ] Keyboard arrows work on desktop
- [ ] On-screen joystick appears on touch, moves Aryan
- [ ] HUD shows water level bar (empty), Day 1, Summer season
- [ ] Aajoba's opening dialog plays with typewriter effect on game start
- [ ] Tapping dialog advances it; final tap dismisses it
- [ ] Notebook button opens NotebookPanel with first entry
- [ ] No console errors
- [ ] No v7 Pixi patterns in codebase
- [ ] All organisms deregister from ticker when destroyed
- [ ] 60fps desktop, 30fps mobile

### Steps (in order)

1. Project scaffold (Vite + TS + Pixi v8 + pixi-filters + Howler)
2. theme.ts
3. core/Component.ts
4. core/Scene.ts + SceneManager.ts
5. core/GameStore.ts
6. ui/atoms/ (Label, ProgressBar, Icon)
7. ui/molecules/ (Button, StatBar, SeasonBadge, DialogLine)
8. ui/organisms/Joystick.ts
9. ui/organisms/HUD.ts
10. ui/organisms/DialogSystem.ts
11. ui/organisms/ActionButtons.ts
12. ui/organisms/NotebookPanel.ts
13. world/WorldRenderer.ts
14. world/Player.ts
15. core/InputSystem.ts
16. ui/templates/GameTemplate.ts
17. scenes/LoadingScene.ts
18. scenes/GameScene.ts
19. main.ts
20. Test on mobile viewport

---

## Phase 2 — Game Mechanics (Next Session)

- Chunk system / open world loading
- Scavenging mechanics (examine, collect parts)
- Crafting system (A-frame level, flow meter)
- First quest: M1.1 Explore Aajoba's farm, read notebook
- NPC: first meeting with Makarand Kaka
- Inventory system

---

## Phase 3 — Year 1 Complete

- All 8 Year 1 main quests
- All 5 companion first meetings
- Earthen bund construction (M1.4)
- Kund restoration (M1.7–M1.8)
- Seasonal transitions: Summer → Monsoon → Post-Monsoon → Winter
- Save system (localStorage)

---

## Phase 4 — Year 2

- Check dam construction
- Farm pond excavation
- First crop planting
- Makarand Kaka companion quest SQ-M1

---

## Phase 5–8 — Years 3–5

- River restoration chain (12 dams)
- Micro hydel turbines
- Full canal network
- Native seed bank
- Saraswati Sarovar finale
