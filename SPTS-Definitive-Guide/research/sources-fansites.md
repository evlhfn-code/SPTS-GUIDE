# Secondary fan sites: reliability audit for the new SPTS

**Audit date:** 2026-12-09

**Subject:** Super Power Training Simulator.
- Place 2202352383, universe 767752328.
- Group: The State of Mind. Developer: Sathopian.
- Rebuilt and relaunched on 25 Nov 2026.

**Out of scope:**
- SPTS Classic (sub-place 117251918330975).
- All spin-offs: Origin, Endless, RNG, Reborn, Legends, Reimagined, Emperor, Mugen and others.

**Baseline:** the superpowertrainingsimulator.wiki snapshot of 2026-12-09, stored in `research/raw/superpowertrainingsimulator.wiki/`.
- Baseline pages are cited as `/wiki/<page>` (file `wiki__<page>.txt`), `/updates` and `/tools/calculator`.
- All baseline pages are on superpowertrainingsimulator.wiki.

**Companion files:** game-identification.md (Roblox API identity checks) and the topic files in this folder.

---

## Method and limits

**Crawl rules**
- I read robots.txt and sitemap.xml before crawling each site.
- All five sites allow crawling of the pages used (`Allow: /`). The .com site disallows only `/dashboard/`.
- URL lists came from each site's sitemap.
- I sent about 1 request per second per host (1.1 s pause), with TLS verification on.

**Pages fetched (all HTTP 200)**

| Site | Pages |
|---|---|
| spts.run | 33 |
| superpowertrainingsimulator.org | 31 |
| www.super-power-training-simulator.wiki | 32 |
| superpowertrainingsimulatorwiki.wiki | 24 |
| superpowertrainingsimulator.com | 40 |

**Handling of downloads**
- All downloads are treated as untrusted data.
- They were kept in the research working folder (`fansites/<site>/pages/`), outside this repository, and were converted to text with `python3 -I`.
- Nothing downloaded was executed.

**Blocked sites**
- Pro Game Guides and Destructoid return HTTP 403 (a Cloudflare challenge) to both curl and the fetch tool.
- Their content is known only from search-engine snippets, marked "(snippet)" below.

**Roblox API checks**
- I made two read-only Roblox public API calls to settle disputes: virtual events, and game passes for universe 767752328.
- These count as Tier 1 evidence.

**No in-game check was possible.** "Checked in game" below means that the site says so.

**Tier key**

| Tier | Meaning |
|---|---|
| Tier 1 | Official or Roblox API |
| Tier 3 | Established community documentation with evidence |
| Tier 4 | Individual or unsupported |
| Unverified | No usable evidential value (AI or SEO filler, or untraceable) |

---

## (a) Site-by-site reliability

### superpowertrainingsimulator.com ("SPTS Tools 33")

- **Pages:** new-game wiki under `/wiki/new`; new-game calculators under `/new`.
- **Owner and claims:** run by Paulo Ribas.
  - It is a toolbox from the Classic community: squad leaderboard, Classic calculators, server list and a "Training Tracker".
  - A Discord contact appears on every page.
  - It claims: "I play it every day, and every number says whether I checked it in game or it came from other players."
  - About-us says the calculator and PvP formulas are "official from the game". Nothing supports this.
- **Sources cited:** no external citations.
  - Every row is labelled "Checked in game" or "Community".
  - Many checks show their arithmetic: one-punch dumbbell tests, chain tests, a Bonus Detail worked example.
  - It does not cite or copy the baseline. The baseline's "SPTS Calculator" is a different tool, by another maintainer.
- **Dates:** "Last checked in game: December 2026"; no per-page dates.
  - It mentions changes up to 1.22.
  - Its squads and ranks text is older than 1.23, so the content reflects roughly 6 to 7 Dec.
- **Scope:** new-game and Classic content sit in separate, clearly labelled trees. Some Classic material leaks into the new-game pages:
  - The Movement Speed (MS) and Jump Force (JF) requirements of the four light weights are copied from its own Classic pages.
  - The Soul Attack and Bullet Punch "looks" are recalled from Classic. The site says so.
  - It says the Fist Strength (FS) and Body Toughness (BT) auras are "the same as in SPTS Classic".
- **AI or SEO signs:** none. The English is hand-written and idiosyncratic. Some text is stale:
  - "all 19 quests" and "All 11 weekly quests · 432,500" date from before update 1.21.
  - The main-mission list is misnumbered.
- **Tier:** Tier 3 for rows marked "Checked in game". Tier 4 for "Community" rows and for anything recalled from Classic.
- **Use:** this is the best independent secondary source.
  - Use its checked rows to corroborate the baseline or fill gaps.
  - Never use its "Community" weight requirements.

### spts.run

- **Owner and claims:** an anonymous "operator of spts.run".
  - It says it is "built from public sources, not from play inside the game".
  - It applies a two-source rule and labels single-source facts "1 source".
- **Sources cited:** yes. Each page has a dated source list, mostly the baseline wiki plus YouTube videos.
- **Dates:** pages "last checked" 7 Dec 2026; the codes page 9 Dec. It knows about update 1.22.
- **Scope:** the new game, with Classic in clearly labelled comparison boxes. Spin-offs have separate pages.
- **AI or SEO signs:**
  - It shares its template, boilerplate and robots.txt (an AI-crawler allow-list) with the .org site.
  - It has SEO pages for spin-offs and for search terms such as `/spts-meaning/`.
  - The wording is careful, but there is no first-hand data.
- **Tier:** Tier 4.
- **Use:** it is a derivative mirror of the baseline, so it is not independent corroboration.
  - Useful for pointers to videos.
  - Useful for a few map landmarks (single source).

### superpowertrainingsimulator.org

- **Owner and claims:** anonymous editors, using the same template as spts.run.
  - The site carries Adsterra ads, Google Analytics and Microsoft Clarity.
  - It admits: "Software may help summarise or compare sources".
- **Sources cited:** yes, but they are:
  - the Classic Fandom wikis;
  - super-power-training-simulator.wiki;
  - YouTube;
  - Roblox API records.

  It does not use the baseline.
- **Dates:** 6 to 7 Dec 2026.
- **Scope:** mixed. Many "legacy" (Classic) values sit next to reboot values, including:
  - weights, ranks, quests and keys;
  - area names;
  - the Grim Reaper;
  - "4 Psychic Temple lawns".
- **AI or SEO signs:** admits software-assisted drafting. SEO pages include `/guides/scripts-and-exploits/` and `/versions/did-sath-make-a-new-spts/`.
- **Tier:** Tier 4 for its Roblox API transcriptions. Unverified for gameplay values.
- **Use:** do not use it for gameplay numbers. Its game-pass dates check out against the API.

### www.super-power-training-simulator.wiki (SPW)

