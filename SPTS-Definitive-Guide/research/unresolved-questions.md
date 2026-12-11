# Unresolved Questions, Conflicts & Research Gaps

Research cut-off 2026-12-11 (game v1.26). Each item lists what is known, what conflicts, and a
**reproducible test** a player could run to settle it. Nothing here has been tested in game by
the author of this guide — the author had no in-game access (see Chapter 15 §Limitations).

Status keys: 🔴 open · 🟡 partly answered · 🟢 resolved (kept for history)

## A. Economy

| # | Question | Status | What we have | How to test |
|---|---|---|---|---|
| A1 | Does **VIP** double the passive 500 tokens/min? | 🟡 leaning **no** | The only source claiming an in-game check (S20) says "VIP does not change it"; the wiki's own calculator agrees; spts.run's "doubled by VIP" derives from the wiki's ambiguous prose ("double tokens from all rewards"). Product names prove only purchase doubling [S08] | With VIP, stand outside the Safe Zone with no quests completing for 10 min; note token delta (5,000 = not doubled; 10,000 = doubled) |
| A2 | Token-multiplier prices after x1,099,511,627,776 | 🟡 | Pattern 1-2-5 suggests 1Qa, 2Qa, 5Qa… | Read the next price in the menu at that level |
| A3 | **Starter Pack** contents and prices (added 1.18) | 🟡 | **Resolved by T1 product data [S08]:** Pack 1 +24K Tokens 9 R\$; Pack 2 +4 Days VIP 19 R\$; Pack 3 +1 Week VIP and +48K Tokens 49 R\$. **Order confirmed on screen:** "Step 2 of 3", Pack 3 "Unlocks after Pack 2" [S30 #23]. Still open: who can buy them (new players only?) | Check Menu → Special on an old and a new account |
| A4 | Prices of shop-only presence auras **Singularity** and **Frost Wraith** | 🔴 | Wiki: "Coming soon". Developer products "Exclusive Item Tier 1–5" (399/799/1,499/2,999/4,999 R\$) exist [S08]; the wiki's reported Robux prices are each ≈ 80 % of Tiers 1–4 | Visit the Exclusive Shop with and without Roblox Premium; note both prices |
| A5 | Wing tier odds (T1–T4) when rolling a pack | 🟡 | S20 ("checked in game", single source): Rare 20 %, Epic 10 %, Legendary 4 % per roll; Uncommon = rest of the wing chance | Record ≥100 rolls of one pack, tally tiers |
| A6 | Wing damage at Tier 2 and Tier 3 | 🟡 | Full T1–T4 table from S20; its T1/T4 values match the wiki exactly. **Frost Feather's T2 confirmed** by a Collection tooltip ("I +120% / II +160% / III +2..% / IV +270%"; tier III cut off) in a recording [S30 #27]; other families still S20 only | Read the Collection tooltip of each family |
| A7 | Beginner Wings damage bonus | 🔴 | Reward of T17 | Inventory/Collection tooltip |
| A8 | "Aura Selector pass" named in patch 1.14 | 🔴 | No such Roblox game pass exists (API lists 3 passes) | Check Menu → Special and the aura menu |
| A9 | Overlord (T10) armor set name & Shard drop (50,000?) | 🟡 | Hunt Index shows "Unknown" (wiki); S20 says "Overlord set" (single source) | Defeat Overlords; read Hunt Index |
| A10 | Whether gang-kill Shards scale with anything besides tier/pass | 🔴 | — | Compare drops with/without VIP, squads |
| A11 | What the unreleased developer product **"Demon Pact Contract"** (created 2026-12-08, not for sale) will be | 🔴 | Name only [S08] | Watch patch notes after 1.23 |
| A12 | Why community-reported Exclusive Shop Robux prices are 80 % of the official "Exclusive Item Tier" prices | 🔴 | Ratio 0.80 at all four price points (D) | Compare prices on a Premium and a non-Premium account |
| A13 | Does the **Frost Wraith** presence aura boost MS and JF? | 🔴 | The wiki's aura table says "+50% BT, MS and JF gain" (community info), but the same page says every presence aura boosts FS, BT and PP, and its Multipliers page says bonus % is for FS, BT and PP only. The aura is not sold yet | Once it is sold, compare MS gain per tick with and without it |

## B. Training

| # | Question | Status | What we have | How to test |
|---|---|---|---|---|
| B1 | Does a **dumbbell stack with an FS area** (e.g. Red God Star)? | 🔴 | Wiki formula "area *or* weight"; tests done without area | Punch once with Weight I in open air and once on the Red God Star with the same multiplier; compare the +number |
| B2 | Exact AFK-safe BT ratio per area (2×–4× with armor, ~7.87× without) | 🟡 | Several conflicting player tests; a video test (wiki, 9 Dec): Chain I in the Ice Bath 7.4× without armor, 4.8× with the Warrior set | Stand in each area with known BT, Max HP %, and record whether HP falls |
| B3 | Spirit Gate x5Qa and Crescent Moon x400Qa multipliers | 🟡 | Spirit Gate tested by one player; Crescent Moon untested | Meditate at each spot, compare +gain with a plain meditation at the same multiplier |
| B4 | Weight V–VII dumbbell multipliers (x5T, x100T, x1.8Qa) | 🟡 | Community values; S20 one-punch measurements agree (e.g. Weight VII: 3.774Sx at x2,097,152 → x1.8Qa) | Same method as B1 |
| B5 | Chain II (x80M) multiplier (Chain IV answered) | 🟡 | Calculator / Stage 1; S20 reports in-game checks of all four chain multipliers. **Chain IV's x5T is Confirmed** on the wiki since 11 Dec (two players: 250× Chain III's gain) | Ice Bath push-up comparison |
| B6 | What exactly **"Speed while AFK"** (Main Quest T7) does | 🔴 | Name only | Compare AFK MS/JF gains before/after T7 on a fresh account |
| B7 | Can you **meditate while flying over a BT area** to train PP (x10) and BT at once? | 🔴 | Flying over BT areas trains BT; flying meditation is x10 | Try it; watch both stat counters |
| B8 | Jump Force tick: 1.03 s vs 1.15 s | 🔴 | Wiki: 1.033 s screen-recorded on a Gym trampoline; 1.15 s on the wiki Multipliers page and on S20 ("checked in game"). 11 % gap; MS ≈ 1.5 s agreed | Record 60 s of jumping on a Gym trampoline and outdoors; count gains |
| B9 | 100 LB weight MS requirement (100 vs "Unknown") | 🟡 | Weights page says 100 (Confirmed) | Equip 100 LB with 99 vs 100 MS |
| B10 | Does main-quest "Train X" count stat *gained* or stat *total*? | 🔴 | Not stated | Accept a "Train 1K FS" quest when already above 1K FS |
| B11 | Run-speed cap and flight-speed cap values | 🔴 | "stops growing at a cap"; the ".org" claim "flight speed caps at 1000 at 600K JF" is Classic-era and rejected | Time a fixed distance at increasing MS/JF |
| B12 | **FS aura ladder**: extra tier at 2.5M? Yellow/orange tier at 100Qa (wiki) or 1Qi (S20)? | 🔴 | S20 may be recalling Classic | Watch the aura change at 2.5M and at 100Qa FS |
| B13 | Default keys of Dash, Hammer Strike, Sword Array (S20 community: Q, H, J) | 🟡 | **Sword Array = J** confirmed by the in-game unlock tip in a v1.22 recording [S30 #84]; Dash and Hammer Strike still only S20 (Q, H) | Check Menu → Skills |

## C. Combat

| # | Question | Status | What we have | How to test |
|---|---|---|---|---|
| C1 | Base punch damage and HP-from-BT formulas | 🔴 | Only ratio rules (10× one-shot, reflection 10 %/×) | Controlled duels with known FS/BT, read HP bars |
| C2 | Energy Sphere / Bullet Punch damage in the new game | 🔴 | Wiki quotes Classic 2.4–3.6× and 1.6–2.4× FS | Hit a training partner with known BT |
| C3 | Killing Intent behaviour (range, slow effect) | 🔴 | Sath: works at ≥1,000,000× PP gap | Observe use on weaker players |
| C4 | Cooldowns of Energy Sphere, Bullet Punch, Soul Attack, Teleport, Dash | 🔴 | Punch 1 s (T1), Hammer 1 s, Sword Array 2 s (R) | Time repeated casts |
| C5 | Reputation titles in the new game (list adapted from Classic) | 🟡 | 44 titles "Community info"; Protector (+1) and Lightbringer (+200) seen in the new game with their name colours (C, 9 Dec) | Screenshot titles as reputation changes |
| C6 | Reputation cost per kill by rank, and what a win pays | 🔴 | "costs more depending on rank"; no amounts published. The revenge half is answered: since 1.25 "a revenge win pays what any other win pays" (in 1.24 it paid "reputation for their rank, on your own side") | Track reputation before and after kills and wins |
| C7 | How much damage **Sword Array** does above the 100× PP minimum | 🔴 | The game's text (quoted on the wiki): below 100× it does no damage at all; the wiki: "above it, the damage depends on your PP" | Hit a willing player at known PP ratios (100×, 1,000×, 10,000×) and record the HP lost |
| C8 | What **"completely hidden"** hides that ordinary invisibility does not (1.24: an invisible player with over 1,000× your PP) | 🔴 | The 1.24 notes say only "completely hidden" and "closer in power, nothing changes" | Two players at about 999× and 1,001× PP: note what the weaker one still sees (name tag, aura, effects, chat) |
| C9 | Is the share of a punch that lands = FS ÷ BT? | 🔴 | Only the ratio rules are documented: 10× one-shots, and reflection of 10 % per × of BT over FS (Ch 8 §3) | On a gang marked Hard, compare damage per punch at two FS values |
| C10 | How many punches kill at FS = 2× and 5× the defender's BT | 🔴 | Not documented | Count punches on a willing training partner |
| C11 | Does armor reduce punch (FS) damage? | 🔴 | Only Soul Attack against armor is discussed, as a hypothesis (Ch 8 §6) | Same attacker; a defender with and without a full armor set |
| C12 | Does a **death** reset your reputation to 0? | 🔴 | The 1.26 notes fixed reputation that "could reset to 0 with no death in this game: a death in SPTS Classic was counted here too. Each game now counts only its own deaths" [S10]. That implies a death here resets it (D), but no rule says so, and the wiki's Reputation page doesn't mention deaths. Until 1.26 the guide said dying does not cost reputation | Note your reputation, die once to a monster or a player, and read it again |

## D. World

| # | Question | Status | What we have | How to test |
|---|---|---|---|---|
| D1 | Which monster island is which (Coral Harbour, Stormwatch, Sunspire, Blighted Grove vs gang landmarks) | 🔴 | Names from patch 1.04 | Fly to each gang; read island name signs |
| D2 | What "NPC Island" is | 🔴 | Patch 1.16/1.18 mentions | Visit and screenshot |
| D3 | Exact map coordinates / a reliable full map | 🟡 | No coordinates anywhere. An approximate layout is traced from the wiki's two map screenshots and 20-odd video stills ([map-layout.md](map-layout.md)); distances, heights, the Blue God Star's corner and the Zen Temple's spot are still guesses | Fly straight up above the city, the sandbank and the Red God Star and screenshot the view down |
| D4 | Whether the "space" area contains anything beyond the God Stars | 🔴 | "clouds and space" mention | Fly up past the Red God Star |
| D5 | Why busy public servers stop at ~20 of 30 players | 🟡 | Observed in 800 servers (max 24) [S09]; matchmaking reserve for friends is an inference | Join via a friend into a 20-player server and see if it goes above 20 |
| D6 | Which side of **Fire and Ice** each gang holds (Rogue, Slayer) | 🟡 | The wiki says only "a fire side and an ice side". Recordings show the "[TIER 7] Rogue" sign standing on snow [S30 #76] and the "[TIER 8] Slayer" sign by red trees [S30 #2]; earlier hints point the same way: the Tier 28 Rogue quest on a snowy island with red trees, and the Slayer sign in a dark red zone [S30 #54, #67, #85]. So Rogue holds the ice side and Slayer the fire side (R) | Fly to Fire and Ice and read the gang signs on each side |

## E. Systems

| # | Question | Status | What we have | How to test |
|---|---|---|---|---|
| E1 | Does the alive-time timer keep running past rank-ups (5 days → ΩΩΩΩ)? | 🔴 | Wiki: "most likely" | Watch timer after a rank-up |
| E2 | Weekly quest reset weekday | 🔴 | 12:00 UTC, day unknown | Note the day weeklies refresh |
| E3 | "Disable Presence" (after T19) vs "Hide Presence" (T20) — same setting? | 🔴 | Two wiki pages differ | Check Settings list after each tier |
| E4 | What the five global leaderboards rank | 🔴 | "All five leaderboards" reworked 1.16 | Look at the boards in town |
| E5 | Launch post "31 quests" vs 60 quests in 30 tiers | 🔴 | — | Count Sath's dialogue steps |
| E6 | Content of the T16 "Collection Reward" | 🔴 | — | Check Collection after T16 |
| E7 | Squad rules carried from Classic V1.80 (Leader succession) | 🟡 | Not re-tested in new game | Test with a squad |
| E8 | Official Discord invite / announcement texts | 🟡 | **Invite found:** `discord.gg/spts` (server "SPTS", ~43K members) [S40]. Channels (patch notes, bug reports) need membership and were **not read**. Copies of the 1.24 and 1.25 announcements were supplied on 2026-12-10 (S47, S48); both match the wiki's mirror (S10) | Join the server and read #announcements / patch-note channels |
| E9 | Rank **B** alive time: 30 min (wiki, community info) or 10 min? | 🔴 | A v1.17 recording shows the "Next Rank Req." box at rank C asking 100K Total Power + **10 min** alive [S30 #20]; rank rules changed in 1.21 | Read the box at rank C on the current version |

## F. Resolved conflicts (kept for transparency)

| # | Conflict | Resolution |
|---|---|---|
| F1 | Launch date 25 Nov (wiki) vs Classic sub-place created 4 Nov (API) | 🟢 Both true: Nov 4–6 = pre-launch build-out; 25 Nov = public launch |
| F2 | Wiki rank tip "build alive time in an empty private server" | 🟢 Invalid: private servers disabled (Roblox API) and FAQ says none exist |
| F3 | "Places" page: Zen Temple has 4 PP spots; Exclusive Shop sells wings | 🟢 Stale; specific pages list 10 PP spots and "no wings in the shop" |
| F4 | Weekly quests "eleven… 432.5K" subtitle vs table of 8 (425K) | 🟢 1.21 removed three 2.5K quests; 8 quests / 425K is current |
| F5 | Aura history "V1.82 community poll" | 🟢 Classic version history; excluded |
| F6 | spts.run (7 Dec): "no Discord invite for the main game" | 🟢 Wrong: `discord.gg/spts` is the official server (Discord invite API) [S40] |
| F7 | Blogs/NamuWiki: "SPTS abandoned", "SPTS 2 coming", place 2202352383 = "SPTS Classic" | 🟢 Outdated: true before the 25 Nov 2026 relaunch only |
| F8 | Events API lists a Halloween event (Grim Reaper, Ghost Rider) for the experience | 🟢 Pre-rework Classic content (24 Oct–15 Nov 2026); "active" flag is stale |
| F9 | Sword Array "one-shots players with 100× less PP" (wiki until 9 Dec; guide v1.0, R) vs the game's own text, quoted on the wiki since 9 Dec | 🟢 The game's text: 100× is the minimum to do any damage, not a one-shot (guide v1.1) |
| F10 | Reputation cooldown per victim "about 30 seconds (not measured exactly)" (wiki until 9 Dec) vs "60 second cooldown" (Confirmed, 9 Dec) | 🟢 60 s (guide v1.1) |
| F11 | "Body Lock Chain": the name of Chain II only (S20, R) or of every chain? | 🟢 The 1.24 patch notes use it for Chains I–IV [S10] (guide v1.2) |

## G. Research access gaps (not game questions)

| # | Gap | Why | What would close it |
|---|---|---|---|
| G1 | **Reddit** | Blocked from the research network (HTTP 403); not indexed by the search tool | Search r/roblox for "SPTS" from 2026-11-20 with normal access |
| G2 | **Discord channels** | Membership/login required | Read announcements, patch notes, bug-report FAQ |
| G3 | Roblox group forums & social links | Roblox login required | Logged-in check |
| G4 | X/Twitter @sathopian after 2018 | Login required for the timeline | Logged-in check |
| G5 | In-game verification | The author had no Roblox client access | Run the tests in this file |
| G6 | Permission for the wiki's **SPTS NPC Macro** | The wiki names SirZellek1994, the Admin of the game's Roblox group (S06), as granting it; no statement from the developer or in game is public, and the Discord needs membership (G2) | An announcement by the developer or an admin in the official Discord or in game |
