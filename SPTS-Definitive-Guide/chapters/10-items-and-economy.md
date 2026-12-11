# Part X — Currencies, Items, Equipment and Economy

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

> [!IMPORTANT]
> **Prices.** Robux prices marked **T1** were read from Roblox's own product APIs on 2026-12-09.
> Prices marked **R** are community reports. Roblox can show different prices to Premium
> members or in sales; **always check the price in game before you buy.**

**In this chapter**

1. [Economy at a glance](#1-economy-at-a-glance)
2. [Tokens](#2-tokens)
3. [Shards](#3-shards)
4. [Robux shop](#4-robux-shop)
5. [Mystery Merchant (Shard packs)](#5-mystery-merchant-shard-packs)
6. [Wings](#6-wings)
7. [Presence auras](#7-presence-auras)
8. [Armor](#8-armor)
9. [Training equipment](#9-training-equipment)
10. [Collection and Hunt Index](#10-collection-and-hunt-index)
11. [Bloxy Trophy and OG status](#11-bloxy-trophy-and-og-status)
12. [Squads and Squad Points](#12-squads-and-squad-points)
13. [Trading and gifting](#13-trading-and-gifting)
14. [Value analysis](#14-value-analysis)
15. [Items that are NOT in the new game](#15-items-that-are-not-in-the-new-game)
16. [Open questions](#16-open-questions)

---

## 1. Economy at a glance

```mermaid
flowchart LR
  P["Playing outside the Safe Zone<br/>500 tokens/min"] --> T((Tokens))
  Q["Main / daily / weekly quests"] --> T
  R["Robux: token packs, Starter Packs"] --> T
  T --> M["Token multipliers<br/>(per stat, ×2 each)"]
  T --> RV["Bought revenges (1.24)"]
  G["Gang kills (90 % Shards)"] --> S((Shards))
  Q15["Main Quest Tier 15: 150 Shards"] --> S
  S --> MM["Mystery Merchant packs<br/>→ Wings, Presence auras"]
  S --> ES["Exclusive Shop<br/>→ armor, presence auras"]
  RB((Robux)) --> ES
  RB --> R
  RB --> GP["Game passes, VIP"]
  G2["Gang kills (10 % armor)"] --> A["Armor sets → HP, set bonuses"]
```

*Figure 10.1 — Where each currency comes from and what it buys. Static image: [economy-flow.svg](../assets/diagrams/economy-flow.svg).*

| Currency | Earned from | Spent on | Tradeable | Conf. |
|---|---|---|---|---|
| **Tokens** | 500/min outside the Safe Zone; quests; Robux | **Token multipliers**; bought revenges (1.24) | Gift (Robux only) | C / T1 |
| **Shards** | Gang drops (90 %); Main Quest Tier 15 (150); ground Shards | Mystery Merchant packs; Exclusive Shop | No | C |
| **Robux** | Real money | Tokens, VIP, Starter Packs, game passes, shop items | — | T1 |
| Squad Points | Alive time, dailies, weeklies | Squad ranking only (not spendable) | No | T1-mirror |

---

## 2. Tokens

### 2.1 Sources

| Source | Amount | VIP | Conf. |
|---|---|---|---|
| **Playing** (online, outside the Safe Zone) | **500 / minute** = 30,000/h = 720,000/day | Probably **not** doubled (see note) | C |
| Main quests (60) | 6,056,590 total | ×2 → 12,113,180 | C |
| Daily quests (8) | 42,500 / day | ×2 | C |
| Weekly quests (8) | 425,000 / week | ×2 | C |
| Robux token packs | 24,000 – 3,600,000 per pack | ×2 | **T1** |
| Starter Packs | 24K (Pack 1), 48K (Pack 3) | ×2 for Pack 1 (C, on screen); Pack 3's 48K already includes its own VIP week | **T1** |
| Launch gift | 60,000 tokens for buyers of a private server in the 30 days before launch | — | T1-mirror |

> [!NOTE]
> **Does VIP double the 500 tokens/minute? Probably not (R).** The only source that says it
> checked in game reports "VIP does not change it", and the wiki's own calculator applies VIP
> only to quests. The wiki's prose ("double tokens from all rewards") is ambiguous, and one fan
> site that copies it says "doubled". Roblox's product names prove only that **purchases**
> double ("Buy 24,000 Tokens (x2 for VIP)"). Test: stand outside the Safe Zone for 10 minutes
> with VIP and no quests completing — 5,000 tokens means not doubled. [S13, S18, S20, S21, S08]

Tokens stop in the Safe Zone; since 1.21 the game tells you when they are paused. [S13]

### 2.2 What tokens buy: token multipliers

Each purchase **doubles** one stat's multiplier. The first 40 prices are confirmed and follow
**1-2-5 steps**; there is no maximum (the 41st is "most likely" 1Qa). [S13]

| Upgrade # | Multiplier | Price | Cumulative (D) | Hours at 500/min (D) |
|---|---|---|---|---|
| 1 | x2 | 100 | 100 | 0.003 |
| 4 | x16 | 1,000 | 1,800 | 0.06 |
| 7 | x128 | 10,000 | 18,800 | 0.6 |
| 10 | x1,024 | 50,000 | 103,800 | 3.5 |
| 13 | x8,192 | 500,000 | 903,800 | 30.1 |
| 14 | x16,384 | 1,000,000 | 1,903,800 | 63.5 |
| 16 | x65,536 | 5,000,000 | 8,903,800 | 297 |
| 18 | x262,144 | 20,000,000 | 38,903,800 | 1,297 |
| 20 | x1,048,576 | 100,000,000 | 188,903,800 | 6,297 |
| 40 | x1,099,511,627,776 | 500T | **888,888,888,903,800** | — |

Full 40-row ladder: [tables/requirements.md](../tables/requirements.md#token-multiplier-prices).

**Key facts (D):** the price roughly **×10 for every ×8 multiplier** (cost ∝ multiplier^1.1),
so each doubling costs about 2.2× the last. Passive income alone reaches about x16,384 in one
stat after ~2.6 days of play; beyond that, quest tokens and Robux matter more. Allocation
strategy is in [Chapter 12](12-advanced-strategies.md).

### 2.3 Bought revenges (1.24)

Since 1.24 Tokens also buy revenges. A player who defeats you gives you a free revenge on them for
24 hours, up to 3 on one player; with none left you can buy one. [S10, S16]

| Revenge bought on the same player | Tokens | At 500/min (D) | Conf. |
|---|---|---|---|
| 1st | 5,000 | 10 min | C |
| 2nd | 20,000 | 40 min | C |
| 3rd | 80,000 | 2 h 40 min | C |
| 4th | 320,000 | 10 h 40 min | C |

Each costs 4× the one before. The price starts over when that player defeats you again, or after
7 days without buying one on them, and a bought revenge stays until you use it (T1-mirror). The
first four together cost 425,000 Tokens, about 14 hours of passive income (D). A revenge gives no
stats. What it does: [Chapter 8 §10.1](08-combat-and-pvp.md#101-defeat-log-and-revenge-124).

---

## 3. Shards

| Source | Detail | Conf. |
|---|---|---|
| Gang kills | 90 % chance per enemy; 3 (Bully) … 50,000 (Overlord) per drop | C / R |
| Ground "dismantled" Shard | Sometimes; always 2× a normal drop | C |
| Main Quest Tier 15 | **150 Shards** | C |
| X2 Shard Drop pass | Doubles every gang drop | T1 |

Since 1.25 your Shards show next to your Tokens on screen all the time. [S10] Spend Shards at
the **Shard Collector** (Mystery Merchant packs) or the **Shop Keeper** (Exclusive Shop). Per-gang Shard tables and farming math: [Chapter 9](09-bosses-and-enemies.md#6-farming-math).

---

## 4. Robux shop

Menu → **Special** (buttons: Token, VIP, Game Passes). Game passes can be bought in game since
1.21. [S18]

### 4.1 Token packs (T1 — Roblox developer-products API)

| Price | Tokens | With VIP | Tokens per R\$ (D) | = minutes of passive income (D) |
|---|---|---|---|---|
| 100 R\$ | 24,000 | 48,000 | 240 | 48 |
| 400 R\$ | 132,000 | 264,000 | 330 | 264 |
| 800 R\$ | 312,000 | 624,000 | 390 | 624 |
| 1,600 R\$ | 720,000 | 1,440,000 | 450 | 1,440 (= 24 h) |
| 3,200 R\$ | 1,680,000 | 3,360,000 | 525 | 3,360 |
| 5,000 R\$ | 3,600,000 | 7,200,000 | 720 | 7,200 (= 5 days) |

Each pack has a **"Gift …"** twin at the same price. The new packs are **120×** the 2018 packs,
which are still sold (for Classic). [S08, S18]

### 4.2 VIP (T1 prices)

| Length | Price |
|---|---|
| 1 week | 400 R\$ |
| 1 month | 800 R\$ |
| 3 months | 1,500 R\$ |

**VIP gives:** double tokens from **quest rewards** and **token purchases**; a VIP cape; a VIP
name and chat tag. [S18] Since 1.25 the quest panels say **VIP x2** in their titles, and the Token
amounts on them already include the VIP bonus (T1-mirror). Separate **"(Classic)"** VIP products
exist for SPTS Classic (created on launch day). Launch gift: 1 day of VIP in Classic for playing the
new game in its first 14 days (T1-mirror). [S08, S10]

**Classic VIP counts here (1.25):** VIP you held in SPTS Classic on 10 December 2026 also counts
in this game. What is left of it is added once, on your next visit before the end of 2026. Your
VIP in Classic stays as it is, and VIP bought there after 10 December is not added (T1-mirror,
and the wiki's Bloxy Trophy page). [S10, S16]

### 4.3 Starter Packs (added 1.18)

| Pack | Contents (official product name) | Price | Conf. |
|---|---|---|---|
| Starter Pack 1 | +24K Tokens | **9 R\$** | T1 |
| Starter Pack 2 | +4 Days VIP | **19 R\$** | T1 |
| Starter Pack 3 | +1 Week VIP and +48K Tokens | **49 R\$** | T1 |

Each pack can be received **only once** (T1-mirror). They unlock **in order**: the shop window
reads "Step 2 of 3" and "Unlocks after Pack 2", and shows Pack 3's 48K as "24,000 Tokens x2 from
VIP" (C, legible in a v1.18 recording [S30 #23]; a second site said the same [S20]). Pack 2's card
lists the VIP perks: VIP Tag & Cape, x2 token buys, x2 quest rewards. All three: **77 R\$
for 72K tokens and 11 days of VIP** (D). [S08, S10, S20]

### 4.4 Game passes (T1 — Roblox game-pass API)

| Pass | Price | Official description (excerpt) | Effect |
|---|---|---|---|
| **X2 Shard Drop** | 1,599 R\$ | "Get double the Shards from every NPC you defeat!" | Every Shard drop ×2 |
| **X2 Armor Drop Chance** | 799 R\$ | "Double your chance of armor drops from every monster you defeat!" | Armor 10 % → 20 % (Shards 90 % → **80 %**) |
| **Half Skill Cooldown** | 799 R\$ | "launch your skills 2X Faster … IT MAKES YOU ATTACK FASTER NOT MAKE YOU TRAIN FASTER" | Punch 1 s → 0.5 s |

- Exactly **three** passes exist (an "Aura Selector pass" named in patch 1.14 is not a Roblox
  game pass — **U**). [S05]
- **Gift** versions of all three (same prices) since 2026-12-06; gift to a player in your
  server via **Send Gifts** — if they leave before payment, the gift waits. [S08, S18]
- Premium members may see lower prices on some passes. [S18]
- Half Skill Cooldown bought in Classic carries over (1.19 fix). [S10]

### 4.5 Other products (T1)

| Product | Price | What it is |
|---|---|---|
| Exclusive Item Tier 1–5 | 399 / 799 / 1,499 / 2,999 / 4,999 R\$ | Very likely the Exclusive Shop's Robux prices (not stated) — see §8.2 |
| "Demon Pact Contract" | not for sale | Created 2026-12-08, no description. **Purpose unknown** — not speculated on here |

---

## 5. Mystery Merchant (Shard packs)

At the **Shard Collector** in the city park. Each roll gives **one** item: the pack's wings or one
of its presence auras. Open ×1, ×3 or ×9 (exactly 3× / 9× the price). All rows C. [S17]

| Pack | Shards / roll | Wings (chance) | Presence auras (chance) |
|---|---|---|---|
| 1 | 50 | Demon Wings (78 %) | Eye of Abyss (12.8 %), Darkness (9.2 %) |
| 2 | 250 | Obsidian Wings (82 %) | Bubble (10.6 %), Radiance (7.4 %) |
| 3 | 600 | Frost Feather Wings (88 %) | Inner Burst (7 %), Halo (5 %) |
| 4 | 1.5K | Phantom Wings (90 %) | Toxic Smog (5.9 %), Death Walker (4.1 %) |
| 5 | 4K | Sunblades Wings (91 %) | Wraith (5.4 %), Divine Pillar (3.6 %) |
| 6 | 16K | Loki Wings (92.5 %) | Blue and Red (4.6 %), Tidal Surge (2.9 %) |
| 7 | 25K | Phoenix Wings (93.5 %) | Thunder God (4.1 %), Soul (2.4 %) |
| 8 | 80K | Valkyrie Wings (94 %) | Holy Beacon (6 %) |
| 9 | 250K | Venom Fang Wings (95 %) | Abyssal Tide (5 %) |
| 10 | 800K | Archdemon Wings (98.5 %) | Void (1.5 %) |

**Wing rarity inside a roll (R, one site, "checked in game"):** Rare 20 %, Epic 10 %, Legendary
4 %; Uncommon takes the rest of the wing chance (Pack 1: 44 %; Pack 10: 64.5 %). [S20]

**Expected cost of each presence aura (D):** expected rolls = 1 ÷ chance; "90 % sure" =
rolls needed for a 90 % chance of at least one (`n = ln 0.1 ÷ ln(1 − p)`).

| Aura | Bonus | Expected Shards | Shards for 90 % certainty |
|---|---|---|---|
| Eye of Abyss | +5 % | 391 | 850 |
| Darkness | +10 % | 543 | 1,200 |
| Bubble | +15 % | 2,358 | 5,250 |
| Radiance | +20 % | 3,378 | 7,500 |
| Inner Burst | +25 % | 8,571 | 19,200 |
| Halo | +35 % | 12,000 | 27,000 |
| Toxic Smog | +45 % | 25,424 | 57,000 |
| Death Walker | +60 % | 36,585 | 84,000 |
| Wraith | +85 % | 74,074 | 168,000 |
| Divine Pillar | +115 % | 111,111 | 252,000 |
| Blue and Red | +160 % | 347,826 | 784,000 |
| Tidal Surge | +220 % | 551,724 | 1,264,000 |
| Thunder God | +300 % | 609,756 | 1,400,000 |
| Soul | +410 % | 1,041,667 | 2,375,000 |
| **Holy Beacon** | **+560 %** | **1,333,333** | 3,040,000 |
| Abyssal Tide | +770 % | 5,000,000 | 11,250,000 |
| Void | +1,000 % | 53,333,333 | 122,400,000 |

**Takeaway (D):** **Holy Beacon** (Pack 8) is the sweet spot at the top end: +560 % — 73 % of
Abyssal Tide's bonus — for about a quarter of its expected Shards (1.33M vs 5M), and only 28 %
more Shards than Soul (+410 %). **Void** costs ~10.7× Abyssal Tide for 1.3× the bonus.

---

## 6. Wings

First pair: **Beginner Wings** from Main Quest **Tier 17** (bonus undocumented). All others come
from the Mystery Merchant; the shop does **not** sell wings. **Wings add damage** to punches and
(since 1.21) Soul Attack; each family ever obtained adds **+1 % damage** in the Collection. [S16]

| Wings | Pack | Uncommon (T1) | Rare (T2) | Epic (T3) | Legendary (T4) |
|---|---|---|---|---|---|
| Demon | 1 | +50 % | +75 % | +110 % | +150 % |
| Obsidian | 2 | +80 % | +110 % | +150 % | +200 % |
| Frost Feather | 3 | +120 % | +160 % | +210 % | +270 % |
| Phantom | 4 | +170 % | +220 % | +280 % | +350 % |
| Sunblades | 5 | +230 % | +290 % | +360 % | +440 % |
| Loki | 6 | +300 % | +370 % | +450 % | +540 % |
| Phoenix | 7 | +370 % | +450 % | +550 % | +650 % |
| Valkyrie | 8 | +440 % | +530 % | +640 % | +740 % |
| Venom Fang | 9 | +500 % | +600 % | +720 % | +820 % |
| Archdemon | 10 | +550 % | +650 % | +775 % | +900 % |

T1 and T4 values **C** (wiki); T2/T3 **R** (second site, "checked in game", whose T1/T4 match the
wiki exactly). Frost Feather's T2 is **C**: a Collection tooltip in a recording reads "DMG by tier: I +120% /
II +160% / III +2..% / IV +270%" [S30 #27]. The item name is off screen, but tiers I and IV match
Frost Feather; tier III is cut off, so its +210 % stays **R**. Wings do **not** affect training. *Hide Wings* setting from Tier 18. [S16, S20]

---

## 7. Presence auras

A presence aura sits in your **Presence slot** and raises **FS, BT and PP gain** (one worn at a
time). **You need 1B PP to wear one** ("Require 1B Psychic Power to wear this item!"); you can
collect them earlier and they still count in the Collection. [S16]

### 7.1 From the Mystery Merchant (17)

| Aura | Pack | Bonus (FS, BT, PP gain) | Conf. |
|---|---|---|---|
| Eye of Abyss | 1 | +5 % | C |
| Darkness | 1 | +10 % | C |
| Bubble | 2 | +15 % | R+ |
| Radiance | 2 | +20 % | R+ |
| Inner Burst | 3 | +25 % | R+ |
| Halo | 3 | +35 % | R+ |
| Toxic Smog | 4 | +45 % | R+ |
| Death Walker | 4 | +60 % | R+ |
| Wraith | 5 | +85 % | R+ |
| Divine Pillar | 5 | +115 % | R+ |
| Blue and Red | 6 | +160 % | R+ |
| Tidal Surge | 6 | +220 % | R+ |
| Thunder God | 7 | +300 % | R+ |
| Soul | 7 | +410 % | R+ |
| Holy Beacon | 8 | +560 % | R+ |
| Abyssal Tide | 9 | +770 % | C (checked: +786 % total example) |
| Void | 10 | +1,000 % | R+ |

R+ = wiki "community info" (from in-game tooltips) and independently marked "checked in game"
by a second site. [S16, S20]

### 7.2 Shop-only (Exclusive Shop)

| Aura | Rarity | Bonus | Price (R) |
|---|---|---|---|
| Singularity | Mythic | +150 % FS, BT, PP | "Coming soon" |
| Storm King | Mythic | **+250 % FS** | 5M Shards or 2,400 R\$ |
| Magic | Mythic | **+250 % PP** | 5M Shards or 2,400 R\$ |
| Angel Light | Mythic | **+250 % BT** | 5M Shards or 2,400 R\$ |
| Hellfire | Legendary | +50 % FS, BT, PP | 400K Shards or 1,200 R\$ |
| Frost Wraith | Legendary | +50 % **BT, MS and JF** — the only aura reported to boost MS/JF (R; the wiki also says every aura boosts FS/BT/PP only, open question A13) | "Coming soon" |

### 7.3 From a quest

**Disciple Presence** — Main Quest **Tier 19** (100B PP); counts in the Collection (C). Since
9 Dec the wiki lists it as a **Legendary** aura with **+2 % FS, BT and PP** when worn (R). If that
holds, it is the weakest aura to wear: Eye of Abyss, the weakest from a pack, gives +5 %. Wear a
pack aura, and count Disciple Presence for its Collection bonus (D). [S16]

### 7.4 Rules

- **Collection:** every presence aura you've ever owned adds **+1 % FS, BT and PP**, on top of
  the worn one (8 owned → +8 %). [S16]
- **Measured effect (R):** with the same dumbbell, gain ×1.05 with Eye of Abyss and ×2.42 with
  Singularity. [S16]
- **Turning it off:** *Disable Presence* (after Tier 19) and *Hide Presence* (after Tier 20) —
  whether these are one setting is unresolved (E3).
- **Equip Best (1.25):** picks the presence aura that helps the stat you are training right now.
  When you are not training, it picks the one with the highest total, as before. [S10]

---

## 8. Armor

### 8.1 Gang armor (drops)

Ten sets of five pieces (Helmet, Pauldron, Chest, Glove, Leg Guard), **+25 % → +910 % HP** per full
set, with Hunt Index set bonuses. The top set, Overlord's, gives **+910 %** since 1.25 (it was
+800 %). [S10, S16] Full tables and drop maths: [Chapter 9 §5](09-bosses-and-enemies.md#5-armor-sets-by-gang).

### 8.2 Shop armor (Exclusive Shop — Shop Only)

| Piece | Set | Slot | Rarity | HP | Price (R) |
|---|---|---|---|---|---|
| Undead Lanterns | Undead | Glove | Epic | +30 % | 15K Shards or 320 R\$ |
| Undead Charms | Undead | Leg | Epic | +35 % | 18K Shards or 320 R\$ |
| Undead Pauldrons | Undead | Shoulder | Epic | +45 % | 20K Shards or 320 R\$ |
| Undead Helm | Undead | Helmet | Epic | +65 % | 35K Shards or 320 R\$ |
| Frost Wraith Shields | Frost Wraith | Glove | Legendary | +45 % | 45K Shards or 640 R\$ |
| Frost Wraith Charms | Frost Wraith | Leg | Legendary | +55 % | 50K Shards or 640 R\$ |
| Frost Wraith Crown | Frost Wraith | Helmet | Legendary | +100 % | 65K Shards or 640 R\$ |
| Infernal Rings | Infernal | Glove | Legendary | +45 % | 50K Shards or 640 R\$ |
| Infernal Magma | Infernal | Leg | Legendary | +55 % | 55K Shards or 640 R\$ |
| Infernal Pauldrons | Infernal | Shoulder | Legendary | +70 % | 60K Shards or 640 R\$ |
| Infernal Core | Infernal | Chest | Legendary | +90 % | 75K Shards or 640 R\$ |
| Infernal Helm | Infernal | Helmet | Legendary | +100 % | 85K Shards or 640 R\$ |

Full Infernal set: **+360 % HP for 325K Shards** (D). [S16]

> [!NOTE]
> **Two price sets.** Roblox lists developer products "Exclusive Item Tier 1–5" at **399 / 799 /
> 1,499 / 2,999 / 4,999 R\$** (T1). The community prices above (320, 640, 1,200, 2,400 R\$) are each
> almost exactly **80 %** of Tiers 1–4 (399 × 0.8 = 319.2, 799 × 0.8 = 639.2, 1,499 × 0.8 = 1,199.2,
> 2,999 × 0.8 = 2,399.2). That pattern fits a 20 % discount when they were recorded (Premium or a
> sale). Which price you see is **U** — check in game. [S08, S16]

Armor visuals: each piece hides only the avatar items on its body part (helmet hides hats, not
hair or face). *Hide Equipment* (Tier 16) hides gear. [S10]

### 8.3 Skin slots (1.24)

Every equipment slot in the Inventory has a skin slot next to it: keep the stats of one item and
wear the look of another. Pick an item you own and press **Use as Skin**. A skin gives **no
stats**, and it needs the same requirement as equipping the item. *Hide Equipment*, *Hide Wings*
and *Hide Presence* hide the look whichever slot it comes from. On phones and tablets the
Inventory has a layout of its own: a bigger item list, and a tap on an item opens it as a card
with large buttons. Since 1.25 an **Unequip Skins** button in the Inventory takes all your skins
off at once. [S10, S16]

---

## 9. Training equipment

| Equipment | Unlock | Trains | Range | Details |
|---|---|---|---|---|
| **Leg Weights** (9) | Main Quest Tier 6 | MS, JF | 100 LB x2 → 10M TON x1,000 | [Ch. 3 §5.1](03-training-encyclopedia.md#51-leg-weights-9) |
| **Dumbbells** (Weight I–VII) | Tier 23 | FS | x35M → x1.8Qa | [Ch. 3 §6.1](03-training-encyclopedia.md#61-dumbbells-fs--main-quest-tier-23-250t-fs-200t-bt-50t-pp) |
| **Chains** (I–IV) | Tier 22 | BT (on the chained area ladder) | x300K → x5T (Ice Bath) | [Ch. 3 §6.2](03-training-encyclopedia.md#62-chains-bt--main-quest-tier-22-1t-fs-25t-bt-5t-pp) |
| Training tools (FS, BT push-ups, PP meditation) | Start / Tier 2 | FS, BT, PP | x1 | Hotbar |

---

## 10. Collection and Hunt Index

| Menu tab | Shows | Bonus | Conf. |
|---|---|---|---|
| **Collection** | Every wing family and presence aura you've owned; each wing tier's bonus (1.04) | **+1 % damage** per wing family; **+1 % FS/BT/PP** per presence aura | C |
| **Hunt Index** | Per-gang drop list with base chances; full sets show "Activated" | Set bonuses (+5 % HP, +5 % dmg, +1 %…+3 % FS/BT/PP) | C |
| **Bonus Detail** (Inventory) | Total training bonus %, Max Health, Damage | — | C |

Main Quest Tier 16 gives a "Collection Reward" (content **U**). [S16, S15]

---

## 11. Bloxy Trophy and OG status

For players who had **SPTS Classic** saves. [S16]

| Item | Detail |
|---|---|
| **Bloxy Trophy** | Cosmetic hotbar item; 8 s cooldown. Raise it to make lower-ranked players near you shield their eyes (14 studs), fall over (18), kneel (22) or bow (30). |
| Trophy rank | From tokens you spent on Classic multipliers: **Veteran 20K · Elite 200K · Finest 2M · Apex 5M · Strongest 10M** (Apex/Strongest lowered from 20M/200M in 1.23) |
| Fails when | Target has an equal/higher trophy rank, attacked within 10 s, or has >1,000× your TP ("Trophy failed!") |
| **OG** | Since 1.26: started Classic **in 2020 or earlier** (1.25 said before 2020) → "OG &lt;rank&gt;" title, engraved name + "Since &lt;year&gt;", minimum Veteran; other Classic players show as "Classic &lt;rank&gt;". Everyone kept their trophy; only the word and the year on the plate changed. Since 1.26 the plate shows the year you really started in Classic (fixed for players from 2018 and 2019 and for very old saves); it updates on your next join, after you respawn [S10, S16]. Before 1.25, OG went to everyone who played Classic before 25 Nov 2026 |
| **Classic VIP** (1.25) | VIP held in Classic on 10 Dec 2026 is added once in this game, on your next visit before the end of 2026 ([§4.2](#42-vip-t1-prices)) |
| Rank check | On every join; never goes down |

Classic **stats do not carry over**; the trophy and title are the migration rewards. [S16]

---

## 12. Squads and Squad Points

| Rule | Value | Conf. |
|---|---|---|
| Join | **1T Total Power** | C |
| Create | **1Qa Total Power** | C |
| Size | Up to 100 | C |
| Ranks | Leader (1), Vice (2), Officer (3), Recruiter (4), Member (unlimited). What each rank can do was checked in game; the limits come from the SPTS Classic V1.80 squad log | C (permissions) / U (limits) |
| Invite | Same server only; kick/promote/demote from any server. Since 1.25 Kick asks first: "Kick NAME from your squad?" | C / T1-mirror |
| Friendly fire | Settings → Prevent Damage to Squad Members; since 1.24 also Prevent Damage to Ally Squads (off by default) | C / T1-mirror |
| Leader leaves | Highest rank takes over (SPTS Classic V1.80 rules, not checked in the new game) | U |

**Squad Points (1.22):** 1 per minute alive outside the Safe Zone (max 240/day), **15 per daily**,
**60 per weekly**; max 400/day per member; reset **Saturday 11:00 UTC**. To wear last week's Most
Active place you need 300+ own points for that squad; the 48-hour wait was dropped in 1.24.
[S16, S10]

**Top Squads (1.23):** *Most Active* (weekly points) and *Strongest* (sum of the 10 strongest
members). The top 100 of each board wear their place (#1–3 shine, #4–10 coloured); since 1.24 you
wear the Strongest place right after you join the squad. The Top Squads page lists the top 100 of
both boards (20 before 1.24); the lower rows fill in during a server's first minutes. The member
list shows each member's points this week and Total Power (1.24). [S16, S10]

**Allies & Enemies (1.24):** Menu → Squad → Allies & Enemies. The leader, vice leaders and officers
manage the lists; every member can read them. A **REQUESTS: ON / OFF** switch on that page stops
other squads asking yours for an alliance. [S10, S16]

| List | How many | How it works | Conf. |
|---|---|---|---|
| Allies | Up to **10** squads (3 before 1.25) | Ask a squad by name; it starts when they accept, and either side can end it | C |
| Enemies | Up to **20** squads (5 before 1.25) | Your squad's own list; the other squad is not asked | C |

Members of those squads near you get a small ALLY or ENEMY tag, and you get a chat line when you
join a server with players from your enemy list; only your squad sees them (T1-mirror). With
*Prevent Damage to Ally Squads* on (Settings, off by default) your attacks no longer hurt members
of allied squads. When a squadmate is defeated by a player outside your squad, your squad in that
server is told and can take revenge for them ([Chapter 8 §10.1](08-combat-and-pvp.md#101-defeat-log-and-revenge-124)).

**Fixed in 1.25:** a press on a page or on the large text box could reach buttons hidden under it,
so a squad member could be kicked by accident; and an officer could not be demoted while the squad
had 4 recruiters ("ERROR(69)"). [S10]

Derived (D): a member can add at most 7 × 400 = **2,800 points/week**; a full squad at most 280,000.

---

## 13. Trading and gifting

- **No player-to-player item trading** is documented. [S16, S18]
- **Gifting** (Robux): tokens, game passes and VIP via **Send Gifts** to a player in your server.
  [S18, S08]

---

## 14. Value analysis

All **D** from the tables above; prices T1.

| Purchase | What you get | Notes |
|---|---|---|
| Starter Pack 1 (9 R\$) | 24K tokens = **2,667 tokens/R\$** | 11× better than the 100 R\$ pack |
| Largest token pack (5,000 R\$) | 3.6M tokens = 720 tokens/R\$ = **5 days** of passive income | Buys x1 → x16,384 in one stat (1.9M) plus change |
| VIP week (400 R\$) | Doubles quest tokens: if you finish every daily and weekly, **+722,500 tokens/week ≈ 1,806 tokens/R\$** | Only pays if you actually complete the quests; plus doubles purchases |
| X2 Shard Drop (1,599 R\$) | **2×** Shards forever | Best for Shard farming |
| X2 Armor Drop Chance (799 R\$) | Armor 2× (≈72 vs ≈144 kills per full set) | **Costs 11 % of your Shards** (90 % → 80 %) |
| Both passes | Shards **≈1.78×**, armor 2× | 0.8 × 2 ÷ 0.9 ≈ 1.78: double Shards on 80 % of kills, against single Shards on 90 % without passes |
| Half Skill Cooldown (799 R\$) | 2× attack speed | **No training benefit** (official text) |

---

## 15. Items that are NOT in the new game

| Classic item | Status |
|---|---|
| Soul Reap (Grim Reaper quest) | Not obtainable — Grim Reaper absent |
| Hellfire skill, Ghost Rider head & bike (Ghost Rider contract) | Not obtainable — "Hellfire" now names a presence aura |
| Classic token packs (200 … 30,000 tokens) | Still sold, for Classic |
| Private servers | Disabled (`createVipServersAllowed: false`) |
| Codes | **No code system exists**; "code" lists online are fake or for other games |

Sources: S14, S01, S19, community audit.

---

## 16. Open questions

| ID | Question |
|---|---|
| A1 | Does VIP double passive tokens? (probably not) |
| A2 | Multiplier prices after upgrade 40 (1Qa, 2Qa, 5Qa…?) |
| A4 / A12 | Singularity and Frost Wraith prices; why community Robux prices are 80 % of the product prices |
| A5–A7 | Wing tier odds (R), Beginner Wings bonus |
| A11 | What "Demon Pact Contract" is |
| E6 | Content of the Tier 16 "Collection Reward" |

Details and tests: [research/unresolved-questions.md](../research/unresolved-questions.md) §A.

---

### Sources for this chapter

- **S01** Roblox Games API — <https://games.roblox.com/v1/games?universeIds=767752328>
- **S05** Roblox Game Pass API — <https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=100>
- **S08** Roblox Developer Products API — <https://apis.roblox.com/developer-products/v2/universes/767752328/developerproducts?limit=50>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S13** SPTS Wiki: Tokens, Multipliers — <https://superpowertrainingsimulator.wiki/wiki/tokens>, <https://superpowertrainingsimulator.wiki/wiki/multipliers>
- **S14** SPTS Wiki: Skills — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S15** SPTS Wiki: Main Quests — <https://superpowertrainingsimulator.wiki/wiki/main-quests>
- **S16** SPTS Wiki: Wings, Presence Auras, Armor, Bloxy Trophy, Squads — `/wiki/wings`, `/wiki/presence-auras`, `/wiki/armor`, `/wiki/bloxy-trophy`, `/wiki/squads`
- **S17** SPTS Wiki: Shard Collector — <https://superpowertrainingsimulator.wiki/wiki/shard-collector>
- **S18** SPTS Wiki: Robux Shop — <https://superpowertrainingsimulator.wiki/wiki/robux-shop>
- **S19** SPTS Wiki: FAQ — <https://superpowertrainingsimulator.wiki/wiki/faq>
- **S20** superpowertrainingsimulator.com — tokens, wings, Mystery Merchant, presence pages — <https://superpowertrainingsimulator.com/wiki/new/tokens>, `/wiki/new/wings`, `/wiki/new/mystery-merchant`, `/wiki/new/presence-auras`
- **S21** spts.run — <https://spts.run/updates/>
- **S30** Video review: 87 YouTube videos of the new game; "#n" is the number in its list — [research/sources-video.md](../research/sources-video.md)
