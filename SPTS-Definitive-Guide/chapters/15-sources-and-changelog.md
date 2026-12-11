# Part XV — Source Directory, Limitations and Changelog

> **Guide version 1.3** · research closed **10 December 2026** · game version documented: **1.25**
> (10 Dec 2026) of *Super Power Training Simulator*, place 2202352383.

Every source tag in this guide, such as **[S10]**, points to an entry in this chapter. Each entry
gives the source's name, direct URL, type, reliability tier, date, what it told us, and which
parts of the guide rely on it. The chapter also says what this research could **not** reach, and
records what changed in the game and in the guide.

**Contents**

- [Reliability tiers and confidence labels](#reliability-tiers-and-confidence-labels)
- [Source directory at a glance](#source-directory-at-a-glance)
- [Official and platform sources (Tier 1)](#official-and-platform-sources-tier-1)
- [The community wiki (Tier 3)](#the-community-wiki-tier-3)
- [Independent fan sites](#independent-fan-sites)
- [News and codes pages](#news-and-codes-pages)
- [Developer channels, community boards and statistics](#developer-channels-community-boards-and-statistics)
- [Video sources](#video-sources)
- [Sources checked and excluded](#sources-checked-and-excluded)
- [How independent are the sources?](#how-independent-are-the-sources)
- [Limitations of this research](#limitations-of-this-research)
- [Changelog](#changelog)
- [Licence and attribution](#licence-and-attribution)

---

## Reliability tiers and confidence labels

Sources are rated on the five tiers the project brief defines. A source can sit in different
tiers for different parts of its content: superpowertrainingsimulator.com, for example, is
Tier 3 for rows it marks "Checked in game" and Tier 4 for rows it marks "Community".

| Tier | Definition | Sources in this guide |
|---|---|---|
| **Tier 1** | Official developer and in-game information | Roblox platform records (S01–S09), the official Discord's public profile (S40), the developer's own posts (S41, S42), supplied copies of the 1.24 and 1.25 announcements (S47, S48) |
| **Tier 2** | Verified direct gameplay demonstrations and reproducible experiments | Gameplay videos where the value is legible on screen (see [Video sources](#video-sources)); this guide's own reproducible calculations rest on these inputs, never on its own play |
| **Tier 3** | Established community documentation with supporting evidence | The community wiki (S10–S19); "Checked in game" rows of S20; RoWatcher statistics (S44) |
| **Tier 4** | Individual player reports and discussions | "Community info" rows of the wiki and S20; spts.run (S21); codes pages (S25, S26, S46); Fandom threads (S43); Discord Bot List (S45); the Roblox API transcriptions of S22 |
| **Unverified** | Speculation, unsupported claims, potentially outdated information | S23, S24, the gameplay values of S22, and anything recalled from SPTS Classic |

Each number in the chapters carries a **confidence label**. The label says how well the
*specific value* is supported, which can differ from the tier of the site it came from.

| Label | Meaning | Typical tier behind it |
|---|---|---|
| **T1** | Official: Roblox data for place 2202352383, store text, developer patch notes | Tier 1 (patch notes reach us through the wiki's mirror, S10) |
| **C** | Confirmed: tested twice in game by the wiki team, or measured from recordings | Tier 3 with two testers, or Tier 2 |
| **P** | Partly tested: one tester so far | Tier 3 |
| **R** | Reported by players, not yet tested by a second person | Tier 4 |
| **D** | Derived: calculated in this guide, formula and inputs shown | As strong as its weakest input |
| **U** | Unverified, conflicting, or carried over from Classic | Unverified |

**Rule used throughout:** a value is only labelled **C** when two independent tests agree, and
a site that copies another (see [How independent are the sources?](#how-independent-are-the-sources))
does not count as a second test.

---

## Source directory at a glance

"Cited in" counts the source tags in the chapters (Ch) and reference tables (T). All sources
were read on **9 December 2026** unless a different date is shown. Times are UTC.

| ID | Source | Type | Tier | Published / updated | Cited in |
|---|---|---|---|---|---|
| [S01](#s01--roblox-experience-record) | Roblox experience record (Games API, store page) | Official platform data | 1 | place updated 10 Dec 06:52 | Ch 1, 3, 7, 10, 12, 14 |
| [S02](#s02--roblox-develop-api-places-in-the-universe) | Roblox Develop API: places in the universe | Official platform data | 1 | — | Ch 7 |
| [S03](#s03--roblox-asset-details-api) | Roblox asset details API | Official platform data | 1 | Classic sub-place created 4 Nov | research only |
| [S04](#s04--roblox-badges-api) | Roblox Badges API | Official platform data | 1 | badge created 6 Nov | Ch 1, 4, 6, 11, 14; T quests |
| [S05](#s05--roblox-game-pass-api) | Roblox game-pass API | Official platform data | 1 | passes created 5 Nov | Ch 1, 5, 8, 9, 10, 12, 14; T items, powers |
| [S06](#s06--roblox-groups-and-users-apis) | Roblox Groups and Users APIs | Official platform data | 1 | — | Ch 1, 12, 14 |
| [S07](#s07--roblox-votes-api) | Roblox Votes API | Official platform data | 1 | — | Ch 1 |
| [S08](#s08--roblox-developer-products-api) | Roblox developer-products API | Official platform data | 1 | products created 5 Nov – 8 Dec | Ch 10, 12; T items |
| [S09](#s09--roblox-events-and-public-server-apis) | Roblox virtual-events and public-server APIs | Official platform data | 1 | event 24 Oct – 15 Nov | Ch 1, 9, 14 |
| [S10](#s10--wiki-game-updates-patch-notes) | Wiki: Game Updates (patch notes Launch – 1.24) | Community mirror of official notes | 3 (T1 content) | 25 Nov – 9 Dec | Ch 1–12, 14; all tables except items |
| [S11](#s11--wiki-stats-pages) | Wiki: Stats pages | Community wiki | 3 | 4–8 Dec | Ch 1–4, 8, 12, 14; T stats, training |
| [S12](#s12--wiki-training-area-pages) | Wiki: Training-area pages | Community wiki | 3 | 28 Nov – 9 Dec | Ch 1–5, 7, 11, 12, 14; T locations, requirements, training |
| [S13](#s13--wiki-multipliers-and-tokens) | Wiki: Multipliers, Tokens | Community wiki | 3 | 6–8 Dec | Ch 1–4, 10, 12–14; T requirements, stats, training |
| [S14](#s14--wiki-skills-pages) | Wiki: Skills and the 15 skill pages | Community wiki | 3 | 29 Nov – 9 Dec | Ch 1, 2, 4–8, 10–12, 14; T powers, stats |
| [S15](#s15--wiki-quest-pages) | Wiki: Quest pages | Community wiki | 3 | 27 Nov – 7 Dec | Ch 1–6, 10, 12, 14; T powers, quests, requirements |
| [S16](#s16--wiki-progression-pages) | Wiki: Progression pages | Community wiki | 3 | 6–9 Dec | Ch 1, 2, 4–6, 8–12, 14; T items, quests, requirements, stats |
| [S17](#s17--wiki-npc-and-gang-pages) | Wiki: NPC and gang pages | Community wiki | 3 | 30 Nov – 7 Dec | Ch 2, 4, 6–10, 12–14; T items, locations, quests, requirements |
| [S18](#s18--wiki-robux-shop) | Wiki: Robux Shop | Community wiki | 3 | 6 Dec | Ch 6, 10, 12, 14; T items |
| [S19](#s19--wiki-guides) | Wiki: Guides (FAQ, Places, Glossary …) | Community wiki | 3 | 27 Nov – 9 Dec | Ch 1–4, 6–8, 10–14; T locations, stats, training |
| [S20](#s20--superpowertrainingsimulatorcom) | superpowertrainingsimulator.com | Player-run fan site | 3 / 4 | Dec 2026 (≈6–7 Dec) | Ch 2, 3, 5, 7–12, 14; T items, locations, powers, stats, training |
| [S21](#s21--sptsrun) | spts.run | Fan guide (derivative) | 4 | 7 Dec | Ch 7, 10, 14; T locations |
| [S22](#s22--superpowertrainingsimulatororg) | superpowertrainingsimulator.org | Fan guide | 4 / Unverified | 6–7 Dec | Ch 14 |
| [S23](#s23--wwwsuper-power-training-simulatorwiki) | www.super-power-training-simulator.wiki | AI-drafted fan site | Unverified | "2 Dec" | not used |
| [S24](#s24--superpowertrainingsimulatorwikiwiki) | superpowertrainingsimulatorwiki.wiki | SEO filler site | Unverified | 4–7 Dec | not used |
| [S25](#s25--pro-game-guides-codes-page) | Pro Game Guides: codes page | Games-news site | 4 | 6 Dec | Ch 14 |
| [S26](#s26--destructoid-codes-page) | Destructoid: codes page | Games-news site | 4 | 6 Dec | research only |
| [S30](#s30--youtube-video-review-87-videos) | YouTube video review (87 videos, 33 channels) | Video | 2 (on-screen game text) / 4 (creator claims) | 25 Nov – 9 Dec | Ch 5, 6, 9–12, 14; T items, powers, quests, requirements, training |
| [S40](#s40--official-discord-server-spts) | Official Discord server "SPTS" | Official community (profile only) | 1 | server created 2018-10-04 | Ch 14 |
| [S41](#s41--developer-x-account-sathopian) | Developer's X account @sathopian | Official (developer) | 1 | newest visible post 2018-10-21 | research only |
| [S42](#s42--roblox-devforum) | Roblox DevForum | Developer forum | 1 (historical) | credits 2018-10-19 | research only |
| [S43](#s43--fandom-discussion-boards) | Fandom discussion boards | Player forum | 4 | threads ≤ 2025; comments to 25 Nov 2026 | Ch 14 |
| [S44](#s44--rowatcher) | RoWatcher player statistics | Third-party statistics | 3 | read 9 Dec | Ch 14 |
| [S45](#s45--discord-bot-list) | Discord Bot List entry "SPTS" | Third-party directory | 4 | listed 2023-05-16 | Ch 14 |
| [S46](#s46--earnaldo-codes-blog) | Earnaldo: codes blog post | Blog | 4 | 1 Dec | Ch 14 |
| [S47](#s47--update-124-announcement-supplied-copy) | Update 1.24 announcement (supplied copy) | Official announcement, copy | 1 (content) | supplied 10 Dec | Ch 8 |
| [S48](#s48--update-125-announcement-supplied-copy) | Update 1.25 announcement (supplied copy) | Official announcement, copy | 1 (content) | supplied 10 Dec | Ch 8 |

---

## Official and platform sources (Tier 1)

These are public, read-only Roblox web APIs. They need no login, and anyone can repeat the
reading by opening the URL. They describe the experience as Roblox stores it; they say nothing
about how the game plays.

### S01 — Roblox experience record

- **URL:** <https://www.roblox.com/games/2202352383/Super-Power-Training-Simulator> · API
  <https://games.roblox.com/v1/games?universeIds=767752328>
- **Type:** official platform data and store text · **Tier 1** · read 9 Dec 2026, 04:49, 05:31, 06:19, 14:15,
  18:47, 20:44 and 20:52, and 10 Dec 05:34, 05:44, 08:30, 14:16, 17:04 and 20:37, and 11 Dec 20:37 and 20:43
- **Information:** name "💥Super Power Training Simulator"; universe 767752328; owner group
  The State of Mind; created 2018-08-10; 30-player servers; private servers not allowed
  (`createVipServersAllowed: false`); 262,988,808 visits and 16,714 players at 05:31;
  1,387,064 favourites. The store description names the official AFK features ("Auto Train",
  "Auto Rejoin"). On 9 Dec the record showed the place **republished at 03:52, 05:09, 06:17,
  09:21, 15:18, 20:41 and 20:50 UTC**. It keeps only the latest publish, so any between two
  readings would not show. Patch 1.24 is dated 9 Dec in the wiki's update log [S10]; which of
  these publishes it was, no public source says. On 10 Dec it showed five more publishes,
  at **05:31, 05:35, 06:52, 13:14 and 16:17 UTC**; at 08:30 the wiki's update log still ended
  at 1.24, and at 14:16 it listed 1.25, dated 10 Dec. Which publish is 1.25, no public source
  says either. 13:14 is the only one seen between the 08:30 reading and the 14:16 one, and the
  wiki's 1.25 page edits followed at 13:51 UTC; that fits, but it is an inference (D), and a
  publish between two readings would not show. At 17:04 the update log still ended at 1.25, so
  the 16:17 publish has no patch notes so far. At 20:37 UTC on 10 Dec the record showed a publish
  at **20:06 UTC**, and the update log still ended at 1.25; the log's 1.26 entry, also dated
  10 Dec, was read on 11 Dec, and the wiki's Bloxy Trophy and FAQ pages were edited for it at
  20:46 UTC on 10 Dec. So 20:06 fits 1.26, but that is an inference (D). On 11 Dec at 20:37 the
  record showed the place **published again at 20:20 UTC** (11 Dec), with no newer patch notes.
- **Supports:** Ch 1 §1–2 (identity, figures), Ch 3 (AFK features), Ch 7 (server size), Ch 10,
  Ch 12 §5, Ch 14 (private servers, "is SPTS dead?", server size).

### S02 — Roblox Develop API: places in the universe

- **URL:** <https://develop.roblox.com/v1/universes/767752328/places>
- **Type:** official platform data · **Tier 1** · read 9 Dec 2026
- **Information:** the universe holds three places: 2202352383 (the new game, root place),
  117251918330975 "💥SPTS Classic", and 5399172760 "[Test] Place".
- **Supports:** Ch 1 §2, Ch 7 (Classic is a separate place reached by a button).

### S03 — Roblox asset details API

- **URL:** <https://economy.roblox.com/v2/assets/117251918330975/details> (Classic sub-place)
  and <https://economy.roblox.com/v2/assets/2202352383/details> (root place)
- **Type:** official platform data · **Tier 1** · read 9 Dec 2026, re-checked 05:31
- **Information:** the "💥SPTS Classic" sub-place was **created 2026-11-04 14:31** and last
  updated 2026-11-27; the root place dates from 2018-08-10. This dates the pre-launch build-out.
- **Supports:** research file `research/game-identification.md` §1–2, and through it the
  release timeline in Ch 1.

### S04 — Roblox Badges API

- **URL:** <https://badges.roblox.com/v1/universes/767752328/badges> ·
  <https://badges.roblox.com/v1/badges/568470027249151>
- **Type:** official platform data · **Tier 1** · read 9 Dec 2026, 04:49 and 05:31
- **Information:** four badges in the universe, one of them for the new game: **"Completed All
  Sath's Quests"** (ID 568470027249151, created 2026-11-06). It had **473 holders at 04:49** and
  **477 at 05:31**, so treat any holder count as a dated snapshot. Win rate 0.001 %.
- **Supports:** Ch 1 §4, Ch 4 (endgame), Ch 6 (Tier 30), Ch 11 §1, Ch 14, `tables/quests.md`.

### S05 — Roblox game-pass API

- **URL:** <https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=100>
  · single pass: <https://apis.roblox.com/game-passes/v1/game-passes/5145588/product-info>
- **Type:** official platform data and store text · **Tier 1** · read 9 Dec 2026
- **Information:** three passes on sale — **X2 Shard Drop** (1,599 R\$), **X2 Armor Drop Chance**
  (799 R\$), **Half Skill Cooldown** (799 R\$) — with their official descriptions. The first two
  were created 2026-11-05. No "Aura Selector" pass exists, although patch 1.14 names one.
- **Supports:** Ch 1, Ch 5 (cooldowns), Ch 8, Ch 9 (drop chances), Ch 10 §4.4, Ch 12 §9.2 and §12,
  Ch 14, `tables/items.md`, `tables/powers.md`.

### S06 — Roblox Groups and Users APIs

- **URL:** <https://groups.roblox.com/v1/groups/4347428> · <https://users.roblox.com/v1/users/107288341>
  · sister group <https://groups.roblox.com/v1/groups/15762035>
- **Type:** official platform data · **Tier 1** · read 9 Dec 2026
- **Information:** owner group **The State of Mind** (≈422,100 members), owned by **Sathopian**
  ("Sath", user 107288341). The sister group **SPTS Official** (≈71,300 members, also Sathopian's)
  owns the separate spin-off games, which this guide does not cover.
- **Also read 9 Dec 2026, about 14:25 UTC:** the user whom the wiki's macro page names as granting
  permission, **SirZellek1994**, holds the group's **🌟Admin** role (rank 100; the role's only
  member): <https://groups.roblox.com/v2/users/696224584/groups/roles>.
- **Supports:** Ch 1 §1–2, Ch 12 §13, Ch 14 ("Which SPTS is the real one?").

### S07 — Roblox Votes API

- **URL:** <https://games.roblox.com/v1/games/votes?universeIds=767752328>
- **Type:** official platform data · **Tier 1** · read 9 Dec 2026
- **Information:** 419,641 up-votes and 145,306 down-votes (74.3 % positive). The votes cover the
  experience's whole history, not only the new version.
- **Supports:** Ch 1 §1.

### S08 — Roblox developer-products API

- **URL:** <https://apis.roblox.com/developer-products/v2/universes/767752328/developerproducts?limit=50>
- **Type:** official platform data · **Tier 1** · read 9 Dec 2026
- **Information:** 73 products with names, prices and creation dates: the new token packs
  (24,000 to 3,600,000 Tokens, created 15 Nov), Starter Packs 1–3 (9 / 19 / 49 R\$, created 1 Dec),
  VIP products, "Exclusive Item Tier 1–5" (399–4,999 R\$, created 5 Nov), gift products for the
  three passes (6 Dec), and **"Demon Pact Contract"** (created 8 Dec, not for sale, purpose unknown).
- **Supports:** Ch 1 §2 (timeline), Ch 10 §4 (Robux shop), §8.2 and §13, Ch 12 §8, `tables/items.md`.

### S09 — Roblox events and public-server APIs

- **URL:** <https://apis.roblox.com/virtual-events/v1/universes/767752328/virtual-events> ·
  <https://games.roblox.com/v1/games/2202352383/servers/Public?limit=100>
- **Type:** official platform data; the server figures are this guide's own sampling ·
  **Tier 1** · read 9 Dec 2026, about 04:35
- **Information:** the only event is a **Halloween event (24 Oct – 15 Nov 2026)** from before the
  relaunch; its "active" flag is stale. In the 800 busiest public servers, 139 held exactly 20
  players and none held more than 24, although servers allow 30.
- **Supports:** Ch 1 §2, Ch 9 (no event bosses), Ch 14 (server size).

---

## The community wiki (Tier 3)

**superpowertrainingsimulator.wiki** is the fan wiki for the new game, launched with it on
25 Nov 2026. Its owner is **DeGamingLionNL**; helpers are listed at
<https://superpowertrainingsimulator.wiki/team>. It is the main source of gameplay values in
this guide, so it is rated carefully:

- **Why Tier 3:** each value is marked with its test status — tested by two people (a Wiki
  Tester and a Senior Wiki Tester), by one, or "Community info" sent in by players. This guide
  keeps that distinction: two testers → **C**, one → **P**, community info → **R**.
- **Why not Tier 2:** the wiki publishes results, not the recordings behind them, so the tests
  cannot be re-checked from the outside.
- **Pages adapted from the Classic wikis:** 32 of the 60 pages (59 before 9 Dec) say that parts were adapted from
  the two Classic-era Fandom wikis, then rewritten for the new game with numbers "checked in game
  where marked". A "Community info" value on such a page may be a Classic number that nobody has
  re-tested, which is one more reason this guide rates community info only **R**.
- **Snapshot:** all 59 pages, the update log and the calculator were saved as text on
  9 Dec 2026 in [`research/raw/superpowertrainingsimulator.wiki/`](../research/raw/superpowertrainingsimulator.wiki/README.md),
  and saved again with `tools/snapshot_wiki.py` the same day, at 14:29–14:31 UTC and, after
  patch 1.24, at 20:56–20:58 UTC (60 pages each time). On 10 Dec at 05:34–05:36 UTC every page
  was fetched again and the three edited overnight were saved: the page index, Armor and
  Presence Auras. After patch 1.25, at 14:26–14:28 UTC the same day, all 75 pages were fetched
  again and the eight edited that afternoon were saved: the page index, the update log, the
  calculator, Armor, Bloxy Trophy, FAQ, Reputation and Squads. The "updated" dates below are the wiki's own. Its clock runs on Central European Time, an hour
  ahead of UTC: a page fetched at 14:30 UTC said it was last updated at 15:29 (D).
- **Licence:** CC BY-SA 4.0. This guide adapts its content under the same licence
  (see [Licence and attribution](#licence-and-attribution)).

### S10 — Wiki: Game Updates (patch notes)

- **URL:** <https://superpowertrainingsimulator.wiki/updates>
- **Type:** community mirror of the developers' patch notes · **Tier 3** (the content is
  first-party, labelled **T1** in the chapters) · entries dated 25 Nov – 10 Dec 2026; re-checked
  9 Dec 05:31, 14:15 and 18:47 (ending at 1.23), then 20:40, 20:49 and 20:57 (ending at 1.24;
  the 1.24 entry's warp and tag rules were revised between the 20:49 and 20:57 readings),
  10 Dec 05:34, 05:44 and 08:30 (still ending at 1.24), 10 Dec 14:16 and 14:26 (ending at
  1.25), 17:04 and 20:37 (still ending at 1.25), and 11 Dec 20:37 and 20:43 (ending at 1.26)
- **Information:** launch notes and patches 1.01–1.26 with dates; see the patch tables for
  [1.01–1.23](#changes-to-documented-mechanics-game-patches-101123),
  [1.24](#changes-to-documented-mechanics-game-patch-124) and
  [1.25](#changes-to-documented-mechanics-game-patch-125) and
  [1.26](#changes-to-documented-mechanics-game-patch-126) below. The 1.25 entry calls itself
  "a quick hot-patch update".
- **Checked against:** copies of the whole 1.24 and 1.25 announcements [S47, S48], which match
  the revised 1.24 entry and the 1.25 entry sentence for sentence.
- **Supports:** almost every chapter (133 tags), above all Ch 1, Ch 3, Ch 12 and Ch 14.

### S11 — Wiki: Stats pages

- **URL:** <https://superpowertrainingsimulator.wiki/wiki/stats> and `/wiki/fist-strength`,
  `/wiki/body-toughness`, `/wiki/movement-speed`, `/wiki/jump-force`, `/wiki/psychic-power`
- **Type:** community wiki · **Tier 3** · updated 4 Dec (Stats, FS), 7 Dec (BT, PP), 8 Dec (MS, JF)
- **Information:** what each stat does, tick times measured from screen recordings, combat rules
  (the 10× rules), skill levels, aura tiers.
- **Supports:** Ch 1 §8, Ch 2 (all stat profiles), Ch 3, Ch 4, Ch 8, Ch 12, Ch 14,
  `tables/stats.md`, `tables/training.md`.

### S12 — Wiki: Training-area pages

- **URL:** <https://superpowertrainingsimulator.wiki/wiki/training-areas> and
  `/wiki/fist-strength-training-areas`, `/wiki/body-toughness-training-areas`,
  `/wiki/psychic-power-training-areas`, `/wiki/movement-speed-areas`, `/wiki/jump-force-areas`,
  `/wiki/weights`, `/wiki/dumbbells-and-chains`, `/wiki/floating-zen-temple`,
  `/wiki/devils-secret-training-area`
- **Type:** community wiki · **Tier 3** · updated 28 Nov (Zen Temple, Devil's Secret) to 9 Dec
  (Dumbbells and Chains: the chain table "measured in the Ice Bath", a new AFK test and, in the
  evening, the 1.24 rule for wearing chains; on 11 Dec at 13:35 CET, Chain IV's x5T marked
  Confirmed)
- **Information:** every training spot, its requirement and multiplier; the 1/20 rule; leg
  weights; dumbbells and chains and their requirement grid.
- **Supports:** Ch 2, Ch 3 (87 tags in all), Ch 4, Ch 7, Ch 12, `tables/training.md`,
  `tables/requirements.md`, `tables/locations.md`.

### S13 — Wiki: Multipliers and Tokens

- **URL:** <https://superpowertrainingsimulator.wiki/wiki/multipliers> ·
  <https://superpowertrainingsimulator.wiki/wiki/tokens>
- **Type:** community wiki · **Tier 3** · updated 8 Dec (Multipliers), 6 Dec (Tokens)
- **Information:** the gain formula; token-multiplier prices; the 500 Tokens per minute
  passive income; bonus % from presence auras, Hunt Index and Collection.
- **Supports:** Ch 1 §10–11, Ch 2, Ch 3, Ch 4, Ch 10, Ch 12 (the model in §1–4), Ch 13,
  `tables/requirements.md` (token prices), `tables/stats.md`, `tables/training.md`.

### S14 — Wiki: Skills pages

- **URL:** <https://superpowertrainingsimulator.wiki/wiki/skills> and the 15 skill pages:
  `/wiki/punch`, `/wiki/walk-run`, `/wiki/water-run`, `/wiki/teleport`, `/wiki/fly`,
  `/wiki/invisibility`, `/wiki/energy-sphere-punch`, `/wiki/damage-reflection`,
  `/wiki/bullet-punch`, `/wiki/soul-attack`, `/wiki/conceal-reveal-aura`, `/wiki/dash`,
  `/wiki/hammer-strike`, `/wiki/sword-array`, `/wiki/killing-intent`
- **Type:** community wiki · **Tier 3** · updated 29 Nov – 9 Dec (on 9 Dec: Sword Array's 100× rule
  corrected, Fly steering added, and Invisibility's 1.24 changes)
- **Information:** unlock tier, stat condition, keys, levels and behaviour of every skill.
- **Supports:** Ch 5 (main source), Ch 2, Ch 4, Ch 6–8, Ch 10–12, Ch 14, `tables/powers.md`.

### S15 — Wiki: Quest pages

- **URL:** <https://superpowertrainingsimulator.wiki/wiki/quests> and `/wiki/main-quests`,
  `/wiki/daily-quests`, `/wiki/weekly-quests`, `/wiki/special-quests`
- **Type:** community wiki · **Tier 3** · updated 27 Nov (Special) to 7 Dec (Main Quests)
- **Information:** all 60 main quests in 30 tiers with tasks and rewards; daily and weekly
  quests; the fact that no special quests exist yet.
- **Supports:** Ch 4, Ch 6 (main source), Ch 1, Ch 5, Ch 10, Ch 12 §8, `tables/quests.md`,
  `tables/requirements.md`, `tables/powers.md`.

### S16 — Wiki: Progression pages

- **URL:** `/wiki/ranks`, `/wiki/reputation`, `/wiki/auras`, `/wiki/presence-auras`,
  `/wiki/wings`, `/wiki/armor`, `/wiki/squads`, `/wiki/bloxy-trophy`, all on
  <https://superpowertrainingsimulator.wiki>
- **Type:** community wiki · **Tier 3** · updated 6–10 Dec (on 9 Dec: Reputation's 60 s cooldown and
  name colours; in the evening, for 1.24, the Defeat Log and revenge on Reputation, skin slots on
  Armor, Allies & Enemies on Squads, and the Menu > Info light on Ranks; on 10 Dec at 14:51 CET,
  for 1.25, the revenge rule on Reputation, the 10 / 20 limits on Squads, Overlord's +910 % on
  Armor, and "OG" and "Classic" on Bloxy Trophy; at 21:46 CET, for 1.26, OG "in 2020 or
  earlier" and the plate's year on Bloxy Trophy; on 11 Dec at 13:35 CET, the tier 9 looks of
  the MS and JF auras)
- **Information:** the 22 ranks and their alive-time rule; reputation titles, the Defeat Log and
  revenge; aura tiers; presence auras and their bonuses; wings; gang armor, the Hunt Index and
  skin slots; squads, their allies and enemies; Bloxy Trophy.
- **Supports:** Ch 10 (main source for items), Ch 11, Ch 1, Ch 2, Ch 4–6, Ch 8, Ch 9, Ch 12,
  Ch 14, `tables/items.md`, `tables/requirements.md`, `tables/stats.md`, `tables/quests.md`.

### S17 — Wiki: NPC and gang pages

- **URL:** `/wiki/gangs`, `/wiki/sath`, `/wiki/shard-collector`, `/wiki/shop-keeper`, all on
  <https://superpowertrainingsimulator.wiki>
- **Type:** community wiki · **Tier 3** · updated 30 Nov (Sath) to 7 Dec (Gangs, Shard Collector)
- **Information:** the ten gangs, their power, Shard and armor drops; the quest-giver Sath; the
  Shard Collector and the Shop Keeper.
- **Supports:** Ch 9 (main source), Ch 6, Ch 2, Ch 4, Ch 7, Ch 8, Ch 10, Ch 12–14,
  `tables/items.md`, `tables/locations.md`, `tables/quests.md`, `tables/requirements.md`.

### S18 — Wiki: Robux Shop

- **URL:** <https://superpowertrainingsimulator.wiki/wiki/robux-shop>
- **Type:** community wiki · **Tier 3** · updated 6 Dec
- **Information:** token packs, VIP, game passes and Exclusive Shop prices as seen in game.
- **Supports:** Ch 10 §4 and §13, Ch 6, Ch 12 §8 and §12, Ch 14, `tables/items.md`.

### S19 — Wiki: Guides

- **URL:** `/wiki/faq`, `/wiki/places`, `/wiki/glossary`, `/wiki/beginners-guide`,
  `/wiki/number-abbreviations`, `/wiki/statuses`, `/wiki/main-page`, `/wiki/spts-npc-macro`
  (from 9 Dec) and the calculator `/tools/calculator`, all on <https://superpowertrainingsimulator.wiki>
- **Type:** community wiki · **Tier 3** · updated 27 Nov (Main Page) to 10 Dec (FAQ, at 14:51 CET,
  for 1.25, and at 21:46 CET, for 1.26); on 9 Dec the SPTS NPC Macro page, with a second version of the macro the same day.
  By 14:26 UTC on 10 Dec the calculator had a "Quick mode" that takes the gain per tick shown in
  game
- **Information:** answers to common questions, the list of places, terms, number suffixes; since
  9 Dec, a page for a third-party macro (the guide's view is in Ch 12 §13; the download is not
  linked).
- **Supports:** Ch 1, Ch 7 (places), Ch 13 (glossary), Ch 14 (FAQ), Ch 2–4, Ch 6, Ch 8,
  Ch 10–12, `tables/locations.md`, `tables/stats.md`, `tables/training.md`.

---

## Independent fan sites

Five other sites cover the new game. Each was crawled politely after reading its robots.txt:
about one request per second, TLS on, nothing executed. The full audit is in
[`research/sources-fansites.md`](../research/sources-fansites.md).

### S20 — superpowertrainingsimulator.com

- **URL:** <https://superpowertrainingsimulator.com> (new-game pages under `/wiki/new/`, for
  example <https://superpowertrainingsimulator.com/wiki/new/tokens>)
- **Type:** one player's fan site ("SPTS Tools"), run by Paulo Ribas · **Tier 3** for rows
  marked "Checked in game", **Tier 4** for rows marked "Community", **Unverified** for anything
  recalled from Classic · "Last checked in game: December 2026"; content reflects about 6–7 Dec
- **Information:** the only independent first-hand measurements found: one-punch dumbbell and
  chain tests, a worked Bonus Detail example, wing tier odds, the "VIP does not change" passive
  income check, a Hunt Index set name. Some Classic values leak into its new-game pages (light
  leg-weight requirements, some aura descriptions); these are not used.
- **Supports:** corroboration across Ch 2, 3, 5, 7–12, 14 and five tables; sole source for the
  wing tier odds (Ch 10, open question A5) and the JF-tick conflict (B8).

### S21 — spts.run

- **URL:** <https://spts.run> · <https://spts.run/map/> · <https://spts.run/updates/> ·
  <https://spts.run/calculator/>
- **Type:** anonymous fan guide built from public sources · **Tier 4** · pages last checked
  7 Dec 2026 (codes page 9 Dec)
- **Information:** a derivative mirror of the wiki with dated source lists, useful for pointers
  to videos and a few map landmarks (the door of the Devil's Secret Training Area). Two of its
  claims are wrong or disputed: "no Discord invite for the main game" (wrong, see S40) and
  "500 Tokens a minute … doubled by VIP" (disputed by S20; open question A1).
- **Supports:** Ch 7 (map landmark), Ch 10, Ch 14, `tables/locations.md`.

### S22 — superpowertrainingsimulator.org

- **URL:** <https://superpowertrainingsimulator.org> · e.g.
  <https://superpowertrainingsimulator.org/versions/classic/>
- **Type:** anonymous fan guide; it says software helps it summarise sources · **Tier 4** for
  its Roblox API transcriptions, **Unverified** for gameplay values · dated 6–7 Dec 2026
- **Information:** game-pass dates that match the Roblox API; gameplay pages that mix Classic
  values (weights, ranks, the Grim Reaper) with new ones. No gameplay number is taken from it.
- **Supports:** Ch 14 (Classic save question).

### S23 — www.super-power-training-simulator.wiki

- **URL:** <https://www.super-power-training-simulator.wiki/community/super-power-training-simulator-update>
- **Type:** AI-drafted SEO site (its copyright page is an unfilled template) · **Unverified** ·
  every page "Updated 2026-12-02"
- **Information:** paraphrases the wiki's quest table with omissions; presents the pre-relaunch
  Halloween event as current; gives a Classic tick time. Nothing unique and reliable.
- **Supports:** nothing; listed so readers know it was checked.

### S24 — superpowertrainingsimulatorwiki.wiki

- **URL:** <https://superpowertrainingsimulatorwiki.wiki>
- **Type:** AI and SEO filler site · **Unverified** · sitemap dates 4 and 7 Dec 2026
- **Information:** no game numbers; it wrongly says the listing has no separate Classic place
  (S02 shows one) and invents a "Codes button".
- **Supports:** nothing.

---

## News and codes pages

### S25 — Pro Game Guides codes page

- **URL:** <https://progameguides.com/roblox/super-power-training-simulator-codes/>
- **Type:** commercial games-news site · **Tier 4** · updated 6 Dec 2026 · known from a search
  snippet only (the page returned HTTP 403)
- **Information:** "no active … codes as of December 6, 2026, and no confirmed code redemption
  system". Its older SPTS guides (training areas, tokens) are Classic-era and not used.
- **Supports:** Ch 14 (codes question).

### S26 — Destructoid codes page

- **URL:** <https://www.destructoid.com/super-power-training-simulator-codes/>
- **Type:** commercial games-news site · **Tier 4** · updated 6 Dec 2026 · search snippet only
  (HTTP 403)
- **Information:** no active or expired codes, no redemption system. Its guess that a code box
  would sit "in the settings menu" is speculation.
- **Supports:** corroborates S25 for Ch 14.

### S46 — Earnaldo codes blog

- **URL:** <https://earnaldo.com/blog/super-power-training-simulator-codes>
- **Type:** blog on a Robux-reward site · **Tier 4** · updated 1 Dec 2026
- **Information:** no codes exist; it removed ten fake codes circulating online. It still calls
  place 2202352383 "SPTS Classic", which was true only before the relaunch.
- **Supports:** Ch 14 (codes; "Is SPTS dead or abandoned?").

---

## Developer channels, community boards and statistics

### S40 — Official Discord server "SPTS"

- **URL:** invite <https://discord.gg/spts> · invite API
  <https://discord.com/api/v9/invites/spts?with_counts=true> · discovery page
  <https://discord.com/servers/spts-497299961688621056>
- **Type:** official community server (public profile only) · **Tier 1** for its identity ·
  server created 2018-10-04; read 9 Dec 2026, 04:30–04:49
- **Information:** server "SPTS", guild 497299961688621056, described as *"The official Roblox
  community discord server for Super Power Training Simulator! Made by Sath!"*; about 43,000
  members and 6,100–6,450 online. **Channels were not read**: they need membership.
- **Supports:** Ch 14 (the official Discord; missing purchases); it settles conflict F6.

### S41 — Developer X account @sathopian

- **URL:** <https://x.com/sathopian>
- **Type:** the developer's own account · **Tier 1** · profile read 9 Dec 2026; newest post
  visible without login dated 2018-10-21
- **Information:** 89 posts, about 3,000 followers; bio "a beginner game developer from
  Thailand." No post about the 2026 rebuild is visible without logging in.
- **Supports:** research only (developer identity); recorded as access gap G4.

### S42 — Roblox DevForum

- **URL:** search <https://devforum.roblox.com/search?q=%22super%20power%20training%20simulator%22%20order%3Alatest>
  · credits thread <https://devforum.roblox.com/t/super-power-training-simulator-credits/190692>
- **Type:** developer forum · **Tier 1 (historical)** · credits posted 2018-10-19; newest SPTS
  mention 2024-03-26
- **Information:** the 2018 credits name Sathopian (owner, game director, scripter) and
  RuizuKun_Dev (co-owner, scripter, UX). Nothing about the 2026 rebuild, so its credits are
  unknown.
- **Supports:** research only.

### S43 — Fandom discussion boards

- **URL:** <https://roblox-super-power-training-simulator.fandom.com/f> ·
  <https://spts.fandom.com/f> · thread "Why is the game classic now?"
  <https://roblox-super-power-training-simulator.fandom.com/f/p/4400000000000044909>
- **Type:** player forums (Classic-era wikis) · **Tier 4** · threads up to 2023-07-16 and
  2025-02-09; comments up to 25 Nov 2026
- **Information:** real player questions used in the FAQ (marked 💬 there); the August 2022
  rename of the old game to "SPTS Classic". No discussion of the new game's mechanics.
- **Supports:** Ch 14 (question wording only, never values).

### S44 — RoWatcher

- **URL:** <https://rowatcher.com/games/767752328/super-power-training-simulator/dying>
- **Type:** third-party statistics tracker · **Tier 3** · read 9 Dec 2026
- **Information:** 17K players online; 7-day average 14K; 30-day average 4K (+897 %); peak 21K on
  8 Dec 2026 (within its 248 days of tracking). Its current figure agrees with S01.
- **Supports:** Ch 14 ("Is SPTS dead or abandoned?"), Ch 1 figures through `research/game-identification.md`.

### S45 — Discord Bot List

- **URL:** <https://discordbotlist.com/servers/spts>
- **Type:** third-party server directory · **Tier 4** · listed 2023-05-16; read 9 Dec 2026
- **Information:** member history 41,200 (7 Dec) → 42,062 (8 Dec) → 42,933 (9 Dec), in line with
  S40. Its line that the server is "hosted by OP Games Corporation and Sath" is not verified and
  not used.
- **Supports:** Ch 14 ("Which SPTS is the real one?": Discord growth since the relaunch).

### S47 — Update 1.24 announcement (supplied copy)

- **URL:** none. The text was supplied to the guide in two parts on 10 Dec 2026 and is kept in
  `research/raw/supplied/update-1.24-announcement.txt`. Its markup (a role mention, bold and
  italic text, emoji headings) is a Discord message's, but the guide could not open the post
  itself (S40: the channels need membership), so where and when it was posted is not confirmed.
- **Type:** copy of the developers' announcement · **Tier 1** as content, like the patch notes
  that S10 mirrors
- **Information:** the whole announcement of patch 1.24: the introduction; the Defeat Log, Skin
  slots, Squad Allies & Enemies, Top Squads and "Fixes and small things" sections; and a closing
  thank-you. Compared word by word, leaving out S10's links to its own pages, it matches S10's
  revised 1.24 entry except for one word ("never costs you your reputation"; S10: "never costs
  you reputation") and the thank-you line, which S10 leaves out. The warp and tag rules are in
  their revised form.
- **Supports:** Ch 8 §10.1 (the warp and tag rules it follows are the announcement's), and every
  1.24 change the guide takes from S10.

### S48 — Update 1.25 announcement (supplied copy)

- **URL:** none. The text was supplied to the guide on 10 Dec 2026, after the 1.25 notes had
  been taken from S10, and is kept in `research/raw/supplied/update-1.25-announcement.txt`. Like
  S47 it carries a Discord message's markup, and the guide could not open the post itself (S40),
  so where and when it was posted is not confirmed.
- **Type:** copy of the developers' announcement · **Tier 1** as content, like the patch notes
  that S10 mirrors
- **Information:** the whole announcement of patch 1.25, "A reputation fix, a quick hot-patch
  update": the Reputation & Revenge, New on your screen, Combat & items, SPTS Classic players,
  Fixes and "Fixes & small changes" sections, and a closing thank-you. Leaving out markup and
  S10's links to its own pages, it matches S10's 1.25 entry line for line. It puts a space before
  "%" ("20 %"; S10: "20%"); S10 adds a date line and leaves out the thank-you. Like S10, it
  doesn't name the two old damage settings, give Overlord's new piece values or say where the
  world's edge runs.
- **Supports:** Ch 8 §10.1 (the 1.25 revenge rule), and every 1.25 change the guide takes from
  S10.

---

## Video sources

### S30 — YouTube video review (87 videos)

- **URL:** every video's address, date, views and length is listed in
  [`research/sources-video.md`](../research/sources-video.md) §2; the videos this guide cites
  are in the table below. Chapters cite them as **S30 #n**, where *n* is the number in that list.
- **Type:** gameplay videos (65), Shorts (11) and stream recordings (8), plus 3 announced streams,
  from 33 channels, uploaded 25 Nov – 9 Dec 2026, in English, Portuguese, Turkish and Russian.
- **Tier:** **Tier 2** for in-game text that is legible in a frame (quest panels, signs, shop
  windows, tips) — a direct recording of the game; **Tier 4** for what creators claim in titles,
  thumbnails and descriptions.
- **Date:** compiled 9 Dec 2026; listings and view counts read 04:30–05:00 UTC.
- **Method and limits:** YouTube refused automated access to watch pages (HTTP 429) and captions
  could not be fetched, so **nothing spoken in a video was checked**. The evidence is each video's
  description, title and custom thumbnail, plus the **three stills YouTube takes automatically
  from inside every video**. Three stills cannot show everything, so a feature missing from them
  proves nothing. The author of this guide re-checked the stills behind every new fact used in
  the chapters (eight videos) and found them as reported. TikTok search returned only hashtag
  pages, so TikTok is not covered.
- **Supports:** Ch 5, 6, 9, 10, 11, 12, 14; `tables/items.md`, `tables/powers.md`,
  `tables/quests.md`, `tables/requirements.md`, `tables/training.md`.

**What the videos added**

| Finding | Evidence | Effect on the guide |
|---|---|---|
| Main Quest **Tier 1 pays 10 tokens per task** | Quest panel in a v1.18 video | Totals corrected to 6,056,590 (VIP 12,113,180); Ch 6, `tables/quests.md` |
| **Sword Array is on J** and works on monsters | The game's unlock tip (v1.22) | Ch 5, Ch 14, `tables/powers.md`; open question B13 partly answered |
| **Starter Packs unlock in order**; Pack 2 lists the VIP perks | Shop window "Step 2 of 3", "Unlocks after Pack 2" (v1.18) | Upgraded from R to C; Ch 10 §4.3, `tables/items.md` |
| **Frost Feather wing Tier 2** +160 % (tiers I and IV match the wiki; tier III is cut off) | Collection tooltip in a recording uploaded 3 Dec | T2 for that family upgraded to C; T3 stays R; open question A6 partly answered |
| The three removed 2.5K weeklies were **1B FS, 500M BT, 100M PP** | Weekly panel (v1.17) | Ch 6 §6 |
| Rank B asked **10 min** alive in v1.17 (wiki: 30 min) | "Next Rank Req." box | Flagged as a conflict; new open question E9 |
| "OG Elite" and "OG Veteran" titles; ranks shown as "&lt;letter&gt; - Class" | Name tags and rank cards | Ch 11 §2 and §6 |

**What the videos confirmed** (no change needed): Ice Bath "Require: 100+ Body Toughness",
Red God Star "10T+ Fist Strength", Life Tree "1Sx+ Psychic Power"; chain minimums 25T, 20.77Qi
and 55.06Qi and the Ice Bath chain selector; quest panels for Tiers 4, 15, 22 (partly), 24, 28 and 30 and
daily Tier 1; Mystery Merchant odds of packs 1, 2 and 6 and prices of packs 1, 2, 5 and 6; Shard
drops ("Shard x40" from Scarface; "Shard x700" and an auto-dismantled "Shard x1400" from Primal
with the X2 Shard Drop pass); the Safe Zone banner "Step outside to earn tokens" and a token
counter moving in steps of 500; Sath's "x2 → x4, x4 → x8 … and so on" and a 50M-token price for
the x524,288 multiplier. **No video contradicts** any training-area value in this guide; no
sampled frame shows an area's multiplier itself.

**Not used:** aura or place names that appear only in creators' titles or descriptions
("Toxic Gas", "Snowballs", "Sky Orbs"); a thumbnail pricing the X2 Shard Drop pass at 1,280 R\$
(the Roblox listing says 1,599 R\$, S05); and the macro or auto-clicker farming some videos show,
which is recorded only as unauthorized automation in
[Ch 12 §13](12-advanced-strategies.md#13-bugs-exploits-and-unintended-behaviour).

**Videos cited in this guide**

| # | Uploaded (UTC) | Channel | Title | Length | Used for | URL |
|---|---|---|---|---|---|---|
| 4 | 2026-11-27 | Matridox RBLX | First Time Playing the NEW Super Power Training Simulator!! | 25:39 | Ice Bath sign; Invisibility on T; "E-Class Rank Emblem" | <https://www.youtube.com/watch?v=G7y3ju2s8Ic> |
| 7 | 2026-11-29 | Drello | The greatest Roblox game of all time has just been revived... | 6:46 | Token multiplier x4,096 → x8,192; the most-viewed relaunch video (324,639 views on 9 Dec) | <https://www.youtube.com/watch?v=xIZ9f6APlpE> |
| 8 | 2026-11-29 | Godenot | LANÇOU O NOVO SUPER POWER TRAINING SIMULATOR! | 23:46 | Sath's doubling rule for multipliers | <https://www.youtube.com/watch?v=hRuq0PrMJPk> |
| 20 | 2026-12-02 | JARLISBLOX | SUPER POWER TRAINING SIMULATOR VOLTOU | 13:35 | Rank B box (v1.17) | <https://www.youtube.com/watch?v=oLxt2kwRx0s> |
| 23 | ≈2026-12-02 | ItzVexo | Super Power Training Simulator Has REVIVED... | 8:02 | Tier 1 reward 10; Starter Pack window (v1.18) | <https://www.youtube.com/watch?v=1sBa1ahf2Q8> |
| 24 | 2026-12-03 | Olone | O SPTS TA VOLTANDO COM TUDO NO ROBLOX!! (Short) | Short | "Shard x40" from Scarface | <https://www.youtube.com/watch?v=2s23JGgbBqY> |
| 26 | 2026-12-03 | Gamingwithgriff | #1 on The Leaderboard in Super Power Training Simulator | 23:13 | Old weekly quests; Tier 15 panel; OG Elite | <https://www.youtube.com/watch?v=4R_-g63xDUk> |
| 27 | 2026-12-03 | GAMERJIMMY30 | Super Power Training Simulator ULTIMATE GUIDE! | 3:51 | Collection tooltip (wing tiers) | <https://www.youtube.com/watch?v=KeRdbmOIzHE> |
| 31 | 2026-12-04 | Olone | COMPREI A GAMEPASS DE 2X SHARDS NO SPTS! | 6:18 | Primal drops with the X2 Shard Drop pass | <https://www.youtube.com/watch?v=RZMZujb8cyU> |
| 44 | 2026-12-05 | Sushiwi | I Became SUPER OP Grinding HOURS In Roblox Super Power Training Simulator... | 10:52 | Mystery Merchant packs 1–2 | <https://www.youtube.com/watch?v=-o68jnhntN4> |
| 45 | 2026-12-05 | REFLEX9 | Grind the new roblox Super power training simulator (stream) | 1:18:03 | Chain II minimum 20.77Qi; Tier 26–27 panels | <https://www.youtube.com/watch?v=IUWebmosEWc> |
| 50 | 2026-12-05 | REFLEX9 | Grind the new roblox Super power training simulator (stream) | 2:11:34 | Chain II minimum 55.06Qi | <https://www.youtube.com/watch?v=d0Q4GCl7v6o> |
| 64 | 2026-12-07 | Drello | The BEST way to AFK GRIND SHARDS in SPTS | 7:05 | Shows macro farming (recorded as unauthorized automation only) | <https://www.youtube.com/watch?v=xRbcrABhYk4> |
| 68 | 2026-12-07 | The J | super power training simulator (stream) | 1:34:07 | Ice Bath chain selector; Tier 22–23 panels (v1.21) | <https://www.youtube.com/watch?v=GRqyXWSLiFw> |
| 70 | 2026-12-07 | AuroTricks | I Spent 50 MILLION Tokens in SPTS | 5:13 | "500K multi" for 50M tokens | <https://www.youtube.com/watch?v=mFrMYo4-Cqk> |
| 72 | 2026-12-07 | SirUsefull | How to get the MOST Shards in Roblox SPTS | 6:02 | Shows macro farming (recorded as unauthorized automation only) | <https://www.youtube.com/watch?v=ASG2m1RALow> |
| 74 | 2026-12-08 | JARLISBLOX | FARMEI SHARDS POR 10 HORAS NO SUPER POWER TRAINING SIMULATOR! | 3:49 | Mystery Merchant packs 5–7 | <https://www.youtube.com/watch?v=J7TSPZ-7F9Y> |
| 76 | 2026-12-08 | Olone | 5 MOTIVOS POR QUE OS SERVIDORES VIPS PRECISAM VOLTAR PRO SPTS!!! | 3:23 | Private servers still unavailable on 8 Dec | <https://www.youtube.com/watch?v=kjnylOE8Al4> |
| 78 | 2026-12-08 | The J | super power training simulator (stream) | 7:40 | Ice Bath Chain I minimum 25T | <https://www.youtube.com/watch?v=iWwbBU-UR4s> |
| 84 | 2026-12-08 | Sushiwi | I Spent DAYS Reaching QUINTILLION POWER In Roblox Super Power Training Simulator... | 9:18 | Sword Array tip (v1.22); OG Veteran | <https://www.youtube.com/watch?v=uG-TpU1wr_A> |

The other 67 videos, and the candidates rejected as Classic, pre-relaunch, spin-off or
script advertising, are listed with reasons in `research/sources-video.md` §2–3.

---

## Sources checked and excluded

| Source | Why it is excluded |
|---|---|
| Script and exploit sites (listings seen in search results only) | Not opened and not linked. The guide never recommends scripts or automation; see Ch 12 §13. |
| The macro download on the wiki's `/wiki/spts-npc-macro` page | The page was read; the program was not downloaded, run or linked. See Ch 12 §13. |
| Classic Fandom wiki *content pages* | Document SPTS Classic. Used only as background for what changed, never for values. |
| Beebom (Oct 2025), Gamerant (Nov 2024) | Cover "SPTS: Return of the Reaper", a different game. |
| laughora.pages.dev | Scraper copy of a Classic training-areas page. |
| namu.moe article | Classic-era article. |
| "Super Power Training Simulator 2" (place 5457216123) | Unrelated copycat game. |
| Spin-off games and their Discords (SPTS: Justice, Equilibrium, Legends, Origin, Endless, RNG, Reborn and others) | Separate games; see Ch 1 §2. |
| Try Hard Guides | Nothing found. |

---

## How independent are the sources?

Counting the same claim twice because two sites repeat it would inflate confidence. The
research found:

| Relationship | Consequence for this guide |
|---|---|
| spts.run (S21) and S23 copy the wiki (S11–S19) | They never count as a second confirmation of a wiki value. |
| superpowertrainingsimulator.org (S22) and S23 share wording (Halloween text, quest omissions) | They count as one source, and neither is used for values. |
| superpowertrainingsimulator.com (S20) is the only site showing its own measurements | Where S20's "Checked in game" row agrees with a wiki row, the value is well supported. |
| S20 and the wiki share some community data (chain requirements agree to 3–4 significant figures; reputation and pack tables are identical) | Where both rest on "Community" rows, they count as **one** source. |
| The wiki's patch notes (S10) mirror the developers' own notes | Treated as first-party content reached through a mirror; the original posts sit in the Discord, which could not be read. Copies of the whole 1.24 and 1.25 announcements, supplied on 10 Dec (S47, S48), match S10's entries sentence for sentence. |

---

## Limitations of this research

Read this before relying on any number in the guide.

1. **No in-game testing by the author.** The author of this guide had no Roblox client access
   and did **not** play-test anything. Every gameplay value comes from the sources above,
   labelled with its confidence. Where a value is untested or disputed,
   [`research/unresolved-questions.md`](../research/unresolved-questions.md) gives a test any
   player can run.
2. **One community carries most gameplay values.** Most numbers trace back to the wiki team
   (S10–S19). The only partly independent check is S20. A shared mistake in both would pass
   unnoticed.
3. **The official Discord could not be read.** Patch announcements, bug reports and developer
   answers live in channels that need membership (gap G2). The patch notes used here are the
   wiki's mirror. Copies of the 1.24 and 1.25 announcements, supplied on 10 Dec (S47, S48),
   match it; the guide still could not open those posts or anything else in the Discord.
4. **Reddit was unreachable** (HTTP 403 from the research network) and is not indexed by the
   search tool used (gap G1). Player discussions there are not reflected.
5. **Login walls.** The developer's X timeline after 2018 (G4), Roblox group forums and social
   links (G3), and the developer's DevForum profile could not be read without logging in.
6. **Two news sites blocked automated access** (Pro Game Guides, Destructoid; HTTP 403). Only
   their search snippets were used, and only for the "no codes" question.
7. **Videos could not be played.** YouTube refused automated access and captions were
   unavailable, so only titles, descriptions, thumbnails and the three automatic stills of each
   video were examined. Anything only *said* in a video is not reflected. See
   [Video sources](#video-sources).
8. **The game changes quickly.** 27 releases in 16 days (launch plus 1.01–1.26). On 9 Dec 2026
   alone the Roblox record showed seven publishes, from 03:52 to 20:50 UTC; the wiki dates 1.24
   to that day without saying which publish it was. Five more followed on 10 Dec, at 05:31,
   05:35, 06:52, 13:14 and 16:17 UTC; patch 1.25, a "quick hot-patch", is dated that day, again
   without saying which publish it was, and the 16:17 publish had no patch notes by 17:04 UTC.
   Anything after 1.25 is not covered: if the 16:17 publish changed anything, the guide doesn't
   cover it.
   `tools/check_updates.py` says when a new patch appears; [MAINTENANCE.md](../MAINTENANCE.md)
   says how to update the guide.
9. **Snapshot numbers drift.** Player counts, visits, badge holders and Discord members are
   dated readings; the badge count rose from 473 to 477 within an hour of research.
10. **Calculated values carry assumptions.** Derived numbers (label **D**) assume continuous
    ticks with no downtime, the tick times stated in Ch 3, and the passive income of
    500 Tokens per minute outside the Safe Zone. Each one shows its formula; the arithmetic is
    reproducible with [`tools/strategy_math.py`](../tools/strategy_math.py).
11. **Free-to-play pacing is extrapolated.** Time-to-goal estimates are calculations, not
    observed play times.
12. **Classic contamination risk.** Some secondary sources mix in Classic values. Every value
    found only in a source that also carries Classic material is labelled **U** or left out.

---

## Changelog

### Version 1.4 — 11 December 2026

| Field | Value |
|---|---|
| Guide version | **1.4** |
| Last research date | **11 December 2026**: the Roblox record, the wiki's update log and its page list re-read at 20:37 UTC, every wiki page at 20:37–20:39 UTC and again at 20:43–20:45 UTC (the snapshot), and the record and the update log once more at 20:43 UTC |
| Game version documented | **1.26** (10 Dec 2026), "OG fix, smarter monster guide and fixes". The Roblox record showed a publish at 20:06 UTC on 10 Dec, read at 20:37 UTC, when the update log still ended at 1.25; which publish is 1.26, no public source says. The place was published again at 20:20 UTC on 11 Dec, with no newer patch notes by 20:43 UTC |
| Scope | Unchanged |

#### Changes to documented mechanics (game patch 1.26)

From the patch notes mirrored by the wiki [S10]; the wiki's Bloxy Trophy and FAQ pages were
edited for it at 21:46 CET on 10 Dec [S16, S19]. No copy of the announcement was supplied this
time, so the mirror is the only source for the notes.

| Version | Date | Changes that affect play | Covered in |
|---|---|---|---|
| **1.26** | 10 Dec | **OG:** now means started SPTS Classic **in 2020 or earlier** (1.25 said before 2020); everyone keeps their trophy, and only the word and the year on the plate change. Fixed: after 1.25 some players who started Classic in 2018 or 2019 showed as "Classic" with the wrong year; the game counts from the real start date, and very old Classic saves are read correctly. The change comes on the next join; the plate updates after a respawn. **Monster guide:** also points to an area whose monsters one hit defeats, with your punch, Sphere Punch, Hammer Strike, Soul Attack, Killing Intent or Sword Array; an orange warning when those monsters can defeat you fast; your gear's damage bonus counts; a new button picture. **Fixes:** reputation could reset to 0 with no death in this game, because a death in SPTS Classic was counted here too (each game now counts only its own deaths); a new Number Format changes every number at once (the Info page, quest progress, Craft and Item Shop prices); a strip of the quest panel stayed on screen after closing it; the shine on rank emblems (Y - Class and up) crosses the whole emblem. | Ch 1, 6, 7, 8, 9, 10, 11, 13, 14 |

#### Changes to what the guide said

- **OG:** Ch 1, Ch 10 §11, Ch 11, Ch 13 and Ch 14 said "OG" means started Classic before 2020.
  Since 1.26 it means **in 2020 or earlier**, and the plate shows the year you really started.
  The 1.25 rule stays in each place as history.
- **`tables/requirements.md` still gave the rule from before 1.25** ("played Classic before
  25 Nov 2026"); version 1.3 missed that row. It now gives the 1.26 rule and both older ones.
- **Dying and reputation:** Ch 8 §10 said dying does **not** cost reputation, and called a fan
  site's claim that it does unsupported. The 1.26 fix for reputation that "could reset to 0 with
  no death in this game" implies that a death here can reset it. The box now says this is open,
  and **C12** asks for a test; the comparison in `research/sources-fansites.md` notes that the
  other site may be right.
- **Chain IV:** the wiki now marks its x5T **Confirmed** (two players: 250× Chain III's gain at
  the same multiplier), so Ch 3, `tables/training.md` and `research/training.md` label it **C**
  (was P → R+). B5 now asks only about Chain II.
- **Auras:** Ch 11 §4 and `tables/stats.md` listed MS and JF tiers 9–12 as "coming soon". The
  wiki now gives tier 9 (MS: purple and teal wind trails; JF: bright red glow on the legs and
  blue glow at the feet), Confirmed; tiers 10–12 are still "coming soon".
- **Version lines:** the line at the top of every chapter and table said game version 1.25.
  Twelve statements dated 1.25 (no bosses or raids in Ch 9, 13 and 14, no special or hidden
  quests in Ch 6, 7 and 14 and `tables/quests.md`, no open quest bugs, the strongest enemy, the
  status table in Ch 9, the AFK rules in Ch 3) now say 1.26; patch 1.26 changed none of them.

#### New in version 1.4

- **Patch 1.26 in the chapters:** the monster guide's new advice and warning in
  [Ch 9 §1](09-bosses-and-enemies.md#1-how-gangs-work), Ch 1 §7 and Ch 7; the Classic-deaths fix
  in [Ch 8 §10](08-combat-and-pvp.md#10-reputation-hero-or-villain); the Number Format fix in
  Ch 7 and `research/mechanics.md`; the quest-panel fixes in the patch table of
  [Ch 6](06-quests-and-npcs.md); the emblem shine in
  [Ch 11 §2](11-achievements-and-secrets.md#2-ranks).
- **New open question C12:** does a death reset your reputation to 0?
- **The wiki snapshot** was fetched again after the patch: 7 of 75 pages changed.

#### Still open after version 1.4

- **C12** (deaths and reputation) and **B5** (Chain II's x80M) above; the rest of
  [research/unresolved-questions.md](../research/unresolved-questions.md) is unchanged.
- Which Roblox publish carried 1.26 is not documented; the 20:20 UTC publish on 11 Dec has no
  patch notes so far.
- The guide's diagrams did not change, so they were not re-rendered.

### Version 1.3 — 10 December 2026

| Field | Value |
|---|---|
| Guide version | **1.3** |
| Last research date | **10 December 2026**: the Roblox record and the wiki's update log re-read at 14:16 UTC, every wiki page at 14:26–14:28 UTC, and the record, the update log and the wiki's page list again at 17:04 UTC |
| Game version documented | **1.25** (10 Dec 2026), which its notes call "a quick hot-patch update". The Roblox record showed a publish at 13:14 UTC, the only one seen between the 08:30 and 14:16 readings; which publish is 1.25, no public source says. Another publish followed at 16:17 UTC, with no patch notes by 17:04 UTC |
| Scope | Unchanged |

#### Changes to documented mechanics (game patch 1.25)

From the patch notes mirrored by the wiki [S10], which a copy of the announcement supplied
later that day matches line for line [S48]; the wiki's Reputation, Squads, Armor, Bloxy Trophy
and FAQ pages were edited for it the same afternoon [S16, S19]. Fixes with no effect on play are
left out.

| Version | Date | Changes that affect play | Covered in |
|---|---|---|---|
| **1.25** | 10 Dec | **Revenge follows the normal reputation rules:** hitting a good-side player under a revenge makes you a Lawbreaker like any other hit, and a revenge win pays what any other win pays (in 1.24 a revenge never cost reputation). Fixed: a player could turn Lawbreaker, with "Innocents Killed", when an attacker under a revenge was defeated by their own reflected damage. **Damage settings:** Damage Heroes, Damage Villains and Damage Innocents replace the two old switches (all on by default; an old choice is kept). **Overlord armor:** the full set gives +910 % Max Health (was +800 %). **Squads:** up to 10 allies and 20 enemies (was 3 and 5); Kick asks first; a press can no longer reach buttons hidden under a page, which could kick a member by accident. **Equip Best** picks the Presence for the stat being trained. **Classic players:** "OG" now means started Classic before 2020, and others show as "Classic"; VIP held in Classic on 10 Dec is added once, on the next visit before the end of 2026. **On screen:** Shards next to Tokens, a Monster guide button, a low-health warning, Number Format (Suffix, Scientific or Letters), Unequip Skins, an arrow that puts the guide row away; quest panels say "VIP x2" and their Token amounts include VIP. **Fixes:** leg weights that stayed in effect after a rejoin, leg armor put on the wrong way while meditating or sitting, and "Click Here to Talk" at the Mystery Merchant and the Exclusive Shop, which did nothing while the Menu was open. **The world has an edge:** no more flying far away or sitting under the map. | Ch 1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14 |

#### Changes to what the guide said

- **Revenge:** Ch 8 (tactic 8, the reputation table and §10.1), Ch 13 and Ch 14 said a revenge
  never costs reputation and that a revenge win pays reputation for the defeated player's rank,
  on your own side. That held in 1.24; since 1.25 a revenge follows the normal rules. The 1.24
  rule stays in Ch 8 §10.1 as history, and the half of **C6** that asked what a revenge win pays
  is answered.
- **Overlord armor:** Ch 2, Ch 9 (the Overlord card and §5), Ch 10 §8.1 and `tables/items.md`
  gave the full set +800 % Max Health; since 1.25 it is **+910 %**. The five piece values the
  wiki lists (224, 160, 200, 96 and 120 %) still add up to +800 %, so the guide marks them
  "before 1.25"; the new piece values are not published (U).
- **OG:** Ch 1, Ch 10 §11, Ch 11, Ch 13 and Ch 14 said "OG" went to everyone who played
  Classic before the new game launched. Since 1.25 it goes to players who started Classic
  before 2020; other Classic players show as "Classic" with their rank, and everyone keeps
  their trophy.
- **Allies and enemies:** Ch 8 §11, Ch 10 §12 and Ch 13 gave 3 allied and 5 enemy squads; since
  1.25 it is 10 and 20.
- **"Only damage villains":** Ch 8's reputation table listed a protection setting to only be
  able to damage villains (R, from the wiki's Reputation page, which still says so). 1.25
  replaced "the two old" damage settings with three switches; the notes don't name the old two,
  so the row now describes the three switches and keeps the wiki's wording as R.
- **Ch 8's numbering:** its open questions were numbered C1–C6 on their own, and five of those
  numbers meant different questions in
  [research/unresolved-questions.md](../research/unresolved-questions.md). They now use the
  master numbers; the three the master list lacked are added there as **C9–C11**, and Ch 8 §13
  also lists the master list's C6–C8 (reputation per kill, Sword Array, "completely hidden").
  Ch 8's worked examples, labelled E1–E8 like the E-series of open questions, are now numbered
  1–8.
- **Version lines:** the line at the top of every chapter and table said game version 1.24.
  Ten statements dated 1.24 (no bosses or raids in Ch 9, 13 and 14, no special or hidden
  quests in Ch 6, 7 and 14 and `tables/quests.md`, no open quest bugs, the strongest enemy, the
  AFK rules in Ch 3) now say 1.25; patch 1.25 changed none of them.

#### New in version 1.3

- **Patch 1.25 in the chapters:** the low-health warning and the new on-screen buttons in
  [Ch 1 §7](01-introduction.md#7-understanding-the-interface); the three damage switches in
  [Ch 8 §10](08-combat-and-pvp.md#10-reputation-hero-or-villain) and the Ch 13 settings table; Equip Best
  in [Ch 10 §7.4](10-items-and-economy.md#74-rules); Classic VIP in
  [Ch 10 §4.2](10-items-and-economy.md#42-vip-t1-prices) and §11; the Monster guide in Ch 7 and
  Ch 9; Number Format in Ch 7; and the world's new edge in
  [Ch 7 §7](07-world-and-locations.md#7-getting-around).
- **Four rows in [Ch 12 §13](12-advanced-strategies.md#13-bugs-exploits-and-unintended-behaviour):**
  the leg-weights bug, the revenge reflected-damage bug, accidental squad kicks (all fixed in
  1.25), and flying far away or sitting under the map, which 1.25 stopped.
- **[S48](#s48--update-125-announcement-supplied-copy), a copy of the 1.25 announcement,**
  supplied on 10 Dec, is kept in `research/raw/supplied/`. It matches the wiki's mirror line for
  line, so no rule in the guide changed. Ch 6 adds the one fix from it that the guide had left
  out: *Click Here to Talk* at the Mystery Merchant and the Exclusive Shop works with the Menu
  open.
- **The wiki's calculator** has a "Quick mode" that takes the gain per tick shown in game, which
  already includes your multiplier, presence and collection [S19].
- **The 3D map is easier to reach** ([html/map.html](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/map.html)). In the HTML edition the
  header names *World map* and *Player tools* where there is room, the sidebar lists both pages,
  and a pin after each place in Chapter 7's tables opens that place on the map. Links from the
  chapters to the map and the tools now open the copy being read rather than the website.
- **The 3D map is easier to use:**
  - *Find a place* searches names and what each place has: "fist" finds the places that train FS,
    "gang" the gang camps. Arrow keys choose, Enter goes there, and the number of matches is
    read out.
  - *Help and settings* (the **?** button or key) lists every mouse, touch and keyboard control.
  - *Pause motion* stops the water, clouds and spinning things and makes the camera jump instead
    of fly (WCAG 2.2.2); it is on already when the device asks for reduced motion, and it is
    remembered. *Larger names* makes the labels bigger.
  - New keys: N and Shift+N step through the places, Enter opens the chosen one's details (or
    picks the place nearest the middle), / finds, P pauses. After a move with the keys or the
    buttons the map says where it is centred and which way it faces; in street view, which spot
    Enter walks to.
  - On phones the turn buttons show too, so every gesture has a button; when the map is too short
    for one column of buttons, they stand in two. Windows high-contrast mode keeps the names, the
    chosen place and pressed buttons visible.
  - axe-core found no WCAG 2.0–2.2 A or AA violations on the map in 20 states (map, chosen place,
    street view, search and help; light and dark; desktop and phone) or on the guide page.
    These are automated checks; nobody has yet tried the map with a screen reader.

### Version 1.2 — 10 December 2026

| Field | Value |
|---|---|
| Guide version | **1.2** |
| Last research date | **10 December 2026**: the Roblox record and the wiki's update log re-read at 08:30 UTC, every wiki page at 05:34–05:36 UTC (none edited since, by the wiki's page index at 08:30) |
| Game version documented | **1.24** (9 Dec 2026). After the 09:21 publish recorded in version 1.1, the record showed publishes at 15:18, 20:41 and 20:50 UTC; the last two came after the 1.24 notes were on the wiki. Which publish is 1.24, no public source says. Three more followed on 10 Dec, at 05:31, 05:35 and 06:52 UTC, with no new patch notes by 08:30 UTC |
| Scope | Unchanged |

#### Changes to documented mechanics (game patch 1.24)

From the patch notes mirrored by the wiki [S10]; the wiki's pages add the confirmed tables
[S12, S14, S16]. Fixes with no effect on play are left out.

| Version | Date | Changes that affect play | Covered in |
|---|---|---|---|
| **1.24** | 9 Dec | **Defeat Log and revenge:** see who defeated you; a free revenge for 24 h (up to 3 on one player) that never costs reputation; bought revenges from 5,000 Tokens (×4 each); warp, Black List, squad alerts and tags. **Skin slots** next to every equipment slot. **Squad Allies & Enemies** and *Prevent Damage to Ally Squads*. Top Squads lists the top 100 (was 20), and the **48-hour wait to wear a place is gone**. **Chains are worn only from the BT at which they train** (II 60Qa, III 150Qi, IV 400Sx; was half). An invisible player with over 1,000× your PP is completely hidden from you; joining players no longer see invisible players for a moment. Larger menus on phones and tablets; the rank light also shows in Menu → Info. | Ch 1, 2, 3, 4, 5, 8, 10, 11, 12, 13, 14 |

#### Changes to what the guide said

- **Chains:** Chapters 3, 4 and 13, `tables/training.md` and `tables/requirements.md` said Chains
  II–IV could be worn from half of their Ice Bath requirement (30Qa, 75Qi, 200Sx). That held
  until 1.23; since 1.24 the chains are worn from 25T, 60Qa, 150Qi and 400Sx.
- **Top Squads:** "300+ points and 48 h in the squad" to wear a place is now 300+ own points for
  last week's Most Active place, and the Strongest place right after joining (Ch 10 §12, Ch 12,
  `tables/requirements.md`).
- **"Body Lock Chain":** the guide gave it as Chain II's name (R, one fan site). The 1.24 notes use
  it for all four chains (resolved conflict **F11**).
- **The 1.24 notes changed the same evening.** At 21:53 CET (20:53 UTC) the wiki revised them: a
  warp jumps once to the player's *server* (the first text said you warp to them "while they are
  in your server"), the REVENGE tag comes from a SHOW TAG button, and a squad can switch alliance
  requests off. The guide follows the revised text.
- **Version lines:** this part, `research/research-index.md` and `research/source-directory.md`
  still said guide version 1.0; they now say 1.2.
- **"As of 1.23":** five statements (no bosses or raids, no hidden quests, the strongest enemy)
  were still dated 1.23. Patch 1.24 added none of these, so they now say 1.24 (Ch 7, 9 and 14,
  and two research notes).
- **When the 1.24 notes changed:** Ch 8 said the wiki revised them "a few hours" after posting
  them. When they were posted is not known (between the 18:47 and 20:40 UTC readings), so it
  now says the same evening.
- **Construction Site:** Ch 7, Ch 9 and `tables/locations.md` put the Tier 2 Gangster gang at
  the far end of the city island. The wiki's tier map labels Tier 2 on the second island across
  the bridge [S17, S19], and recordings show the gang's sign among that island's black steel
  beams [S30 #56, #57], so the guide and Figure 7.1 now put it there.
- **Version lines:** the line at the top of every chapter and table still said game version
  1.23 and research on 9 December, and nine more statements were dated 1.23 (no bosses or
  raids in Ch 9 and 13, no special or hidden quests in Ch 6 and 14 and `tables/quests.md`, no
  open quest bugs, the AFK rules in Ch 3). They now say 1.24 and 10 December; patch 1.24 changed
  none of them. The header of this part dated 1.24 to 8 December; it is 9 December.
- **Quest-related patches (Ch 6 §11)** gain 1.24's fix: the quest and training guide arrows no
  longer disappear in first person [S10, S47].

#### New in version 1.2

- [Ch 8 §10.1](08-combat-and-pvp.md#101-defeat-log-and-revenge-124): the Defeat Log and revenge.
- [Ch 10 §2.3](10-items-and-economy.md#23-bought-revenges-124): revenge prices in Tokens and in
  playing time; [§8.3](10-items-and-economy.md#83-skin-slots-124): skin slots;
  [§12](10-items-and-economy.md#12-squads-and-squad-points): allies and enemies.
- Five glossary terms (Ch 13), a new FAQ answer on revenge and three updated ones (Ch 14), the
  new setting in the settings tables, and the menu's new tabs in Ch 1 §7.
- The wiki's macro page now offers a second version of the macro. The guide's view in
  [Ch 12 §13](12-advanced-strategies.md#13-bugs-exploits-and-unintended-behaviour) is unchanged:
  it neither recommends nor links the macro.
- `tools/check_updates.py` also compares the wiki's page index with the snapshot, so the scheduled
  check notices wiki edits that come without a patch. Since 10 December the check runs every day
  (it ran weekly). [MAINTENANCE.md](../MAINTENANCE.md) step 2
  says when such edits need a release.
- Shared links to the HTML edition show a preview card (`assets/social-card.png`).
- **The 1.24 announcement itself** ([S47](#s47--update-124-announcement-supplied-copy)),
  supplied on 10 December: word for word it matches the wiki's revised notes, apart from one word
  and a closing thank-you, so the warp and tag rules the guide follows are the announcement's.
- **Wiki edits of 9 December, 22:32 CET**, both community info (R): Champion and Overlord are
  inside the Volcano, through a hole in its side
  ([Ch 9](09-bosses-and-enemies.md#tier-9--champion)), and Disciple Presence is a Legendary
  aura with +2 % FS, BT and PP ([Ch 10 §7.3](10-items-and-economy.md#73-from-a-quest)). The new
  wiki check in `tools/check_updates.py` found both.
- **Where things are:** [research/map-layout.md](../research/map-layout.md) traces the world's
  layout by hand from the wiki's two map screenshots [S17, S19] and about twenty video stills
  [S30], and says how sure each part is. [Ch 7 §2](07-world-and-locations.md#2-schematic-maps)
  gains a table of landmarks: the suspension bridge, the second island with its harbour, the
  sandbank with the Volcano at its near edge and Fire and Ice at its far end, and the sea's
  straight edges. No source gives coordinates (D3).
- **Fire and Ice:** recordings show the Tier 7 Rogue sign on snow [S30 #76] and the Tier 8
  Slayer sign by red trees [S30 #2], so Rogue holds the ice side and Slayer the fire side (R,
  D6).
- **A 3D world map** ([html/map.html](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/map.html)): top-down, tilted and turned like an online map,
  with a street view at fixed spots; each place gives its confidence and the pictures behind
  its position. Built by `tools/build_guide.py` from Chapter 7's tables and the layout in
  `tools/world_map.py`. Without WebGL it shows Figure 7.1 and the list of places.
- **Player tools** ([html/tools.html](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/tools.html)): a progress checklist (saved in the browser)
  and a token calculator, both read from the guide's tables at build time
  (`tools/player_tools.py`); the build stops if a table they read has moved.
- **A PDF edition**, `pdf/The-Definitive-SPTS-Encyclopedia.pdf`, made by `tools/build_pdf.py`
  with headless Chrome: the start page, the chapters, the tables, the research deliverables and
  the changelog, with a cover, bookmarks and page numbers. The research notes stay out.
- **Figure 7.1** is redrawn as a side view of the whole world by height, with every training
  area, gang and Zen Temple spot (`tools/render_world_map.py`).
- **Search engines:** `sitemap.xml` at the site's root and structured data (JSON-LD) on every
  page.
- **Accessibility:** every page was checked with axe-core against WCAG 2.1 A and AA, in light
  and dark themes, on a desktop and a phone screen, and the problems found were fixed.

#### Fixes to the HTML edition

- **Robux prices shown as a formula.** Since version 1.0, 20 passages with two dollar signs in one
  paragraph (Robux prices such as "400 R\$ … 800 R\$") were typeset as a maths formula: italic
  letters, no spaces. Pandoc's dollar maths is now off, and the Markdown writes the sign as `\$`,
  so Obsidian and other viewers cannot misread it either. GitHub showed these passages correctly.
- **Pages scrolled sideways on phones.** Long web addresses, file paths and headings did not wrap,
  so a 390-pixel-wide phone got a 590-pixel-wide page. They wrap now; checked on four phone and
  tablet sizes with every section open.
- **Figure 7.1 was too small to read on a phone.** It now keeps a readable width and scrolls
  sideways in its own box, with a link to open it full size.

#### Still open after version 1.2

New: **C8**, what "completely hidden" hides that invisibility does not. **C6** now also asks what
a revenge win pays. Resolved: **F11** ("Body Lock Chain"). Partly answered: **D3** (where things
are; see research/map-layout.md) and **D6** (which side of Fire and Ice each gang holds). The publishes of 10 December (05:31,
05:35 and 06:52 UTC) came without patch notes; if they changed anything, the guide does not cover it. The rest is as
listed under version 1.1 and 1.0 below.

### Version 1.1 — 9 December 2026

| Field | Value |
|---|---|
| Guide version | **1.1** |
| Last research date | **9 December 2026**: the Roblox record re-read at 14:15 UTC, every wiki page at 14:29–14:31 UTC |
| Game version documented | **1.23** (8 Dec 2026). A fourth publish on 9 Dec (09:21 UTC) is recorded, again without patch notes |
| Scope | Unchanged |

#### Wiki changes since version 1.0

The wiki was edited during 9 December, after research for version 1.0 had closed.
`tools/snapshot_wiki.py` compared every page with the 1.0 snapshot; these edits change what the
guide says:

- **Sword Array (correction):** 100× the target's PP is the *minimum* for the swords to do any
  damage, in the game's own words; it is not a one-shot. Ch 2, Ch 5, Ch 8 (R7, E6, Figure 8.1),
  Ch 12 §9.1, `tables/powers.md`, `tables/requirements.md` and the research notes said "one-shot"
  (R); they now give the minimum (C).
- **Reputation:** the per-victim cooldown is **60 s** (C), not "about 30 s", which was an estimate.
  Each title colours your name tag and your chat name; two titles are documented, Protector and
  Lightbringer (C). Ch 8 §10, Ch 11 §3, `tables/requirements.md`.
- **Chains:** the chain multipliers are Ice Bath figures. Further up the ladder a chain's lead over
  the same area without one shrinks: Chain I gives ≈300,000× the Ice Bath alone but ≈24,000× the
  Hell Fire Pit alone. The guide's chained ladder already gave these numbers; Ch 3 §6.2 and
  `tables/training.md` now say so, and the summary rows say "Ice Bath".
- **AFK in BT areas:** a video test of Chain I in the Ice Bath needed 7.4× the requirement without
  armor and 4.8× with the Warrior set (R). Ch 3, `tables/training.md`, open question B2.
- **Fly:** on PC you steer with WASD only, and a heavier Jump Force weight makes you fly slower (R).
  Ch 5, `tables/powers.md`.
- **New page, SPTS NPC Macro:** a Windows macro that attacks NPCs by colour. The wiki says its owner
  checked and allowed it, and that SirZellek1994, the Admin of the game's Roblox group [S06],
  granted permission. [Ch 12 §13](12-advanced-strategies.md#13-bugs-exploits-and-unintended-behaviour) records it as third-party
  automation that the wiki says is permitted; the guide does not recommend it or link to it.

#### Other corrections in version 1.1

- The FAQ said third-party macros "break Roblox's rules". No source says so; it now says they
  *can*, as Ch 3 does.
- The wiki's "updated" times are Central European Time (UTC+1), not UTC as the wiki entry above
  said.

#### New in version 1.1

- `tools/check_updates.py` compares the newest patch on the wiki and the place's last Roblox
  publish with what the guide covers.
- `tools/snapshot_wiki.py` fetches every wiki page again, lists what changed, and refreshes the
  raw snapshot.
- [`MAINTENANCE.md`](../MAINTENANCE.md) gives the update procedure step by step.
- The HTML edition links the repository's other files on GitHub, so GitHub Pages can serve it.

#### Still open after version 1.1

New: **C7**, Sword Array damage above the 100× minimum, and **G6**, a first-party word on the
macro's permission. Resolved: **F9** (Sword Array) and **F10** (the reputation cooldown). The rest
is as listed under version 1.0 below.

### Version 1.0 — 9 December 2026

| Field | Value |
|---|---|
| Guide version | **1.0** (first complete release) |
| Last research date | **9 December 2026** (research closed about 05:40 UTC; update record checked again at 06:19 UTC) |
| Game version documented | **1.23** (8 Dec 2026); publishes on 9 Dec at 03:52, 05:09 and 06:17 UTC not yet documented |
| Scope | The rebuilt *Super Power Training Simulator*, place 2202352383 only. SPTS Classic and all spin-offs are out of scope. |

#### Changes to documented mechanics (game patches 1.01–1.23)

Mechanics changes in each release, from the patch notes mirrored by the wiki [S10]. Fixes with
no effect on play are left out.

| Version | Date | Changes that affect play | Covered in |
|---|---|---|---|
| Launch | 25 Nov | Rebuilt game: Sath's quest line; +500 Tokens a minute outside the Safe Zone; gangs and the Hunt Index; wings, auras and presence auras from the Mystery Merchant; leg weights, dumbbells and chains; daily and weekly quests; squads, reputation and PvP. Classic progress gives the Bloxy Trophy and a title; SPTS Classic stays reachable. | Ch 1, Ch 4 |
| 1.01 | 25 Nov | Leg weights warn when too heavy (below the requirement you get no XP); raising the Bloxy Trophy ends invisibility; Push Up stays on the toolbar after quest 6. | Ch 3, Ch 5, Ch 11 |
| 1.02 | 25 Nov | First attempt to fix the OG status display. | Ch 11 |
| 1.04 | 25 Nov | Smallest daily and weekly quests (20–500 Tokens) removed; leaving while dead no longer returns you to your spot with full HP; Collection shows the damage of every wing tier. | Ch 6, Ch 10 |
| 1.05 | 25 Nov | Number format becomes a setting (suffixes by default, Scientific Numbers optional); Hide Tutorial; fix for auras and skill levels lagging one tier; fog thins with height. | Ch 7, Ch 13 §11 |
| 1.06 | 25 Nov | Respawn requests retried; activated Hunt Index sets show 5/5. | Ch 10 §10 |
| 1.07 | 25 Nov | OG status finally displayed; low-rank OG players get their Bloxy Trophy. | Ch 11 |
| 1.08 | 26 Nov | The 100Qa, 10Qi, 1Sx and 250Sx Psychic Power zones cover their whole platform. | Ch 3 |
| 1.09 | 26 Nov | Short +Xp Text setting; x2 Armor Drop owners see their real odds on zone signs (drops were always doubled). | Ch 9, Ch 10 |
| 1.10 | 26 Nov | Auto-rejoin returns you holding your training tool; each armor piece hides only matching avatar items; items put on while invisible fade too. | Ch 3, Ch 5 |
| 1.11 | 26 Nov | Helmets hide only hats; Bonus Detail shows Collection and Hunt Index bonuses after a rejoin (they always applied). | Ch 10, Ch 12 |
| 1.12 | 26 Nov | Energy Sphere fires on every press. | Ch 5 |
| 1.13 | 26 Nov | Second auto-rejoin safety net against the 20-minute idle kick (Error 278). | Ch 3, Ch 12 §5 |
| 1.14 | 26 Nov | Aura boxes accept any number; an arrow picks your highest unlocked aura. | Ch 10 |
| 1.15 | 27 Nov | Monster-zone "Difficulty" labels reworked (monsters unchanged); skill levels and auras follow your stats on every gain. | Ch 9 |
| **1.16** | 28 Nov | **Death no longer returns you to AFK training or to your last area.** Death training ("suicide farming") becomes much slower. Shards shown on every NPC kill. | Ch 3 §8.2, Ch 12 §6.2 |
| 1.17 | 29 Nov | Leg weights no longer lock speed at the minimum; dumbbell and chain come off when the tool is put away. | Ch 3 |
| 1.18 | 1 Dec | Starter Packs; save written after every purchase; players pushed off their spot are put back. | Ch 10, Ch 3 |
| 1.19 | 3 Dec | Controller support; Hammer Strike and Sword Array on phones; a too-heavy chain or dumbbell now hurts every second instead of killing at once; invisible players' footsteps are silent; monsters attack players flying just above them and cannot see much stronger invisible players. | Ch 3, Ch 5, Ch 8, Ch 9 |
| 1.20 | 6 Dec | Chains put on while invisible turn invisible. | Ch 5 |
| **1.21** | 6 Dec | **Wings DMG bonus multiplies Soul Attack; armor Max HP bonus reduces Soul Attack damage; a cast lasts up to 12 s. Every rank-up needs alive time** (+6 h per rank from X, up to 5 days); alive time pauses in the Safe Zone; ranks above X reset to X. Chain/dumbbell swap exploit fixed (2-second wait); dumbbell-in-pool and air punching unchanged. Three 2.5K weekly quests removed. In-game Game Pass shop and gifting. | Ch 5, Ch 8, Ch 11, Ch 12 |
| 1.22 | 7 Dec | Squad Points and a weekly squad board; leaving right after defeat no longer returns you to your spot; rejoining keeps your HP; idle auto-rejoin after 15 minutes (was 10); "Too weak!" on hits below 1 % of a monster's HP. | Ch 3, Ch 10 §12, Ch 12 |
| **1.23** | 8 Dec | Top Squads (Strongest board, top 100); Hide Other Players' Auras; Energy Sphere exploit fixed; after respawning you must walk before attacking players; AFK players can no longer be pushed off their spot; Bloxy Trophy **Apex 5M** and **Strongest 10M** Tokens (were 20M and 200M). | Ch 8, Ch 10 §11–12, Ch 11, Ch 12 |

1.03 (tutorial arrow) has no effect on play and is left out of the table.

#### Newly discovered information

Findings this research established that no single source stated:

- **Exact identity of the game.** The new game *is* place 2202352383; Classic moved into a
  sub-place created on 4 Nov 2026 (S02, S03). Several sites had this wrong.
- **The Halloween event predates the relaunch.** The events API shows 24 Oct – 15 Nov 2026,
  ten days before launch (S09); two fan sites present it as current.
- **Matchmaking fills busy servers to about 20 of 30 players** (S09 sampling; open question D5).
- **Release build-out dates** from Roblox records: passes 5 Nov, badge 6 Nov, new token packs
  15 Nov, Starter Packs 1 Dec, gift products 6 Dec, an unreleased "Demon Pact Contract" 8 Dec (S08).
- **The official Discord is `discord.gg/spts`** (S40), contrary to one fan guide.
- **Community Exclusive Shop prices are exactly 80 % of the official "Exclusive Item Tier"
  product prices** at all four price points (D; open question A12).
- **From recordings of the game** (S30, on-screen text): Main Quest Tier 1 pays 10 tokens per
  task; Sword Array is on J and is aimed at monsters as well as players; Starter Packs unlock in
  order; Frost Feather's Tier 2 wing damage; the tasks of the three weekly quests removed in 1.21.
- **Strategy mathematics** (Ch 12, all **D**): token prices grow roughly as M^1.107; the
  time-optimal split of multipliers between stats; the greedy "half of remaining hours" buying
  rule; when death training can pay; the token-equivalent value of bonus %; the free-to-play
  ceiling (x2^20 on three stats ≈ 787 days of passive income).
- **Reproducible checks:** `tools/strategy_math.py` recomputes every derived number in Ch 12;
  `tools/check_links.py` checks every link and anchor in the guide.

#### Corrected inaccuracies

*In other sources* (kept as resolved conflicts F1–F8 in `research/unresolved-questions.md`):

| Claim | Where | Correction |
|---|---|---|
| "No Discord invite for the main game" | spts.run, 7 Dec | Official server `discord.gg/spts` (S40) |
| Halloween event is current | S23 | Pre-relaunch, 24 Oct – 15 Nov (S09) |
| Place 2202352383 is "SPTS Classic" | Earnaldo, older blogs | True only before 25 Nov 2026 (S01, S02) |
| No separate Classic place exists | S24 | Classic sub-place 117251918330975 (S02) |
| "Build alive time in an empty private server" | wiki rank tip | Private servers are disabled (S01) |
| Zen Temple has 4 PP spots; Exclusive Shop sells wings | wiki Places page | Specific pages list 10 PP spots and no wings in the shop |
| Weeklies "eleven … 432.5K" | wiki subtitle, S20 | 1.21 removed three 2.5K quests: 8 quests, 425K |
| "SPTS abandoned", "SPTS 2 coming" | older blogs | Outdated since the 25 Nov 2026 relaunch |
| Main Quest Tier 1 reward "–"; main-quest total 6,056.57K | wiki | 10 tokens per task on screen in a v1.18 recording (S30 #23); total 6,056,590 |

*In this guide's drafts* (found by the completeness audit before release):

- Ch 6: the Tier-30 PP target pointed at the wrong tier and the wrong training spot (Mind Moai
  needs 250Sx; the Life Tree is the last spot below 24.99Sx).
- Ch 12: several derived figures were re-run and corrected (for example "98 %" → about 80 %,
  "more than two columns" → about 1.4, 5.4 h → 5.3 h); the Singularity citation moved from
  S11 to S16.
- `tables/requirements.md`: the Bloxy Trophy condition now matches the wiki ("hasn't attacked
  anyone in the last 10 s").
- `tables/items.md`: rounded armor percentages replaced with the Hunt Index's exact fractions.
- Ch 13: a misleading "31 training locations" count replaced by "24 training spots and other
  places".
- Ch 6: a badge-API link that pointed at the wrong universe fixed; Ch 2: a stale anchor fixed.
- Ch 11: the Ice Bath / Red Acid secret now states it needs Chain I and shows the arithmetic.
- Ch 6, Ch 10, Ch 12, Ch 13 and `tables/quests.md`: main-quest totals updated from the wiki's
  6,056,570 to 6,056,590 (VIP 12,113,180) after the video review settled Tier 1's reward.
- Ch 6, Ch 10, Ch 11, Ch 15, `tables/requirements.md` and two research notes: placeholders such
  as `<rank>` and `<stat>` were hidden by Markdown renderers; they now display.
- Ch 4, Ch 6, Ch 7 and Ch 8: four diagrams were too wide to read and have been laid out again;
  static SVG copies are in `assets/diagrams/`.

*In a second audit* (three reviewers, each checking a group of chapters against the research
notes, the recordings and the wiki snapshot; every finding was re-checked before editing),
38 items were fixed:

- **Advice a player could not follow:** Ch 4 sent Tier 30 players to the Mind Moai (250Sx) and
  Tier 26 players to the 10M TON (100M MS & JF, the tier's own target); Ch 6 suggested the 10 TON
  at Tier 8 and the 10K TON at Tier 14 for the same reason. Chains are equipped, not bought.
- **Numbers:** both drop passes give ≈1.78× Shards, not 1.6× (Ch 10). The Waterfall stretch takes
  about 25 h at x16,384, not "days" (Ch 4). The defence rule said 1/10 of the attacker's FS where
  full reflection needs 10× (Ch 12). A chain-safety ratio is 3.6–4×, not 3.7–4× (Ch 3). The price
  exponent 1.107 is the ×10-per-×8 step, not a fit; a least-squares fit gives ≈1.08 (Ch 12).
- **Contradictions between chapters:** the two longest PP walls are Tiers 29 and 30 (Ch 6,
  Ch 11). Gang zones now sit in the walkthrough's stages (Ch 7, Ch 9). The gang sign's Total Power
  is a guide, not a gate (Ch 6, Ch 12, Ch 13). Token buying now follows Ch 12's rule (Ch 2). The
  dumbbell-in-a-pool combo is valued as in Ch 12 (Ch 3). Air punching in a BT pool has one label.
- **Labels and citations:** armor per-piece values R, set bonuses C; squad rank limits and the
  leader rule U, because they come from SPTS Classic's V1.80 log; Frost Feather confirms Tier 2
  only; Frost Wraith's MS/JF bonus R (new open question A13); the fire and ice sides of Rogue and
  Slayer U (new D6); Tier 1's reward rests on one recording, not two; "Train X" counting stat
  gained is U in `tables/quests.md`; the Walk/Run and Punch unlocks are U; Weights V–VII
  multipliers R+; the "OG Elite", pack-odds and Starter Pack step citations; quest-panel tiers.
- **Patch numbers:** invisibility survives an auto rejoin since 1.17 (was 1.10); the training
  guide stays visible while invisible since 1.08 (was 1.11); "Prevent Damage to Squad Members"
  was renamed in 1.22 (was "1.21/1.22").
- **Other:** Starter Pack 1 doubles with VIP; the unsupported "the defender takes the other half"
  was removed; Ch 6 notes the wiki's Weights page, which gives weights when you *accept* Tier 6;
  Tier 26 added to the FS quest list in Ch 2; Soul Attack named as the other way to farm gangs.
- **Attribution:** 32 of the wiki's 59 pages are partly adapted from the Classic-era Fandom wikis.
  The wiki entry above now says so, and the licence section credits those wikis (CC BY-SA 3.0).

#### Information that remains unverified

The full list, with a reproducible test for each item, is in
[`research/unresolved-questions.md`](../research/unresolved-questions.md). The ones that matter
most for play:

| # | Open question | Where it matters |
|---|---|---|
| A1 | Does VIP double the passive 500 Tokens a minute? (leaning **no**) | Ch 10, Ch 12 |
| B1 | Does a dumbbell stack with an FS training area? | Ch 3, Ch 12 |
| B2 | The exact AFK-safe BT ratio for each area | Ch 3, Ch 12 §5 |
| B8 | Jump Force tick: 1.03 s or 1.15 s? | Ch 2, Ch 3, Ch 12 |
| B12 | The FS aura ladder (extra tier at 2.5M? colour at 100Qa or 1Qi?) | Ch 2, `tables/stats.md` |
| C1–C4 | Base damage and HP formulas; Energy Sphere and Bullet Punch damage; cooldowns | Ch 5, Ch 8 |
| D1–D4 | Which island is which; a full map | Ch 7 |
| E2 | The weekday weekly quests reset | Ch 6 |
| A4, A11 | Prices of shop-only presence auras; what "Demon Pact Contract" is | Ch 10 |
| E9 | Rank B's alive time: 30 min (wiki) or 10 min (v1.17 recording)? | Ch 11 |

### How future versions will be recorded

Each new version adds a section above this one with the same fields: guide version, research
date, game version, mechanics changes, new information, corrections, and what is still open.

---

## Licence and attribution

- **Guide text:** CC BY-SA 4.0. Much of it is adapted from the Super Power Training Simulator
  Wiki (<https://superpowertrainingsimulator.wiki>, © its authors, CC BY-SA 4.0); this
  adaptation is shared under the same licence. Parts of that wiki are in turn adapted from the
  *Roblox Super Power Training Simulator Wiki* and *The Super Power Training Simulator Wiki* on
  Fandom (© their authors, CC BY-SA 3.0); each wiki page names its Fandom sources at the foot.
- **Code** in `tools/`: covered by the repository's MIT licence.
- *Super Power Training Simulator* and its names belong to their owners. This guide is
  unofficial and not affiliated with the developers or with Roblox.

---

[← Chapter 14: FAQ](14-faq.md) · [Back to the master table of contents](../MASTER-TOC.md)
