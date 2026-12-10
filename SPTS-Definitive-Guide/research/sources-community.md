# Community and official-channel sources: new SPTS (Nov 2026 onward)

> **Compiled 2026-12-09** (all checks run 04:27–04:45 UTC).
> **Scope:** the **new** Super Power Training Simulator (place 2202352383, universe 767752328),
> relaunched 25 Nov 2026. These are **not used as content sources** here: YouTube, the
> new-game fan wiki (superpowertrainingsimulator.wiki), the Classic-era Fandom wikis, SPTS
> Classic content, and the separate spin-off games. The one exception is §3.5, which quotes
> a few patch notes the new-game fan wiki mirrors. They are labelled as second-hand.
> **Raw responses** (JSON/HTML) stayed in the research working folder and are not part of
> this repository. The access log in §1 lists every URL that was queried.
>
> **Tiers** (same scale as `game-identification.md`): **1** = Roblox/Discord platform data or the
> developer's own words · **2** = direct observation by a community tool or by us ·
> **3** = secondary or fan-run site.

## 0. Bottom line

1. **The official community hub is the Discord server `discord.gg/spts`.** Its name is
   "SPTS" (guild 497299961688621056). Discord describes it as *"The official Roblox community
   discord server for Super Power Training Simulator! Made by Sath!"* On 2026-12-09 it had
   **≈42,990 members and ≈6,100–6,500 online**. We could not read anything inside it, because
   that needs a logged-in member account. On 2026-12-10 copies of the 1.24 and 1.25
   announcements were supplied to the guide (S47 and S48, kept in `raw/supplied/`); both match
   the wiki's mirror (S10).
2. **We found no public post by the developer about the rework anywhere else.** Sath's X
   account shows nothing newer than Oct 2018 to logged-out visitors. There are no DevForum
   posts, no Roblox group shout, and no experience event for the launch. The group wall
   endpoint is gone (404), and the group forums and social links need a Roblox login.
3. **We could not reach Reddit.** Reddit blocks this network: HTTP 403 "blocked by network
   security", and old.reddit redirects to the login page. The web-search tool returned no
   reddit.com results for any query. We did **not** try to get around the block. Reddit is
   an open gap.
4. **Roblox's public catalogue APIs** (developer products, game passes, events, servers) are
   the best Tier-1 evidence we found. They back the 25 Nov 2026 launch date and the new
   token-pack sizes, and they show products that the patch notes mention: Starter Packs and
   gift passes.
5. **None of the six known values is contradicted by official data.** We found one community
   dispute (whether VIP doubles the 500 Tokens/minute) and one nuance (servers hold 30 but
   matchmaking fills them to about 20). See §7.

---

## 1. Access log (what could and could not be reached)

