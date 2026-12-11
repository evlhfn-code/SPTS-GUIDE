# Powers and Abilities Reference

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](../chapters/01-introduction.md#15-how-to-read-this-guide-confidence-labels).
> Part of the [reference database](../chapters/13-reference-database.md). Full skill cards:
> [Chapter 5](../chapters/05-powers-and-abilities.md); combat use: [Chapter 8](../chapters/08-combat-and-pvp.md).

Thirteen skills come from **Sath's main quests** (unlocking a skill equips it); Walk/Run and Punch
are available from the start, though how they unlock is not documented (U). Keys can be rebound
after Tier 5 (Menu → Skills). [S14, S15]

**Contents**

- [All 15 skills](#all-15-skills)
- [Conditions and thresholds](#conditions-and-thresholds)
- [Skill levels](#skill-levels)
- [Other unlocks from quests](#other-unlocks-from-quests)
- [Not in the new game](#not-in-the-new-game)

---

## All 15 skills

| # | Skill | Unlock (tier — stats) | Stat | Key | Type | Cooldown | Conf. |
|---|---|---|---|---|---|---|---|
| 1 | Walk/Run | Start (unlock U) | MS | Left Ctrl | Movement toggle | — | C |
| 2 | Punch | Start (unlock U) | FS | C | Melee attack (does **not** train) | **1 s** (0.5 s with Half Skill Cooldown) | T1 |
| 3 | Invisibility | T3 — 100 PP | PP | T | Stealth | U | C |
| 4 | Energy Sphere Punch | T4 — 1K FS | FS | R | Projectile, hits several | U | C |
| 5 | Damage Reflection | T5 — 1K BT | BT | Passive | Defence | — | C |
| 6 | Water Run | T6 — 1K MS + 1K PP | MS | Passive | Movement | — | C |
| 7 | Teleport | T8 — 10K MS | MS | V | Movement | U | C |
| 8 | Fly | T9 — 10K JF + 10K PP | JF | Double jump | Movement | — | C |
| 9 | Bullet Punch | T10 — 100K FS | FS | F | Aimed beam | U | C |
| 10 | Soul Attack | T11 — 100K PP | PP | B | Psychic beam (cast up to 12 s) | U | C |
| 11 | Conceal/Reveal Aura | T12 — 1M FS, BT, PP | — | — | Cosmetic toggle | — | C |
| 12 | Dash | T14 — 50M FS + 500K MS | — | Q? (controller B) | Movement burst | U | C (key R) |
| 13 | Hammer Strike | T24 — 5Qa FS, 3Qa BT, 2Qa PP | FS | H? | Targeted execute | 1 s | C / R |
| 14 | Sword Array | T25 — 100Qa PP | PP | J | Targeted psychic (players and monsters) | 2 s | C / R |
| 15 | Killing Intent | T29 — 250Qi BT + 1Sx PP | PP | — | Psychic aura | U | C / R |

"Q? H?": the fan wiki leaves these keys blank; a second site lists Q, H and J as community
information (R) — open question B13. Sword Array's **J** is confirmed by the game's own unlock
tip, legible in a v1.22 recording: *"Aim at a monster and press J for Sword Array (target needs
100x less Psychic Power)"* (C) [S30 #84]. [S14, S20]

**Controller (since 1.19; touch devices 1.22):** A twice = Fly · X = Punch · B = Dash ·
Y = Teleport · click left stick = Walk/Run · D-pad left/right = choose skill · LT = use it. [S14]

## Conditions and thresholds

| Skill | Works when | Notes | Conf. |
|---|---|---|---|
| Punch | Always; one-hit kill if your FS ≥ 10× their BT | Reduced by the target's BT | R / C |
| Invisibility | Hides you from players with **less PP** | Completely hidden from players with under 1/1,000 of your PP (1.24); silent footsteps (1.19); monsters with much less PP don't see you (1.19); stays on after auto rejoin (1.17); raising the Bloxy Trophy or attacking ends it | C / T1-mirror |
| Damage Reflection | ~10 % reflected per 1× your BT exceeds their FS | 5× → 50 %, ≥10× → 100 % | R |
| Teleport | — | Distance grows with MS; weights shorten it | R |
| Fly | — | JF sets speed; meditating while flying = x10 PP (C). A heavier JF weight slows flight; on PC you steer with WASD only (R) | C / R |
| Soul Attack | Your PP ≥ **10×** the target's PP | Ignores BT; Wings DMG multiplies it and armor HP reduces it (1.21); zone signs show the PP needed (1.21) | C |
| Hammer Strike | Your FS ≥ **100×** the target's **FS** | Otherwise: "Your Fist Strength must be at least 100 times greater than your target's Fist Strength." A very high-BT target can still reflect it | R |
| Sword Array | Your PP ≥ **100×** the target's PP; below that it does no damage at all | A minimum, not a one-shot: above it, damage grows with your PP (R); the game's own text, quoted on the wiki | C |
| Killing Intent | Players with ≥ **1,000,000×** less PP | Explained by Sath in game (Classic used 1,000×) | R |

## Skill levels

Energy Sphere Punch (10 levels), Bullet Punch (6) and Soul Attack (10) level up with your stat;
you can lower a level in the menu and it stays there (1.15). Thresholds:
[stats.md → Skill levels by stat](stats.md#skill-levels-by-stat). [S14, S10]

## Other unlocks from quests

| Unlock | Tier | Conf. |
|---|---|---|
| Psychic Power tool (meditation) | 2 | C |
| Key rebinding | 5 | C |
| Leg weights | 6 | C |
| Speed while AFK (effect undocumented) | 7 | C (effect U) |
| Chains | 22 | C |
| Dumbbells | 23 | C |

## Not in the new game

| Skill | Where it came from | Status |
|---|---|---|
| Soul Reap | Classic Grim Reaper quest (Halloween 2018) | **Classic only** |
| Hellfire (skill) | Classic Ghost Rider contract (Halloween 2018) | **Classic only** — in the new game "Hellfire" is only a presence aura in the Exclusive Shop |

---

### Sources

- **S05** Roblox game-pass API — Half Skill Cooldown text — <https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=100>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S14** SPTS Wiki: Skills and skill pages — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Main Quests — <https://superpowertrainingsimulator.wiki/wiki/main-quests>
- **S20** superpowertrainingsimulator.com — community key list — <https://superpowertrainingsimulator.com>
- **S30** Video review: 87 YouTube videos of the new game; "#n" is the number in its list — [research/sources-video.md](../research/sources-video.md)
