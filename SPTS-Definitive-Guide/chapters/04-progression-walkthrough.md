# Part IV — Complete Progression Walkthrough

> **Applies to:** new SPTS (place 2202352383), v1.24, researched 2026-12-10.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).
> Time estimates are **derived (D)** from documented tick speeds and prices; your real times
> depend on your token multipliers, bonuses, deaths and server conditions.

This walkthrough takes a brand-new account to the end of Sath's quest chain and beyond. The
stages are defined by **real unlock gates** in the game, not by arbitrary numbers.

**Stage map**

| Stage | Name | Starts when | Ends when (gate) | Sath tiers |
|---|---|---|---|---|
| 0 | [Absolute beginner](#stage-0--absolute-beginner-first-15-minutes) | you join | Tier 3 done → Rock works | 1–3 |
| 1 | [Early game](#stage-1--early-game-rock--fly) | Rock works | **Fly** (Tier 9) | 4–9 |
| 2 | [Developing player](#stage-2--developing-player-fly--1m) | Fly | 1M FS/BT/PP (Tier 12) + First Lawn | 10–12 |
| 3 | [Mid game](#stage-3--mid-game-1m--1b) | 1M | **1B** in FS, BT, PP (Tiers 13–18) | 13–18 |
| 4 | [Late game](#stage-4--late-game-1b--25t) | 1B | **Chains** (Tier 22: 25T BT) | 19–22 |
| 5 | [Advanced](#stage-5--advanced-25t--100qa) | Chains | Sword Array (Tier 25: 100Qa PP) | 23–25 |
| 6 | [Endgame](#stage-6--endgame-tier-26-and-beyond) | Tier 26 | Tier 30 badge → open-ended | 26–30 |

```mermaid
flowchart TB
  subgraph R1["Stages 0–1 · join to Fly"]
    direction LR
    A["Join"] --> B["T1–T3<br/>20 FS/BT · 20 MS/JF · 100 PP"] -->|"Rock x10 · Invisibility"| C["T4–T8<br/>1K stats · Weights · Teleport"] -->|"10K JF + 10K PP"| D(("FLY<br/>T9"))
  end
  subgraph R2["Stages 2–4 · Fly to Chains"]
    direction LR
    E["Crystal x100<br/>fly-meditate x10"] --> F["1M<br/>First Lawn · Volcano<br/>T12 Conceal Aura"] --> G["1B<br/>Blue God Star · Hell Fire Pit<br/>Second Lawn · Presence auras"] --> H["10T<br/>Red God Star · Red Acid Pool<br/>Bridge (1T PP)"]
  end
  subgraph R3["Stages 5–6 · Chains to the badge"]
    direction LR
    I(("CHAINS<br/>T22")) -->|"250T FS"| J(("DUMBBELLS<br/>T23")) --> K["T24–T25<br/>Hammer Strike · Sword Array"] --> L["T26–T30<br/>Qi–Sx stats · 10 Rogue"] --> M(("Badge<br/>Completed All<br/>Sath's Quests"))
  end
  R1 -->|"Fly opens the sky"| R2 -->|"25T BT"| R3
```

*Figure 4.1 — The road from joining to the badge, by stage. Circles are the big unlock gates; arrow labels are the stat each gate needs. Static image: [progression-stages.svg](../assets/diagrams/progression-stages.svg).*

---

## Before you start: five rules that save hours

1. **Leave the Safe Zone to earn.** Tokens (500/min), alive time and Squad Points only count
   outside the starter street. [S10, S13]
2. **Spend tokens immediately** on token multipliers — every purchase doubles a stat's gains,
   and early ones cost almost nothing (x32 costs 3,800 tokens in total). [S13]
3. **Train Psychic Power early.** It's the slowest stat (1.5 s ticks, no area until 1M) and it
   gates Fly, Soul Attack, presence auras and most late quests. [S11, S15]
4. **Never stand on an area below its requirement** (except BT areas from 1/20). [S12]
5. **Keep Body Toughness ahead of the FS of the players around you.** Someone with 10× your
   BT in FS can one-shot you. [S11]

---

## Stage 0 — Absolute beginner (first ~15 minutes)

**Main objectives**
1. Talk to **Sath** (next to the Safe Zone, by the Rock) and accept the first main quest. [S15]
2. Complete Tiers 1–3: **20 FS + 20 BT → 20 MS + 20 JF → 100 PP**.

**Step by step**

| Step | Do this | Why |
|---|---|---|
| 1 | Walk out of the Safe Zone (the starter street) | Tokens only flow outside it |
| 2 | Select the **training punch** (hotbar slot 1) and click until 20 FS | Tier 1 part 1 |
| 3 | Select **push-ups** and do 20 BT | Tier 1 part 2 |
| 4 | Run until 20 MS and jump until 20 JF | Tier 2 — unlocks the **Psychic Power tool** |
| 5 | Equip the Psychic Power tool and meditate to 100 PP | Tier 3 — unlocks **Invisibility** (T key) and makes **the Rock** work |
| 6 | Open the **Menu** (yellow button, bottom right) and buy **x2, x4, x8** for PP or BT with your first tokens | Doubles your gains each time |

**Stat priorities:** whatever the current quest asks; after Tier 3, PP and BT.
**Methods:** air punch, push-ups, running, jumping, ground meditation. **Locations:** spawn.
**Important upgrades:** first token multipliers (x2 = 100, x4 = 200, x8 = 500 tokens). [S13]
**Powers:** Invisibility (Tier 3).
**Common mistakes:** staying in the Safe Zone (no tokens); punching with the *Punch skill*
(C) instead of the training punch (doesn't train).
**Bottleneck:** none — tiers 1–3 take minutes.
**Move on when:** Sath's Tier 3 is done (100 PP) — the Rock now gives x10 FS.

---

## Stage 1 — Early game (Rock → Fly)

**Main objectives:** finish **Tiers 4–9** and unlock **Fly** (10K JF + 10K PP). [S15]

| Tier | Task | Reward |
|---|---|---|
| 4 | 1K FS | Energy Sphere Punch (R key) |
| 5 | 1K BT | Damage Reflection (passive) + key rebinding |
| 6 | 1K MS + 1K PP | **Water Run** + **leg Weights** |
| 7 | 1K JF | Speed while AFK |
| 8 | 10K MS | **Teleport** (V) |
| 9 | 10K JF + 10K PP | **Fly** (double jump) |

**Recommended order**

1. **FS at the Rock** (x10) → 1K FS (Tier 4) takes seconds with even x8.
2. **BT:** push-ups to **100 BT**, then the **Ice Bath** (x5) at the **City Port** — Sath's
   early quests point you there. At **10K BT** switch to the **Fire Bath** (x10). Both already
   pay from 1/20 of their requirement (5 / 500 BT). [S12]
3. **Tier 6** gives leg weights (the wiki's Weights page says you get them when you *accept* the tier): wear **100 LB** (needs 100 MS + 500 JF, x2), then **1 TON**
   (5K MS + 10K JF, x5) when possible. [S12]
4. **JF and PP to 10K** for Fly. Meditate on the ground (x1) with a decent PP multiplier, and
   jump with your heaviest usable weight (or use a Gym trampoline). [S12]

**Token plan (D):** the first ~30,000 tokens (1 hour outside the Safe Zone) can buy, for
example, **x128 PP** (18,800) + **x32 BT** (3,800) + **x32 FS** (3,800) + x16 JF (1,800).

**Training locations:** the Rock (park next to spawn); City Port (brick warehouse with garage
doors); the Gym (AFK MS/JF).
**Important powers:** Energy Sphere Punch, Damage Reflection, Teleport, Fly.
**Strategies:** let BT tick in the Ice/Fire Bath while you actively punch the air there — the
pool keeps training BT (see [Chapter 3 §9](03-training-encyclopedia.md#9-training-combinations)).
**Common mistakes:** wearing a weight that's too heavy ("Too heavy!" = no XP); neglecting PP
and getting stuck at the Fly gate; training at the Rock with low BT.
**Bottleneck:** **10K PP** — ground meditation is x1 and ticks every 1.5 s. Fix: buy PP
multipliers first. With x128: 10K PP ≈ 2 minutes (D: 10,000 ÷ (128 × 39.7/min)).
**Move on when:** you can **Fly** (Tier 9 complete).

---

## Stage 2 — Developing player (Fly → 1M)

Fly changes everything: the **Crystal** (x100 FS, cloud above the Tornado) and **flying
meditation** (x10 PP) become available, and every island is in reach. [S12, S14]

**Main objectives:** Tiers 10–12 — **100K FS** (Bullet Punch), **100K PP** (Soul Attack),
**1M FS + 1M BT + 1M PP** (Conceal Aura). Reach **1M PP** to unlock the **First Lawn** (x100)
on the Floating Zen Temple. [S15, S12]

| Stat | Do this | Target |
|---|---|---|
| FS | Punch the **Crystal** (x100) | 1M (Tier 12) → keep going to 1B |
| BT | Fire Bath → **Iceberg** (100K, x20) → **Tornado** (1M, x50) | 1M (Tier 12), then 10M |
| PP | **Meditate while flying** (x10) → **First Lawn** at 1M (x100) | 1M |
| MS/JF | 10 TON (10K/20K) → 100 TON (50K/50K) → 1K TON (250K/250K) | 500K MS for Tier 14 later |

**Unlocks this stage:** Bullet Punch (Tier 10, F key), Soul Attack (Tier 11, B key),
Conceal/Reveal Aura (Tier 12). [S14]
**Strategies:** use **Water Run** or Fly to reach the Iceberg and Tornado; train early in the
next BT area (from 1/20 of its requirement) when you're actively playing; AFK only where
you're ~4× above the requirement.
**Common mistakes:** stacking flying meditation on a Zen spot (doesn't stack); landing on the
Zen Temple below 1M PP (you take damage there and gain nothing).
**Bottleneck:** PP from 10K to 1M at x10. With x1,024: 1M ÷ (10 × 1,024 × 39.7/min) ≈ 2.5 min;
with x128 ≈ 20 min (D).
**Move on when:** Tier 12 is done (1M FS/BT/PP) and the First Lawn works for you.

---

## Stage 3 — Mid game (1M → 1B)

**Main objectives:** Tiers 13–18 and **1B in FS, BT and PP**. This stage introduces **gangs**,
**Shards** and **Dash**. [S15]

| Tier | Task | Reward |
|---|---|---|
| 13 | 10M BT + 10M PP | 4,250 tokens each |
| 14 | 50M FS + 500K MS | **Dash** |
| 15 | 100M BT + **defeat 10 City Bullies** | 150 Shards |
| 16 | 500M PP | Collection Reward + Hide Equipment |
| 17 | 1M MS + 1M JF + 1B PP | **Beginner Wings** |
| 18 | 1B FS + 1B BT | Hide Wings setting |

**Where to train**

| Stat | Areas |
|---|---|
| FS | Crystal → **Blue God Star at 1B** (x2,000) |
| BT | **Volcano** (10M, x100) → **Hell Fire Pit** in the Devil's Secret Training Area from **50M** (1/20 of 1B; x2,000) |
| PP | First Lawn (x100) → **Second Lawn at 1B** (x10,000) |
| MS/JF | 1K TON → **10K TON** (needs 1M MS + 1M JF) for Tier 17 |

**Your first gang: City Bullies (Tier 15).** The **Bully** gang (Tier 1) is at **Diamond
Motor** on the city island; 10 spawn per group; recommended Total Power **65M**; Soul Attack
works from **50M PP**. The gang sign tells you how much of your punch lands (Easy / Hard /
Extreme / Impossible). Kill 10 for the quest. Each kill drops **Shards** (3, 90 % chance) or
an **Iron armor piece** (10 %). [S17, S16]

**Start the Shard economy**
- Spend Shards at the **Shard Collector** (park in the middle of the city) on **Pack 1**
  (50 Shards: Demon Wings 78 %, Eye of Abyss 12.8 %, Darkness 9.2 %). [S17]
- Wings add damage (Demon T1 +50 % → T4 +150 %), which speeds up farming. Every new wing or
  presence aura adds +1 % to the Collection. [S16]
- **Presence auras can't be worn until 1B PP** — but you can collect them now. [S16]

**Strategies:** from 50M BT, death-train in the Hell Fire Pit when you are playing actively
(break-even analysis in [Chapter 3 §8.2](03-training-encyclopedia.md#82-death-training-after-update-116));
farm Bullies with Soul Attack if your PP is ≥ 50M.
**Common mistakes:** walking into the Gangster zone (Tier 2, recommended 12B TP) too early;
AFKing in the Hell Fire Pit below ~4B BT; spending Shards on high packs before you can farm them.
**Bottleneck:** **1B PP** (Tier 17 and presence-aura gate). First Lawn with x16,384 ≈ 15 min
(D); with x1,024 ≈ 4 h (D).
**Move on when:** FS, BT and PP are all ≥ **1B** (Tier 18 done) — the Blue God Star, Hell
Fire Pit and Second Lawn all work, and you can wear presence auras.

---

## Stage 4 — Late game (1B → 25T)

**Main objectives:** Tiers 19–22 — **100B PP** (Disciple Presence), **10B FS + 100B BT**,
**100B FS + 6T BT + 500B PP**, then **1T FS + 25T BT + 5T PP** for **Chains**. [S15]

| Stat | Areas (requirement → multiplier) |
|---|---|
| FS | Blue God Star → **Green God Star** (100B, x40,000) → **Red God Star** (10T, x800,000) |
| BT | Hell Fire Pit → **Green Acid Pool** (100B, x40,000) → **Red Acid Pool** (10T, x800,000) |
| PP | Second Lawn → **The Bridge** (1T, x1,000,000) |
| MS/JF | 100K TON (5M/5M) → 1M TON (25M/25M) → 10M TON (100M/100M) |

**Equip a presence aura** (you now have 1B PP): the best one you own boosts FS, BT and PP gains
(e.g. Darkness +10 %, Holy Beacon +560 %). Tier 19 adds **Disciple Presence** to your
Collection; worn, its reported +2 % (R) is less than any pack aura gives. [S16]

**Gang progression:** Gangster (Construction Site, 12B TP) → Crusher (Campfire, 1.03T) →
Scarface (Storm Island, 7.8T). Complete armor sets in the **Hunt Index** for permanent HP and
+1 % training bonuses (Crusher onwards). [S17, S16]

**Strategies:**
- Tier 21's 6T BT is usually the hardest number — keep BT AFK running in the best safe pool.
- Tier 20 needs 100B BT but only 10B FS; Tier 21 needs 100B FS — plan God Star time accordingly.
- Buy wings packs that you can afford repeatedly (Pack 2–4) rather than one expensive roll.
**Common mistakes:** neglecting PP (Tier 22 wants 5T PP; Tier 23 wants 50T PP); AFKing in the
Red Acid Pool right at 10T (AFK needs ~2–4×).
**Bottleneck:** **25T BT** for Chain I. Green Acid → Red Acid at x16,384 ≈ 5.3 h (D).
**Move on when:** Tier 22 is done — you have **Chain I**.

---

## Stage 5 — Advanced (25T → 100Qa)

**Main objectives:** Tiers 23–25. [S15]

| Tier | Task | Reward |
|---|---|---|
| 23 | 250T FS + 200T BT + 50T PP | **Dumbbells** (Weight I) |
| 24 | 5Qa FS + 3Qa BT + 2Qa PP | **Hammer Strike** |
| 25 | 100Qa PP | **Sword Array** |

**Equipment takes over**
- **Chain I** restarts the BT ladder: train in the Ice Bath (needs 25T with Chain I), then each
  next area as you reach it (Fire Bath 66.25T … Red Acid 22.94Qa). Each area is 2× the last. [S12]
- **Weight I** dumbbell (250T FS, x35M) replaces the Red God Star (x800K).
- **Lift your dumbbell while standing in your chain's BT area** — trains FS and BT together. [S10]
- PP: The Bridge → **Waterfall at 1Qa** (x100M) → **Spirit Lantern at 100Qa** (x2B).

**Gangs:** The Bolt (Old Runic, 420T TP) → Primal (Sky Hideout, 41.5Qa TP). Shard drops jump to
125 and 350 per kill. [S17]
**Strategies:** equip Chain II as soon as you can wear it: at **60Qa BT** since 1.24, the BT at
which it starts training in the Ice Bath (before 1.24 it could be worn from 30Qa but trained
nothing until 60Qa). Don't swap chain ↔ dumbbell rapidly (patched; wait 2 s).
**Common mistakes:** trying to death-train with a chain (no gain below requirement); expecting
Hammer Strike to work on strong players (needs 100× their FS).
**Bottleneck:** **100Qa PP** for Sword Array — Waterfall → Spirit Lantern takes about **25 h** at
x16,384 without bonus, and over two weeks at x1,024 (D, [Chapter 12 §7](12-advanced-strategies.md#7-progression-bottlenecks-in-numbers)); presence bonuses matter a lot here.
**Move on when:** Tier 25 is done.

---

## Stage 6 — Endgame (Tier 26 and beyond)

**Remaining main quests** [S15]

| Tier | Task | Reward |
|---|---|---|
| 26 | 250Qa FS + 2Qi PP + **100M MS + 100M JF** | tokens |
| 27 | 200Qa BT + 20Qi PP | tokens |
| 28 | 10Qi FS + 5Qi BT + **defeat 10 Rogue** | tokens |
| 29 | 250Qi BT + 1Sx PP | **Killing Intent** |
| 30 | 400Qi FS + 2Sx BT + 24.99Sx PP | Badge **"Completed All Sath's Quests"** |

- **Tier 26's 100M MS/JF** surprises many players: wear the **1M TON** weight (25M MS + 25M JF)
  and AFK in the Gym. The 10M TON needs 100M MS & JF, which is the target itself.
- **Rogue** (Tier 7 gang) is at **Fire and Ice**, a camp at the edge of the sandbank;
  recommended TP **21.5Qi**, Soul Attack from **100Qi PP**; 4 per group; 1,000 Shards per drop. [S17]
- Only **473 players** had the Tier-30 badge on 9 Dec 2026 at 04:49 UTC (131 of them earned it in the
  previous 24 hours; Roblox shows a 0.001 % win rate). [S04]

**Open-ended goals after Tier 30**

| Goal | Requirement |
|---|---|
| Red-tier equipment | Weight VII (400Sp FS), Chain IV (Ice Bath 399.9Sx → Red Acid 367Sp) |
| Top PP spots | Mind Moai 250Sx, Spirit Gate 60Sp, **Crescent Moon 15Oc** |
| Hardest gangs | Slayer (490Qi TP), Champion (60Sx), **Overlord (204Sp)** — Overlord drops 50,000 Shards |
| Best wings / auras | Pack 10 (800K Shards/roll): Archdemon Wings (+550 → +900 %), Void (+1000 %, 1.5 %) |
| Ranks | ΩΩΩΩ: 1No Total Power + 5 days alive |
| Squads | Create one at 1Qa TP; Top Squads boards |
| Reputation | Savior of Worlds (+100,000) or Harbinger of Doom (−100,000) |

**Bottleneck:** PP. Tier 30 asks for **24.99Sx PP** — 12.5× more than its BT requirement. The
Life Tree (1Sx, x800B) is where all of this is earned; the Mind Moai (250Sx) only comes after Tier 30.

---

## Quick reference: stage-by-stage checklist

| Stage | You're done when… | Typical next purchase |
|---|---|---|
| 0 | 100 PP, Rock works | x8 on PP/BT |
| 1 | Fly unlocked | x128–x512 on PP, BT, FS |
| 2 | 1M FS/BT/PP | x1,024+ on main stats |
| 3 | 1B FS/BT/PP | Pack 1–2 rolls; x4,096–x8,192 |
| 4 | Chain I | Better presence aura; x16,384+ |
| 5 | Sword Array | Chain II/III progress; Pack 5–7 |
| 6 | Tier 30 badge | Long-term multipliers, Pack 8–10, rank alive time |

---

### Sources for this chapter

- **S04** Roblox Badges API (Completed All Sath's Quests) — <https://badges.roblox.com/v1/badges/568470027249151>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats — <https://superpowertrainingsimulator.wiki/wiki/stats>
- **S12** SPTS Wiki: Training Areas, Weights, Dumbbells and Chains — <https://superpowertrainingsimulator.wiki/wiki/training-areas>
- **S13** SPTS Wiki: Multipliers, Tokens — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Main Quests — <https://superpowertrainingsimulator.wiki/wiki/main-quests>
- **S16** SPTS Wiki: Presence Auras, Armor, Wings — <https://superpowertrainingsimulator.wiki/wiki/presence-auras>
- **S17** SPTS Wiki: Gangs, Shard Collector — <https://superpowertrainingsimulator.wiki/wiki/gangs>
- **S19** SPTS Wiki: Beginner's Guide — <https://superpowertrainingsimulator.wiki/wiki/beginners-guide>
