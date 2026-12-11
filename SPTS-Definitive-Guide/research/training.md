# Research Notes — Training (new SPTS)

Research date 2026-12-09 · Labels: T1 / C / P / R / D / U (see [mechanics.md](mechanics.md)).
Primary source: S12 (fan-wiki training pages, "Tested in game" boxes), S10 patch log.

## 1. Fist Strength areas (punch the object; standing on the Rock also works)

| Area | Requirement | Mult. | Location | Conf. |
|---|---|---|---|---|
| Air / plain training punch | — | x1 | anywhere | C |
| Rock | Finish Main Quest Tier 3 | x10 | Big white boulder in the park next to spawn/Sath/Safe Zone | C |
| Crystal | None (must reach it: needs Fly) | x100 | Blue crystal on a cloud above the Tornado | C |
| Blue God Star | 1B FS | x2,000 | In the sky, about as high as the Floating Zen Temple; sky-coloured by day, glows blue at night | C |
| Green God Star | 100B FS | x40,000 | High above the Iceberg; ringed | C |
| Red God Star | 10T FS | x800,000 | Highest point of the map, above the centre; big enough to walk on | C |

- Hitting a God Star below its requirement costs HP and gives nothing. [C]
- Rock is the only FS area reachable without Fly; it is a kill-farming hotspot. [S11]

## 2. Body Toughness areas (stand in or fly over)

| Area | Location | Minimum (1/20) | Requirement | Approx. safe AFK | Mult. | Conf. |
|---|---|---|---|---|---|---|
| Push-ups (BT tool) | anywhere | — | — | — | x1 | C |
| Ice Bath | City Port | 5 | 100 | ~400 | x5 | C |
| Fire Bath ("Fire Pit") | City Port | 500 | 10K | ~40K | x10 | C |
| Iceberg | Iceberg in the sea (enter at bottom) | 5K | 100K | ~400K | x20 | C |
| Tornado | Rock pillar in the sea under dark cloud | 50K | 1M | ~4M | x50 | C |
| Volcano | Inside volcano (gap in rocks) | 500K | 10M | ~40M | x100 | C |
| Hell Fire Pit | Devil's Secret Training Area (DST) | 50M | 1B | ~4B | x2,000 | C |
| Green Acid Pool | DST | 5B | 100B | ~300B | x40,000 | C |
| Red Acid Pool | DST | 500B | 10T | ~23T–40T (lower with Max-HP armor) | x800,000 | C (mult) / R (AFK) |

- **City Port:** "secret training port", long brick warehouse with garage doors and a central
  staircase; Ice Bath + Fire Bath inside. Reached during early Sath quests. [S12]
- **DST entrance:** green door under a wooden porch with a lamp in a brick wall; a house with a
  small fence. [S12, R]
- AFK safety varies 2×–4× of requirement with armor; ~7.87× with no armor (R). Example: Ice
  Bath + Chain I needed 90–100T (3.7–4× of 25T); Red Acid Pool without chain safe at 20T (2×). [S12]
- Added to the wiki on 9 Dec: a video test of Chain I in the Ice Bath needed 185T (7.4×) without
  armor and 120T (4.8×) with the Warrior set (R). [S12]
- BT gains also happen when **flying over** a BT area. [S19 Places]
- The BT area is the only case where an area changes tick speed (1.27 s vs 0.72 s push-ups). [C]

### Derived: area vs push-ups (D)
Per minute: push-ups 84 × 1 = 84 units; Ice Bath 47 × 5 = 236 (2.8× push-ups); Fire Bath 472;
Iceberg 945; Tornado 2,362; Volcano 4,724; Hell Fire Pit 94,488; Green Acid 1,889,764;
Red Acid 37,795,276 (all × your token multiplier × (1+bonus)). Any BT area beats push-ups.

### Derived: death-training break-even after patch 1.16 (D)
Let r = next-area mult ÷ current-area mult (e.g. Volcano→Hell Fire Pit r = 20),
k = ticks you survive per life, W = seconds to respawn + travel back.
Death-training wins if `k·r > (k·1.27 + W) / 1.27` ⇔ `W < 1.27·k·(r − 1)`.
With r = 20, k = 10 → W < 241 s. With r = 2 (chain areas) it never pays, and with chains
death-training gives **no gain at all** below requirement. Caveats: it resets alive time
(ranks), is active-only (no AFK return since 1.16), and k is not measured per area.

## 3. Psychic Power areas — Floating Zen Temple (needs Fly)

