# Part XIII — Complete Reference Database

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

This chapter is the **index to every reference table** in the guide, plus short lookup tables
for the things that don't fit one topic: multipliers, NPCs, achievements, milestones, settings
and the glossary. Every row links to the full explanation.

> [!TIP]
> **Searching:** press Ctrl+F (⌘F on Mac) in any table file. Names are spelled as in the game;
> numbers use the game's suffixes (K, M, B, T, Qa, Qi, Sx, Sp, Oc, No).

**In this chapter**

1. [Where everything is](#1-where-everything-is)
2. [Stats at a glance](#2-stats-at-a-glance)
3. [Every multiplier](#3-every-multiplier)
4. [Every training method and location](#4-every-training-method-and-location)
5. [Powers and abilities at a glance](#5-powers-and-abilities-at-a-glance)
6. [Every NPC](#6-every-npc)
7. [Quests at a glance](#7-quests-at-a-glance)
8. [Items and currencies at a glance](#8-items-and-currencies-at-a-glance)
9. [Achievements at a glance](#9-achievements-at-a-glance)
10. [Progression milestones](#10-progression-milestones)
11. [Settings](#11-settings)
- [Glossary](#glossary)

---

## 1. Where everything is

| You want… | Table | Full explanation |
|---|---|---|
| Every **stat**, tick speed, cap, aura tier, skill level, number suffix | [tables/stats.md](../tables/stats.md) | [Chapter 2](02-stat-encyclopedia.md) |
| Every **training method**, spot, weight, dumbbell, chain, gain per minute | [tables/training.md](../tables/training.md) | [Chapter 3](03-training-encyclopedia.md) |
| Every **location** and how to reach it | [tables/locations.md](../tables/locations.md) | [Chapter 7](07-world-and-locations.md) |
| Every **power / ability**, key, cooldown and threshold | [tables/powers.md](../tables/powers.md) | [Chapter 5](05-powers-and-abilities.md) |
| Every **quest** (60 main, 8 daily, 8 weekly) and NPC | [tables/quests.md](../tables/quests.md) | [Chapter 6](06-quests-and-npcs.md) |
| Every **item, currency**, pack, aura, wing, armor piece and Robux product | [tables/items.md](../tables/items.md) | [Chapter 10](10-items-and-economy.md) |
| Every **unlock requirement**, rank, title, token price and setting | [tables/requirements.md](../tables/requirements.md) | [Chapter 4](04-progression-walkthrough.md), [Chapter 11](11-achievements-and-secrets.md) |
| Every **gang** and its drops | [Chapter 9 §2](09-bosses-and-enemies.md#2-gang-overview) | [Chapter 9](09-bosses-and-enemies.md) |
| Combat rules and ratios | [Chapter 8 §3](08-combat-and-pvp.md#3-the-damage-rules) | [Chapter 8](08-combat-and-pvp.md) |
| Strategy maths | [Chapter 12](12-advanced-strategies.md) | `tools/strategy_math.py` |
| What is still unknown | [research/unresolved-questions.md](../research/unresolved-questions.md) | [Chapter 15](15-sources-and-changelog.md#limitations-of-this-research) |

---

## 2. Stats at a glance

| Stat | Trained by | Best late-game method | Defends against | Key gates |
|---|---|---|---|---|
| **FS** | Punching | Dumbbells (Weight I–VII) | — | 1K Energy Sphere · 100K Bullet Punch · God Stars 1B / 100B / 10T |
| **BT** | Push-ups, pools | Chains on top of pools | FS attacks | 1K Damage Reflection · DST pools 1B / 100B / 10T |
| **MS** | Running | Leg weights | — | 1K Water Run · 10K Teleport · 500K Dash |
| **JF** | Jumping | Leg weights | — | 10K (+10K PP) Fly |
| **PP** | Meditating | Zen Temple spots | Psychic attacks | 100 Invisibility · 100K Soul Attack · 1B presence auras |
| **TP** | Sum of all five | — | — | Ranks · squads 1T / 1Qa · gang signs |

Full table: [tables/stats.md](../tables/stats.md).

---

## 3. Every multiplier

| Multiplier type | Applies to | Range | How to get it | Where documented |
|---|---|---|---|---|
| FS area | FS | x10 (Rock) → x800,000 (Red God Star) | Stand at / punch the spot | [training.md](../tables/training.md#fist-strength-spots) |
| BT pool | BT | x5 (Ice Bath) → x800,000 (Red Acid Pool) | Stand in or fly over | [training.md](../tables/training.md#body-toughness-pools) |
| Chained pool | BT | x5 → x640 (pool) × chain | Wear a chain in a pool | [training.md](../tables/training.md#chains-bt) |
| Chain | BT | ~x300K → x5T (Ice Bath figures) | Main Quest Tier 22+ | same |
| Flying meditation | PP | x10 | Meditate in the air (Fly) | [training.md](../tables/training.md#psychic-power-spots) |
| Zen Temple spot | PP | x100 (First Lawn) → x400Qa (Crescent Moon) | Meditate on the spot | same |
| Leg weight | MS, JF | x2 (100 LB) → x1,000 (10M TON) | Wear it (needs MS **and** JF) | [training.md](../tables/training.md#leg-weights-ms-and-jf) |
| Dumbbell | FS | x35M (Weight I) → x1.8Qa (Weight VII) | Lift it (Tier 23+) | [training.md](../tables/training.md#dumbbells-fs) |
| **Token multiplier** | One stat, everywhere | x2 → x1,099,511,627,776 (40 confirmed; no maximum) | Buy with tokens | [requirements.md](../tables/requirements.md#token-multiplier-prices) |
| **Training bonus %** | FS, BT, PP | +5 % → +1,000 % (aura) + Hunt Index + Collection | Presence aura (1B PP), armor sets, collecting | [items.md](../tables/items.md#presence-auras) |
| Damage bonus % | Punches, Soul Attack | +50 % → +900 % (wings) + Collection + Dark set | Wings, Collection | [items.md](../tables/items.md#wings) |
| Game passes | Shards / armor / attack speed | ×2 | Robux | [items.md](../tables/items.md#robux-products) |
| VIP | Quest and purchased tokens | ×2 | Robux | same |

The training formula: `gain = area or equipment × token multiplier × (1 + bonus %)` [S13, C].

---

## 4. Every training method and location

**Training methods (11):** training punch · push-ups · standing in or flying over a BT pool ·
meditating · flying meditation · running · jumping · leg weights · Gym treadmills and
trampolines · dumbbells · chains. Full list with multipliers:
[tables/training.md](../tables/training.md).

**Training spots (24) and other places:**

| Stat | Spots |
|---|---|
| FS (5) | Rock · Crystal · Blue God Star · Green God Star · Red God Star |
| BT (8) | Ice Bath · Fire Bath (City Port) · Iceberg · Tornado · Volcano · Hell Fire Pit · Green Acid Pool · Red Acid Pool (DST) |
| PP (10) | First Lawn · Second Lawn · The Bridge · Waterfall · Spirit Lantern · Yin Yang Lawn · Life Tree · Mind Moai · Spirit Gate · Crescent Moon (Floating Zen Temple) |
| MS / JF (1) | Gym (AFK treadmills and trampolines) |
| Other places | Safe Zone · Sath · Exclusive Shop · city park (Shard Collector) · leaderboards · ten gang zones (Diamond Motor → Volcano Cave) · NPC Island |

Every location with directions: [tables/locations.md](../tables/locations.md).

---

## 5. Powers and abilities at a glance

| Unlock order | Skills |
|---|---|
| From the start | Walk/Run · Punch |
| Tiers 3–9 | Invisibility (T3) · Energy Sphere Punch (T4) · Damage Reflection (T5) · Water Run (T6) · Teleport (T8) · **Fly** (T9) |
| Tiers 10–14 | Bullet Punch (T10) · **Soul Attack** (T11) · Conceal/Reveal Aura (T12) · Dash (T14) |
| Tiers 24–29 | Hammer Strike (T24) · Sword Array (T25) · Killing Intent (T29) |
| Not in the new game | Soul Reap · Hellfire (skill) |

Keys, cooldowns and thresholds: [tables/powers.md](../tables/powers.md).

---

## 6. Every NPC

| NPC | Where | Role | Details |
|---|---|---|---|
| **Sath** | By the Rock, next to the Safe Zone | All 60 main quests; named after the creator Sathopian | [Ch6 §2.1](06-quests-and-npcs.md#21-sath) |
| **Shard Collector** | City park | Mystery Merchant: 10 Shard packs | [Ch6 §2.2](06-quests-and-npcs.md#22-shard-collector) |
| **Shop Keeper** | Exclusive Shop | Shop-only armor and presence auras | [Ch6 §2.3](06-quests-and-npcs.md#23-shop-keeper) |
| **Gang NPCs** (10 gangs) | Monster zones on the islands | Enemies: Shards and armor drops | [Ch9 §2](09-bosses-and-enemies.md#2-gang-overview) |

| Gang tier | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Gang | Bully | Gangster | Crusher | Scarface | The Bolt | Primal | Rogue | Slayer | Champion | Overlord |
| Rec. TP | 65M | 12B | 1.03T | 7.8T | 420T | 41.5Qa | 21.5Qi | 490Qi | 60Sx | 204Sp |
| Soul Attack PP | 50M | 40B | 300B | 8T | 500T | 15Qa | 100Qi | 1.7Sx | 30Sx | 700Sx |

There are **no bosses, raids or NPC shops** beyond these (v1.26). [S17]

---

## 7. Quests at a glance

| Type | Count | Giver / where | Tokens (VIP) | Reset |
|---|---|---|---|---|
| Main quests | 60 in 30 tiers | Sath | 6,056,590 (12,113,180) total | Never — once per account |
| Daily quests | 8 | Menu → Quests page 2 | 42,500 (85,000) per day | 12:00 UTC daily |
| Weekly quests | 8 | Menu → Quests page 3 | 425,000 (850,000) per week | Weekly, 12:00 UTC (day **U**) |
| Special / hidden quests | 0 | — | — | — |

Every quest: [tables/quests.md](../tables/quests.md).

---

## 8. Items and currencies at a glance

| Category | Count | Source | Table |
|---|---|---|---|
| Currencies | 2 in game (Tokens, Shards) + Robux | Play, quests, gangs, purchases | [items.md](../tables/items.md#currencies) |
| Mystery Merchant packs | 10 | Shard Collector | [items.md](../tables/items.md#mystery-merchant-packs) |
| Wing families | 11 (10 rollable × 4 rarities + Beginner Wings) | Packs, Tier 17 | [items.md](../tables/items.md#wings) |
| Presence auras | 24 (17 rollable, 6 shop, Disciple Presence) | Packs, Exclusive Shop, Tier 19 | [items.md](../tables/items.md#presence-auras) |
| Gang armor | 10 sets × 5 pieces | Gang drops | [items.md](../tables/items.md#gang-armor) |
| Shop armor | 12 pieces (Undead, Frost Wraith, Infernal) | Exclusive Shop | [items.md](../tables/items.md#exclusive-shop-armor) |
| Training equipment | 9 weights, 7 dumbbells, 4 chains | Quests | [training.md](../tables/training.md) |
| Robux products | 6 token packs, VIP, 3 Starter Packs, 3 game passes (+ gift versions), 5 Exclusive Item Tiers | Roblox | [items.md](../tables/items.md#robux-products) |
| Bloxy Trophy | 1 (5 ranks) | Classic save | [requirements.md](../tables/requirements.md#bloxy-trophy-ranks) |

---

## 9. Achievements at a glance

| Achievement | How many | How to get it | Table |
|---|---|---|---|
| Roblox badge "Completed All Sath's Quests" | 1 (new game) | Finish Main Quest Tier 30 | [Ch11 §1](11-achievements-and-secrets.md#1-roblox-badges) |
| Ranks | 22 (F → ΩΩΩΩ) | Total Power + unbroken alive time | [requirements.md](../tables/requirements.md#ranks) |
| Reputation titles | 44 (22 hero, 22 villain) | Reputation ±1 … ±100,000 | [requirements.md](../tables/requirements.md#reputation-titles) |
| Aura tiers | 12 per stat + All Auras Combined | Stat thresholds 100 → 10Qi | [stats.md](../tables/stats.md#aura-tiers) |
| Hunt Index sets | 10 | Collect all 5 pieces of a gang set | [items.md](../tables/items.md#gang-armor) |
| Collection | 11 wing families + 24 presence auras | Own them once | [Ch10 §10](10-items-and-economy.md#10-collection-and-hunt-index) |
| Top Squads place | Top 100 on two boards | Squad activity / strength | [Ch10 §12](10-items-and-economy.md#12-squads-and-squad-points) |
| OG / Classic trophy title | 5 trophy ranks | SPTS Classic save | [requirements.md](../tables/requirements.md#bloxy-trophy-ranks) |

---

## 10. Progression milestones

The significant milestones in order, with the gate for each. "T" = main-quest tier.

| # | Milestone | Gate | Why it matters |
|---|---|---|---|
| 1 | Leave the Safe Zone | — | Tokens (500/min) and alive time start |
| 2 | The Rock works | T3 (100 PP) | FS x10; Invisibility |
| 3 | Ice Bath | 100 BT (pays from 5) | First BT pool, x5 |
| 4 | Leg weights | T6 (1K MS + 1K PP) | MS/JF multipliers; Water Run |
| 5 | **Fly** | T9 (10K JF + 10K PP) | Sky, Crystal x100, flying meditation x10 |
| 6 | Soul Attack | T11 (100K PP) | First psychic attack |
| 7 | First Lawn | 1M PP | PP x100 |
| 8 | Volcano | 10M BT | BT x100 |
| 9 | First gang (Bully) | 50M PP (Soul Attack), or FS above a Bully's BT; the sign's 65M TP is only a guide | Shards begin; T15 |
| 10 | Presence auras wearable | 1B PP | Training bonus % |
| 11 | Blue God Star · Hell Fire Pit · Second Lawn | 1B FS / BT / PP | x2,000 / x2,000 / x10,000 |
| 12 | Squad join | 1T TP | Squad Points, Top Squads |
| 13 | The Bridge | 1T PP | PP x1M |
| 14 | Red God Star · Red Acid Pool | 10T FS / BT | x800,000 |
| 15 | **Chains** | T22 (1T FS, 25T BT, 5T PP) | BT × chain |
| 16 | **Dumbbells** | T23 (250T FS, 200T BT, 50T PP) | FS x35M+ |
| 17 | Waterfall · squad create | 1Qa PP / 1Qa TP | PP x100M |
| 18 | Hammer Strike · Sword Array | T24 / T25 | Late PvP finishers |
| 19 | Killing Intent | T29 (250Qi BT + 1Sx PP) | Last skill |
| 20 | **Badge** | T30 (400Qi FS, 2Sx BT, 24.99Sx PP) | All main quests done |
| 21 | Mind Moai | 250Sx PP | PP x60T |
| 22 | Spirit Gate · Crescent Moon | 60Sp / 15Oc PP | Last PP spots |
| 23 | Weight VII · Chain IV | 400Sp FS / 400Sx BT | Last equipment |
| 24 | Rank ΩΩΩΩ | 1No TP + 5 days alive | Last rank |

Stage-by-stage route: [Chapter 4](04-progression-walkthrough.md).

---

## 11. Settings

Menu → **Settings**. The full list with unlocks is in
[requirements.md → Settings](../tables/requirements.md#settings-and-their-unlocks).

| Group | Settings |
|---|---|
| Display | Short +Xp Text · Scientific Numbers · Number Format (1.25: Suffix 1.5Qi, Scientific 1.5e18 or Letters 1.5f) · Hide Tutorial |
| Hide your gear | Hide Equipment (T16) · Hide Wings (T18) · Hide Presence (T20) · Disable Presence (after T19, **U**). Since 1.24 they also hide skins |
| Others' visuals | Hide Other Players' Auras (1.23) |
| Combat | Prevent Damage to Squad Members · Prevent Damage to Ally Squads (1.24, off by default) · Damage Heroes · Damage Villains · Damage Innocents (1.25, all on by default; they replace the two old damage settings, such as "only damage villains") |
| Squads and trophy | Hide My Most Active / Strongest Squad Rank (1.23) · Show Classic Rank Under Name |
| Controls | Hide Touch Buttons (1.21); key rebinding in Menu → Skills (T5) |
| Removed | Hide Rank Effects (added 1.22, removed 1.23) |

---

## Glossary

Terms as players use them in SPTS. Adapted in part from the fan wiki's glossary [S19].

| Term | Meaning |
|---|---|
| **1/20 rule** | BT pools give gains from 1/20 of their requirement (with damage). FS and PP spots don't |
| **AFK** | Away from keyboard — training while you don't play. Official "Auto Train" / "Auto Rejoin" features support it |
| **AFK requirement** | The BT at which a pool stops hurting you: ~2–4× its requirement with armor, ~7.87× without (R) |
| **Alive time** | Time since your last death, counted only outside the Safe Zone. Needed for ranks |
| **Allies & Enemies** | A squad's lists (1.24): up to 10 allied squads, which must accept, and up to 20 enemy squads, which are not asked (3 and 5 before 1.25) |
| **Area** | A training spot with a multiplier (pool, star, lawn …). No area = x1 |
| **Aura** | Cosmetic glow that shows a stat's tier (12 tiers). Not the same as a presence aura |
| **Black List** | Up to 100 players saved from your Defeat Log; you are told when one is in your server (1.24) |
| **Bloxy Trophy** | Cosmetic trophy for players with an SPTS Classic save; ranks Veteran → Strongest |
| **Bonus %** | Extra FS/BT/PP gain from your presence aura, Hunt Index sets and Collection; shown in Inventory → Bonus Detail |
| **BT** | Body Toughness |
| **Chain** | BT equipment (Chain I–IV) that multiplies on top of a pool |
| **Classic** | *SPTS Classic*, the original 2018 game, preserved in a sub-place. Its data does **not** apply here |
| **Collection** | Menu tab listing every wing family and presence aura you've owned; +1 % each |
| **Conf. / labels** | T1 official · C confirmed · P partly tested · R reported · R+ reported and checked by a second site · D derived · U unverified |
| **Death training** ("suicide farming") | Training in a pool that kills you, then going back. Slowed by 1.16 |
| **Defeat Log** | Menu tab listing the players who defeated you (up to 100), how often and when (1.24) |
| **Dismantled Shards** | Ground Shard item worth 2× a normal drop |
| **DST** | Devil's Secret Training Area — the three strongest BT pools |
| **Dumbbell** | FS equipment (Weight I–VII), from Tier 23 |
| **Exclusive Shop** | City building where the Shop Keeper sells shop-only armor and presence auras |
| **FS** | Fist Strength |
| **Gang** | One of ten enemy NPC groups (Bully → Overlord) |
| **Gain** / **tick** | One stat increase; ticks happen every 0.72–1.55 s depending on the activity |
| **God Stars** | The three FS stars in the sky (Blue, Green, Red) |
| **Hunt Index** | Menu tab with each gang's drops; a full armor set shows "Activated" |
| **JF** | Jump Force |
| **Leg weights** | MS/JF equipment (100 LB → 10M TON) |
| **Main quest** / **tier** | One of Sath's 60 quests, grouped in 30 tiers |
| **MS** | Movement Speed |
| **Multi** / **token multiplier** | The per-stat multiplier you buy with tokens |
| **Mystery Merchant** | The Shard Collector's 10 Shard packs |
| **OG** | Title for players who started SPTS Classic in 2020 or earlier (since 1.26; 1.25 said before 2020; before that, everyone who played Classic before 25 Nov 2026) |
| **Pack** | A Mystery Merchant pack; one roll = one item |
| **PP** / **psy** | Psychic Power |
| **Presence aura** | Item in the Presence slot that boosts FS/BT/PP gain; needs 1B PP to wear |
| **Rank** | Cosmetic level F → ΩΩΩΩ from Total Power and alive time |
| **Recommended TP** | The Total Power a gang sign suggests |
| **Reputation** | Hero/villain score from PvP; gives titles |
| **Requirement** | The stat a spot or item needs before it works |
| **Revenge** | A hit on a player who defeated you: free for 24 h (up to 3 on one player) or bought with Tokens (1.24). Since 1.25 it follows the normal reputation rules (in 1.24 it never cost reputation) |
| **Safe Zone** | Starter street at spawn; no damage, but no tokens, alive time or Squad Points |
| **Sath** | The quest NPC, named after the creator Sathopian |
| **Shards** | Currency from gang drops; spent at the Mystery Merchant and Exclusive Shop |
| **Skin slot** | Inventory slot next to each equipment slot: wear the look of an item you own, with no stats (1.24) |
| **Soul Attack PP** | The PP a zone sign says you need for Soul Attack there (10× the enemies' PP) |
| **Squad** | Player group of up to 100; join at 1T TP, create at 1Qa TP |
| **Squad Points** | Weekly squad score from alive minutes and quests |
| **TP** | Total Power (all five stats added) — or, in chat, Teleport |
| **Tokens** | Main currency: 500 per minute outside the Safe Zone; buys token multipliers |
| **"Too heavy!"** | Message when a leg weight needs more MS/JF than you have |
| **"Too weak!"** | Message when your hit does under 1 % of a monster's HP (1.22) |
| **VIP** | Paid perk: doubles quest and purchased tokens. Since 1.25 the quest panels say "VIP x2", and VIP held in Classic on 10 Dec 2026 is added once |
| **Work** | In Chapter 12: minutes of training needed at token x1 with no bonus |
| **Zen Temple** | The Floating Zen Temple in the sky with the 10 PP spots |

---

### Sources for this chapter

This chapter indexes the tables; each table lists its own sources. Directly cited here:

- **S13** SPTS Wiki: Multipliers — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S17** SPTS Wiki: Gangs and NPC pages — <https://superpowertrainingsimulator.wiki/wiki/gangs>
- **S19** SPTS Wiki: Glossary — <https://superpowertrainingsimulator.wiki/wiki/glossary>
