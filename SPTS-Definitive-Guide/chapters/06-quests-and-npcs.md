# Part VI — Quests and NPCs

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

The new SPTS has a **small cast of NPCs** and a **linear quest story** told by one quest giver,
**Sath**. There are no branching storylines, no hidden quest givers and no special quests in
v1.26. This chapter documents every NPC, all **60 main quests**, the **8 daily** and **8 weekly**
quests, their dependencies and the fastest way through them.

**In this chapter**

1. [Quest system overview](#1-quest-system-overview)
2. [NPC directory](#2-npc-directory)
3. [Main quests — the full list](#3-main-quests--the-full-list)
4. [Main quests — tier-by-tier walkthrough](#4-main-quests--tier-by-tier-walkthrough)
5. [Daily quests](#5-daily-quests)
6. [Weekly quests](#6-weekly-quests)
7. [Special, hidden and secret quests](#7-special-hidden-and-secret-quests)
8. [Quest dependencies](#8-quest-dependencies)
9. [Optimal completion route](#9-optimal-completion-route)
10. [Quest tokens in context](#10-quest-tokens-in-context)
11. [Known bugs and quest-related patches](#11-known-bugs-and-quest-related-patches)
12. [Open questions](#12-open-questions)

---

## 1. Quest system overview

| Type | Given by / where | Count | Resets | Rewards | Conf. |
|---|---|---|---|---|---|
| **Main quests** | **Sath**, next to the Safe Zone near the Rock | 60 in 30 tiers | Never — one time only | Tokens, skills, gear, settings, Shards, wings, a badge | C |
| **Daily quests** | Menu → Quests tab, **page 2** | 8 (2 tiers) | Every day at **12:00 UTC**; unfinished progress is lost | Tokens | C |
| **Weekly quests** | Menu → Quests tab, **page 3** | 8 (2 tiers) | Every week at **12:00 UTC** (weekday not documented) | Tokens | C (day U) |
| Special quests | — | **0** | — | — | C |

Rules that apply to every quest:

- **VIP doubles every token reward** (main, daily and weekly). [S15, S18] Since 1.25 the quest
  panels say **VIP x2** in their titles, and the amounts a VIP player sees there already include
  the bonus. [S10]
- Main quests are grouped in **tiers**: finish *every* quest of a tier to receive the tier's
  unlock and to open the next tier. [S15]
- Almost every quest is **"Train X &lt;stat&gt;"**. Only two quests ask you to defeat enemies
  (Tier 15 and Tier 28). [S15]
- Daily and weekly quests also give **Squad Points** to your squad: **15 per daily, 60 per
  weekly** (see [Chapter 10](10-items-and-economy.md)). [S16]

> [!NOTE]
> **"Train X" — gained or reached?** The wiki words every task as "Train 20 FS", "Train 1M BT"
> and so on, but does not state whether the counter tracks stat **gained after the quest
> starts** or the **stat total you reach**. Daily quests lose unfinished progress at reset, which
> fits a "gained during the period" counter for dailies and weeklies. For main quests this is
> **U** — see [§12](#12-open-questions) for a test.

---

## 2. NPC directory

The new game has **three named NPCs** plus **ten gangs** of enemy NPCs. [S17]

### 2.1 Sath

| Field | Detail |
|---|---|
| Full name | **Sathopian** — named after the game's creator. [S17] |
| Location | Next to the **Safe Zone**, near **the Rock** (the big white boulder in the park by the water, next to spawn). |
| Role | Gives **all 60 main quests**. Explains chains (after Tier 21) and Killing Intent (Tier 29). |
| Interactions | Walk up and talk; click anywhere on screen to continue the dialogue (1.01). While you talk to any NPC you have a **force field**. [S10, S19] |
| Quests | Main quests Tier 1 → Tier 30 (see [§3](#3-main-quests--the-full-list)). |
| Unlock conditions | Available from your first join. |
| Rewards | Tokens (6,056,590 total; 12,113,180 with VIP), 13 skills, Psychic Power tool, leg weights, chains, dumbbells, 150 Shards, Beginner Wings, Disciple Presence, three Hide settings, key rebinding, and the badge **"Completed All Sath's Quests"**. |
| Special mechanics | After Tier 30 the main quest list stays empty for good (tested on the wiki). [S15] |
| Conf. | C |

### 2.2 Shard Collector

| Field | Detail |
|---|---|
| Location | The **park in the middle of the city**, between the trees, **across the street from the Exclusive Shop**. |
| Role | Runs the **Mystery Merchant**: 10 packs you open with **Shards** for a random pair of **Wings** or a **Presence aura**. |
| Interactions | Talk to open the shop; open a pack **×1, ×3 or ×9** (×3/×9 cost exactly 3×/9×). The pack window has 5 pages (packs 1–2, 3–4, 5–6, 7–8, 9–10). Opening the Menu closes the shop (1.01); pressing *Click Here to Talk* while the Menu is open closes the Menu and opens the shop (before 1.25 it did nothing). |
| Quests | None. |
| Unlock conditions | None — but you need Shards, which come from gangs (first gang: Tier 1 Bully, recommended 65M TP) and from Main Quest Tier 15 (150 Shards). |
| Rewards | Wings (pack-specific, 78 %–98.5 % per roll) or Presence auras (1.5 %–12.8 %). Full odds in [Chapter 10](10-items-and-economy.md). |
| Special mechanics | Wings come in **Tier 1–4**; Presence auras have **1 tier**. Each roll is independent (no pity counter documented — **U**). |
| Conf. | C |

### 2.3 Shop Keeper

| Field | Detail |
|---|---|
| Location | Behind the counter of the **Exclusive Shop** — a brick building with a big green-lit window, across the street from the Shard Collector's park. |
| Role | Sells **Shop Only** items for **Shards or Robux**. |
| Stock | **6 Presence auras** (Singularity, Storm King, Magic, Angel Light, Hellfire, Frost Wraith) and **12 armor pieces** in 3 sets (Undead, Frost Wraith, Infernal). **No wings.** |
| Quests | None. |
| Unlock conditions | None. |
| Special mechanics | Items here can't be rolled at the Shard Collector or dropped by gangs. Prices in [Chapter 10](10-items-and-economy.md). Pressing *Click Here to Talk* while the Menu is open closes the Menu and opens the shop (before 1.25 it did nothing). |
| Conf. | C (location) / R (stock — the wiki's one-line summary also says "Wings", contradicted by its own page) |

### 2.4 Gang NPCs (enemies)

Ten gangs of hostile NPCs, **Tier 1 Bully → Tier 10 Overlord**. Each gang has an **info board**
with its tier, personal difficulty, recommended Total Power, the Psychic Power you need for
Soul Attack, and its drop rates. Gangs drop **Shards (90 %)** or **Armor (10 %)**. Two main
quests require gang kills (Bully at Tier 15, Rogue at Tier 28). Full stats are in
[Chapter 9](09-bosses-and-enemies.md). [S17]

### 2.5 NPCs that are NOT in the new game

| Classic NPC | Classic role | Status in new SPTS |
|---|---|---|
| Grim Reaper | Special quest → Soul Reap | **Not in the game** ("not in the game right now"). [S15] |
| Ghost Rider | Contract → Hellfire skill | **Not in the game**. [S14] |
| Devil | Classic DST character | Not documented; the *Devil's Secret Training Area* exists as a BT location only. |

> [!WARNING]
> Guides that send you to the Grim Reaper or Ghost Rider describe **Classic SPTS**. Those NPCs
> still exist in the separate *💥SPTS Classic* place, not in this game.

---

## 3. Main quests — the full list

**Common fields for all 60 main quests**

| Field | Value |
|---|---|
| Giver / location | **Sath**, by the Rock next to the Safe Zone |
| Requirements | All quests of the previous tier completed |
| Repeatable | **No** — one time per account |
| Reward timing | Tokens per quest when completed; the **unlock** when the whole tier is done |
| VIP | Doubles the tokens |
| Status on the wiki | All 60 marked "Confirmed"; Tier 22's position "comes from other players" |

| Tier | Quest(s) — task | Tokens each (VIP) | Tier unlock |
|---|---|---|---|
| 1 | Train 20 FS · Train 20 BT | 10 (20) ¹ | — |
| 2 | Train 20 MS · Train 20 JF | 10 (20) | Psychic Power tool |
| 3 | Train 100 PP | 50 (100) | **Invisibility** + the **Rock** works (FS x10) |
| 4 | Train 1K FS | 100 (200) | **Energy Sphere Punch** |
| 5 | Train 1K BT | 100 (200) | **Damage Reflection** + key rebinding |
| 6 | Train 1K MS · Train 1K PP | 100 (200) | **Water Run** + leg **Weights** ² |
| 7 | Train 1K JF | 100 (200) | Speed while AFK |
| 8 | Train 10K MS | 250 (500) | **Teleport** |
| 9 | Train 10K JF · Train 10K PP | 250 (500) | **Fly** |
| 10 | Train 100K FS | 500 (1K) | **Bullet Punch** |
| 11 | Train 100K PP | 500 (1K) | **Soul Attack** |
| 12 | Train 1M FS · 1M BT · 1M PP | 2K (4K) | **Conceal Aura** |
| 13 | Train 10M BT · 10M PP | 4.25K (8.5K) | — |
| 14 | Train 50M FS · 500K MS | 5K (10K) | **Dash** |
| 15 | Train 100M BT · **Defeat 10 City Bullies** | 20.5K (41K) | **150 Shards** |
| 16 | Train 500M PP | 43K (86K) | Collection Reward + *Hide Equipment* |
| 17 | Train 1M MS · 1M JF · 1B PP | 15K (30K) | **Beginner Wings** |
| 18 | Train 1B FS · 1B BT | 46.5K (93K) | *Hide Wings* |
| 19 | Train 100B PP | 98K (196K) | **Disciple Presence** (Collection item) |
| 20 | Train 10B FS · 100B BT | 85K (170K) | *Hide Presence* |
| 21 | Train 100B FS · 6T BT · 500B PP | 100K (200K) | Sath explains chains |
| 22 | Train 1T FS · 25T BT · 5T PP | 110K (220K) | **Chains** (Chain I) |
| 23 | Train 250T FS · 200T BT · 50T PP | 116.65K (233.3K) | **Dumbbells** (Weight I) |
| 24 | Train 5Qa FS · 3Qa BT · 2Qa PP | 130K (260K) | **Hammer Strike** |
| 25 | Train 100Qa PP | 410K (820K) | **Sword Array** |
| 26 | Train 250Qa FS · 2Qi PP · 100M MS · 100M JF | 107.5K (215K) | — |
| 27 | Train 200Qa BT · 20Qi PP | 225K (450K) | — |
| 28 | Train 10Qi FS · 5Qi BT · **Defeat 10 Rogue** | 193.3K (386.6K) | — |
| 29 | Train 250Qi BT · 1Sx PP | 500K (1M) | **Killing Intent** |
| 30 | Train 400Qi FS · 2Sx BT · 24.99Sx PP | 433.3K (866.6K) | Badge **"Completed All Sath's Quests"** |
| **Σ** | **60 quests** | **6,056,590 (12,113,180)** | totals re-computed here (D) |

¹ The wiki leaves Tier 1's reward blank; the quest panel shows "Reward: 10" for both tasks in a
v1.18 recording [S30 #23], so the total here is 20 tokens above the wiki's 6,056.57K.

² The wiki's Weights and Movement Speed pages say weights come when you *accept* Tier 6; its quest
list names only Water Run. Either way the first weight needs 500 JF, which comes in Tier 7.

Sources: S15 (all rows), S04 (badge), S30 (Tier 1 reward; the panels for Tiers 4, 15, 22 (partly), 24, 28 and 30
seen on screen match this table).

---

## 4. Main quests — tier-by-tier walkthrough

Each card lists the **objective**, a **step-by-step method** using the training data from
[Chapter 3](03-training-encyclopedia.md), the **reward**, how **important** the tier is, and
any **known bugs**. Time estimates are **D** (calculated from the measured tick speeds at token
multiplier x1); a bigger token multiplier divides them. "Train X" is assumed to count stat you
gain (see the [note above](#1-quest-system-overview)).

### Tiers 1–3 — Tutorial (first minutes)

| Tier | Objective | Step by step | Reward | Importance |
|---|---|---|---|---|
| 1 | 20 FS, 20 BT | 1) Equip the **FS tool** and click — 20 punches ≈ **14 s** (0.72 s/tick, D). 2) Equip the **BT tool** for push-ups — ≈ 14 s. You start inside the Safe Zone, so tokens don't tick yet. | 10 tokens each | Tutorial |
| 2 | 20 MS, 20 JF | 1) Run around (≈ 30 s at ~1.5 s/tick, D). 2) Jump repeatedly (≈ 20–23 s, D). | 10 tokens each; **Psychic Power tool** | Unlocks the fifth stat |
| 3 | 100 PP | Equip the PP tool and **meditate** (x1, 1.51 s/tick) — 100 ticks ≈ **2.5 min** (D). Leave the Safe Zone so the 500 tokens/min starts. | 50; **Invisibility**; the **Rock** starts working | ★★★ — the Rock (x10 FS) is the first area |

### Tiers 4–9 — Early game (Rock → Fly)

| Tier | Objective | Step by step | Reward | Importance |
|---|---|---|---|---|
| 4 | 1K FS | Punch while standing on the **Rock** (x10): 100 ticks ≈ **72 s** (D). Turn on Invisibility if attacked. | 100; **Energy Sphere Punch** | ★★ |
| 5 | 1K BT | Go to the **City Port** and sit in the **Ice Bath** (x5, pays from 5 BT, safe AFK ~400 BT) → **Fire Bath** (x10) once ~500 BT. | 100; **Damage Reflection**; key rebinding | ★★★ — BT areas + reflection |
| 6 | 1K MS, 1K PP | MS: run (or Gym treadmill AFK). PP: meditate (still x1 until Fly). Spend early tokens on MS/PP multipliers if these feel slow. | 100 each; **Water Run**; **leg Weights** | ★★★ — weights multiply MS/JF |
| 7 | 1K JF | Wear the **100 LB** weight (x2; needs 100 MS + 500 JF — "Too heavy!" otherwise) or jump in the Gym. | 100; Speed while AFK | ★ |
| 8 | 10K MS | Step up to the **1 TON** (x5, 5K MS + 10K JF); the 10 TON needs 10K MS, this tier's target, so it only helps later. You need JF too, so alternate. | 250; **Teleport** | ★★ |
| 9 | 10K JF, 10K PP | JF with weights; PP by meditating. **Use Water Run** to reach the Iceberg/Tornado for BT meanwhile. | 250 each; **Fly** | ★★★★★ — the key unlock |

### Tiers 10–14 — Developing (Fly → 1M → 50M)

| Tier | Objective | Step by step | Reward | Importance |
|---|---|---|---|---|
| 10 | 100K FS | **Fly** to the **Crystal** on the cloud above the Tornado (x100, no stat requirement). | 500; **Bullet Punch** | ★★ |
| 11 | 100K PP | **Meditate while flying** (x10). This is the only PP boost before 1M. | 500; **Soul Attack** | ★★★★ — first psychic attack |
| 12 | 1M FS, 1M BT, 1M PP | FS: Crystal. BT: **Iceberg** (x20) → **Tornado** (x50, pays from 50K). PP: flying meditation until **1M**, then the **First Lawn** of the Floating Zen Temple (x100). | 2K each; **Conceal Aura** | ★★ — opens the Zen Temple |
| 13 | 10M BT, 10M PP | BT: **Volcano** (x100, pays from 500K, requirement 10M). PP: First Lawn. | 4.25K each | ★★ |
| 14 | 50M FS, 500K MS | FS: Crystal until 1B (God Stars need 1B). MS: weights **100 TON → 1K TON** (250K MS + 250K JF) as JF allows; the 10K TON needs 1M MS. | 5K each; **Dash** | ★★ |

### Tiers 15–20 — Mid game (gangs, Shards, wings)

| Tier | Objective | Step by step | Reward | Importance |
|---|---|---|---|---|
| 15 | 100M BT + **defeat 10 City Bullies** | BT: Volcano → **Hell Fire Pit** in the DST (x2,000, pays from 50M). Bullies: Tier 1 gang at **Diamond Motor** on the city island (10 per group). Easiest with **Soul Attack at ≥ 50M PP** (10× their PP), or punch once your FS exceeds their BT (recommended 65M TP). | 20.5K each; **150 Shards** | ★★★★ — your first Shards |
| 16 | 500M PP | First Lawn (x100) → keep going until **1B** opens the Second Lawn. | 43K; Collection Reward + *Hide Equipment* | ★★ |
| 17 | 1M MS, 1M JF, 1B PP | MS/JF: **10K TON** weight (needs 1M/1M) — use 1K TON until then. PP: **Second Lawn** at 1B (x10,000). | 15K each; **Beginner Wings** | ★★★ — first wings (+DMG) |
| 18 | 1B FS, 1B BT | FS: Crystal → **Blue God Star** at 1B (x2,000). BT: Hell Fire Pit. | 46.5K each; *Hide Wings* | ★★★ |
| 19 | 100B PP | Second Lawn (x10,000). Consider farming Bullies/Gangsters with Soul Attack for Shards. | 98K; **Disciple Presence** | ★★★ — first presence bonus |
| 20 | 10B FS, 100B BT | FS: Blue God Star. BT: Hell Fire Pit → **Green Acid** (x40,000, pays from 5B). | 85K each; *Hide Presence* | ★★ |

### Tiers 21–25 — Late game (chains, dumbbells, PvP finishers)

| Tier | Objective | Step by step | Reward | Importance |
|---|---|---|---|---|
| 21 | 100B FS, 6T BT, 500B PP | FS: **Green God Star** at 100B (x40,000). BT: Green Acid → **Red Acid** (x800,000, pays from 500B). PP: Second Lawn. | 100K each; Sath explains chains | ★★ |
| 22 | 1T FS, 25T BT, 5T PP | FS: Green God Star. BT: Red Acid (AFK-safe ~23T–40T). PP: **The Bridge** at 1T (x1M). | 110K each; **Chains** | ★★★★★ — chains multiply BT areas |
| 23 | 250T FS, 200T BT, 50T PP | FS: **Red God Star** at 10T (x800,000). BT: chain + area (chains restart the ladder — see [Ch. 3 §6.2](03-training-encyclopedia.md#62-chains-bt--main-quest-tier-22-1t-fs-25t-bt-5t-pp)). PP: Bridge. | 116.65K each; **Dumbbells** | ★★★★★ — Weight I = 43.75× the Red God Star |
| 24 | 5Qa FS, 3Qa BT, 2Qa PP | FS: **Weight I** (x35M) → **Weight II** at 30Qa. BT: chains. PP: **Waterfall** at 1Qa (x100M). | 130K each; **Hammer Strike** | ★★★ |
| 25 | 100Qa PP | Waterfall (x100M) until 100Qa. **The single biggest PP wall** of the mid-late game. | 410K; **Sword Array** | ★★★★ |

### Tiers 26–30 — Endgame

| Tier | Objective | Step by step | Reward | Importance |
|---|---|---|---|---|
| 26 | 250Qa FS, 2Qi PP, 100M MS, 100M JF | FS: Weight II. PP: **Spirit Lantern** at 100Qa (x2B). MS/JF: the **10M TON** weight needs 100M/100M — finish with 1M TON. MS/JF are easy to forget until here. | 107.5K each | ★★ |
| 27 | 200Qa BT, 20Qi PP | BT: chains. PP: **Yin Yang Lawn** at 10Qi (x40B). | 225K each | ★★ |
| 28 | 10Qi FS, 5Qi BT, **defeat 10 Rogue** | FS: **Weight III** at 3Qi (x13B). Rogue: Tier 7 gang at **Fire and Ice** (4 per group). Soul Attack needs **100Qi PP** (recommended 21.5Qi TP). | 193.3K each | ★★★ — gated by PP for the kills |
| 29 | 250Qi BT, 1Sx PP | PP: **Life Tree** at 1Sx (x800B) once reached; Yin Yang until then. | 500K each; **Killing Intent** | ★★★ |
| 30 | 400Qi FS, 2Sx BT, 24.99Sx PP | FS: **Weight IV** at 300Qi (x250B). PP: Life Tree until 250Sx (Mind Moai). | 433.3K each; badge | Prestige: 473 badge holders on 2026-12-09 |

> [!TIP]
> Tiers 29 and 30 are the two longest PP walls: **1Sx**, then **24.99Sx** PP
> ([Chapter 12 §7](12-advanced-strategies.md#7-progression-bottlenecks-in-numbers)). Tier 28's Rogue kills also
> go much easier with 100Qi PP. Keep PP training running AFK on your best Zen spot whenever you're not playing
> actively.

---

## 5. Daily quests

| Field | Value |
|---|---|
| Where | Menu → Quests tab, **page 2** |
| Giver | None (menu quests) |
| Requirements | None documented — all 8 appear at once; Tier 2 numbers are endgame-sized |
| Repeatable | **Daily**, reset **12:00 UTC**; unfinished progress is lost |
| Rewards | Tokens (below) + **15 Squad Points** each |
| Removed | 1.04 removed the smallest dailies and weeklies (20–500 token rewards) |

| # | Task | Tokens (VIP) | Realistic from |
|---|---|---|---|
| Q1 | Train 10B FS | 2,500 (5,000) | Mid game (Blue God Star) |
| Q2 | Train 5B BT | 2,500 (5,000) | Mid game (Hell Fire Pit) |
| Q3 | Train 10M MS | 2,500 (5,000) | Developing (weights) |
| Q4 | Train 10M JF | 2,500 (5,000) | Developing (weights) |
| Q5 | Train 1B PP | 2,500 (5,000) | Mid game (Second Lawn) |
| Q6 | Train 10Qa FS | 10,000 (20,000) | Late game (dumbbells) |
| Q7 | Train 5Qa BT | 10,000 (20,000) | Late game (chains) |
| Q8 | Train 1Qa PP | 10,000 (20,000) | Late game (Waterfall+) |
| **Σ** | | **42,500 (85,000)** | |

"Realistic from" is this guide's judgement (D), not a game rule.

**Step by step:** log in → leave the Safe Zone → train the stat you'd train anyway; dailies
complete themselves. Check page 2 before you log off: a quest 90 % done is lost at 12:00 UTC.

## 6. Weekly quests

| Field | Value |
|---|---|
| Where | Menu → Quests tab, **page 3** |
| Repeatable | **Weekly**, reset at 12:00 UTC (weekday **U**) |
| Rewards | Tokens + **60 Squad Points** each |
| Changed | 1.21 removed the three small 2.5K weeklies — Train 1B FS, Train 500M BT, Train 100M PP, as legible in a v1.17 recording [S30 #26]; the wiki subtitle "Eleven… 432.5K" is stale |

| # | Task | Tokens (VIP) |
|---|---|---|
| Q1 | Train 10T FS | 25,000 (50,000) |
| Q2 | Train 5T BT | 25,000 (50,000) |
| Q3 | Train 1T PP | 25,000 (50,000) |
| Q4 | Train 100M MS | 25,000 (50,000) |
| Q5 | Train 100M JF | 25,000 (50,000) |
| Q6 | Train 10Qi FS | 100,000 (200,000) |
| Q7 | Train 5Qi BT | 100,000 (200,000) |
| Q8 | Train 1Qi PP | 100,000 (200,000) |
| **Σ** | | **425,000 (850,000)** |

Sources: S15.

---

## 7. Special, hidden and secret quests

- **Special quests: none.** The wiki's Special Quests page reads "No Special Quests Currently
  Exist in the game" (27 Nov 2026). [S15]
- **Hidden quests: none documented** in any source reviewed up to v1.26.
- Classic's Grim Reaper (Soul Reap) and Ghost Rider (Hellfire) quests do **not** exist here.
- The launch post spoke of "31 quests"; the wiki documents 60 quests in 30 tiers. The "31" is
  unexplained (**U**) — perhaps 30 tiers plus a tutorial, or a pre-launch count.

**How to check for a hidden quest (reproducible):** talk to every NPC (Sath, Shard Collector,
Shop Keeper) after each tier; check all three Quests-tab pages after each update; read the
patch notes in the in-game *Game Updates* panel.

---

## 8. Quest dependencies

```mermaid
flowchart TB
  subgraph R1["Tiers 1–6 · first hour"]
    direction LR
    T1["T1 · start"] --> T2["T2 · PP tool"] --> T3["T3 · Invisibility + Rock"] --> T4["T4 · Energy Sphere"] --> T5["T5 · Reflection + keys"] --> T6["T6 · Water Run + weights"]
  end
  subgraph R2["Tiers 7–12"]
    direction LR
    T7["T7 · AFK speed"] --> T8["T8 · Teleport"] --> T9["T9 · FLY"] --> T10["T10 · Bullet Punch"] --> T11["T11 · Soul Attack"] --> T12["T12 · Conceal Aura"]
  end
  subgraph R3["Tiers 13–18"]
    direction LR
    T13["T13 · tokens"] --> T14["T14 · Dash"] --> T15["T15 · Bullies + 150 Shards"] --> T16["T16 · Collection reward"] --> T17["T17 · Beginner Wings"] --> T18["T18 · Hide Wings"]
  end
  subgraph R4["Tiers 19–24"]
    direction LR
    T19["T19 · Disciple Presence"] --> T20["T20 · Hide Presence"] --> T21["T21 · chains explained"] --> T22["T22 · CHAINS"] --> T23["T23 · DUMBBELLS"] --> T24["T24 · Hammer Strike"]
  end
  subgraph R5["Tiers 25–30 · endgame"]
    direction LR
    T25["T25 · Sword Array"] --> T26["T26 · tokens"] --> T27["T27 · tokens"] --> T28["T28 · Rogue ×10"] --> T29["T29 · Killing Intent"] --> T30["T30 · Badge"]
  end
  R1 --> R2 --> R3 --> R4 --> R5
```

*Figure 6.1 — What each of Sath's 30 tiers unlocks, in order. Static image: [quest-dependencies.svg](../assets/diagrams/quest-dependencies.svg).*

**Hidden dependencies** — things a tier needs that the tier text doesn't say (D, from the
area and gang tables):

| Tier | Needs first | Why |
|---|---|---|
| 3 → Rock | Tier 3 | The Rock gives nothing until Tier 3 is done. |
| 7–8 | 100 MS + 500 JF | The first weight (100 LB) needs both. |
| 10 | Fly (T9) | The Crystal is on a cloud. |
| 12 (PP) | 1M PP | First Lawn requirement; flying meditation until then. |
| 15 | ~50M PP **or** FS above Bully BT | Soul Attack works at ≥ 10× enemy PP; signs show 50M PP. |
| 17 | 1M MS + 1M JF | 10K TON weight; otherwise lighter weights. |
| 18 (FS) | 1B FS | Blue God Star requirement. |
| 23 (FS) | 10T FS | Red God Star requirement. |
| 24 (FS) | 250T FS | Dumbbell Weight I (Tier 23 reward). |
| 26 | 100M MS + 100M JF | Easy to neglect: MS/JF aren't needed between Tiers 17 and 26. |
| 28 | ~100Qi PP | Rogue Soul Attack threshold (sign). |

---

## 9. Optimal completion route

The order of tiers is fixed, so "optimal" means **never waiting on one stat**:

1. **Train every stat a tier needs in parallel.** Put the slowest stat on AFK (BT in a safe
   area or PP on a Zen spot) while you actively punch.
2. **Look one tier ahead.** Tier 26 suddenly asks for 100M MS and JF after eight tiers with no
   movement goal, and Tier 30 for 24.99Sx PP; start those early so they are not the last thing
   missing.
3. **Do dailies and weeklies on the way.** They overlap with main-quest training at no extra
   cost.
4. **Spend tokens on the stat that gates you next** (see
   [Chapter 12](12-advanced-strategies.md) for allocation math).
5. **Collect quest Shards (Tier 15) and Bully kills together:** the Tier 15 kills give Shards
   too.

| Bottleneck | Typical cause | Fix |
|---|---|---|
| Tier 9 (Fly) | 10K JF needs weights; weights need MS **and** JF | Alternate MS/JF; Gym AFK |
| Tier 12 (1M PP) | Only x10 flying meditation before 1M | Buy PP multipliers; AFK flying meditation is not documented as AFK-safe — test it |
| Tier 15 (Bullies) | Can't kill them | Get 50M PP for Soul Attack, or FS above their BT (the label turns "Easy"); the sign's 65M TP is only a guide |
| Tier 25 (100Qa PP) | Long Waterfall stretch | AFK PP overnight; token PP multipliers |
| Tier 30 (24.99Sx PP) | Longest wall: the Life Tree (x800B, 1Sx) is the last PP spot below 24.99Sx (Mind Moai needs 250Sx) | PP token multipliers and bonus % — see [Chapter 12 §7](12-advanced-strategies.md#7-progression-bottlenecks-in-numbers) |

---

## 10. Quest tokens in context

Cumulative main-quest tokens (without VIP, **D** — summed from the table above) compared with
passive income (500 tokens/min outside the Safe Zone = **30,000/hour**). A VIP player's quest
panels show doubled amounts and, since 1.25, say "VIP x2" in their titles. [S10]

| After tier | Cumulative quest tokens | ≈ hours of passive income |
|---|---|---|
| 9 (Fly) | 1,340 | 0.04 |
| 14 (Dash) | 26,840 | 0.9 |
| 20 | 516,840 | 17 |
| 22 (chains) | 1,146,840 | 38 |
| 25 (Sword Array) | 2,296,790 | 77 |
| 30 | 6,056,590 | 202 |

**Takeaway (D):** early main-quest tokens are tiny — passive income gives the same in minutes.
From Tier 20 on, quest rewards are worth days of passive income. Daily + weekly quests add
≈ **103,214 tokens/day** on average (42,500 + 425,000 ÷ 7), about 3.4 hours of passive
income — worth doing once you can finish them.

---

## 11. Known bugs and quest-related patches

| Patch | Change | Conf. |
|---|---|---|
| 1.01 | Push Up tool stays on the toolbar after quest 6; click anywhere to continue dialogue | T1-mirror |
| 1.03 | Tutorial arrow after quest 6 | T1-mirror |
| 1.04 | Smallest daily/weekly quests (20–500 tokens) removed | T1-mirror |
| 1.21 | Three small 2.5K weekly quests removed; weeklies now start at 25K | T1-mirror |
| 1.24 | The quest and training guide arrows no longer disappear in first person | T1-mirror |
| 1.25 | The quest panel titles say **VIP x2** for VIP players, and the Token amounts on them already include the VIP bonus. A **Monster guide** button (red skull) joins the guide buttons, and an arrow puts the row away | T1-mirror |
| 1.26 | Quest progress switches to a new Number Format at once; a thin strip of the quest panel no longer stays at the edge of the screen after you close it | T1-mirror |

"T1-mirror" = the developer's patch notes as copied onto the wiki's Game Updates page. [S10]
No open quest bugs are documented for v1.26.

## 12. Open questions

| ID | Question | Test |
|---|---|---|
| Q-1 | Does a main "Train X" quest count stat **gained** after it starts or your **total**? | Note your FS before accepting Tier 4 (1K FS). If you already have ≥ 1K FS and the quest completes instantly → total; otherwise → gained. |
| Q-2 | On which weekday do weekly quests reset? | Record the Quests page 3 counter before and after 12:00 UTC on several days. |
| Q-3 | What was the "31 quests" in the launch post? | Compare with the developer's posts; ask in the official community. |
| Q-4 | Is there a pity system at the Mystery Merchant? | Log 100+ rolls of one pack with outcomes. |

See also [research/unresolved-questions.md](../research/unresolved-questions.md).

---

### Sources for this chapter

- **S04** Roblox Badges API — "Completed All Sath's Quests" — <https://badges.roblox.com/v1/universes/767752328/badges>, <https://badges.roblox.com/v1/badges/568470027249151>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Quests, Main Quests, Daily Quests, Weekly Quests, Special Quests — <https://superpowertrainingsimulator.wiki/wiki/quests>, `/wiki/main-quests`, `/wiki/daily-quests`, `/wiki/weekly-quests`, `/wiki/special-quests`
- **S16** SPTS Wiki: Squads — <https://superpowertrainingsimulator.wiki/wiki/squads>
- **S17** SPTS Wiki: Sath, Shard Collector, Shop Keeper, Gangs — `/wiki/sath`, `/wiki/shard-collector`, `/wiki/shop-keeper`, `/wiki/gangs`
- **S18** SPTS Wiki: Robux Shop — <https://superpowertrainingsimulator.wiki/wiki/robux-shop>
- **S19** SPTS Wiki: Beginner's Guide, FAQ — `/wiki/beginners-guide`, `/wiki/faq`
- **S30** Video review: 87 YouTube videos of the new game; "#n" is the number in its list — [research/sources-video.md](../research/sources-video.md)
