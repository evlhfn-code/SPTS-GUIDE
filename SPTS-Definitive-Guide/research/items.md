# Research Notes — Currencies, Items, Equipment & Shops (new SPTS)

Research date 2026-12-09 · Labels T1/C/P/R/D/U · Sources S16 (progression pages), S17 (NPC pages), S18 (Robux Shop), S05 (Roblox game-pass API), S10 (patch log).

## 1. Currencies

| Currency | Earned by | Spent on | Conf. |
|---|---|---|---|
| **Tokens** | 500/min outside Safe Zone; main/daily/weekly quests; Robux packs; gifts | Token multipliers (per stat) | C |
| **Shards** | Gang drops (90 % per kill; 80 % with X2 Armor pass); Dismantled Shard ground items (2× a normal drop); Main Quest T15 (150) | Mystery Merchant packs (Shard Collector); Exclusive Shop items | C |
| Robux (R\$) | Real money | Token packs, VIP, game passes, Exclusive Shop items | T1/C |

Shard amount shows on screen after each kill (1.16). Shard counter fixes 1.08, 1.15.
**X2 Shard Drop** pass doubles every Shard drop. [S05 T1, S18 C]

### Shards per kill by gang tier (normal / dismantled, without pass) [S17 C; T10 R]
Bully 3/6 · Gangster 8/16 · Crusher 15/30 · Scarface 40/80 · The Bolt 125/250 · Primal 350/700 ·
Rogue 1,000/2,000 · Slayer 2,500/5,000 · Champion 7,500/15,000 · Overlord 50,000/100,000.

## 2. Mystery Merchant (Shard Collector) — 10 packs [S17 C]

Open ×1, ×3 or ×9 (exactly 3× / 9× price). Each roll gives one item.

| Pack | Shards/roll | Wings (chance) | Presence auras (chance) |
|---|---|---|---|
| 1 | 50 | Demon Wings 78 % | Eye of Abyss 12.8 %, Darkness 9.2 % |
| 2 | 250 | Obsidian Wings 82 % | Bubble 10.6 %, Radiance 7.4 % |
| 3 | 600 | Frost Feather Wings 88 % | Inner Burst 7 %, Halo 5 % |
| 4 | 1.5K | Phantom Wings 90 % | Toxic Smog 5.9 %, Death Walker 4.1 % |
| 5 | 4K | Sunblades Wings 91 % | Wraith 5.4 %, Divine Pillar 3.6 % |
| 6 | 16K | Loki Wings 92.5 % | Blue and Red 4.6 %, Tidal Surge 2.9 % |
| 7 | 25K | Phoenix Wings 93.5 % | Thunder God 4.1 %, Soul 2.4 % |
| 8 | 80K | Valkyrie Wings 94 % | Holy Beacon 6 % |
| 9 | 250K | Venom Fang Wings 95 % | Abyssal Tide 5 % |
| 10 | 800K | Archdemon Wings 98.5 % | Void 1.5 % |

Wings come in **Tier 1–4** (Uncommon, Rare, Epic, Legendary). Presence auras have 1 tier.
**Rarity odds within a roll (R, S20 "checked in game", single source):** every roll gives Rare
**20 %**, Epic **10 %**, Legendary **4 %**; Uncommon takes the rest of the pack's wing chance
(Pack 1: 78 − 34 = 44 %; Pack 10: 98.5 − 34 = 64.5 %). Wing size grows from 1 (Uncommon) to 4
(Legendary). Baseline wiki: tier odds not documented.

### Derived: expected Shards per presence aura (D)
Expected rolls = 1 / chance. Example Pack 1 Darkness: 1/0.092 ≈ 10.9 rolls ≈ 543 Shards;
Pack 10 Void: 1/0.015 ≈ 66.7 rolls ≈ 53.3M Shards. (Probability of at least one in n rolls = 1 − (1−p)ⁿ.)

## 3. Wings (damage) [S16 C]

| Wings | Pack | Damage bonus T1 → T4 |
|---|---|---|
| Beginner Wings | Main Quest T17 reward | not documented |
| Demon | 1 | +50 % → +150 % |
| Obsidian | 2 | +80 % → +200 % |
| Frost Feather | 3 | +120 % → +270 % |
| Phantom | 4 | +170 % → +350 % |
| Sunblades | 5 | +230 % → +440 % |
| Loki | 6 | +300 % → +540 % |
| Phoenix | 7 | +370 % → +650 % |
| Valkyrie | 8 | +440 % → +740 % |
| Venom Fang | 9 | +500 % → +820 % |
| Archdemon | 10 | +550 % → +900 % |

