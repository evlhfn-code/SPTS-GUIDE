# Research Notes — Progression Systems & Route (new SPTS)

Research date 2026-12-09 · Labels T1/C/P/R/D/U.

## 1. Ranks (cosmetic, 22) [S16]

Pick which unlocked rank to display via the rank icon (bottom left). "Next Rank Req." box in
game shows the next requirement. Rank-ups need **Total Power** and **alive time** (since 1.21
for every rank; alive time paused in the Safe Zone; ranks above X were reset to X on 1.21).

| Rank | Total Power | Stay alive | Conf. |
|---|---|---|---|
| F | – | – | C |
| E | 100 | 5 min | C |
| D | 1K | 7 min | R |
| C | 10K | 10 min | C |
| B | 100K | 30 min | R |
| A | 1M | 1 h | C |
| S | 10M | 8 h | C |
| SS | 100M | 16 h | C |
| SSS | 1B | 1 day | C |
| X | 10B | 2 days | R |
| X+ | 100B | 2 d 6 h | C (1.21 screenshot) |
| X++ | 1T | 2 d 12 h | C |
| Y | 10T | 2 d 18 h | R |
| YY | 1Qa | 3 days | R |
| YYY | 100Qa | 3 d 6 h | C |
| Z | 10Qi | 3 d 12 h | C |
| ZZ | 1Sx | 3 d 18 h | C |
| ZZZ | 100Sx | 4 days | C |
| Ω | 10Sp | 4 d 6 h | R |
| ΩΩ | 1Oc | 4 d 12 h | R |
| ΩΩΩ | 10Oc | 4 d 18 h | R |
| ΩΩΩΩ | 1No | 5 days | R |

