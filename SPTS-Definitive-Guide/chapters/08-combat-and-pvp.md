# Part VIII — Combat and PvP

> **Applies to:** new SPTS (place 2202352383), v1.26, researched 2026-12-11.
> Labels **T1 C P R D U** — see [Chapter 1 §15](01-introduction.md#15-how-to-read-this-guide-confidence-labels).

Combat in the new SPTS comes down to **ratios between stats**: your Fist Strength against
their Body Toughness, your Psychic Power against theirs. The thresholds are known. The exact
damage and health formulas are **not published**, so this chapter keeps the verified rules
separate from estimates, and every calculation shows its inputs.

> [!WARNING]
> **What is not known:** the base punch damage formula, how much health Body Toughness gives,
> and how many hits a fight takes. Anything below that depends on these is labelled **D**
> (derived here) or **U**. Nothing in this chapter was tested in game by the author.

**In this chapter**

1. [Where and when you can fight](#1-where-and-when-you-can-fight)
2. [What each stat does in a fight](#2-what-each-stat-does-in-a-fight)
3. [The damage rules](#3-the-damage-rules)
4. [Ratio decision chart](#4-ratio-decision-chart)
5. [Worked examples](#5-worked-examples)
6. [Damage and health bonuses](#6-damage-and-health-bonuses)
7. [Skills in combat — quick reference](#7-skills-in-combat--quick-reference)
8. [Builds and counters](#8-builds-and-counters)
9. [PvP tactics](#9-pvp-tactics)
10. [Reputation: hero or villain](#10-reputation-hero-or-villain)
11. [Squads and friendly fire](#11-squads-and-friendly-fire)
12. [Fair play, bans and exploits](#12-fair-play-bans-and-exploits)
13. [Open questions and how to test them](#13-open-questions-and-how-to-test-them)

---

## 1. Where and when you can fight

| Rule | Detail | Conf. |
|---|---|---|
| PvP everywhere except the **Safe Zone** | The starter street at spawn is the only place nobody can hurt you. | C [S19] |
| **NPC force field** | While you talk to an NPC you can't be hurt. | C [S19] |
| **Respawn rule** | Right after respawning you must **walk** before you can attack other players (monsters exempt). | T1-mirror (1.23) [S10] |
| **Death** | You respawn in the city; since 1.16 you are **not** returned to your AFK spot. Death resets **alive time** (ranks). | T1-mirror [S10] |
| **HP after leaving** | Leave alive → you rejoin at the same spot with the same HP (within 5 min). Leaving dead or rejoining no longer refills HP. | T1-mirror (1.04, 1.22) [S10] |
| **Bloxy Trophy** | Non-damaging "intimidation" item for Classic veterans — see [Chapter 10](10-items-and-economy.md). Raising it ends Invisibility. | C [S16] |

---

## 2. What each stat does in a fight

| Stat | Offence | Defence | Other combat role |
|---|---|---|---|
| **Fist Strength (FS)** | Punch, Energy Sphere, Bullet Punch, Hammer Strike | — (Hammer Strike checks the *target's* FS) | — |
| **Body Toughness (BT)** | — | **Max health**; reduces damage from **FS** attacks; **Damage Reflection** | Nothing against psychic attacks |
| **Psychic Power (PP)** | Soul Attack, Sword Array, Killing Intent | The **only** defence against psychic attacks | **Invisibility**: hidden from players with less PP; you see invisible players with less PP |
| **Movement Speed (MS)** | — | Escape | Run speed; **Teleport** distance |
| **Jump Force (JF)** | — | Escape | Jump height; **Fly** speed |
| **Total Power (TP)** | — | — | Shown on gang signs as a *recommendation* only; the difficulty label uses the real ratios (1.15) |

Sources: S11, S14, S17.

---

## 3. The damage rules

| # | Rule | Conf. |
|---|---|---|
| R1 | **BT reduces damage from FS attacks.** | C |
| R2 | If the attacker's **FS ≥ 10× the defender's BT**, **one punch can kill**. | R (stated on several pages, untested numbers) |
| R3 | **Damage Reflection** (passive from Tier 5): reflects about **10 % per 1×** that the defender's BT exceeds the attacker's FS; **5× → 50 %**, **≥ 10× → 100 %**. How much of the punch the defender still takes is not documented. | R |
| R4 | **Psychic attacks ignore BT.** Only the defender's PP protects. | C |
| R5 | **Soul Attack** works only if the attacker's **PP ≥ 10× the target's PP**. One cast lasts up to **12 s**. | C / T1-mirror |
| R6 | **Hammer Strike** works only if the attacker's **FS ≥ 100× the target's FS** ("Your Fist Strength must be at least 100 times greater than your target's Fist Strength."). A very-high-BT target was unharmed and the attacker died to reflection. | R |
| R7 | **Sword Array** damages a target only if the attacker's **PP ≥ 100× the target's PP** ("Your Psychic Power must be at least 100 times greater than your target's Psychic Power. If it is, the swords can damage them. If it isn't, they won't deal any damage at all."). It is a minimum, **not a one-shot**: above it the damage depends on your PP. | C |
| R8 | **Killing Intent** works on players with **≥ 1,000,000× less PP** (Sath's in-game explanation). | R |
| R9 | **Wings** multiply punch damage and, since 1.21, **Soul Attack** damage. | C / T1-mirror |
| R10 | **Armor** adds **Max HP**; since 1.21 it also **lowers Soul Attack damage** taken. | C / T1-mirror |
| R11 | **Half Skill Cooldown** pass: punch cooldown **1 s → 0.5 s**, all skills recharge 2× faster; **no training effect**. | T1 (official pass text) |

**Monster combat** uses the same stat ratios and shows them as a **difficulty label** (since
1.15): **Easy** = your FS is above the enemy's BT (full punch damage) *or* your PP is ≥ 10× the
enemy's; **Hard** = 10–100 % of each punch lands; **Extreme** = 1–10 %; **Impossible** = none.
"**Too weak!**" appears when a hit does under 1 % of a monster's HP (1.22). [S17, S10]

> [!NOTE]
> **Hypothesis (U), not a fact:** the monster bands are consistent with "the share of a punch
> that lands = your FS ÷ their BT, capped at 100 %" (Hard = 0.1–1×, Extreme = 0.01–0.1×). No
> source states this formula. A test is in [§13](#13-open-questions-and-how-to-test-them).

---

## 4. Ratio decision chart

```mermaid
flowchart LR
  A[You attack a player] --> B{Attack type?}
  B -- "Punch / Sphere / Beam (FS)" --> C{"Your FS ÷ their BT"}
  C -- "≥ 10" --> C1["One hit can kill (R2)"]
  C -- "1 to 10" --> C2["Damage lands; several hits (amount U)"]
  C -- "< 1" --> C3{"Their BT ÷ your FS"}
  C3 -- "≥ 10" --> C4["100 % reflected — you hurt yourself (R3)"]
  C3 -- "1 to 10" --> C5["~10 % per 1× reflected back (R3)"]
  B -- "Hammer Strike" --> H{"Your FS ÷ their FS"}
  H -- "≥ 100" --> H1["Works (often kills) — but reflection can still apply (R6)"]
  H -- "< 100" --> H2["Nothing happens + message"]
  B -- "Soul Attack / Sword Array / Killing Intent (PP)" --> P{"Your PP ÷ their PP"}
  P -- "≥ 1,000,000" --> P1["Killing Intent works (R8)"]
  P -- "≥ 100" --> P2["Sword Array can hurt them (R7)"]
  P -- "≥ 10" --> P3["Soul Attack works; BT irrelevant (R4, R5)"]
  P -- "< 10" --> P4["Psychic attacks fail"]
```

*Figure 8.1 — Which attack works, by stat ratio. Rule numbers R2–R8 are the rules in [§3](#3-the-damage-rules). Static image: [combat-ratio-chart.svg](../assets/diagrams/combat-ratio-chart.svg).*

---

## 5. Worked examples

All examples apply the rules above to made-up stat lines. The **rules** carry their own
labels; the **arithmetic** is **D**.

| Example | Situation | Calculation | Outcome |
|---|---|---|---|
| 1 | Attacker 50K FS vs defender 4K BT (at the Rock) | 50,000 ÷ 4,000 = **12.5 ≥ 10** | One punch can kill (R2) |
| 2 | Attacker 1B FS vs defender 5B BT | 5B ÷ 1B = **5** | Defender reflects ~**50 %** of each punch back to the attacker (R3) |
| 3 | Attacker 1B FS vs defender 20B BT | 20 ≥ 10 | **100 % reflected** — the attacker only hurts themself (R3) |
| 4 | Attacker 2T PP; targets with 150B and 300B PP | 2T ÷ 150B = **13.3** ✓; 2T ÷ 300B = **6.7** ✗ | Soul Attack works on the first only — regardless of BT (R4, R5) |
| 5 | Hammer Strike: attacker 5Qa FS; targets 40T and 60T FS | 5Qa ÷ 40T = **125** ✓; 5Qa ÷ 60T = **83** ✗ | Works on the first; "must be at least 100 times greater" on the second (R6) |
| 6 | Sword Array: attacker 100Qa PP; target 900T PP | 100Qa ÷ 900T = **111 ≥ 100** | The swords can hurt them; not a guaranteed kill (R7) |
| 7 | Killing Intent: attacker 1Sx PP (10²¹); target 1Qa PP (10¹⁵) | 10²¹ ÷ 10¹⁵ = **1,000,000** | Works — exactly at the threshold (R8) |
| 8 | Gang sign says "Soul Attack 50M PP" (Bully) | Sign = 10× enemy PP (C) → Bully PP = **5M** | Any PP ≥ 50M makes Bullies "Easy" for Soul Attack |

**Reading examples 1 and 3 together:** at a 1 : 1 stat budget, BT is the safer stat — a defender
needs only **10×** the attacker's FS to reflect everything, the same ratio an attacker needs to
one-shot a defender. Whoever is further ahead in *their* ratio wins.

---

## 6. Damage and health bonuses

| Source | Bonus | How it stacks | Conf. |
|---|---|---|---|
| **Wings** (worn) | +50 % … +900 % DMG (by family and tier) | Added to the other damage bonuses | C (T1/T4 values) / R (T2/T3) |
| Wing **Collection** | +1 % DMG per wing family ever obtained | Added | C |
| **Gangster (Dark) armor set** | +5 % damage | Added | C |
| **Armor pieces** | +3 % … +224 % Max HP each; full gang sets +25 % … +910 % HP (Overlord +910 % since 1.25, was +800 %) | Added; set bonus via Hunt Index | C / R / T1-mirror |
| Shop armor (Undead / Frost Wraith / Infernal) | +30 % … +100 % HP per piece | Added | R |

**Checked example (C):** Venom Fang Wings Tier 4 (+820 %) + Collection (+8 %) + Gangster set
(+5 %) = **+833 %** in *Bonus Detail* — the bonuses **add up**, then multiply damage:
**×9.33** (D: 1 + 8.33). [S16]

**Example screen (R, one player):** +576 % FS/BT/PP, **+350 % Max Health**, **+665 % Damage**.
Bonus Detail's Max Health and Damage lines only matter in fights. [S20]

**Low health warning (1.25):** the edges of your screen glow red when you are under 20 % health,
and blink faster under 10 %. [S10]

**How armor changes a Soul Attack duel (D, hypothesis):** if Max HP bonus works as a health
multiplier, a target with the full Infernal shop set (+360 % HP) has **4.6×** the health and
needs 4.6× the Soul Attack damage — about as much as **+360 % wing damage** on the attacker
would cancel out. The exact formula is **U**.

---

## 7. Skills in combat — quick reference

| Skill | Use it for | Avoid when | Details |
|---|---|---|---|
| Punch | Finishing; one-shots at FS ≥ 10× BT | Target BT > your FS (reflection) | [Ch. 5](05-powers-and-abilities.md#punch) |
| Energy Sphere | Groups (multi-hit) | Same as punch | [Ch. 5](05-powers-and-abilities.md#energy-sphere-punch) |
| Bullet Punch | Fleeing targets | Same as punch | [Ch. 5](05-powers-and-abilities.md#bullet-punch) |
| **Soul Attack** | **Tanks** with low PP | Target PP > 1/10 of yours | [Ch. 5](05-powers-and-abilities.md#soul-attack) |
| Hammer Strike | Much weaker FS targets | High-BT targets (reflection) | [Ch. 5](05-powers-and-abilities.md#hammer-strike) |
| Sword Array | Late-game PP damage on much weaker players | Target PP > 1/100 of yours (then it does no damage) | [Ch. 5](05-powers-and-abilities.md#sword-array) |
| Killing Intent | Clearing far weaker crowds | Almost every equal fight | [Ch. 5](05-powers-and-abilities.md#killing-intent) |
| Invisibility | Escaping, ambushes | Targets with more PP see you | [Ch. 5](05-powers-and-abilities.md#invisibility) |
| Teleport / Dash / Fly | Disengage, chase | — | [Ch. 5](05-powers-and-abilities.md#teleport) |
| Damage Reflection | Passive deterrent | — | [Ch. 5](05-powers-and-abilities.md#damage-reflection) |

---

## 8. Builds and counters

| Build | Strong against | Weak against | Notes |
|---|---|---|---|
| **FS glass cannon** | Low-BT players | **BT tanks** (reflection); psychic users with 10× your PP | Fastest kills on most beginners |
| **BT tank** | FS attackers (reflection up to 100 %) | **PP users** (psychic ignores BT) | Safest AFK trainer — but helpless vs Soul Attack |
| **PP psychic** | **BT tanks**, low-PP players; sees invisible weaker players | Players with ≥ 1/10 of your PP | Strongest late-game PvP (Sword Array, Killing Intent) |
| **Balanced** | Avoids hard counters | Specialists in their own ratio | Fits the quest chain, which asks for all stats |

**The counter triangle (D from the rules):** **FS beats low BT → BT reflects FS → PP ignores
BT → high PP defends against PP.** Because PP is both an attack and the only psychic defence,
falling far behind in PP is the most dangerous gap in PvP.

---

## 9. PvP tactics

1. **Check the ratio before you swing.** Punching a tank can kill *you* (§5, example 3).
2. **Open with Soul Attack** on players who are obviously tanky (big BT aura, tank gear) but
   have low PP.
3. **Invisibility** hides you from anyone with less PP — attacking or raising the Trophy ends it.
4. **Disengage** with Teleport (MS-based), Dash and Fly (JF-based); weights shorten Teleport.
   Since 1.25 the edges of your screen glow red under 20 % health: that is the moment to leave.
5. **AFK safely:** train where your BT is above the AFK-safe level, keep PP high enough that
   psychic attackers need 10× yours, and remember that death stops AFK training (1.16).
6. **The Rock** next to spawn is the classic hunting ground for beginners — leave it once you fly.
7. **Hide your strength:** *Conceal Aura* (Tier 12) hides your aura; others can hide yours on
   their own screen (1.23).
8. **Take your revenge (1.24):** a player who defeats you gives you a free revenge on them for
   24 hours, and each revenge lets you jump once to their server (you still have to find them).
   They are told and can defend without a penalty. Since 1.25 a revenge follows the normal
   reputation rules: hitting a good-side player still makes you a Lawbreaker (§10.1).

---

## 10. Reputation: hero or villain

| Rule | Detail | Conf. |
|---|---|---|
| Start | Everyone starts **Innocent (0)** | R |
| Attacking an innocent or a hero | **−1** reputation | R |
| Killing an innocent or a hero | Costs more, depending on their rank | R |
| Killing a villain | **Raises** your reputation | R |
| Hero kills hero/innocent | Turns **villain immediately** | R |
| Same victim again | **60 s** per victim: you can kill them again, but the kill gives no reputation until the 60 s are over (the wiki's earlier "~30 s" was an estimate) | C |
| Mutual kill (same hit) | The player already down gets no reputation (1.21) | T1-mirror |
| Deaths in SPTS Classic (1.26) | Fixed: your reputation could reset to **0** with no death in this game, because a death in SPTS Classic was counted here too. Each game now counts only its own deaths. The wording implies that a death in this game can reset reputation to 0 (D, from the note's wording; open question C12) | T1-mirror / D |
| Revenge | Since 1.25 a revenge changes none of these rules: hitting a good-side player under a revenge makes you a Lawbreaker like any other hit, and a revenge win pays what any other win pays. In 1.24 a revenge hit never cost reputation (§10.1) | T1-mirror |
| Damage settings (1.25) | Three switches replace the two old damage settings: **Damage Heroes**, **Damage Villains** and **Damage Innocents**. All are on by default, and an old choice is kept. The notes don't name the old two; the wiki still describes an option to only be able to damage villains (R), which with the new switches means Damage Villains alone (D, from their names) | T1-mirror / R / D |
| Names | Name colour changes with reputation (T1-mirror). Each title colours your name tag and your chat name: **Protector (+1)** pale yellow tag; **Lightbringer (+200)** blue tag, bright green in chat (C). The other titles' colours are not documented yet | T1-mirror / C |

**Titles:** 22 hero titles from **Protector (+1)** to **Savior of Worlds (+100,000)** and 22 villain
titles from **Lawbreaker (−1)** to **Harbinger of Doom (−100,000)**. Full list:
[tables/requirements.md](../tables/requirements.md#reputation-titles).

> [!CAUTION]
> The reputation rules and titles are "Community info" **adapted from the Classic wiki** and
> not yet independently confirmed for the new game (R). Dying resets alive time. Whether dying
> costs reputation is **open (C12)**: no rule says so, but the 1.26 fix for reputation that "could
> reset to 0 with no death in this game" implies that a death here can reset it (D). Until 1.26
> this box said dying does not cost reputation.

### 10.1 Defeat Log and revenge (1.24)

Update 1.24 added a way to answer a defeat, and 1.25 changed its reputation rule. The rules come
from the patch notes (T1-mirror), the token prices from the wiki's confirmed table (C). [S10, S16]

| Feature | How it works | Conf. |
|---|---|---|
| **Defeat Log** | Menu → Defeat Log lists the players who defeated you (up to 100), how often and when. An entry leaves after 30 days without a new defeat | T1-mirror |
| **Free revenge** | A player who defeats you gives you a free revenge on them for 24 hours, up to 3 on one player | T1-mirror |
| **Reputation** | Since 1.25 a revenge doesn't change how reputation works: hitting a good-side player under a revenge makes you a Lawbreaker like any other hit, and a revenge win pays the same reputation as any other win. In 1.24 a revenge hit never cost reputation, and the win always paid reputation for their rank, on your own side | T1-mirror |
| **The other player** | Is told, and can defend themselves without a penalty | T1-mirror |
| **Bought revenge** | With no free revenge left, buy one with Tokens: 5,000 for the first on a player, then 20,000, 80,000 and 320,000 (×4 each time). The price starts over when that player defeats you again, or after 7 days without buying one on them. A bought revenge stays until you use it | C (prices) / T1-mirror |
| **Warp** | Each revenge lets you jump once to that player's server. You still have to find them yourself, and they are told you came. A failed warp costs nothing | T1-mirror |
| **Black List** | Save up to 100 players from your Defeat Log. They never drop off, and you are told when one of them is in your server | T1-mirror |
| **Squad alert** | When a squadmate is defeated by a player outside your squad, your squad in that server is told and can take revenge for them | T1-mirror |
| **Tags** | **SHOW TAG** puts a REVENGE tag above that player in your server. Small tags also mark your SQUAD REVENGE and BLACK LIST targets. Only you see them | T1-mirror |

The wiki revised the warp and tag rules at 21:53 CET (20:53 UTC) on 9 Dec, the same evening it
first posted the 1.24 notes. This table follows the revised text, which is also the wording of a
copy of the announcement itself [S47]. The 1.25 reputation rule is word for word in a copy of the
1.25 announcement too [S48].

On phones and tablets the Defeat Log rows are larger and its messages show in a large box. By the
×4 rule a fifth bought revenge would cost 1,280,000 Tokens (D; the wiki's table stops at the
fourth). What revenges cost in playing time: [Chapter 10 §2.3](10-items-and-economy.md#23-bought-revenges-124).
How much reputation a win pays for each rank is not documented (open question C6); since 1.25 a
revenge win pays the same as any other.

**Fixed in 1.25:** a player could turn Lawbreaker and get "Innocents Killed" when someone attacked
them under a revenge and was defeated by their own reflected damage. [S10]

---

## 11. Squads and friendly fire

- **Prevent Damage to Squad Members** (Settings; renamed from "Gang Members" in 1.22; a leftover old label was fixed in 1.23)
  stops you hurting squadmates. [S10]
- **Prevent Damage to Ally Squads** (Settings, 1.24, off by default): turn it on and your attacks
  no longer hurt members of allied squads. [S10]
- **Allies & Enemies** (1.24): a squad can have up to 10 allied and 20 enemy squads (3 and 5
  before 1.25). Their members
  near you get a small ALLY or ENEMY tag that only your squad sees. Rules in
  [Chapter 10 §12](10-items-and-economy.md#12-squads-and-squad-points). [S10, S16]
- Squads need **1T TP to join, 1Qa TP to create**, hold up to 100 members. Full squad rules are
  in [Chapter 10](10-items-and-economy.md). [S16]

---

## 12. Fair play, bans and exploits

- 1.21 added **"new moderator tools and more protection against cheating"**; ban messages now
  say why and where to appeal; chat shows the hourly ban **count**, not names. [S10]
- 1.23 fixed an **Energy Sphere exploit**. [S10]
- Script sites advertise "auto farm" scripts for SPTS. This guide does not link or describe
  them: they break Roblox's Terms of Use, risk malware and bans, and the game already has a
  built-in Auto Train / Auto Rejoin. (Community audit, `research/sources-community.md` §6.)

---

## 13. Open questions and how to test them

| ID | Question | Test |
|---|---|---|
| C1 | Base punch damage formula, and health from BT | Two players: fixed FS attacker, defenders with BT at 0.5×, 1×, 2× FS; record the HP bar after one punch. Record max HP shown at several BT values (no armor) |
| C2 | Energy Sphere / Bullet Punch multipliers (Classic: 2.4–3.6× / 1.6–2.4× FS — **U**) | Compare one sphere and one punch on the same target |
| C6 | Reputation per kill for each rank (a revenge win pays the same since 1.25) | Track reputation before and after kills |
| C7 | Sword Array damage above the 100× PP minimum | Hit a willing player at 100×, 1,000× and 10,000× PP; record the HP lost |
| C8 | What "completely hidden" hides that invisibility does not (1.24) | Two players at about 999× and 1,001× PP: note what the weaker one still sees |
| C9 | Is the landed share = FS ÷ BT? | On a gang marked Hard, compare damage per punch at two FS values |
| C10 | Hits-to-kill at FS = 2×, 5× BT | Count punches on a training partner |
| C11 | Armor vs FS damage (only Soul Attack is documented) | Same attacker, defender with and without a full armor set |
| C12 | Does a death reset your reputation to 0? (implied by the 1.26 notes) | Note your reputation, die once, and read it again |

See [research/unresolved-questions.md](../research/unresolved-questions.md) §C.

---

### Sources for this chapter

- **S05** Roblox Game Pass API — Half Skill Cooldown — <https://apis.roblox.com/game-passes/v1/game-passes/5145588/product-info>
- **S10** SPTS Wiki: Game Updates — <https://superpowertrainingsimulator.wiki/updates>
- **S11** SPTS Wiki: Stats pages (Body Toughness, Fist Strength, Psychic Power) — `/wiki/body-toughness`, `/wiki/fist-strength`, `/wiki/psychic-power`
- **S14** SPTS Wiki: Skills pages (Punch, Damage Reflection, Soul Attack, Hammer Strike, Sword Array, Killing Intent) — <https://superpowertrainingsimulator.wiki/wiki/skills>
- **S16** SPTS Wiki: Reputation, Armor, Wings, Squads, Bloxy Trophy — `/wiki/reputation`, `/wiki/armor`, `/wiki/wings`, `/wiki/squads`, `/wiki/bloxy-trophy`
- **S17** SPTS Wiki: Gangs — <https://superpowertrainingsimulator.wiki/wiki/gangs>
- **S19** SPTS Wiki: Places, FAQ — `/wiki/places`, `/wiki/faq`
- **S20** superpowertrainingsimulator.com — Bonus Detail example — <https://superpowertrainingsimulator.com/wiki/new/training-gains>
- **S47** Update 1.24 announcement (supplied copy) — `research/raw/supplied/update-1.24-announcement.txt`
- **S48** Update 1.25 announcement (supplied copy) — `research/raw/supplied/update-1.25-announcement.txt`
- Community audit (research/sources-community.md) — script-site listings noted, not opened
