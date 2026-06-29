# 💧 Mitti aur Megh — Game Design Document
### *Soil and Sky | An Open-World Indian Village Restoration Game*

**Version:** 1.0  
**Genre:** Open-World Exploration / Construction / Restoration  
**Platform:** PC / Console / Mobile  
**Target Audience:** Ages 12+ | Casual to Mid-core gamers | Students, nature lovers, engineers  
**Tone:** Hopeful, warm, grounded, educational, immersive  
**Tagline:** *"Your grandfather knew the earth was thirsty. He just needed you to finish listening."*

---

## Table of Contents

1. [Game Overview](#1-game-overview)
2. [Story & Narrative](#2-story--narrative)
3. [World Design](#3-world-design)
4. [Core Game Mechanics](#4-core-game-mechanics)
5. [Scavenging & Crafting System](#5-scavenging--crafting-system)
6. [Construction System](#6-construction-system)
7. [Energy System](#7-energy-system)
8. [Farming System](#8-farming-system)
9. [Companion System](#9-companion-system)
10. [Guidance System](#10-guidance-system)
11. [Quest Architecture](#11-quest-architecture)
12. [Side Quests — Companion Quests](#12-side-quests--companion-quests)
13. [Side Quests — Scavenge Expeditions](#13-side-quests--scavenge-expeditions)
14. [Side Quests — Mystery Trails](#14-side-quests--mystery-trails)
15. [Progression & Pacing](#15-progression--pacing)
16. [Seasonal System](#16-seasonal-system)
17. [Anti-Boredom Systems](#17-anti-boredom-systems)
18. [Educational DNA](#18-educational-dna)
19. [Visual & Audio Design](#19-visual--audio-design)
20. [Difficulty & Accessibility](#20-difficulty--accessibility)

---

## 1. Game Overview

**Mitti aur Megh** is a peaceful, story-driven open-world game set in **Hiranyapur** — a drought-hit Indian village nestled between the Deccan plateau and the Western Ghats foothills. The player inherits a dead farm and a grandfather's notebook, and must transform a parched, dying landscape into a thriving, self-sustaining ecosystem using water engineering, traditional knowledge, and ingenuity.

There are no enemies. No combat. No politics. The only adversary is **time and a thirsty land** — and both can be defeated with knowledge, community, and hard work.

### Core Experience Pillars

| Pillar | Description |
|---|---|
| **Explore** | A rich open world full of hidden materials, ancient ruins, and natural clues |
| **Scavenge** | Find broken, discarded objects and see their hidden potential |
| **Craft** | Build your own tools through experimentation and critical thinking |
| **Construct** | Restore ancient water systems and build modern hydel infrastructure |
| **Restore** | Watch a dead land come alive — visually, ecologically, emotionally |

### Target Play Time

| Mode | Hours |
|---|---|
| Main Story Only | ~25 hours |
| Main Story + Side Quests | ~45 hours |
| Full Completion (Explorer) | ~60–80 hours |
| Completionist | ~120+ hours |

---

## 2. Story & Narrative

### Premise

**Aryan** (player-named), 24, is a civil/water engineering student from Bengaluru who returns to Hiranyapur after his grandfather **Aajoba** passes away. He inherits the family farm, a weathered field notebook, and a single message:

> *"Beta, I ran out of time. You have what I didn't — young hands and a fresh mind. The valley is waiting."*

Aryan arrives to find Hiranyapur in its **fourth consecutive failed monsoon**. The river Hiranya has shrunk to a muddy trickle. Borewells are running dry one by one. Farmers are migrating to the city. Children walk 4 km daily for water.

The village has **one season left** before it becomes officially uninhabitable.

---

### The Five-Year Arc

#### Year 1 — Dead Land
Aryan arrives, meets the village, and begins to understand the land. Aajoba's notebook reveals a lifetime of observations — ancient water structures, forgotten techniques, and a mysterious vanished lake called **Saraswati Sarovar**. First earthen bunds are built. First monsoon is survived. First green shoot appears.

> *"It's working."* — Aryan's first notebook entry.

#### Year 2 — First Water
Check dams are built on seasonal streams. A farm pond is excavated. Crops are planted using stored water. Neighboring farms begin to notice their borewells recovering. Makarand Kaka joins the effort.

#### Year 3 — The River Wakes
Aajoba's river survey map is found — 12 ancient dam sites along the Hiranya river, all collapsed or silted. Aryan begins the chain restoration. A flash flood destroys Dam 3. He rebuilds with a spillway. By year's end, the Hiranya flows year-round. The village gathers at the riverbank at sunset — nobody speaks. They just watch the water.

#### Year 4 — Power and Expansion
With water flowing consistently, Aryan builds micro hydel turbines at dam spillways. The village is lit for the first time. The old grain mill runs again. Solar-hybrid pumps bring water to elevated farms. Upper farmlands — barren for a decade — are irrigated.

> *"Aajoba, I wish you could see this."* — Aryan's Year 4 notebook entry.

#### Year 5 — The Green Return
A full canal network branches from the river to every farm. Drip irrigation is installed. Native forests are replanted on hillslopes. The seed bank is revived with ancient drought-resistant varieties. The final notebook page is found at the hilltop temple. Aryan completes Aajoba's pilot channel. Water flows into the valley — and **Saraswati Sarovar begins to return.**

A time-lapse of all five years plays. Every structure Aryan built is shown from above. Hiranyapur — green, lit, alive.

---

### Narrative Tone

- **Warm and hopeful** — never preachy, never dark
- **Aajoba's voice** is present throughout via notebook entries — wise, humble, curious
- **Village characters** are real, flawed, funny, and deeply human
- **Failure is accepted** — broken dams are learning moments, not tragedies
- **Science and tradition coexist** — ancient knowledge and modern engineering are equally respected

---

## 3. World Design

### Setting

**Hiranyapur** — fictional village inspired by rural Maharashtra/Karnataka. Located where the Deccan plateau meets the Western Ghats foothills.

**World Scale:** ~15 square kilometres, fully explorable from Day 1.

### Zone Map

```
        ⛰️  SAHAYADRI HILLS
           (Rainfall origin zone)
          /         \
         /           \
    🌲 GADLING      ⛏️ ABANDONED
       FOREST          QUARRY
    (Watershed)     (Scavenge zone)
         \           /
          \         /
    〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️
       HIRANYA RIVER (12 dam sites)
    〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️
         /           \
        /             \
  🌾 UPPER        🌾 LOWER
   FARMLANDS       FARMLANDS
       \               /
        \             /
    🏘️ HIRANYAPUR VILLAGE (hub)
              |
         🏚️ ABANDONED
            FARMS
              |
         🏜️ DRY PLAINS
       (restoration frontier)
```

### Zone Descriptions

| Zone | Description | Unlocks Over Time |
|---|---|---|
| 🌾 **Farmlands** | Starting zone — cracked fields, broken irrigation | Greens as water returns |
| 🌲 **Gadling Forest** | Dense cover hiding ancient kunds and rare plants | Deeper access as trust grows |
| ⛰️ **Sahayadri Slopes** | Hill terrain with broken bhandaras, soil erosion | New paths as streams restore |
| 🏚️ **Old Hiranyapur** | Ruins of original village — buried structures | Excavation reveals history |
| 〰️ **Hiranya Riverbed** | Dry sandy bed with 12 ancient dam sites | Transforms as dams are built |
| 🏘️ **New Hiranyapur** | Living village hub — NPCs, market, seed exchange | Expands as village thrives |
| ⛏️ **Abandoned Quarry** | Stone cutting tools, construction materials | Opens Year 1 |
| 🏚️ **Abandoned Farms** | Rich scavenging — broken pumps, old machines | Opens Year 1 |
| 🏭 **Sugar Factory Ruins** | Best mechanical parts, dangerous terrain | Opens Year 2 |
| 🚂 **Old Railway Depot** | Precision metals, copper wire, requires rope | Opens Year 2 |
| 🏛️ **Colonial Bungalow** | Survey instruments, brass fittings, locked rooms | Opens Year 3 |
| 🌊 **Flooded Village** | Underwater — Aajoba's first field kit hidden here | Opens Year 4 |
| 🌄 **Sarovar Summit** | Hilltop temple, pilot channel, finale zone | Opens Year 5 |

### World Transformation

The most powerful visual feature — the world changes **colour and life** as water returns:

```
START                          END
Brown cracked earth    →    Deep black moist soil
White dusty riverbed   →    Clear flowing water
Grey skeleton trees    →    Dense green canopy
Silent empty air       →    Birds, insects, frogs
Dark village nights    →    Warm lit homes at dusk
```

A chapter-end **time-lapse replay** shows each zone's transformation. The world is the reward.

---

## 4. Core Game Mechanics

### Water Cycle Simulation

The game simulates a real watershed:

- Rain falls on hills → flows as runoff → collects in streams → percolates into soil → recharges groundwater
- Every structure Aryan builds **measurably changes groundwater levels** shown on the map
- Soil type affects absorption — black cotton soil holds water, sandy soil drains fast

### Soil Intelligence

Different soils behave differently:

| Soil Type | Behaviour | Found Where |
|---|---|---|
| Sandy soil | Drains fast, poor retention | River banks |
| Black cotton soil | Cracks when dry, holds water when wet | Lower farmlands |
| Clay soil | Excellent water retention, poor drainage | Forest edge |
| Laterite | Hard, rocky, good for foundations | Hillslopes |
| Alluvial | Rich, fertile, ideal for crops | River floodplain |

Players learn to **read soil** — a skill Aajoba's notebook teaches through field observations, not lectures.

### Wildlife as Environmental Sensors

Animals give **real-time environmental readings**:

| Signal | Meaning |
|---|---|
| Kingfisher circling dry ground | Underground water nearby |
| Ants moving uphill | Rain within 2 in-game days |
| Specific grass in a patch | Clay soil beneath |
| Bees flying in one direction | Water source that way |
| Crows gathering near ruins | Scavengeable materials hidden |
| Flamingos near pooling water | High mineral content — check salinity |
| Frogs returning to riverbed | Soil moisture above threshold |

No text labels. Just the animal behaving. Observant players catch it early. Others see it repeatedly until they investigate.

### The Living Notebook

Aajoba's notebook is the player's **evolving encyclopedia**:

- Auto-fills with observations, sketches, and field data as Aryan explores
- Contains Aajoba's half-finished experiments and torn entries
- Players complete what Aajoba started — through play, not reading
- Index shows what's learned (✅), discovered but not mastered (🔍), and not yet found (🔒)

---

## 5. Scavenging & Crafting System

### Core Philosophy

> **No shop. No ready-made tools. Everything Aryan uses, he figures out.**

The world is full of discarded, forgotten, and natural materials. Players must observe, connect, experiment, and improvise — like a real field engineer in a resource-scarce environment.

### How Scavenging Works

**Step 1 — Inspect Before Collecting**
Walk up to any object → Examine it. Aryan thinks out loud:

> *"This is a broken hand pump. The piston rod is still intact. The cylinder is cracked but the connecting rods could be reused..."*

**Step 2 — Partial Salvage**
Objects yield **components**, not whole items:

| Found Object | Salvageable Parts |
|---|---|
| Broken hand pump | Piston rod, iron flange, rubber seal |
| Old bicycle | Chain, sprocket, metal tubing, rubber grip |
| Rusted diesel pump | Impeller blade, copper coil, fuel pipe |
| Old ceiling fan | Motor coil, blade arms, capacitor |
| Abandoned tractor | Fan belt, hydraulic pipe, filter mesh |
| Collapsed wooden cart | Axle rod, hardwood planks, iron wheel rim |
| Broken sewing machine | Drive wheel, feed gear, steel needle bar |
| Old transistor radio | Copper wire, magnet, tuning coil |

**Step 3 — Notebook Auto-Sketches**
When Aryan examines something interesting, the notebook adds a rough sketch with question marks: *"What could this become?"* These are revisited as more parts are found.

### Crafting Mechanic

**No crafting table. No menu grid.** Instead — a field workshop mindset:

1. **Lay out** collected parts on the ground visually
2. **Rotate and connect** them — physical assembly puzzle
3. **Test** the assembly — does it spin? Hold water? Generate voltage?
4. **Notebook hints** appear if stuck — nudges, not answers

### Crafting Failure is Learning

Every tool can fail if assembled wrong:

| Wrong Assembly | What Happens | What Player Learns |
|---|---|---|
| Turbine blades angled backward | Spins but generates drag | Blade pitch direction matters |
| A-frame level unequal sides | Contour lines are wrong, bund floods | Symmetry critical in leveling |
| Gabion overfilled with large stones | Sand washes through gaps | Stone gradation matters |
| Drip pot buried too deep | No seepage reaches roots | Capillary rise has limits |
| Flow meter float too heavy | Sinks instead of floats | Buoyancy and density |

Aryan's reaction to failure is always curiosity, never frustration:

> *"Interesting. The water went the wrong way. Let me look at the slope again..."*

---

### Water Engineering Tools

#### A-Frame Level
*Finds level contour lines on slopes — essential for bund placement*

```
Parts:    3 bamboo poles + vine rope + small stone
Thinking: A-shape, stone hangs as plumb at centre
Result:   Traditional contour finder
Teaches:  Why bunds must follow contour lines
Note:     A real tool used in watershed work across India
```

#### Flow Meter
*Measures stream flow rate — determines dam sizing*

```
Parts:    Old tin can + bamboo stick + rubber strip
Thinking: Float the can, mark travel speed
Result:   Calibrated float gauge
Teaches:  Discharge = Area × Velocity
```

#### Water Level Staff
*Measures depth and water rise after rains*

```
Parts:    Iron rod (hand pump) + ceramic paint chips
Thinking: Mark fixed intervals, plant in riverbed
Result:   Graduated measuring staff
Teaches:  Gauging stations and hydrology monitoring
```

#### Soil Permeability Tester
*Tests how fast water soaks in — determines pond and dam placement*

```
Parts:    Broken ceramic pot + fine mesh + bamboo
Thinking: Pour measured water, time how fast it drains
Result:   Field permeameter
Teaches:  Infiltration rate, soil classification
```

---

### Energy & Mechanical Tools

#### Micro Turbine Blade (Prototype)
*First attempt at hydel energy — crude but functional*

```
Parts:    Old ceiling fan blades + rusted bicycle hub
          + iron pipe section
Thinking: Blades angled to catch falling water,
          hub rotates, pipe is the shaft
Result:   Improvised Pelton-style turbine wheel
Teaches:  How falling water converts to rotational energy
```

#### Hand-Wound Generator
*Generates small electricity — enough for an LED or sensor*

```
Parts:    Old motor copper coil + bicycle wheel rim
          + strong magnets (from old speaker)
Thinking: Spin magnets past copper coil → current flows
Result:   Simple AC generator
Teaches:  Faraday's law of electromagnetic induction
```

#### Drive Belt System
*Transfers turbine rotation to pump or generator*

```
Parts:    Tractor fan belt + two salvaged pulleys
Thinking: Small pulley on turbine, large on generator
Result:   Belt-drive transmission
Teaches:  Mechanical advantage, gear ratios
```

---

### Farming & Soil Tools

#### Clay Pot Drip Irrigation (Surahi Method)
*Ancient Indian drip irrigation — rediscovered*

```
Parts:    Cracked clay pots + river clay + bamboo slivers
Thinking: Seal cracks partially, bury near plant roots,
          water seeps slowly through porous walls
Result:   Pitcher irrigation system
Teaches:  Capillary action, evaporation reduction
Note:     A 4000-year-old Indian technique
```

#### Rope Pump
*Lifts water from pond to field without electricity*

```
Parts:    Old bicycle chain + small clay balls
          + PVC pipe section + wooden handle
Thinking: Clay balls on chain fit inside pipe —
          turning handle pulls water up
Result:   Rope pump (used across rural Asia & Africa)
Teaches:  Positive displacement pumping
```

#### Soil Moisture Probe
*Tells if soil needs water — prevents over-irrigation*

```
Parts:    Two copper wires + old battery terminal
          + salvaged voltmeter needle
Thinking: Wet soil conducts electricity,
          dry soil doesn't — measure resistance
Result:   Basic resistivity moisture sensor
Teaches:  Electrical conductivity of soil
```

---

### Construction Tools

#### Gabion Basket Frame
*Wire mesh basket filled with stones — forms check dam walls*

```
Parts:    Wire mesh (torn fence) + binding wire + pliers
Thinking: Box shape, folded and wired at edges,
          stones fill the basket
Result:   Gabion basket (one dam unit)
Teaches:  Why gabions outperform concrete in seasonal
          streams — flexibility absorbs seasonal shifts
```

#### Plumb Bob & Line
*Ensures walls and structures are perfectly vertical*

```
Parts:    Heavy iron nut + cotton thread (old spool)
Thinking: Gravity always pulls straight down
Result:   Plumb bob
Teaches:  Gravity, vertical alignment in construction
```

#### Stone Splitter
*Splits large rocks for dam construction — no dynamite*

```
Parts:    Iron chisel (old farm tool) + wooden mallet
          + metal wedges (self-made)
Thinking: Follow the rock's natural grain lines
Result:   Stone dressing toolkit
Teaches:  Rock geology, natural fracture planes
```

---

## 6. Construction System

### Build Phases

Every structure follows a satisfying multi-step process:

1. **Survey** — Walk terrain, place marker, confirm slope and soil type
2. **Plan** — Notebook shows a simple engineering diagram (educational)
3. **Source Materials** — Gather stone, sand, clay, timber from the world
4. **Build** — Visible multi-step construction with progress indicators
5. **Test** — Pour water or wait for rain to see if it works
6. **Upgrade** — Improve structures over time as skills and materials improve

### Material Sources

| Material | Source |
|---|---|
| Stone | Quarry sites in hills |
| Sand | Riverbed deposits |
| Clay | Specific soil zones in forest edge |
| Timber | Sustainable forest harvesting |
| Cement | Unlocked via trade in district town |
| Iron mesh | Salvaged or bought from town trader |

### Structures Unlocked by Chapter

| Structure | Chapter | Function |
|---|---|---|
| Earthen bund | Year 1 | Stops topsoil runoff |
| Contour trench | Year 1 | Slows hill slope runoff |
| Nala bund | Year 2 | Small stream check dam |
| Farm pond | Year 2 | On-farm water storage |
| Percolation tank | Year 2 | Groundwater recharge |
| Gabion check dam | Year 2 | Permanent stream dam |
| Cement weir | Year 3 | Major river dam |
| Diversion weir | Year 3 | Redirect river to fields |
| Underground kund | Year 3 | Ancient cistern restoration |
| Pico hydel turbine | Year 4 | Small stream power |
| Micro hydel unit | Year 4 | Dam spillway power |
| Solar-water hybrid pump | Year 4 | Elevated farm irrigation |
| Community water tower | Year 4 | Gravity-fed distribution |
| Main canal | Year 5 | River to farm network |
| Branch canals | Year 5 | Field-level delivery |
| Drip irrigation network | Year 5 | Precise crop watering |
| Agroforestry zones | Year 5 | Tree-based land restoration |

---

## 7. Energy System

### How Hydel Power Works In-Game

```
WATER FLOW → TURBINE WHEEL → SHAFT ROTATION
                                    ↓
                          GENERATOR COIL SPINS
                                    ↓
                          ELECTRICITY PRODUCED
                                    ↓
              ┌─────────────────────┼──────────────────────┐
              ↓                     ↓                      ↓
      IRRIGATION PUMPS       VILLAGE LIGHTS         GRAIN MILL
```

### Turbine Types

| Type | Power Output | Best Placement | Unlocks |
|---|---|---|---|
| Pico turbine | < 5 kW | Small forest streams | Year 4, early |
| Micro turbine | 5–100 kW | Check dam spillways | Year 4, mid |
| Mini turbine | 100–500 kW | Main river weir | Year 4, late |

### Power Grid Design

Players design their own grid:
- Lay cable routes across the map
- Place distribution boxes at junction points
- **Assign power** to priorities: pumps, homes, mill, school
- **Balance** water flow vs. power generation (more flow = more power, but less in irrigation channels)

This is a satisfying resource allocation puzzle with real-world logic.

### Solar-Water Hybrid

In Year 4, solar panels (restored from school roof) combine with hydel output for a hybrid grid — powering pumps even when river flow is low in summer.

---

## 8. Farming System

### Water-to-Crop Progression

As water availability increases, new crop zones unlock:

| Water Level | Crops Available |
|---|---|
| Minimal (borewell recovery) | Drought-resistant millets, green gram |
| Moderate (farm pond) | Jowar, bajra, sunflower, groundnut |
| Good (river flowing) | Rice, vegetables, sugarcane |
| Abundant (full irrigation) | Fruit orchards, spice gardens, native varieties |

### Soil Health Matters

Players must rebuild organic matter before premium crops grow:
- **Composting** — kitchen waste + crop residue
- **Green manure** — grow legumes, turn into soil
- **Agroforestry** — trees reduce evaporation, add organic matter over seasons

### Native Seed Revival

The seed bank (restored in Year 5) contains rare drought-resistant varieties like **Hiranya Jowar** — found only through the companion side quest chain. Native seeds outperform commercial varieties in Hiranyapur's soil conditions.

---

## 9. Companion System

Five companions live in Hiranyapur. Each has expertise, a personal story, and skills to teach Aryan.

### The Companions

| Character | Age | Role | Expertise Unlocked |
|---|---|---|---|
| **Ramabai Tai** | 65 | Retired schoolteacher | Ancient text decoding, historical water knowledge |
| **Suresh** | 42 | Shepherd | Terrain reading, animal behaviour, seasonal patterns |
| **Pinky** | 11 | Curious village child | Hidden object finding, unexplored ruins |
| **Makarand Kaka** | 55 | Farmer | Traditional seeds, soil wisdom, crop knowledge |
| **Devraj** | 38 | Village mechanic | Turbine building, pump repair, power systems |

### Trust System

Companions don't automatically help. Trust is earned through **helping them with their problems first**:

- Each companion has 3 personal quests across the 5 years
- Completing their quests unlocks their skills and co-op building
- Companions remember what Aryan has done — dialogue reflects shared history

### Co-op Building

Once a companion trusts Aryan, they **participate in construction**:
- Devraj helps calibrate turbine blades
- Makarand Kaka handles soil compaction for bund walls
- Suresh scouts dam sites from hilltop vantage points
- Ramabai translates inscriptions on ancient structures
- Pinky spots things from angles adults don't think to look

---

## 10. Guidance System

### Philosophy

> **Every hint makes the player feel smarter — not helped.**

Guidance never says *"Do this."* It always says *"Have you noticed...?"*

### The Five Guidance Voices

#### 1. Aajoba's Notebook
**Triggers:** Player stands near something buildable for 30+ seconds without acting.

The notebook glows softly. Opening it reveals a relevant entry in Aajoba's handwriting — a sketch, a half-finished thought, a memory. Never a direct instruction.

#### 2. Nature Signals
**Triggers:** Player is near a resource or location they haven't discovered.

The environment changes — a bird lands nearby, ants shift direction, grass stirs. No text. No arrow. Just the world behaving meaningfully. Observant players catch it early. Others see it repeated until they investigate.

#### 3. Pinky
**Triggers:** Player has made no progress for 5+ minutes.

Pinky runs up, tugs Aryan's sleeve, and leads toward where progress is possible — talking excitedly the whole way. If ignored, she comes back:

> *"Bhaiya are you coming or not?! The thing is still there, you know. Probably."*

She physically leads. The player follows or doesn't. She never explains what to do with what she found.

#### 4. Makarand Kaka
**Triggers:** Player attempts something in the wrong location or sequence.

He walks by, doesn't stop, talks while passing — tells a story about his father trying something similar, how it went sideways, what he noticed afterwards. He never says Aryan is wrong. The implication is clear.

#### 5. Devraj
**Triggers:** Player is assembling a mechanical/energy component incorrectly.

He squats down, peers at the assembly, picks up the misplaced part, shows how to hold it using hand gestures and everyday analogies:

> *"Think of it like cupping your hand to scoop water. The curved face catches — it doesn't deflect."*

He demonstrates. Aryan tries. Devraj nods.

---

### Hint Escalation

If the player remains stuck, guidance escalates gradually — never jumping to the answer:

| Duration Stuck | Level | What Happens |
|---|---|---|
| 2 minutes | Subtle | Nature signal or notebook glow |
| 4 minutes | Clearer | Companion mentions it more specifically |
| 7 minutes | Direct | Companion shows it with a visual overlay |

Level 3 always ends with: *"You try it now — I think you've got it."* The player still performs the action themselves. Nothing is ever auto-completed.

---

### Contextual Tip System

Small, non-intrusive **handwritten sticky notes** appear at the screen edge — as if Aajoba left them:

- Appear when entering a new zone for the first time
- Appear when picking up a material type for the first time
- Appear after a tool fails
- Appear at the start of each new season
- Disappear after 8 seconds, never block screen, never repeat once dismissed

---

### Seasonal Guidance Letters

At the start of each season, Aajoba's notebook auto-opens to a letter — contextual advice written in his voice about what the season calls for. Warm, practical, personal.

---

### Aryan's "Hmm..." Moments

When Aryan is genuinely puzzled, a soft thought bubble shows his inner voice noticing something:

> *"The sand here is wet even though it hasn't rained in weeks... Water must be moving underground. I wonder if I dug here..."*

Players who missed all other hints get one final internal nudge — and feel like they thought of it themselves.

---

### Difficulty Modes for Guidance

Chosen at game start, changeable anytime (no penalty):

| Mode | Name | Guidance Level |
|---|---|---|
| 📓 Full Notebook | Aajoba wrote everything | Frequent hints, detailed guidance |
| 📓 Half Notebook | Some pages missing | Occasional hints, gaps to fill |
| 📓 Torn Notebook | Most pages lost | Rare hints, mostly self-discovery |

---

## 11. Quest Architecture

### Structure Overview

```
MAIN QUESTS (48 + finale)
    ↓
COMPANION QUESTS (15) — personal stories, skill unlocks
    ↓
SCAVENGE EXPEDITIONS (20) — rare parts, new zones
    ↓
MYSTERY TRAILS (8) — ancient civilization, lore
    ↓
TOTAL: 91+ quests
```

### Main Quest Summary by Year

#### Year 1 — Dead Land (8 quests)

| Code | Quest | Key Unlock |
|---|---|---|
| M1.1 | Explore Aajoba's farm, read first notebook | Movement, examine |
| M1.2 | Find A-frame level parts, craft it | Contour mapping |
| M1.3 | Map the watershed — trace rainfall paths | Full zone map |
| M1.4 | Build first earthen bund on the farm | Monsoon test |
| M1.5 | Survive first monsoon — see what holds | Repair system |
| M1.6 | Meet all five companions | Companion system |
| M1.7 | Find collapsed kund in Gadling Forest | Kund building |
| M1.8 | Restore the kund, collect first stored water | Year 1 complete |

#### Year 2 — First Water (10 quests)

| Code | Quest | Key Unlock |
|---|---|---|
| M2.1 | Find 3 nala sites for check dams | Dam placement |
| M2.2 | Scavenge gabion wire from collapsed fence | Gabion crafting |
| M2.3 | Build first gabion check dam | Stream pooling |
| M2.4 | Craft water level staff, measure rise | Monitoring |
| M2.5 | Pinky leads to farm pond site | Excavation |
| M2.6 | Excavate and clay-line farm pond | Water storage |
| M2.7 | Plant first crop using pond water | Farming |
| M2.8 | Neighbouring borewell shows water rising | Ripple effect |
| M2.9 | Makarand Kaka joins the effort | Co-op building |
| M2.10 | Second monsoon — 3x more water retained | Year 2 complete |

#### Year 3 — The River Wakes (12 quests)

| Code | Quest | Key Unlock |
|---|---|---|
| M3.1 | Find Aajoba's torn river survey map | River zone fully opens |
| M3.2 | Locate all 12 ancient dam sites | River dam chain |
| M3.3 | Build Dam 1 — small nala bund | Water pools 1km |
| M3.4 | Build Dams 2–4 (chain mechanics) | Cascade system |
| M3.5 | Flash flood — Dam 3 partially fails | Repair mechanic |
| M3.6 | Rebuild Dam 3 with spillway | Spillway design |
| M3.7 | Build Dams 5–8 with improved design | River holds 3 months |
| M3.8 | Fish return — Suresh observes | Ecosystem signal |
| M3.9 | Build Dams 9–12 — complete the chain | Hiranya flows year-round |
| M3.10 | Discover underwater ruins at Dam 11 | Ancient lore |
| M3.11 | Ramabai decodes ruins — irrigation map | Hidden canal routes |
| M3.12 | Third monsoon — river holds after rains | Year 3 complete |

#### Year 4 — Power and Expansion (10 quests)

| Code | Quest | Key Unlock |
|---|---|---|
| M4.1 | Discover old grain mill — turbine site | Hydel zone |
| M4.2 | Scavenge turbine parts across 3 locations | Part hunting |
| M4.3 | Craft prototype pico turbine | First electricity |
| M4.4 | Wire prototype to LED in Aajoba's house | Emotional milestone |
| M4.5 | Upgrade to micro turbine at Dam 6 | Village power |
| M4.6 | Design power grid — assign to 3 uses | Resource management |
| M4.7 | Build solar-water hybrid pump | Upper farm access |
| M4.8 | Upper farmlands irrigated for first time | New farming zone |
| M4.9 | Restore grain mill on turbine power | Mill running again |
| M4.10 | Fourth monsoon — power holds through rains | Year 4 complete |

#### Year 5 — The Green Return (8 quests + finale)

| Code | Quest | Key Unlock |
|---|---|---|
| M5.1 | Design full canal network from river | Canal system |
| M5.2 | Build main canal + 3 branch canals | Full irrigation |
| M5.3 | Install drip irrigation across all farms | Efficiency system |
| M5.4 | Plant agroforestry zones on all hillslopes | Forest restoration |
| M5.5 | Restore seed bank with native varieties | Full crop diversity |
| M5.6 | Final monsoon — entire watershed performs | Ultimate water test |
| M5.7 | Find Aajoba's final notebook page | Emotional climax |
| M5.8 | Complete Aajoba's pilot channel | **FINALE** |

---

## 12. Side Quests — Companion Quests

Each companion has 3 personal quests unlocked across Years 1–5.

---

### Ramabai Tai's Quests

**SQ-R1: The Lost Textbook** *(Year 1)*
Ramabai's old engineering textbook was buried when the schoolroom roof collapsed. It contains diagrams of ancient Indian water systems. Excavate the collapsed room, find the waterproof tin box.
**Reward:** Ancient tank irrigation skill unlocked. **Rare Part:** Copper measuring instruments from old science kit.

**SQ-R2: The Stone Inscription** *(Year 2)*
Ramabai notices carved markings on a boulder near Dam 3 — an ancient water measurement inscription. Clear vegetation, photograph it, wait 3 days for Ramabai to decode it.
**Reward:** Ancient measurement unit reveals original river flow rate — perfectly sizes Dams 9–12. **Rare Part:** Iron chisel set used by ancient stone masons, still sharp.

**SQ-R3: The Night School** *(Year 4)*
Ramabai wants to start informal evening classes using the restoration as curriculum. Build a small outdoor classroom near the river, install a solar light, create demonstration models.
**Reward:** Children begin spotting resources Aryan missed — unlocks "Young Eyes" hint system. **Rare Part:** Old school projector lens — repurposed as solar concentrator.

---

### Suresh's Quests

**SQ-S1: The Shepherd's Map** *(Year 1)*
Follow Suresh on a full-day walk across all zones. He points out seasonal springs, animal paths that trace underground water, spots where grass stays green through drought.
**Reward:** 5 hidden locations revealed on map — springs, ancient tanks, prime dam sites. **Rare Part:** Colonial-era iron survey stakes, perfect for foundation marking.

**SQ-S2: The Dying Grassland** *(Year 2)*
Suresh's grazing land is turning to scrub. Build 3 percolation pits in the grassland and plant native grass seeds. Wait one season.
**Reward:** Grassland restored. Suresh gives Aryan an animal behaviour almanac — originally Aajoba's gift to him. **Rare Part:** Vintage brass compass in an old stone shepherd's hut.

**SQ-S3: The Rain Prediction** *(Year 3)*
Suresh can predict rain 3 days out — from wind direction, ant behaviour, certain bird calls. Spend 7 in-game days documenting his methods before monsoon.
**Reward:** "Weather Reading" skill — game gives 3-day weather forecast via nature signals instead of UI widget. **Rare Part:** Old barometer from ruined post office.

---

### Pinky's Quests

**SQ-P1: The Secret Tunnel** *(Year 1)*
Pinky insists there's a tunnel under the old temple that "makes water sounds." Nobody believes her. Follow her at night — find an ancient underground aqueduct, still partially functional, just blocked with silt.
**Reward:** Aqueduct cleared = hidden water channel connecting hilltop spring to village. **Rare Part:** Ancient bronze water valve — still functional, fits modern pipe.

**SQ-P2: The Broken Windmill** *(Year 2)*
Pinky calls the rusted hilltop windmill "the sleeping giant." It pumped water to upper farms 20 years ago. Climb to it, assess damage, salvage working parts, repair or repurpose.
**Reward:** Wind pump restored — upper farm gets water without electricity cost. **Rare Parts:** High-quality ball bearings and steel shaft — used in better turbine design.

**SQ-P3: Pinky's Experiment** *(Year 4)*
Pinky wants to build her own mini check dam across the stream behind school. She has a design. She just needs help. Guide her through it — but *she* makes all the decisions. Aryan provides materials and advice only.
**Reward:** Pinky's dam works. She becomes junior engineer — unlocks "Pinky's Finds" discoveries. **Rare Part:** Excavation reveals an ancient seed storage pot — rare native crop varieties inside.

---

### Makarand Kaka's Quests

**SQ-M1: The Dying Mango Grove** *(Year 1)*
Makarand's 100-year-old family mango grove — 60 trees — is dying from root drought. One more dry season and they're gone. Build clay pot drip irrigation for the grove before summer ends.
**Reward:** Grove saved — Makarand fully commits to restoration. **Rare Part:** Pre-independence copper irrigation pipes buried under grove.

**SQ-M2: The Forgotten Crop** *(Year 3)*
Makarand's grandmother grew "Hiranya Jowar" — a drought-resistant, high-yield millet variety not seen in 40 years. Follow clues across 3 neighbouring villages, find the last surviving seeds with an elderly farmer in Wadvali.
**Reward:** Hiranya Jowar unlocked — best drought-resistant crop, becomes Hiranyapur's signature variety. **Rare Part:** Traditional humidity-controlled seed storage tin — improves all seed bank storage.

**SQ-M3: The Soil Festival** *(Year 5)*
Makarand wants to revive the old "Mati Puja" — a soil celebration that marked the first rains. Abandoned when the drought started. Restore the festival ground, build a demonstration water garden, help organise the celebration.
**Reward:** Village-wide morale boost — all companions receive skill upgrades. **Rare Part:** Ancient stone water feature uncovered during excavation — teaches hydraulic principles.

---

### Devraj's Quests

**SQ-D1: The Engine Graveyard** *(Year 2)*
5km away, behind an abandoned sugar factory, lies a field of old diesel engines, pumps, and generators rusting since the factory closed 15 years ago. Reach it, identify salvageable components, carry back in multiple trips.
**Reward:** Workshop zone unlocked at Devraj's shed — higher-quality tool crafting. **Rare Parts:** Stainless impeller blades, copper wound motor coils, rubber seals, ball bearings, hydraulic pressure gauge.

**SQ-D2: The Solar Puzzle** *(Year 3)*
Six solar panels were installed on the school roof 8 years ago under a government scheme. They worked for 2 years then stopped. Devraj suspects the charge controller failed. Diagnose the system, scavenge replacement parts, rewire.
**Reward:** School gets solar power — solar + hydel hybrid system unlocked. **Rare Part:** Intact MPPT charge controller behind a loose panel.

**SQ-D3: The Master Turbine** *(Year 4)*
Devraj has been designing a proper cross-flow turbine for 3 years. He needs one part that doesn't exist in the village: a precision-machined shaft. Journey to the district town, find the machine shop, commission the shaft — earned by selling surplus crops or selling power from existing turbines.
**Reward:** Master Turbine built at Dam 6 — full village power achieved. Devraj's lifelong project complete. **Rare Part:** Technical engineering manuals from the machine shop owner — unlocks advanced notebook entries.

---

## 13. Side Quests — Scavenge Expeditions

Twenty standalone missions to find rare parts in challenging terrain. Optional but rewarding — better parts mean better builds and more efficient systems.

### Expedition Zones

| Zone | Difficulty | Best Finds |
|---|---|---|
| 🏚️ Abandoned Sugar Factory | ⭐⭐⭐ | Turbine & pump upgrades |
| 🚂 Old Railway Depot | ⭐⭐⭐⭐ | Generator upgrades |
| 🏛️ Colonial Inspection Bungalow | ⭐⭐ | Precision instruments |
| 🌲 Deep Forest Ruins | ⭐⭐⭐ | Ancient irrigation blueprints |
| ⛏️ Abandoned Quarry | ⭐⭐ | Stone cutting tools |
| 🌊 Flooded Village (underwater) | ⭐⭐⭐⭐⭐ | Aajoba's master field kit |

### Sample Expedition — The Railway Depot

**Unlocks:** Year 2, after Dam 2 is built  
**Trigger:** Suresh mentions copper wire glinting from an old shed during hill walks

**Journey:** 3km trek through forest. Rope-cross a small gorge — craft rope from forest vines first.

**Challenge:** Depot roof partially collapsed. Weight limit zones. Plan route carefully or sections give way.

**Finds:**
- Copper transformer windings → better generator
- Steel cable → stronger dam anchor lines
- Cast iron pulley set → better rope pump
- Old surveyor's theodolite → precision mapping
- Railway schedule board with Aajoba's name — he once worked here

**Carry Limit:** Aryan can only carry so much per trip. Choose now, return for the rest.

---

## 14. Side Quests — Mystery Trails

Eight quests uncovering a 1000-year-old water civilisation beneath Hiranyapur.

| Code | Quest | What Is Found | Unlock |
|---|---|---|---|
| MT-1 | The Carved Stone | Ancient measurement inscription at Dam 3 | Measurement system |
| MT-2 | The Underground Aqueduct | Pinky's tunnel leads to buried channel | Sub-surface water routing |
| MT-3 | The Temple Tank | Hidden cistern under temple courtyard | Large kund construction |
| MT-4 | The Stone Pipe Network | Buried ceramic pipes connecting old city | Gravity-fed distribution |
| MT-5 | The Water Court | Ancient civic water management structure | Community water budgeting |
| MT-6 | The Ancient Water Wheel | 11th century grain mill turbine — partially intact | Superior turbine blueprint |
| MT-7 | The Flood Control Channel | Ancient emergency overflow system | Flood gate construction |
| MT-8 | The Lake Gateway | How Saraswati Sarovar was built and why it was sealed | The finale sequence |

---

## 15. Progression & Pacing

### Skill Tree

All skills unlock through *doing* — not random XP grinding.

```
                   ARYAN'S SKILLS
                         |
        ┌────────────────┼────────────────┐
        ↓                ↓                ↓
   WATER              ENERGY           FARMING
 ENGINEERING          SYSTEMS          SCIENCE
        |                |                |
  Check Dams        Pico Hydel       Native Seeds
  Canal Design      Micro Turbine    Soil Reading
  Groundwater       Power Grid       Agroforestry
  Mapping           Solar Hybrid     Composting
  Flood Gates       Water Pumps      Crop Rotation
  Spillway Design   Belt Drive       Seed Storage
```

### Milestone Crafting Moments

These are emotionally significant build events tied to story:

| Milestone | What Aryan Crafts | The Feeling |
|---|---|---|
| First water measurement | Flow meter from tin can | *"I can actually read this river"* |
| First power from water | Fan blade turbine lights an LED | *"The river made that light"* |
| First drip system | Clay pot irrigation in dry soil | *"4000 years ago someone figured this out"* |
| Finishing Aajoba's generator | Copper coil + bicycle wheel | *"His unfinished sketch — I finished it"* |
| Final turbine at Dam 6 | Complete micro hydel unit | *"Everything I scavenged. Everything I learned."* |

---

## 16. Seasonal System

**1 real hour = 1 in-game week. 1 in-game year = 4 real hours.**

| Season | In-Game Focus | Gameplay Feel |
|---|---|---|
| ☀️ Summer | Explore, excavate, build in dry riverbeds | Expansive, productive |
| 🌧️ Monsoon | Test everything — see what holds, what fails | Tense, exciting |
| 🍂 Post-Monsoon | Harvest water, plant crops, measure groundwater | Rewarding, peaceful |
| ❄️ Winter | Farm peak season, plan next builds, explore ruins | Calm, creative |

The monsoon is the **ultimate test** — every structure either performs or reveals a flaw to fix next cycle.

---

## 17. Anti-Boredom Systems

### No Two Seasons Feel the Same
Each season shifts which activities are most meaningful. No season repeats exactly — year-on-year the world has changed enough that the same season feels different.

### World Keeps Changing
Every 2–3 in-game weeks, something new appears without announcement:
- A bird species returns
- A dry well shows moisture
- A new crack appears in a dam after heavy rain
- Pinky finds something strange in the ruins
- Makarand Kaka's mood changes with his crop

### Companion Stories Evolve
Companions react to the world's transformation. Their dialogue changes seasonally and with each major milestone. They remember what Aryan has done. Example:

> *Makarand Kaka, standing at the Hiranya riverbank in Year 3:*
> "You know, I used to bring my children here to swim. Then it dried up. My youngest never saw this river with water. She's 19 now. I'm going to call her."

### Session-Length Satisfaction
Every 1–2 hour play session contains:
- At least one main quest milestone within reach
- One companion quest actively progressing
- One scavenge expedition available
- One mystery clue discovered or advanced
- One visible world change from previous work

Players never run out of things to do. Players are never overwhelmed.

---

## 18. Educational DNA

The game teaches — without ever feeling like it is teaching.

| Real Concept | How It Appears In Game |
|---|---|
| Watershed hydrology | Tracing water from hilltop to river |
| Check dam mechanics | Building, testing, watching water pool |
| Groundwater recharge | Borewell levels rising near percolation tanks |
| Micro hydel physics | Water head × flow rate = power output |
| Drip irrigation efficiency | Less water, more crop area covered |
| Soil water retention | Clay vs sandy soil in rain |
| Agroforestry benefits | Trees reducing evaporation, adding organic matter |
| Electromagnetic induction | Generator coil + magnets = current |
| Mechanical advantage | Belt drives, gear ratios on turbine shaft |
| Capillary action | Clay pot irrigation seeping to roots |
| Traditional ecological knowledge | Aajoba's notebook + companion wisdom |
| Community water governance | Panchayat water budgeting mechanic |

### Real Techniques Featured

All of the following are real, documented techniques used in India:

- A-frame level for contour mapping (used in watershed NGO work across Maharashtra)
- Surahi/clay pot irrigation (4000-year-old Indian technique)
- Gabion check dams (used extensively in the Western Ghats)
- Rope pumps (used across rural Asia)
- Pico hydel turbines (deployed in hill villages of Uttarakhand and Northeast India)
- Phad irrigation system (traditional Maharashtra canal irrigation)
- Johads (traditional Rajasthani percolation ponds)

---

## 19. Visual & Audio Design

### Art Style

**Hand-painted watercolour landscapes** — an aesthetic rooted in Indian miniature tradition, evolving through the game:

- Year 1: Muted ochres, dry browns, cracked textures
- Year 2: First greens at water sources, contrast with dry land
- Year 3: River corridor lush, surroundings still dry
- Year 4: Warm golden light in evenings as village is lit
- Year 5: Full saturation — deep greens, bright blue river, golden crops

The world's colour saturation is a **real-time progress indicator.** No HUD required.

### Sound Design

| Layer | Description |
|---|---|
| Ambient | Wind, cracked earth, distant crows (Year 1) → frogs, running water, birds (Year 5) |
| Music | Folk-rooted score — bansuri, tabla, Carnatic drone, sarangi |
| Seasonal | Monsoon rain builds from distance, peaks, recedes — full surround audio |
| Milestone | Each dam completion has a signature water sound unique to that structure |
| Village | Village soundscape grows richer each year — more voices, children playing, mill running |

### No Combat Audio
No weapon sounds, no aggression sounds, no tension stingers. The audio is entirely warm, curious, and alive.

---

## 20. Difficulty & Accessibility

### Guidance Difficulty (Aajoba's Patience)

| Setting | Description |
|---|---|
| Full Notebook | Frequent hints, detailed guidance. *"For those who love the story."* |
| Half Notebook | Occasional hints, some gaps to fill. *"The balanced experience."* |
| Torn Notebook | Rare hints, mostly self-discovery. *"For real field engineers."* |

Changeable at any time from the pause menu. No penalty. No shame.

### Time Flow Controls

Players can adjust in-game time speed:
- Slow (1 real minute = 1 in-game hour) — for deep immersion
- Normal (1 real hour = 1 in-game week) — recommended
- Fast (1 real hour = 1 in-game month) — for those focused on building

### Accessibility Features

- Colourblind mode for soil type indicators
- Text size scaling
- Subtitle system for all companion dialogue
- Reduced motion option for animations
- Controller, keyboard, and touchscreen support

---

## Appendix A — Core Design Principles

1. **Failure is a lesson, never a punishment.** Broken dams teach spillway design. Wrong soil teaches permeability. The game rewards persistence.

2. **The world is the UI.** Colour, sound, animal behaviour, and companion dialogue communicate progress — not numbers or meters.

3. **Ancient and modern are equals.** A 4000-year-old clay pot irrigation technique is as valid as a micro turbine. The game never privileges one over the other.

4. **Every hour of play leaves a mark.** Built something — visible permanently. Explored somewhere — notebook entry added. Helped a companion — they remember.

5. **Nothing is filler. Everything matters.** Every scavenge item has a use. Every NPC conversation contains a clue. Every season changes what's possible.

6. **Aryan is curious, not heroic.** He doesn't save the village. He learns from it, from Aajoba, and from the land — and the village saves itself.

---

## Appendix B — The Golden Rules

> Every hint makes the player feel smarter — not helped.

> No two sessions feel identical.

> The land's transformation is always the most satisfying reward.

> Aajoba finished nothing. Aryan finishes everything.

---

*Document Version 1.0 — Mitti aur Megh Game Design Document*  
*All water engineering techniques referenced are real, documented, and practised in India.*
