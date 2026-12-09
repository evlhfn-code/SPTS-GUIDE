# Phase 1 — Game Identification

> **Status: VERIFIED (2026-12-09).** The target of this guide is the **new / reworked
> Super Power Training Simulator** that runs at the **root place 2202352383** of
> Roblox universe **767752328**. The old game now lives in the **same universe** as a
> sub-place called **"💥SPTS Classic" (place 117251918330975)**.

## 1. The exact experience

| Field | Value | How verified |
|---|---|---|
| Official name | 💥Super Power Training Simulator | Roblox Games API `games.roblox.com/v1/games?universeIds=767752328` (read 2026-12-09) |
| Universe ID | 767752328 | `apis.roblox.com/universes/v1/places/2202352383/universe` |
| Root place ID (new game) | **2202352383** | Roblox Develop API `develop.roblox.com/v1/universes/767752328/places` |
| Canonical URL | <https://www.roblox.com/games/2202352383/Super-Power-Training-Simulator> | `canonicalUrlPath` field in Games API |
| Owner | Group **The State of Mind** (ID 4347428) | Games API `creator` field |
| Group owner | **Sathopian** (display name "Sath", user ID 107288341, account created 2016-02-01) | `groups.roblox.com/v1/groups/4347428`, `users.roblox.com/v1/users/107288341` |
| Group members | 422,106 (2026-12-09) | Groups API |
| First created | 2018-08-10 | Games API `created` |
| Last updated | 2026-12-09T03:52Z | Games API `updated` |
| Genre (Roblox) | Fighting · Simulation › Incremental Simulator | Games API |
| Server size | 30 players | Games API `maxPlayers` |
| Private servers | **Not allowed** (`createVipServersAllowed: false`) | Games API |
| Avatar type | MorphToR15 | Games API |
| Visits | 262,952,548 (2026-12-09) | Games API |
| Concurrent players | ~17,000 (2026-12-09, ~04:30 UTC) | Games API `playing` |
| Favourites | 1,387,017 | Games API |
| Votes | 419,641 up / 145,306 down (74.3 % positive) | `games.roblox.com/v1/games/votes?universeIds=767752328` |

### Places inside universe 767752328

| Place ID | Name | Created | Last updated | Role |
|---|---|---|---|---|
| **2202352383** | 💥Super Power Training Simulator | 2018-08-10 | 2026-12-09 | **New / reworked SPTS — the subject of this guide** |
| 117251918330975 | 💥SPTS Classic | **2026-11-04** | 2026-11-27 | The old game, moved into a sub-place; reached in-game with the **SPTS CLASSIC** button |
| 5399172760 | [Test] Place | 2020-07-21 | 2026-11-04 | Developer test place (not public content) |

Source: `develop.roblox.com/v1/universes/767752328/places` and
`economy.roblox.com/v2/assets/{placeId}/details` (both read 2026-12-09).

### Official store description of the new game (verbatim, 2026-12-09)

> 💥 Welcome to Super Power Training Simulator! 💥
> 👊🏻 Train your Fists and punch like Superman!
> 💪🏻 Train your Body and become Invincible!
> ✨ Train your mind to achieve psychic powers!
> ⚡️ Train your speed to the point of teleportation!
> ☄️ Take the path of Superhero or Supervillain!
> 🏆 Compete in Global Leaderboards, and much more!
>
> 🌌 The world has expanded...........
>
> 🤖 Auto Train and keep progressing with less effort!
> 🔄 Auto Rejoin and jump straight back into training!
> ⚔️ Face powerful new enemies as your strength grows!
> 🛡️ Discover new equipment and rare rewards!
> 🔓 Unlock new ways to push your training even further!
> 📜 Continue your journey through new quests, abilities, and challenges!
> 🔥 Reach training levels far beyond anything possible before!

The section after "The world has expanded" is the official summary of what the rework added.

## 2. Release timeline of the rework

| Date (UTC) | Event | Evidence | Tier |
|---|---|---|---|
| 2026-11-04 | Sub-place "💥SPTS Classic" created; [Test] Place last updated | Roblox asset API `Created` | 1 |
| 2026-11-05 | Game passes "X2 Shard Drop" and "X2 Armor Drop Chance" created | `apis.roblox.com/game-passes/v1/universes/767752328/game-passes` | 1 |
| 2026-11-06 | New badge "Completed All Sath's Quests" (ID 568470027249151) created; the 2018 badge renamed "… [Classic]" | `badges.roblox.com/v1/universes/767752328/badges` | 1 |
| **2026-11-25** | **Public launch of the new SPTS** ("Super Power Training Simulator has been rebuilt from the ground up. Same game, a lot more to do.") | Fan wiki update log "Launch — The new SPTS is live" (superpowertrainingsimulator.wiki/updates); also dated 25 Nov by spts.run | 3 |
| 2026-11-25 → 2026-12-08 | Patches 1.01 → 1.23 | Fan wiki update log | 3 |
| 2026-11-29 | Drello: "The greatest Roblox game of all time has just been revived..." (YouTube; ~307K views by 7 Dec) | Cited by spts.run | 2–3 |

The Nov 4–6 asset dates fit a pre-launch build-out. The **25 November 2026** public
launch date comes from the community update log and is consistent with the first patch
(1.01) and the 30-day private-server thank-you gift window described at launch.
No official developer-dated post was publicly reachable (see §5).

## 3. Developer and official community resources