- Patch notes call the 2 d 6 h rank "X - Class"; in game it is the rank after X (X+). [S16]
- Rank Y+ emblem shine (1.22); always on since 1.23; since 1.24 also shown in Menu > Info (on the
  emblem and through the rank's name); since 1.26 the shine crosses the whole emblem, down to its
  tip. New pictures for ranks 17 & 22 (1.18).
- Alive time survives leaving/switching servers; resets on death. Whether the timer keeps
  running past a rank-up (so 5 days unbroken reaches ΩΩΩΩ) is **U**.
- Wiki tip about "empty private server" is invalid (no private servers) → excluded.

## 2. Reputation (hero / villain) [S16 — all R, adapted from Classic page]

- Attack an innocent/hero: −1; killing them costs more depending on their rank; killing
  villains raises reputation. A hero who kills a hero/innocent turns villain immediately.
- Per-victim cooldown **60 s**: you can kill the same player again, but you get no reputation for
  it until the 60 s are over (C, 9 Dec; the wiki's earlier "≈30 s" was an estimate).
- Setting: only damage villains. **Update 2026-12-10 (1.25):** three switches, Damage Heroes, Damage Villains and Damage
  Innocents (all on by default; an old choice is kept), replace the two old damage settings [S10].
  1.21: mutual same-hit kills give the downed player no rep.
- **Update 2026-12-11 (1.26):** fixed: reputation could reset to 0 after a death in SPTS Classic,
  with no death in this game; each game now counts only its own deaths [S10, T1-mirror]. This
  implies a death here can reset reputation (D; open question C12).
- Name colours change with reputation (1.21 fix: Innocent names no longer see-through). Each
  title colours the name tag and the chat name: Protector (+1) pale yellow tag (chat unknown);
  Lightbringer (+200) blue tag, bright green chat (C, 9 Dec).
- 22 hero titles (+1 Protector … +100,000 Savior of Worlds) and 22 villain titles (−1 Lawbreaker
  … −100,000 Harbinger of Doom); Innocent at 0. Full list → tables/requirements.md.
- **Caution:** the title list is "Community info" adapted from the Classic Fandom page; not yet
  independently confirmed for the new game.
- **Defeat Log and revenge (1.24, T1-mirror; prices C):** Menu > Defeat Log lists who defeated you
  (up to 100; an entry leaves after 30 days without a new defeat). A defeat gives a free revenge
  on that player for 24 h (up to 3 on one player); a revenge never costs reputation and the win
  pays reputation for their rank, on your own side. **Update 2026-12-10 (1.25):** a revenge no longer changes how
  reputation works: hitting a good-side player under a revenge makes you a Lawbreaker like any
  other hit, and a revenge win pays what any other win pays [S10]. They are told and can defend
  without penalty.
  Bought revenges: 5,000 / 20,000 / 80,000 / 320,000 Tokens (×4 on the same player; resets when
  they defeat you again or after 7 days without buying; a bought one stays until used). Warp: each
  revenge allows one jump to that player's server; you still have to find them, they are told you
  came, and a failed warp costs nothing. SHOW TAG puts a REVENGE tag above that player in your
  server; small tags also mark SQUAD REVENGE and BLACK LIST targets; only you see them. Black
  List: up to 100 players, never drop off, alert when one is in your server. Squad alert: a
  squadmate defeated by an outsider lets the squad in that server take revenge. The warp and tag
  rules are the wiki's revision of 21:53 CET (20:53 UTC) on 9 Dec; the first text said "warp to
  that player once, while they are in your server". [S10, S16]

## 3. Squads [S16]

| Item | Value | Conf. |
|---|---|---|
| Join a squad | 1T Total Power | C |
| Create a squad | 1Qa Total Power | C |
| Size | up to 100 | C |
| Ranks | Leader (1), Vice (2), Officer (3), Recruiter (4), Member (∞) | Permissions C (Leader R); limits U (SPTS Classic V1.80 log) |
| Invite | same server only | C |
| Kick / promote / demote | from any server | C |
| Activity log delay | up to 10 min (usually ~1) | C |
| Friendly fire | Settings → Prevent Damage to Squad Members; Prevent Damage to Ally Squads (1.24, off by default) | C / T1-mirror |
| Allies & Enemies (1.24) | Menu > Squad > Allies & Enemies; Leader, Vices and Officers manage, all read. Allies up to 3 (ask by name, starts on accept, either side ends); Enemies up to 5 (not asked). **Update 2026-12-10 (1.25):** up to 10 allies and 20 enemies; Kick asks first [S10, S16]. REQUESTS: ON / OFF blocks alliance requests. ALLY/ENEMY tags and an enemy-in-server chat line, seen by your squad only | C / T1-mirror |
| Leader leaves | sole member → squad deleted; else highest rank takes over (random between two Vices) | U (from Classic V1.80 log) |

**Squad Points (1.22):** 1 per minute alive outside Safe Zone (max 240/day), 15 per daily
quest, 60 per weekly quest; max 400/day/member; reset Saturday 11:00 UTC. To wear last week's
Most Active place you need 300+ own points for that squad (the 48 h membership rule was dropped
in 1.24).

**Top Squads (1.23):** Most Active (weekly points) and Strongest (sum of the squad's 10
strongest members). Top 100 of each board wear their place on the squad line (#1–3 shine,
#4–10 coloured, #11–100 plain); Strongest place worn right after joining (1.24; was after 48 h in
the squad); first Most-Active top-100 worn after the 12 Dec 2026 reset. Settings can hide your own
squad's places. Since 1.24 the Top Squads page lists the top 100 of both boards (was 20; lower rows
fill in during a server's first minutes), and the member list shows each member's points this week
and Total Power.

Derived (D): max Squad Points per member per week = 7 × 400 = 2,800; a full 100-member squad
caps at 280,000/week. Reaching 300 points needs e.g. 240 alive-minutes + 4 dailies.

## 4. Leaderboards
"All five leaderboards" reworked in 1.16 (likely one per stat — **U** exact metrics). Store text:
"Compete in Global Leaderboards". Scientific-number setting applies to them (1.05).

## 5. Progression stage model (draft for Chapter 4)

Stages chosen by real unlock gates (not arbitrary numbers):

| Stage | Gate in | Key gate out | Why the gate matters |
|---|---|---|---|
| 0 First minutes | join | Main Quest T3 done (100 PP) | Rock (x10 FS), Invisibility |
| 1 Early | Rock | **Fly (T9: 10K JF + 10K PP)** | Crystal x100, fly-meditation x10, sky access |
| 2 Developing | Fly | 1M FS/BT/PP (T12) & 1M PP First Lawn | First Lawn x100, Conceal Aura |
| 3 Mid | 1M | **1B FS / 1B BT / 1B PP** | Blue God Star, Hell Fire Pit, Second Lawn, Presence auras wearable, gang farming begins (Bully 65M TP) |
| 4 Late | 1B | **10T FS / 10T BT; 1T PP** | Red God Star, Red Acid Pool, Bridge |
| 5 Advanced | 10T | Chains (25T BT) & Dumbbells (250T FS) — T22/T23 | Equipment multipliers ≫ areas |
| 6 Endgame | Qa+ | T30 (400Qi FS, 2Sx BT, 24.99Sx PP) → badge; Crescent Moon 15Oc PP; Weight VII 400Sp | Rank ΩΩΩΩ at 1No TP + 5 days alive |

Gang progression overlay: Bully (65M TP) → Gangster (12B) → Crusher (1.03T) → Scarface (7.8T)
→ The Bolt (420T) → Primal (41.5Qa) → Rogue (21.5Qi) → Slayer (490Qi) → Champion (60Sx) →
Overlord (204Sp).

## 6. Bottlenecks identified
1. **Fly gate** — needs JF 10K + PP 10K; PP is the slowest early stat (1.5 s ticks, no area
   until 1M) → train PP early, buy PP multipliers early.
2. **PP 1M → First Lawn** — flying meditation x10 is the only boost until 1M.
3. **Tokens** — 500/min flat; each multiplier doubling costs ~2–2.5× more → AFK income time
   dominates mid/late game.
4. **Presence aura gate** — 1B PP before any presence bonus applies.
5. **Combat gates** — gang Recommended TP and Soul Attack PP thresholds; quest T15 (10 City
   Bullies, Bully gang 65M TP) and T28 (10 Rogue, 21.5Qi TP).
6. **Alive time for ranks** — deaths reset it; PvP hotspots (Rock) risky.
7. **MS/JF** need 100M each for T26 and weekly quests; only weights (max x1,000) and Gym help.
