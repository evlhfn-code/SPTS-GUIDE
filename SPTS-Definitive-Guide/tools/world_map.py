"""Build html/map.html: an interactive 3D reference map of the world in Chapter 7.

What each place is, what it trains and how sure the guide is come from Chapter 7's tables, read
at build time, so the map follows them when they change. Where each place sits comes from LAYOUT
below, traced by hand from the wiki's two map screenshots and from stills of gameplay videos;
research/map-layout.md lists every picture and what it shows. The game has no official map and
no source gives coordinates, so every position is approximate and nothing is to scale. A place
that no picture or text puts anywhere stays off the 3D view and is listed as "not on the map".

Frame: x grows to the right of the top-down view, z grows down it, y is height. The game shows
no compass, so the map's "north" (up in the top-down view) is arbitrary.
"""
from __future__ import annotations

import html
import re

from player_tools import LABEL_NAMES, LABEL_TOKEN, json_script, slug, table, text

CHAPTER = "chapters/07-world-and-locations.md"
REGIONS = {  # Chapter 7 table heading -> layer
    "3. Region A — City Island (spawn)": "city",
    "4. Region B — The sea and its islands": "sea",
    "5. Region C — The sky": "sky",
}
SPOTS = "Floating Zen Temple — spot by spot"
LANDMARKS = "Landmarks seen in screenshots"
LAYER_NAMES = {"city": "City Island", "sea": "The sea", "sky": "The sky", "landmark": "Landmarks"}
LAYER_REACH = {"city": "Walk", "sea": "Water Run (Tier 6) or Fly (Tier 9)", "sky": "Fly (Tier 9)"}

BASIS = {
    "seen": ("Seen in screenshots", "Traced from the pictures listed here; approximate."),
    "described": ("Placed from the text", "No picture shows where it is, so it is placed from what Chapter 7 says; approximate."),
    "unsure": ("Uncertain", "Only a weak clue says where it is, so the map marks it with a question mark."),
}

# The sea, the sandbank and the two city islands, traced from overhead stills (S30 #59, #75) and
# the wiki's tier map (S17, S19). Points are [x, z].
WORLD = {
    "sea": [-1500, -1500, 1500, 1300],
    "sandbank": [[-1480, 132], [-600, 128], [300, 112], [1160, 108], [1200, 300], [1170, 470], [200, 492], [-700, 486], [-1480, 470]],
    "city": [[-1153, -886], [-1128, -971], [-1082, -1073], [-1011, -1159], [-907, -1233], [-842, -1241], [-757, -1247],
             [-742, -1207], [-758, -1136], [-729, -1087], [-686, -1029], [-659, -961], [-661, -911], [-707, -870],
             [-750, -868], [-835, -892], [-892, -899], [-939, -889], [-1024, -883], [-1094, -868]],
    "island2": [[-1137, -490], [-1147, -537], [-1119, -611], [-1099, -699], [-1072, -722], [-1012, -713], [-936, -705],
                [-861, -696], [-814, -676], [-817, -607], [-840, -541], [-875, -503], [-939, -483], [-1009, -468], [-1070, -468]],
    "bridge": [[-920, -896], [-939, -712]],
    "harbour": [[-1160, -560], [-1092, -712]],
    "zenTop": 980,
}