- Wings DMG multiplies punches and, since 1.21, Soul Attack (players and monsters). Wings make
  kills faster; they **don't** let you hit something you otherwise couldn't. [S10]
- Collection: +1 % damage per wing family ever obtained (Beginner Wings included). 11 wings in
  Collection. Checked: Venom Fang T4 +820 % + collection 8 % + Gangster set 5 % = +833 %. [C]
- Intermediate tier values (T2, T3) shown in the Collection page since 1.04. Full table from S20
  ("checked in game"; its 20 T1/T4 values match the wiki exactly → R, medium-high):

| Wings | Uncommon (T1) | Rare (T2) | Epic (T3) | Legendary (T4) |
|---|---|---|---|---|
| Demon | +50 % | +75 % | +110 % | +150 % |
| Obsidian | +80 % | +110 % | +150 % | +200 % |
| Frost Feather | +120 % | +160 % | +210 % | +270 % |
| Phantom | +170 % | +220 % | +280 % | +350 % |
| Sunblades | +230 % | +290 % | +360 % | +440 % |
| Loki | +300 % | +370 % | +450 % | +540 % |
| Phoenix | +370 % | +450 % | +550 % | +650 % |
| Valkyrie | +440 % | +530 % | +640 % | +740 % |
| Venom Fang | +500 % | +600 % | +720 % | +820 % |
| Archdemon | +550 % | +650 % | +775 % | +900 % |
- "Hide Wings" setting from Main Quest T18.

## 4. Presence auras (training bonus) — wearing needs 1B PP [S16]

Rollable (Mystery Merchant): Eye of Abyss +5 %, Darkness +10 %, Bubble +15 %, Radiance +20 %,
Inner Burst +25 %, Halo +35 %, Toxic Smog +45 %, Death Walker +60 %, Wraith +85 %, Divine
Pillar +115 %, Blue and Red +160 %, Tidal Surge +220 %, Thunder God +300 %, Soul +410 %,
Holy Beacon +560 %, Abyssal Tide +770 %, Void +1000 % — each to **FS, BT and PP gain**.
(Bonuses from in-game tooltips; most rows R, pack 1 C.)

Shop-only (Exclusive Shop / Shop Keeper) [R]:

| Aura | Rarity | Bonus | Price |
|---|---|---|---|
| Singularity | Mythic | +150 % FS, BT, PP | not documented |
| Storm King | Mythic | +250 % FS | 5M Shards or 2,400 R\$ |
| Magic | Mythic | +250 % PP | 5M Shards or 2,400 R\$ |
| Angel Light | Mythic | +250 % BT | 5M Shards or 2,400 R\$ |
| Hellfire | Legendary | +50 % FS, BT, PP | 400K Shards or 1,200 R\$ |
| Frost Wraith | Legendary | +50 % BT, MS, JF (only aura that boosts MS/JF) | not documented |

- Collection: +1 % FS/BT/PP per presence aura ever obtained; includes **Disciple Presence**
  (Main Quest T19, not in packs/shop). [C]
- Disciple Presence is Legendary with +2 % FS/BT/PP gain when worn: Community info on the
  wiki's Presence Auras page since 9 Dec, 22:32 CET. [R]
- One worn at a time. "Disable Presence" (after T19) / "Hide Presence" (T20).

## 5. Armor (HP) [S16]

- Drops from gang enemies: **10 % per kill** (20 % with X2 Armor Drop Chance pass); the 5
  piece chances sum to 10 %: Helmet 1/100, Pauldron 1/50, Chest 1/67, Glove 1/33, Leg Guard 1/40. [R]
- Each gang tier has a 5-piece set (Helmet, Pauldron, Chest, Glove, Leg Guard). Full set →
  "Activated" in the **Hunt Index** → set bonus.

| Tier | Gang | Set | Pieces (Helm/Paul/Chest/Glove/Leg) | Total HP | Set bonus |
|---|---|---|---|---|---|
| 1 | Bully | Iron | 7/5/6/3/4 % | +25 % | +5 % HP (C) |
| 2 | Gangster | Dark | 11/8/10/5/6 % | +40 % | +5 % damage |
| 3 | Crusher | Warrior | 18/13/16/8/10 % | +65 % | +1 % FS/BT/PP |
| 4 | Scarface | Berserker | 28/20/25/12/15 % | +100 % | +1 % FS/BT/PP |
| 5 | The Bolt | Volt | 42/30/37/18/23 % | +150 % | +1 % FS/BT/PP |
| 6 | Primal | Lion | 63/45/56/27/34 % | +225 % | +1.5 % FS/BT/PP |
| 7 | Rogue | Titan | 91/65/81/39/49 % | +325 % | +1.5 % FS/BT/PP |
| 8 | Slayer | Demon | 126/90/112/54/68 % | +450 % | +2 % FS/BT/PP |
| 9 | Champion | Crystal | 168/120/150/72/90 % | +600 % | +2 % FS/BT/PP |
| 10 | Overlord | Unknown (S20 calls it "Overlord set" — single source) | 224/160/200/96/120 % | +800 % (**Update 2026-12-10 (1.25):** +910 %; new per-piece values not published) [S10] | +3 % FS/BT/PP |

