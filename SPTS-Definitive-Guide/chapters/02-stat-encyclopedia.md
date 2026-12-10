# Part II — Complete Stat Encyclopedia

> **Applies to:** new SPTS (place 2202352383), v1.25, researched 2026-12-10.
> Confidence labels **T1 / C / P / R / D / U** are explained in
> [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

The new SPTS keeps the five stat *names* from Classic, but every number below is from the
**new** game. The new game has exactly **five trainable stats**, plus several derived values.

**In this chapter**

- [Overview table](#overview-table)
- [Fist Strength (FS)](#fist-strength-fs)
- [Body Toughness (BT)](#body-toughness-bt)
- [Movement Speed (MS)](#movement-speed-ms)
- [Jump Force (JF)](#jump-force-jf)
- [Psychic Power (PP)](#psychic-power-pp)
- [Total Power (TP)](#total-power-tp)
- [Secondary and hidden values](#secondary-and-hidden-values)
- [Similar-looking stats explained](#similar-looking-stats-explained)
- [Stat relationships at a glance](#stat-relationships-at-a-glance)

---

## Overview table

| Stat | Short | Tick (s) | Best area / gear | Main uses | Defends | Conf. |
|---|---|---|---|---|---|---|
| Fist Strength | FS | 0.72 | Red God Star x800,000 → Dumbbell Weight VII x1.8Qa | Punch & energy attacks | — | C (Weights V–VII multipliers R+) |
| Body Toughness | BT | 0.72 (push-ups) / 1.27 (areas) | Red Acid Pool x800,000 → Chains I–IV | Max HP, damage reduction, reflection | FS attacks | C |
| Movement Speed | MS | ~1.5 | 10M TON leg weight x1,000 | Run speed, Teleport distance | — | C/P |
| Jump Force | JF | ~1.03–1.15 | 10M TON leg weight x1,000 | Jump height, flight speed | — | C/P |
| Psychic Power | PP | ~1.5 | Crescent Moon x400Qa (15Oc PP) | Psychic attacks, invisibility, presence-aura gate | Psychic attacks | C/P |

Sources: S11, S12, S13.

---

## Fist Strength (FS)

| Field | Detail |
|---|---|
| **Official name** | Fist Strength |
| **Description** | "Decides how much damage your punches and energy attacks do." [S11] |
| **Purpose** | Your offensive stat for physical/energy attacks; also needed for many main quests. |
| **What it affects** | Damage of **Punch**, **Energy Sphere Punch**, **Bullet Punch**, **Hammer Strike**; the size/tier of Energy Sphere (10 tiers) and Bullet Punch (6 tiers); your FS aura (12 tiers); gang-sign difficulty ("Easy" when your FS exceeds the gang's BT). [S11, S14, S17] |
| **How to increase it** | Use the **training punch** — hotbar slot 1 (this is *not* the Punch skill, which only hits players). Punch the air, a FS object, or swing a dumbbell. [S11] |
| **Training methods** | Air punch (x1) · Rock (x10) · Crystal (x100) · Blue God Star (x2,000) · Green God Star (x40,000) · Red God Star (x800,000) · Dumbbells Weight I–VII (x35M → x1.8Qa). [S12] |
| **Locations** | Rock: park next to spawn. Crystal: cloud above the Tornado. God Stars: sky (Blue ≈ Zen Temple height in a corner; Green above the Iceberg; Red highest point above the map centre). See [Chapter 7](07-world-and-locations.md). |
| **Requirements** | Rock: finish Main Quest Tier 3. Crystal: none, but you need Fly to reach it. Blue/Green/Red God Star: **1B / 100B / 10T FS**. Dumbbells: from Main Quest Tier 23; Weight I needs **250T FS**. [S12, S15] |
| **Multipliers & bonuses** | Area or dumbbell × FS token multiplier × (1 + presence + Hunt Index + Collection bonus). Storm King presence aura gives +250 % FS gain. [S13, S16] |
| **Combat applications** | Damage dealt by FS attacks is blocked by the target's BT; **FS ≥ 10× target BT** can one-shot. Hammer Strike needs your FS ≥ 100× the target's FS. Wings add % damage. [S11, S14] |
| **Relationships** | Counters BT (and is countered by it). Needed with BT/PP in quest tiers 12, 18, 20–24, 26, 28, 30. |
| **Progression importance** | ★★★★★ — gates God Stars, Bullet Punch (100K), Dash (50M + 500K MS), and most late quests; useful for farming gangs (out-FS their BT, or use Soul Attack with 10× their PP). |
| **Efficient strategies** | Train at the Rock immediately after Tier 3; get Fly and move to the Crystal (10× better); buy token multipliers for the stat your next quest tier is waiting on, usually PP ([Chapter 12 §3](12-advanced-strategies.md#3-spending-tokens)). Lift a dumbbell **while standing in a BT pool** to train FS and BT at the same time (confirmed still working in 1.21). [S10, S11] |
| **Common mistakes** | Punching a God Star before its requirement (costs HP, gives nothing). Using the Punch skill (C) to train — it doesn't train FS. Training at the Rock with low BT (it's a PvP hotspot). [S11, S12] |
| **Caps / limits** | No cap documented. Tick speed fixed at ~0.72 s (~83 per minute) regardless of area or dumbbell. [S13] |

**Tick speed note.** Measured 0.717 s; multiple long tests (34, 21, 10 minutes) gave
0.70–0.73 s; a count gave 83 gains in minute 1 and 167 after two minutes. [S13, C]

---

## Body Toughness (BT)

| Field | Detail |
|---|---|
| **Official name** | Body Toughness |
| **Description** | "Gives you more health and protects you against punches." [S11] |
| **Purpose** | Survival: more HP, less damage from FS attacks, and passive damage reflection. |
| **What it affects** | Max HP; damage taken from **FS attacks only**; **Damage Reflection** strength; which BT areas are safe to AFK in; the "too heavy" threshold for chains. Does **not** reduce psychic damage. [S11, S14] |
| **How to increase it** | Push-ups (BT tool, x1) or — far faster — stand in (or fly over) a dangerous BT area. Later, wear a **chain**. [S11, S19] |
| **Training methods** | Push-ups x1 · Ice Bath x5 · Fire Bath x10 · Iceberg x20 · Tornado x50 · Volcano x100 · Hell Fire Pit x2,000 · Green Acid Pool x40,000 · Red Acid Pool x800,000 · Chains I–IV on top of any area. [S12] |
| **Locations** | Ice & Fire Bath: City Port (brick warehouse in the city). Iceberg, Tornado, Volcano: islands in the sea. Hell Fire Pit, Green & Red Acid Pools: Devil's Secret Training Area (DST). |
| **Requirements** | Ice Bath 100 · Fire Bath 10K · Iceberg 100K · Tornado 1M · Volcano 10M · Hell Fire Pit 1B · Green Acid 100B · Red Acid 10T. You already **gain from 1/20** of a requirement (while taking damage); you stop taking damage at about **4×** (2–4× with armor; ~7.87× with none). Chain I from Main Quest Tier 22 (25T BT). [S12] |
| **Multipliers & bonuses** | Area × chain (if worn) × BT token multiplier × (1 + bonus %). Angel Light presence: +250 % BT gain; Frost Wraith presence: +50 % BT/MS/JF (R; not yet sold; open question A13). Armor % HP increases survivability in areas. [S12, S16] |
| **Combat applications** | Blocks FS attacks; **≥10× attacker's FS → 100 % reflected**, 5× → ~50 % reflected; an attacker with ≥10× your BT in FS can one-shot you. Armor HP stacks on top. [S11, S14] |
| **Relationships** | Opposes FS. Paired with FS and PP in many quest tiers. BT alone is useless against Soul Attack / Sword Array / Killing Intent. |
| **Progression importance** | ★★★★★ — survival everywhere outside the Safe Zone, AFK safety, chains (endgame), quest tiers 5, 12, 13, 15, 18, 20–24, 27–30. |
| **Efficient strategies** | Skip push-ups as soon as you have 100 BT (Ice Bath is already ~2.8× faster per minute). Move up early: an area pays from 1/20 of its requirement. After update 1.16, death-training still works but you must walk back after each death (see [Chapter 3](03-training-encyclopedia.md#82-death-training-after-update-116)). Stack armor HP to AFK with less BT. |
| **Common mistakes** | AFKing at exactly the requirement (you'll die); expecting BT to stop Soul Attack; death-training with a chain (gives **nothing** below requirement); leaving the Safe Zone with low BT near the Rock. |
| **Caps / limits** | No cap documented. In an area, ticks are slower (1.27 s vs 0.72 s) — BT is the only stat where the area changes tick speed. [S13] |

---

## Movement Speed (MS)

| Field | Detail |
|---|---|
| **Official name** | Movement Speed |
| **Description** | "Decides how fast you run and how far you can teleport." [S11] |
| **Purpose** | Ground mobility and Teleport range; quest requirement. |
| **What it affects** | Running speed (stops growing at a cap — value unknown), **Teleport** distance. Does **not** affect flight speed. [S11, S14] |
| **How to increase it** | Run. Wear leg weights to multiply gains. Use the Gym **AFK MS treadmills** to train while idle. [S12] |
| **Training methods** | Running x1 · leg weights x2 → x1,000 (9 weights) · Gym treadmill (x1 area; weight still applies). There are **no MS training areas**. [S12] |
| **Locations** | Anywhere; the Gym (grey "GYM" building in the city) for AFK. |
| **Requirements** | Leg weights from Main Quest Tier 6. Each weight needs both MS **and** JF (e.g. 10 TON: 10K MS + 20K JF). [S12] |
| **Multipliers & bonuses** | Weight × MS token multiplier. Presence auras do **not** boost MS. The one reported exception is **Frost Wraith** (+50 % BT, MS, JF; R): it is not sold yet, and the wiki elsewhere says every aura boosts FS/BT/PP only (open question A13). [S13, S16] |
| **Combat applications** | Running away/positioning; longer Teleports for escapes; Dash needs 500K MS (Tier 14). |
| **Relationships** | Shares the weight system with JF. Teleport is shortened while wearing weights (reported). [S14] |
| **Progression importance** | ★★★☆☆ — gates Water Run (1K), Teleport (10K), Dash (500K), Beginner Wings (1M), quest Tier 26 (100M) and weekly quests (100M). |
| **Efficient strategies** | Keep the heaviest weight you can wear on while doing other things; AFK on a treadmill when you can't play actively. Raise MS and JF together because weights need both. |
| **Common mistakes** | Wearing a weight above your stats ("Too heavy!" — no XP and you move at minimum speed). Believing MS makes you fly faster. |
| **Caps / limits** | Run speed caps (value **U**). Last weight 10M TON needs 100M MS & JF. |

**Tick:** ~1.55 s recorded (1.545 s), ~1.5 s by manual count. [S11, S13]

---

## Jump Force (JF)

| Field | Detail |
|---|---|
| **Official name** | Jump Force |
| **Description** | "Decides how high you jump and how fast you fly." [S11] |
| **Purpose** | Vertical mobility and **flight speed**; the Fly unlock. |
| **What it affects** | Jump height (stops growing at about **2M JF**), then only **flight speed** (up to a cap). [S11] |
| **How to increase it** | Jump; wear leg weights; AFK on the Gym **trampolines** ("AFK JP"). |
| **Training methods** | Jumping x1 · leg weights x2 → x1,000 · Gym trampoline (x1 area). No JF areas. [S12] |
| **Locations** | Anywhere; the Gym for AFK (trampolines give the steadiest ticks). |
| **Requirements** | Same weight table as MS (each weight needs both). [S12] |
| **Multipliers & bonuses** | Weight × JF token multiplier; the only reported aura bonus is Frost Wraith's +50 % (R; not sold yet; open question A13). |
| **Combat applications** | Chasing/escaping in the air; reaching sky areas quickly. |
| **Relationships** | **Fly** needs 10K JF + 10K PP (Tier 9). Shares weights with MS. |
| **Progression importance** | ★★★★☆ — Fly is the biggest early unlock; Speed while AFK (1K JF, Tier 7). |
| **Efficient strategies** | Push JF to 10K early alongside PP to unlock Fly fast; afterwards keep it near MS so you can wear heavier weights. Training on a trampoline is more regular than jumping outdoors. |
| **Common mistakes** | Training PP and forgetting JF (Fly needs both); expecting jump height to keep growing past ~2M. |
| **Caps / limits** | Jump height ~2M JF (R); flight speed cap (value **U**). |

**Tick:** 1.03 s recorded on a trampoline; ~1.15 s by manual count outdoors (a second site also reports 1.15 s as checked). Treat JF-per-minute figures as a **range** until re-timed — open question [B8](../research/unresolved-questions.md). [S11, S13, S20]

---

## Psychic Power (PP)

| Field | Detail |
|---|---|
| **Official name** | Psychic Power |
| **Description** | "Powers psychic skills, invisibility and your defence against psychic attacks." [S11] |
| **Purpose** | Psychic offence, stealth, defence against psychic attacks, and the gate for presence auras. |
| **What it affects** | **Invisibility** (you're hidden from players with less PP, and since 1.24 completely hidden from those with under 1/1,000 of yours; you see invisible players with less PP), **Soul Attack** (needs 10× target PP), **Sword Array**, **Killing Intent**, psychic damage reduction, wearing a **presence aura (1B PP)**, monsters ignoring you while invisible (much higher PP). [S11, S14, S16] |
| **How to increase it** | Meditate with the **Psychic Power tool** (from Main Quest Tier 2). Meditating sits you down. |
| **Training methods** | Meditate x1 · **meditate while flying x10** · Floating Zen Temple spots x100 → x400Qa (10 spots). [S12] |
| **Locations** | The Floating Zen Temple (sky island; Fly required): First Lawn, Second Lawn, Bridge, Waterfall, Spirit Lantern, Yin Yang Lawn, Life Tree, Mind Moai, Spirit Gate, Crescent Moon. |
| **Requirements** | 1M · 1B · 1T · 1Qa · 100Qa · 10Qi · 1Sx · 250Sx · 60Sp · 15Oc. Below a requirement you take damage and gain nothing. [S12] |
| **Multipliers & bonuses** | Spot × PP token multiplier × (1 + bonus). Flying x10 does **not** stack with Zen Temple spots. Magic presence +250 % PP. [S12, S16] |
| **Combat applications** | Soul Attack ignores BT; Sword Array needs 100× the target's PP to do any damage (not a one-shot); Killing Intent at 1,000,000× PP; seeing through invisibility. [S14] |
| **Relationships** | Defends only against psychic attacks; BT doesn't help there. Paired with JF for Fly; with MS for Water Run; with FS/BT for many tiers. |
| **Progression importance** | ★★★★★ — Invisibility (100), Fly (10K), Soul Attack (100K), presence auras (1B), the longest quest requirements (24.99Sx PP in Tier 30). |
| **Efficient strategies** | PP is the slowest stat early (1.5 s ticks and no area until 1M) — start it early, buy PP multipliers early, and meditate **in the air** as soon as you can fly. Some players buy multipliers in the order PP → BT → FS (hardest stat first). [S13] |
| **Common mistakes** | Sitting on a Zen spot below its requirement (damage, no gain); thinking PP increases flight speed (it doesn't); neglecting PP and getting one-shot by Soul Attack. |
| **Caps / limits** | None documented. Crescent Moon (15Oc) is the highest known spot. |

**Tick:** 1.51 s (measured 1.514 s; 397 gains in 600 s on the Yin Yang Lawn). [S11, S13]

---

## Total Power (TP)

| Field | Detail |
|---|---|
| Definition | **FS + BT + MS + JF + PP** [S11] |
| Used for | Ranks (100 TP for E … 1No for ΩΩΩΩ); squad join (1T) / create (1Qa); gang "Recommended TP"; Bloxy Trophy "Trophy failed!" check (>1,000× TP) [S16, S17] |
| Caveat | TP hides lopsided builds — the gang difficulty label (since 1.15) looks at **your FS vs their BT** and **your PP vs their PP**, not TP. [S10] |

## Secondary and hidden values

| Value | How it works | Conf. |
|---|---|---|
| **Max HP** | Raised by BT; increased by armor (% HP per piece, up to +910 % for a full Overlord set since 1.25, +800 % before; +100 % for top shop pieces). Exact BT→HP formula not published. | C / U (formula) |
| **Damage bonus %** | Wings (+50 % … +900 %) + wing Collection (+1 %/pair) + Gangster set (+5 %). Multiplies punches and Soul Attack. | C |
| **Training bonus %** | Presence aura + presence Collection (+1 %/aura) + Hunt Index set bonuses (+1 % … +3 %). FS/BT/PP only; Frost Wraith's reported MS/JF bonus would be the one exception (R, aura not sold yet). | C |
| **Reputation** | Hero/villain score from PvP; 44 titles. | R |
| **Alive time** | Time since your last death, outside the Safe Zone; used by ranks. | C |
| **Skill level (LVL)** | Tier of Energy Sphere / Bullet Punch / Soul Attack from your stat; can be lowered manually in the menu. | C |
| **Aura tier** | 12 cosmetic tiers per stat (100 → 10Qi). A second site lists an extra FS tier at 2.5M and the yellow/orange FS tier at 1Qi instead of 100Qa — unresolved ([B12](../research/unresolved-questions.md)). | C / U |
| **Squad Points** | Weekly squad score (1/min alive, 15/daily, 60/weekly). | T1-mirror |

## Similar-looking stats explained

| Pair | Difference |
|---|---|
| **Movement Speed vs Jump Force** | MS = running and Teleport; JF = jumping and **flying**. Both use the same leg weights and both are needed to wear them. |
| **Body Toughness vs Psychic Power (defence)** | BT defends against **FS attacks** only. PP defends against **psychic attacks** only. You need both to be safe. |
| **Punch skill vs training punch** | The **Punch skill** (key C) hits players and does not train. The **training punch** (hotbar slot 1) trains FS. [S14] |
| **Stat aura vs Presence aura** | Stat auras are cosmetic. A **presence aura** (equipped in the Presence slot, needs 1B PP) boosts FS/BT/PP gains. [S16] |
| **Token multiplier vs area multiplier** | Token multipliers are bought per stat and apply everywhere; area multipliers depend on where you train. They multiply together. [S13] |
| **Total Power vs any single stat** | TP is a sum; combat checks compare individual stats. |

## Stat relationships at a glance

```
          attacks ──▶ blocked by ──▶ reflected when ≥10×
   FS ─────────────────────────────▶ BT
   PP ─────────────────────────────▶ PP   (psychic attacks; Soul Attack needs 10×)
   JF ──▶ flight speed      MS ──▶ run speed + Teleport range
   JF 10K + PP 10K ──▶ FLY (Tier 9)      MS 1K + PP 1K ──▶ Water Run (Tier 6)
   PP 1B ──▶ can wear Presence auras ──▶ + FS/BT/PP gain
   FS+BT+MS+JF+PP = Total Power ──▶ ranks, squads, gang recommendations
```

---

### Sources for this chapter

- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats, Fist Strength, Body Toughness, Movement Speed, Jump Force, Psychic Power — <https://superpowertrainingsimulator.wiki/wiki/stats> (and `/wiki/fist-strength`, `/wiki/body-toughness`, `/wiki/movement-speed`, `/wiki/jump-force`, `/wiki/psychic-power`)
- **S12** SPTS Wiki: Training areas, Weights, Dumbbells and Chains — <https://superpowertrainingsimulator.wiki/wiki/training-areas>
- **S13** SPTS Wiki: Multipliers — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Main Quests — <https://superpowertrainingsimulator.wiki/wiki/main-quests>
- **S16** SPTS Wiki: Ranks, Presence Auras, Armor, Wings — <https://superpowertrainingsimulator.wiki/wiki/presence-auras>
- **S20** superpowertrainingsimulator.com — JF tick and FS-aura list (conflicting values) — <https://superpowertrainingsimulator.com/wiki/new/training-gains>, <https://superpowertrainingsimulator.com/wiki/new/auras>
- **S17** SPTS Wiki: Gangs — <https://superpowertrainingsimulator.wiki/wiki/gangs>
- **S19** SPTS Wiki: Places — <https://superpowertrainingsimulator.wiki/wiki/places>