# Chapter 7 row name -> where the map puts it. pos is [x, y, z]; y is the height of the thing's
# base (0 = sea level). kind picks the 3D model; short is the label on the map; rank 1 labels show
# from far away, rank 3 only close up. seen lists the pictures behind the position.
P = dict
LAYOUT = {
    # City Island (Region A)
    "Safe Zone": P(id="safe-zone", kind="spawn", short="Safe Zone (spawn)", rank=2, pos=[-930, 0, -1170], basis="described",
                   where="Spawn, next to Sath and the Rock (Chapter 7). The spot within the city is approximate.",
                   seen="No picture of spawn itself"),
    "Sath's spot": P(id="sath", kind="sath", short="Sath", rank=3, pos=[-972, 0, -1222], basis="seen",
                     where="By the Rock at the water, where the wiki's city screenshot labels him. Which stretch of coast is approximate.",
                     seen="Wiki city screenshot (S19)"),
    "The Rock": P(id="rock", kind="rock", short="The Rock", rank=2, pos=[-930, 0, -1214], basis="seen",
                  where="A white boulder in a park by the water, across the city from the bridge in the overhead stills. Approximate.",
                  seen="Wiki city screenshot and photo (S12, S19); overhead stills S30 #1, #55"),
    "City Port": P(id="city-port", kind="port", short="City Port?", rank=3, pos=[-1100, 0, -652], basis="unsure",
                   where="One fan site says you reach it across the bridge or through a tunnel (R), so it is drawn by the "
                         "harbour on the second island. The wiki's photo shows the warehouse but not what is around it.",
                   seen="Fan site (S21); wiki photo (S12)"),
    "Gym": P(id="gym", kind="gym", short="Gym", rank=3, pos=[-1070, 0, -985], basis="seen",
             where="At the end of a long street that runs down to the bridge: a still taken above the GYM sign looks along it. Approximate.",
             seen="S30 #25"),
    "Exclusive Shop": P(id="shop", kind="shop", short="Exclusive Shop", rank=3, pos=[-958, 0, -1084], basis="seen",
                        where="Across the street from the park, as in the wiki's city screenshot. Approximate.",
                        seen="Wiki city screenshot (S19)"),
    "City park": P(id="park", kind="park", short="Park (Shard Collector)", rank=3, pos=[-892, 0, -1046], basis="seen",
                   where="The block of trees in the middle of the city (wiki city screenshot; overhead stills).",
                   seen="Wiki city screenshot (S19); S30 #1, #55"),
    "Diamond Motor": P(id="diamond-motor", kind="dealer", short="Diamond Motor?", rank=3, pos=[-1088, 0, -918], basis="unsure",
                       where="The wiki's tier map puts its Tier 1 label on the side of the city away from the Tornado. "
                             "No picture shows the building itself.",
                       seen="Wiki tier map (S17, S19)"),
    "Construction Site": P(id="construction", kind="frame", short="Construction Site", rank=2, pos=[-884, 0, -668], basis="seen",
                           where="The black steel building frame on the second island, at the end of the bridge. The wiki's "
                                 "tier map labels Tier 2 there and the gang's sign stands among black beams.",
                           seen="Wiki tier map and gang sign (S17, S19); S30 #48, #56, #57, #58"),
    "Devil's Secret Training Area (DST) — entrance": P(
        id="dst", kind="door", short="DST door?", rank=3, pos=[-742, 0, -968], basis="unsure",
        where="One fan site says the door is behind the leaderboards (R), so it is drawn there.",
        seen="Fan site (S21); wiki photo of the door (S12)"),
    "Leaderboards": P(id="leaderboards", kind="boards", short="Leaderboards", rank=2, pos=[-698, 0, -922], basis="seen",
                      where="A plaza on the coast that looks out at the Tornado and the Volcano: the boards stand around a "
                            "statue and a fountain. Approximate.",
                      seen="S30 #47, #50, #82"),
    # The sea (Region B)
    "Campfire": P(id="campfire", kind="campfire", short="Campfire", rank=2, pos=[-872, 0, -461], basis="seen",
                  where="The small island just past the second island (wiki tier map; overhead stills).",
                  seen="Wiki tier map (S17, S19); S30 #59, #75"),
    "Iceberg": P(id="iceberg", kind="iceberg", short="Iceberg", rank=1, pos=[-1222, 0, -1312], basis="unsure",
                 where="Near the corner of the sea closest to the city. A night still shows it across the water from the "
                       "city, and an overhead still shows a pale shape near that corner; no picture shows both.",
                 seen="S30 #46, #59"),
    "Tornado": P(id="tornado", kind="tornado", short="Tornado", rank=1, pos=[-86, 0, -1125], basis="seen",
                 where="Out in the sea beside the city, the tallest thing you see from town (overhead stills; wiki tier map).",
                 seen="Wiki tier map (S17, S19); S30 #57, #59, #75"),
    "Storm Island": P(id="storm-island", kind="islet", short="Storm Island", rank=2, pos=[-67, 0, -951], basis="seen",
                      where="The islet at the foot of the Tornado's pillar, on the city's side; the wiki's tier map labels Tier 4 there.",
                      seen="Wiki tier map (S17, S19); S30 #57, #75"),
    "Old Runic": P(id="old-runic", kind="runic", short="Old Runic", rank=2, pos=[-83, 0, -1288], basis="seen",
                   where="The islet on the far side of the Tornado's pillar; the wiki's tier map labels Tier 5 there.",
                   seen="Wiki tier map (S17, S19); S30 #75"),
    "Volcano": P(id="volcano", kind="volcano", short="Volcano", rank=1, pos=[-520, 0, 40], basis="seen",
                 where="Far out, at the near edge of the sandbank; you see it from the city and from the bridge.",
                 seen="Wiki tier map (S17, S19); S30 #25, #48, #54, #56, #57"),
    "Fire and Ice": P(id="fire-and-ice", kind="fireice", short="Fire and Ice", rank=1, pos=[-1200, 0, 62], basis="seen",
                      where="At the end of the sandbank farthest from the Tornado. From the bridge it sits on the horizon past "
                            "the second island; from the sand behind it, the Volcano stands right behind it. Which half (fire or ice) "
                            "faces which way is not known, so the halves here are a guess.",
                      seen="Wiki tier map (S17, S19); S30 #25, #54, #56, #67"),
    "NPC Island": P(id="npc-island", unplaced="No picture or text says where it is."),
    "Monster islands": P(id="monster-islands",
                         unplaced="These are names from patch notes; which island each belongs to is not known (D1)."),
    # The sky (Region C)
    "Crystal": P(id="crystal", kind="crystal", short="Crystal", rank=2, pos=[-110, 540, -1150], basis="seen",
                 where="On a white cloud on top of the Tornado's dark cloud.",
                 seen="Wiki photo (S12); S30 #59, #70"),
    "Sky Hideout": P(id="sky-hideout", kind="hideout", short="Sky Hideout", rank=2, pos=[-1130, 700, 330], basis="unsure",
                     where="The wiki's tier map shows its cloud high up, in the same direction as Fire and Ice. "
                           "Its height and distance are guesses.",
                     seen="Wiki tier map (S17, S19)"),
    "Floating Zen Temple": P(id="zen", kind="zen", short="Zen Temple", rank=1, pos=[-200, 600, 560], basis="unsure",
                             where="No picture shows where it floats. A still taken from its top shows sand far below, "
                                   "so it is drawn above the sandbank.",
                             seen="S30 #70; wiki photo (S12)"),
    "Blue God Star": P(id="blue-star", kind="star-blue", short="Blue God Star", rank=1, pos=[1340, 880, 1110], basis="unsure",
                       where="Chapter 7 says it is in a corner of the map, about as high as the Zen Temple, but not which "
                             "corner. This corner is a placeholder.",
                       seen="Wiki photo (S12)"),
    "Green God Star": P(id="green-star", kind="star-green", short="Green God Star", rank=1, pos=[-1222, 1250, -1312],
                        basis="described",
                        where="High above the Iceberg (Chapter 7), so it shares the Iceberg's uncertain spot.",
                        seen="Wiki photo (S12)"),
    "Red God Star": P(id="red-star", kind="star-red", short="Red God Star", rank=1, pos=[0, 1600, -100], basis="described",
                      where="The highest point of the map, above the centre (Chapter 7). The centre is taken to be the "
                            "middle of the sea.",
                      seen="Wiki photo (S12)"),
    "Crescent Moon": P(id="moon", kind="moon", short="Crescent Moon", rank=2, pos=[-200, 1060, 680], basis="described",
                       where="Behind and above the Spirit Gate at the top of the Zen Temple (Chapter 7; the wiki's photo).",
                       seen="Wiki photo (S12)"),
}

