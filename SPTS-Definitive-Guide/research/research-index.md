# Research Index

Research closed **2026-12-11** · game version 1.26 · guide version 1.4

This index tracks what was researched, which sources support each mechanic, what is still
uncertain, and which chapters need more research. Source IDs are explained in
[source-directory.md](source-directory.md); open-question IDs (A1, B8 …) in
[unresolved-questions.md](unresolved-questions.md).

## 1. Research files

| File | Covers | Status |
|---|---|---|
| [game-identification.md](game-identification.md) | Which game this is; places, owner, timeline, badges; every SPTS-named game and whether it is in scope | Complete |
| [mechanics.md](mechanics.md) | Gain formula, tick speeds, requirements, tokens, multipliers, Safe Zone, AFK, combat basics, settings | Complete; open items listed |
| [stats.md](stats.md) | The five stats | Complete; aura ladder disputed (B12) |
| [training.md](training.md) | Every training spot, leg weights, dumbbells, chains | Complete; some late multipliers single-tested |
| [locations.md](locations.md) | The map, islands, sky, travel | Partial: relative positions only, no coordinates (D1–D4) |
| [map-layout.md](map-layout.md) | Where the 3D world map puts each place, and the pictures behind each position | Arrangement checked against several pictures; distances and heights are not (D3) |
| [powers.md](powers.md) | The 15 skills | Complete for unlocks; damage numbers and cooldowns mostly unknown (C2–C4) |
| [quests.md](quests.md) | 60 main, 8 daily, 8 weekly quests; NPCs | Complete |
| [combat.md](combat.md) | PvP rules, gangs, drops | Partial: damage and HP formulas unknown (C1) |
| [items.md](items.md) | Currencies, packs, wings, auras, armor, shop, Robux products | Complete; some prices and odds open (A4, A5, A7) |
| [progression.md](progression.md) | Ranks, reputation, auras, squads, trophy, route | Complete; rank B conflict (E9) |
| [sources-community.md](sources-community.md) | Official channels, community boards, player questions, reported bugs | Complete within access limits (G1–G4) |
| [sources-fansites.md](sources-fansites.md) | Reliability audit of five fan sites and two news sites | Complete |
| [sources-video.md](sources-video.md) | 87 YouTube videos | Complete within access limits (no transcripts) |
| [unresolved-questions.md](unresolved-questions.md) | Every open question with a reproducible test | Living list |
| [source-directory.md](source-directory.md) | Master source register | Complete |
| [raw/](raw/superpowertrainingsimulator.wiki/README.md) | Text snapshot of every wiki page (60 since 9 Dec), the update log and the calculator; `tools/snapshot_wiki.py` refreshes it | 2026-12-09, refreshed 14:31 UTC |

## 2. Mechanics and the sources that support them

| Mechanic | Main sources | Best label | Open items | Chapters |
|---|---|---|---|---|
| Game identity, places, release timeline | S01–S09 | T1 | — (F1, F7, F8 resolved) | 1, 15 |
| Gain formula (area × token mult × (1 + bonus %)) | S13, S11, S20 | C | B1 (dumbbell + area) | 1, 2, 3, 12 |
| Tick speeds | S11, S13, S20 | C | B8 (JF 1.03 s vs 1.15 s) | 2, 3, 12 |
| Token income (500 / min outside Safe Zone) | S13, S10, S20, S30 | C | A1 (VIP doubling) | 10, 12 |
| Token multiplier prices | S13, S30 | C | A2 (beyond x2⁴⁰) | 10, 12, `tables/requirements.md` |
| Safe Zone, alive time, death | S10, S16 | T1 (mirror) / C | E1 | 3, 11 |
| AFK features (Auto Train, Auto Rejoin) | S01, S10 | T1 | B2, B6 | 3, 12 |
| The five stats | S11 | C | B11, B12 | 2 |
| Training spots and requirements | S12, S30 | C / P / R | B3 | 3, 7, `tables/training.md` |
| Leg weights | S12 | C / R | B9 | 3 |
| Dumbbells and chains | S12, S20, S30 | C / P | B1, B4, B5 | 3, 12 |
| Skills: unlocks and conditions | S14, S10, S30 | C | B13 (Dash, Hammer Strike keys) | 5, `tables/powers.md` |
| Skills: damage and cooldowns | S14, S05 | R / U | C2, C3, C4 | 5, 8 |
| Main, daily and weekly quests | S15, S30 | C | B10, E2, E5, E6 | 6, `tables/quests.md` |
| NPCs and gangs | S17, S30 | C / R | A9, A10, D1 | 6, 9 |
| Combat and PvP rules | S11, S14, S16 | C / R | C1, C5, C6 | 8 |
| Currencies, packs, wings, auras, armor | S16, S17, S18, S30 | C | A4–A7, A9 | 10, `tables/items.md` |
| Robux products and passes | S05, S08, S18 | T1 | A3, A8, A11, A12 | 10 |
| Ranks, reputation, squads, trophy | S16, S10, S30 | C / R | C5, C6, E1, E3, E7, E9 | 10, 11 |
| World and map | S12, S17, S19, S21, S30 | C / R | D1–D4, D6 | 7, `tables/locations.md`, the 3D map |
| Servers and population | S01, S09, S44 | T1 | D5 | 1, 14 |
| Codes | S25, S26, S46 | Tier 4 consensus: none exist | — | 14 |
| Strategy mathematics | derived from the above | D | depends on B8, A1 | 12 (`tools/strategy_math.py`) |