Exclusive-Shop armor (Shop Only) [R]: Undead (Epic, 320 R\$ each): Lanterns glove +30 %
(15K Sh), Charms leg +35 % (18K), Pauldrons shoulder +45 % (20K), Helm +65 % (35K). Frost
Wraith (Legendary, 640 R\$ each): Shields glove +45 % (45K), Charms leg +55 % (50K), Crown
helmet +100 % (65K). Infernal (Legendary, 640 R\$ each): Rings glove +45 % (50K), Magma leg
+55 % (55K), Pauldrons +70 % (60K), Core chest +90 % (75K), Helm +100 % (85K) → full Infernal
set +360 % HP for 325K Shards.

Armor visuals: each piece hides only the avatar items on that body part (1.10/1.11): helmet =
hats (hair/face stay), body = jackets/shirts/back, shoulders = shoulder items, legs =
pants/shoes/waist.

## 6. Hunt Index & Collection (menu tabs) [S16, S10]
- **Hunt Index:** per-gang list of drops with base chances; full armor set shows "Activated"
  (fix 1.06: shows 5/5). Base chances shown even with the pass.
- **Collection:** wings (+1 % DMG each), presence auras (+1 % FS/BT/PP each), Disciple
  Presence; shows each wing tier's bonus (1.04). Main Quest T16 gives a "Collection Reward".
- Both bonuses always applied; "Bonus Detail" display bug fixed 1.11.

## 7. Training equipment
Leg Weights (9), Dumbbells Weight I–VII, Chains I–IV — see training.md.

## 8. Robux shop (Menu → Special) [S18 C; product names/prices T1 via S08]

| Token pack | Tokens | With VIP |
|---|---|---|
| 100 R\$ | 24,000 | 48,000 |
| 400 R\$ | 132,000 | 264,000 |
| 800 R\$ | 312,000 | 624,000 |
| 1,600 R\$ | 720,000 | 1,440,000 |
| 3,200 R\$ | 1,680,000 | 3,360,000 |
| 5,000 R\$ | 3,600,000 | 7,200,000 |

Tokens can be gifted at the same prices. Derived tokens per Robux: 240, 330, 390, 450, 525, 720 (D).

**Official confirmation (T1, S08 — Roblox developer-products API, read 2026-12-09):** the six
packs exist as developer products "Buy 24,000 Tokens (x2 for VIP)" … "Buy 3,600,000 Tokens (x2
for VIP)" (created 2026-11-15) plus VIP-side twins "Buy 48,000 Tokens" … "Buy 7,200,000 Tokens",
and "Gift …" versions of each. The prices match the wiki table exactly. The new packs are
**120×** the 2018 packs (200 … 30,000 tokens), which are still on sale — presumably for Classic.
The product names prove that **VIP doubles purchased tokens**; they say nothing about passive
income (see mechanics.md, A1).

VIP (T1 prices via S08): 1 week 400 R\$ · 1 month 800 R\$ · 3 months 1,500 R\$ — double tokens from rewards and
purchases, VIP cape, VIP name & chat tag. Launch gift: 1 day VIP in Classic for playing the new
game in its first 14 days. [S18, S10]

Game passes (Roblox API, 2026-12-09) [T1]:

| Pass | ID | Price | Created | Effect |
|---|---|---|---|---|
| X2 Shard Drop | 2070170254 | 1,599 R\$ | 2026-11-05 | Every Shard drop counts double |
| X2 Armor Drop Chance | 2070600896 | 799 R\$ | 2026-11-05 | Armor 10 % → 20 % (shards 90 % → 80 %) |
| Half Skill Cooldown | 5145588 | 799 R\$ | 2018-09-17 | Skills recharge 2× faster |

- Official pass descriptions (Roblox API `apis.roblox.com/game-passes/v1/.../product-info`, T1):
  - *X2 Shard Drop* — "Get double the Shards from every NPC you defeat! Every Shard drop is
    multiplied by 2, so you earn twice as much from the same grind." (updated 2026-11-25)
  - *X2 Armor Drop Chance* — "Double your chance of armor drops from every monster you defeat!
    Collect Helmets, Shoulders, Body, Hands and Legs twice as fast and complete your armor sets
    sooner." (updated 2026-11-25)
  - *Half Skill Cooldown* — "launch your skills 2X Faster … 0.5 second between each punch instead
    of 1 second … IT MAKES YOU ATTACK FASTER NOT MAKE YOU TRAIN FASTER" → base punch cooldown
    is **1 s** (T1).