# Landmarks Chapter 7 lists from screenshots, with no gameplay of their own
LANDMARK_LAYOUT = {
    "Suspension bridge": P(id="bridge", kind="bridge", short="Bridge", rank=2, pos=[-930, 0, -805], basis="seen"),
    "Second island": P(id="island2", kind="island2", short="Second island", rank=2, pos=[-1010, 0, -560], basis="seen"),
    "Sandbank": P(id="sandbank", kind="sandbank", short="Sandbank", rank=1, pos=[-150, 0, 300], basis="seen"),
    "Sea edge": P(id="sea-edge", kind="none", basis="seen"),
}

# Street-view spots: [id, name, [x, y, z] of the eye, facing in degrees (0 = up the top-down map,
# 90 = right), links, optional look-up angle]. The links are only ways to jump between spots on
# this map, not paths in the game.
VIEWPOINTS = [
    ["spawn", "Spawn (Safe Zone)", [-930, 9, -1156], 165, ["rock", "park", "shop"]],
    ["rock", "The Rock", [-950, 9, -1196], 293, ["spawn", "iceberg", "park"]],
    ["shop", "Exclusive Shop", [-936, 9, -1080], 250, ["spawn", "park", "gym"]],
    ["park", "City park", [-892, 9, -1018], 175, ["spawn", "shop", "gym", "plaza", "bridge-n"]],
    ["gym", "Gym", [-1044, 9, -966], 125, ["park", "shop", "bridge-n"]],
    ["plaza", "Leaderboard plaza", [-728, 9, -918], 112, ["park", "bridge-n", "storm"]],
    ["bridge-n", "Bridge, city end", [-926, 30, -841], 186, ["park", "gym", "plaza", "bridge-s"]],
    ["bridge-s", "Bridge, island end", [-937, 30, -730], 186, ["bridge-n", "frame", "harbour"]],
    ["frame", "Construction Site", [-905, 9, -650], 150, ["bridge-s", "harbour", "campfire"]],
    ["harbour", "Harbour cranes", [-1126, 9, -627], 205, ["bridge-s", "frame"]],
    ["campfire", "Campfire", [-872, 7, -487], 180, ["frame", "fire-ice", "volcano"]],
    ["storm", "Storm Island", [-67, 9, -951], 352, ["plaza", "runic", "crystal"], 12],
    ["runic", "Old Runic", [-83, 9, -1288], 180, ["storm", "iceberg"], 10],
    ["iceberg", "Iceberg", [-1150, 9, -1250], 235, ["rock", "runic", "green"], 5],
    ["volcano", "Sandbank, below the Volcano", [-520, 9, 225], 0, ["campfire", "fire-ice", "zen-gate"], 6],
    ["fire-ice", "Fire and Ice", [-1200, 13, 132], 10, ["campfire", "volcano", "hideout"]],
    ["crystal", "On the Crystal's cloud", [-100, 570, -1135], 230, ["storm", "red", "green"], -14],
    ["hideout", "Sky Hideout", [-1130, 724, 348], 60, ["fire-ice", "zen-gate"], -10],
    ["zen-gate", "Zen Temple: the Spirit Gate", [-200, 993, 524], 180, ["hideout", "volcano", "red", "blue"], 14],
    ["green", "Beside the Green God Star", [-1120, 1240, -1230], 225, ["iceberg", "crystal", "red"], -4],
    ["blue", "Beside the Blue God Star", [1240, 880, 1030], 45, ["zen-gate", "red"], -2],
    ["red", "On top of the Red God Star", [0, 1666, -100], 225, ["crystal", "zen-gate", "green", "blue"], -24],
]