## 3. What is uncertain

The full list with tests is in [unresolved-questions.md](unresolved-questions.md). The most
consequential:

- **A1** — whether VIP doubles passive token income (leaning no).
- **B8** — the Jump Force tick (1.03 s or 1.15 s); it shifts every JF time estimate by 11 %.
- **B1** — whether a dumbbell stacks with an FS training area.
- **B12** — the Fist Strength aura ladder.
- **C1–C4** — damage, HP and cooldown formulas.
- **E9** — rank B's alive time (30 min or 10 min).

## 4. Chapters that need more research

| Chapter | What is missing | Why it could not be closed |
|---|---|---|
| [5 Powers](../chapters/05-powers-and-abilities.md) | Cooldowns, damage of Energy Sphere and Bullet Punch, Killing Intent range | Not documented by any source; needs in-game timing |
| [7 World](../chapters/07-world-and-locations.md) | A full map with coordinates; which island is which | No source has one; an approximate layout is traced from pictures ([map-layout.md](map-layout.md)), but exact positions need exploration |
| [8 Combat](../chapters/08-combat-and-pvp.md) | Base damage and HP formulas; reputation costs | Needs controlled duels |
| [9 Enemies](../chapters/09-bosses-and-enemies.md) | Overlord armor set; dismantled-Shard rate | Single source or none |
| [10 Items](../chapters/10-items-and-economy.md) | Shop-only presence aura prices; wing tier odds; Beginner Wings bonus | Single source or none |
| [11 Achievements](../chapters/11-achievements-and-secrets.md) | Rank B alive time; reputation titles in the new game | Conflicting sources |

## 5. Access gaps

| Gap | Effect |
|---|---|
| G1 Reddit (HTTP 403) | Player discussions there are not reflected |
| G2 Discord channels (membership needed) | Developer announcements known through the wiki's mirror, and the 1.24 and 1.25 ones through supplied copies (S47, S48) that match it |
| G3 Roblox group forums (login) | Not read |
| G4 X timeline after 2018 (login) | Not read |
| G5 No in-game access | Nothing was play-tested by the author; every test is written up for players to run |
| YouTube watch pages (HTTP 429), no captions | Spoken content in videos not checked |

## 6. Research log

| Phase | Work | Result |
|---|---|---|
| 1 Identification | Roblox APIs for universe 767752328; every SPTS-named game | The new game is place 2202352383; Classic is a sub-place; spin-offs excluded |
| 2 Source discovery | Wiki, five fan sites, news sites, Discord, X, DevForum, Fandom, RoWatcher, YouTube | 34 source IDs rated (S30 covers 87 videos); script sites excluded unopened |
| 3–4 Mechanics research | Snapshot of all 59 wiki pages; cross-checks against S20, the Roblox APIs and video stills | Values labelled T1 / C / P / R / D / U; conflicts recorded |
| 5 Writing | 15 chapters, 7 tables, strategy maths script | Guide v1.0 |
| 6 QA | Link and anchor check (`tools/check_links.py`); number re-derivation (`tools/strategy_math.py`); Classic-contamination review | Corrections listed in Chapter 15's changelog |
| 7 Publication | Master guide, HTML edition, changelog | See README |
