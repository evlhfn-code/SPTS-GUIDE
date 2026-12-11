# Research Notes — Core Mechanics (new SPTS)

Research date: 2026-12-09 · Game version at cut-off: **1.23 (8 Dec 2026)**
Source IDs refer to [source-directory.md](source-directory.md).

## Confidence labels used in all research files

| Label | Meaning |
|---|---|
| **T1** | Official / first-party: Roblox API data for place 2202352383, official store text, developer patch notes |
| **T1-mirror** | Official text read from a copy: the developer's patch notes as copied onto the wiki's Game Updates page |
| **C** | *Confirmed* — tested twice in game by the fan-wiki team (Wiki Tester + Senior Wiki Tester) or measured from recordings |
| **P** | *Partially tested* — wiki "Stage 1 · Wiki Tester" or "Stage 2 · Senior Wiki Tester" |
| **R** | *Reported* — community-submitted ("Community info"), not yet tested by a second party |
| **R+** | *Reported, independently checked* — a community value that a second site measured or checked in game |
| **D** | *Derived* — calculated in this guide from other values (formula shown) |
| **U** | *Unverified / Classic carry-over / conflicting* — do not rely on it |

## 1. The core gain formula

Every training "tick" (gain) gives:

```
gain = area_or_equipment_multiplier × token_multiplier(stat) × (1 + bonus%)
```

- **area_or_equipment_multiplier** — training area (Rock, Ice Bath, Zen lawns…),
  leg weight (MS/JF), dumbbell (FS) or chain (BT; chain stacks *with* the area). No area = x1. [S12, C]
- **token_multiplier(stat)** — bought per stat with Tokens, doubles each purchase (x2, x4 … no maximum found). [S13, C]
- **bonus%** — FS, BT and PP only: Presence aura + Hunt Index full-set bonuses + Collection
  bonus. Shown in game in *Inventory → Bonus Detail*. [S13, S16, C]
- In-game gain text: `+464.5Qa (52.42Qa+412.0Qa)` = total (base + bonus part). Setting
  *Short +Xp Text* shows only the total (patch 1.09). [S13 C, S10 T1-mirror]
- Worked example from the wiki (checked in game): +786 % bonus (Abyssal Tide +770 %, Hunt
  Index sets Crusher→Slayer +8 %, presence Collection +8 %): 52.42Qa × 7.86 = 412.0Qa bonus. [S13, C]
- Presence test: Eye of Abyss (+5 %) → ×1.05 exactly; Singularity (+150 %) → ×2.42
  (expected 2.5; slight shortfall unexplained). [S11, R]

## 2. Tick speeds (how often a gain happens)

| Activity | Seconds per gain | Gains / minute | Confidence | Notes |
|---|---|---|---|---|
| Fist Strength (training punch / dumbbell) | 0.72 (measured 0.717) | ~83 | C | Same with or without area/dumbbell [S11, S13] |
| Body Toughness — push-ups | 0.72 (0.719) | ~84 | C | [S11] |
| Body Toughness — standing in a BT area | 1.27 (1.266) | ~47 | C | Only stat where the area changes tick speed [S12] |
| Psychic Power — meditating | 1.51 (1.514); manual counts 1.5–1.54 | ~39–40 | C | [S11, S13] |
| Movement Speed — running | 1.55 (1.545) screen-recorded; 1.5 manual count | ~39–40 | C | [S11, S13] |
| Jump Force — jumping | 1.03 (1.033) screen-recorded on Gym trampoline; 1.15 manual count outdoors | ~52–58 | C | Outdoors jumping is slower/irregular because jump height varies; Gym trampolines are steadiest [S11, S13] |

- Equipment (weights, dumbbells, chains) makes each gain **bigger, not faster**. [S11, C]
- Each tick is "about one frame" longer than a round number because the server waits for
  the next frame. [S11, R]
- Fan-site audit: S20 also gives **1.15 s** ("checked in game") → the JF tick stays **conflicting**
  (1.03 vs 1.15 s, an 11 % gap); per-hour JF figures in this guide carry that range.
- Conflict noted: JF 1.03 s (Stats page, recorded) vs 1.15 s (Multipliers page, manual
  count). Guide uses **~1.03 s on a trampoline, ~1.15 s jumping outdoors**.

## 3. Requirements behaviour by area type

| Area type | Below requirement | At requirement | Safe AFK |
|---|---|---|---|
| FS (Rock excepted, God Stars) | Hitting costs HP, **no gain** | Full gain | n/a |
| PP (Zen Temple lawns) | Take damage, **no gain** | Full gain | n/a |
| BT pools (no chain) | Gain from **1/20 of requirement** but take heavy damage | Full gain (still damaged) | ~4× requirement (range 2×–4× with armor; ~7.87× with no armor) |
| BT pools (with chain) | **No gain**, only damage until death | Full gain | ~2.1× with max armor (one test) |
| Leg weights (MS/JF) | "Too heavy!" — can't run/jump properly, no XP | Full gain | n/a |
| Dumbbell / chain too heavy | Since 1.19: can equip, but it **hurts every second** (no longer instant kill) | — | — |

