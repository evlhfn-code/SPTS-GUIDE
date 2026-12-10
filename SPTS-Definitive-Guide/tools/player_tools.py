"""Build html/tools.html: a progress checklist and a token calculator for players.

Called by build_guide.py. Every item and number on the page is read at build time from the
guide's own tables (tables/*.md and Chapter 10), so the page follows them when they change.
The build stops if a table it reads has moved or no longer adds up.
"""
from __future__ import annotations

import html
import json
import re

from check_links import plain_text

SUFFIX = {"K": 1e3, "M": 1e6, "B": 1e9, "T": 1e12, "Qa": 1e15, "Qi": 1e18, "Sx": 1e21,
          "Sp": 1e24, "Oc": 1e27, "No": 1e30}
NUMBER = re.compile(r"(\d[\d,]*(?:\.\d+)?)\s*(Qa|Qi|Sx|Sp|Oc|No|K|M|B|T)?(?![A-Za-z])")
STATS = [("FS", "Fist Strength"), ("BT", "Body Toughness"), ("MS", "Movement Speed"),
         ("JF", "Jump Force"), ("PP", "Psychic Power")]
# The confidence labels, as tools/html-template/app.js marks them in the guide's tables
LABEL_TOKEN = re.compile(r"(^|[\s/(,;])(T1-mirror|T1|R\+|C|P|R|D|U)(?=$|[\s/),;.:])")
LABEL_NAMES = {
    "T1": "T1: official (Roblox data, store text, developer patch notes)",
    "T1-mirror": "T1-mirror: developer patch notes, read from the wiki's copy",
    "C": "C: confirmed (tested twice, or legible on screen)",
    "P": "P: partly tested (one tester)",
    "R": "R: reported by players, not yet tested by a second person",
    "R+": "R+: reported, and checked independently on a second site",
    "D": "D: derived in this guide (formula and inputs shown)",
    "U": "U: unverified, conflicting or carried over from Classic",
}


def text(md: str) -> str:
    """A table cell as plain text."""
    s = plain_text(md).replace("\\$", "$").replace("\\|", "|")
    return re.sub(r"\s+", " ", s).strip()


def number(s: str) -> float | None:
    m = NUMBER.search(s)
    if not m:
        return None
    return float(m.group(1).replace(",", "")) * SUFFIX.get(m.group(2) or "", 1)


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def table(doc, heading: str) -> list[dict[str, str]]:
    """The first table under a heading, as rows of {column: Markdown cell}."""
    h = next((h for h in doc.headings if text(h.text) == heading), None)
    if h is None:
        raise SystemExit(f"player tools: no heading '{heading}' in {doc.path}")
    rows, header = [], None
    for line in doc.lines[h.line + 1:]:
        if line.startswith("#"):
            break
        if not line.startswith("|"):
            if header:
                break
            continue
        cells = [c.strip() for c in re.split(r"(?<!\\)\|", line.strip()[1:-1])]
        if header is None:
            header = [text(c) for c in cells]
        elif not set("".join(cells)) <= set("-: "):
            rows.append(dict(zip(header, cells)))
    if not rows:
        raise SystemExit(f"player tools: no table under '{heading}' in {doc.path}")
    return rows


def label(cell: str) -> str:
    """A Conf. cell with its labels as badges, as the guide's tables show them. "P → R+" (a
    label that changed) shows only the current one."""
    t = text(cell).split("→")[-1].strip()
    if not t:
        return ""
    out = LABEL_TOKEN.sub(lambda m: f'{m.group(1)}<span class="lbl lbl-{m.group(2).replace("+", "plus")}" '
                                    f'title="{LABEL_NAMES[m.group(2)]}">{m.group(2)}</span>', html.escape(t))
    return f' <span class="ck-conf">{out}</span>'


