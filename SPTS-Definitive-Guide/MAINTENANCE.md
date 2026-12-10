# Maintaining the guide

How to bring this guide up to date when *Super Power Training Simulator* changes. It is written
for whoever makes the next update, a person or an agent. Each step names the tool that does the
mechanical part; the judgement (what a change means, how sure we are) stays with you.

**Steps:** [Rules](#rules) · [1. Check for a patch](#1-check-for-a-patch) ·
[2. See what changed on the wiki](#2-see-what-changed-on-the-wiki) ·
[3. Apply the patch notes](#3-apply-the-patch-notes) · [4. Apply wiki edits](#4-apply-wiki-edits) ·
[5. Record the release](#5-record-the-release) · [6. Rebuild and check](#6-rebuild-and-check) ·
[7. Publish](#7-publish) · [Daily check](#daily-check)

## Rules

They hold for every update, however small:

- **This game only.** The guide covers the rebuilt game, place 2202352383, relaunched on
  25 November 2026. Never use information about SPTS Classic or a spin-off as if it applied here,
  and never trust an old guide because it has the same title.
- **Every value has a source and a label:** T1, T1-mirror, C, P, R, R+, D or U, as defined in
  [Part XV](chapters/15-sources-and-changelog.md#reliability-tiers-and-confidence-labels). The
  wiki's own labels map to ours: two testers (Confirmed) → **C**, one tester (Stage 1) → **P**,
  "Community info" → **R**.
- **No invented values.** If no source gives a number, say that it is not documented, and add an
  open question with a test any player can run to
  [research/unresolved-questions.md](research/unresolved-questions.md). A calculation is labelled
  **D** and shows its formula.
- **No claimed testing.** Say "tested in game" only when someone did the test, and say who.
- **No exploits, scripts or third-party automation as strategy.** Record them only to label them
  ([Part XII §13](chapters/12-advanced-strategies.md#13-bugs-exploits-and-unintended-behaviour)),
  and never link to script or exploit sites or to downloads.
- **Keep the history.** Corrections go in the changelog; old statements are not rewritten silently.
- **Write a dollar sign as `\$`** (for example `400 R\$`). Two plain `$` on one line can turn the
  text between them into a maths formula; GitHub, Obsidian and the HTML edition all show `\$` as
  "\$".

## 1. Check for a patch

```
python3 tools/check_updates.py
```

It compares the newest patch on the wiki's update log with `GUIDE["game_version"]` in
`tools/build_guide.py`, the place's last publish on Roblox with `GUIDE["place_updated"]`, and the
"Updated" time of every page in the wiki's index (<https://superpowertrainingsimulator.wiki/all>)
with the index in the snapshot. Exit status **0**: nothing new. **1**: a patch the guide does not
cover, or wiki pages edited since the snapshot; both are listed. **2**: a record could not be
read; open <https://superpowertrainingsimulator.wiki/updates> and
<https://games.roblox.com/v1/games?universeIds=767752328> yourself.

A newer publish time alone is not a patch: the developer often republishes the place without
notes. Record it (step 5) when you make a release anyway.

## 2. See what changed on the wiki

```
python3 tools/snapshot_wiki.py --diff
```

It fetches every page of the wiki again (one a second), compares each with the snapshot in
[`research/raw/superpowertrainingsimulator.wiki/`](research/raw/superpowertrainingsimulator.wiki/README.md),
and prints the changed lines, the new pages and the pages that are gone. Changes to the
"More in …" lists at the foot of a page are noise; the article text is what counts.

A change on the wiki is a lead, not a fact. Read it on the live page, note its status label, and
check whether a patch note explains it. The wiki's "Last updated" times are Central European Time
(UTC+1).

Then decide whether the guide has to change. It does when an edit changes a value, requirement,
rule, name or status label that the guide states, or adds something about the game that the guide
lacks. It does not for "Last updated" lines, rewording that keeps the meaning, typo and layout
fixes, or pages about things the guide leaves out on purpose (such as the macro download). If no
patch is new and no edit changes what the guide says, stop here: change nothing and open no pull
request. Those edits are listed again next time, until a release refreshes the snapshot.

The wiki sometimes revises a patch's notes after posting them (1.24's warp rule changed the same
evening it was posted). Fetch again just before you release: `python3 tools/check_updates.py`
lists any page edited since your snapshot.

## 3. Apply the patch notes

For each missing patch, read its entry on the update log; the wiki mirrors the developer's notes,
and the official Discord needs membership. For each change that affects play:

1. Find every place where the guide states the old behaviour, for example
   `grep -rn "Sword Array" chapters tables research`.
2. Change each one and cite the patch, for example "(1.24) [S10]".
3. Add a row for the patch to a patch table in the new version's section of Part XV, as
   [version 1.3 did for 1.25](chapters/15-sources-and-changelog.md#changes-to-documented-mechanics-game-patch-125).

If a note is too vague to act on ("an exploit was fixed"), say so rather than guess, and add an
open question if it matters for play.

## 4. Apply wiki edits

Change the guide where the article text changed, with the label the wiki gives. When the wiki
corrects something the guide repeated, list the correction in the changelog, and if two sources
disagreed, add a resolved conflict (the F series) to the open questions. Then save the new
snapshot, so the next comparison starts from here:

```
python3 tools/snapshot_wiki.py --update
```

and write the capture time into the snapshot's README.

## 5. Record the release

1. Update `GUIDE` in `tools/build_guide.py`: `version`, `research_closed`, `game_version` and
   `place_updated`.
2. Update the version line at the top of [README.md](README.md).
3. Add a section above the previous version in [CHANGELOG.md](CHANGELOG.md), and a fuller one in
   [Part XV](chapters/15-sources-and-changelog.md#changelog), with the same fields: guide version,
   research date, game version, changes to mechanics, new information, corrections, what is still
   open.
4. Update the reading dates of the sources you re-read (S01, S10–S19 in Part XV), and the
   Limitations item about how fast the game changes.

## 6. Rebuild and check

```
python3 tools/build_guide.py            # MASTER-TOC.md, MASTER-GUIDE.md, html/index.html,
                                        # html/tools.html, html/map.html and ../sitemap.xml
python3 tools/check_links.py            # every link and heading anchor
python3 tools/strategy_math.py          # when Part XII's inputs changed
python3 tools/render_diagrams.py        # only when a Mermaid diagram changed (needs mermaid-cli)
python3 tools/render_world_map.py       # when Figure 7.1's places or numbers changed
python3 tools/build_pdf.py              # once per release, last (needs Chrome or Chromium)
```

The HTML edition needs pandoc 2.11 or later (`--no-html` skips it). `python3 tools/build_guide.py
--check` exits 1 when a generated file is out of date. Commit the sources and the generated files
together.

What follows the guide by itself, and what you change by hand:

- **Player tools** (`html/tools.html`): the checklist and the calculator read their items and
  numbers from the tables and Chapter 10 at build time. If a table they read moves or no longer
  adds up, the build stops and says which; fix the table or `tools/player_tools.py`.
- **3D world map** (`html/map.html`): what each place is, trains and holds comes from Chapter 7's
  tables at build time, and so does what *Find a place* searches. *Where* it is comes from
  `LAYOUT` in `tools/world_map.py`, traced by hand ([research/map-layout.md](research/map-layout.md)).
  A new place in Chapter 7 stops the build until it has an entry there: a position, or
  `unplaced` with the reason, which lists it as "not on the map". The HTML edition puts a map pin
  after each placed place in Chapter 7's tables; if one has no row there, the build stops too.
- **Figure 7.1** (`assets/maps/world-schematic.svg`): its names and numbers are copied into
  `tools/render_world_map.py`. Change them there and run it; `--check` says whether the SVG
  is current.
- **PDF edition** (`pdf/`): a large binary file, so it is made once per release rather than on
  every edit. With `pikepdf` installed it is compressed to about a third of its size.

## 7. Publish

- **Pull request:** put the update on its own branch and open a pull request; don't push straight
  to `main`.
- **GitHub Pages:** switched on since 9 December 2026, so every merge to `main` republishes the
  guide at <https://evlhfn-code.github.io/SPTS-GUIDE/>. The repository root has a `.nojekyll`
  file and an `index.html` that opens the HTML edition, so Pages serves the repository as it is.
  If Pages is ever switched off, these settings switch it back on: *Settings → Pages → Build and
  deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save*. The
  edition's links to files it does not contain (scripts, the licence, the raw snapshot) point to
  GitHub; `--link-base relative` builds a copy for offline use instead.
- **Link previews:** the HTML edition and the root page carry Open Graph tags, so a link shared
  in Discord or elsewhere shows the title, a description and `assets/social-card.png`. The image
  carries no version number; `tools/html-template/social-card.html` says how to redo it.

## Daily check

A scheduled Claude Code task runs every day at 20:37 UTC (until 10 December 2026, every
Monday). It runs step 1. If the game has a patch the guide does not cover, or wiki edits change what the guide says
(step 2), it works through steps 2–6 on a new branch and opens a pull request for review; it never
merges. When nothing is new, it changes nothing. Its runs arrive in a Claude Code session called "SPTS guide maintenance", which was
started with this repository attached so that it can push; keep that session. The task can be
paused or deleted from Claude's list of scheduled tasks.

Releases stack. If an earlier release is still waiting in an open pull request, the task builds
on that pull request's branch, not on `main`. If it opened that pull request itself, it adds to
it; otherwise it opens its own and says at the top that it must be merged after the earlier one.
Merge them oldest first, with a merge commit, as pull request #1 was. A squash or rebase merge
copies the earlier commits instead of merging them, so the newer pull request can then conflict
with `main`.

---

Related: [CHANGELOG.md](CHANGELOG.md) ·
[Part XV — Sources, limitations and changelog](chapters/15-sources-and-changelog.md) ·
[Unresolved questions](research/unresolved-questions.md)

Up: [README](README.md)