- **Owner and claims:** an anonymous "Super Power Training Simulator Wiki team".
  - It says it uses "software tools to help organise the material and prepare drafts".
  - The site carries ads.
- **Sources cited:** no per-fact citations. The content is:
  - a paraphrase of the baseline main-quest table, with omissions;
  - Roblox badge counts;
  - the Roblox event listing.
- **Dates:** every page reads "Updated 2026-12-02".
- **Scope:** claims to cover the new game only, but mixes in:
  - the Halloween event, which ended before the relaunch;
  - a Classic tick time of 1.25 s.
- **AI or SEO signs:** this is AI-drafted SEO content.
  - Titles are keyword-driven ("Level Up Faster").
  - Text repeats heavily; the same "Half Skill Cooldown does not train faster" paragraph appears on 5 pages.
  - `/copyright` still shows the template placeholder: "Rights / demo Copyright notice template ... provide a real contact process before publication".
- **Tier:** Unverified.
- **Use:** it adds nothing over the baseline. Its unique claims are either from before the relaunch or unsourced.

### superpowertrainingsimulatorwiki.wiki

- **Owner and claims:** anonymous; describes itself as "Independent, fan-made".
- **Sources cited:** only the Roblox store page.
- **Dates:** sitemap `lastmod` 2026-12-04 and 2026-12-07.
- **Scope:** generic. It says the store listing does not identify a separate Classic experience. That is wrong: the Classic sub-place exists.
- **AI or SEO signs:** pure AI and SEO filler, built from the store description.
  - There are no game numbers anywhere.
  - Slugs target search queries: `/happened/`, `/like/`, `/uncopylocked/`.
  - The codes page contains an invented menu row, "Open the Codes button in the main HUD", which contradicts the same page.
  - `/updates/` says no dated patch notes exist.
- **Tier:** Unverified (no evidential value).
- **Use:** ignore.

### Pro Game Guides: "Super Power Training Simulator Codes (December 2026) — Are There Any?"

- **Owner:** a commercial games-news site.
- **Dates:** updated 6 Dec 2026 (snippet).
- **Scope:** the new game, codes status only.
- **AI or SEO signs:** standard codes-page SEO.
- **Tier:** Tier 4 (snippet only; HTTP 403).
- **Use:** corroborates "no codes, no redemption system". Its older SPTS guides (training areas, fly, movement speed, tokens) are undated or from about 2022, so they are Classic-era.

### Destructoid: "Super Power Training Simulator codes (December 2026)"

- **Owner:** a commercial games-news site.
- **Dates:** updated 6 Dec 2026 (snippet).
- **Scope:** the new game, codes status only.
- **AI or SEO signs:** codes-page SEO. It guesses that a future code box would be "in the settings menu".
- **Tier:** Tier 4 (snippet only; HTTP 403).
- **Use:** corroborates "no active or expired codes, and no redemption system".

### Beebom, Gamerant and Try Hard Guides

- Beebom (Oct 2025) and Gamerant (Nov 2024) cover "SPTS: Return of the Reaper", which is a different game.
- Try Hard Guides: nothing found.
- **Tier:** out of scope. **Use:** none.

### Other sites found by search (all excluded)

These are pre-relaunch or undated, cover Classic or other games, and are scraper or SEO pages:
- an earnaldo blog (June and July 2026), listing the codes NEWYEAR, FIRSTUPDATE, MILESTONE and BETA;
- laughora.pages.dev, a scraper copy of Pro Game Guides' Classic training-areas page;
- namu.moe, a Classic article.

### Roblox public APIs (checked 2026-12-09)

- **Tier:** Tier 1.
- **Use:** settled two disputes: the Halloween event and the game-pass dates.

### Are the sites independent of each other?

- spts.run and SPW copy the baseline.
- The .org site and SPW feed each other: the Halloween text and the quest-table omissions are the same.
- Only the .com site shows first-hand measurements.
- Even so, .com and the baseline share community data:
  - their chain-requirement tables agree to 3 or 4 significant figures;
  - their reputation and pack tables are identical.

  Where both rest on "Community" rows, treat them as one source, not two.

---

## (b) Conflicts

The baseline is more credible unless the note says otherwise.

### Training areas and multipliers

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Iceberg multiplier | x20: "If you gain 1 without an area, you gain 20 in the Iceberg: exactly x20" (`/wiki/body-toughness-training-areas`). | "x20 / x25 (sources differ)": https://superpowertrainingsimulator.org/stats/body-toughness/ and https://superpowertrainingsimulator.org/training-areas/ | **Baseline.** It is an in-game test, and .com also gives x20, marked "Checked in game". x25 is a Classic Fandom error. |
| Body Toughness area names | Ice Bath, Fire Bath ("also called the Fire Pit"), Hell Fire Pit (`/wiki/body-toughness-training-areas`). | "Ice Pool", "Fire Pit / Lava Pool", "Hellfire Pit": https://superpowertrainingsimulator.org/training-areas/ | **Baseline.** These match the in-game signs; .org uses the names from the Classic wiki. |
| AFK level in the Acid Pools | Green Acid Pool ~300B. Red Acid Pool ~23T to 40T, "lower with Max HP armor". The safe AFK multiple varies from 2× to 4× by area and armor (`/wiki/body-toughness-training-areas`). | Green 400B and Red 40T: https://superpowertrainingsimulator.com/wiki/new/stats/body-toughness. spts.run gives Red ~40T: https://spts.run/calculator/ | **Baseline.** .com applies a flat 4× rule. The baseline has per-area tests, with and without armor. |
| Entrance to the Devil's Secret Training Area | "a house with a small fence around it" (Community info), and "A green door under a wooden porch with a lamp, set in a brick wall" (`/wiki/body-toughness-training-areas`). | "Building with a large pumpkin above the door; pools between the buildings": https://superpowertrainingsimulator.org/training-areas/ | **Baseline.** The .org text describes the Classic map: the pumpkin is old Halloween decoration. spts.run's description agrees with the baseline (see section c). |
| Gym and treadmills | The Gym has treadmills ("AFK MS") and trampolines ("AFK JP") at x1. They were added at launch ("plus treadmills and trampolines to train while AFK"); the Gym got a makeover in 1.16 (`/wiki/movement-speed-areas`, `/updates`). | "SPTS has no treadmill item or treadmill area"; the Gym is part of the "November 2026 reboot (version 1.8)": https://superpowertrainingsimulator.org/training-areas/gym/ | **Baseline.** It rests on the launch notes; .com and SPW also describe AFK MS and JF training at the Gym. The .org version number "1.8" is invented. |
| Dumbbell and chain mechanics | Dumbbells are a separate FS multiplier you can use anywhere (Weight I x35M and up). Equipping a chain restarts the BT ladder at the Ice Bath, with higher requirements (`/wiki/dumbbells-and-chains`). | "Chains (tier 22) and Dumbbells (tier 23) restart the ladder: each one raises the requirement and the output of the existing areas": https://superpowertrainingsimulator.org/training-areas/ | **Baseline + .com.** .com measured dumbbell punches with no area at x1. The .org claim is true only for chains. |