def inline_html(md: str) -> str:
    """A table cell's Markdown as inline HTML: bold and code kept, links reduced to their text."""
    s = md.replace("\\|", "|").replace("\\$", "$")
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"\s+", " ", s).strip()


def badges(cell: str) -> str:
    """A Conf. cell with its labels as the guide's badges."""
    out = html.escape(text(cell))
    return LABEL_TOKEN.sub(lambda m: f'{m.group(1)}<span class="lbl lbl-{m.group(2).replace("+", "plus")}" '
                                     f'title="{LABEL_NAMES[m.group(2)]}">{m.group(2)}</span>', out)


def first_label(cell: str) -> str:
    m = LABEL_TOKEN.search(text(cell))
    return m.group(2) if m else ""


def gather(docs: dict) -> dict:
    """The map's data: places from Chapter 7's tables joined with LAYOUT."""
    ch7 = next(d for group in docs.values() for d in group if d.path == CHAPTER)

    def link(heading: str) -> str:
        h = next(h for h in ch7.headings if text(h.text) == heading)
        return "index.html#" + ch7.html_id(h.local)

    places, unplaced, seen_names = [], [], set()
    for heading, layer in REGIONS.items():
        for row in table(ch7, heading):
            name = text(row["Location"])
            if name not in LAYOUT:
                raise SystemExit(f"world map: Chapter 7 has a place the map does not know: '{name}' "
                                 "(add it to LAYOUT in tools/world_map.py)")
            seen_names.add(name)
            lay = LAYOUT[name]
            look = row.get("Look") or row.get("Look / position") or ""
            who = row.get("NPCs / enemies") or row.get("Enemies") or ""
            fields = [("Look", look), ("How to reach", row.get("How to reach") or LAYER_REACH[layer]),
                      ("Needs", row.get("Req.", "")), ("Trains", row.get("Training", "")), ("Who's there", who),
                      ("Notes", row.get("Notes", "")), ("Stage", row.get("Stage", ""))]
            item = {"id": lay["id"], "name": name, "layer": layer, "conf": first_label(row["Conf."]),
                    "confHtml": badges(row["Conf."]), "href": link(heading),
                    "fields": [[k, inline_html(v)] for k, v in fields if text(v) not in ("", "—", "–")]}
            if "unplaced" in lay:
                item["unplaced"] = lay["unplaced"]
                unplaced.append(item)
                continue
            item.update(kind=lay["kind"], short=lay["short"], rank=lay["rank"], pos=lay["pos"], basis=lay["basis"],
                        where=lay["where"], seen=lay["seen"])
            places.append(item)
    if set(LAYOUT) - seen_names:
        raise SystemExit("world map: LAYOUT has places Chapter 7 no longer lists: "
                         + ", ".join(sorted(set(LAYOUT) - seen_names)))

    spots = [{"n": text(r["#"]), "name": text(r["Spot"]), "where": inline_html(r["Where on the temple"]),
              "req": text(r["Req. PP"]), "mult": text(r["Mult."]), "conf": first_label(r["Conf."]),
              "confHtml": badges(r["Conf."])} for r in table(ch7, SPOTS)]
    if [s["n"] for s in spots] != [str(i) for i in range(1, 11)]:
        raise SystemExit("world map: the Zen Temple spot table no longer lists spots 1-10")
    zen = next(p for p in places if p["id"] == "zen")
    zen["spots"] = spots
    zen["spotsHref"] = link(SPOTS)

    landmarks, names = [], set()
    for r in table(ch7, LANDMARKS):
        name = text(r["Landmark"])
        names.add(name)
        if name not in LANDMARK_LAYOUT:
            raise SystemExit(f"world map: Chapter 7 lists a landmark the map does not know: '{name}'")
        lay = LANDMARK_LAYOUT[name]
        item = {"id": lay["id"], "name": name, "layer": "landmark", "conf": first_label(r["Conf."]),
                "confHtml": badges(r["Conf."]), "href": link(LANDMARKS), "kind": lay["kind"], "basis": lay["basis"],
                "fields": [["Look", inline_html(r["What it looks like"])], ["Where", inline_html(r["Where"])]],
                "where": "Traced from the pictures listed in Chapter 7; approximate.", "seen": text(r["Seen in"])}
        if lay["kind"] != "none":
            item.update(short=lay["short"], rank=lay["rank"], pos=lay["pos"])
        landmarks.append(item)
    if set(LANDMARK_LAYOUT) - names:
        raise SystemExit("world map: LANDMARK_LAYOUT has landmarks Chapter 7 no longer lists: "
                         + ", ".join(sorted(set(LANDMARK_LAYOUT) - names)))

    ids = [p["id"] for p in places + unplaced + landmarks]
    if len(ids) != len(set(ids)):
        raise SystemExit("world map: two places share an id")
    vp_ids = {v[0] for v in VIEWPOINTS}
    for v in VIEWPOINTS:
        for t in v[4]:
            if t not in vp_ids:
                raise SystemExit(f"world map: viewpoint {v[0]} links to unknown viewpoint {t}")
    for p in places + [lm for lm in landmarks if "pos" in lm]:
        x, _, z = p["pos"]
        sea = WORLD["sea"]
        if not (sea[0] <= x <= sea[2] and sea[1] <= z <= sea[3]):
            raise SystemExit(f"world map: {p['id']} is outside the sea")
    return {"world": WORLD, "places": places, "unplaced": unplaced, "landmarks": landmarks,
            "viewpoints": VIEWPOINTS, "basis": {k: list(v) for k, v in BASIS.items()},
            "layers": LAYER_NAMES, "chapter": "index.html#" + ch7.html_id(ch7.h1.local)}