Sources: S12 (C/R as marked there), S10 (1.19, 1.22).

The 7.87× no-armor figure is derived by a player: "at 10× one damage tick heals back in one
second, and a BT tick takes 1.27 s, so 10 ÷ 1.27 = 7.87×" [S12, R]. Its premise (heal
rate tied to 10×) is not independently confirmed → treat as **R**.

## 4. Tokens (currency)

| Source of tokens | Amount | Confidence |
|---|---|---|
| Being online **outside the Safe Zone** | **500 / minute** (flat; does not scale) | C [S13, S19, S10 launch post] |
| Main quests (60 quests, Tiers 1–30) | 6,056,590 total (12,113,180 with VIP) | C [S15, S30]; total re-computed **D** (includes Tier 1's 2 × 10 tokens seen on screen; the wiki's 6,056.57K leaves Tier 1 blank) |
| Daily quests (8) | 42,500 / day (85,000 VIP) | C [S15] |
| Weekly quests (8, since 1.21) | 425,000 / week (850,000 VIP) | C [S15] |
| Robux token packs | 24K–3.6M per pack (double with VIP) | C [S18] |
| Launch gift | 60,000 tokens to anyone who bought a (Classic) private server in the 30 days before launch | T1-mirror [S10] |

- Launch post: "+500 Tokens every minute, 100× more than Classic." [S10]
- Tokens and alive time are **paused in the Safe Zone**; since 1.21 the game shows when. [S10]
- **VIP & passive tokens — UNRESOLVED.** Wiki Tokens page: "VIP doubles token rewards and token
  purchases"; Robux Shop: "double tokens from all rewards"; but the wiki's own calculator
  applies VIP **only** to daily and weekly quests and keeps the base rate at 500/min. Guide
  position: VIP certainly doubles quest rewards and purchased tokens; whether it doubles the
  500/min drip is **not confirmed**.
  Further conflict (2026-12-09 community audit): spts.run (7 Dec) says 500/min "doubled by VIP";
  superpowertrainingsimulator.com marks "500 tokens every minute … VIP does not change it" as
  *checked in game*. Official product names ("Buy 24,000 Tokens (x2 for VIP)") prove only the
  purchase doubling [S08]. Test: see unresolved-questions.md A1.

### Derived token arithmetic (D)

- Passive income: 500/min = 30,000/h = **720,000 per 24 h** outside the Safe Zone.
- Daily + weekly quests ≈ 42,500 + 425,000/7 ≈ **103,214 tokens/day** (non-VIP), but only once
  your stats meet the quest targets (Daily Tier 1 needs 10B FS / 5B BT / 10M MS / 10M JF /
  1B PP; Tier 2 needs 10Qa FS / 5Qa BT / 1Qa PP).
- Cumulative cost to reach a given token multiplier on one stat, and hours of passive
  farming at 500/min (no quests, no Robux):

| Multiplier | Cumulative tokens | Hours @500/min |
|---|---|---|
| x16 | 1,800 | 0.06 |
| x128 | 18,800 | 0.6 |
| x1,024 | 103,800 | 3.5 |
| x4,096 | 403,800 | 13.5 |
| x8,192 | 903,800 | 30.1 |
| x16,384 | 1,903,800 | 63.5 |
| x65,536 | 8,903,800 | 296.8 |
| x262,144 | 38,903,800 | 1,296.8 |
| x1,048,576 | 188,903,800 | 6,296.8 |
| x1,099,511,627,776 (40th) | 888,888,888,903,800 | ~2.96 × 10¹⁰ |

The 40-upgrade total (888,888,888,903,800) matches the wiki figure exactly. [S13 C; table D]

## 5. Token multipliers (per stat)

Purchased in the game menu, per stat; each purchase doubles the multiplier. Price steps
follow 1-2-5 per decade after x128 (x256 costs 15K, then 20K, 50K, 100K …). 40 steps
confirmed up to x1,099,511,627,776 (500T tokens). "There is no maximum"; next prices
assumed 1Qa, 2Qa, 5Qa (pattern, **R**). Current multipliers are shown under the yellow Menu
button (bottom right). [S13, C]

Full price table → `tables/training.md`.

## 6. Safe Zone, alive time, death

- **Safe Zone** = the starter street at spawn; the only place nobody can hurt you. [S19]
- While talking to an NPC you get a force field. [S19]
- Tokens **and alive time** do not accrue in the Safe Zone (alive time since 1.21). [S10]
- **Alive time** (time without dying) gates ranks. Dying resets it; leaving/switching
  servers does **not**. [S16, R/C]
- **Death (since 1.16):** you no longer return to AFK training or your last area; you
  respawn and must walk back. "Suicide farming" in BT areas is therefore slower. Stats earned
  before 1.16 were kept. [S10]
- Respawn after death retries automatically (1.06). After respawn you must **walk first**
  before you can attack players (1.23; monsters unaffected). [S10]
- Rejoin rules: leave while alive & training → you return to the same spot with the same HP
  (within 5 minutes). Leave while dead / right after defeat → no return to the spot
  (1.04, 1.22). [S10]