| Spot | Where on temple | Requirement | Mult. | Conf. |
|---|---|---|---|---|
| Meditate (ground) | anywhere | — | x1 | C |
| Meditate while flying | in the air | Fly | x10 | C |
| First (Grass) Lawn | right of the waterfall | 1M | x100 | C |
| Second (Grass) Lawn | left of the waterfall | 1B | x10,000 | C |
| The Bridge | red bridge above the waterfall | 1T | x1,000,000 | C |
| Waterfall | in the glowing waterfall | 1Qa | x100M | C |
| Spirit Lantern | right of the bridge | 100Qa | x2B | C |
| Yin Yang Lawn | left of the bridge | 10Qi | x40B | C |
| Life Tree | above the Spirit Lantern (golden leaves) | 1Sx | x800B | C |
| Mind Moai | above the Yin Yang Lawn (purple-glowing stone head) | 250Sx | x60T | C (two reports + tests) |
| Spirit Gate | red gate at the top | 60Sp | x5Qa | R (tested by one player, Omnimas, x1,048,576 run) |
| Crescent Moon | behind & above the Spirit Gate | 15Oc | x400Qa | P (Stage 1) / untested gain |

- Below requirement you take damage and gain nothing (unlike BT). Flight x10 does **not**
  stack with temple multipliers. [C]
- The 1.08 patch made the 100Qa, 10Qi, 1Sx and 250Sx zones cover their whole grass platform
  (edge used to give only base gain). [S10]
- Wiki page "Places" says the temple has "four PP spots" — **stale**, superseded by 10.
- The 1Qa waterfall has a "Require : 1Qa+ Psychic Power" sign (centred in 1.19). [S10]

## 4. Movement Speed & Jump Force — leg weights (no areas)

From Main Quest Tier 6. Each weight needs **both** MS and JF. Below → "Too heavy!" message
(shows both requirements since 1.23); no XP and you can't move/jump properly.

| Weight | Colour | Mult. | MS needed | JF needed | Conf. |
|---|---|---|---|---|---|
| 100 LB | White | x2 | 100 | 500 | C (MS value: other pages say Unknown) |
| 1 TON | Yellow | x5 | 5K | 10K | P |
| 10 TON | Cyan | x10 | 10K | 20K | P |
| 100 TON | Red | x20 | 50K | 50K | P |
| 1K TON | Black/Purple | x50 | 250K | 250K | P |
| 10K TON | Black/Red | x100 | 1M | 1M | P |
| 100K TON | Black/Blue | x250 | 5M | 5M | P |
| 1M TON | Black/Orange | x500 | 25M | 25M | P |
| 10M TON | Black/White | x1,000 | 100M | 100M | P |

Requirements were read from in-game "Too heavy!" messages (video). "The old list had only
4 weights" — i.e. Classic; the 9-weight list is the new game. [S12]
Bug history: 1.17 fixed weights locking speed at the minimum; 1.01 added the too-heavy notice.

**Gym** — grey building with "GYM" sign; inside: **AFK MS treadmills** and **AFK JP
trampolines**. x1 (only your weight counts). Rebuilt in 1.16. [S12, S10]

## 5. Dumbbells (FS, endgame) — from Main Quest Tier 23

| Dumbbell | FS needed | Mult. | Conf. |
|---|---|---|---|
| Weight I | 250T | x35M | C (tested) |
| Weight II | 30Qa | x700M | C (tested) |
| Weight III | 3Qi | x13B | C (tested) |
| Weight IV | 300Qi | x250B | C (tested 19.22× step) |
| Weight V | 35Sx | x5T | requirement C / mult R |
| Weight VI | 3.5Sp | x100T | requirement C / mult R |
| Weight VII | 400Sp | x1.8Qa | requirement C / mult R (18× VI) |

- Weight I alone is 43.75× the Red God Star (D: 35M ÷ 800K).
- Independent one-punch measurements by S20 support Weights V–VII, e.g. Weight VII gave 3.774Sx
  at token x2,097,152 → 3.774Sx ÷ 2,097,152 = 1.80Qa (D ✓) → multipliers upgraded from R to
  **R+ (independent check)**.
- **Open question:** does a dumbbell stack with an FS area (e.g. Red God Star)? The wiki
  formula says "area *or* weight"; tests were done without an area. → **U**
- Lifting a dumbbell **in a BT pool trains FS and BT at the same time** (confirmed unchanged
  in 1.21). [S10]

## 6. Chains (BT, endgame) — Chain I from Main Quest Tier 22

Chains **stack with BT areas** and restart the area ladder at the Ice Bath.