def place_html(p: dict) -> str:
    """One place as a <details> card: readable without JavaScript, and the map opens it."""
    rows = "".join(f"<dt>{html.escape(k)}</dt><dd>{v}</dd>" for k, v in p["fields"])
    conf = f' <span class="pl-conf">{p["confHtml"]}</span>' if p.get("confHtml") else ""
    if "unplaced" in p:
        where = f'<p class="pl-where pl-none"><strong>Not on the map.</strong> {html.escape(p["unplaced"])}</p>'
        mark = '<span class="pl-mark pl-mark-none" aria-hidden="true">–</span>'
    else:
        title, gloss = BASIS[p["basis"]]
        where = (f'<p class="pl-where pl-{p["basis"]}"><strong>On this map: {html.escape(title.lower())}.</strong> '
                 f'{html.escape(p["where"])} <span class="pl-seen">Pictures: {html.escape(p["seen"])}.</span></p>')
        mark = (f'<span class="pl-mark pl-mark-{p["basis"]}" title="{html.escape(title)}: {html.escape(gloss)}" '
                f'aria-hidden="true">{"?" if p["basis"] == "unsure" else ""}</span>')
    spots = ""
    if p.get("spots"):
        body = "".join(f'<tr><td>{s["n"]}</td><th scope="row">{html.escape(s["name"])}</th><td>{s["where"]}</td>'
                       f'<td class="num">{html.escape(s["req"])}</td><td class="num">{html.escape(s["mult"])}</td>'
                       f'<td>{s["confHtml"]}</td></tr>' for s in p["spots"])
        spots = (f'<div class="pl-spots" role="region" aria-label="Zen Temple spots" tabindex="0"><table>'
                 f'<caption>The ten spots, bottom to top (<a href="{p["spotsHref"]}">Chapter 7</a>)</caption>'
                 '<thead><tr><th scope="col">#</th><th scope="col">Spot</th><th scope="col">Where</th>'
                 '<th scope="col">PP</th><th scope="col">Mult.</th><th scope="col">Conf.</th></tr></thead>'
                 f'<tbody>{body}</tbody></table></div>')
    btn = "" if "pos" not in p else (f'<p class="pl-actions"><button type="button" class="btn pl-go" '
                                     f'data-go="{p["id"]}" hidden>Show on the map</button></p>')
    return (f'<details class="place" id="place-{p["id"]}" data-id="{p["id"]}">'
            f'<summary>{mark}<span class="pl-name">{html.escape(p["name"])}</span>{conf}</summary>'
            f'<div class="pl-body"><dl>{rows}</dl>{spots}{where}{btn}'
            f'<p class="pl-more"><a href="{p["href"]}">Read more in Chapter 7</a></p></div></details>')