## 7. AFK systems (official features)

The store page advertises **"Auto Train"** and **"Auto Rejoin"** [S01, T1].

| Mechanic | Behaviour | Source |
|---|---|---|
| Speed while AFK | Unlocked by Main Quest Tier 7 (1K JF). Exact effect not documented; name only. | S15 (C for the unlock; effect **U**) |
| Gym treadmills / trampolines | "AFK MS" treadmills and "AFK JP" trampolines train MS / JF while AFK; x1 area (only your weight counts) | S12 (C) |
| Return to training spot | If something nudges you while AFK you are put back (1.18, 1.23) | S10 |
| Auto rejoin | After **15 minutes** without input (was 10; changed in 1.22); also follows Roblox's own idle clock to avoid the 20-min idle kick (Error 278) (1.13) | S10 |
| Restart notice | Before an update restart a window with a live countdown appears; progress is saved | S10 (1.10) |
| AFK return after death | **Not** restored (1.16) | S10 |

Ethics note for the guide: these are developer-provided features. Third-party auto-clickers,
macros or scripts are *not* covered and not recommended. The wiki's SPTS NPC Macro (9 Dec), which
the wiki says the game group's admin permitted, is recorded in Ch 12 §13 and is not recommended
either.

## 8. Combat fundamentals

| Rule | Value | Confidence |
|---|---|---|
| FS attacks (punch, Energy Sphere, Bullet Punch, Hammer Strike) are reduced by target's BT | — | C [S11] |
| One-hit kill threshold | Attacker FS ≥ 10× target BT | R/C [S11, S12] |
| Damage Reflection (passive, Tier 5) | ~10 % reflected per 1× that your BT exceeds attacker's FS; 5× → 50 %; ≥10× → 100 % | R [S14] |
| Psychic attacks (Soul Attack, Sword Array, Killing Intent) ignore BT | Only PP defends | C [S11, S14] |
| Soul Attack works only if your PP ≥ 10× target PP | — | C [S14, S10 1.21] |
| Wings DMG bonus multiplies punches and (since 1.21) Soul Attack | — | T1-mirror [S10] |
| Armor Max-HP bonus also reduces Soul Attack damage (since 1.21) | — | T1-mirror [S10] |
| Hammer Strike needs your FS ≥ 100× target's FS | Message text quoted | R [S14] |
| Sword Array does damage only if your PP ≥ 100× target PP | Game text quoted on the wiki; a minimum, not a one-shot (corrected 9 Dec) | C [S14] |
| Killing Intent works on players with ≥ 1,000,000× less PP | Explained by Sath in game | R [S14] |
| Monster hit < 1 % of its HP → "Too weak!" text | 1.22 | T1-mirror [S10] |
| Gang sign difficulty: Easy (FS > enemy BT, or PP ≥ 10× enemy PP), Hard (10–100 % of punch lands), Extreme (1–10 %), Impossible (0) | since 1.15 | T1-mirror [S10, S17] |

**Not known (U):** exact HP formula from BT, exact punch damage formula, whether the
"10× FS vs BT" rule is a hard threshold or the end of a curve, Energy Sphere / Bullet Punch
damage in the new game (wiki quotes Classic 2.4–3.6× and 1.6–2.4× FS — Classic carry-over).

## 9. Number formatting

Suffixes K, M, B, T, Qa (10¹⁵), Qi (10¹⁸), Sx (10²¹), Sp (10²⁴), Oc (10²⁷), No (10³⁰).
Optional *Scientific Numbers* setting (1.05) shows ≥1e15 as 1.25e15 etc., also on world
signs and leaderboards. [S19, S10] Since 1.25 Settings → Number Format offers Suffix (1.5Qi),
Scientific (1.5e18) or Letters (1.5f). **Update 2026-12-11 (1.26):** a new choice changes every
number right away (the Info page, quest progress, Craft and Item Shop prices); before, a number
kept the old format until its value changed [S10].

## 10. Settings known to exist (from patch notes and wiki)

Short +Xp Text (1.09) · Scientific Numbers (1.05) · Hide Tutorial (1.05) · Hide Wings (from
Tier 18) · Hide Equipment (Tier 16) · Hide Presence (Tier 20) · Disable Presence (after
Tier 19, per Presence Auras page) · Show Classic Rank Under Name · Prevent Damage to Squad
Members (renamed 1.22/1.23) · damage-only-villains option (Reputation page; 1.25 replaced "the two old" damage settings
with Damage Heroes · Damage Villains · Damage Innocents) · Number Format (1.25: Suffix 1.5Qi,
Scientific 1.5e18 or Letters 1.5f) · Hide Touch
Buttons (1.21) · Hide Other Players' Auras (1.23) · Hide My Most Active Squad Rank / Hide My
Strongest Squad Rank (1.23) · Hide Rank Effects (added 1.22, removed 1.23). [S10, S15, S16]

Conflict: "Disable Presence" (Presence Auras page, unlocks after Tier 19) vs "Hide Presence"
(Main Quests page, Tier 20). They may be two different settings (one hides the visual, one
disables the bonus) — **unresolved**.