def gather(docs: dict) -> tuple[list[dict], dict]:
    """(checklist groups, calculator data) from the guide's tables."""
    by_path = {d.path: d for group in docs.values() for d in group}
    quests, req, train, items = (by_path[f"tables/{t}.md"] for t in ("quests", "requirements", "training", "items"))
    ch10 = by_path["chapters/10-items-and-economy.md"]
    ch12 = by_path["chapters/12-advanced-strategies.md"]
    if "3-spending-tokens" not in ch12.anchors:
        raise SystemExit("player tools: Chapter 12 has no section '3. Spending tokens'")

    def link(doc, heading: str) -> str:
        h = next(h for h in doc.headings if text(h.text) == heading)
        return "index.html#" + doc.html_id(h.local)

    groups = []

    def group(key, title, doc, heading, entries):
        groups.append({"key": key, "title": title, "href": link(doc, heading), "items": entries})

    rows = [r for r in table(quests, "Main quests (Sath)") if text(r["Tier"]).isdigit()]
    group("quests", "Main quests (Sath)", quests, "Main quests (Sath)", [
        {"id": f"quest-{text(r['Tier'])}", "name": f"Tier {text(r['Tier'])}",
         "detail": text(r["Quests"]) + ("" if text(r["Unlock"]) in ("—", "–", "") else f" → {text(r['Unlock'])}"),
         "tokens": number(text(r["Tier total"]))} for r in rows])
    if [int(text(r["Tier"])) for r in rows] != list(range(1, 31)):
        raise SystemExit("player tools: the main-quest table no longer has tiers 1-30 in order")

    rows = table(req, "Ranks")
    group("ranks", "Ranks", req, "Ranks", [
        {"id": f"rank-{text(r['#'])}", "name": text(r["Rank"]),
         "detail": ("starting rank" if text(r["Total Power"]) in ("–", "—") else
                    f"{text(r['Total Power'])} Total Power, {text(r['Alive time']).rstrip(' ¹')} alive"),
         "label": label(r["Conf."])} for r in rows])

    rows = table(req, "Gang requirements")
    group("gangs", "Gangs defeated", req, "Gang requirements", [
        {"id": f"gang-{text(r['Tier'])}", "name": text(r["Gang"]),
         "detail": f"Tier {text(r['Tier'])}, {text(r['Where'])}; recommended {text(r['Rec. TP'])} Total Power",
         "label": label(r["Conf."])} for r in rows])

    rows = table(train, "Leg weights (MS and JF)")
    group("legweights", "Leg weights", train, "Leg weights (MS and JF)", [
        {"id": f"legweight-{slug(text(r['Weight']))}", "name": text(r["Weight"]),
         "detail": f"{text(r['Mult.'])}; needs {text(r['MS needed'])} MS and {text(r['JF needed'])} JF",
         "label": label(r["Conf."])} for r in rows])

    rows = table(train, "Dumbbells (FS)")
    group("dumbbells", "Dumbbells", train, "Dumbbells (FS)", [
        {"id": f"dumbbell-{slug(text(r['Dumbbell']))}", "name": text(r["Dumbbell"]),
         "detail": f"{text(r['Mult.'])}; needs {text(r['FS needed'])} FS",
         "label": label(r["Conf."])} for r in rows])

    rows = table(train, "Chains (BT)")
    first = next(iter(rows[0]))
    equip = next(r for r in rows if text(r[first]).startswith("Can equip at"))
    mult = next(r for r in rows if text(r[first]) == "Chain multiplier")
    conf = next(r for r in rows if text(r[first]) == "Conf.")
    group("chains", "Chains", train, "Chains (BT)", [
        {"id": f"chain-{slug(name)}", "name": name,
         "detail": f"{text(mult[name])}; wear from {text(equip[name])} BT", "label": label(conf[name])}
        for name in list(rows[0])[1:]])

    rows = table(items, "Wings")
    group("wings", "Wings (any rarity)", items, "Wings", [
        {"id": f"wings-{slug(text(r['Wings']))}", "name": text(r["Wings"]),
         "detail": f"Pack {text(r['Pack'])}; {text(r['Uncommon'])} to {text(r['Legendary'])} damage"} for r in rows])

    rows = table(items, "Presence auras")
    # the table names the stats once, in its first row ("+5 % FS/BT/PP"), and gives later rows that
    # boost the same three as a bare percentage
    first_stats = re.sub(r"^\+[\d,.]+ %\s*", "", text(rows[0]["Bonus"]))
    group("auras", "Presence auras", items, "Presence auras", [
        {"id": f"aura-{slug(text(r['Aura']))}", "name": text(r["Aura"]),
         "detail": f"{text(r['Source'])}; {text(r['Bonus'])}"
                   + (f" {first_stats}" if re.fullmatch(r"\+[\d,.]+ %", text(r["Bonus"])) else ""),
         "label": label(r["Conf."])} for r in rows])

    seen = set()
    for g in groups:
        for it in g["items"]:
            if it["id"] in seen:
                raise SystemExit(f"player tools: two checklist items share the id {it['id']}")
            seen.add(it["id"])

    # Token multiplier prices: 40 confirmed rows, checked against the table's own running total.
    rows = table(req, "Token multiplier prices")
    prices = [number(text(r["Price"])) for r in rows]
    total = 0
    for i, (r, p) in enumerate(zip(rows, prices), 1):
        total += p
        if int(text(r["#"])) != i or number(text(r["Cumulative cost"])) != total \
                or number(text(r["Multiplier after purchase"])) != 2 ** i:
            raise SystemExit(f"player tools: token price row {i} does not add up")
    # Bought revenges: confirmed prices, each 4x the one before (1.24 patch notes)
    rows = table(ch10, "2.3 Bought revenges (1.24)")
    revenge = [number(text(r["Tokens"])) for r in rows]
    if any(b != 4 * a for a, b in zip(revenge, revenge[1:])):
        raise SystemExit("player tools: the revenge prices are no longer 4x apart")
    # Passive income, from the Tokens row of the currency table
    row = next(r for r in table(items, "Currencies") if text(r["Currency"]) == "Tokens")
    m = re.search(r"([\d,]+) per minute outside the Safe Zone", text(row["Earned by"]))
    if not m:
        raise SystemExit("player tools: the passive token rate is no longer in tables/items.md")
    data = {
        "passive": int(m.group(1).replace(",", "")), "passiveLabel": text(row["Conf."]),
        "prices": [int(p) for p in prices], "revenge": [int(r) for r in revenge],
        "revengeLabels": [text(r["Conf."]) for r in rows],
        "quests": {it["id"]: int(it["tokens"]) for it in groups[0]["items"]},
        "stats": STATS,
        "links": {"prices": link(req, "Token multiplier prices"), "revenge": link(ch10, "2.3 Bought revenges (1.24)"),
                  "tokens": link(ch10, "2.2 What tokens buy: token multipliers"),
                  "strategy": "index.html#" + ch12.html_id("3-spending-tokens")},
    }
    return groups, data


def checklist_html(groups: list[dict]) -> str:
    out = []
    for g in groups:
        items = "\n".join(
            f'<li><label><input type="checkbox" data-id="{it["id"]}"> <span class="ck-name">{html.escape(it["name"])}</span>'
            f'<span class="ck-detail">{html.escape(it["detail"])}{it.get("label", "")}</span></label></li>'
            for it in g["items"])
        out.append(
            f'<section class="ck-group" id="ck-{g["key"]}" aria-labelledby="ck-{g["key"]}-h">\n'
            f'<h3 id="ck-{g["key"]}-h">{html.escape(g["title"])} <span class="ck-count" data-group="{g["key"]}">'
            f'0 of {len(g["items"])}</span></h3>\n'
            f'<p class="ck-src"><a href="{g["href"]}">Where this list comes from</a></p>\n'
            f'<ul class="ck-list">\n{items}\n</ul>\n</section>')
    return "\n".join(out)


def json_script(value) -> str:
    """JSON that is safe inside a <script> element."""
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