| Resource | Identifier | Notes |
|---|---|---|
| Developer (individual) | **Sathopian** ("Sath") — Roblox user 107288341 | Also the name of the in-game quest-giver NPC **Sath** |
| Owning group | **The State of Mind** — group 4347428 | Owns the main universe |
| Sister group | **SPTS Official** — group 15762035 (also owned by Sathopian, 71,304 members) | Owns *separate* spin-off games — see §4 |
| Official Discord | Exists (the in-game text and patch notes point players to "the Discord" and "bug-reports") | Invite link not exposed publicly without Roblox login; not accessed for this guide |
| Official patch notes | Posted by the developers (Discord / in-game); mirrored with dates by the fan wiki | We use the mirror, Tier 3 |
| Roblox badges | 4 badges in the universe; 1 belongs to the new game | §6 |
| Game passes (on sale) | X2 Shard Drop (1,599 R$), X2 Armor Drop Chance (799 R$), Half Skill Cooldown (799 R$) | Roblox Game Pass API (2026-12-09) |

## 4. Every "SPTS" game and how it relates to this guide

| Game | Place ID | Owner | Relationship | In scope? |
|---|---|---|---|---|
| **💥Super Power Training Simulator** | **2202352383** | The State of Mind | **New / reworked SPTS (since 25 Nov 2026)** | **YES** |
| 💥SPTS Classic | 117251918330975 (same universe) | The State of Mind | The pre-2026 game, preserved | **NO** — only mentioned for comparison/migration |
| 🔥 SPTS : Origin | 10710676163 | SPTS Official | Separate spin-off (2022) | NO |
| 🏴‍☠️ SPTS Endless | 12603365593 | SPTS Official | Separate spin-off (2023) | NO |
| SPTS : Justice | 12782456555 | SPTS Official | Separate spin-off (2023) | NO |
| 💥 SPTS RNG | 12798970675 | SPTS Official | Separate spin-off with spins ("Tokens changed to spins") | NO |
| SPTS: Equilibrium | 16387125549 | SPTS Official | Separate spin-off (2024) | NO |
| Random Skill Battlegrounds (SPTS Edition) | 10851976157 | SPTS Official | Separate spin-off | NO |
| 💥SPTS: Reborn | 15825826816 | Liminal Games Studio | Third-party fan remake ("credit to Sathopian") | NO |
| Super Power Training Simulator 2 | 5457216123 | Donate4Robux | Unrelated copycat (1 visit) | NO |
| 💥 Super Power Training Simulator | 3688875614 | Coffee Bell | Unrelated copycat | NO |
| Super Power Grinding Simulator, Super Power Training League, Super Power Masters X, Super Power Fighting Simulator, Superhero City … | various | various | Different games with similar names | NO |

**Do not call the subject "SPTS 2".** The developer kept the original name and place ID;
the old version was renamed "SPTS Classic".

## 5. How this guide tells new-SPTS sources from Classic sources

A claim is accepted as **new-SPTS** only if at least one of these holds:

1. It comes from the Roblox API for place 2202352383 *after* 2026-11-04, or names an
   item that only exists after the rework (e.g. the "X2 Shard Drop" pass, the
   2026-11-06 badge).
2. It is dated **on or after 25 Nov 2026** *and* clearly describes the new game.
   Typical tell-tales: Shards, Gangs / monster zones, Hunt Index, Collection, Wings,
   Presence Auras, Mystery Merchant, Shard Collector, Squads / Squad Points, Bloxy
   Trophy, OG status, leg Weights named "100 LB … 10M TON", dumbbells "Weight I–VII",
   body chains, treadmills / trampolines, Auto Train / Auto Rejoin, +500 Tokens per
   minute, God Star multipliers x2,000 / x40,000 / x800,000.
3. It comes from a source that explicitly scopes itself to the new game
   (superpowertrainingsimulator.wiki: "This wiki is only about the new SPTS").

A claim is **rejected as Classic** if it comes from:

- The Fandom wikis ("Roblox Super Power Training Simulator Wiki",
  "The Super Power Training Simulator Wiki") without a post-rework date — these are
  **Classic-era**.
- Any guide, video or Reddit post dated **before 2026-11-04**.
- Anything describing the old ~5 tokens per minute, private servers, Hellfire,
  Soul Reap, Ghost Rider items, the 2018 Halloween quest, or the old token-multiplier
  table — those are Classic (Hellfire and Soul Reap are explicitly "not in the game
  right now" according to the new-game wiki).

Edge case: the new-game fan wiki says some of its text was *adapted* from Classic Fandom
pages and then rewritten. Where a value on such a page is not marked "Confirmed" /
"Tested in game", this guide treats it as lower confidence.

## 6. Badges in universe 767752328 (complete list, 2026-12-09)

| Badge ID | Name | Game | Created | Times awarded | Win rate |
|---|---|---|---|---|---|
| 568470027249151 | **Completed All Sath's Quests** | **New SPTS** | 2026-11-06 | 470 | 0.001 % |
| 2124441169 | Completed All Sath's Quests [Classic] | Classic | 2018-10-31 | 61,823 | ~0 % |
| 2124441172 | Completed Reaper Quest & Obtained Soul Reap | Classic (Halloween 2018) | 2018-10-31 | 28,774 | ~0 % |
| 2124441182 | Obtained Ghost Rider Head, Ghost Bike & Hellfire | Classic (Halloween 2018) | 2018-10-31 | 27,408 | ~0 % |

## 7. Conclusion

- **Subject:** Super Power Training Simulator (new), place 2202352383, by Sathopian /
  The State of Mind, publicly relaunched 25 Nov 2026.
- **Excluded:** SPTS Classic (sub-place 117251918330975) and all separate "SPTS: …"
  games and fan remakes.
- The guide's research cut-off is **2026-12-09** (game version 1.23, 8 Dec 2026).
