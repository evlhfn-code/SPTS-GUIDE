# Part VII — World and Locations

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

The launch notes promise **"a remastered city with a day and night cycle"**, and the store page
says **"The world has expanded"**. At first you can reach only a small part of the map. Water Run,
Teleport and especially **Fly** open the rest, "including the clouds and space". [S01, S10, S19]

> [!IMPORTANT]
> **There is no official map**, and no source gives coordinates. The
> [3D world map](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/map.html) traces the layout from the wiki's two map screenshots and from stills of
> gameplay videos ([which pictures](../research/map-layout.md)); the diagrams below show
> **relationships** (what is near, above or past what) from written descriptions. None of them is
> **to scale**, and exact positions are still an open question
> ([D3](../research/unresolved-questions.md)).

**In this chapter**

1. [World structure](#1-world-structure)
2. [Schematic maps](#2-schematic-maps)
3. [Region A — City Island (spawn)](#3-region-a--city-island-spawn)
4. [Region B — The sea and its islands](#4-region-b--the-sea-and-its-islands)
5. [Region C — The sky](#5-region-c--the-sky)
6. [Places outside the main map](#6-places-outside-the-main-map)
7. [Getting around](#7-getting-around)
8. [Where to be at each stage](#8-where-to-be-at-each-stage)
9. [Danger map: PvP and AFK safety](#9-danger-map-pvp-and-afk-safety)
10. [Secrets and lesser-known places](#10-secrets-and-lesser-known-places)
11. [World-related patch history](#11-world-related-patch-history)

---

## 1. World structure

The map has **three layers**:

| Layer | Contents | Needs |
|---|---|---|
| **City Island** (spawn), and the **second island** over the bridge | Safe Zone, Sath, the Rock, City Port, Gym, shops, leaderboards, the DST entrance, the Tier 1 gang; across the bridge, a harbour and the Tier 2 gang | Nothing — walk |
| **The sea** | Iceberg, Tornado, Volcano, gang islands, NPC Island | **Water Run** (Tier 6) or **Fly** (Tier 9) |
| **The sky** | Crystal, Sky Hideout, Floating Zen Temple, the three God Stars, Crescent Moon | **Fly** (Tier 9) |

Every location card below uses these fields: **look** (how to recognise it), **how to reach**,
**requirement**, **training**, **NPCs/enemies**, **notes**, **stage**, and a confidence label.

---

## 2. Schematic maps

**Interactive 3D map:** [open the world map](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/map.html). Look straight down, tilt and turn it like an
online map, or drop into a street view at spots around the world. Each place says how sure its
position is and which pictures it comes from. Type a name, or what you want to train, into
*Find a place*; every control also works from the keyboard (press **?** on the map for the
keys), and *Pause motion* stops everything that moves by itself. In the HTML edition, the pin
after each place in the tables below opens it on the map.

![Schematic world map (not to scale)](../assets/maps/world-schematic.svg)

*Figure 7.1 — Side view of the world by height, drawn from the descriptions in this chapter and the
screenshots behind the 3D map. Not to scale; the left-to-right order is partly arbitrary.*

```mermaid
flowchart BT
  subgraph CITY["City Island and the second island · walk"]
    direction LR
    SAFE["Safe Zone<br/>(spawn)"] --- SATH["Sath"] --- ROCK["The Rock<br/>FS x10"] ~~~ PORT["City Port<br/>Ice Bath x5 · Fire Bath x10"] ~~~ GYM["Gym<br/>AFK MS / JF"]
    SHOP["Exclusive Shop"] --- PARK["Park<br/>Shard Collector"] ~~~ DM["Diamond Motor<br/>T1 Bully"] ~~~ CS["Construction Site · T2 Gangster<br/>second island, over the bridge"] ~~~ DST["DST entrance<br/>BT x2,000 → x800,000"]
  end
  subgraph SEA["Sea · Water Run (T6) or Fly (T9)"]
    direction LR
    ICE["Iceberg<br/>BT x20"] ~~~ STORM["Storm Island<br/>T4 Scarface"] --- TOR["Tornado<br/>BT x50"] -->|"past the Tornado"| RUNIC["Old Runic<br/>T5 The Bolt"]
    CAMP["Campfire · T3 Crusher<br/>just past the city"] ~~~ VOL["Volcano · BT x100<br/>T9 Champion · T10 Overlord"] ~~~ FAI["Fire and Ice<br/>T7 Rogue · T8 Slayer"] ~~~ NPCI["NPC Island<br/>role unknown"]
  end
  subgraph SKY["Sky · Fly (T9)"]
    direction LR
    CRY["Crystal · FS x100<br/>cloud above the Tornado"] ~~~ BGS["Blue God Star · FS x2,000<br/>Zen Temple height, map corner"] ~~~ GGS["Green God Star · FS x40,000<br/>high above the Iceberg"] ~~~ RGS["Red God Star · FS x800,000<br/>highest point, above the centre"]
    SKYH["Sky Hideout<br/>T6 Primal"] ~~~ ZEN["Floating Zen Temple<br/>10 PP spots"] -.- MOON["Crescent Moon · PP x400Qa<br/>behind and above the<br/>temple's Spirit Gate"]
  end
  CITY -->|"Water Run or Fly"| SEA -->|"Fly"| SKY
```

*Figure 7.2 — Relationship map, from the city (bottom) up to the sky (top). Solid lines join
places that are next to each other; the arrow means "past"; the dotted line joins the Zen Temple
to the Crescent Moon behind and above it. Where a place sits relative to another layer is written
in its box. Not to scale. Static image: [world-layers.svg](../assets/diagrams/world-layers.svg).*

### Landmarks seen in screenshots

These have no training or gangs of their own, but they help you find your way. Each was seen in
several recordings and on the wiki's map screenshots; "S30 #n" is a video in
[sources-video.md](../research/sources-video.md).

| Landmark | What it looks like | Where | Seen in | Conf. |
|---|---|---|---|---|
| **Suspension bridge** | A long road bridge with two stone towers and hanging cables | From the city across the water to the second island | Wiki tier map [S17, S19]; S30 #1, #48, #56, #57, #64 | C |
| **Second island** | A harbour with cranes, piers and warehouses, a road loop, and the black steel frame of the Construction Site | At the far end of the bridge; the Campfire islet lies just past it | Wiki tier map [S17, S19]; S30 #1, #48, #55, #56, #75 | C |
| **Sandbank** | A huge, flat stretch of sand far out in the sea | The Volcano stands at its near edge; Fire and Ice sits at the end farthest from the Tornado | Wiki tier map [S17, S19]; S30 #54, #57 | C |
| **Sea edge** | Seen from high up, the sea is a big square with straight edges | The city sits near one corner | S30 #59, #75 | C |

---

## 3. Region A — City Island (spawn)

The remastered city with a day/night cycle. You spawn on the **starter street**, the only
**Safe Zone**. [S10, S19]

| Location | Look | How to reach | Req. | Training | NPCs / enemies | Notes | Stage | Conf. |
|---|---|---|---|---|---|---|---|---|
| **Safe Zone** | The starter street at spawn | Spawn | — | None that pays tokens | — | Nobody can hurt you. **No tokens, alive time or Squad Points** accrue here; the game tells you when they are paused (1.21). | All | C |
| **Sath's spot** | By the big rock at the water, next to the Safe Zone | Walk | — | — | **Sath** | All 60 main quests. Force field while talking. | All | C |
| **The Rock** | Big white boulder in the park next to spawn | Walk | Main Quest **Tier 3** | **FS x10** (punch it or stand on it) | — | The only FS area before Fly; a **PvP hotspot**. | Beginner–Early | C |
| **City Port** | Long brick warehouse with garage doors and a central staircase — the "secret training port" | Walk; shown during early quests | — | **Ice Bath BT x5** (100), **Fire Bath BT x10** (10K) | — | First BT areas; pays from 1/20 of the requirement. | Early | C |
| **Gym** | Grey building with a **"GYM"** sign (rebuilt 1.16) | Walk | — | **AFK MS treadmills**, **AFK JP trampolines** (x1, plus your weight) | — | Safe-ish AFK spot for MS/JF. | Early–Developing | C |
| **Exclusive Shop** | Brick building with a big **green-lit window** | Walk; across the street from the park | — | — | **Shop Keeper** | Shop-only armor and presence auras for Shards or Robux. | Mid+ | C |
| **City park** | Trees in the middle of the city | Walk | — | — | **Shard Collector** | Mystery Merchant packs (Shards → Wings, Presence). | Mid+ | C |
| **Diamond Motor** | Car-dealer landmark on the city island | Walk | — | — | **Tier 1 Bully** gang (10 per group) | Main Quest Tier 15 kills. Rec. 65M TP; Soul Attack 50M PP. | Mid | C (loc.) / R (numbers) |
| **Construction Site** | Black steel building frame on the **second island**, at the end of the bridge; the wiki's tier map labels Tier 2 there, and the gang's sign stands among black beams [S17, S30 #56, #57] | Walk over the bridge | — | — | **Tier 2 Gangster** gang (8) | Rec. 12B TP; Soul Attack 40B PP. | Late | C (loc.) / R (numbers) |
| **Devil's Secret Training Area (DST)** — entrance | A **house with a small fence**; **green door** under a wooden porch with a lamp, in a brick wall. One fan site places the door **behind the global leaderboards at spawn** (single source, R) | Walk/fly to the door | — (areas have requirements) | **Hell Fire Pit x2,000** (1B), **Green Acid x40,000** (100B), **Red Acid x800,000** (10T) | — | The 1.06 patch mentions "lava, acid and green fire pools **in town**" — most likely these pools, which would put the DST on the city island (D). | Mid–Late | C (pools) / R (entrance) |
| **Leaderboards** | Five boards in town (redesigned 1.16). In recordings they stand around a statue and a fountain on a plaza by the water, facing the Tornado and the Volcano (C) [S30 #47, #50, #82] | Walk | — | — | — | What each board ranks is **U** (E4). Signs switch to scientific numbers if you choose that setting. | All | T1-mirror |

### City Port in detail

| Pool | Pays from (1/20) | Requirement | Safe AFK (approx.) | Mult. |
|---|---|---|---|---|
| Ice Bath | 5 BT | 100 BT | ~400 BT | x5 |
| Fire Bath ("Fire Pit") | 500 BT | 10K BT | ~40K BT | x10 |

### DST in detail

| Pool | Pays from (1/20) | Requirement | Safe AFK (approx.) | Mult. |
|---|---|---|---|---|
| Hell Fire Pit | 50M | 1B | ~4B | x2,000 |
| Green Acid Pool | 5B | 100B | ~300B | x40,000 |
| Red Acid Pool | 500B | 10T | ~23T–40T (less with Max-HP armor) | x800,000 |

AFK-safe values are approximate community measurements (R); armor lowers them. See
[Chapter 3 §3](03-training-encyclopedia.md#3-body-toughness-methods). [S12]

---

## 4. Region B — The sea and its islands

Reachable by **Water Run** (Tier 6) before Fly; Fly (Tier 9) makes it quick. [S14]

| Location | Look | How to reach | Req. | Training | Enemies | Notes | Stage | Conf. |
|---|---|---|---|---|---|---|---|---|
| **Campfire** | Small island **just past the city** | Water Run / Fly | — | — | **Tier 3 Crusher** (6) | Rec. 1.03T TP; Soul Attack 300B PP. | Late | R |
| **Iceberg** | Pointed iceberg in the sea; **opening at the bottom** | Water Run / Fly | — | **BT x20** (100K; from 5K) | — | The Green God Star floats high above it. | Developing | C |
| **Tornado** | Huge tornado on a **tall rock pillar** under a dark cloud | Water Run / Fly | — | **BT x50** (1M; from 50K) | — | The **Crystal** sits on the cloud above. | Developing | C |
| **Storm Island** | Small island **near the Tornado** | Water Run / Fly | — | — | **Tier 4 Scarface** (5) | Rec. 7.8T TP; Soul Attack 8T PP. | Late | R |
| **Old Runic** | Island **past the Tornado** | Water Run / Fly | — | — | **Tier 5 The Bolt** (5) | Rec. 420T TP; Soul Attack 500T PP. | Advanced | R |
| **Volcano** | Dark volcano with red lava; enter through a **gap in the rocks** | Water Run / Fly | — | **BT x100** (10M; from 500K) | **Tier 9 Champion** (2), **Tier 10 Overlord** (2) "at the Volcano", inside it through a hole in its side (R, S16) — their zone sign reads **"Volcano Cave"** (R) | Champion rec. 60Sx TP; Overlord rec. 204Sp TP. | Mid (BT) / Endgame (gangs) | C (BT) / R (gangs) |
| **Fire and Ice** | Camp at the **edge of the sandbank**: a fire side and an ice side | Fly | — | — | **Tier 7 Rogue** (4), **Tier 8 Slayer** (3). Recordings show the Rogue sign on the snowy side and the Slayer sign by the red trees (R, open question D6) [S30 #2, #76] | Main Quest Tier 28 Rogue kills. Rogue Soul Attack 100Qi PP. | Endgame | C |
| **NPC Island** | Snowy island (matte snow since 1.18); trees you can fly through (1.16) | Fly (probably) | — | — | U | Named only in patch notes; role **U** (D2). | — | T1-mirror |
| **Monster islands** | "Coral Harbour, Stormwatch, Sunspire, Blighted Grove" (1.04) | — | — | — | Gangs | Which name belongs to which gang landmark is **U** (D1). A Tier 6 monster "no longer falls off its island" (1.21). | — | T1-mirror |

---

## 5. Region C — The sky

Everything here needs **Fly** (Tier 9). Fog thins as you climb (1.05), so the sky is easier to
navigate than the ground suggests. [S10]

| Location | Look / position | Req. | Training | Enemies | Notes | Stage | Conf. |
|---|---|---|---|---|---|---|---|
| **Crystal** | Glowing blue crystal on the cloud **above the Tornado** | None (only Fly) | **FS x100** | — | The FS area from Tier 10 to 1B FS. | Developing–Mid | C |
| **Sky Hideout** | A cloud **high in the sky** | — | — | **Tier 6 Primal** (5) | Rec. 41.5Qa TP; Soul Attack 15Qa PP. | Advanced | R |
| **Floating Zen Temple** | Tall floating island: trees, **red gate**, **red bridge**, **waterfall** | 1M PP for the first spot | **10 PP spots**, x100 → x400Qa | — | See the spot list below. | Developing → Endgame | C |
| **Blue God Star** | About as high as the Zen Temple, in a **map corner**; sky-coloured by day, **glows blue at night** | **1B FS** | **FS x2,000** | — | Hitting it below 1B costs HP and gives nothing. | Mid | C |
| **Green God Star** | High **above the Iceberg**; has **rings** | **100B FS** | **FS x40,000** | — | — | Late | C |
| **Red God Star** | **Highest point** of the map, above the centre; big enough to **walk on** | **10T FS** | **FS x800,000** | — | Replaced by dumbbells from 250T FS (Weight I = 43.75× this star). | Late | C |
| **Crescent Moon** | **Behind and above the Spirit Gate** | **15Oc PP** | **PP x400Qa** | — | Location seen (Stage 1); gain not yet tested. | Endgame | P |

### Floating Zen Temple — spot by spot

| # | Spot | Where on the temple | Req. PP | Mult. | Conf. |
|---|---|---|---|---|---|
| 1 | First Lawn | Right of the waterfall | 1M | x100 | C |
| 2 | Second Lawn | Left of the waterfall | 1B | x10,000 | C |
| 3 | The Bridge | Red bridge above the waterfall | 1T | x1,000,000 | C |
| 4 | Waterfall | In the glowing waterfall ("Require : 1Qa+ Psychic Power" sign) | 1Qa | x100M | C |
| 5 | Spirit Lantern | Right of the bridge | 100Qa | x2B | C |
| 6 | Yin Yang Lawn | Left of the bridge | 10Qi | x40B | C |
| 7 | Life Tree | Above the Spirit Lantern (golden leaves) | 1Sx | x800B | C |
| 8 | Mind Moai | Above the Yin Yang Lawn (purple-glowing stone head) | 250Sx | x60T | C |
| 9 | Spirit Gate | Red gate at the top | 60Sp | x5Qa | R |
| 10 | Crescent Moon | Behind and above the Spirit Gate | 15Oc | x400Qa | P |

Below a spot's requirement you take damage and gain nothing. The 100Qa, 10Qi, 1Sx and 250Sx
zones cover their whole grass platform since 1.08. [S12, S10]

---

## 6. Places outside the main map

| Place | What it is | How to get there |
|---|---|---|
| **💥SPTS Classic** (place 117251918330975) | The old game, preserved as a separate place in the same experience | **SPTS CLASSIC** button at the top of the screen |
| [Test] Place (5399172760) | Developer test place | Not public content |
| Private servers | **Do not exist** in the new game (`createVipServersAllowed: false`) | — |

Sources: S01, S02.

---

## 7. Getting around

| Tool | Unlock | What it does for travel |
|---|---|---|
| Walk/Run | Start | Speed from **Movement Speed** (capped) |
| **Water Run** | Tier 6 | Run across the sea → Iceberg, Tornado, Volcano, gang islands |
| **Teleport** | Tier 8 | Short hop where you look; **longer with more MS**, **shorter with weights** (R) |
| **Fly** | Tier 9 | Everything; speed from **Jump Force** (capped). Double-jump to start |
| **Dash** | Tier 14 | Quick burst for combat or escapes |
| **Training location guide** | Start | Guide lines/arrows point to training spots; the "three training guide buttons" also work with a controller (1.21). Visible to you even while invisible (1.08). Since 1.25 a **Monster guide** button (red skull) points to monsters you can beat; since 1.26 it also counts one-hit kills with your skills and warns in orange when they can defeat you fast ([Chapter 9 §1](09-bosses-and-enemies.md#1-how-gangs-work)) |

Practical tips (sources S10, S12, S19):

- **Night helps** find the Blue God Star: it glows blue at night.
- Aim **up**: the fog thins with altitude (1.05).
- Signs show the requirement of each training area and the recommended power of each monster
  zone, in your chosen number format (1.05; since 1.25 Settings → Number Format offers Suffix,
  Scientific or Letters, and since 1.26 a new choice changes every number at once; before, a number
  kept the old format until its value changed).
- **The world has an edge (1.25):** you can no longer fly far away from the map or sit under it.
  The notes don't say where the edge runs. [S10]
- If you're killed, you respawn in the **city** — since 1.16 you are not put back on your AFK
  spot, so plan the walk/flight back.

---

## 8. Where to be at each stage

| Stage (see [Ch. 4](04-progression-walkthrough.md)) | FS | BT | PP | MS/JF | Other |
|---|---|---|---|---|---|
| 0 Beginner | Anywhere (air) → **Rock** after T3 | Push-ups | Meditate anywhere | Run / jump | Sath |
| 1 Early | **Rock** | **City Port** (Ice → Fire Bath) | Meditate | **Gym**, weights | — |
| 2 Developing | **Crystal** | **Iceberg → Tornado → Volcano** | Flying meditation → **First Lawn** | Weights | — |
| 3 Mid | **Blue God Star** | **Hell Fire Pit** (DST) | **Second Lawn** | Weights | **Diamond Motor** (Bully), park, shop |
| 4 Late | **Green → Red God Star** | **Green → Red Acid** | **Bridge** | — | Construction Site, Campfire, Storm Island |
| 5 Advanced | Dumbbells (anywhere) | Chains + areas | **Waterfall → Spirit Lantern** | 1M TON+ | Old Runic, Sky Hideout |
| 6 Endgame | Dumbbells | Chains | **Yin Yang → Life Tree → Mind Moai** | 10M TON | Fire and Ice, Volcano gangs |

---

## 9. Danger map: PvP and AFK safety

| Place | Risk | Why | Advice |
|---|---|---|---|
| Safe Zone | None | No damage | But nothing accrues here |
| **The Rock** | **High** | Beginners gather; it's next to spawn | Use Invisibility (T3); leave for the Crystal once you can fly |
| City Port, DST | Medium | AFK players are easy targets | Be above the AFK-safe level; Damage Reflection deters weak attackers |
| God Stars | Medium | Visible, but few reach them early | — |
| Zen Temple | Medium | Players AFK for hours | Higher PP hides you from lower-PP players (Invisibility) |
| Gang zones | Environmental | Monsters attack you, even if you fly just above them (1.19) | Read the difficulty sign first |

Since 1.18/1.23 other players can **no longer push AFK players off** their spot (you're put
back). Since 1.23 a respawned player **must walk before attacking** players. [S10]

---

## 10. Secrets and lesser-known places

| Item | Status |
|---|---|
| **City Port** is officially the "secret training port" | C |
| **DST** — its entrance is just a house door in town | C / R |
| **Crescent Moon** — hidden behind and above the Spirit Gate | P |
| **Walkable Red God Star** — you can stand on it | C |
| **"Space"** — named on the wiki's Places page; anything beyond the God Stars is **U** (D4) | U |
| **NPC Island** — exists in patch notes; purpose **U** | U |
| Hidden quests, easter eggs | **None documented** as of game version 1.26 |

---

## 11. World-related patch history

| Patch | Change |
|---|---|
| Launch (25 Nov) | Remastered city with a day/night cycle; step-by-step guide for new players |
| 1.04 | Flickering ground fixed on Coral Harbour, Stormwatch, Sunspire and Blighted Grove |
| 1.05 | Fog thins with height; optional scientific numbers also change world signs |
| 1.06 | Glow of the lava/acid/green-fire pools in town no longer shines through walls at night |
| 1.08 | Zen spots 100Qa/10Qi/1Sx/250Sx cover their whole platform; the training location guide stays visible to you while you're invisible |
| 1.16 | Gym rebuilt; all five leaderboards redesigned; NPC Island trees fly-through |
| 1.18 | NPC Island ground changed to matte snow |
| 1.19 | Waterfall requirement sign centred; monsters attack players flying just above them |
| 1.21 | A Tier 6 monster no longer falls off its island; training guide buttons work with a controller; alive time paused in the Safe Zone |
| 1.25 | The world has an edge: you can no longer fly far away from the map or sit under it |

"T1-mirror" for all rows: the developer's notes as copied on the wiki's Game Updates page. [S10]

---

### Sources for this chapter

- **S01** Roblox Games API (store description, server settings) — <https://games.roblox.com/v1/games?universeIds=767752328>
- **S02** Roblox Develop API (places) — <https://develop.roblox.com/v1/universes/767752328/places>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S12** SPTS Wiki: Training-area pages — `/wiki/fist-strength-training-areas`, `/wiki/body-toughness-training-areas`, `/wiki/psychic-power-training-areas`, `/wiki/floating-zen-temple`, `/wiki/weights`
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S16** SPTS Wiki: Armor (where the Tier 9 and 10 gangs are) — `/wiki/armor`
- **S17** SPTS Wiki: Gangs, Shard Collector, Shop Keeper, Sath — `/wiki/gangs`, `/wiki/shard-collector`, `/wiki/shop-keeper`, `/wiki/sath`
- **S19** SPTS Wiki: Places, Beginner's Guide, FAQ — `/wiki/places`, `/wiki/beginners-guide`, `/wiki/faq`
- **S20** superpowertrainingsimulator.com ("SPTS Tools") — Hunt Index page ("Volcano Cave") — <https://superpowertrainingsimulator.com/wiki/new/hunt-index>
- **S21** spts.run — map page (DST door landmark) — <https://spts.run/map/>
- **S30** Video review: 87 YouTube videos of the new game; "#n" is the number in its list — [research/sources-video.md](../research/sources-video.md). The stills used for the map: [research/map-layout.md](../research/map-layout.md)
