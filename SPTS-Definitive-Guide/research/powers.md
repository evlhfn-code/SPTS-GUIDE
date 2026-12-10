# Research Notes — Skills / Powers (new SPTS)

Research date 2026-12-09 · Labels T1/C/P/R/D/U · Primary source S14 (skill pages), S10 (patch log), S05 (game passes).

Skills are unlocked by Sath's main quests and appear in **Menu → Skills**. Default keys can
be rebound after Main Quest Tier 5. Controller support since 1.19 (console/PC), on touch
devices since 1.22.

## 1. Skill inventory (15)

| # | Skill | Unlock | Based on | Default key | Type | Conf. |
|---|---|---|---|---|---|---|
| 1 | Walk/Run | Start (unlock not documented) | MS | Left Ctrl | Movement toggle | C (unlock U) |
| 2 | Punch | Start (unlock not documented) | FS | C | Attack | C |
| 3 | Invisibility | T3 (100 PP) | PP | T | Utility/stealth | C |
| 4 | Energy Sphere Punch ("Fireball") | T4 (1K FS) | FS | R | Projectile, multi-hit | C |
| 5 | Damage Reflection | T5 (1K BT) | BT | Passive | Defence | C |
| 6 | Water Run ("Run On Water") | T6 (1K MS + 1K PP) | MS | Passive | Movement | C |
| 7 | Teleport | T8 (10K MS) | MS | V | Movement | C |
| 8 | Fly | T9 (10K JF + 10K PP) | JF (speed) | Double jump | Movement | C |
| 9 | Bullet Punch ("Beam") | T10 (100K FS) | FS | F | Aimed beam | C |
| 10 | Soul Attack | T11 (100K PP) | PP | B | Psychic beam | C |
| 11 | Conceal/Reveal Aura | T12 (1M FS/BT/PP) | — | – | Cosmetic toggle | C |
| 12 | Dash | T14 (50M FS + 500K MS) | — | Q? (S20 community, unverified); controller B | Movement burst | C |
| 13 | Hammer Strike | T24 (5Qa FS, 3Qa BT, 2Qa PP) | FS | H? (S20 community) | Targeted execute | C (unlock) / R (effect) |
| 14 | Sword Array | T25 (100Qa PP) | PP | J? (S20 community) | Targeted psychic | C (unlock, 100× minimum) / U (damage above it) |
| 15 | Killing Intent | T29 (250Qi BT + 1Sx PP) | PP | (Z in Classic) | Psychic aura | C (unlock) / R (effect) |

Non-skill unlocks from main quests: Psychic Power tool (T2), key rebinding (T5), Speed while AFK (T7).

**Not in the new game:** Soul Reap (Classic Grim Reaper quest) and Hellfire (Classic Ghost
Rider contract). "Hellfire" in the new game is only the name of a *Presence aura* sold in the
Exclusive Shop. [S14, S16]

## 2. Per-skill details

### Punch (C)
- Hits players with FS-based damage; does **not** train FS (use the training punch). Blocked by
  target BT; ≥10× FS vs BT one-shots. Half Skill Cooldown pass: 0.5 s between punches instead of 1 s.

### Invisibility (C)
- Invisible to players with less PP; more-PP players still see you. Since 1.19 footsteps are
  silent to others and monsters don't see you if your PP is much higher. 1.10/1.17/1.20/1.21:
  equipment, chains, wings, armor and hair fade with you. Raising the Bloxy Trophy or attacking
  ends invisibility (1.01). Training-location guide lines stay visible to you (1.08).
- Since 1.24 an invisible player with over 1,000× your PP is completely hidden from you; closer in
  power, nothing changes. 1.24 fixes: players who join or rejoin no longer see invisible players
  for a moment, and the aura no longer stays visible for a few seconds after vanishing. What
  "completely hidden" adds is open (C8). [S10, S14]

### Energy Sphere Punch (C unlock; tiers R)
- Fires a ball that can hit several enemies; grows through **10 tiers** with FS: 1K, 10K, 100K,
  1M, 10M, 100M, 10B, 1T, 1Qa, 1Qi (tier 10 = black "Void" ball). Tier thresholds match
  pictures sent in; **sizes and damage (random 2.4×–3.6× FS) are Classic-wiki values → U**.
- Fixes: 1.12 (sphere on every press), 1.21 (leaves your hand at once), 1.23 (exploit fixed).

### Damage Reflection (R)
- Passive: reflects ~10 % of incoming FS damage per 1× your BT exceeds attacker FS; 5× → 50 %,
  ≥10× → 100 %.

### Water Run (C) — run over water.
### Teleport (C/R) — short jump in the look direction; distance grows with MS; **weights shorten it** (R).
### Fly (C)
- Double jump to fly; speed from JF (MS does not affect flight). Opens Crystal, God Stars,
  Zen Temple, Sky Hideout etc. Meditating while flying = x10 PP. 1.18/1.19/1.23 flight fixes
  (opposite-key handling; flying after rejoin; re-start flight in the air after rejoin).

### Bullet Punch (C unlock; tiers R)
- Aimed beam; **6 tiers** by FS: 100K, 1M, 10M, 100M, 1B, 1Qi (tier 6 black). Damage 1.6×–2.4× FS
  and widths are **Classic-wiki values → U**.

### Soul Attack (C)
- Psychic beam; ignores BT; needs **your PP ≥ 10× target PP**. 10 tiers, each 100× PP: tier 2
  100K (start), 3 10M, 4 1B, 5 100B, 6 10T, 7 1Qa, 8 100Qa, 9 10Qi, 10 1Sx (black-magenta, splash).
  Tier 1 PP unknown. Skill menu shows "(LVL:n)". Since 1.21: wings DMG multiplies it; armor HP
  reduces it; one cast runs up to 12 s (was 10); monster signs show the PP needed. 1.19: works
  when aiming at monster armour/helmet/hair; beams visible in first person.

### Conceal/Reveal Aura (C) — hide or show your aura. Auras unlocked while concealed stay hidden (1.08).
### Dash (C) — quick forward burst in movement direction.

### Hammer Strike (R)
- FS-based; **1 s cooldown**; only works if your FS ≥ 100× target FS — otherwise the message
  "Your Fist Strength must be at least 100 times greater than your target's Fist Strength."
  Reported to kill instantly when it works, but a very-high-BT target was unharmed and the
  attacker died to Damage Reflection. Mobile: tap skill, then tap player (works since 1.19).

### Sword Array (R)
- PP-based; **2 s cooldown**; one-shots players with ≥100× less PP. Mobile fixed 1.19; sound fix 1.17/1.21.

### Killing Intent (R)
- From T29; per Sath's in-game explanation it works on players whose PP is **≥ 1,000,000× lower**
  (Classic: 1,000×). Classic mechanics (aura vs players with < half your hero/villain kills,
  slow-kill at 100×) are **U** for the new game.

## 3. Game pass interaction
- **Half Skill Cooldown** (799 R\$, pass ID 5145588, created 2018 — carried over from Classic):
  skills recharge 2× faster; does not speed training. 1.19 fixed it for Classic buyers who had
  removed it before launch. [S05 T1, S18 C]

## 4. Gaps
- Damage formulas for every attack in the new game.
- Cooldowns for Punch (1 s implied), Energy Sphere, Bullet Punch, Soul Attack, Teleport, Dash, Killing Intent.
- Teleport distance formula; Dash distance.
- Visuals/behaviour of Hammer Strike, Sword Array, Killing Intent.
- How Walk/Run and Punch are unlocked (probably available from the start).