PIN_SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0'
           'C18.5 14.9 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>')


def pin_links(body: str, ch7, data: dict) -> str:
    """Chapter 7 in the HTML edition: a pin after each place in its tables opens that place on the map."""
    ids = {p["name"]: p["id"] for p in data["places"]}
    ids.update({p["name"]: p["id"] for p in data["landmarks"] if "pos" in p})
    done: set[str] = set()

    def pin(m: re.Match) -> str:
        name = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", m.group(2)))).strip()
        pid = ids.get(name)
        if not pid:
            return m.group(0)
        done.add(pid)
        return (f'{m.group(1)}{m.group(2)}<a class="map-pin" href="map.html#place-{pid}" title="Show on the 3D map">'
                f'{PIN_SVG}<span class="vh">Show {html.escape(name)} on the 3D map</span></a></td>')

    for heading in [*REGIONS, LANDMARKS]:
        h = next(h for h in ch7.headings if text(h.text) == heading)
        at = body.find(f'id="{ch7.html_id(h.local)}"')
        start = body.find("<table", at) if at >= 0 else -1
        end = body.find("</table>", start) if start >= 0 else -1
        if end < 0:
            raise SystemExit(f"world map: no table after '{heading}' in Chapter 7's HTML")
        body = body[:start] + re.sub(r"(<tr[^>]*>\s*<td[^>]*>)(.*?)</td>", pin, body[start:end], flags=re.S) + body[end:]
    if set(ids.values()) - done:
        raise SystemExit("world map: no row in Chapter 7's HTML for " + ", ".join(sorted(set(ids.values()) - done)))
    return body


def places_html(data: dict) -> str:
    out = []
    for layer in ("city", "sea", "sky"):
        items = [p for p in data["places"] if p["layer"] == layer]
        items += [p for p in data["unplaced"] if p["layer"] == layer]
        out.append(f'<h3 class="pl-group">{LAYER_NAMES[layer]} <span class="pl-reach">· {LAYER_REACH[layer]}</span></h3>')
        out.extend(place_html(p) for p in items)
    out.append(f'<h3 class="pl-group">{LAYER_NAMES["landmark"]}</h3>')
    out.extend(place_html(p) for p in data["landmarks"])
    return "\n".join(out)


def viewpoint_options(data: dict) -> str:
    return "".join(f'<option value="{v[0]}">{html.escape(v[1])}</option>' for v in data["viewpoints"])


__all__ = ["gather", "places_html", "pin_links", "viewpoint_options", "json_script", "slug"]
