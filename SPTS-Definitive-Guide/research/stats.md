# Research Notes — Stats (new SPTS)

Research date 2026-12-09 · Confidence labels: see [mechanics.md](mechanics.md#confidence-labels-used-in-all-research-files).

The new SPTS keeps the **five classic stat names**, but their numbers, areas and unlocks
are the new game's (verified against post-launch sources). Do not use Classic values.

## Inventory

| Stat | Abbr. | Trained by | Tick | Affects | Defends against | Conf. |
|---|---|---|---|---|---|---|
| Fist Strength | FS | Training punch (hotbar slot 1); FS areas; dumbbells | 0.72 s | Punch, Energy Sphere Punch, Bullet Punch, Hammer Strike damage; FS aura | — | C |
| Body Toughness | BT | Push-ups (BT tool); standing in/over BT pools; chains | 0.72 s push-ups / 1.27 s in area | Max HP; damage reduction vs FS attacks; Damage Reflection | FS attacks (not psychic) | C |
| Movement Speed | MS | Running; leg weights; Gym treadmills | ~1.5 s | Run speed (capped), Teleport distance; Dash & Water Run unlocks | — | C |
| Jump Force | JF | Jumping; leg weights; Gym trampolines | ~1.03–1.15 s | Jump height (stops growing ~2M JF), **flight speed** (up to a cap) | — | C / R for caps |
| Psychic Power | PP | Meditating (Psychic Power tool from Tier 2); flying meditation x10; Zen Temple | ~1.5 s | Invisibility & seeing invisible; Soul Attack, Sword Array, Killing Intent; Presence-aura wear gate (1B PP) | Psychic attacks | C |

Sources: S11 (Stats, Fist Strength, Body Toughness, Movement Speed, Jump Force, Psychic Power pages).

## Derived / secondary values

| Value | Definition | Use | Conf. |
|---|---|---|---|
| **Total Power (TP)** | Sum of all five stats | Ranks, squad join/create gates (1T / 1Qa), gang "Recommended TP", trophy fail check (>1,000× TP) | C [S11, S16] |
| HP (Max Health) | From BT; boosted by Armor % | Survival, AFK safety | Formula **U** |
| Damage bonus % | Wings tier bonus + wing Collection (+1 %/pair) + some armor set bonuses (Gangster set +5 % dmg) | Punch & Soul Attack damage | C [S16] |
| Gain bonus % (FS/BT/PP) | Presence aura + Presence Collection (+1 %/aura) + Hunt Index set bonuses | Training speed | C [S13] |
| Reputation | Hero (+) / Villain (−) score from PvP | Titles | R [S16] |
| Alive time | Time since last death outside Safe Zone | Ranks | C [S16] |

## Per-stat unlock milestones (from Main Quests) [S15, C]

| Stat value | Quest tier | Unlock |
|---|---|---|
| 20 FS + 20 BT | 1 | (starts chain) |
| 20 MS + 20 JF | 2 | Psychic Power tool |
| 100 PP | 3 | Invisibility; the Rock starts working (x10 FS) |
| 1K FS | 4 | Energy Sphere Punch |
| 1K BT | 5 | Damage Reflection; key rebinding |
| 1K MS + 1K PP | 6 | Water Run ("Run On Water"); leg Weights |
| 1K JF | 7 | Speed while AFK |
| 10K MS | 8 | Teleport |
| 10K JF + 10K PP | 9 | **Fly** |
| 100K FS | 10 | Bullet Punch |
| 100K PP | 11 | Soul Attack |
| 1M FS + 1M BT + 1M PP | 12 | Conceal/Reveal Aura |
| 10M BT + 10M PP | 13 | (tokens only) |
| 50M FS + 500K MS | 14 | Dash |
| 100M BT + defeat 10 City Bullies | 15 | 150 Shards |
| 500M PP | 16 | Collection Reward & Hide Equipment setting |
| 1M MS + 1M JF + 1B PP | 17 | Beginner Wings |
| 1B FS + 1B BT | 18 | Hide Wings setting |
| 100B PP | 19 | Disciple Presence |
| 10B FS + 100B BT | 20 | Hide Presence setting |
| 100B FS + 6T BT + 500B PP | 21 | (chain explanation) |
| 1T FS + 25T BT + 5T PP | 22 | Chains (Chain I) |
| 250T FS + 200T BT + 50T PP | 23 | Dumbbells (Weight I) |
| 5Qa FS + 3Qa BT + 2Qa PP | 24 | Hammer Strike |
| 100Qa PP | 25 | Sword Array |
| 250Qa FS + 2Qi PP + 100M MS + 100M JF | 26 | — |
| 200Qa BT + 20Qi PP | 27 | — |
| 10Qi FS + 5Qi BT + defeat 10 Rogue | 28 | — |
| 250Qi BT + 1Sx PP | 29 | Killing Intent |
| 400Qi FS + 2Sx BT + 24.99Sx PP | 30 | Badge "Completed All Sath's Quests" (T1: badge 568470027249151) |

## Other stat-gated things

| Gate | Requirement | Conf. |
|---|---|---|
| Wear a Presence aura | 1B PP | C [S16] |
| Join a squad / create a squad | 1T / 1Qa Total Power | C [S16] |
| Bloxy Trophy "Trophy failed!" | Target > 1,000× your TP | R [S16] |
| See invisible players | Your PP > their PP | C [S14] |
| Monsters stop seeing you while invisible | "much more" PP than them (1.19) | T1-mirror [S10] |
| Jump height stops growing | ~2M JF | R [S11] |
| Run speed cap | exists; value unknown | R [S11] |
| Flight-speed cap | exists; value unknown | R [S11] |

## Aura tiers (cosmetic) [S16]

FS / BT / MS / JF / PP auras: 12 tiers at 100, 1K, 10K, 100K, 1M, 10M, 100M, **10B**
(no 1B tier), 1T, 1Qa, 100Qa, 10Qi. Tier 11–12 confirmed for FS (and PP tier 12 ~10Qi); MS &
JF tiers 9–12 not yet documented. The "V1.82 community poll" history on the wiki is a
**Classic** version number → excluded as Classic history. "All Auras Combined" shows when
every stat reaches the same tier.

**FS aura conflict (fan-site audit):** S20 ("checked in game") lists FS auras at 1K, 1M,
**2.5M ("Orange glow", keeps the F)**, 10M, 100M, 10B, 1T, 1Qa, **1Qi** (yellow/orange flames)
and 10Qi, and says FS/BT auras are "the same as in SPTS Classic". The wiki (all Confirmed) has
no 2.5M tier and puts the yellow/orange tier at **100Qa**. → **U**; the guide follows the wiki's
complete ladder and flags the 2.5M and 100Qa/1Qi points for an in-game check.

## Notes & conflicts

1. **100 LB weight MS requirement:** Weights page = 100 MS (Confirmed); MS/JF pages = "Unknown".
   Guide uses **100 MS / 500 JF** (the more specific, confirmed page).
2. Ranks page says alive time can be built in "an empty private server" — **contradicts** the
   Roblox API (private servers disabled for the experience) and the wiki FAQ ("no VIP or
   private servers"). The tip is stale; excluded.
3. Psychic Power page lists "Hellfire and Soul Reap are not in the game right now" — these are
   Classic skills; excluded from the new-game skill list.
