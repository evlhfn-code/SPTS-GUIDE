# Part III — Complete Training Encyclopedia

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels: **T1** official · **C** confirmed · **P** partly tested · **R** reported ·
> **D** derived (calculated here) · **U** unverified.

This chapter documents **every training method** in the new SPTS: 6 Fist Strength methods + 7
dumbbells, 9 Body Toughness methods + 4 chains, 12 Psychic Power methods, and the
Movement Speed / Jump Force weight system with the Gym — plus AFK training, combinations,
efficiency comparisons and the training rules that changed in patches.

**In this chapter**

1. [How training works](#1-how-training-works)
2. [Fist Strength methods](#2-fist-strength-methods)
3. [Body Toughness methods](#3-body-toughness-methods)
4. [Psychic Power methods](#4-psychic-power-methods)
5. [Movement Speed & Jump Force methods](#5-movement-speed--jump-force-methods)
6. [Endgame equipment: dumbbells and chains](#6-endgame-equipment-dumbbells-and-chains)
7. [AFK and passive training](#7-afk-and-passive-training)
8. [Special training mechanics](#8-special-training-mechanics)
9. [Training combinations](#9-training-combinations)
10. [Efficiency comparisons](#10-efficiency-comparisons)
11. [Best method by progression stage](#11-best-method-by-progression-stage)
12. [Restrictions and limits](#12-restrictions-and-limits)
13. [Training-related patch history](#13-training-related-patch-history)

---

## 1. How training works

### 1.1 The gain formula

```
gain per tick = A × M × (1 + B)
  A = area multiplier, or equipment multiplier (weight / dumbbell); chains multiply ON TOP of BT areas
  M = your token multiplier for that stat (bought in the menu; doubles per purchase)
  B = bonus % (FS, BT, PP only): Presence aura + Presence Collection + Hunt Index set bonuses
```

In game the gain appears above you as e.g. **`+464.5Qa (52.42Qa+412.0Qa)`** — the total,
then (base + bonus part). The setting *Short +Xp Text* shows only the total. [S13 C, S10]

**Checked example (C):** a player with +786 % bonus (Abyssal Tide +770 %, Hunt Index sets
Crusher→Slayer +8 %, presence Collection +8 %) had a base gain of 52.42Qa; the bonus part was
52.42Qa × 7.86 = **412.0Qa**, exactly what the game showed. [S13]

### 1.2 Tick speed (how often you gain)

| Activity | One gain every | ≈ per minute | Conf. |
|---|---|---|---|
| Fist Strength (training punch, any area, dumbbell) | 0.72 s | 83 | C |
| Body Toughness — push-ups | 0.72 s | 84 | C |
| Body Toughness — in a BT area | **1.27 s** | 47 | C |
| Psychic Power — meditating (anywhere) | 1.51 s | 39–40 | C |
| Movement Speed — running / treadmill | ~1.5–1.55 s | 39–40 | C |
| Jump Force — trampoline (recorded) / outdoors (counted) | 1.03 s / ~1.15 s | 58 / 52 | C |

Weights, dumbbells and chains **never change tick speed** — they make each gain bigger.
BT is the only stat where an *area* changes tick speed. [S11, S13]

### 1.3 What happens below a requirement

| Area type | Below requirement | Conf. |
|---|---|---|
| FS objects (God Stars) | You lose HP and gain **nothing** | C |
| PP spots (Zen Temple) | You take damage and gain **nothing** | C |
| BT areas without a chain | You **gain** from **1/20** of the requirement, but take damage; damage stops around **4×** the requirement | C |
| BT areas **with** a chain | You gain **nothing** below the chain's area requirement, only damage | C |
| Leg weights | "Too heavy!" — no XP, you barely move/jump | C |
| Dumbbell/chain too heavy | Since 1.19 you can equip it, but it hurts you every second (no longer instant death) | T1-mirror |

Sources: S12, S10.

---

## 2. Fist Strength methods

You train FS with the **training punch** in hotbar slot 1 (not the Punch skill). Punch the
air or an FS object; standing on the Rock also counts. [S11, S12]

| Method | Location | Requirement / unlock | Mult. | FS per minute* | Stage | Conf. |
|---|---|---|---|---|---|---|
| Air punch | anywhere | none | x1 | 83 | first minutes | C |
| **Rock** | big white boulder in the park next to spawn & Sath | finish Main Quest **Tier 3** | x10 | 833 | early (pre-Fly) | C |
| **Crystal** | blue crystal on the cloud above the Tornado | no stat req.; needs **Fly** to reach | x100 | 8.3K | post-Fly until 1B | C |
| **Blue God Star** | sky, ~Zen Temple height, in a map corner (glows blue at night) | **1B FS** | x2,000 | 167K | 1B → 100B | C |
| **Green God Star** | high above the Iceberg (ringed) | **100B FS** | x40,000 | 3.33M | 100B → 10T | C |
| **Red God Star** | highest point, above the map centre; walkable | **10T FS** | x800,000 | 66.7M | 10T → 250T | C |
| Dumbbells I–VII | anywhere (equipment) | Main Quest **Tier 23**; Weight I 250T FS | x35M → x1.8Qa | 2.9B → 150Qa | 250T+ | C/R+ |

\*Per minute **at token multiplier x1 and no bonus** = 83.3 × mult (D). Multiply by your token
multiplier and (1 + bonus).

### Per-method notes

**Air punch** — Advantage: available everywhere, including while standing in a BT pool.
Disadvantage: x1. Use only until Tier 3. [S11]

**Rock** — Advantages: the only FS area you can use without flying; standing on it works.
Disadvantages: right next to spawn, so players farm kills there; keep BT up. Tested exactly
x10. [S11, S12]

**Crystal** — Advantages: x100 with no stat requirement. Disadvantages: needs Fly (Tier 9);
exposed in the sky. Tested exactly x100. [S12]

**Blue / Green / Red God Star** — Advantages: huge multipliers (each 20× the previous). Hitting
one before its requirement costs HP and gives nothing. The Blue star is hard to see by day
(sky-coloured) — look at night. Tested exactly x2,000 / x40,000 / x800,000. [S12]

**Dumbbells** — see [§6](#6-endgame-equipment-dumbbells-and-chains). Weight I alone is
**43.75×** the Red God Star (35M ÷ 800K, D).

> [!NOTE]
> **Open question (U):** whether a dumbbell *stacks* with an FS area (e.g. Weight I on the
> Red God Star) is not documented — the wiki's tests used dumbbells in open air and its formula
> says "area *or* weight". A simple test is listed in
> [research/unresolved-questions.md](../research/unresolved-questions.md) (B1).

---

## 3. Body Toughness methods

Stand in — or **fly over** — a dangerous place, or do push-ups with the BT tool. [S11, S19]

| Method | Location | Min. gain (1/20) | Requirement | ≈ Safe AFK | Mult. | BT per minute* | Conf. |
|---|---|---|---|---|---|---|---|
| Push-ups | anywhere | — | — | — | x1 | 84 | C |
| **Ice Bath** | City Port | 5 | 100 | ~400 | x5 | 236 | C |
| **Fire Bath** ("Fire Pit") | City Port | 500 | 10K | ~40K | x10 | 472 | C |
| **Iceberg** | iceberg in the sea (enter at the bottom) | 5K | 100K | ~400K | x20 | 945 | C |
| **Tornado** | rock pillar in the sea, dark cloud | 50K | 1M | ~4M | x50 | 2.36K | C |
| **Volcano** | inside the volcano (gap in the rocks) | 500K | 10M | ~40M | x100 | 4.72K | C |
| **Hell Fire Pit** | Devil's Secret Training Area | 50M | 1B | ~4B | x2,000 | 94.5K | C |
| **Green Acid Pool** | Devil's Secret Training Area | 5B | 100B | ~300B | x40,000 | 1.89M | C |
| **Red Acid Pool** | Devil's Secret Training Area | 500B | 10T | ~23T–40T | x800,000 | 37.8M | C (AFK R) |

\*Per minute at token multiplier x1, no bonus: push-ups 83.3 × 1; areas 47.2 × mult (D).

### Per-method notes

**Push-ups** — Advantages: safe, anywhere, fast ticks (0.72 s). Disadvantage: x1 — the Ice
Bath is already ~2.8× faster per minute, so stop doing push-ups at 100 BT. [D]

**City Port (Ice Bath, Fire Bath)** — the "secret training port": a long brick warehouse with
garage doors and a staircase to the central door. Sath's early quests lead you there. Tested
x5 and x10. [S12]

**Iceberg / Tornado / Volcano** — island areas reachable with Water Run (Tier 6) or Fly. The
Crystal floats above the Tornado. You train *inside* the Iceberg (opening at the bottom) and
*inside* the Volcano (gap in the rocks). Tested x20 / x50 / x100. [S12]

**Devil's Secret Training Area (DST)** — entrance: a green door under a wooden porch with a
lamp, in a brick wall (a house with a small fence). Inside: the **Hell Fire Pit** (red room,
green smoke), the **Green Acid Pool** (glowing green floor) and the **Red Acid Pool** (the
strongest BT area). Tested x2,000 / x40,000 / x800,000. [S12]

### AFK safety in BT areas

"Safe AFK" means BT high enough that the area no longer hurts you. The wiki's rule of thumb is
~4× the requirement, but measurements vary: [S12]

- With **max armor**, ~**2.1×** was already safe (Fire Bath with Chain II at 340Qa vs 159Qa).
- Red Acid Pool without a chain was safe at 20T (2× its 10T).
- Ice Bath with Chain I needed 90–100T (3.6–4× of 25T); a lightly-armored player still died at 104.8T (4.2×).
- With **no armor at all**, one player measured ~**7.87×** (R).
- On video, Chain I in the Ice Bath needed **185T (7.4×)** without armor but only **120T (4.8×)**
  with the Warrior armor set (R, added to the wiki on 9 Dec).

Armor's extra HP is the likely reason for the spread. If you still lose HP, train more before
going AFK.

---

## 4. Psychic Power methods

Meditate with the **Psychic Power tool** (from Main Quest Tier 2). Meditating sits you down.
All spots above x10 are on the **Floating Zen Temple** (sky island — needs Fly). [S11, S12]

| Method | Where on the temple | Requirement | Mult. | PP per minute* | Conf. |
|---|---|---|---|---|---|
| Meditate | anywhere | — | x1 | 40 | C |
| **Meditate while flying** | in the air | Fly (Tier 9) | x10 | 397 | C |
| First (Grass) Lawn | right of the waterfall | 1M | x100 | 3.97K | C |
| Second (Grass) Lawn | left of the waterfall | 1B | x10,000 | 397K | C |
| The Bridge | red wooden bridge over the waterfall | 1T | x1,000,000 | 39.7M | C |
| Waterfall | inside the glowing waterfall | 1Qa | x100,000,000 | 3.97B | C |
| Spirit Lantern | right of the bridge (small glowing lantern) | 100Qa | x2B | 79.5B | C |
| Yin Yang Lawn | left of the bridge (yin-yang sign) | 10Qi | x40B | 1.59T | C |
| Life Tree | above the Spirit Lantern (golden leaves) | 1Sx | x800B | 31.8T | C |
| Mind Moai | above the Yin Yang Lawn (purple-glowing stone head) | 250Sx | x60T | 2.38Qa | C |
| Spirit Gate | red gate at the top, glowing circle | 60Sp | x5Qa | 199Qa | R |
| Crescent Moon | big crescent moon behind & above the Spirit Gate | 15Oc | x400Qa | 15.9Qi | P (untested gain) |

\*At token multiplier x1, no bonus: 39.7 × mult (D).

- Flying x10 does **not** stack with a temple multiplier. [C]
- Below a requirement you take damage and gain nothing (unlike BT). [C]
- Patch 1.08 made the 100Qa, 10Qi, 1Sx and 250Sx zones cover their whole grass platform
  (standing near the edge used to give only the basic gain). [S10]
- Tests: Omnimas checked every spot up to the Spirit Gate with a x1,048,576 multiplier; Life
  Tree verified at 209.7Qa per gain with x262,144 (= x800B). [S12]
- Pattern: from the Life Tree on, each spot is ~75–83× the previous while the requirement grows
  ~250×. [S12]

**Advantages / disadvantages.** Flying meditation is the only boost between 10K and 1M PP —
it's 10× the ground rate but leaves you exposed in the air. Zen Temple spots are enormous but
strictly gated. PP has the slowest ticks of the three main stats.

---

## 5. Movement Speed & Jump Force methods

MS and JF have **no training areas**. You multiply them with **leg weights** (from Main Quest
Tier 6) and can AFK them in the **Gym**. [S12]

### 5.1 Leg weights (9)

Each weight needs **both** MS and JF, whether you run or jump with it. Too low → *"Too heavy!
This weight needs … Take it off to move and train normally."* (since 1.23 it shows both
numbers). [S12, S10]

| Weight | Colour | Mult. | MS needed | JF needed | MS / min* | JF / min* | Conf. |
|---|---|---|---|---|---|---|---|
| none | — | x1 | — | — | 39 | 58 | C |
| 100 LB | White | x2 | 100 | 500 | 77 | 117 | C |
| 1 TON | Yellow | x5 | 5K | 10K | 194 | 291 | P |
| 10 TON | Cyan | x10 | 10K | 20K | 387 | 583 | P |
| 100 TON | Red | x20 | 50K | 50K | 774 | 1.17K | P |
| 1K TON | Black/Purple | x50 | 250K | 250K | 1.94K | 2.91K | P |
| 10K TON | Black/Red | x100 | 1M | 1M | 3.87K | 5.83K | P |
| 100K TON | Black/Blue | x250 | 5M | 5M | 9.68K | 14.6K | P |
| 1M TON | Black/Orange | x500 | 25M | 25M | 19.4K | 29.1K | P |
| 10M TON | Black/White | x1,000 | 100M | 100M | 38.7K | 58.3K | P |

\*At token multiplier x1: MS 38.7 × mult, JF 58.3 × mult (trampoline tick) (D).

Notes: the 100 LB MS requirement (100) is from the Weights page; other wiki pages still say
"Unknown". Requirements were read from the in-game "Too heavy!" messages. [S12]

### 5.2 The Gym

A grey building with **GYM** on the front (rebuilt in 1.16). Inside: **treadmills marked
"AFK MS"** and **trampolines marked "AFK JP"**. Stand on one to train MS or JF while AFK.
The Gym itself is x1 — only your weight counts. Treadmills/trampolines give the steadiest
ticks. [S12]

| | Running / jumping outdoors | Gym treadmill / trampoline |
|---|---|---|
| Needs input | yes | **no (AFK)** |
| Tick regularity | jumps vary in height → irregular | steady |
| Multiplier | weight | weight |
| Use | while travelling | overnight / while busy |

---

## 6. Endgame equipment: dumbbells and chains

When you reach the last FS and BT areas, Sath gives you equipment that keeps scaling. [S12, S15]

### 6.1 Dumbbells (FS) — Main Quest Tier 23 (250T FS, 200T BT, 50T PP)

| Dumbbell | FS needed | Mult. | vs previous | FS / min* | Conf. |
|---|---|---|---|---|---|
| Weight I | 250T | x35M | 43.75× Red God Star | 2.92B | C |
| Weight II | 30Qa | x700M | 20× | 58.3B | C |
| Weight III | 3Qi | x13B | 18.6× | 1.08T | C |
| Weight IV | 300Qi | x250B | 19.2× (tested 19.22×) | 20.8T | C |
| Weight V | 35Sx | x5T | 20× | 417T | req C / mult R+ |
| Weight VI | 3.5Sp | x100T | 20× | 8.33Qa | req C / mult R+ |
| Weight VII | 400Sp | x1.8Qa | 18× | 150Qa | req C / mult R+ |

\*At token multiplier x1 (D). Tests: Weight I ×35M and II ×700M from plain-punch comparisons;
Weight III 212.9T/punch at x16,384; Weight IV 7.548Qa → 145.1Qa when switching from III. [S12]
**R+** = community value backed by an independent one-punch measurement on a second site, e.g.
Weight VII gave 3.774Sx at token x2,097,152 → 3.774Sx ÷ 2,097,152 = **x1.80Qa** (D ✓). [S20]

### 6.2 Chains (BT) — Main Quest Tier 22 (1T FS, 25T BT, 5T PP)

A chain **multiplies on top of a BT area** and **restarts the area ladder**: with a chain,
even the Ice Bath beats the Red Acid Pool without one. [S12]

**BT needed to train in each area with each chain (C):**

| Area | Chain I | Chain II | Chain III | Chain IV |
|---|---|---|---|---|
| *Can equip at* (since 1.24) | 25T (Tier 22) | 60Qa | 150Qi | 400Sx |
| Ice Bath | 25T | 60Qa | 150Qi | 399.9Sx |
| Fire Bath | 66.25T | 159Qa | 397.5Qi | 1.059Sp |
| Iceberg | 175.5T | 421.3Qa | 1.053Sx | 2.808Sp |
| Tornado | 465.2T | 1.116Qi | 2.791Sx | 7.443Sp |
| Volcano | 1.232Qa | 2.958Qi | 7.397Sx | 19.72Sp |
| Hell Fire Pit | 3.267Qa | 7.841Qi | 19.60Sx | 52.27Sp |
| Green Acid Pool | 8.657Qa | 20.77Qi | 51.94Sx | 138.5Sp |
| Red Acid Pool | 22.94Qa | 55.06Qi | 137.6Sx | 367.0Sp |
| **Chain multiplier** | ≈x300K (C) | x80M (P → R+) | x20B (C) | x5T (C) |

Rules (C): with a chain **each next area gives 2× the previous** (instead of up to 20×) and
needs ≈2.65× more BT; **no death-training with chains**. Since **1.24** a chain can only be worn
from the BT at which it trains, its Ice Bath requirement: Chain I 25T, II 60Qa, III 150Qi,
IV 400Sx (T1-mirror, C). Before 1.24, Chains II–IV could be worn from half of that (30Qa, 75Qi,
200Sx) but trained nothing until you reached it. For Chain IV the wiki gives 400Sx to wear it and
399.9Sx for the Ice Bath; both are kept as given. [S10, S12] Chain IV's x5T is **Confirmed** on
the wiki since 11 Dec (was Stage 1): two players saw the gain go from 6.553Qa with Chain III to
1.638Qi with Chain IV at the same multiplier, exactly 250×, and x20B × 250 = x5T. [S12]

Verification (C): x65,536 multiplier × Iceberg x20 × Chain III x20B × (1 + 10.19 bonus) =
**293.3Qa per gain**, matching the game.

**Area multipliers with a chain on** (D from the tested 2× rule; a second site states the same
ladder as checked in two areas [S20]):

| Area | Ice Bath | Fire Bath | Iceberg | Tornado | Volcano | Hell Fire Pit | Green Acid | Red Acid |
|---|---|---|---|---|---|---|---|---|
| Without a chain | x5 | x10 | x20 | x50 | x100 | x2,000 | x40,000 | x800,000 |
| **With a chain** (then × chain mult.) | x5 | x10 | x20 | **x40** | x80 | x160 | x320 | x640 |

**The chain multipliers are Ice Bath figures.** Each compares a chain with the Ice Bath *without*
one; the wiki's table has said "measured in the Ice Bath" since 9 Dec. Further up the ladder a
chain's lead over the same area without one shrinks, because without a chain the steps between
areas are up to 20× and with one only 2×: Chain I gives about **300,000×** the Ice Bath alone but
only about **24,000×** the Hell Fire Pit alone (160 × 300K = 48M against x2,000; D). For the other
areas use the ladder above or the wiki's SPTS Calculator. [S12]

Worked example (D): Chain I in the Fire Bath at token x8,192 → 10 × 8,192 × 300,000 =
**24.58B per gain** before bonus. P → R+ for Chains II and IV means a second site reports
checking them in game. [S20]

**"Body Lock Chain":** a second site reported this in-game name for Chain II (R) [S20]; the 1.24
patch notes use it for all four chains (T1-mirror) [S10].

---

## 7. AFK and passive training

The store page advertises **"Auto Train and keep progressing with less effort"** and
**"Auto Rejoin and jump straight back into training"**. [S01, T1]

| Mechanic | How it behaves (v1.26) | Source |
|---|---|---|
| AFK in an area | You keep training while idle as long as you don't die; BT needs the AFK-safe level | S12 |
| Put back on your spot | If you're nudged/pushed off while AFK, you're put back (1.18, 1.23) | S10 |
| Auto rejoin | After **15 min** without input (1.22; was 10), and in step with Roblox's idle clock to avoid the 20-minute idle kick (Error 278) (1.13) | S10 |
| Return after rejoin | If you left **alive** while training you return to the same spot with the same HP (within 5 minutes); not if you were dead (1.04, 1.22) | S10 |
| Tool back in hand | After auto rejoin the game keeps trying until your training tool is in your hand (1.10) | S10 |
| **Death ends AFK** | Since **1.16**, if you're killed you are **not** returned to AFK training — walk back yourself | S10 |
| Speed while AFK | Unlocked by Main Quest Tier 7 (1K JF); exact effect undocumented | S15 (U) |
| Gym | AFK MS treadmills / AFK JP trampolines | S12 |
| Tokens while AFK | 500/min outside the Safe Zone (none inside) | S13 |

**What AFK training is good for:** overnight BT in an area you're safely above, PP on a Zen
spot, MS/JF in the Gym, and steady token income. **Risks:** other players can kill you (then
AFK stops); AFK-safe BT is higher than the requirement.

> [!CAUTION]
> These are developer-provided features. Third-party auto-clickers, macros and scripts are not
> part of this guide and can break Roblox's rules; the game added "new moderator tools and more
> protection against cheating" in 1.21. [S10] The wiki's *SPTS NPC Macro* (added 9 Dec) is said to
> have the game group admin's permission; see [Chapter 12 §13](12-advanced-strategies.md#13-bugs-exploits-and-unintended-behaviour) for what is and
> isn't known.

---

## 8. Special training mechanics

### 8.1 The 1/20 rule (BT only)
BT areas pay from **1/20** of their requirement (Ice Bath from 5 BT, Hell Fire Pit from 50M).
Moving up early is often faster than staying safe one area lower. [S12]

### 8.2 Death training after update 1.16
"Death training" / "suicide farming" = stand in a stronger BT area until you die, then return.
Before 1.16 you respawned at your training spot; **since 1.16 you must walk back**, so it's
slower. [S10]

Break-even (D): let *r* = (next area mult) ÷ (current area mult), *k* = ticks you survive per
life, *W* = seconds lost per death (respawn + travel). Death-training beats AFK in the lower
area when

```
W < 1.27 × k × (r − 1)
```

With *r* = 20 (e.g. Volcano → Hell Fire Pit) and *k* = 10 ticks: W < 241 s — so with Fly it
can still pay off for active play. With chains (*r* = 2) it never pays, and chains give **no
gain** below requirement anyway. Each death also **resets alive time** (ranks). *k* per area
is not measured.

### 8.3 Flying meditation (x10 PP)
Meditate in the air after unlocking Fly; this is the only PP boost until 1M. [S12]

### 8.4 Flying over BT areas
You gain BT by flying over a BT area, not only by standing in it. [S19]

### 8.5 Chains restart the area ladder
See [§6.2](#62-chains-bt--main-quest-tier-22-1t-fs-25t-bt-5t-pp).

### 8.6 Area edge cases
Some Zen spots used to pay only base gain at the platform edge (fixed 1.08). [S10]

---

## 9. Training combinations

| Combination | Works? | Details | Source |
|---|---|---|---|
| **Dumbbell in a BT pool** → FS + BT at once | ✅ Yes (patch notes, T1-mirror) | "Lifting a dumbbell in a Body Toughness pool still trains both" (stated as unchanged in 1.21) | S10 |
| **Air-punching in a BT pool** → FS + BT | ✅ Yes (wiki and patch notes; no separate test) | The BT page says "You also gain the other stats in BT areas", and 1.21 says "punching the air still works everywhere" | S10, S11 |
| Swapping chain ↔ dumbbell rapidly | ❌ Patched 1.21 | Now wait 2 s between them | S10 |
| Fly-meditation + God Star punching | ❌ | Meditating sits you down; can't punch | S11 |
| Fly-meditation + flying over a BT area | ❓ U | Plausible from the rules above but untested | — |
| Flying x10 + Zen Temple spot | ❌ | Doesn't stack | S12 |
| Weights on while doing other training | ✅ (MS/JF only train when moving) | Wearing a weight multiplies MS/JF gains when you run/jump | S12 |

The **dumbbell-in-a-BT-pool** combo gives free BT: worth up to ~13 % of an hour of chain training
right after Tier 23, and fading to noise by Chain II, because you can't wear a chain while lifting
([Chapter 12 §6.1](12-advanced-strategies.md#61-dumbbell-in-a-bt-pool-legal-confirmed)).

---

## 10. Efficiency comparisons

### 10.1 Relative gain per minute (token multiplier x1, no bonus — D)

| Rank | FS | BT | PP |
|---|---|---|---|
| 1 | Air 83 | Push-ups 84 | Meditate 40 |
| 2 | Rock 833 | Ice Bath 236 | Fly-meditate 397 |
| 3 | Crystal 8.3K | Fire Bath 472 | First Lawn 3.97K |
| 4 | Blue Star 167K | Iceberg 945 | Second Lawn 397K |
| 5 | Green Star 3.33M | Tornado 2.36K | Bridge 39.7M |
| 6 | Red Star 66.7M | Volcano 4.72K | Waterfall 3.97B |
| 7 | Weight I 2.92B | Hell Fire Pit 94.5K | Spirit Lantern 79.5B |
| 8 | Weight II 58.3B | Green Acid 1.89M | Yin Yang Lawn 1.59T |
| 9 | Weight III 1.08T | Red Acid 37.8M | Life Tree 31.8T |
| 10 | Weight IV 20.8T | + Chains I–IV | Mind Moai 2.38Qa |

### 10.2 How long each area lasts (D — illustrative)

Time to train from an area's requirement to the next area's requirement **while standing in
that area**, with **no bonus** and a fixed token multiplier (real players keep upgrading, so
treat these as upper bounds):

| Climb | x1,024 | x16,384 | x262,144 |
|---|---|---|---|
| Blue God Star 1B → Green 100B (FS) | 9.7 h | 36 min | 2.3 min |
| Green God Star 100B → Red 10T (FS) | 2.0 days | 3.0 h | 11 min |
| Red God Star 10T → Weight I 250T (FS) | 2.4 days | 3.7 h | 14 min |
| Weight I 250T → Weight II 30Qa (FS) | 6.9 days | 10.4 h | 39 min |
| Volcano 10M → Hell Fire Pit 1B (BT) | 3.4 h | 13 min | <1 min |
| Hell Fire Pit 1B → Green Acid 100B (BT) | 17.1 h | 1.1 h | 4 min |
| Green Acid 100B → Red Acid 10T (BT) | 3.6 days | 5.3 h | 20 min |
| First Lawn 1M → Second Lawn 1B (PP) | 4.1 h | 15 min | 1 min |
| Second Lawn 1B → Bridge 1T (PP) | 40.9 h | 2.6 h | 10 min |
| Bridge 1T → Waterfall 1Qa (PP) | 17.1 days | 25.6 h | 1.6 h |

Formula: `time = (next requirement − current requirement) ÷ (area mult × token mult × ticks per minute)`.
With a +1,000 % bonus (×11) divide by 11. Lesson: **token multipliers and bonuses matter far
more than raw hours** — each doubling halves every time in the table.

### 10.3 Why move up early (BT)
At the Volcano with 50M BT (1/20 of Hell Fire Pit's 1B), the Hell Fire Pit pays **20×** more
per tick. Even with deaths, it wins whenever the break-even in §8.2 holds.

---

## 11. Best method by progression stage

| Stage (gate) | FS | BT | PP | MS / JF |
|---|---|---|---|---|
| **Spawn** (0 → Tier 3) | air punch | push-ups → Ice Bath at 100 BT | meditate (ground) | run / jump |
| **Early** (Tier 3 → Fly) | **Rock x10** | Ice Bath → **Fire Bath (10K)** | meditate | 100 LB → 1 TON → 10 TON |
| **Developing** (Fly → 1M) | **Crystal x100** | Iceberg → Tornado → Volcano | **fly-meditate x10** | 100 TON → 1K TON |
| **Mid** (1M → 1B) | Crystal | Volcano → **Hell Fire Pit from 50M** | **First Lawn x100** | 10K TON (1M/1M) |
| **Upper mid** (1B → 10T) | Blue → Green God Star | Hell Fire Pit → Green Acid | Second Lawn → Bridge | 100K → 1M TON |
| **Late** (10T → 250T) | **Red God Star** | Red Acid Pool → **Chain I (25T)** | Bridge → Waterfall (1Qa) | 10M TON (100M/100M) |
| **Endgame** (250T+) | **Dumbbells I–VII** | **Chains II–IV** | Spirit Lantern → Crescent Moon | Gym AFK with 10M TON |

Combine with [§9](#9-training-combinations): from 250T FS on, lift dumbbells while standing
in the Red Acid Pool (no chain while lifting; see [Chapter 12 §6.1](12-advanced-strategies.md#61-dumbbell-in-a-bt-pool-legal-confirmed)).

---

## 12. Restrictions and limits

| Limit | Detail | Conf. |
|---|---|---|
| Safe Zone | No tokens, alive time or Squad Points (you can still train) | T1-mirror |
| Tick speed | Fixed per stat; equipment never changes it | C |
| Requirements | FS/PP areas: zero gain below; BT: from 1/20; chains: zero below | C |
| Weights | Need both MS and JF | C |
| Chain ↔ dumbbell | 2 s wait between swaps (1.21) | T1-mirror |
| Chain too heavy for area | Warning; no gain (1.22) | T1-mirror |
| Too-heavy gear | Damages you every second (1.19) | T1-mirror |
| Max token multiplier | none found (40 steps confirmed) | C |
| Stat caps | none documented; run speed, jump height (~2M JF) and flight speed cap | R |

## 13. Training-related patch history

| Version (date) | Change |
|---|---|
| 1.01 (25 Nov) | Leg weights tell you when they're too heavy; Push Up stays on toolbar after quest 6 |
| 1.04 (25 Nov) | Leaving while dead no longer returns you to your training spot with full HP |
| 1.08 (26 Nov) | 100Qa/10Qi/1Sx/250Sx PP zones cover their whole platform |
| 1.10 (26 Nov) | Training tool restored to your hand after auto rejoin |
| 1.13 (26 Nov) | Auto rejoin follows Roblox's idle clock (fewer Error 278 kicks) |
| **1.16 (28 Nov)** | **Death no longer returns you to AFK training or your last area** — "a harder, more meaningful grind"; earlier gains kept |
| 1.17 (29 Nov) | Leg-weight speed lock fixed; dumbbell/chain stop staying on after unequip |
| 1.18 (1 Dec) | Pushed off your spot while training → put back |
| 1.19 (3 Dec) | Too-heavy chain/dumbbell hurts per second instead of instant death |
| 1.21 (6 Dec) | Chain ↔ dumbbell swap no longer trains both (2 s wait); dumbbell-in-pool still works |
| 1.22 (7 Dec) | Chain-too-heavy-for-area warning; auto-rejoin after 15 min idle; rejoin no longer refills HP |
| 1.23 (8 Dec) | AFK players can't be moved off their spot; too-heavy warning keeps showing MS/JF needed |
| 1.25 (10 Dec) | Leg weights could stay in effect with nothing on your legs after a rejoin, and Unequip did nothing; Unequip always works now. Leg armor put on while meditating or sitting no longer turns the wrong way |

Source: S10.

---

### Sources for this chapter

- **S01** Roblox experience record (store description) — <https://www.roblox.com/games/2202352383/Super-Power-Training-Simulator>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats pages — <https://superpowertrainingsimulator.wiki/wiki/stats>
- **S12** SPTS Wiki: Fist Strength Areas, Body Toughness Areas, Psychic Power Areas, Movement Speed Areas, Jump Force Areas, Weights, Dumbbells and Chains — <https://superpowertrainingsimulator.wiki/wiki/fist-strength-training-areas>, <https://superpowertrainingsimulator.wiki/wiki/body-toughness-training-areas>, <https://superpowertrainingsimulator.wiki/wiki/psychic-power-training-areas>, <https://superpowertrainingsimulator.wiki/wiki/weights>, <https://superpowertrainingsimulator.wiki/wiki/dumbbells-and-chains>, <https://superpowertrainingsimulator.wiki/wiki/movement-speed-areas>
- **S13** SPTS Wiki: Multipliers, Tokens — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S15** SPTS Wiki: Main Quests — <https://superpowertrainingsimulator.wiki/wiki/main-quests>
- **S19** SPTS Wiki: Places — <https://superpowertrainingsimulator.wiki/wiki/places>
- **S20** superpowertrainingsimulator.com ("SPTS Tools") — chain ladder, chain/dumbbell checks — <https://superpowertrainingsimulator.com/wiki/new/stats/body-toughness>, <https://superpowertrainingsimulator.com/wiki/new/stats/fist-strength>
