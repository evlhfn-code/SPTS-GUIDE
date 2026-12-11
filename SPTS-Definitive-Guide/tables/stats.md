# Stats Reference

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](../chapters/01-introduction.md#15-how-to-read-this-guide-confidence-labels).
> Part of the [reference database](../chapters/13-reference-database.md). Full explanations:
> [Chapter 2](../chapters/02-stat-encyclopedia.md).

**Contents**

- [The five stats](#the-five-stats)
- [Derived and hidden values](#derived-and-hidden-values)
- [Tick speeds](#tick-speeds)
- [Stat caps](#stat-caps)
- [Aura tiers](#aura-tiers)
- [Skill levels by stat](#skill-levels-by-stat)
- [Number abbreviations](#number-abbreviations)

---

## The five stats

| Stat | Abbr. | Trained by | Does | Defends against | Conf. |
|---|---|---|---|---|---|
| Fist Strength | FS | Training punch (hotbar 1), FS areas, dumbbells | Damage of Punch, Energy Sphere Punch, Bullet Punch, Hammer Strike | — | C |
| Body Toughness | BT | Push-ups (BT tool), standing in or flying over BT pools, chains | Max HP; cuts FS damage; Damage Reflection | **FS attacks only** | C |
| Movement Speed | MS | Running, leg weights, Gym treadmills | Run speed (capped); Teleport distance | — | C |
| Jump Force | JF | Jumping, leg weights, Gym trampolines | Jump height (stops growing ~2M JF, R); **flight speed** | — | C |
| Psychic Power | PP | Meditating (tool from Tier 2), flying meditation x10, Zen Temple | Invisibility; seeing invisible players; Soul Attack, Sword Array, Killing Intent; wearing presence auras (1B) | **Psychic attacks only** | C |

Sources: S11 (stat pages).

## Derived and hidden values

| Value | Definition | Used for | Conf. |
|---|---|---|---|
| **Total Power (TP)** | FS + BT + MS + JF + PP | Ranks; squad join (1T) / create (1Qa); gang "Recommended TP"; Bloxy Trophy fail check | C |
| Max HP | From BT, raised by armor % | Survival, AFK safety | C (formula **U**) |
| Damage bonus % | Wings + wing Collection (+1 % per family) + Dark set (+5 %) | Punches and (since 1.21) Soul Attack | C |
| Training bonus % | Presence aura + presence Collection (+1 % each) + Hunt Index set bonuses | FS, BT, PP gains | C |
| Reputation | Hero (+) / villain (−) score | 44 titles | R |
| Alive time | Time since your last death, outside the Safe Zone | Ranks | C |
| Skill level (LVL) | Tier of Energy Sphere / Bullet Punch / Soul Attack from your stat | Skill power; can be lowered in the menu | C |
| Squad Points | Weekly squad score | Top Squads | T1-mirror |

Sources: S11, S13, S16.

## Tick speeds

How often a gain happens. Equipment makes gains **bigger, not faster**; only BT areas change
the speed. [S11, S13]

| Activity | Seconds per gain | Gains per minute | Conf. |
|---|---|---|---|
| FS — training punch or dumbbell | 0.72 | ~83 | C |
| BT — push-ups | 0.72 | ~84 | C |
| BT — standing in a BT area | 1.27 | ~47 | C |
| PP — meditating | 1.51 | ~40 | C |
| MS — running | 1.55 (screen-recorded); 1.5 (hand count) | ~39–40 | C |
| JF — jumping | **1.03** on a Gym trampoline vs **1.15** outdoors / hand count | ~52–58 | C (conflict, B8) |

## Stat caps

| Cap | Value | Conf. |
|---|---|---|
| Jump height | Stops growing at about 2M JF | R |
| Run speed | A cap exists; value unknown | R |
| Flight speed | A cap exists; value unknown (a fan site's "1000 at 600K JF" is a Classic-era claim and is not used) | R / U |
| Token multipliers | "No maximum" | C |

## Aura tiers

Cosmetic. Each stat has **12 tiers** at **100, 1K, 10K, 100K, 1M, 10M, 100M, 10B, 1T, 1Qa,
100Qa, 10Qi** (there is no 1B tier). Each new tier replaces the previous one. When **every**
stat reaches a tier, **All Auras Combined** shows. [S16]

| Tier | Needed | FS (hands) | BT (body) | MS (wind trails) | JF (feet) | PP (eye above the head) | All combined |
|---|---|---|---|---|---|---|---|
| 1 | 100 | Faint white glow | Very faint | White trails | Very faint | White eye | White eye |
| 2 | 1K | Faint pink glow | Very faint | Cyan trails | Very faint | Green eye | Green eye |
| 3 | 10K | Pink glow | Very faint | Yellow trails | Very faint | Orange eye | Orange eye + faint red glow |
| 4 | 100K | Light red glow | Faint orange glow | Orange-gold trails | Faint red glow | White eye with light beams | White eye with beams + orange glow |
| 5 | 1M | Red | Orange glow behind the legs | Faint gold sparkles | Red glow | Cyan eye with bubbles | Cyan eye + red glow on hands and feet |
| 6 | 10M | Blue | Blue flame behind the back + red glow | Red trails | Blue flames | Grey eye with white glow | Grey eye + blue flames on hands and feet + pink glow |
| 7 | 100M | Orange flames | Blue lightning + dark red glow | Gold trails | Orange flames | Gold eye | Gold eye + orange flames + red glow |
| 8 | 10B | Cyan + red glow | Blue lightning + pink-red glow | Teal trails | Cyan glow + red glow | Purple eye | Purple eye + cyan glow on hands and feet + red glow |
| 9 | 1T | Bright red + blue glow | Purple glow + red lightning | Purple and teal trails | Bright red glow on the legs + blue glow at the feet | Red eye | *coming soon* |
| 10 | 1Qa | Green + purple glow | Pink lightning + blue glow | *coming soon* | *coming soon* | Blue flaming eye | *coming soon* |
| 11 | 100Qa | Yellow + orange-red glow | Big red glow + dark smoke | *coming soon* | *coming soon* | Orange flaming eye | *coming soon* |
| 12 | 10Qi | Red glow | Black, very hard to see | *coming soon* | *coming soon* | Purple flaming eye | *coming soon* |

- FS, BT and PP rows: **Confirmed** on the wiki, and MS and JF tier 9 since 11 Dec. MS and JF
  tiers 10–12 and Combined tiers 9–12: "coming soon" (community info) — not yet documented.
- **Conflict (B12):** a second site lists an extra FS tier at **2.5M** ("orange glow") and puts
  the yellow/orange FS tier at **1Qi** instead of 100Qa [S20]. Unresolved — see
  [research/unresolved-questions.md](../research/unresolved-questions.md).
- You can lower your shown aura in the menu; the up-arrow button resets it to your highest
  (1.14, 1.15). *Conceal Aura* (Tier 12) hides yours; *Hide Other Players' Auras* (1.23) hides
  theirs on your screen. [S10, S14]

## Skill levels by stat

Some attacks grow with your stat; the menu shows "(LVL:n)". [S14]

| Level | Energy Sphere Punch (FS) | Bullet Punch (FS) | Soul Attack (PP) |
|---|---|---|---|
| 1 | 1K | 100K | unknown |
| 2 | 10K | 1M | 100K (start) |
| 3 | 100K | 10M | 10M |
| 4 | 1M | 100M | 1B |
| 5 | 10M | 1B | 100B |
| 6 | 100M | 1Qi (black) | 10T |
| 7 | 10B | — | 1Qa |
| 8 | 1T | — | 100Qa |
| 9 | 1Qa | — | 10Qi |
| 10 | 1Qi (black "Void" ball) | — | 1Sx (black-magenta, splash) |
| Conf. | R (thresholds); sizes and damage **U** (Classic values) | R; damage **U** | C |

## Number abbreviations

| Suffix | Name | Value |
|---|---|---|
| K | Thousand | 10³ |
| M | Million | 10⁶ |
| B | Billion | 10⁹ |
| T | Trillion | 10¹² |
| Qa | Quadrillion | 10¹⁵ |
| Qi | Quintillion | 10¹⁸ |
| Sx | Sextillion | 10²¹ |
| Sp | Septillion | 10²⁴ |
| Oc | Octillion | 10²⁷ |
| No | Nonillion | 10³⁰ |

*Scientific Numbers* (Settings, 1.05) shows values from 1e15 up as 1.25e15 etc., also on world
signs and leaderboards. [S19, S10]

---

### Sources

- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats and the five stat pages — <https://superpowertrainingsimulator.wiki/wiki/stats>
- **S13** SPTS Wiki: Multipliers — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S16** SPTS Wiki: Auras — <https://superpowertrainingsimulator.wiki/wiki/auras>
- **S19** SPTS Wiki: Number abbreviations — <https://superpowertrainingsimulator.wiki/wiki/number-abbreviations>
- **S20** superpowertrainingsimulator.com — FS aura list — <https://superpowertrainingsimulator.com/wiki/new/auras>
