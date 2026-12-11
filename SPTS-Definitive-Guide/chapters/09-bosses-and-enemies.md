# Part IX — Bosses and Enemies

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

The new SPTS's PvE content is **ten gangs of enemy NPCs**, from **Tier 1 Bully** to
**Tier 10 Overlord**. They drop **Shards** (the currency for wings and presence auras) and
**armor**. **There are no bosses, raids or world events** in v1.26: no source mentions one, and
the only Roblox "event" on the experience is a pre-relaunch Classic Halloween event. [S17, S09]

**In this chapter**

1. [How gangs work](#1-how-gangs-work)
2. [Gang overview](#2-gang-overview)
3. [Gang-by-gang cards](#3-gang-by-gang-cards)
4. [Drops: Shards and armor](#4-drops-shards-and-armor)
5. [Armor sets by gang](#5-armor-sets-by-gang)
6. [Farming math](#6-farming-math)
7. [Monster behaviour](#7-monster-behaviour)
8. [Bosses, raids and events](#8-bosses-raids-and-events)
9. [Gangs by stage](#9-gangs-by-stage)
10. [Open questions](#10-open-questions)

---

## 1. How gangs work

- Each gang lives at a fixed spot and spawns in **groups** (2–10 enemies). [S17]
- Stand near a gang to read its **info board**: tier, **your** difficulty, recommended
  **Total Power**, the **Psychic Power for Soul Attack** (since 1.21) and drop rates. [S17, S10]
- **Difficulty is personal** (since 1.15). It shows whether *you* can hurt the gang: [S17]

| Label | Meaning |
|---|---|
| **Easy** | Your punches do full damage (your **FS > their BT**), **or** your Soul Attack works (your **PP ≥ 10× theirs**) |
| **Hard** | 10–100 % of each punch lands |
| **Extreme** | 1–10 % of each punch lands |
| **Impossible** | You do no damage at all |

- "**Too weak!**" appears when your hit does less than 1 % of a monster's HP (1.22). [S10]
- **Monster guide (1.25):** a button in the guide row, the red skull, points you to the strongest
  monsters you can beat comfortably. With no easy monsters yet, it shows the weakest ones. [S10]
  Since **1.26** it also points to an area whose monsters one hit defeats, with your punch, Sphere
  Punch, Hammer Strike, Soul Attack, Killing Intent or Sword Array (whichever you have unlocked),
  and an **orange warning** says when those monsters can defeat you fast, for example "Your punch
  defeats them in one hit, but about 3 hits defeat you. Dying resets Alive Time!" Your damage
  bonus from gear now counts in its advice. [S10]
- The **recommended TP** is a guideline only; the label reads your real stats. A high-BT,
  low-FS player used to see "Easy" and still couldn't hurt anything — that's why 1.15 changed
  it. [S10]

---

## 2. Gang overview

| Tier | Gang | Location | Rec. TP | Soul Attack PP | Enemy PP (D) | Enemies / group | Shards / drop | Armor set | Conf. |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Bully** | Diamond Motor, city island | 65M | 50M | 5M | 10 | 3 | Iron | R (loc. C) |
| 2 | **Gangster** | Construction Site, on the second island across the bridge | 12B | 40B | 4B | 8 | 8 | Dark | R (loc. C) |
| 3 | **Crusher** | Campfire, small island just past the city | 1.03T | 300B | 30B | 6 | 15 | Warrior | R (loc. C) |
| 4 | **Scarface** | Storm Island, near the Tornado | 7.8T | 8T | 800B | 5 | 40 | Berserker | R (loc. C) |
| 5 | **The Bolt** | Old Runic, past the Tornado | 420T | 500T | 50T | 5 | 125 | Volt | R (loc. C) |
| 6 | **Primal** | Sky Hideout, cloud high in the sky | 41.5Qa | 15Qa | 1.5Qa | 5 | 350 | Lion | R (loc. C) |
| 7 | **Rogue** | Fire and Ice | 21.5Qi | 100Qi | 10Qi | 4 | 1,000 | Titan | C |
| 8 | **Slayer** | Fire and Ice | 490Qi | 1.7Sx | 170Qi | 3 | 2,500 | Demon | C |
| 9 | **Champion** | Volcano ("Volcano Cave") | 60Sx | 30Sx | 3Sx | 2 | 7,500 | Crystal | C |
| 10 | **Overlord** | Volcano ("Volcano Cave") | 204Sp | 700Sx | 70Sx | 2 | 50,000 | Unknown | R |

- **Soul Attack PP** is read from screenshots of all 10 signs; it is **10× the enemies' own PP**,
  so the "Enemy PP" column is that value ÷ 10 (D). [S17]
- Enemies per group: tested for Tiers 7–10; counted or reported for Tiers 1–6. [S17]
- "Volcano Cave" is the zone-sign name reported by a second site (R). [S20]

---

## 3. Gang-by-gang cards

Each card: where, what you need, what you get, and how to approach it.

### Tier 1 — Bully

| Field | Detail |
|---|---|
| Where | **Diamond Motor** on the spawn (city) island |
| Group | 10 enemies |
| You need | Soul Attack from **50M PP**, or punches once your FS beats their BT (check the label; rec. 65M TP) |
| Drops | 3 Shards (6 dismantled); **Iron** armor set (+25 % HP, set bonus **+5 % HP**) |
| Quest | **Main Quest Tier 15: "Defeat 10 City Bullies"** |
| Tip | Your first Shards. Ten per group means one group finishes the quest if you can kill them all. |

### Tier 2 — Gangster

| Field | Detail |
|---|---|
| Where | **Construction Site**, on the second island across the bridge from the city ([Chapter 7](07-world-and-locations.md#3-region-a--city-island-spawn)) |
| Group | 8 |
| You need | Soul Attack **40B PP** (rec. 12B TP) |
| Drops | 8 Shards (16); **Dark** set (+40 % HP, set bonus **+5 % damage**) |
| Tip | The only set that adds damage — part of the checked +833 % example in Chapter 8. |

### Tier 3 — Crusher

| Field | Detail |
|---|---|
| Where | **Campfire**, small island just past the city (Water Run / Fly) |
| Group | 6 |
| You need | Soul Attack **300B PP** (rec. 1.03T TP) |
| Drops | 15 Shards (30); **Warrior** set (+65 % HP, **+1 % FS/BT/PP gain**) |
| Tip | First set whose bonus speeds up **training**. |

### Tier 4 — Scarface

| Field | Detail |
|---|---|
| Where | **Storm Island**, near the Tornado |
| Group | 5 |
| You need | Soul Attack **8T PP** (rec. 7.8T TP) |
| Drops | 40 Shards (80); **Berserker** set (+100 % HP, +1 % FS/BT/PP) |

### Tier 5 — The Bolt

| Field | Detail |
|---|---|
| Where | **Old Runic**, island past the Tornado |
| Group | 5 |
| You need | Soul Attack **500T PP** (rec. 420T TP) |
| Drops | 125 Shards (250); **Volt** set (+150 % HP, +1 % FS/BT/PP) |

### Tier 6 — Primal

| Field | Detail |
|---|---|
| Where | **Sky Hideout**, a cloud high in the sky (Fly) |
| Group | 5 |
| You need | Soul Attack **15Qa PP** (rec. 41.5Qa TP) |
| Drops | 350 Shards (700); **Lion** set (+225 % HP, **+1.5 %** FS/BT/PP) |
| Note | 1.21 fixed a Tier 6 monster falling off its island. |

### Tier 7 — Rogue

| Field | Detail |
|---|---|
| Where | **Fire and Ice**, a camp at the edge of the sandbank. Which side (fire or ice) is not documented (U, open question D6). |
| Group | 4 |
| You need | Soul Attack **100Qi PP** (rec. 21.5Qi TP) |
| Drops | 1,000 Shards (2,000); **Titan** set (+325 % HP, +1.5 % FS/BT/PP) |
| Quest | **Main Quest Tier 28: "Defeat 10 Rogue"** |

### Tier 8 — Slayer

| Field | Detail |
|---|---|
| Where | **Fire and Ice**. Which side (fire or ice) is not documented (U, open question D6). |
| Group | 3 |
| You need | Soul Attack **1.7Sx PP** (rec. 490Qi TP) |
| Drops | 2,500 Shards (5,000); **Demon** set (+450 % HP, **+2 %** FS/BT/PP) |

### Tier 9 — Champion

| Field | Detail |
|---|---|
| Where | **At the Volcano** ("Volcano Cave"), inside it through a hole in its side (R) |
| Group | 2 |
| You need | Soul Attack **30Sx PP** (rec. 60Sx TP) |
| Drops | 7,500 Shards (15,000); **Crystal** set (+600 % HP, +2 % FS/BT/PP) |

### Tier 10 — Overlord

| Field | Detail |
|---|---|
| Where | **At the Volcano** ("Volcano Cave"), inside it through a hole in its side (R) |
| Group | 2 |
| You need | Soul Attack **700Sx PP** (rec. **204Sp** TP) |
| Drops | **50,000 Shards** (100,000) — community info; set name **Unknown** in the Hunt Index (one site says "Overlord set"); **+910 % HP** since 1.25 (+800 % before, T1-mirror), **+3 %** FS/BT/PP |
| Note | The strongest enemy in the game as of game version 1.26 (1.25 and 1.26 added no enemies). |

Sources: S17 (gangs, shard collector), S16 (armor).

---

## 4. Drops: Shards and armor

| Drop | Chance per defeated enemy | With X2 Armor Drop Chance | Conf. |
|---|---|---|---|
| **Shards** | **90 %** | 80 % | C |
| **Armor piece** | **10 %** | 20 % | C |
| Shard item on the ground ("Auto Dismantle Shard") | "sometimes" — rate **U** | — | C (exists) |

- A **dismantled Shard** is always **2× a normal drop**. [S17] On screen with the X2 Shard Drop
  pass, a Primal drop reads "Shard x700" (350 doubled) and an auto-dismantled one "Shard x1400"
  [S30 #31]; a Scarface drop reads "Shard x40" [S30 #24].
- **X2 Shard Drop** (1,599 R\$) doubles every Shard drop. [S05]
- **X2 Armor Drop Chance** (799 R\$) raises armor from 10 % to 20 % — and so **lowers Shard drops
  from 90 % to 80 %** (−11 % Shards, D). [S17, S05]
- Since 1.16 the Shards you got show on screen after every kill. [S10]

**Armor piece chances** (Hunt Index, per defeated enemy; R): Helmet **1 in 100**, Pauldron
**1 in 50**, Chest **1 in 67**, Glove **1 in 33**, Leg Guard **1 in 40**. These add up to
**10.02 %** — the 10 % armor chance (D ✓). The helmet is the bottleneck.

---

## 5. Armor sets by gang

| Tier | Set | Helmet | Pauldron | Chest | Glove | Leg Guard | Full set HP | Set bonus |
|---|---|---|---|---|---|---|---|---|
| 1 | Iron | +7 % | +5 % | +6 % | +3 % | +4 % | **+25 %** | +5 % HP |
| 2 | Dark | +11 % | +8 % | +10 % | +5 % | +6 % | **+40 %** | +5 % damage |
| 3 | Warrior | +18 % | +13 % | +16 % | +8 % | +10 % | **+65 %** | +1 % FS/BT/PP |
| 4 | Berserker | +28 % | +20 % | +25 % | +12 % | +15 % | **+100 %** | +1 % |
| 5 | Volt | +42 % | +30 % | +37 % | +18 % | +23 % | **+150 %** | +1 % |
| 6 | Lion | +63 % | +45 % | +56 % | +27 % | +34 % | **+225 %** | +1.5 % |
| 7 | Titan | +91 % | +65 % | +81 % | +39 % | +49 % | **+325 %** | +1.5 % |
| 8 | Demon | +126 % | +90 % | +112 % | +54 % | +68 % | **+450 %** | +2 % |
| 9 | Crystal | +168 % | +120 % | +150 % | +72 % | +90 % | **+600 %** | +2 % |
| 10 | Unknown | +224 % | +160 % | +200 % | +96 % | +120 % | **+910 %** (1.25) | +3 % |

Per-piece values R; "Full set HP" re-added here (D ✓, every row sums correctly except Tier 10).
**Tier 10 since 1.25:** the patch notes raised the full set from +800 % to **+910 %** (T1-mirror).
The pieces above still add up to the old +800 %; their values after 1.25 are not published (U). A complete
set is **Activated** in the **Hunt Index**, which turns on the set bonus. All ten bonuses
together: **+13 % FS/BT/PP gain**, +5 % HP and +5 % damage (D). [S16]

Shop-only armor (Undead, Frost Wraith, Infernal) is in [Chapter 10](10-items-and-economy.md).

---

## 6. Farming math

All values **D**, from the tables above. Shards are a **lower bound**: they leave out the
ground-dropped Shards (rate unknown).

### 6.1 Expected Shards

| Gang | Shards per kill (≥) | Per group (≥) | With X2 Shard Drop | Groups for one Pack-10 roll (800K) |
|---|---|---|---|---|
| Bully | 2.7 | 27 | 54 | ~29,630 |
| Gangster | 7.2 | 57.6 | 115 | ~13,889 |
| Crusher | 13.5 | 81 | 162 | ~9,877 |
| Scarface | 36 | 180 | 360 | ~4,444 |
| The Bolt | 112.5 | 562.5 | 1,125 | ~1,422 |
| Primal | 315 | 1,575 | 3,150 | ~508 |
| Rogue | 900 | 3,600 | 7,200 | ~222 |
| Slayer | 2,250 | 6,750 | 13,500 | ~119 |
| Champion | 6,750 | 13,500 | 27,000 | ~59 |
| Overlord | 45,000 | 90,000 | 180,000 | ~8.9 |

Formula: `Shards per kill = 0.9 × Shards per drop`; per group = × enemies. With the X2 Armor
pass use 0.8 instead of 0.9.

**Why move up:** each tier pays **1.9×–6.7× more per drop** than the one below (D: 15/8 = 1.9 … 50,000/7,500 = 6.7),
while groups shrink from 10 to 2 enemies — fewer, far richer kills.

### 6.2 Expected kills for a full armor set

Model (D): each kill gives piece *i* with its Hunt Index chance (mutually exclusive). The
expected number of kills to own all five pieces of one set is

```
E[T] = Σ over non-empty subsets S of the 5 pieces: (−1)^(|S|+1) / (Σ_{i∈S} p_i)
```

| Pass | Expected kills | Median kills |
|---|---|---|
| None | **≈ 144** | 122 |
| X2 Armor Drop Chance | **≈ 72** | 61 |

The helmet alone needs 100 kills on average (50 with the pass). What duplicate pieces do is
**U**.

---

## 7. Monster behaviour

| Behaviour | Since | Conf. |
|---|---|---|
| Monsters attack players **flying just above** them (they used to run around underneath) | 1.19 | T1-mirror |
| Monsters **don't see invisible players** whose PP is much higher | 1.19 | T1-mirror |
| Soul Attack hits when aimed at a monster's armour, helmet or hair | 1.19 | T1-mirror |
| Monster zone signs show the PP needed for Soul Attack | 1.21 | T1-mirror |
| Wings DMG multiplies Soul Attack vs monsters | 1.21 | T1-mirror |
| A Tier 6 monster no longer falls off its island | 1.21 | T1-mirror |
| Flickering ground fixed on the monster islands (Coral Harbour, Stormwatch, Sunspire, Blighted Grove) | 1.04 | T1-mirror |
| Damage numbers on monsters look like the ones on players | 1.25 | T1-mirror |
| Respawn time of a group, monster HP and damage | — | **U** |

---

## 8. Bosses, raids and events

| Content | Status in v1.26 |
|---|---|
| Boss fights | **None documented** |
| Raids / dungeons | **None documented** |
| World events | **None documented** for the new game |
| Seasonal events | The only Roblox event on the experience is "🎃 Halloween Event 🎃" (24 Oct – 15 Nov 2026, Grim Reaper quest and Ghost Rider contract) — it ran **before** the relaunch on the old game. **Not** new-SPTS content. [S09] |
| Developer hint | The 1.20 notes say "bigger updates with new content are on the way" (T1-mirror). No date. |

The strongest PvE targets — **Champion** and **Overlord** — are regular gangs with very high
requirements, not bosses.

---

## 9. Gangs by stage

| Stage ([Ch. 4](04-progression-walkthrough.md)) | Gangs to farm | Why |
|---|---|---|
| 3 Mid | **Bully** (from ~50M PP) | Tier 15 quest; first Shards; Iron set |
| 4 Late | Gangster → Crusher → Scarface | Dark (+5 % dmg); first training-bonus sets |
| 5 Advanced | The Bolt → Primal | Big jump in Shards per drop |
| 6 Endgame | **Rogue** (Tier 28 quest) → Slayer → Champion → Overlord | Pack-9/10 rolls; +2–3 % set bonuses |

---

## 10. Open questions

| ID | Question | Test |
|---|---|---|
| G-1 | Group respawn time per gang | Time from last kill to the next spawn |
| G-2 | Chance of the ground "dismantled" Shard | Count over 100 kills |
| G-3 | What happens to duplicate armor pieces | Collect a duplicate and check the inventory |
| G-4 | Overlord set name and Shard drop (50,000?) | Defeat Overlords; read Hunt Index |
| G-5 | Monster HP and damage vs your BT | Record HP bar changes |

---

### Sources for this chapter

- **S05** Roblox Game Pass API — X2 Shard Drop, X2 Armor Drop Chance — <https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=100>
- **S09** Roblox virtual-events API — <https://apis.roblox.com/virtual-events/v1/universes/767752328/virtual-events>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S16** SPTS Wiki: Armor — <https://superpowertrainingsimulator.wiki/wiki/armor>
- **S17** SPTS Wiki: Gangs, Shard Collector — <https://superpowertrainingsimulator.wiki/wiki/gangs>, <https://superpowertrainingsimulator.wiki/wiki/shard-collector>
- **S20** superpowertrainingsimulator.com — Hunt Index ("Volcano Cave", "Overlord set") — <https://superpowertrainingsimulator.com/wiki/new/hunt-index>
- **S30** Video review: 87 YouTube videos of the new game; "#n" is the number in its list — [research/sources-video.md](../research/sources-video.md)
