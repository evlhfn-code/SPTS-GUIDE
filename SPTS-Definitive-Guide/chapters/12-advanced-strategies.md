# Part XII — Optimization and Advanced Strategies

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

This chapter is for experienced players. It explains **why** each strategy works, with the
maths. Almost every number here is **D (derived)**: worked out from documented values, not
measured in game. The script [`tools/strategy_math.py`](../tools/strategy_math.py) reproduces
every derived table — run `python3 tools/strategy_math.py`.

> [!IMPORTANT]
> **Model assumptions** used throughout: you enter each area at its requirement; you train one
> stat at a time; tick times from [Chapter 3 §1.2](03-training-encyclopedia.md#12-tick-speed-how-often-you-gain)
> (JF 1.03 s); dumbbells do **not** stack with God Stars (open question); bonus % applies to
> FS, BT and PP only. Real times will differ — use the tables to **compare** options.

**In this chapter**

1. [The model behind every strategy](#1-the-model-behind-every-strategy)
2. [Where the time goes](#2-where-the-time-goes)
3. [Spending tokens](#3-spending-tokens)
4. [Bonus %: the late-game lever](#4-bonus--the-late-game-lever)
5. [AFK strategy](#5-afk-strategy)
6. [Active-play techniques](#6-active-play-techniques)
7. [Progression bottlenecks in numbers](#7-progression-bottlenecks-in-numbers)
8. [Quest efficiency](#8-quest-efficiency)
9. [Combat optimization and advanced ability use](#9-combat-optimization-and-advanced-ability-use)
10. [Resource management at a glance](#10-resource-management-at-a-glance)
11. [Long-term plan](#11-long-term-plan)
12. [Popular but inefficient](#12-popular-but-inefficient)
13. [Bugs, exploits and unintended behaviour](#13-bugs-exploits-and-unintended-behaviour)
14. [Open questions that affect strategy](#14-open-questions-that-affect-strategy)

---

## 1. The model behind every strategy

Every gain is `area (or equipment) × token multiplier × (1 + bonus %)` [S13, C], and you get
a fixed number of gains per minute. So the time to reach a goal is:

```
time = work ÷ (token multiplier × (1 + bonus))
work = Σ over each stretch:  (stat gained in that stretch) ÷ (area multiplier × gains per minute)
```

**Work** is "minutes at token x1 with no bonus". It depends only on the areas and equipment you
use. Every strategy pulls one of five levers:

| Lever | What it multiplies | Cost | Scope | Grows by |
|---|---|---|---|---|
| **Area / equipment** | One stat, where you stand or what you hold | Free, gated by a requirement | Per stat | ×2–×100 per step |
| **Token multiplier** | One stat, everywhere | Tokens; each doubling costs ~2.15× the last (D) | Per stat | ×2 per purchase |
| **Bonus %** | FS, BT **and** PP at once | Shards (presence auras), gang kills (Hunt Index) | 3 stats | +5 % … +1,000 % per aura |
| **Tick speed** | How often you gain | Fixed per activity; equipment does not change it | — | — |
| **Parallel training** | Two stats at once | Only a few legal combinations | 2 stats | ×2 at best |

**Why the late game slows down (D).** Each new area needs **100×** (FS/BT) or **100–1,000×** (PP)
the previous requirement but multiplies only **20×** (God Stars, DST pools, upper Zen spots) or
**100×** (lower Zen lawns). So the work to the next area grows **5–10× per step**. Areas alone
can't keep up — token multipliers and bonus % must grow too.

---

## 2. Where the time goes

Work from the end of Tier 24 to the Tier 30 targets (D, `tools/strategy_math.py`):

| Stat | Work (minutes at x1) | Share of endgame work | Main wall |
|---|---|---|---|
| **PP** | 1.53 × 10⁹ | **69.9 %** | Life Tree stretch (1Sx → 24.99Sx) |
| FS | 3.38 × 10⁸ | 15.5 % | Dumbbell Weight III stretch (3Qi → 300Qi) |
| BT | 3.20 × 10⁸ | 14.6 % | Chain III stretch (250Qi → 2Sx) |
| MS | 6.95 × 10³ | ~0 % | 1M TON stretch (25M → 100M) |
| JF | 4.64 × 10³ | ~0 % | same |

**Takeaways (D)**

- **PP is ~70 % of the endgame.** Plan PP first: it needs the most tokens, the best AFK slots
  and your bonus %.
- **The last stretch before each new spot dominates.** For example, about 80 % of the FS work
  from Tier 24 to 400Qi is the Weight III stretch (3Qi → 300Qi).
- **MS and JF are almost free.** Tier 26's 100M MS takes 116 h at x1 but 7 minutes at x1,024 —
  and x1,024 costs only 103,800 tokens (§3.3).

---

## 3. Spending tokens

### 3.1 The rule: buy the upgrade that saves the most time per token

A doubling **halves** the remaining time on that stat. So, for each stat:

```
value of next upgrade = (remaining hours on that stat ÷ 2) ÷ price of its next upgrade
```

Buy the highest value, recompute, repeat (D).

**Worked example (D).** You need Tier 27 (200Qa BT, 20Qi PP). BT is at 60Qa (Chain II, Ice
Bath), PP at 2Qi; both multipliers are x65,536; bonus +410 % (Soul aura). Remaining: BT ≈ 19 min,
PP ≈ 5.3 h. Both next upgrades cost 10M. BT saves ~9 min per 10M; PP saves ~160 min per 10M →
**buy PP**, about 17× better value.

> [!TIP]
> **Don't sit on tokens.** There is no bulk discount, and a stat's price only rises as you buy.
> Every hour you hold tokens is an hour at the lower multiplier (D).

### 3.2 How uneven should your multipliers be?

The price ladder rises about ×10 for every ×8 of multiplier, so **cost ∝ multiplier^1.107**
(D, from the ×10-per-×8 steps; a least-squares fit to all 40 prices [S13] gives ≈1.08 and the same
conclusions). Minimising total time for a fixed budget gives (D, Lagrange
multiplier):

```
best multiplier for a stat ∝ (work for that stat) ^ 0.475      — roughly the square root
```

So a stat with **100× more work** should get about **9× more multiplier** (~3 doublings), not
100×. Applied to the Tier 24 → 30 work (§2):

| Strategy (same token budget) | Time vs best | Spending split |
|---|---|---|
| **Best: multiplier ∝ work^0.475** | **×1.00** | PP 53 %, FS 24 %, BT 23 %, MS/JF 0.1 % each |
| Same multiplier on FS/BT/PP, MS/JF kept small | ×1.15 | 33 % each on FS/BT/PP |
| 80 % of tokens on PP | ×1.39 | PP 80 %, FS 10 %, BT 10 % |
| Same multiplier on all five stats | **×1.81** | 20 % each |

**Rules of thumb (D):** keep **PP about one doubling ahead of FS and BT** in the endgame, and
**MS/JF about seven doublings behind** FS. The common "keep everything even" approach is 81 %
slower, because tokens spent on MS/JF save almost no time. The wiki's own advice points the
same way: buy "Psychic Power, then Body Toughness, then Fist Strength … from the hardest one to
train to the easiest" [S13].

### 3.3 MS and JF: buy cheap doublings, then stop

The first ten doublings of any stat cost **103,800 tokens in total** (≈ 3.5 h of passive
income) [S13]. For MS/JF that is nearly all you ever need:

| Tier 26 climb (1M → 100M) | x1 | x128 (18,800 tokens) | x1,024 (103,800 tokens) |
|---|---|---|---|
| MS | 116 h | 54 min | 6.8 min |
| JF | 77 h | 36 min | 4.5 min |

(D.) Bonus % does not apply to MS/JF (Frost Wraith's reported +50 % would be the one exception, but it
is not sold yet; open question A13), so multipliers are their only lever.

### 3.4 What free-to-play income buys

Passive income is 500 tokens/min outside the Safe Zone = **720,000/day** if you are online
24 h [S13, C]. Cost to put **FS, BT and PP** all at a multiplier (D):

| Multiplier on FS, BT and PP | Tokens (3 stats) | Days online 24/7 | Days at 8 h/day |
|---|---|---|---|
| x16,384 (2¹⁴) | 5.7M | 8 | 24 |
| x65,536 (2¹⁶) | 26.7M | 37 | 111 |
| x262,144 (2¹⁸) | 116.7M | 162 | 486 |
| x1,048,576 (2²⁰) | 566.7M | 787 | 2,361 |

Main quests add 6.06M tokens once, and dailies + weeklies ≈ 103,000/day once you can finish them
(Ch6 §10). **x2¹⁸ and up on all three main stats takes months of 24/7 play, or Robux.** Wiki tests at
x1,048,576 – x2,097,152 [S12, S20] are not typical free-to-play numbers.

Because cost ∝ multiplier^1.107, the multiplier you can afford grows like **time^0.9**:
doubling your playtime gives about **×1.87** (D).

---

## 4. Bonus %: the late-game lever

Bonus % multiplies **FS, BT and PP at once**, and bonuses add up:
`1 + (presence + Hunt Index + Collection)` — e.g. 770 % + 8 % + 8 % = +786 % [S13, C].
Presence auras need **1B PP** to wear [S16].

A bonus of *b* is worth **log₂(1 + b) token doublings on each of FS, BT and PP** (D):

| Presence aura | Bonus | = token doublings on 3 stats | Token cost of that, from x65,536 | Expected Shards (Ch10 §5) |
|---|---|---|---|---|
| Soul | +410 % | 2.35 | ~143M | ~1.04M |
| **Holy Beacon** | +560 % | 2.72 | ~198M | ~1.33M |
| Abyssal Tide | +770 % | 3.12 | ~276M | ~5.0M |
| Void | +1,000 % | 3.46 | ~378M | ~53.3M |

**Why this matters (D):** at the x65,536 level a single Holy Beacon is worth about **198M tokens**
— more than **9 months** of 24/7 passive income. In the late game, **Shards beat tokens**.

**How to plan Shards**

1. Farm the **highest gang you can kill quickly** — each tier pays 1.9–6.7× more per drop
   (Ch9 §6). Holy Beacon ≈ 99 Champion groups or ≈ 15 Overlord groups (D, lower bounds).
2. Roll **Pack 8 (Holy Beacon)** before Pack 9/10 — the best bonus per Shard at the top end (Ch10 §5).
3. **X2 Shard Drop** halves every Shard target; **X2 Armor Drop Chance** costs 11 % of your Shards
   (Ch10 §14).
4. **Small bonuses shrink in value.** On top of +560 %, an extra +1 % Collection item adds only
   1 ÷ 660 = **0.15 %** more gain (D). Collect for completeness, not for speed.

---

## 5. AFK strategy

AFK training is a **developer feature** ("Auto Train", "Auto Rejoin" on the store page) [S01, T1]:
it works "as long as nobody kills you" (1.16) [S10]. Third-party auto-clickers, macros and
scripts are **not** part of this guide (§13).

### 5.1 What 8 hours AFK gives you (D)

| Gain | Amount | Condition |
|---|---|---|
| Tokens | **240,000** (8 h × 30,000) | Outside the Safe Zone [S13] |
| Alive time | +8 h toward your next rank | Not in the Safe Zone; resets if you die [S16] |
| Squad Points | **240** (the daily cap for alive minutes, reached after 4 h) | In a squad [S16] |
| Stat gain | 480 min × gains/min × area × token × (1 + bonus) | You don't die |

### 5.2 Which stat to AFK

| Stat | AFK spot | Danger from the area | Verdict |
|---|---|---|---|
| **PP** | Highest Zen spot you meet | Hurts only **below** the requirement [S12, C]; no damage above it is implied, not stated | **Best**: biggest workload (§2), safest spot |
| BT | BT pool or chained area | Hurts until ~2–4× the requirement with armor, ~7.87× without [S12, R]; with a chain ~2.1× with max armor (one test) | Good once you're far enough above |
| FS | Hold your training tool / dumbbell | None | Fine; FS is a smaller share of endgame work |
| MS / JF | Gym treadmills / trampolines (x1, only your weight counts) [S12] | None | Only if you still need them — buy multipliers instead |

### 5.3 Staying alive while AFK

- **Invisibility** hides you from players with less PP, and it stays on after an auto rejoin (1.17) [S10]. High PP makes you invisible to most of a server. Since 1.24 you are completely hidden from players with under 1/1,000 of your PP, and players who join or rejoin the server no longer see you for a moment [S10].
- The **10× rules** (§9): BT ≥ 10× an attacker's FS reflects all their damage (R), and a Soul Attack needs 10× **your** PP (C).
- Monsters don't see invisible players with much more PP (1.19) [S10].
- If you're **nudged** off your spot you are put back (1.18, 1.23); **auto rejoin** after 15 minutes idle (1.22) keeps you in the server; if you leave alive you return to the same spot (1.04, 1.22) [S10].
- **Death ends AFK** (1.16): you respawn and must walk back [S10].

---

## 6. Active-play techniques

### 6.1 Dumbbell in a BT pool (legal, confirmed)

"Lifting a dumbbell in a Body Toughness pool still trains both" (1.21, listed as *unchanged*)
[S10, T1-mirror]. You can't hold a chain at the same time (the swap trick was patched — §13), so
the pool gives BT at its **unchained** multiplier — up to the Red Acid Pool's x800K.

**What the free BT is worth (D)** — as a share of an hour of dedicated chain training:

| Your best chain set-up | Free BT from Red Acid while lifting |
|---|---|
| Chain I, Iceberg (from 175.5T BT) | **13 %** |
| Chain I, Volcano (from 1.232Qa) | 3.3 % |
| Chain I, Red Acid (from 22.94Qa) | 0.4 % |
| Chain II, Ice Bath (from 60Qa) | 0.2 % |

**Verdict:** always lift in the Red Acid Pool rather than in the open — it costs nothing. It
matters most right after Tier 23 and fades to noise by Chain II.

### 6.2 The 1/20 rule and death training (BT only)

BT pools pay from **1/20** of their requirement, but hurt [S12, C]. Since 1.16 a death sends you
back to spawn on foot [S10]. Break-even (D, Ch3 §8.2): death training beats staying in the lower
area when `W < 1.27 × k × (r − 1)`, where *W* = seconds lost per death, *k* = gains per life,
*r* = multiplier ratio of the two areas.

| Step (r) | k = 3 | k = 5 | k = 10 | k = 20 |
|---|---|---|---|---|
| Ice → Fire → Iceberg, Tornado → Volcano (r = 2) | 4 s | 6 s | 13 s | 25 s |
| Iceberg → Tornado (r = 2.5) | 6 s | 10 s | 19 s | 38 s |
| Volcano → Hell Fire Pit → Green Acid → Red Acid (r = 20) | 72 s | 121 s | 241 s | 483 s |

**Verdict (D):** only the ×20 steps into the DST pools can pay, and only in active play. Each
death **resets alive time** (ranks). With chains there is **no gain below the requirement**, so
death training never works [S12, C]. *k* per area is not measured — see test B-series in
[research/unresolved-questions.md](../research/unresolved-questions.md).

### 6.3 What you can't do early

- **FS has no 1/20 rule.** Hitting a God Star below its requirement costs HP and gives nothing [S12, C].
- **PP spots** give nothing and hurt below their requirement [S12, C].
- **Flying meditation (x10) does not stack** with a Zen spot [S12, C] — once you have 1M PP,
  the First Lawn (x100) is 10× better.

### 6.4 Air punching in a pool (early game only)

Punching the air "still works everywhere" (1.21) [S10], and the wiki's BT page says you "also gain
the other stats in BT areas" [S11], so punching in a BT pool trains both (no separate test yet).
But air is x1 against the Rock's x10 or the Crystal's x100: you trade 90–99 % of your FS rate
for BT. Use it only when BT is what you need (D).

---

## 7. Progression bottlenecks in numbers

Hours of training for each wall (D). Late walls show **no bonus / +560 % bonus** (Holy Beacon).

**Early walls (token multiplier is the only lever)**

| Wall | x1 | x128 | x1,024 |
|---|---|---|---|
| Tier 9: PP 0 → 10K (ground meditation) | 4.2 h | 2 min | 15 s |
| Tier 12: PP 10K → 1M (flying meditation x10) | 41.6 h | 20 min | 2.4 min |
| Tier 26: MS 1M → 100M (leg weights) | 116 h | 54 min | 6.8 min |

**Late walls**

| Wall | x16,384 | x65,536 | x262,144 | x1,048,576 |
|---|---|---|---|---|
| Tier 25: PP 2Qa → 100Qa (Waterfall) | 25 h / 3.8 h | 6.3 h / 57 min | 1.6 h / 14 min | 24 min / 4 min |
| Tier 27: PP 2Qi → 20Qi | 109 h / 16.5 h | 27 h / 4.1 h | 6.8 h / 1.0 h | 1.7 h / 15 min |
| Tier 29: BT 5Qi → 250Qi (Chains II–III) | 122 h / 18 h | 30 h / 4.6 h | 7.6 h / 1.2 h | 1.9 h / 17 min |
| Tier 29: PP 20Qi → 1Sx (Yin Yang Lawn) | 629 h / 95 h | 157 h / 24 h | 39 h / 6.0 h | 9.8 h / 1.5 h |
| Tier 30: FS 10Qi → 400Qi (Weight III–IV) | 277 h / 42 h | 69 h / 10.5 h | 17 h / 2.6 h | 4.3 h / 39 min |
| Tier 30: BT 250Qi → 2Sx (Chain III) | 153 h / 23 h | 38 h / 5.8 h | 9.6 h / 1.5 h | 2.4 h / 22 min |
| Tier 30: PP 1Sx → 24.99Sx (Life Tree) | 770 h / 117 h | 192 h / 29 h | 48 h / 7.3 h | 12 h / 1.8 h |

**Reading the table (D)**

- The **Tier 29–30 PP stretch** is the longest wall in the game: the Mind Moai needs 250Sx, so the
  Life Tree (x800B) is the last spot below 24.99Sx.
- A Holy-Beacon-level bonus (×6.6) is worth about **1.4 columns** (each column is ×4).
- Each column is ×4 on the token multiplier — but costs 4.4–4.9× the tokens of the previous one.

---

## 8. Quest efficiency

| Insight (D) | Numbers |
|---|---|
| **Early main quests are for unlocks, not tokens** | Tiers 1–14 pay 26,840 tokens in total — under 1 h of passive income (Ch6 §10) |
| **Main-quest tokens are back-loaded** | Tiers 21–30 pay **5,539,750** of the 6,056,590 total |
| **Time VIP to big payouts** | VIP doubles quest tokens [S18]. One VIP month (800 R\$) that covers Tiers 21–30 adds +5.54M tokens ≈ **6,900 tokens per R\$** — about 10× the best token pack (720/R\$; Ch10 §4.1). It only pays if you actually finish those tiers while VIP is on |
| **Dailies and weeklies overlap your training** | 42,500/day + 425,000/week [S15]; "Train X" counts gains, so train the stat your main quest needs and they finish themselves |
| **Don't lose a nearly finished daily** | Unfinished progress is lost at the 12:00 UTC reset [S15] |
| **Squad Points come free** | 1/min alive (max 240/day), 15 per daily, 60 per weekly; 400/day cap; 300+ own points to wear last week's Most Active place, with no 48-hour wait since 1.24 [S16, T1-mirror] |

> [!NOTE]
> Starter Packs 2 and 3 include 4 days and 1 week of VIP (19 R\$ and 49 R\$) [S08]. Timing
> them with a burst of big quest completions doubles those rewards too (D). They unlock in
> order (C, on screen in a v1.18 recording [S30 #23]).

---

## 9. Combat optimization and advanced ability use

### 9.1 The ×10 thresholds

| Goal | Condition | Conf. |
|---|---|---|
| One-hit a player with punches | Your FS ≥ 10× their BT | R |
| Reflect **all** FS damage back | Your BT ≥ 10× their FS (≈10 % reflected per 1×) | R |
| Soul Attack works | Your PP ≥ 10× their PP (unchanged in 1.21) | C |
| Sword Array does any damage | Your PP ≥ 100× theirs (a minimum, not a one-shot) | C |
| Hammer Strike works | Your FS ≥ 100× **their FS** | R |
| Killing Intent works | Their PP ≤ your PP ÷ 1,000,000 | R |

Sources: [S11, S14, S10]; details in [Chapter 8 §3](08-combat-and-pvp.md#3-the-damage-rules).

**Why defence is cheap (D):** to avoid being **one-hit** you need just over 1/10 of an attacker's FS in
BT (full reflection needs 10× their FS), and just over 1/10 of their PP to block Soul Attack. Since PP is also your biggest
training stat (§2), training PP for progress makes you hard to kill, invisible to most players
and a stronger gang farmer — all at once.

### 9.2 Gang farming

- **Read the sign.** Since 1.21 each monster zone sign shows the **PP needed for Soul Attack** there
  (10× the enemies' PP) [S10, S17]. That is the only exact kill threshold the game publishes —
  the punching route depends on enemy BT, which is not published.
- **Wings DMG bonus multiplies Soul Attack** (1.21) and punches [S10].
- **Half Skill Cooldown** (799 R\$) doubles attack speed — faster kills, **no training benefit**
  (official text) [S05].
- Only farm zones labelled **Easy**; a hit under 1 % of a monster's HP shows "Too weak!" (1.22) [S10].
- Expected kills for a full armor set: ≈ 144, or ≈ 72 with X2 Armor Drop Chance (Ch9 §6.2, D).

### 9.3 Advanced ability use

| Ability | Advanced use | Source |
|---|---|---|
| Invisibility | AFK shield against lower-PP players; stays on after auto rejoin; completely hidden from players with under 1/1,000 of your PP | S10 (1.17, 1.21, 1.24) |
| Conceal Aura | Hides your aura so others can't judge your strength | S14 |
| Teleport / Dash / Fly | Short walk-back after a death (death training, §6.2) | S14 |
| Soul Attack | Kills BT tanks — psychic attacks ignore BT | S11, S14 |
| Damage Reflection | Passive; makes high-BT AFK spots safe from punchers | S14 |

---

## 10. Resource management at a glance

| Resource | Best use (D) | Avoid |
|---|---|---|
| **Tokens** | Greedy rule (§3.1): PP ≈ 1 doubling ahead; MS/JF ≈ x1,024 then stop | Hoarding; even 5-way splits |
| **Shards** | Holy Beacon (Pack 8) first; then Abyssal Tide if Shard income allows | Void before Abyssal Tide (10.7× the Shards for 1.3× the bonus) |
| **Robux** (optional) | VIP timed with Tiers 21–30 → token packs bought **with** VIP (2×) → X2 Shard Drop for heavy farmers | Packs without VIP; Half Skill Cooldown for training |
| **Alive time** | AFK in a safe spot; rank-ups need unbroken streaks (up to 5 days) | Death training while chasing a rank |
| **Squad Points** | Come free from alive minutes and quests | — |

Since 1.24 Tokens also buy revenges ([Chapter 10 §2.3](10-items-and-economy.md#23-bought-revenges-124)).
A revenge gives no stats: the first one on a player costs as much as token multiplier #6
(5,000), and the fourth (320,000) more than multiplier #12 (200,000), so each one bought delays
your next doubling (D).

---

## 11. Long-term plan

| Phase | Goal | Why (D) |
|---|---|---|
| First hours | Tiers 1–14; first ~7–10 doublings on each stat **as each tier needs it** | ≤ 103,800 tokens per stat removes the early walls (§7) |
| Days 1–7 | Tiers 15–22; reach 1B PP and wear a presence aura | Bonus % starts; gang farming begins (Bullies: Soul Attack from 50M PP) |
| Weeks 2–4 | Tiers 23–25; dumbbell in the Red Acid Pool; Holy Beacon | Biggest jump in value per hour (§4, §6.1) |
| Months | Tiers 26–30 (badge); PP ~1 doubling ahead | The PP stretch is ~70 % of endgame work |
| Beyond | Ranks to ΩΩΩΩ (1No TP + 5 days alive), Crescent Moon (15Oc PP), Weight VII (400Sp FS), Chain IV | No quest rewards remain; ranks are cosmetic (Ch11 §2) |

**Rank planning (C/U).** Ranks from X on need 2–5 days of **unbroken** alive time outside the
Safe Zone [S16]. Build it while AFK-training PP somewhere safe. Whether one long streak counts
toward several rank-ups is not confirmed (Ch11 §2).

---

## 12. Popular but inefficient

| Method | Why it's popular | Why it's inefficient (D unless noted) | Do instead |
|---|---|---|---|
| Push-ups for BT | Works anywhere | Ice Bath = 2.8× push-ups; Fire Bath 5.6× (Ch3 §10.1) | Any BT pool |
| Staying in an AFK-safe BT pool while playing actively | Feels safe | The next pool pays from 1/20 of its requirement (×2–×20 more per gain) | Move up when active; stay safe when AFK |
| Flying meditation after 1M PP | Habit | First Lawn x100 = 10× more; x10 doesn't stack with spots | Zen spots |
| Same token multiplier on every stat | "Balanced" | ×1.81 slower than the best split (§3.2) | Multiplier ∝ work^0.475 |
| Grinding MS/JF with no multiplier | Multipliers seem expensive | Tier 26 MS: 116 h at x1 vs 54 min at x128 (18,800 tokens) | Buy ~10 cheap doublings |
| Death training with chains or small steps | Worked before 1.16 | Chains give no gain below requirement; r = 2 steps need W < 13 s | Only ×20 DST steps, active play |
| Saving tokens "for later" | Feels prudent | No discount; time at a lower multiplier is lost | Spend at once (§3.1) |
| Token packs without VIP | Impulse buy | VIP doubles purchased tokens [S18] | VIP first |
| Rolling Void early | Biggest bonus | 53.3M expected Shards vs 5M for Abyssal Tide | Holy Beacon → Abyssal Tide |
| Half Skill Cooldown "for training" | Sounds like speed | "IT MAKES YOU ATTACK FASTER NOT MAKE YOU TRAIN FASTER" [S05, T1] | Only for combat |
| Classic guides and calculators | Same title | Classic areas, weights and quests don't match the new game | This guide |
| Codes | Common in other games | **No code system exists** [S19] | — |

---

## 13. Bugs, exploits and unintended behaviour

> [!WARNING]
> Using exploits can get you banned: 1.21 added "new moderator tools and more protection
> against cheating", and ban messages now say why [S10]. Nothing in this table is recommended.

| Behaviour | Status | Label | Source |
|---|---|---|---|
| Swapping a chain and a dumbbell back and forth trained both | **Fixed 1.21** (now wait 2 s) | Unintended — patched | S10 |
| "An Energy Sphere exploit" (no details given) | **Fixed 1.23** | Exploit — patched | S10 |
| Auto rejoin right after a defeat put you back on your training spot | **Fixed 1.22** | Unintended — patched | S10 |
| Other players could push you off your AFK spot | Fixed 1.18 / 1.23 | Bug — patched | S10 |
| Tokens bought just before switching servers could be lost | Fixed 1.18 (save after every purchase) | Bug — patched | S10 |
| Leg weights locked your speed at the minimum | Fixed 1.17 | Bug — patched | S10 |
| Leg weights stayed in effect with nothing on your legs after a rejoin, and Unequip did nothing | **Fixed 1.25** | Bug — patched | S10 |
| Attacked under a revenge, a player whose reflected damage defeated the attacker could turn Lawbreaker and get "Innocents Killed" | **Fixed 1.25** | Bug — patched | S10 |
| A press on a page could reach buttons hidden under it, so a squad member could be kicked by accident | **Fixed 1.25** | Bug — patched | S10 |
| Flying far away from the map, or sitting under it | **No longer possible since 1.25**: the world has an edge | Changed by the developer | S10 |
| Soul Attack stopped just before the kill | Fixed 1.21 (casts now last 12 s) | Bug — patched | S10 |
| Zen spot edges paid only base gain | Fixed 1.08 | Bug — patched | S10 |
| Singularity aura gives ×2.42 instead of ×2.5 | Open, unexplained | Possible bug (**R**) | S16 |
| Macro / auto-clicker shard farming (third-party software that keeps attacking while you are away) | Shown in several creator videos | **Unauthorized automation** — third-party software, not the game's own Auto Train; may break Roblox's rules; not recommended and not described here | S30 #64, #72 |
| **SPTS NPC Macro**, on the wiki since 9 Dec: a Windows program that finds an NPC's colour on screen and presses your skill key | The wiki says its owner read the code and allowed it, and that **SirZellek1994** granted permission (R). SirZellek1994 is the only holder of the **Admin** role in the game's Roblox group (T1) | **Third-party automation that the wiki says is permitted.** No statement from the developer or in game was found, so this guide does not recommend it or link to it (open question G6) | S19, S06 |
| **Dumbbell in a BT pool trains FS and BT** | Listed as "unchanged" in 1.21 | **Intended** — not a bug | S10 |
| **Air punching works everywhere** | Listed as "unchanged" in 1.21 | **Intended** | S10 |
| **Death training** | Slowed on purpose in 1.16 | **Legitimate**, nerfed by design | S10 |

---

## 14. Open questions that affect strategy

| Question | Why it matters | Where tracked |
|---|---|---|
| Does a dumbbell stack with a God Star? | Could multiply FS by up to x800K more | [research/training.md](../research/training.md) §5 (U) |
| How many gains (*k*) do you survive per DST pool below its requirement? | Decides whether death training pays (§6.2) | [unresolved-questions](../research/unresolved-questions.md) |
| Does VIP double the 500/min passive income? | +720K tokens/day for VIP players | A1 (🟡 leaning no) |
| Does one alive streak count toward several rank-ups? | Rank planning (§11) | Ch11 §2 |
| How fast do gang groups respawn? | Turns Shard counts into hours | [Chapter 9 §10](09-bosses-and-enemies.md#10-open-questions) |

---

### Sources for this chapter

- **S01** Roblox Games API — store description ("Auto Train", "Auto Rejoin") — <https://games.roblox.com/v1/games?universeIds=767752328>
- **S05** Roblox game-pass API — pass descriptions and prices — <https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=100>
- **S08** Roblox developer-products API — Starter Packs, VIP, token packs — <https://apis.roblox.com/developer-products/v2/universes/767752328/developerproducts?limit=50>
- **S10** SPTS Wiki: Game Updates (patch notes 1.01–1.23) — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats pages (tick times, combat rules, presence tests) — <https://superpowertrainingsimulator.wiki/wiki/stats>
- **S12** SPTS Wiki: Training-area pages, Dumbbells and Chains — <https://superpowertrainingsimulator.wiki/wiki/training-areas>
- **S13** SPTS Wiki: Multipliers, Tokens — <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Main, Daily and Weekly Quests — <https://superpowertrainingsimulator.wiki/wiki/quests>
- **S16** SPTS Wiki: Ranks, Presence Auras, Squads — `/wiki/ranks`, `/wiki/presence-auras`, `/wiki/squads`
- **S17** SPTS Wiki: Gangs — <https://superpowertrainingsimulator.wiki/wiki/gangs>
- **S18** SPTS Wiki: Robux Shop — <https://superpowertrainingsimulator.wiki/wiki/robux-shop>
- **S19** SPTS Wiki: FAQ — <https://superpowertrainingsimulator.wiki/wiki/faq>
- **S20** superpowertrainingsimulator.com — dumbbell and chain checks — <https://superpowertrainingsimulator.com>
- **S30** Video review: 87 YouTube videos of the new game; "#n" is the number in its list — [research/sources-video.md](../research/sources-video.md)