### Tick speeds

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| FS tick | 0.72 s, about 83 gains a minute, tested with dumbbells (`/wiki/multipliers`). | .org: "1 (old wiki) / 0.75 (2026 video)": https://superpowertrainingsimulator.org/stats/<br>SPW: the reboot is faster than "the previous interval of 1.25 seconds per tick": https://www.super-power-training-simulator.wiki/training/super-power-training-simulator-fist-strength | **Baseline + .com.** .com also gives 0.72 s, "Checked in game". 1 s is the Classic FS tick (in .com's Classic column), and 1.25 s is the Classic push-up tick. |
| BT tick in an area | 1.27 s from a screen-recorded test; a shorter test gave about 1.25 s (`/wiki/multipliers`, `/wiki/body-toughness-training-areas`). | 1.25 s on .com (https://superpowertrainingsimulator.com/wiki/new/training-gains) and on .org (https://superpowertrainingsimulator.org/stats/) | The same measurement within error. **Prefer 1.27 s**, because it comes from the longer test. |
| MS and JF ticks | The baseline disagrees with itself:<br>`/wiki/multipliers`: MS 1.5 s, JF 1.15 s.<br>`/wiki/stats`: MS 1.55 s, JF 1.03 s.<br>`/wiki/movement-speed` and `/wiki/jump-force`: "measured: 1.545 s and 1.033 s". | MS 1.5 s and JF 1.15 s, "Checked in game": https://superpowertrainingsimulator.com/wiki/new/training-gains | **MS:** every source says about 1.5 s, so no real conflict.<br>**JF: unresolved**, 1.03 s against 1.15 s, an 11 % gap. .com supports the multipliers-page value. The baseline's measured 1.033 s is more precise but unexplained. Re-time JF in game before publishing JF-per-hour figures. |

### Weights (Movement Speed and Jump Force)

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Number of leg weights and their requirements | 9 weights, from 100 LB (100 MS / 500 JF) to 10M TON (100M / 100M). The requirements come from the in-game "Too heavy!" message, recorded on video (`/wiki/weights`, Stage 2). The 1.01 patch note itself gives the example "500 Jump Force for the 100 LB weight" (`/updates`). | **.com ("Community" rows):**<br>- 100 LB: 100 MS / 9K JF<br>- 1 TON: 4.5K / 207.5K<br>- 10 TON: 565.8K / 2M<br>- 100 TON: 4.67M / 12M<br>These are identical to its own Classic pages.<br>Heavier weights on .com: 10K TON 1M, 100K TON 10M, 1M TON 25M, 10M TON 100M; 1K TON unknown. The same pages also say "How much Movement Speed each one asks for is not measured yet" (https://superpowertrainingsimulator.com/wiki/new/stats/movement-speed, https://superpowertrainingsimulator.com/wiki/new/stats/jump-force).<br>**.org:** only the 4 Classic weights (https://superpowertrainingsimulator.org/items/weights/). | **Baseline.** It has video of the in-game message, and the 1.01 note confirms 500 JF for 100 LB.<br>.com's values for the four light weights are Classic values.<br>100K TON (10M on .com, 5M on the baseline): the baseline has video evidence. |
| How requirements apply | Each weight needs both enough MS and enough JF, whether you run or jump (`/wiki/weights`). | "each weight asks for its own Jump Force", that is, separate ladders: https://superpowertrainingsimulator.com/wiki/new/stats/jump-force | **Baseline.** The in-game message lists both stats. |

### Quests

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Main-mission numbering and rewards on .com | Tier 3 is 100 PP for 50 tokens. Tier 8 is 10K MS, unlocking Teleport. Tier 12 is 1M FS, BT and PP. Rewards are per quest; for example Tier 4 pays 100 tokens, or 200 with VIP (`/wiki/main-quests`). | "Mission 3: Train 20 PP, 50 tokens".<br>Missions 4 to 11 show VIP-doubled amounts without saying so.<br>Mission 8 is 10K JF + 10K PP; 9 is 100K FS; 10 is 100K PP; 11 is 10M BT + 10M PP. This skips the baseline's Tiers 8 and 12.<br>Missions 1 and 12 onward are "not known".<br>(https://superpowertrainingsimulator.com/wiki/new/tokens) | **Baseline.** Every one of its 60 quests is "Confirmed". .com's own skills page uses the baseline numbering (Teleport is quest 8, Conceal Aura is quest 12), so .com's tokens page contradicts itself. |
| Tasks dropped from tiers | Tier 12: 1M FS + BT + PP.<br>Tier 17: 1M MS + 1M JF + 1B PP.<br>Tier 22 also needs 5T PP; Tier 23 also 50T PP; Tier 24 also 2Qa PP.<br>Tier 30 PP is 24.99Sx.<br>Tier 19 gives Disciple Presence.<br>(`/wiki/main-quests`) | **SPW:**<br>- Conceal Aura "1M Fist Strength and 1M Body Toughness"<br>- Tier 17 "1M Movement Speed and 1M Jump Force"<br>- Tier 22 "1T FS and 25T BT"<br>- Tier 23 "250T FS and 200T BT"<br>- Hammer Strike "5Qa FS and 3Qa BT"<br>Pages: https://www.super-power-training-simulator.wiki/skills/super-power-training-simulator-skills, https://www.super-power-training-simulator.wiki/items/super-power-training-simulator-items-guide, https://www.super-power-training-simulator.wiki/quests/super-power-training-simulator-quests<br>**.org:** the same omissions, plus Tier 30 PP "25Sx" and a Tier 19 reward of "—" (https://superpowertrainingsimulator.org/quests/). | **Baseline.** .com's skills page also lists 2Qa PP for Hammer Strike. The SPW and .org omissions are paraphrasing errors. |
| Daily and weekly rewards | Daily: 8 quests at 2.5K or 10K, 42.5K in total. Weekly: 8 quests at 25K or 100K, 425K in total (`/wiki/daily-quests`, `/wiki/weekly-quests`). | "Legacy" values: daily quests pay 20 tokens; weekly quests pay 100, 500 or 2,500 (https://superpowertrainingsimulator.org/quests/). | **Baseline.** .com is identical to the baseline and marked "Checked in game". The small quests paying 20 to 500 tokens were removed in 1.04, and the 2.5K weeklies in 1.21 (`/updates`). |
| Number of weekly quests | The table shows 8 quests worth 425K (850K with VIP). The page subtitle and cross-links still say "Eleven … 432.5K (865K)" (`/wiki/weekly-quests`). | .com's tokens page also gives 8 quests worth 425,000, but its overview says "all 19 quests" and its calculator offers "All 11 weekly quests · 432,500" (https://superpowertrainingsimulator.com/wiki/new, https://superpowertrainingsimulator.com/new/tokens-calculator). | Both sites keep stale text from before 1.21. **8 quests worth 425K is current.** |
| Quest count at launch | 60 main quests in 30 tiers; "The launch post said 31 quests" (`/wiki/main-quests`, `/updates`). | "31 quests at launch (now 60)": https://spts.run/updates/ | **Baseline.** No entry in the update log adds main quests. "31" is the launch post's wording, not evidence that 29 quests were added later. |

### Tokens and VIP

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Does VIP double the playing tokens? | `/wiki/tokens`: "VIP doubles token rewards and token purchases".<br>`/wiki/robux-shop`: "double tokens from all rewards".<br>But `/tools/calculator` applies VIP to daily and weekly quests only. | 500 tokens a minute, and "VIP does not change it"; the calculator note reads "not affected by VIP" (https://superpowertrainingsimulator.com/wiki/new/tokens, https://superpowertrainingsimulator.com/new/tokens-calculator). | **.com, together with the baseline's own calculator.** The baseline prose is ambiguous. Rewrite as: VIP doubles quest rewards and token purchases, but not the 500 tokens a minute. |

### Gangs, Hunt Index and armor

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Gangs at the volcano | Tier 9 Champion and Tier 10 Overlord are "At the volcano" (Confirmed; `/wiki/gangs`). | "Wrath and Overlord out at the Volcano": https://superpowertrainingsimulator.org/items/shards/ | **Baseline + .com** (.com: "Volcano Cave"). "Wrath" is not a gang; .org probably means the Wraith presence aura. |
| Overlord set and zone | The Overlord set shows as "Unknown" in the Hunt Index. `/wiki/armor` gives the Champion and Overlord location as "Unknown", but `/wiki/gangs` says "At the volcano". | Set named "Overlord set"; zone "Volcano Cave"; the table is marked "Checked in game" (https://superpowertrainingsimulator.com/wiki/new/hunt-index). | **Location:** the two agree; "Volcano Cave" is the name on the zone sign. **Set name:** single source; keep "Unknown" until there is a screenshot. |
| How to read the armor piece chances | The pieces drop at 1 in 100, 1 in 50, 1 in 67, 1 in 33 and 1 in 40 per defeated enemy. These "add up to the 10% armor drop chance" (`/wiki/armor`). | The same chances, but "The game does not say whether the 1 in 100 counts every defeat or only the 10% that drop armor": https://superpowertrainingsimulator.com/wiki/new/hunt-index | **Baseline.** The five chances add up to 10.0 %, which fits the per-defeat reading. |
| Overlord Shard drop | 50,000 (Community info; `/wiki/gangs`, `/wiki/shard-collector`). | Unknown: https://spts.run/npcs/ | **Baseline.** spts.run read the baseline on 7 Dec and is out of date. The value is still only community-level. |
| Pack prices and odds | Published for every pack, Confirmed (`/wiki/shard-collector`). | "not published" for prices, odds and armor stats: https://superpowertrainingsimulator.org/items/shards/, https://superpowertrainingsimulator.org/items/presence/ | **Baseline + .com.** .com's tables are identical and marked "Checked in game". |

### Wings, presence and stat auras

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Wing list | 10 families, Demon to Archdemon, plus the Beginner Wings (`/wiki/wings`). | "Wrath, Holy Beacon and Void" listed as wings: https://superpowertrainingsimulator.org/items/wings/ | **Baseline + .com.** Holy Beacon and Void are presence auras (Packs 8 and 10). "Wrath" is probably Wraith, a Pack 5 presence aura. |
| FS aura thresholds | 12 tiers, all Confirmed: 100, 1K, 10K, 100K, 1M, 10M, 100M, 10B, 1T, 1Qa, 100Qa ("Yellow + orange-red glow") and 10Qi (`/wiki/auras`). | 1K, 1M, 2.5M ("Orange glow"), 10M, 100M, 10B, 1T, 1Qa, 1Qi ("Yellow and orange flames") and 10Qi, marked "Checked in game". The same page says the FS and BT auras are "the same as in SPTS Classic" (https://superpowertrainingsimulator.com/wiki/new/auras). | **Unresolved.** Two disputes: an extra tier at 2.5M, and whether the yellow/orange tier is at 100Qa or 1Qi. Lean towards the baseline, which is the more complete ladder and checked in the new game; .com's list may be recalled from Classic. Check 2.5M and 100Qa in game. |
| What the BT auras look like | 100K: faint orange glow. 1M: orange glow behind the legs. 10M: blue flame behind the back plus a red glow (`/wiki/auras`). | 100K: solid white. 1M: yellow. 10M: red and blue lightning. The thresholds are the same (https://superpowertrainingsimulator.com/wiki/new/auras). | **Prefer the baseline.** Both sites agree on the thresholds; only the descriptions differ. .com says the BT auras are identical to Classic. |
| Soul Attack tiers | 10 tiers, each needing 100× the PP of the one before: 100K, 10M, 1B, 100B, 10T, 1Qa, 100Qa, 10Qi and 1Sx. The pictures were "checked by the wiki team" (`/wiki/soul-attack`). | A new look "every time your Psychic Power reaches 1 of a new unit" (1K, 1M, 1B …): Lv 8 at 1Qa, Lv 9 at 1Qi. The Lv 1 to 9 pictures "come from Classic", and several rows say "probably" (https://superpowertrainingsimulator.com/wiki/new/stats/psychic-power). | **Baseline.** It uses new-game pictures; .com admits its sources are Classic. |
| Bullet Punch looks | 6 tiers: 100K, 1M, 10M, 100M, 1B (yellow) and 1Qi. Community info, taken from the Classic wikis (`/wiki/bullet-punch`). | 7 looks: 100K, 1M, 10M, 100M, 10B, 1T (yellow, unchanged up to 1Qa) and 1Qi. .com wrote these "from what I remember of Classic … I haven't checked it in the new game yet" (https://superpowertrainingsimulator.com/wiki/new/stats/fist-strength). | **Neither is verified; both come from Classic.** Keep the baseline but mark it low confidence. |
| Energy Sphere Punch tiers | 10 tiers (`/wiki/energy-sphere-punch`). | "12 tiers": https://superpowertrainingsimulator.org/skills/ | **Baseline.** .com also says 10. |

### Ranks, squads and reputation

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Rank ladder | 22 ranks, from F to ΩΩΩΩ. Each needs a Total Power and an alive time (`/wiki/ranks`). | A "legacy" table that ends at XX, with hero or villain kill counts as requirements: https://superpowertrainingsimulator.org/ranks/ | **Baseline.** .com's squads page also describes the alive-time rule. |
| Which rank needs 2 days 6 hours | X+, the rank after X. This is based on a 1.21 screenshot; the patch notes say "X - Class" (`/wiki/ranks`). | "2 days and 6 hours for X - Class": https://superpowertrainingsimulator.com/wiki/new/squads | **Baseline.** A screenshot beats the patch-note wording. |
| Squad leaderboard reward | Since 1.23 the top 100 squads of each board (Most Active and Strongest) wear their place. Before 1.23 only the top 3 got a gold, silver or bronze line (`/wiki/squads`). | Only the top 3, with a gold, silver or bronze line: https://superpowertrainingsimulator.com/wiki/new/squads | **Baseline.** .com predates 1.23. |
| Rank-shine toggle | Since 1.23 the shine is always shown, and the Hide Rank Effects switch is gone (`/wiki/ranks`). | "Settings › Hide Rank Effects turns it off": https://superpowertrainingsimulator.com/wiki/new/squads | **Baseline.** .com predates 1.23. |
| Does dying cost reputation? | Reputation changes when you attack or kill innocents, heroes or villains (`/wiki/reputation`). Dying resets your alive time (`/wiki/ranks`). | "dying resets your alive time and costs reputation": https://superpowertrainingsimulator.org/stats/body-toughness/ | **Baseline.** No source shows that dying itself costs reputation. **Update 2026-12-11 (1.26):** the patch notes now imply it (reputation "could reset to 0 with no death in this game"), so the other site may be right; open question C12. |
| OG status | OG status goes to anyone who played Classic before 25 Nov 2026, and every OG gets at least Veteran (`/wiki/bloxy-trophy`). **Update 2026-12-10 (1.25):** since 1.25 OG is for players who started Classic before 2020. **Update 2026-12-11 (1.26):** in 2020 or earlier. | "long-time players received an OG title": https://spts.run/classic/ | **Baseline.** It states the exact rule; spts.run's paraphrase is vaguer. |

### Skills, keys and flight

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Keys | Walk/Run Left Ctrl; Punch C; Invisibility T; Energy Sphere Punch R; Teleport V; Bullet Punch F; Soul Attack B. Fly is a double jump. Dash, Hammer Strike and Sword Array are left blank (`/wiki/skills`). | Classic keybinds "from the old wiki": Soul Reap G, Hellfire N, meditate on 3 (https://superpowertrainingsimulator.org/skills/, https://superpowertrainingsimulator.org/how-to-play/). | **Baseline.** Soul Reap and Hellfire are not in the new game. For the keys the baseline leaves blank, see .com in section (c). |
| Flight speed cap | No cap and no flight-speed setting is documented; flight speed comes from JF (`/wiki/fly`, `/wiki/jump-force`). | "Flight speed caps at 1000, which needs 600K JF"; "set Flight Speed to 1000 in the settings" (https://superpowertrainingsimulator.org/stats/, https://superpowertrainingsimulator.org/guides/how-to-fly/, https://superpowertrainingsimulator.org/training-areas/gym/). | **Unverified, and probably from Classic.** spts.run explicitly rejects it. Do not use. |

### Events, updates and versions

| Topic | Baseline value + page | Other site value + URL | Which is more credible, and why |
|---|---|---|---|
| Halloween 2026 event | The Grim Reaper and the Ghost Rider are "not in the game right now" (`/wiki/skills`, `/wiki/quests`). The baseline does not mention the event. | "Halloween festival running from October 24 to November 15, 2026, featuring the Grim Reaper's Quest and Ghost Rider Contract": https://www.super-power-training-simulator.wiki/community/super-power-training-simulator-events. The .org site says the same (https://superpowertrainingsimulator.org/quests/). | **Both are right.** The Roblox virtual-events API lists a "Halloween Event" ("Limited Skills & Items"; "Grim Reaper's Quest & Ghost Rider Contract!"), from 2026-10-24 10:55 to 2026-11-15 10:55 UTC, hosted by The State of Mind on place 2202352383. It ended 10 days before the relaunch, so it ran on the old game. It is Classic-era history, not new-game content. |
| Patch notes | A dated update log, from the launch on 25 Nov to 1.23 on 8 Dec (`/updates`). | .org: "No changelog is published" (https://superpowertrainingsimulator.org/updates/). superpowertrainingsimulatorwiki.wiki: no dated patch notes (https://superpowertrainingsimulatorwiki.wiki/updates/). | **Baseline.** spts.run and .com cite details from 1.16 to 1.22 that match the log. |
| When the monster islands were named | Coral Harbour, Stormwatch, Sunspire and Blighted Grove are named in 1.04 only (`/updates`). | "named in patch notes 1.04 and 1.08": https://spts.run/map/ | **Baseline.** The 1.08 notes cover Server Age, invisibility and Psychic Power zones. |
| Spin-off ownership | game-identification.md §3–4 (Roblox API): group 15762035, "SPTS Official", is owned by Sathopian and runs Origin, Endless and RNG. The Classic sub-place was created on 2026-11-04. | spts.run says group 15762035 is not linked to The State of Mind, Endless is "not found", and Classic dates from 2018 (https://spts.run/versions/). The .org site says Endless "(SPT: Endless)" has "no link to Sathopian" (https://superpowertrainingsimulator.org/versions/). | **The API records (Tier 1).** This is out of scope for gameplay. The .org site may mean a different game called "SPT: Endless". |
| Code box | There are no codes and no code box (`/wiki/faq`). | "In-Game Codes Menu: Open the Codes button in the main HUD", although the same page says the location of the code menu is unknown (https://superpowertrainingsimulatorwiki.wiki/codes/). | **Baseline + Pro Game Guides + Destructoid**, all of which report no redemption system. |

### Inconsistencies inside the baseline

Fix these when using the baseline; the other sites do not settle them.

| Topic | One baseline page says | Another baseline page says | Resolution |
|---|---|---|---|
| Weekly quests | Table: 8 quests, 425K (850K with VIP) (`/wiki/weekly-quests`). | Subtitle and cross-links: "Eleven … 432.5K (865K)". | Use the table. The subtitle predates 1.21. |
| Ranks | 22 ranks, F to ΩΩΩΩ (`/wiki/ranks`). | Subtitle and cross-links: "Ranks F to XX". | Use the table. |
| Multipliers | The ladder runs up to x1.1T for 500T tokens (`/wiki/multipliers`). | Cross-link blurb: "costs from x2 to x131,072". | Use the ladder. |
| Shop Keeper | "The Shop Keeper (Exclusive Shop) doesn't sell wings" (`/wiki/wings`); spts.run agrees. | "The Shop Keeper sells Armor, Presence Auras and Wings" (`/wiki/places`). | The Shop Keeper does not sell wings. |
| Psychic Power areas | 10 areas (`/wiki/psychic-power-training-areas`). | "Four PP training spots in the sky" (`/wiki/places`). | Use 10. "Four" is the Classic count. |
| 100 LB weight, MS needed | 100, Confirmed (`/wiki/weights`). | "Unknown" (`/wiki/movement-speed`, `/wiki/jump-force`). | Use 100. |
| MS and JF ticks | 1.5 s and 1.15 s (`/wiki/multipliers`). | 1.55 s and 1.03 s; measured 1.545 s and 1.033 s (`/wiki/stats`, `/wiki/movement-speed`, `/wiki/jump-force`). | Unresolved for JF (see above). |
| Mind Moai | The table says "Confirmed" (`/wiki/psychic-power-training-areas`). | The same page's prose: "reported by a player but not confirmed yet". | Treat as unconfirmed. |
| Private servers | "SPTS has no VIP or private servers" (`/wiki/faq`). | "An empty private server is now the easiest place to build it" (`/wiki/ranks`). | No private servers: game-identification.md and .com agree. Remove the remark on `/wiki/ranks`. |
| Champion and Overlord location | "At the volcano", Confirmed (`/wiki/gangs`). | "Unknown" (`/wiki/armor`). | At the volcano, in the "Volcano Cave" zone. |
| VIP and token rewards | "VIP doubles token rewards" (`/wiki/tokens`). | The calculator applies VIP to quests only (`/tools/calculator`). | VIP does not double the 500 tokens a minute. |

---

## (c) New facts not in the baseline, by topic

Each fact gives its source URL, the label the site itself uses, and my confidence. "Corroborates" means the value is already in the baseline but now has independent support.

### Training areas, chains and dumbbells

- **Chained areas form a doubling ladder.** With a chain on:

  | Area | Multiplier with a chain |
  |---|---|
  | Ice Bath | x5 |
  | Fire Bath | x10 |
  | Iceberg | x20 |
  | Tornado | x40 (x50 without a chain) |
  | Volcano | x80 |
  | Hell Fire Pit | x160 |
  | Green Acid Pool | x320 |
  | Red Acid Pool | x640 |

  - The chain's multiplier then multiplies the area value.
  - .com's worked check: Chain I in the Fire Bath with a x8,192 multiplier gives 10 × 8,192 × 300,000 = 24.57B before the bonus.
  - The baseline states the 2× step and x640, but not the full ladder or Tornado x40.
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/stats/body-toughness. Multipliers "checked in two areas".
  - **Confidence:** medium to high. It agrees with the baseline's tests: with Chain I, the Green Acid Pool gave 4.132T and the Red Acid Pool 8.265T.
- **Chain II is called the "Body Lock Chain" in game.**
  - The game's own tip is to equip it "when you reach the arrow, and check your health before you do".
  - **Source:** same page. Single source. **Confidence:** medium.
  - **Update (guide v1.2):** the 1.24 patch notes use "Body Lock Chain" for all four chains [S10].
- **Corroborates: chain multipliers.**
  - .com reports in-game checks of all four chain multipliers: x300K, x80M, x20B and x5T.
  - The baseline marks Chain II and IV "Stage 1 · Wiki Tester" and says Chain II's x80M "is not tested yet".
  - **Source:** same page. **Confidence:** medium.
- **Corroborates: dumbbell multipliers.** .com measured each dumbbell with one punch.
  - Example: Weight VII gave 3.774Sx with a x2,097,152 multiplier, which means x1.8Qa.
  - This independently supports the Weight V to VII multipliers, which the baseline labels as community data.
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/stats/fist-strength. **Confidence:** medium to high.

### Tokens, Robux shop, VIP and Starter Pack

- **The Starter Pack (added in 1.18) is a three-step chain.** Each step unlocks only after you buy the one before.

  | Step | Price | You get |
  |---|---|---|
  | 1 | 9 R\$ (shown against 100 R\$) | 24,000 tokens (48,000 with VIP) |
  | 2 | 19 R\$ | 4 days of VIP |
  | 3 | 49 R\$ | 24,000 tokens and 1 week of VIP (the VIP week doubles the tokens to 48,000) |

  - All three steps cost 77 R\$ in total, for 72,000 tokens and 11 days of VIP.
  - The baseline only says: "Starter Packs … can only be received once".
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/tokens. "Checked in game".
  - **Confidence:** medium. This is a single source, and prices may vary with Roblox Premium or region.
- **VIP does not change the 500 tokens per minute.**
  - That rate gives 30,000 tokens an hour, or 720,000 a day.
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/tokens and https://superpowertrainingsimulator.com/new/tokens-calculator.
  - **Confidence:** medium to high. It is consistent with the baseline's calculator.

### Gangs, zones, Hunt Index and armor

- **The zone sign for Champion and Overlord reads "Volcano Cave".**
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/hunt-index. "Checked in game". **Confidence:** medium.
- **The Overlord armor set is called the "Overlord set".**
  - The baseline says "Unknown".
  - **Source:** same page. Single source. **Confidence:** low to medium.
- **Bonus Detail and fights.**
  - The Max Health and Damage lines come from wings, armor and two Hunt Index gangs.
  - They only count in fights.
  - One player's screen as an example: +576 % FS, BT and PP; +350 % Max Health; +665 % Damage.
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/training-gains. Example only.

### Wings, presence auras and Collection

- **Wing damage for every rarity.** "Uncommon, Rare, Epic, Legendary" are the baseline's Tiers 1 to 4. The baseline gives only the lowest and highest values.

  | Wings | Uncommon | Rare | Epic | Legendary |
  |---|---|---|---|---|
  | Demon | +50 % | +75 % | +110 % | +150 % |
  | Obsidian | +80 % | +110 % | +150 % | +200 % |
  | Frost Feather | +120 % | +160 % | +210 % | +270 % |
  | Phantom | +170 % | +220 % | +280 % | +350 % |
  | Sunblades | +230 % | +290 % | +360 % | +440 % |
  | Loki | +300 % | +370 % | +450 % | +540 % |
  | Phoenix | +370 % | +450 % | +550 % | +650 % |
  | Valkyrie | +440 % | +530 % | +640 % | +740 % |
  | Venom Fang | +500 % | +600 % | +720 % | +820 % |
  | Archdemon | +550 % | +650 % | +775 % | +900 % |

  - **Source:** https://superpowertrainingsimulator.com/wiki/new/wings. "Checked in game".
  - **Confidence:** medium to high. All 20 lowest and highest values match the baseline exactly.
- **Rarity odds within a roll.**
  - Every roll gives Rare 20 %, Epic 10 % and Legendary 4 %.
  - Uncommon takes the rest of the pack's wing chance. For example, Pack 1 gives 78 % − 34 % = 44 %, and Pack 10 gives 64.5 %.
  - Wing size grows from 1 (Uncommon) to 4 (Legendary).
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/mystery-merchant. "Checked in game". **Confidence:** medium.
- **Corroborates: presence bonuses.**
  - .com marks all 17 pack presence bonuses "Checked in game". The baseline labels 15 of them "Community info".
  - Singularity (+150 %, Mythic) "does not come from a pack. I have not seen it in game".
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/presence-auras. **Confidence:** medium to high.

### Stat auras (candidate only)

- **A possible extra FS aura at 2.5M FS** ("Orange glow"), not in the baseline.
  - .com's FS page adds: "2.5M FS gives a new aura but keeps the F".
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/auras. **Confidence:** low. See the FS aura conflict above.

### Skills

- **Keyboard keys the baseline leaves blank:**

  | Skill | Key |
  |---|---|
  | Dash | Q |
  | Hammer Strike | H |
  | Sword Array | J |

  - **Source:** https://superpowertrainingsimulator.com/wiki/new/skills. These rows are marked "Community".
  - **Confidence:** low to medium. Check in game.

### Map, NPCs and places

- **Where the Devil's Secret Training Area door is.**
  - spts.run puts the green door under a wooden porch "behind the global leaderboards".
  - It places the global leaderboards at spawn, in the Safe Zone.
  - This fits the baseline's description of the door, which gives no landmark.
  - **Source:** https://spts.run/map/ and https://spts.run/training-areas/. Single source; spts.run does not play the game.
  - **Confidence:** low to medium.
- **City island, City Port and the old door.**
  - The city island holds Diamond Motor (Bully gang), Construction Site (Gangster gang), the Shard Collector's park, the Exclusive Shop and the Gym.
  - You reach the City Port "across the bridge or through the tunnel".
  - In Classic, the secret door was upstairs at the City Port.
  - **Source:** https://spts.run/map/ and https://spts.run/training-areas/.
  - **Confidence:** low to medium.

### Reputation

- **The VIP crown before your name changes colour with reputation, from ±800 upward.**
  - The pictures are Classic screenshots.
  - **Source:** https://superpowertrainingsimulator.com/wiki/new/reputation. **Confidence:** low for the new game.

### Codes

- **Corroborates: no codes.**
  - Destructoid (updated 6 Dec 2026): no active or expired codes, and no code-redemption system. https://www.destructoid.com/super-power-training-simulator-codes/ (snippet)
  - Pro Game Guides (6 Dec 2026): no active codes and no confirmed redemption system. https://progameguides.com/roblox/super-power-training-simulator-codes/ (snippet)
  - Both agree with `/wiki/faq`.

### Events and history (Tier 1, Roblox API, read 2026-12-09)

- **A Roblox Event called "Halloween Event"** (framed by pumpkin emoji in the original title).
  - Subtitle "Limited Skills & Items"; description "Grim Reaper's Quest & Ghost Rider Contract!".
  - It ran from 2026-10-24 10:55 to 2026-11-15 10:55 UTC.
  - Host: The State of Mind (group 4347428). Universe 767752328, place 2202352383. Category "festival".
  - Created 2026-10-24. The API still reports `eventStatus: active`, a stale field.
  - It ran before the relaunch, on the old game.
  - **Use:** for history and migration notes only.
  - **Source:** `apis.roblox.com/virtual-events/v1/universes/767752328/virtual-events`.

### Game passes (Tier 1, Roblox API, read 2026-12-09)

| Pass (ID) | Created | Last updated | Price | Note |
|---|---|---|---|---|
| Half Skill Cooldown (5145588) | 2018-09-17 | 2026-08-05 | 799 R\$ | Carried over from the old game |
| X2 Shard Drop (2070170254) | 2026-11-05 | 2026-11-25, about 10:37 UTC | 1,599 R\$ | Update falls on launch day |
| X2 Armor Drop Chance (2070600896) | 2026-11-05 | 2026-11-25, about 10:37 UTC | 799 R\$ | Update falls on launch day |

- The launch-day update times fit the 25 Nov launch.
- **Source:** `apis.roblox.com/game-passes/v1/universes/767752328/game-passes`. The .org site states the 2018 creation date correctly (https://superpowertrainingsimulator.org/items/).

### Game metadata

- **A snapshot of Roblox counters,** taken from the .org site's footer at 7 Dec 2026, 10:05 UTC:
  - 15,408 players online;
  - 261,315,154 visits;
  - 1,384,931 favourites.
- **Source:** https://superpowertrainingsimulator.org/. This is a Tier 4 copy of Tier 1 data; pull the numbers again from the Roblox games API before quoting them.

### Candidates to verify (do not publish without an in-game check)

- **Aura-progress display.**
  - SPW says the Psychic Power training display shows progress towards your next aura. Its example is "320M out of 10B Psychic Power".
  - It also says MS and JF have such displays.
  - This is plausible against the baseline's PP aura ladder.
  - **Source:** https://www.super-power-training-simulator.wiki/skills/super-power-training-simulator-auras
- **Videos to review for verification,** cited by https://spts.run/:
  - Drello, "The greatest Roblox game of all time has just been revived..." (29 Nov).
  - Drello, "How strong can \$10,000 Robux get you in SPTS?" (4 Dec; spends 15M tokens on multipliers).
  - SirUsefull on dumbbells and chains (2 Dec).
  - ReckolFlexSPTS, "NEW SPTS UPDATE!" (5 Dec).
  - AuroTricks, "How to AFK Farm Shards in SPTS".
  - ItzVexo, "Super Power Training Simulator Has REVIVED..." (2 Dec).

---

## (d) Exclude: Classic-era or wrong

### Classic-era content (keep out of new-game text; use only in a clearly labelled history or Classic box)

1. **The four-weight table and its requirements**, roughly:

   | Weight | MS needed | JF needed |
   |---|---|---|
   | 100 LB | 100 | 5K–9K |
   | 1 TON | 4.5K–5K | 207.5K–210K |
   | 10 TON | 565.8K–567K | 2M–2.1M |
   | 100 TON | 4.67M–10M | 10M–12M |

   Found at:
   - https://superpowertrainingsimulator.org/items/weights/
   - .com's "Community" rows on https://superpowertrainingsimulator.com/wiki/new/stats/movement-speed and https://superpowertrainingsimulator.com/wiki/new/stats/jump-force
   - the Classic comparison box on https://spts.run/weights/

   The new game has 9 weights (`/wiki/weights`; the 1.01 note gives 500 JF for 100 LB).
2. **Classic economy values.** All are labelled as Classic on these sites; never present them as new-game values.
   - 5 tokens a minute.
   - Largest Robux token pack: 30,000 tokens.
   - Private servers.

   Sources: https://superpowertrainingsimulator.com/wiki/new and https://superpowertrainingsimulator.com/wiki.
3. **Classic tick times:** FS 1 s, JF 1.5 s, push-ups 1.25 s.
   - .com's Classic column, the 1 s and 0.75 s values on https://superpowertrainingsimulator.org/stats/, and SPW's "previous interval of 1.25 seconds".
4. **Classic daily and weekly quests:** daily quests at 20 tokens; weekly quests at 100, 500 and 2,500.
   - Source: https://superpowertrainingsimulator.org/quests/, labelled "Legacy".
   - The new game's own small quests were removed in 1.04 and 1.21.
5. **The legacy rank table** up to XX with hero or villain kill counts, and the "18 Hero and Villain ranks" on the Classic index of .com.
   - Sources: https://superpowertrainingsimulator.org/ranks/ and https://superpowertrainingsimulator.com/wiki
6. **Classic-only skills and quests:**
   - the Grim Reaper special quest "under the bridge" (10T FS, BT and PP; Soul Reap plus 15K tokens);
   - the Ghost Rider contract;
   - the Soul Reap and Hellfire skills;
   - the Halloween 2026 event, which ended on 15 Nov, before the relaunch.

   Sources:
   - https://superpowertrainingsimulator.org/quests/
   - https://superpowertrainingsimulator.org/skills/
   - https://www.super-power-training-simulator.wiki/community/super-power-training-simulator-events
   - https://www.super-power-training-simulator.wiki/items/super-power-training-simulator-items-guide
   - https://www.super-power-training-simulator.wiki/skills/super-power-training-simulator-skills
7. **Classic keybinds:** Soul Reap G, Hellfire N, meditate on 3, and similar.
   - Sources: https://superpowertrainingsimulator.org/skills/ and https://superpowertrainingsimulator.org/how-to-play/
8. **Energy Sphere Punch "12 tiers".** The new game has 10.
   - Source: https://superpowertrainingsimulator.org/skills/
9. **Classic area names, map directions and Psychic layout:**
   - Ice Pool, Fire Pit / Lava Pool, Hellfire Pit;
   - the pumpkin-topped door to the Devil's area;
   - Iceberg x25;
   - "4 Psychic Temple lawns";
   - per-hour rates calculated from the 2020 wiki's 1 s tick.

   Sources: https://superpowertrainingsimulator.org/training-areas/, https://superpowertrainingsimulator.org/stats/, https://superpowertrainingsimulator.org/stats/body-toughness/
10. **The flight-speed cap of 1000 at 600K JF** and the "Flight Speed" setting.
    - Unverified and probably from Classic; spts.run rejects it.
    - Sources: https://superpowertrainingsimulator.org/guides/how-to-fly/ and https://superpowertrainingsimulator.org/stats/
11. **Visuals recalled from Classic:**
    - Soul Attack Lv 1 to 9 pictures;
    - the Bullet Punch "F" table;
    - the FS and BT aura descriptions said to be "same as Classic";
    - reputation and crown screenshots.

    All on the .com pages linked in section (b).
12. **Pre-relaunch codes:** NEWYEAR, FIRSTUPDATE, MILESTONE and BETA (earnaldo blog, mid-2026), plus all spin-off code lists (spts.run `/codes/`, and Beebom or Gamerant "SPTS: Return of the Reaper").
13. **Old Pro Game Guides pages and copies:**
    - Pro Game Guides' older SPTS guides: training areas, fly, movement speed, tokens;
    - the laughora.pages.dev scraper copy;
    - namu.moe.

### Wrong or out of date (do not use)

1. **"SPTS has no treadmill item or treadmill area"** and **"November 2026 reboot (version 1.8)"**: https://superpowertrainingsimulator.org/training-areas/gym/
2. **"Wrath, Holy Beacon and Void" listed as wings, and "Wrath and Overlord out at the Volcano":** https://superpowertrainingsimulator.org/items/wings/ and https://superpowertrainingsimulator.org/items/shards/
3. **Pack prices and odds and armor stats "not published":** https://superpowertrainingsimulator.org/items/shards/ and https://superpowertrainingsimulator.org/items/presence/
4. **"Dumbbells … restart the ladder":** https://superpowertrainingsimulator.org/training-areas/
5. **Quest-table errors:**
   - the PP tasks missing from Tiers 12, 17, 22, 23 and 24;
   - Tier 30 PP given as 25Sx;
   - Tier 19 reward given as "—";
   - Conceal Aura given as "1M FS and 1M BT".

   Sources: https://superpowertrainingsimulator.org/quests/ and the SPW quests, skills and items pages.
6. **"No changelog is published" and "no dated patch notes":** https://superpowertrainingsimulator.org/updates/ and https://superpowertrainingsimulatorwiki.wiki/updates/
7. **"Dying … costs reputation":** https://superpowertrainingsimulator.org/stats/body-toughness/
8. **"Open the Codes button in the main HUD"** (invented), and **"[the listing] does not identify a separate Classic experience"**: https://superpowertrainingsimulatorwiki.wiki/codes/ and https://superpowertrainingsimulatorwiki.wiki/classic/
9. **Version and ownership claims:**
   - spts.run: group 15762035 not linked, Endless "not found", Classic dated 2018 (https://spts.run/versions/);
   - .org: "Endless … no link to Sathopian" (https://superpowertrainingsimulator.org/versions/).

   Both contradict the Roblox API records in game-identification.md.
10. **spts.run misreadings:**
    - "named in patch notes 1.04 and 1.08" (only 1.04);
    - "31 quests at launch (now 60)", which misreads the launch post;
    - stale values from before the baseline's 7 Dec edits: Overlord Shard drop "unknown", Soul Attack thresholds left blank, Red Acid Pool AFK "~40T".

    Sources: https://spts.run/map/, https://spts.run/updates/, https://spts.run/skills/soul-attack/, https://spts.run/npcs/, https://spts.run/calculator/
11. **.com tokens page:**
    - the main-mission numbering and "Mission 3: Train 20 PP";
    - token amounts that are VIP-doubled but not labelled.

    Use the baseline's `/wiki/main-quests` instead. Source: https://superpowertrainingsimulator.com/wiki/new/tokens
12. **.com text out of date after 1.21 or 1.23:**
    - "All 11 weekly quests · 432,500" and "all 19 quests";
    - "top 3 … gold, silver or bronze";
    - "Hide Rank Effects turns it off";
    - "2 days and 6 hours for X - Class" (it is X+).

    Sources: https://superpowertrainingsimulator.com/new/tokens-calculator, https://superpowertrainingsimulator.com/wiki/new, https://superpowertrainingsimulator.com/wiki/new/squads
13. **.com MS and JF "Best place: 100 TON weight (red)".** It is out of date: heavier weights up to 10M TON (x1,000) exist, as .com itself shows on the same pages.

---

## Appendix: evidence on disk (research working folder, not part of the repository)

- `fansites/<site>/{robots.txt, sitemap*.xml, urls.txt, crawl.log, pages/*.html, pages/*.html.txt}` for the five crawled sites.
- `fansites/other/`: the HTTP 403 challenge pages from Pro Game Guides and Destructoid.
- `fansites/roblox_api/ve.json` (virtual events) and `fansites/roblox_api/gp.json` (game passes), both read on 2026-12-09.