| Channel | Endpoint tried | Result (2026-12-09) |
|---|---|---|
| Discord invite API | `https://discord.com/api/v9/invites/spts?with_counts=true` | **200**: server "SPTS" (details in §3.1) |
| Discord Server Discovery | `https://discord.com/servers/spts-497299961688621056` | **200**: public listing |
| Discord widget | `https://discord.com/api/guilds/497299961688621056/widget.json` | 403 `"Widget Disabled"` |
| Discord preview / welcome screen | `…/api/v9/guilds/497299961688621056/preview`, `…/welcome-screen` | 401: login needed |
| Discord channels and messages | — | **Not accessed.** Needs a member account. Nothing in this file comes from inside the server. |
| Roblox group wall | `https://groups.roblox.com/v2/groups/4347428/wall/posts?limit=100&sortOrder=Desc` | **404** `{"errors":[{"code":0,"message":""}]}`; v1 gives 404 `"NotFound"` |
| Roblox community forums | `https://groups.roblox.com/v1/groups/4347428/forums`; Open Cloud `apis.roblox.com/cloud/v2/groups/4347428/forum-categories` | 401 `"Authentication token is missing"` / 403 (API key needed) |
| Roblox social links (game and group) | `games.roblox.com/v1/games/767752328/social-links/list`, `groups.roblox.com/v1/groups/4347428/social-links` | 401: login needed. The group reports `hasSocialModules: true`, so links exist. |
| Roblox group info / shout | `groups.roblox.com/v1/groups/4347428` | 200: `shout: null` |
| Roblox experience events | `https://apis.roblox.com/virtual-events/v1/universes/767752328/virtual-events` | **200 with no auth**: 1 event (§3.3) |
| Roblox developer products | `https://apis.roblox.com/developer-products/v2/universes/767752328/developerproducts?limit=50` (2 pages) | **200 with no auth**: 73 products (§3.2) |
| Roblox game passes | `https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=50` | 200: 3 passes |
| Roblox public server list | `https://games.roblox.com/v1/games/2202352383/servers/Public?limit=100&sortOrder=Desc` (8 pages) | 200 (§4) |
| X / Twitter | `https://x.com/sathopian` | 200 for the logged-out profile only. The timeline beyond a few 2018 posts needs login. |
| Roblox DevForum | `https://devforum.roblox.com/search.json?q=…` | 200. The Sathopian profile JSON gives 403. |
| Reddit | `www.reddit.com/search.json?q=…`; `www.reddit.com/r/roblox/search.json?q=spts&restrict_sr=1&sort=new` | **403 "You've been blocked by network security"**. old.reddit gives 302 to login, and WebFetch "unable to fetch from www.reddit.com". Not worked around. |
| Bluesky | `public.api.bsky.app/xrpc/app.bsky.feed.searchPosts` | 403 |
| Fandom discussions and comments | `wikia.php?controller=DiscussionThread&method=getThreads` and `DiscussionPost&method=getPosts&containerType=ARTICLE_COMMENT` on 3 SPTS Fandom wikis | 200 (§2, S12–S14) |
| progameguides.com, en.namu.wiki, top.gg, disboard.org | article / listing pages | 403 (bot protection). We used search-engine snippets instead. |
| Wayback Machine | `web.archive.org/web/20261116133323/…/games/2202352383` | Connection reset by the egress proxy. Not retried. |

---

## 2. Sources table