| | Chain I | Chain II | Chain III | Chain IV | Conf. |
|---|---|---|---|---|---|
| Can equip at (since 1.24) | 25T | 60Qa | 150Qi | 400Sx | C |
| Ice Bath | 25T | 60Qa | 150Qi | 399.9Sx | C |
| Fire Bath | 66.25T | 159Qa | 397.5Qi | 1.059Sp | C |
| Iceberg | 175.5T | 421.3Qa | 1.053Sx | 2.808Sp | C |
| Tornado | 465.2T | 1.116Qi | 2.791Sx | 7.443Sp | C |
| Volcano | 1.232Qa | 2.958Qi | 7.397Sx | 19.72Sp | C |
| Hell Fire Pit | 3.267Qa | 7.841Qi | 19.60Sx | 52.27Sp | C |
| Green Acid Pool | 8.657Qa | 20.77Qi | 51.94Sx | 138.5Sp | C |
| Red Acid Pool | 22.94Qa | 55.06Qi | 137.6Sx | 367.0Sp | C |
| Chain multiplier | ~x300K | x80M | x20B | x5T | C / P / C / C |

- With a chain, **each next area = 2× the previous** (tested), requirement ≈ 2.65× the previous. [C]
- The chain multipliers are Ice Bath figures: the wiki's table has said "measured in the Ice Bath"
  since 9 Dec, and notes that a chain's lead over the same area without one shrinks in later
  areas (Chain I ≈300,000× the Ice Bath alone, ≈24,000× the Hell Fire Pit alone: 1.5M × 2⁵ = 48M
  against x2,000). This matches the chained ladder below. [S12]
- Explicit chained-area ladder (D from the 2× rule; stated as checked in two areas by S20):
  Ice Bath x5 · Fire Bath x10 · Iceberg x20 · **Tornado x40** (x50 without a chain) · Volcano x80 ·
  Hell Fire Pit x160 · Green Acid x320 · Red Acid x640 — then × the chain multiplier.
  S20 worked check: Chain I in the Fire Bath at token x8,192 = 10 × 8,192 × 300,000 = 24.58B
  per gain before bonus (D ✓).
- Chain II is named **"Body Lock Chain"** in game; the in-game tip says to equip it "when you
  reach the arrow, and check your health before you do" (S20, single source → R). The 1.24 patch
  notes use "Body Lock Chain" for all four chains (S10, T1-mirror).
- S20 reports in-game checks of all four chain multipliers (x300K, x80M, x20B, x5T) → Chain II
  and IV upgraded from P to **R+ (independent check)**. **Update 2026-12-11:** the wiki marks
  Chain IV **Confirmed** (two players: 6.553Qa with Chain III → 1.638Qi with Chain IV at the same
  multiplier, 250×; x20B × 250 = x5T) → **C** [S12].
- Since 1.24 a chain can only be worn from its Ice Bath requirement (Chain I 25T, II 60Qa,
  III 150Qi, IV 400Sx); before, Chains II–IV could be worn at half of it (30Qa, 75Qi, 200Sx) and
  trained nothing. Chain I comes from the Tier 22 quest. The wiki gives 400Sx to wear Chain IV and
  399.9Sx for its Ice Bath. [T1-mirror, C]
- No death-training with chains (no gain below requirement). [C]
- Chain III verified: x65,536 × Iceberg x20 × x20B × (1+10.19) = 293.3Qa per gain. [C]
- Chain II's x80M came from the SPTS Calculator, not yet tested. [P]
- Since 1.22: warning when the chain is too heavy for the area. Since 1.21: chain↔dumbbell
  swap no longer trains both — wait 2 s between them. Since 1.20: chains turn invisible with you.

### Derived: chain vs area comparison (D)
Chain III in the Ice Bath = 5 × 20B = 100B ≫ Chain II in the Red Acid Pool = (2⁷ × 5 = x640
relative area factor) × 80M = 51.2B → the higher chain wins even in the weakest area (the
wiki states the same).

## 7. Training efficiency by stage (D, from the tables above)

| Stage | FS best | BT best | PP best | MS/JF best |
|---|---|---|---|---|
| Spawn (0–Tier 3) | air punch x1 | push-ups x1 → Ice Bath x5 at 100 BT | meditate x1 | run/jump x1 |
| Pre-Fly | Rock x10 | Ice Bath x5 → Fire Bath x10 (10K) | meditate x1 | 100 LB x2 → 1 TON x5 → 10 TON x10 |
| Post-Fly | Crystal x100 | Iceberg x20 → Tornado x50 → Volcano x100 | fly-meditate x10 → First Lawn x100 (1M) | 100 TON x20 → … |
| Mid (1B+) | Blue Star x2,000 → Green x40,000 (100B) | Hell Fire Pit x2,000 (1B) → Green Acid x40,000 (100B) | Second Lawn x10,000 (1B) → Bridge x1M (1T) | 10K TON x100 → 10M TON x1,000 |
| Late (10T+) | Red Star x800K → Weight I x35M (250T) | Red Acid x800K → Chain I (25T) | Waterfall x100M (1Qa) … | 10M TON is the last weight |
| Endgame | Weight II–VII | Chain II–IV | Spirit Lantern → Crescent Moon | — |
