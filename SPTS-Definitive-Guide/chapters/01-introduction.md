# Part I — Game Introduction and Fundamentals

> **Applies to:** the new / reworked **Super Power Training Simulator** (Roblox place
> [2202352383](https://www.roblox.com/games/2202352383/Super-Power-Training-Simulator)),
> relaunched **25 November 2026**. Game version at research cut-off: **1.25 (10 Dec 2026)**.
> Researched 2026-12-10. **Not** for SPTS Classic.

**In this chapter**

1. [What Super Power Training Simulator is](#1-what-super-power-training-simulator-is)
2. [Which game this guide covers (and which it doesn't)](#2-which-game-this-guide-covers-and-which-it-doesnt)
3. [The core gameplay loop](#3-the-core-gameplay-loop)
4. [Main objectives](#4-main-objectives)
5. [How progression works](#5-how-progression-works)
6. [How the world is structured](#6-how-the-world-is-structured)
7. [Understanding the interface](#7-understanding-the-interface)
8. [The five stats and how they relate](#8-the-five-stats-and-how-they-relate)
9. [Understanding training](#9-understanding-training)
10. [Understanding multipliers](#10-understanding-multipliers)
11. [Currencies and resources](#11-currencies-and-resources)
12. [Beginner mechanics and systems](#12-beginner-mechanics-and-systems)
13. [Important terminology](#13-important-terminology)
14. [Common misconceptions](#14-common-misconceptions)
15. [How to read this guide (confidence labels)](#15-how-to-read-this-guide-confidence-labels)

---

## 1. What Super Power Training Simulator is

**Super Power Training Simulator** (almost always shortened to **SPTS**) is a free-to-play
Roblox *incremental training* game. You raise five stats by training, unlock superpowers by
completing a quest chain, and fight other players — and, since the 2026 relaunch, gangs of
monster NPCs — as a hero or a villain. [S01]

| Fact | Value |
|---|---|
| Developer | **Sathopian** ("Sath"), through the Roblox group **The State of Mind** (ID 4347428) [S01, S06] |
| First released | 10 August 2018 [S01] |
| Relaunched ("the new SPTS") | **25 November 2026** — "rebuilt from the ground up. Same game, a lot more to do." [S10] |
| Roblox genre | Fighting · Simulation › Incremental Simulator [S01] |
| Server size | 30 players; busy public servers fill to about 20 [S01, S09] |
| Price | Free (optional Robux purchases) [S01, S05] |
| Private servers | Not available in the new game [S01, S19] |
| Visits / players (9 Dec 2026) | 262.9 million visits · ~17,000 concurrent players · 74 % like ratio [S01, S07] |

The official store description summarises the game in six lines — train your **Fists**,
your **Body**, your **mind** (psychic powers) and your **speed** "to the point of
teleportation", take the path of **Superhero or Supervillain**, and compete on **global
leaderboards** — and then lists what the relaunch added: *Auto Train, Auto Rejoin, powerful
new enemies, new equipment and rare rewards, new ways to push your training, new quests,
abilities and challenges, and "training levels far beyond anything possible before."* [S01]

## 2. Which game this guide covers (and which it doesn't)

SPTS has spawned many look-alikes and spin-offs. This guide documents **one** game.

| | This guide | Not this guide |
|---|---|---|
| Name on Roblox | 💥Super Power Training Simulator | 💥SPTS Classic; SPTS: Origin; SPTS Endless; SPTS RNG; SPTS: Justice; SPTS: Equilibrium; SPTS: Reborn; "Super Power Training Simulator 2"; Super Power Training League, Super Power Fighting/Grinding Simulator… |
| Place ID | **2202352383** (root place of universe 767752328) | Classic = sub-place 117251918330975; others are separate games |
| Era | **25 Nov 2026 →** | Classic: 2018 → Nov 2026 |

**How to know you are in the new game**

- You start next to **Sath** with a tutorial and a quest that asks for 20 Fist Strength and
  20 Body Toughness. [S15]
- There is an **SPTS CLASSIC** button at the top of the screen — pressing it takes you to the
  old game, which still runs inside the same Roblox experience. [S10, S16]
- The menu has tabs that never existed in Classic: **Hunt Index**, **Collection**, **Squad →
  Top Squads**, **Special → Game Passes**. [S10]
- You earn **+500 Tokens every minute** outside the Safe Zone ("100× more than Classic"). [S10]

> [!WARNING]
> Most "SPTS guides" on the internet were written for **Classic** and are wrong for the new
> game: different multipliers, different requirements, no private servers, no Grim Reaper or
> Ghost Rider quests, and many new systems (Shards, gangs, wings, armor, chains, dumbbells).
> If a source is dated before **November 2026**, assume it describes Classic.

## 3. The core gameplay loop

```
   ┌──────────────┐   gains ×   ┌──────────────────┐   unlock   ┌─────────────────────┐
   │ TRAIN a stat │ ──────────▶ │ STATS go up       │ ─────────▶ │ QUESTS (Sath) done  │
   │ (punch, push-│             │ FS BT MS JF PP    │            │ → skills, gear,     │
   │ ups, meditate│             └──────────────────┘            │   tokens            │
   │ run, jump)   │                    │  meet area                └─────────────────────┘
   └──────▲───────┘                    ▼  requirements                     │
          │                  ┌──────────────────┐                          │
          │   bigger         │ Better TRAINING  │◀─────────────────────────┘
          └───multipliers────│ AREAS / GEAR      │
                             └──────────────────┘
   TOKENS (500/min + quests) ──▶ buy TOKEN MULTIPLIERS (×2 each) ──▶ every gain doubles
   SHARDS (from gangs) ──▶ WINGS (damage) / PRESENCE AURAS (training bonus) / ARMOR (HP)
```

1. **Train** a stat with the matching hotbar tool or by standing in a training area.
2. Every training tick gives a **gain** = area × your token multiplier × your bonus.
3. Higher stats **unlock** better areas, quests and skills.
4. **Tokens** (earned passively and from quests) buy **token multipliers**, which double your
   gains for one stat each time.
5. From the mid-game, you also **fight gangs** for **Shards** and **armor**, which buy wings
   and presence auras that make you hit harder and train faster.

## 4. Main objectives

SPTS has no final boss or credits. Players set their own goals; the game rewards these:

| Goal | What it gives |
|---|---|
| Finish **Sath's 60 main quests** (30 tiers) | Every skill, Fly, weights, chains, dumbbells, ~6.06M Tokens, and the badge **"Completed All Sath's Quests"** (473 players had it on 9 Dec 2026) [S15, S04] |
| Reach the top **training areas** | Red God Star (10T FS), Red Acid Pool (10T BT), Crescent Moon (15Oc PP) [S12] |
| Climb the **22 ranks** (F → ΩΩΩΩ) | Cosmetic emblem; needs Total Power *and* alive time [S16] |
| Earn a **reputation title** | 22 hero and 22 villain titles [S16] |
| Complete the **Hunt Index** and **Collection** | Permanent HP, damage and training bonuses [S16] |
| Top the **leaderboards** / **Top Squads** | Recognition; squad places shown above heads [S10, S16] |

## 5. How progression works

Progression is gated by **stat thresholds**, not by levels or experience points:

- **Areas** have a stat requirement (e.g. the Blue God Star works from 1B Fist Strength).
- **Main quests** ask you to "Train X" of a stat; finishing a tier unlocks something.
- **Gear** (leg weights, chains, dumbbells) has stat requirements.
- **Gangs** show a recommended Total Power.
- **Ranks** need Total Power plus time alive.

The single most important early unlock is **Fly** (main quest Tier 9: 10K Jump Force +
10K Psychic Power) — it opens the sky, the Crystal (x100 FS), flying meditation (x10 PP)
and every high-tier area. [S14, S15] The full route is in
[Chapter 4](04-progression-walkthrough.md).

## 6. How the world is structured

The map is a remastered **city island** (spawn, Safe Zone, Sath, the Rock, City Port, Gym,
shops) surrounded by **sea** with small islands (Iceberg, Tornado, Volcano, gang camps), and
a **sky layer** with the Crystal, the **Floating Zen Temple**, the **Sky Hideout** and three
**God Stars**. It has a day–night cycle. Early on you can only walk the city; **Water Run**
(Tier 6) lets you cross water and **Fly** (Tier 9) opens everything else. [S10, S19]
Details: [Chapter 7](07-world-and-locations.md).

## 7. Understanding the interface

The following elements are documented in patch notes and the fan wiki. [S10, S13, S15, S16]

| Element | Where | What it does |
|---|---|---|
| **Hotbar** (toolbar) | bottom of screen | Training tools: **training punch** (slot 1, trains FS), **push-ups** (BT), **Psychic Power tool** (meditate, from Tier 2), dumbbell/chain when unlocked, **Bloxy Trophy** (Classic players). On phones only 3 tools fit; others go to the backpack. |
| **Weight buttons** | on screen after Tier 6 | Choose a leg weight (100 LB … 10M TON). |
| **Menu** (yellow button, bottom right) | bottom right | Your current multipliers are shown under it. Opens the tabs below. |
| Menu → **Quests** | tab, 3 pages | Page 1 main quests, page 2 daily, page 3 weekly. Since 1.25 the panel titles say **VIP x2** for VIP players, and the Token amounts shown already include the bonus. |
| Menu → **Skills** | tab | Skill list, levels (LVL), key bindings (rebind after Tier 5), controller buttons. |
| Menu → **Inventory** | tab | Your equipment. Since 1.24 each equipment slot has a skin slot next to it ([Chapter 10 §8.3](10-items-and-economy.md#83-skin-slots-124)); since 1.25 **Unequip Skins** takes them all off at once. |
| Menu → **Inventory → Bonus Detail** | tab | Your total bonus % (presence + Hunt Index + Collection). |
| Menu → **Collection** | tab | Every wing and presence aura you've ever obtained (+1 % each). |
| Menu → **Hunt Index** | tab | Gang drop tables; full armor sets show "Activated". |
| Menu → **Squad → Top Squads** | tab | Squad management, Most Active and Strongest boards (the top 100 of each since 1.24). |
| Menu → **Squad → Allies & Enemies** | tab (1.24) | Your squad's allied and enemy squads ([Chapter 10 §12](10-items-and-economy.md#12-squads-and-squad-points)). |
| Menu → **Defeat Log** | tab (1.24) | The players who defeated you, your revenges and your Black List ([Chapter 8 §10.1](08-combat-and-pvp.md#101-defeat-log-and-revenge-124)). |
| Menu → **Info** | tab | Shows your rank emblem and rank name; from Y - Class up with the rank's light (1.24). |
| Menu → **Special** | tab | Robux shop: Token, VIP and Game Passes buttons; Starter Packs. |
| Menu → **Settings** | tab | Number format (since 1.25: Suffix 1.5Qi, Scientific 1.5e18 or Letters 1.5f), hide options, PvP options such as the 1.25 switches Damage Heroes, Damage Villains and Damage Innocents (full list in [Chapter 13](13-reference-database.md)). |
| **Send Gifts** | window | Gift tokens or game passes to a player in your server. |
| **Rank icon** | bottom left | Pick which unlocked rank to display; "Next Rank Req." box. |
| **SPTS CLASSIC** button | top of screen | Teleports you to SPTS Classic. |
| **+Xp text** | above you while training | e.g. `+464.5Qa (52.42Qa+412.0Qa)`: total (base + bonus part). |
| **World signs** | at areas and gangs | Area requirements; gang tier, difficulty, recommended TP, Soul Attack PP, drop rates. |
| **Training guide lines / tutorial arrows** | in the world | Point to the next training spot; can be hidden with *Hide Tutorial*. Since 1.24 they no longer disappear in first person. |
| **Guide buttons** | on screen | The training guide buttons (they work with a controller since 1.21). Since 1.25 the row also has a **Monster guide** button, a red skull, that points you to the strongest monsters you can beat comfortably ([Chapter 9 §1](09-bosses-and-enemies.md#1-how-gangs-work)), and an arrow next to the buttons puts the row away. Since 1.26 the monster guide also counts one-hit kills with your skills and your gear's damage bonus, warns in orange when those monsters can defeat you fast, and has a new button picture. |
| **Tokens and Shards** | on screen | Your Tokens; since 1.25 your Shards show next to them all the time. |
| **Low health warning** | screen edges | Since 1.25 the edges glow red under 20 % health and blink faster under 10 %. |

On phones and tablets the menu is larger since 1.24, and the Inventory has a layout of its own
there: a bigger item list, and a tap on an item opens it as a card with large buttons. Small rule
text on the Top Squads, Defeat Log and Allies & Enemies pages, or the **?** next to it, can be
tapped to read it in large letters. [S10]

## 8. The five stats and how they relate

| Stat | Short | Raises | Protects against | Trained by |
|---|---|---|---|---|
| **Fist Strength** | FS | Punch / Energy Sphere / Bullet Punch / Hammer Strike damage | — | Punching |
| **Body Toughness** | BT | Max HP | Fist-Strength attacks (and reflects them) | Push-ups; standing in dangerous places |
| **Movement Speed** | MS | Running speed, Teleport distance | — | Running (with weights) |
| **Jump Force** | JF | Jump height, **flight speed** | — | Jumping (with weights) |
| **Psychic Power** | PP | Psychic attacks, invisibility, seeing invisible players | **Psychic attacks** | Meditating |

**Total Power (TP)** = the sum of all five stats; it is used for ranks, squads and the
recommended power on gang signs. [S11]

Key relationships:

- **FS vs BT** — punches are blocked by the target's BT. If an attacker's FS is **10×** your
  BT, one punch can kill you; if your BT is 10× their FS, you **reflect** all the damage. [S11]
- **PP vs PP** — psychic attacks ignore BT; only PP protects. Soul Attack needs **10×** the
  target's PP. [S11, S14]
- **MS ≠ flight speed** — flying uses JF only. [S11]

Full details: [Chapter 2](02-stat-encyclopedia.md).

## 9. Understanding training

- Each stat trains at its own **tick speed**: FS and push-ups every ~0.72 s, BT in an area
  every ~1.27 s, PP every ~1.5 s, MS ~1.5 s, JF ~1.0–1.15 s. [S11, S13]
- A **training area** multiplies each tick (Rock x10 → Red God Star x800,000 for FS). Most
  areas hurt you and give nothing if you're under their requirement; **BT areas** already pay
  from 1/20 of the requirement but keep hurting you until ~4×. [S12]
- **Equipment** (weights, dumbbells, chains) multiplies the tick size, never the speed. [S11]
- **AFK training** is an official feature: if nobody kills you, you keep training while idle;
  the game auto-rejoins you before Roblox's idle kick and returns you to your spot. Since
  update 1.16, dying ends AFK training. [S10]

Full details: [Chapter 3](03-training-encyclopedia.md).

## 10. Understanding multipliers

```
gain per tick = area (or equipment) multiplier × token multiplier (that stat) × (1 + bonus %)
```

- **Token multipliers** are bought **per stat** in the menu. Each purchase **doubles** that
  stat's multiplier: x2 for 100 tokens, x4 for 200, x8 for 500 … x16,384 for 1M … with no
  known maximum. [S13]
- **Bonus %** (FS, BT, PP only) comes from your Presence aura, Hunt Index set bonuses and the
  Collection. [S13]
- Example: x32 token multiplier at the Crystal (x100) = **3,200 FS per punch**; with a +150 %
  presence aura ≈ **8,000**. [S11]

## 11. Currencies and resources

| Resource | How you get it | What it's for |
|---|---|---|
| **Tokens** | 500/min outside the Safe Zone; main, daily, weekly quests; Robux | Token multipliers |
| **Shards** | Defeating gang NPCs; main quest Tier 15 | Mystery Merchant packs (wings, presence auras); Exclusive Shop |
| **Robux** | Real money | Token packs, VIP, game passes, shop items |

Details: [Chapter 10](10-items-and-economy.md).

## 12. Beginner mechanics and systems

- **Safe Zone** — the starter street at spawn is the only place nobody can hurt you. You earn
  **no tokens, alive time or Squad Points** while inside it. [S10, S19]
- **PvP is on everywhere else.** Players farm kills at the Rock next to spawn. [S11]
- **Death** — you respawn and must walk back; since 1.16 you no longer resume AFK training
  after being killed. Dying resets your **alive time** (used for ranks). [S10, S16]
- **NPC dialogue** gives you a temporary force field. [S19]
- **Tutorial** — tips and arrows guide you; turn them off with *Hide Tutorial*. [S10]
- **Saving** — automatic, and immediately after every purchase. If your previous server is
  still saving you'll see "LOADING YOUR SAVE" briefly. [S10]
- **Controllers** are supported (Xbox/PlayStation on PC and console since 1.19, on touch
  devices since 1.22). [S10]
- **Codes** — the game has **no code system**. [S19]

## 13. Important terminology

| Term | Meaning |
|---|---|
| FS, BT, MS, JF, PP / psy | The five stats |
| TP | Total Power (sum of stats) — sometimes also "Teleport" in chat |
| Multi | Your token multiplier for a stat |
| Area | A training spot that multiplies gains |
| Tick / gain | One training payout |
| AFK | Away from keyboard — training while idle |
| AFK requirement | BT at which a BT area stops hurting you |
| Death training / suicide farming | Training in a BT area that kills you, then returning |
| DST | Devil's Secret Training Area |
| God Stars | Blue, Green and Red God Star (FS areas in the sky) |
| Gang / monster | Hostile NPC group with a tier (Bully … Overlord) |
| Shards | Currency dropped by gangs |
| Mystery Merchant | The Shard Collector's pack shop |
| Presence aura | Equippable aura that boosts FS/BT/PP training |
| Hunt Index | Menu tab tracking gang drops and armor sets |
| Collection | Menu tab counting every wing/presence aura you've obtained |
| OG | Player who started SPTS Classic in 2020 or earlier (since 1.26; 1.25 said before 2020; before that, anyone who played Classic before 25 Nov 2026) |
| K, M, B, T, Qa, Qi, Sx, Sp, Oc, No | 10³, 10⁶, 10⁹, 10¹², 10¹⁵, 10¹⁸, 10²¹, 10²⁴, 10²⁷, 10³⁰ |

Full glossary: [Chapter 13 §Glossary](13-reference-database.md#glossary).

## 14. Common misconceptions

| Myth | Reality |
|---|---|
| "There are SPTS codes." | There is no code box in SPTS; sites listing codes are wrong or describe other games. Never give your password to a "codes" site. [S19] |
| "I'll buy a private server to train safely." | The new game has **no private servers** (Roblox lists private servers as disabled). [S01, S19] |
| "Movement Speed makes me fly faster." | Flight speed comes from **Jump Force**. [S11] |
| "Ranks and stat auras make me stronger." | Both are cosmetic. **Presence auras** are the exception (training bonus). [S16] |
| "High BT protects me from everything." | Psychic attacks (Soul Attack, Sword Array, Killing Intent) ignore BT. [S11] |
| "Weights make me train faster." | They make each gain **bigger**, not more frequent. [S11] |
| "Half Skill Cooldown makes me train faster." | It only speeds up attacks. [S05] |
| "Classic guides still work." | Numbers, areas, quests and systems changed in the 2026 rebuild. |
| "Tokens per minute go up over time." | Flat 500/min. [S19] |
| "Staying in the Safe Zone is free AFK." | No tokens, alive time or Squad Points accrue there. [S10] |

## 15. How to read this guide (confidence labels)

Every number in this guide carries one of these labels (in a **Conf.** column or in brackets):

| Label | Meaning |
|---|---|
| **T1** | Official / first-party: Roblox data for place 2202352383, store text, developer patch notes |
| **T1-mirror** | Official text read from a copy: the developer's patch notes as copied onto the wiki's Game Updates page |
| **C** | Confirmed — tested twice in game by the community wiki team, or measured from recordings |
| **P** | Partially tested — one tester so far |
| **R** | Reported — sent in by players, not yet tested by a second person |
| **R+** | Reported, with an independent check — a second site measured or checked the value in game |
| **D** | Derived — calculated in this guide (formula shown) |
| **U** | Unverified — conflicting, unknown, or carried over from Classic |

Source tags such as **[S10]** point to the [source directory](15-sources-and-changelog.md).
The author of this guide did **not** play-test in game; see
[Chapter 15 §Limitations](15-sources-and-changelog.md#limitations-of-this-research).

---

### Sources for this chapter

- **S01** Roblox experience record, universe 767752328 — <https://www.roblox.com/games/2202352383/Super-Power-Training-Simulator>; API <https://games.roblox.com/v1/games?universeIds=767752328>
- **S04** Roblox Badges API — <https://badges.roblox.com/v1/badges/568470027249151>
- **S05** Roblox Game Pass API — <https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=100>
- **S06** Roblox Groups/Users API — <https://groups.roblox.com/v1/groups/4347428>
- **S07** Roblox Votes API — <https://games.roblox.com/v1/games/votes?universeIds=767752328>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats pages — <https://superpowertrainingsimulator.wiki/wiki/stats>
- **S12** SPTS Wiki: Training Areas — <https://superpowertrainingsimulator.wiki/wiki/training-areas>
- **S13** SPTS Wiki: Multipliers — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Main Quests — <https://superpowertrainingsimulator.wiki/wiki/main-quests>
- **S16** SPTS Wiki: Progression pages — <https://superpowertrainingsimulator.wiki/wiki/ranks>, <https://superpowertrainingsimulator.wiki/wiki/bloxy-trophy>
- **S19** SPTS Wiki: FAQ, Places, Glossary — <https://superpowertrainingsimulator.wiki/wiki/faq>