| # | Source | URL | Type | Date | What it says | Tier |
|---|---|---|---|---|---|---|
| S1 | Discord invite API, vanity `spts` | https://discord.com/api/v9/invites/spts?with_counts=true | Official (platform data) | read 2026-12-09 04:30 and 04:39 UTC | Server **"SPTS"**, guild 497299961688621056, vanity `spts`. Description *"The official Roblox community discord server for Super Power Training Simulator! Made by Sath!"* **42,990 → 42,994 members, 6,184 → 6,116 online.** Landing channel `👋│welcome`. Community server with announcement channels (`NEWS`), a welcome screen, and Discovery listing. Boost tier 3 (104 boosts), server tag "SPTS". | 1 |
| S2 | Discord Server Discovery page | https://discord.com/servers/spts-497299961688621056 | Official (platform) | read 2026-12-09 | Same description. **42,971 members / 6,450 online.** Categories: Entertainment, Gaming. | 1 |
| S3 | Discord Bot List listing "SPTS" | https://discordbotlist.com/servers/spts | Third-party directory | listed 2023-05-16; read 2026-12-09 | 42,933 members / 6,779 online. Member history **41,200 (7 Dec) → 42,062 (8 Dec) → 42,933 (9 Dec)**. Listing text says the server is "hosted by OP Games Corporation and Sath" (not verified). Linked to Bloxscape id `spts-origin`. | 3 |
| S4 | Roblox developer products (universe 767752328) | https://apis.roblox.com/developer-products/v2/universes/767752328/developerproducts?limit=50 | Official (Roblox catalogue) | read 2026-12-09 | 73 products with names, prices and created/updated timestamps. Includes new token packs, Starter Packs, gift passes, "(Classic)" VIP, and an unreleased "Demon Pact Contract". See §3.2. | 1 |
| S5 | Roblox game passes | https://apis.roblox.com/game-passes/v1/universes/767752328/game-passes?passView=Full&pageSize=50 | Official | read 2026-12-09 | Official descriptions of X2 Shard Drop, X2 Armor Drop Chance and Half Skill Cooldown. See §3.2. | 1 |
| S6 | Roblox experience events | https://apis.roblox.com/virtual-events/v1/universes/767752328/virtual-events | Official | event 2026-10-24 → 2026-11-15 | Only event: "🎃 Halloween Event 🎃" ("Grim Reaper's Quest & Ghost Rider Contract!"). This is **Classic-era content from before the relaunch**. No launch event exists. | 1 |
| S7 | Roblox public server list | https://games.roblox.com/v1/games/2202352383/servers/Public?limit=100&sortOrder=Desc | Official (platform data); our sampling | read 2026-12-09 | Every sampled server shows `maxPlayers` 30. The busiest public servers hold **20** players (max seen: 24). See §4. | 1/2 |
| S8 | Roblox group "The State of Mind" | https://groups.roblox.com/v1/groups/4347428 | Official | read 2026-12-09 | 422,108 members. Description *"Thank you very much for playing my games!"* `shout: null`. Wall 404, forums and social links need login. | 1 |
| S9 | X account @sathopian | https://x.com/sathopian | Official (developer's own account) | profile read 2026-12-09; newest visible post 2018-10-21 | 89 posts, 3,014 followers. Bio: *"a beginner game developer from Thailand."* The 2018 DevForum credits link to this account. **No 2026 post is visible logged-out.** | 1 |
| S10 | Roblox DevForum search | https://devforum.roblox.com/search?q=%22super%20power%20training%20simulator%22%20order%3Alatest | Developer forum | newest SPTS mention 2024-03-26 | **Nothing about the 2026 rework**, including searches for "SPTS" and "power training" after 2026-10-01. Sathopian's profile cannot be viewed logged-out (403). | — |
| S11 | DevForum "Super Power Training Simulator - Credits" | https://devforum.roblox.com/t/super-power-training-simulator-credits/190692 | Developer forum (background) | 2018-10-19 | Credits *"@Sathopian - Owner, Game Director, Scripter"* and *"@RuizuKun_Dev - Co-Owner, Scripter, UX Designer"* (original 2018 team). Credits for the 2026 rebuild are unknown. | 1 (historical) |
| S12 | Fandom discussions, roblox-super-power-training-simulator.fandom.com | https://roblox-super-power-training-simulator.fandom.com/f | Fandom forum | 137 threads, newest **2023-07-16**; newest comments 19 and 21 Nov 2026 | No discussion of the new game. See §5 for the two late-Nov comments. | 3 |
| S13 | Fandom discussions, spts.fandom.com | https://spts.fandom.com/f | Fandom forum | 11 threads, newest **2025-02-09**; comments up to 25 Nov 2026 | No discussion of the new game. One comment on 22 Nov 2026 asks where current information is. | 3 |
| S14 | Fandom thread "Why is the game classic now?" | https://roblox-super-power-training-simulator.fandom.com/f/p/4400000000000044909 | Fandom forum (historical) | 2022-08-25 / 08-27 | The original game was renamed "SPTS Classic" in Aug 2022. Reply: *"Sath announced SPTS R (Remake/Revamp) which is being developed by Sathopian and Sathopian only … SPTS 2 is still a thing, though currently paused in development."* Background for dating sources (§8). | 3 (historical) |
| S15 | RoWatcher player-count tracker | https://rowatcher.com/games/767752328/super-power-training-simulator/dying | Third-party stats | read 2026-12-09 | *"17K players online · 7-day average 14K · 30-day average 4K · 30-day change +897.0%."* *"All-time peak 21K on 2026-12-08"* (within RoWatcher's 248 days of tracking only). Verdict: "Surging". | 2 |
| S16 | ProGameGuides, "Super Power Training Simulator Codes (December 2026)" | https://progameguides.com/roblox/super-power-training-simulator-codes/ | Gaming news/guide site | updated 2026-12-06 | Search snippet: *"no active Super Power Training Simulator codes as of December 6, 2026, and no confirmed code redemption system"*. Tells readers to follow the official Roblox community and Discord. Page itself returned 403. | 3 |
| S17 | Earnaldo, "Are There Any Super Power Training Simulator Codes?" | https://earnaldo.com/blog/super-power-training-simulator-codes | Blog on a Robux-reward site | updated 2026-12-01 | No codes. It removed ten fake codes ("TRAINHARD2026, SUPERSPEED, POWERUP, LAUNCH, NEWYEAR, FIRSTUPDATE, MILESTONE and BETA appear in no genuine archive anywhere"). **Outdated:** it still names place 2202352383 "💥SPTS Classic" and repeats an old community-wiki claim that Sath "abandoned SPTS for another project". | 3 |
| S18 | spts.run (fan-run guide) | https://spts.run/updates/ · https://spts.run/calculator/ | Fan guide (built from other sources) | 2026-12-07 | *"I could not find a Discord invite for the main game … so I do not list one."* That is **wrong**: see S1. It also says the new game *"pays 500 Tokens a minute outside the Safe Zone, doubled by VIP"*, which is **disputed** by S19. | 3 |
| S19 | superpowertrainingsimulator.com "New SPTS Wiki" (one player's site) | https://superpowertrainingsimulator.com/wiki/new/tokens | Player-run fan site; marks rows "Checked in game" or "Community" | Dec 2026 | Rows marked "Checked in game": *"You get 500 tokens every minute while you are online and outside the safe zone. VIP does not change it."* Its Robux-pack table matches the official product names in S4. It also lists God Stars x2,000 / x40,000 / x800,000, marked "Community" (not tested by the author). | 3 |
| S20 | superpowertrainingsimulator.org (fan-run guide) | https://superpowertrainingsimulator.org/versions/classic/ | Fan guide | 2026-12-07 | FAQ: *"Does progress carry over between Classic and the new SPTS? … No source says how saves are shared between the two places."* Also lists God Stars x2,000 / x40,000 / x800,000, sourced to "2 sources". | 3 |
| S21 | super-power-training-simulator.wiki, "Update: What Changed" | https://www.super-power-training-simulator.wiki/community/super-power-training-simulator-update | Fan guide | 2026-12-02 | *"The reboot also awards 500 Tokens every minute outside the safe zone."* *"You can still access SPTS Classic within the experience."* Gives the Halloween event dates as Oct 24 – Nov 15. | 3 |
| S22 | Script-hub listings (titles only, **not opened**) | rscripts.net, cheatermad.com (deliberately not linked) | Exploit sites | undated | Listings advertise "auto farm" scripts for SPTS, one slugged "new version auto farm". Noted only (§6). | — |

Not used: SPTS: Legends Discord (`discord.com/servers/spts-legends-1505634952283160878`), SPTS:AU and Crystal
Studios (SPTS: Custom). These are servers for **other** games and are not part of the new SPTS.

---

## 3. (a) Developer and official statements

### 3.1 The official Discord (S1–S3)

- **Invite:** **`https://discord.gg/spts`**, a permanent vanity URL. The server name is
  **"SPTS"** and the guild ID is 497299961688621056. The ID dates the server's creation to
  **2018-10-04**, the same day as Sath's X post saying he would post SPTS fixes and updates
  there.
- **Official self-description:** *"The official Roblox community discord server for Super Power
  Training Simulator! Made by Sath!"* (Discord invite API, 2026-12-09).
- **Size:** 42,990 members and 6,184 online at 04:30 UTC; 42,994 and 6,116 at 04:39 UTC
  (2026-12-09). Discord Bot List's daily figures suggest it is gaining **about 850–870
  members a day** in early December 2026 (41,200 → 42,062 → 42,933).
- **Setup:** Community server with announcement channels and a welcome screen, listed in
  Server Discovery. Verification level 1 (a verified e-mail is needed to chat).
- **Why it matters:** the new-game patch notes mirrored by the fan wiki send players to "the
  Discord" for missing purchases and to "bug-reports" for controller feedback (§3.5). That
  fits this server being where patch notes and bug reports go. *This is an inference: we
  could not see the channel list.*
- **Caveat:** Discord Bot List links this server to "SPTS: Origin" on Bloxscape. Sath's
  spin-off games may share it. Anything quoted from this Discord should be checked to be
  about the main game.

### 3.2 Official catalogue text and timestamps (S4, S5)

These are Roblox-hosted product names and descriptions written by the developer. Times are UTC.

**Launch-day evidence (supports 25 Nov 2026):**
- Two of the three game passes (X2 Shard Drop and X2 Armor Drop Chance) were last edited on
  **2026-11-25 10:37**. Half Skill Cooldown was last edited on 2026-08-05.
- Three legacy token packs ("Buy 200/1100/2600 Tokens (x2 for VIP)") were edited on
  **2026-11-25 17:51**. The other legacy packs were edited on 2026-11-24 12:35.
- Six **"(Classic)" VIP subscription** products ("Buy/Gift +1 Week / +1 Month / +3 Month VIP
  Subscription (Classic)") were **created on 2026-11-25 18:30**. This fits Classic staying
  playable and sold separately from launch day.
- New store thumbnails were uploaded on **2026-11-28** (asset IDs 116852214719039 and
  92526692226668).

**New-game token packs (created 2026-11-15 09:20, before launch):**

| Price | "Buy … Tokens (x2 for VIP)" | VIP-side product "Buy … Tokens" | Old 2018 pack at the same price |
|---|---|---|---|
| 100 R\$ | 24,000 | 48,000 | 200 / 400 |
| 400 R\$ | 132,000 | 264,000 | 1,100 / 2,200 |
| 800 R\$ | 312,000 | 624,000 | 2,600 / 5,200 |
| 1,600 R\$ | 720,000 | 1,440,000 | 6,000 / 12,000 |
| 3,200 R\$ | 1,680,000 | 3,360,000 | 14,000 / 28,000 |
| 5,000 R\$ | 3,600,000 | 7,200,000 | 30,000 / 60,000 |

The new packs are **120×** the 2018 packs. Matching "Gift …" products exist. The 2018 packs
are still on sale, presumably for Classic.

**Other official products:**
- **Starter Packs**, created **2026-12-01 04:12**: "Starter Pack 1 (+24K Tokens)" **9 R\$**,
  "Starter Pack 2 (+4 Days VIP)" **19 R\$**, "Starter Pack 3 (+1 Week VIP and +48K Tokens)"
  **49 R\$**.
- **VIP subscription:** +1 Week 400 R\$, +1 Month 800 R\$, +3 Month 1,500 R\$. Gift versions
  exist.
- **Gift a game pass**, created **2026-12-06 10:20**: "Gift X2 Shard Drop Pass" 1,599 R\$,
  "Gift X2 Armor Drop Chance Pass" 799 R\$, "Gift Half Skill Cooldown Pass" 799 R\$. Official
  description: *"A gift for another player in your server: they get X2 Shard Drop in Super
  Power Training Simulator for good."*
- **"Exclusive Item Tier 1–5"** (399 / 799 / 1,499 / 2,999 / 4,999 R\$), created
  2026-11-05. The products do not say what they sell. They probably belong to the in-game
  "Exclusive Shop" that the mirrored patch notes mention (1.15, 27 Nov). *Inference.*
- **Not for sale:** "Demon Pact Contract" was **created 2026-12-08 07:01** and has no price.
  Its purpose is unknown, so the guide should not speculate. "💀Ghost Rider🔥 Contract" (the
  2018 Halloween product) was edited 2026-11-18 and is not for sale.

**Official game-pass descriptions:**
- **X2 Shard Drop** (1,599 R\$, created 2026-11-05): *"Get double the Shards from every NPC you
  defeat! Every Shard drop is multiplied by 2, so you earn twice as much from the same grind."*
- **X2 Armor Drop Chance** (799 R\$, created 2026-11-05): *"Double your chance of armor drops
  from every monster you defeat! Collect Helmets, Shoulders, Body, Hands and Legs twice as fast
  and complete your armor sets sooner."*
- **Half Skill Cooldown** (799 R\$, the 2018 text, last edited 2026-08-05): *"This will make you
  launch your skills 2X Faster … IT MAKES YOU ATTACK FASTER NOT MAKE YOU TRAIN FASTER"*.

### 3.3 Roblox experience event (S6)

- "🎃 Halloween Event 🎃", subtitle "Limited Skills & Items", description *"Grim Reaper's Quest
  & Ghost Rider Contract!"*. It ran 2026-10-24 10:55 → 2026-11-15 10:55 UTC and was created
  2026-10-24 by The State of Mind on place 2202352383.
- This event ran **before** the relaunch and contains Classic items (Soul Reap and Ghost
  Rider are not in the new game). **Do not list it as a new-SPTS event.**
- The API still reports `eventStatus: "active"` on 2026-12-09, after the end date. Treat
  that as a stale flag.

### 3.4 Developer accounts

- **X @sathopian (S9):** 89 posts and 3,014 followers. The newest post visible to logged-out
  visitors is 2018-10-21, *"Next Version Update Log [ V 1.6 ] + Added Killing Intent …"*. The
  first SPTS post was 2018-10-04: *"[Super Power Training Simulator] I'll keep posting all the
  bugs, glitches and features I've fixed and added in here!"*. **No 2026 activity is visible
  without login.** We found no separate official SPTS account on X.
- **DevForum (S10, S11):** no thread about the rework.
- **Roblox group (S8):** no shout. The description is unchanged (*"Thank you very much for
  playing my games!"*). The wall endpoint returns 404, which suggests the wall is disabled or
  has been replaced by Roblox community forums. The forums need login.

### 3.5 Developer statements we only have second-hand

These come from the patch-note mirror on the new-game fan wiki. We could not check them
against the Discord originals. Quote them only with that label.

- 28 Nov 2026 (1.16): *"Early players, this one is for you! … Everything you earned before
  this update is 100% yours to keep. From now on the grind hits harder, but every stat you earn
  is worth way more."* The same note says the Shard counter *"came from player suggestions"*.
- 1 Dec 2026 (1.18): *"If a purchase ever goes missing, report it in the Discord with your
  username and the time of the purchase."*
- 3 Dec 2026 (1.19): *"console players, tell the developers in bug-reports what works and what
  doesn't."*
- 6 Dec 2026 (1.20): *"The developers say bigger updates with new content are on the way."*
- Launch (25 Nov): *"The launch post said 31 quests"*. The fan wiki now counts 60 main quests
  in 30 tiers.

We found no developer source for a Christmas update or for any date. The only claims about
one are YouTube comments, which are out of scope.

---

## 4. (b) Player-reported mechanics and discoveries

We could not open the places where players usually post discoveries (Discord channels and
Reddit). What we could see:

- **Servers fill to about 20, not 30** (our sampling via the official API, 2026-12-09 ~04:35
  UTC). Across the 800 busiest public servers (10,097 players, about 60% of the 16.9K
  online), every server shows `maxPlayers` **30**. **139 servers had exactly 20 players, only
  11 had 21–24, and none had more than 24.** Roblox matchmaking therefore seems to stop
  placing strangers at 20 and leave the rest for friends joining. *The cause is an
  inference.*
- **The player base is growing fast** (RoWatcher, S15). The 30-day average is 4K and the 7-day
  average 14K, a +897% change. The peak was 21K concurrent on 2026-12-08, with about 17K
  online on 2026-12-09.
- **Fan sites disagree on VIP and the 500 Tokens/minute** (S18 vs S19):
  - spts.run, 7 Dec: *"The new game pays 500 Tokens a minute outside the Safe Zone, doubled by
    VIP."*
  - superpowertrainingsimulator.com, which marks this row "Checked in game": *"500 tokens every
    minute … VIP does not change it."*
  - The fan wiki says both: its FAQ says *"VIP doubles the quest rewards"* and its glossary
    says VIP *"doubles tokens"*.
  - The official product names prove only that VIP doubles **Robux token purchases**. **This
    needs an in-game check.**
- **"Suicide farming" was nerfed.** Players were deliberately dying in Body Toughness areas
  to farm. The mirrored 1.16 note (28 Nov) says this *"is a lot slower now"*, because a
  killed player no longer returns to AFK training.
- **Weekly quest totals differ between fan sites:** 425,000 (850,000 with VIP) on
  superpowertrainingsimulator.com against 432,500 (865,000) on the fan wiki. This is minor
  but worth re-checking.
- **The Robux-pack numbers are confirmed.** The token amounts that players list on
  superpowertrainingsimulator.com (24,000 … 3,600,000; doubled with VIP) match the official
  product names in §3.2.

---

## 5. (c) Real player questions and complaints (FAQ candidates)

Each item says where the question appears. Dates are of the evidence. Several of the
questions are **perennial**: they appear in older Classic-era threads and the new game keeps
raising them.

| # | Question / complaint | Evidence | Suggested answer (confidence) |
|---|---|---|---|
| Q1 | "What is the official SPTS Discord? The link on the game page doesn't show for me." | Fandom, 2020-10-21 (*"Can anyone please link me the SPT discord?"*) and 2021-04-29 (*"dont say the thing in the game page cuz for some reason it doesnt show me it"*). spts.run still could not find it on **2026-12-07** (S18). | **discord.gg/spts**, server "SPTS". The game's social links are hidden from logged-out visitors and need a Roblox login to see. (High) |
| Q2 | "Are there codes? Some sites list codes." | ProGameGuides (6 Dec 2026) and Earnaldo (1 Dec 2026). Earnaldo removed ten fake codes. | There is no code system. Ignore code lists and never enter account details on code sites. (High) |
| Q3 | "Can I get a private / VIP server?" | Fandom threads asking for "VIP server links", 2020–2023. | Not in the new game: the Roblox API reports private servers disabled. The fan wiki mirror says buyers of private servers in the 30 days before launch got 60,000 Tokens. (High for "no"; medium for the gift detail) |
| Q4 | "Is SPTS dead or abandoned? Will it be updated?" | Fandom threads 2019–2024 (*"abandoned?"*, *"This game is dead"*). Earnaldo still repeats on 1 Dec 2026 the claim that Sath "abandoned SPTS". | It was relaunched on 25 Nov 2026 with patches almost daily since. The developers (mirrored) say bigger updates are coming. Player count is up roughly 10× in a month (RoWatcher +897%, S15). (High) |
| Q5 | "The wiki is outdated. Where is the current information?" | Fandom comments: 19 Nov 2026, *"Its outdated and they wont let us update it"*; 22 Nov 2026, *"Where is the current information on …"*. | The Fandom wikis cover Classic. Point readers to this guide and say clearly which version a page covers. (High) |
| Q6 | "Does my Classic progress carry over?" | superpowertrainingsimulator.org FAQ, 7 Dec 2026: *"No source says how saves are shared."* | Stats do not transfer. Classic saves give the Bloxy Trophy and an OG/Classic title, and Classic is still playable through the SPTS CLASSIC button. This comes from the launch notes the fan wiki mirrors, not a primary source. (Medium-high) |
| Q7 | "Does VIP double the 500 Tokens a minute?" | Conflicting fan sites (§4). | Unresolved. Test it in game before stating it. (Low) |
| Q8 | "Which 'SPTS' is the real one? (Origin, Legends, Reimagined …)" | Many look-alike games. Discord Bot List even links the official Discord to "spts-origin". | The main game is place 2202352383 by The State of Mind. Classic is inside it. Everything else is a separate game. (High) |
| Q9 | "I bought Tokens and didn't get them." | Mirrored 1.18 note (1 Dec 2026). | Report it in the official Discord with your username and the time of purchase. The developers have a refund tool, and saves are now written right after each purchase. (Medium, second-hand) |
| Q10 | "Why are servers only ~20 players if the max is 30?" | Our server sampling (§4). | Matchmaking fills to about 20. Join friends to use the remaining slots. (Medium: observation plus inference) |
| Q11 | "I get kicked for being idle (Error 278)." | Mirrored 1.13 (26 Nov) and 1.22 (7 Dec) notes. | Auto Rejoin now also follows Roblox's idle clock, and the idle rejoin happens after 15 minutes. (Medium, second-hand) |

---

## 6. (d) Bugs and exploits mentioned (noted only, not described)

- **Exploit scripts are advertised.** Script-hub sites (rscripts.net, cheatermad.com) list
  "auto farm" scripts for SPTS, one labelled for the "new version". We did not open them.
  Running them breaks Roblox's Terms of Use and risks malware and bans. The game already has
  built-in Auto Train and Auto Rejoin.
- **Fixes and anti-cheat steps in the mirrored patch notes:**
  - an "Energy Sphere exploit" fixed (1.23, 8 Dec);
  - "new moderator tools and more protection against cheating", and ban messages that now
    say why and where to appeal (1.21, 6 Dec);
  - other players can no longer push AFK players off their training spot (1.18 and 1.23);
  - after respawning, players must walk before attacking other players (1.23);
  - "suicide farming" slowed (1.16);
  - Tokens bought just before switching servers could be lost (fixed in 1.18).
- **Data quirks:**
  - The Roblox event API still flags the ended Halloween event as `active` (§3.3).
  - The group wall API returns 404.
  - Neither is a game bug, but both can mislead automated sources.

---

## 7. Check against the guide's known values

| Known value | What this research found | Verdict |
|---|---|---|
| New game launched **25 Nov 2026** | Official catalogue timestamps cluster on 24–25 Nov: two passes edited 25 Nov 10:37, token packs edited 24 Nov 12:35 and 25 Nov 17:51, six "(Classic)" VIP products created 25 Nov 18:30 UTC. RoWatcher shows the surge (30-day average 4K against 7-day 14K). No dated developer post could be reached. | **Consistent.** The Tier-1 evidence is circumstantial. |
| **+500 Tokens/minute** outside the Safe Zone | No official text could be reached. All community sites say 500 a minute outside the Safe Zone. **They disagree on whether VIP doubles it** (§4). | **Consistent**, but the VIP interaction is unresolved. |
| **No private servers** | `createVipServersAllowed: false` (Games API, 2026-12-09). Fan sites agree. | **Consistent** |
| **30-player servers** | All 800 sampled servers report `maxPlayers` 30, **but public servers fill to about 20** (max seen 24). | **Consistent.** Add the fill-level nuance. |
| God Stars **x2,000 / x40,000 / x800,000** | spts.run, superpowertrainingsimulator.org and superpowertrainingsimulator.com list the same values. Each marks them as taken from other sources rather than tested. No official source. | **Consistent** at community level |
| Classic via the **"SPTS CLASSIC" button** | The Classic sub-place exists (last updated 27 Nov 2026). "(Classic)" VIP products were sold from launch day. Every community source says Classic is reached inside the experience. | **Consistent** |

**Contradictions found elsewhere** (not against the six values):
- spts.run (7 Dec) says no Discord invite exists. **This is wrong:** discord.gg/spts.
- Earnaldo (1 Dec) still calls place 2202352383 "💥SPTS Classic" and repeats the claim that
  the developer abandoned the game. **Both are outdated.**
- A NamuWiki snippet (page not reachable, 403) still says *"there will be no more updates and
  … they will be creating Spts 2"*. **This dates from before the relaunch.**
- Discord Bot List says "OP Games Corporation and Sath" host the server. The owner group on
  Roblox is "The State of Mind". This is unverified listing text.

---

## 8. Background for dating sources: the name "SPTS Classic" before Nov 2026

Three pieces of evidence suggest the **original game at place 2202352383 was itself called
"SPTS Classic" from about Aug 2022 until the relaunch**:
- the Fandom thread "Why is the game classic now? Why it got renamed to spts classic?"
  (25 Aug 2022), with the reply quoted in S14;
- Earnaldo's 20 Aug 2026 check, which "resolved the game to place 2202352383 (SPTS Classic,
  universe 767752328)";
- script-hub listings titled "💥SPTS Classic".

Since late Nov 2026, place 2202352383 is the new game and **"SPTS Classic" is the separate
place 117251918330975**. **So a pre-Nov-2026 source saying "SPTS Classic" at place
2202352383 means the old game.** We could not confirm this through the Wayback Machine (the
proxy connection was reset).

---

## 9. Gaps and leads not followed

- **Reddit:** blocked from this network (403), and not indexed by the search tool. **We have
  no Reddit evidence either way.** Someone with normal Reddit access should search r/roblox
  for "SPTS" and "Super Power Training Simulator", sorted by new, from 2026-11-20 onward.
- **Discord channels** (announcements, patch notes, bug reports, FAQ): need a logged-in
  member account. This is the most valuable source we could not read. The official patch
  notes probably live there.
- **The Roblox group's forums and social links** need a Roblox login.
- **X:** posts beyond the logged-out profile need login. No 2026 activity was visible.
- **YouTube comments** (for example, viewers saying the developers promised a pre-Christmas
  content update) were deliberately excluded. They are not developer statements.
- **Other fan-run guide sites** (superpowertrainingsimulator.online,
  superpowertrainingsimulatorwiki.wiki, superpowertrainingsimulator-wiki.wiki) were seen only
  in search results or skimmed. They add no first-hand information, and some contain generic
  or wrong statements, so we do not cite them for facts.
