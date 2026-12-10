# The Definitive Super Power Training Simulator Encyclopedia

**Guide v1.3** · research closed **10 December 2026** · documents game version **1.25** ·
unofficial fan guide

A complete, sourced guide to the **rebuilt** *Super Power Training Simulator* on Roblox
(place [2202352383](https://www.roblox.com/games/2202352383/Super-Power-Training-Simulator)),
relaunched on **25 November 2026** by Sathopian and The State of Mind. It covers every stat,
training spot, skill, quest, NPC, gang, item and system in the new game, with a walkthrough from
your first punch to the last main quest, the maths behind the best strategies, and a source and
confidence label on every number.

> **Not SPTS Classic.** The original 2018 game now lives in a separate place you reach with the
> *SPTS CLASSIC* button. Classic guides do **not** apply to this game, and nothing from Classic is
> used here as if it did. Spin-offs (SPTS Origin, Legends, Reborn and others) are out of scope too.

---

## Start here

| If you want to… | Go to |
|---|---|
| Understand the game in ten minutes | [Part I — Introduction](chapters/01-introduction.md) |
| Know exactly what to do next | [Part IV — Progression walkthrough](chapters/04-progression-walkthrough.md) |
| Look up a number fast | [Part XIII — Reference database](chapters/13-reference-database.md) and the [reference tables](#reference-tables) |
| Get stronger faster | [Part XII — Optimization and advanced strategies](chapters/12-advanced-strategies.md) |
| Answer a specific question | [Part XIV — FAQ](chapters/14-faq.md) |
| Check where a fact comes from | [Part XV — Sources, limitations and changelog](chapters/15-sources-and-changelog.md) |
| Read everything on one page | [MASTER-GUIDE.md](MASTER-GUIDE.md), the searchable [HTML edition](html/index.html) or the [PDF edition](pdf/The-Definitive-SPTS-Encyclopedia.pdf) |
| See where things are | The [3D world map](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/map.html): top-down, tilted or in street view; find a place by name, and use it all from the keyboard or with a screen reader |
| Track your progress, plan token spending | The [player tools](https://evlhfn-code.github.io/SPTS-GUIDE/SPTS-Definitive-Guide/html/tools.html): a progress checklist and a token calculator |

The [master table of contents](MASTER-TOC.md) links every section of every chapter. The folder
also works as an Obsidian vault: open `SPTS-Definitive-Guide` with *Open folder as vault*. Every
link is a relative Markdown link, so it works in Obsidian, on GitHub and in a text editor alike.

---

## Contents

### Chapters

| Part | Chapter | What it covers |
|---|---|---|
| I | [Game introduction and fundamentals](chapters/01-introduction.md) | What the game is, which game this guide covers, the core loop, interface, stats, multipliers, currencies, terminology |
| II | [Stat encyclopedia](chapters/02-stat-encyclopedia.md) | Fist Strength, Body Toughness, Movement Speed, Jump Force, Psychic Power, Total Power — what each does and how to raise it |
| III | [Training encyclopedia](chapters/03-training-encyclopedia.md) | Every training method and spot, AFK training, dumbbells and chains, efficiency comparisons |
| IV | [Progression walkthrough](chapters/04-progression-walkthrough.md) | Stage-by-stage route from a new account to the endgame |
| V | [Powers and abilities](chapters/05-powers-and-abilities.md) | All 15 skills: unlocks, conditions, keys, uses |
| VI | [Quests and NPCs](chapters/06-quests-and-npcs.md) | All 60 main quests, daily and weekly quests, every NPC |
| VII | [World and locations](chapters/07-world-and-locations.md) | The city, the sea, the sky, travel, and where to be at each stage |
| VIII | [Combat and PvP](chapters/08-combat-and-pvp.md) | Damage rules, ratio thresholds, builds, reputation, squads |
| IX | [Bosses and enemies](chapters/09-bosses-and-enemies.md) | The ten gangs, drops, armor sets, farming maths |
| X | [Items and economy](chapters/10-items-and-economy.md) | Tokens, Shards, Robux shop, packs, wings, auras, armor, value analysis |
| XI | [Achievements, ranks and secrets](chapters/11-achievements-and-secrets.md) | Badges, ranks, reputation titles, collections, verified secrets and myths |
| XII | [Optimization and advanced strategies](chapters/12-advanced-strategies.md) | The gain model, token spending, AFK and active strategies, bottlenecks, bugs and exploits (labelled) |
| XIII | [Reference database](chapters/13-reference-database.md) | Every stat, multiplier, method, NPC, quest and item at a glance; glossary |
| XIV | [FAQ](chapters/14-faq.md) | About 60 answers, including the questions players actually ask |
| XV | [Sources, limitations and changelog](chapters/15-sources-and-changelog.md) | Every source with its tier, what the research could not reach, patch history, changelog |

### Reference tables

| Table | Contents |
|---|---|
| [Stats](tables/stats.md) | The five stats, tick speeds, caps, aura tiers, skill levels, number abbreviations |
| [Training](tables/training.md) | Every FS, BT and PP spot; leg weights; dumbbells; chains; gain per minute |
| [Locations](tables/locations.md) | Every place, how to reach it, what it is for |
| [Powers](tables/powers.md) | All 15 skills, conditions, thresholds and levels |
| [Quests](tables/quests.md) | All main, daily and weekly quests with token totals |
| [Items](tables/items.md) | Currencies, packs, wings, presence auras, armor, Robux products |
| [Requirements](tables/requirements.md) | Every unlock, gate, rank, reputation title, token price and setting |

### Research files

The [research index](research/research-index.md) lists every research note, which sources
support each mechanic, what is still uncertain and which chapters need more work. Also see the
[source register](research/source-directory.md), the list of
[open questions with reproducible tests](research/unresolved-questions.md), and the
[game identification](research/game-identification.md) record. The folder's own
[README](research/README.md) lists every note with one line on when to read it.

---

## How to read the numbers

Every value carries a **confidence label**:

| Label | Meaning |
|---|---|
| **T1** | Official: Roblox data, store text, developer patch notes |
| **T1-mirror** | Official patch-note text, read from the wiki's copy |
| **C** | Confirmed: tested twice in game by the wiki team, or legible on screen in recordings |
| **P** | Partly tested: one tester |
| **R** | Reported by players, not yet tested by a second person |
| **R+** | Reported, and checked independently on a second site |
| **D** | Derived: calculated in this guide, with the formula and inputs shown |
| **U** | Unverified, conflicting or carried over from Classic — don't rely on it |

Source tags such as **[S13]** point to the [source directory](chapters/15-sources-and-changelog.md#source-directory-at-a-glance).
Big numbers use the game's suffixes (K, M, B, T, Qa, Qi, Sx, Sp, Oc, No …); see
[number abbreviations](tables/stats.md#number-abbreviations).

## What this guide could and could not check

- **The author did not play-test anything in game.** Gameplay values come from the community
  wiki, an independent fan site with its own measurements, Roblox's public data and on-screen
  text in 87 YouTube videos, each labelled as above.
- **Not readable:** the official Discord's channels (membership needed) and Reddit (blocked).
  YouTube videos could not be played, so only their titles, descriptions and automatic stills
  were used.
- **The game changes fast:** 26 releases in its first 16 days. Anything after version 1.25
  (10 Dec 2026) is not covered; `tools/check_updates.py` says when a newer patch is out.
- Every open question has a test any player can run:
  [research/unresolved-questions.md](research/unresolved-questions.md).

Full details: [Limitations of this research](chapters/15-sources-and-changelog.md#limitations-of-this-research).

## Check it yourself

| Tool | What it does |
|---|---|
| [`tools/strategy_math.py`](tools/strategy_math.py) | Recomputes every derived number in Part XII: `python3 tools/strategy_math.py` |
| [`tools/check_links.py`](tools/check_links.py) | Checks every link and heading anchor in the guide: `python3 tools/check_links.py` |
| [`tools/build_guide.py`](tools/build_guide.py) | Rebuilds the master table of contents, the one-page master guide, the HTML edition, the player tools, the 3D map and the sitemap |
| [`tools/build_pdf.py`](tools/build_pdf.py) | Prints the HTML edition to the PDF edition with headless Chrome |
| [`tools/render_world_map.py`](tools/render_world_map.py) | Redraws Figure 7.1, the side view of the world |
| [`tools/check_updates.py`](tools/check_updates.py) | Says whether the game has a patch the guide doesn't cover yet, and which wiki pages were edited since the snapshot: `python3 tools/check_updates.py` |
| [`tools/snapshot_wiki.py`](tools/snapshot_wiki.py) | Fetches the wiki again and lists every page that changed since the snapshot in `research/raw` |

How the guide is updated after a game patch, step by step: [MAINTENANCE.md](MAINTENANCE.md).

## Folder layout

```
SPTS-Definitive-Guide/
├── README.md            this file
├── MASTER-TOC.md        every section of every chapter, linked
├── MASTER-GUIDE.md      the whole guide on one page (generated)
├── CHANGELOG.md         versions, game changes covered, corrections
├── MAINTENANCE.md       how to update the guide after a game patch
├── chapters/            Parts I–XV
├── tables/              seven reference tables
├── research/            research notes, source register, open questions, raw wiki snapshot
├── assets/              maps, diagrams, screenshots, link-preview image
├── html/                the HTML edition, player tools and 3D map (generated)
├── pdf/                 the PDF edition (generated at each release)
└── tools/               maths, link checker, build scripts, update checks
```

## Corrections

Found a number that is wrong or out of date? Open an issue (there is a form for corrections) or a
pull request with your evidence — ideally a screenshot that shows the game's version label
(bottom-left corner of the screen). The guide records the source and confidence of every change
in the [changelog](CHANGELOG.md).
Screenshots for the guide itself are welcome too: [assets/screenshots](assets/screenshots/README.md)
says what is needed and how to submit them.

## Licence

- **Text:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Much of it is adapted
  from the [Super Power Training Simulator Wiki](https://superpowertrainingsimulator.wiki)
  (© its authors, CC BY-SA 4.0) and is shared under the same licence. Parts of that wiki are in
  turn adapted from two Fandom wikis about SPTS Classic (© their authors, CC BY-SA 3.0).
- **Code** in `tools/`: MIT, see the repository's
  [LICENSE](https://github.com/evlhfn-code/SPTS-GUIDE/blob/main/LICENSE).
- *Super Power Training Simulator* belongs to its developers. This guide is unofficial and is not
  affiliated with them or with Roblox.
