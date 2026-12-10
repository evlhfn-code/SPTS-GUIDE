# Research Notes — Combat, PvP & Enemies (new SPTS)

Research date 2026-12-09 · Labels T1/C/P/R/D/U · Sources S11, S14, S16, S17, S10.

## 1. PvP rules
- PvP is allowed everywhere except the **Safe Zone** (starter street at spawn). [C]
- Talking to an NPC gives a force field. [C]
- After respawning you must walk before you can attack players (1.23; monsters exempt). [T1-mirror]
- Friendly fire with squad members can be disabled (Prevent Damage to Squad Members). [C]
- Setting to only be able to damage villains (protects your hero reputation). [R] **Update 2026-12-10 (1.25):** three
  switches, Damage Heroes, Damage Villains and Damage Innocents, replace the two old damage
  settings (all on by default; an old choice is kept). [S10]
- Reputation consequences — see progression.md §2.
- Bans: ban messages state reason & appeal route; chat shows hourly ban count, not names (1.21).

## 2. Damage model (what is known)

| Interaction | Rule | Conf. |
|---|---|---|
| FS attack vs BT | BT reduces FS damage; attacker FS ≥ 10× defender BT ⇒ one-hit kill | R (consistently stated) |
| Damage Reflection | ~10 % reflected per 1× BT/FS ratio; ≥10× ⇒ 100 % reflected | R |
| Psychic vs BT | Psychic attacks ignore BT; only PP defends | C |
| Soul Attack | Needs attacker PP ≥ 10× target PP; damage ×(1+Wings DMG); target armor HP reduces it; casts ≤ 12 s | C / T1-mirror |
| Hammer Strike | Needs attacker FS ≥ 100× target FS; may be reflected by a very-high-BT target | R |
| Sword Array | Needs attacker PP ≥ 100× target PP to do any damage; a minimum, not a one-shot (the wiki corrected its earlier "one-shot" on 9 Dec, quoting the game's text) | C |
| Killing Intent | Works on targets with ≤ 1/1,000,000 of your PP | R |
| Wings | +DMG % to punches and Soul Attack | C |
| Armor | +% Max HP; reduces Soul Attack damage | C / T1-mirror |
| Gangster (Dark) armor set | +5 % damage | R |
| Half Skill Cooldown pass | Skills recharge 2× faster (punch 1 s → 0.5 s) | T1 + C |

Classic-era numbers quoted by the wiki (Energy Sphere 2.4–3.6× FS, Bullet Punch 1.6–2.4× FS)
are **U** — not verified in the new game.

**Unknown (U):** base punch damage formula, HP-from-BT formula, armor's exact effect on
damage taken from FS attacks (only stated for Soul Attack), whether BT reduction is linear.

### Derived example (D, illustrative using the reflection rule only)
Attacker FS = 1B, defender BT = 5B → ratio 5× → defender reflects ~50 % of the punch
(per wiki rule). Defender BT = 10B → 100 % reflected; the attacker hurts only themself.
Conversely defender BT = 100M (attacker FS 10× higher) → one-hit kill.

## 3. Gangs / monster NPCs (PvE) [S17]

Info board near each gang: tier, difficulty (personalised since 1.15), recommended TP, Soul
Attack PP (since 1.21), drop rates (Armor %, Shard %).

| Tier | Gang | Location | Rec. TP | Soul Attack PP | Enemies/group | Shards/drop | Conf. |
|---|---|---|---|---|---|---|---|
| 1 | Bully | Diamond Motor, city island (spawn island) | 65M | 50M | 10 | 3 | R (loc C) |
| 2 | Gangster | Construction Site, far end of city island (update 2026-12-10: on the second island across the bridge, [map-layout.md](map-layout.md)) | 12B | 40B | 8 | 8 | R |
| 3 | Crusher | Campfire, small island just past the city | 1.03T | 300B | 6 | 15 | R |
| 4 | Scarface | Storm Island, near the Tornado | 7.8T | 8T | 5 | 40 | R |
| 5 | The Bolt | Old Runic, island past the Tornado | 420T | 500T | 5 | 125 | R |
| 6 | Primal | Sky Hideout, cloud high in the sky | 41.5Qa | 15Qa | 5 | 350 | R |
| 7 | Rogue | Fire and Ice (camp at sandbank edge; side not documented) | 21.5Qi | 100Qi | 4 | 1,000 | C |
| 8 | Slayer | Fire and Ice | 490Qi | 1.7Sx | 3 | 2,500 | C |
| 9 | Champion | At the Volcano (zone sign "Volcano Cave", S20); inside it, through a hole in its side (wiki Armor page, Community info, 9 Dec 22:32 CET) | 60Sx | 30Sx | 2 | 7,500 | C |
| 10 | Overlord | At the Volcano ("Volcano Cave"); inside it, through a hole in its side (wiki Armor page, Community info) | 204Sp | 700Sx | 2 | 50,000 | R |

- Soul Attack PP on signs = 10× the enemies' own PP. [C]
- Difficulty labels: **Easy** (your FS > enemy BT, or PP ≥ 10× enemy PP) · **Hard** (10–100 % of
  each punch lands) · **Extreme** (1–10 %) · **Impossible** (0). [T1-mirror 1.15]
- "Too weak!" when your hit < 1 % of the monster's HP (1.22).
- Monsters attack players flying just above them (1.19); don't see much-stronger-PP invisible players (1.19).
- Drop on kill: Shards 90 % / Armor 10 % (80/20 with X2 Armor Drop Chance pass); occasional
  Shard ground item auto-dismantled for 2× shards.
- Quest kills: T15 "Defeat 10 City Bullies" (Bully), T28 "Defeat 10 Rogue".
- No boss fights, raids or world events documented for the new game as of 1.25 (the 1.24 and 1.25 notes add none).
- Monster islands named in 1.04 patch: **Coral Harbour, Stormwatch, Sunspire, Blighted Grove**
  (flickering-ground fix). Mapping between these island names and the gang landmarks (Diamond
  Motor, Construction Site, Campfire, Storm Island, Old Runic, Sky Hideout, Fire and Ice,
  Volcano) is **U**. 1.21 fixed "a Tier 6 monster no longer falls off its island".

## 4. Bonus Detail (fight stats)
Menu → Bonus Detail shows separate **Max Health** and **Damage** lines, built from wings
(+ wing Collection), armor (+ Hunt Index set bonuses). Example screen (S20, one player):
+576 % FS/BT/PP, +350 % Max Health, +665 % Damage. Checked on the wiki: Venom Fang T4 +820 %
+ wing Collection +8 % + Gangster set +5 % = **+833 % damage** (additive). [S16, S20]

## 5. Bloxy Trophy (social, non-damaging) — see items.md §9.