- The experience has exactly **3** game passes (query with `includeOffSale=true` returns the
  same 3). Patch 1.14 mentions an "Aura Selector pass" — no such game pass exists on the
  experience → probably the free in-menu aura selector; **U**.
- In-game Game Pass shop and gifting since 1.21; Premium users may see lower prices.
- **Starter Packs** added 1.18 — "each pack can only be received once" (T1-mirror). Official
  products (T1, S08, created 2026-12-01): **Starter Pack 1 (+24K Tokens) — 9 R\$**, **Starter
  Pack 2 (+4 Days VIP) — 19 R\$**, **Starter Pack 3 (+1 Week VIP and +48K Tokens) — 49 R\$**.
  Value check (D): Pack 1 gives the 100 R\$ pack's 24K tokens for 9 R\$ (≈ 2,667 tokens/R\$ vs 240).
  S20 ("checked in game"): the packs are **three steps bought in order** — each unlocks after the
  previous; Pack 3 is 24K tokens doubled to 48K by its own VIP week, which explains the product
  name. All three: **77 R\$ for 72K tokens + 11 days of VIP** (D). Whether every account (not just
  new players) sees them is **U**.
- **Gift a pass** (T1, S08, created 2026-12-06): Gift X2 Shard Drop Pass 1,599 R\$, Gift X2 Armor
  Drop Chance Pass 799 R\$, Gift Half Skill Cooldown Pass 799 R\$ ("A gift for another player in
  your server: they get X2 Shard Drop … for good").
- **"Exclusive Item Tier 1–5"** developer products (T1, S08, created 2026-11-05): **399 / 799 /
  1,499 / 2,999 / 4,999 R\$**. The product text does not say what they sell. They very likely
  back the Exclusive Shop's Robux prices. *Observation (D):* the wiki's community-reported shop
  prices — Undead armor 320 R\$, Frost Wraith/Infernal armor 640 R\$, Hellfire 1,200 R\$, Mythic
  presence 2,400 R\$ — are each **≈ 80 % of Tiers 1–4** (399×0.8 = 319.2, 799×0.8 = 639.2,
  1,499×0.8 = 1,199.2, 2,999×0.8 = 2,399.2). That pattern fits a 20 % discount (the wiki notes
  Premium players "may see a lower price") at the time of reporting. The mapping and the reason
  are **U**; the guide quotes both numbers.
- **"Demon Pact Contract"** developer product created 2026-12-08, **not for sale**, no
  description (T1). Purpose unknown — the guide does not speculate.
- Six **"(Classic)" VIP subscription** products (buy/gift, 400/800/1,500 R\$) were created on
  launch day, 2026-11-25 (T1) — Classic VIP is sold separately.
- Save is written right after every purchase (1.18). Missing purchase → report in Discord with
  username and time; devs can refund tokens (1.18 tool).

## 9. Bloxy Trophy & OG (Classic migration) [S16]
- Hotbar item for SPTS Classic players; cosmetic; 8 s cooldown; rank by tokens spent on Classic
  multipliers: Veteran 20K · Elite 200K · Finest 2M · Apex 5M · Strongest 10M (Apex/Strongest
  lowered from 20M/200M in 1.23). Effects on lower-rank players near you: nothing / shield eyes
  (14 studs) / fall over (18) / kneel (22) / bow (30).
- Fails on equal/higher trophy ranks, on players who attacked in the last 10 s, and on players
  >1,000× your TP ("Trophy failed!"; may bounce back).
- **OG** = played Classic before 25 Nov 2026 → "OG &lt;rank&gt;" title, engraved name + "Since &lt;year&gt;",
  minimum Veteran. Display bug fixed 1.07. Others get "Classic &lt;rank&gt;". **Update 2026-12-10 (1.25):** OG is for
  players who started Classic before 2020; everyone keeps their trophy, and other Classic players
  show as "Classic" with their rank. VIP held in Classic on 10 Dec 2026 is added once in the new
  game, on the next visit before the end of 2026 [S10, S16]. **Update 2026-12-11 (1.26):** OG is
  for players who started Classic in 2020 or earlier; the plate shows the year you really started
  (fixed for 2018 and 2019 starters and very old saves) and updates on the next join, after a
  respawn [S10, S16].
- Rank re-checked on every join; never goes down.

## 10. Trading
No player-to-player trading of items is documented. Gifting exists for Robux purchases
(tokens, game passes) via **Send Gifts**. → item trading **not present** (absence R).
