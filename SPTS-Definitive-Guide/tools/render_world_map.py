#!/usr/bin/env python3
"""Draw assets/maps/world-schematic.svg, the side view of the world in Chapter 7 (Figure 7.1).

Usage:
    python3 tools/render_world_map.py           # write the SVG
    python3 tools/render_world_map.py --check   # exit 1 if the SVG is out of date

Every name, number and label on the map is in the text of this file, copied from Chapter 7
(World and Locations) and the reference tables: change the guide first, then this file, then run
it. The map is a schematic. Heights follow the written descriptions ("highest point", "high
above the Iceberg", "about as high as the Zen Temple"); left-to-right order is partly arbitrary;
nothing is to scale. The little animations (stars, glows, lava, the tornado and the waterfall)
stop for readers who ask for reduced motion. Standard library only.
"""
from __future__ import annotations

import argparse
import html
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "maps" / "world-schematic.svg"

W, H = 1280, 880
SEA = 650                      # sea level
CAMP = 438                     # the Campfire islet, just past the city
FONT = "system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif"
INK = "#0b1020"
PILL = {"FS": "#ff9585", "BT": "#86cdff", "PP": "#cfb0ff", "GANG": "#f5c15c"}
PILL_W = {"FS": 28, "BT": 28, "PP": 28, "GANG": 46}
BADGE = {"C": "#7fd197", "P": "#b9d66d", "R": "#f2ad73", "U": "#f19b9b", "T1": "#9cc7ff"}

# --------------------------------------------------------------------------- what the map says

TITLE = "The SPTS world: a side view by height (not to scale)"
DESC = ("Schematic side view of the new Super Power Training Simulator world, drawn from the guide's written "
        "descriptions; not to scale, and the left-to-right order is partly arbitrary. At sea level on the left is "
        "a second island with a harbour crane and the steel frame of the Construction Site (Tier 2 gang), joined by "
        "a suspension bridge to City Island, where you spawn: Diamond Motor (Tier 1 gang), the City Port baths "
        "(Body Toughness x5 and x10), the Gym, the Devil's Secret Training Area (Body Toughness x2,000 to "
        "x800,000), the Exclusive Shop, the park, the Safe Zone and Sath, and the Rock (Fist Strength x10). "
        "Across the sea, reached with Water Run or Fly: Campfire (Tier 3 gang), the Iceberg (Body Toughness x20), "
        "Storm Island (Tier 4 gang), the Tornado on a rock pillar (Body Toughness x50), Old Runic (Tier 5 gang), "
        "the Volcano (Body Toughness x100, with the Tier 9 and 10 gangs in a cave in its side), the Fire and Ice "
        "camp (Tier 7 and 8 gangs) and NPC Island, whose role is unknown. In the sky, reached with Fly: the "
        "Crystal on the Tornado's cloud (Fist Strength x100), the Floating Zen Temple with ten Psychic Power spots "
        "from x100 to x400Qa and the Crescent Moon above its gate, the Blue God Star in a corner at the temple's "
        "height (x2,000), the Green God Star high above the Iceberg (x40,000), the Sky Hideout cloud (Tier 6 gang) "
        "and the Red God Star, the highest point (x800,000). Nothing beyond the God Stars is documented.")

# (number, spot, requirement, multiplier, label) — Chapter 7 §5, "Floating Zen Temple — spot by spot"
ZEN = [
    (1, "First Lawn", "1M", "x100", "C"),
    (2, "Second Lawn", "1B", "x10,000", "C"),
    (3, "The Bridge", "1T", "x1,000,000", "C"),
    (4, "Waterfall", "1Qa", "x100M", "C"),
    (5, "Spirit Lantern", "100Qa", "x2B", "C"),
    (6, "Yin Yang Lawn", "10Qi", "x40B", "C"),
    (7, "Life Tree", "1Sx", "x800B", "C"),
    (8, "Mind Moai", "250Sx", "x60T", "C"),
    (9, "Spirit Gate", "60Sp", "x5Qa", "R"),
    (10, "Crescent Moon", "15Oc", "x400Qa", "P"),
]


def e(s: str) -> str:
    return html.escape(s, quote=True)


# --------------------------------------------------------------------------- building blocks

def badge(x: float, y: float, lab: str) -> str:
    """A confidence label, top-left corner at (x, y)."""
    w = 19 if len(lab) == 1 else 23
    return (f'<rect x="{x}" y="{y}" width="{w}" height="16" rx="4" fill="{BADGE[lab]}"/>'
            f'<text class="bd" x="{x + w / 2}" y="{y + 12}">{lab}</text>')


def pill(x: float, y: float, kind: str) -> tuple[str, float]:
    """A stat or gang pill with its left edge at x and its text baseline at y; returns (svg, width)."""
    w = PILL_W[kind]
    return (f'<rect x="{x}" y="{y - 12}" width="{w}" height="16" rx="8" fill="{PILL[kind]}"/>'
            f'<text class="pl" x="{x + w / 2}" y="{y}">{kind}</text>'), w


def card(x: float, y: float, w: float, title: str, lab: str, lines: list[tuple[str | None, str]]) -> str:
    """An info card: badge + title, then lines that may start with a pill."""
    h = 38 + 19 * len(lines)
    out = [f'<g><rect class="card" x="{x}" y="{y}" width="{w}" height="{h}" rx="9"/>',
           badge(x + 11, y + 10, lab),
           f'<text class="ct" x="{x + (37 if len(lab) == 1 else 41)}" y="{y + 23}">{e(title)}</text>']
    for i, (kind, text) in enumerate(lines):
        by = y + 44 + 19 * i
        tx = x + 12
        if kind:
            svg, pw = pill(tx, by, kind)
            out.append(svg)
            tx += pw + 6
        out.append(f'<text class="cl" x="{tx}" y="{by}">{e(text)}</text>')
    out.append("</g>")
    return "".join(out)


def leader(x: float, y1: float, y2: float) -> str:
    return f'<path class="lead" d="M{x} {y1}V{y2}"/><circle cx="{x}" cy="{y1}" r="2.6" class="dot"/>'


def tag(x: float, y: float, text: str, anchor: str = "middle", cls: str = "tg") -> str:
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{e(text)}</text>'


def stars() -> str:
    """A fixed, pseudo-random star field that thins towards the horizon."""
    seed = 20261210
    out = {0: [], 1: [], 2: []}

    def rnd() -> float:
        nonlocal seed
        seed = (seed * 1103515245 + 12345) % 2 ** 31
        return seed / 2 ** 31

    for _ in range(190):
        x, y = rnd() * W, rnd() ** 1.7 * 470
        r = 0.5 + rnd() * 1.3 * (1 - y / 560)
        col = ("#ffffff", "#cfe0ff", "#ffe9c4")[int(rnd() * 3)]
        out[int(rnd() * 3)].append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.2f}" fill="{col}"/>')
    sparkle = []
    for sx, sy, s in ((612, 58, 7), (1135, 172, 6), (430, 128, 5), (868, 92, 6), (1238, 300, 5), (176, 408, 4)):
        sparkle.append(f'<path d="M{sx} {sy - s}L{sx + s * .22} {sy - s * .22}L{sx + s} {sy}L{sx + s * .22} '
                       f'{sy + s * .22}L{sx} {sy + s}L{sx - s * .22} {sy + s * .22}L{sx - s} {sy}L{sx - s * .22} '
                       f'{sy - s * .22}Z" fill="#fff"/>')
    return (f'<g>{"".join(out[0])}</g><g class="tw1">{"".join(out[1])}</g><g class="tw2">{"".join(out[2])}</g>'
            f'<g class="tw3">{"".join(sparkle)}</g>')


# --------------------------------------------------------------------------- scenery

def defs() -> str:
    return f"""<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="{SEA}" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#04061a"/><stop offset=".3" stop-color="#0c1440"/><stop offset=".55" stop-color="#1f2c66"/>
<stop offset=".74" stop-color="#47468a"/><stop offset=".86" stop-color="#9a5d93"/><stop offset=".95" stop-color="#e27f7f"/>
<stop offset="1" stop-color="#f7b26e"/></linearGradient>
<linearGradient id="sea" x1="0" y1="{SEA}" x2="0" y2="{H}" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#1a4f7d"/><stop offset=".35" stop-color="#0d2f55"/><stop offset="1" stop-color="#050f24"/></linearGradient>
<radialGradient id="horizon" cx="640" cy="{SEA}" r="700" gradientTransform="matrix(1 0 0 .25 0 {SEA * .75})" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffc27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></radialGradient>
<linearGradient id="fog" x1="0" y1="{SEA - 110}" x2="0" y2="{SEA}" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#e8ecff" stop-opacity="0"/><stop offset="1" stop-color="#e8ecff" stop-opacity=".32"/></linearGradient>
<radialGradient id="gRed"><stop offset="0" stop-color="#ff6b6b" stop-opacity=".7"/><stop offset="1" stop-color="#ff6b6b" stop-opacity="0"/></radialGradient>
<radialGradient id="gGreen"><stop offset="0" stop-color="#5fe08a" stop-opacity=".6"/><stop offset="1" stop-color="#5fe08a" stop-opacity="0"/></radialGradient>
<radialGradient id="gBlue"><stop offset="0" stop-color="#5fb0ff" stop-opacity=".8"/><stop offset="1" stop-color="#5fb0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="gCyan"><stop offset="0" stop-color="#6fe0ff" stop-opacity=".8"/><stop offset="1" stop-color="#6fe0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="gFire"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
<radialGradient id="gGold"><stop offset="0" stop-color="#ffd45e" stop-opacity=".75"/><stop offset="1" stop-color="#ffd45e" stop-opacity="0"/></radialGradient>
<radialGradient id="gViolet"><stop offset="0" stop-color="#b98cff" stop-opacity=".8"/><stop offset="1" stop-color="#b98cff" stop-opacity="0"/></radialGradient>
<radialGradient id="gGreenLit"><stop offset="0" stop-color="#57f59a" stop-opacity=".7"/><stop offset="1" stop-color="#57f59a" stop-opacity="0"/></radialGradient>
<radialGradient id="redStar" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#ffd0c4"/><stop offset=".35" stop-color="#ff6e5e"/><stop offset="1" stop-color="#b8262f"/></radialGradient>
<radialGradient id="greenStar" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#e2ffe9"/><stop offset=".4" stop-color="#5fe08a"/><stop offset="1" stop-color="#1d8a4c"/></radialGradient>
<radialGradient id="blueStar" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#e6f3ff"/><stop offset=".4" stop-color="#6fb6ff"/><stop offset="1" stop-color="#2459b8"/></radialGradient>
<linearGradient id="rockUnder" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39406a"/><stop offset="1" stop-color="#151a2e"/></linearGradient>
<linearGradient id="volcano" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a33"/><stop offset="1" stop-color="#1b1319"/></linearGradient>
<linearGradient id="falls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff3ff"/><stop offset="1" stop-color="#5fd0ff" stop-opacity=".25"/></linearGradient>
<style>
text{{font-family:{FONT}}}
.card{{fill:#090f22;fill-opacity:.86;stroke:#9db8ff;stroke-opacity:.3}}
.ct{{font-size:15.5px;font-weight:700;fill:#fff}}
.cl{{font-size:13px;fill:#d7e3f4}}
.bd{{font-size:11px;font-weight:800;fill:{INK};text-anchor:middle}}
.pl{{font-size:10.5px;font-weight:800;fill:{INK};text-anchor:middle;letter-spacing:.3px}}
.tg{{font-size:12px;font-weight:700;fill:#fff;paint-order:stroke;stroke:#070b18;stroke-width:3.2px;stroke-linejoin:round}}
.hd{{font-size:12px;font-weight:800;letter-spacing:1.6px;fill:#cfe0ff;paint-order:stroke;stroke:#070b18;stroke-width:3px;stroke-linejoin:round}}
.lead{{stroke:#cfe0ff;stroke-opacity:.55;stroke-width:1.2;stroke-dasharray:3 3;fill:none}}
.dot{{fill:#cfe0ff;fill-opacity:.8}}
.num{{font-size:10.5px;font-weight:800;fill:{INK};text-anchor:middle}}
.zt{{font-size:12.5px;fill:#e6edf8}}
.zv{{font-size:12.5px;fill:#cfb0ff;font-weight:700}}
.zr{{font-size:12.5px;fill:#9fb0c8}}
.tw1{{animation:tw 4.2s ease-in-out infinite}}
.tw2{{animation:tw 5.6s ease-in-out 1.3s infinite}}
.tw3{{animation:tw 3.1s ease-in-out .6s infinite}}
.pulse{{animation:pulse 3.4s ease-in-out infinite}}
.flick{{animation:flick 1.7s ease-in-out infinite}}
.swirl{{stroke-dasharray:14 9;animation:swirl 1.1s linear infinite}}
.fall{{stroke-dasharray:10 7;animation:fall .8s linear infinite}}
.wave{{stroke-dasharray:26 18;animation:wave 6s linear infinite}}
@keyframes tw{{0%,100%{{opacity:1}}50%{{opacity:.3}}}}
@keyframes pulse{{0%,100%{{opacity:.55}}50%{{opacity:1}}}}
@keyframes flick{{0%,100%{{opacity:.75}}35%{{opacity:1}}60%{{opacity:.6}}}}
@keyframes swirl{{to{{stroke-dashoffset:-46}}}}
@keyframes fall{{to{{stroke-dashoffset:-34}}}}
@keyframes wave{{to{{stroke-dashoffset:-88}}}}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}
</style>
</defs>"""


def city() -> str:
    """The second island and the bridge on the left, then City Island, where you spawn, out to the Rock at the water."""
    win = "#ffd27a"
    o = []
    # the second island: a harbour crane and the black steel frame of the Construction Site
    o.append(f'<path d="M0 {SEA}V612H40Q54 614 60 {SEA}Z" fill="#232c43"/><path d="M0 612H40Q50 613 56 622" stroke="#4f5f86" stroke-width="2" fill="none"/>')
    o.append('<g stroke="#f5c15c" stroke-width="2.2" fill="none"><path d="M10 612V546M2 548H50M44 548V564M10 558L26 548"/>'
             '<rect x="40" y="564" width="8" height="6" stroke-width="1.6"/></g>')
    o.append('<g fill="#11141b">' + "".join(f'<rect x="{x}" y="570" width="2.6" height="42"/>' for x in (18, 29, 40, 51))
             + "".join(f'<rect x="18" y="{y}" width="35.6" height="2.4"/>' for y in (570, 584, 598)) + '</g>'
             '<path d="M19 597L30 585M41 583L52 571" stroke="#11141b" stroke-width="1.6"/>')
    # the suspension bridge: two towers, the deck and the main cables
    o.append(f'<g fill="#b9a98e"><rect x="68" y="564" width="5" height="{SEA - 564}"/><rect x="104" y="564" width="5" height="{SEA - 564}"/>'
             '<rect x="66" y="570" width="9" height="2.4"/><rect x="102" y="570" width="9" height="2.4"/></g>'
             '<rect x="50" y="600" width="78" height="4" fill="#59606e"/>'
             '<path d="M52 600L70 566Q88 598 106 566L126 600" stroke="#151a2a" stroke-width="1.8" fill="none"/>'
             '<path d="M79 582V600M88 586V600M97 582V600" stroke="#151a2a" stroke-width="1"/>')
    # City Island
    o.append(f'<path d="M116 {SEA}Q120 608 134 604H362L394 {SEA}Z" fill="#232c43"/>'
             '<path d="M128 605Q130 604 134 604H362L372 620" stroke="#4f5f86" stroke-width="2" fill="none"/>')
    # Diamond Motor: a glass showroom with a diamond sign
    o.append('<rect x="138" y="578" width="40" height="26" fill="#2d3a55"/><rect x="142" y="583" width="32" height="14" fill="#5fb7d9" opacity=".55"/>'
             '<path d="M158 550l9 9-9 9-9-9z" fill="#8ff0ff"/><path d="M158 568V578" stroke="#8d96ab" stroke-width="2"/>')
    # City Port: a long brick warehouse with garage doors and a central staircase
    o.append('<rect x="184" y="566" width="68" height="38" fill="#7d3a32"/><rect x="184" y="562" width="68" height="6" fill="#5c2a25"/>')
    o.extend(f'<rect x="{x}" y="584" width="13" height="20" fill="#3e1d1a"/>' for x in (189, 234))
    o.append('<path d="M210 604V594h5v-5h5v-5h5v20z" fill="#b98a6f"/>')
    o.extend(f'<rect x="{x}" y="572" width="4" height="4" fill="{win}" opacity=".85"/>' for x in (193, 213, 225, 238))
    # Gym: grey building with a GYM sign
    o.append('<rect x="258" y="548" width="38" height="56" fill="#59616f"/><rect x="258" y="552" width="38" height="12" fill="#1e2430"/>'
             '<text x="277" y="562" text-anchor="middle" style="font-size:9.5px;font-weight:800;fill:#ffd27a">GYM</text>')
    o.extend(f'<rect x="{x}" y="{y}" width="6" height="6" fill="{win}" opacity=".8"/>' for x in (263, 274, 285) for y in (572, 586))
    # Devil's Secret Training Area entrance: a small house with a fence and a green door
    o.append('<path d="M302 604V580l13-11 13 11v24z" fill="#6c3b33"/><path d="M298 581l17-14 17 14" stroke="#3b2622" stroke-width="3" fill="none"/>'
             '<rect x="311" y="588" width="8" height="16" fill="#3ddc7a"/><circle cx="315" cy="594" r="12" fill="url(#gGreenLit)"/>'
             '<path d="M300 604v-7M305 604v-7M325 604v-7M330 604v-7M299 599h32" stroke="#c9b48f" stroke-width="1.3"/>')
    # Exclusive Shop: brick, with a big green-lit window
    o.append('<rect x="336" y="566" width="24" height="38" fill="#7a3f36"/><rect x="340" y="574" width="16" height="16" fill="#57f59a"/>'
             '<circle cx="348" cy="582" r="16" fill="url(#gGreenLit)"/>')
    # the Safe Zone street, Sath on the shore (quest marker) and the Rock at the water
    o.append('<path d="M258 604h102" stroke="#4be38a" stroke-width="3" opacity=".7"/>')
    o.append('<circle cx="370" cy="602" r="3.2" fill="#e8d2b0"/><path d="M370 606v8M370 608l-4 5M370 608l4 5M370 614l-3 6M370 614l3 6" stroke="#e8d2b0" stroke-width="1.8"/>'
             '<text x="370" y="596" text-anchor="middle" style="font-size:13px;font-weight:900;fill:#ffd23f;paint-order:stroke;stroke:#070b18;stroke-width:3px">!</text>')
    o.append(f'<ellipse cx="388" cy="{SEA - 8}" rx="16" ry="10" fill="#eef2f7"/><ellipse cx="383" cy="{SEA - 12}" rx="7" ry="3" fill="#fff" opacity=".7"/>')
    o.append(tag(4, 536, "Construction Site", "start") + tag(88, 624, "Bridge") + tag(158, 543, "Motor") + tag(218, 556, "Port")
             + tag(315, 560, "DST") + tag(349, 559, "Shop") + tag(304, 622, "Safe Zone") + tag(363, 636, "Sath", "end")
             + tag(388, 668, "Rock"))
    return "".join(o)


def sea_things() -> str:
    o = []
    # Campfire: a small island just past the city
    c = CAMP
    o.append(f'<ellipse cx="{c}" cy="{SEA}" rx="28" ry="8" fill="#cdb27a"/><path d="M{c - 20} {SEA}q20-11 40 0" fill="#d9c08a"/>'
             f'<circle cx="{c}" cy="{SEA - 8}" r="24" fill="url(#gFire)" class="flick"/>'
             f'<path d="M{c - 8} {SEA - 2}l16-5M{c - 8} {SEA - 7}l16 5" stroke="#6b4a2f" stroke-width="3"/>'
             f'<path d="M{c} {SEA - 24}c6 7 9 11 5 16 3-1 4-4 4-6 3 5 1 10-5 12h-8c-6-2-8-8-4-13 0 3 1 5 3 6-2-6 1-10 5-15z" fill="#ff8a3d"/>'
             f'<path d="M{c} {SEA - 13}c3 3 4 6 1 9h-3c-2-3-1-6 2-9z" fill="#ffe08a"/>')
    # Iceberg: pointed, with an opening at the bottom; the larger part under water
    o.append(f'<path d="M478 {SEA}L578 {SEA}L566 {SEA + 36}L536 {SEA + 64}L498 {SEA + 44}Z" fill="#9fd3f2" opacity=".22"/>'
             f'<path d="M482 {SEA}L500 612L514 620L536 556L552 600L568 592L592 {SEA}Z" fill="#e8f6ff"/>'
             f'<path d="M536 556L552 600L568 592L592 {SEA}H545L540 600Z" fill="#b8dcf3"/>'
             f'<path d="M524 {SEA}q12-26 24 0z" fill="#123a5e"/>')
    # Storm Island, near the Tornado
    o.append(f'<path d="M598 {SEA}q8-16 26-17q16 0 24 17z" fill="#3a4357"/><path d="M606 {SEA - 9}q18-14 36-1" stroke="#4f8f63" stroke-width="4" fill="none"/>')
    # Tornado on a tall rock pillar under a dark cloud; the Crystal sits on the cloud
    o.append(f'<path d="M700 {SEA}L707 600L702 590L708 576H734L739 590L735 602L742 {SEA}Z" fill="#4a4250"/>'
             '<path d="M708 576H734" stroke="#6a6070" stroke-width="2"/>')
    o.append('<path d="M652 496Q720 488 790 496Q760 540 734 578H708Q680 540 652 496Z" fill="#b8c4d6" opacity=".5"/>')
    o.extend(f'<path class="swirl" d="M{721 - w} {y}q{w} 7 {2 * w} 0" stroke="#eef4fb" stroke-width="2" fill="none" opacity=".8"/>'
             for y, w in ((505, 62), (520, 52), (535, 42), (550, 32), (564, 22)))
    o.append('<g fill="#2b3242"><ellipse cx="720" cy="486" rx="84" ry="17"/><circle cx="684" cy="476" r="20"/>'
             '<circle cx="716" cy="468" r="26"/><circle cx="754" cy="476" r="19"/></g>'
             '<ellipse cx="720" cy="491" rx="80" ry="9" fill="#1d2230"/>')
    o.append('<circle cx="720" cy="430" r="44" fill="url(#gCyan)" class="pulse"/>'
             '<path d="M720 404L734 420L728 452H712L706 420Z" fill="#79dcff"/><path d="M720 404L734 420L720 430Z" fill="#d4f6ff"/>'
             '<path d="M706 420L720 430L712 452Z" fill="#3fb5e6"/>')
    # Old Runic, past the Tornado
    o.append(f'<path d="M800 {SEA}q10-18 32-19q22 1 30 19z" fill="#3a4357"/><path d="M808 {SEA - 10}q22-16 48 0" stroke="#4f8f63" stroke-width="4" fill="none"/>'
             f'<path d="M822 {SEA - 16}v-12l5-3 5 3v12M842 {SEA - 14}v-9l4-2 4 2v9" fill="#6d7488"/>')
    # Volcano: dark, red lava, a gap in the rocks at its foot and a cave in its side
    o.append(f'<path d="M868 {SEA}L934 548Q956 538 978 548L1048 {SEA}Z" fill="url(#volcano)"/>'
             f'<path d="M946 556q-10 34-28 54M962 556q6 30 26 58M955 552q2 40-6 70" stroke="#ff6a2a" stroke-width="3" fill="none" opacity=".75" class="flick"/>'
             '<ellipse cx="956" cy="549" rx="22" ry="6" fill="#ff5a1f"/><circle cx="956" cy="545" r="42" fill="url(#gFire)" class="flick"/>'
             '<g fill="#6a6474" opacity=".35"><circle cx="950" cy="520" r="13"/><circle cx="962" cy="500" r="16"/><circle cx="952" cy="476" r="19"/></g>'
             f'<path d="M893 {SEA}l7-14 7 14z" fill="#0d0a10"/>'
             '<ellipse cx="1004" cy="606" rx="12" ry="9" fill="#120c12"/><circle cx="1004" cy="606" r="15" fill="url(#gFire)" opacity=".6"/>')
    # Fire and Ice: a camp at the edge of the sandbank, a fire side and an ice side
    o.append(f'<ellipse cx="1112" cy="{SEA}" rx="52" ry="7" fill="#d6be88"/>'
             f'<circle cx="1094" cy="{SEA - 10}" r="18" fill="url(#gFire)" class="flick"/>'
             f'<path d="M1094 {SEA - 22}c5 6 7 9 4 13 2-1 3-3 3-5 2 4 1 8-4 10h-6c-5-2-6-6-3-10 0 2 1 4 2 5-1-5 1-8 4-13z" fill="#ff8a3d"/>'
             f'<path d="M1122 {SEA - 4}l4-16 4 16zM1130 {SEA - 4}l5-22 5 22zM1140 {SEA - 4}l3-12 3 12z" fill="#bfeaff"/>'
             f'<path d="M1109 {SEA - 4}v-14" stroke="#e9ddc0" stroke-width="1.5" stroke-dasharray="2 2"/>')
    # NPC Island: snowy, with trees
    o.append(f'<path d="M1180 {SEA}q10-22 42-24q32 2 42 24z" fill="#3a4356"/><path d="M1186 {SEA - 12}q36-20 72 0q-36-6-72 0z" fill="#f2f6fb"/>')
    o.extend(f'<path d="M{x} {SEA - 14}l8-22 8 22z" fill="#2d5a4a"/><path d="M{x + 4} {SEA - 25}l4-11 4 11z" fill="#f2f6fb"/>'
             for x in (1198, 1214, 1232))
    return "".join(o)


def sky_things() -> str:
    o = []
    # Red God Star: the highest point, above the centre; big enough to walk on
    o.append('<circle cx="640" cy="152" r="96" fill="url(#gRed)" class="pulse"/>'
             '<circle cx="640" cy="152" r="36" fill="url(#redStar)"/>'
             '<circle cx="640" cy="109" r="2.6" fill="#fff"/><path d="M640 112v7M640 114l-3 4M640 114l3 4M640 119l-2.5 4M640 119l2.5 4" stroke="#fff" stroke-width="1.5"/>')
    # Green God Star: high above the Iceberg, with rings
    o.append('<circle cx="536" cy="262" r="70" fill="url(#gGreen)" class="pulse"/>'
             '<path d="M490 262a46 11 0 0 1 92 0" stroke="#b8ffd0" stroke-width="2.5" fill="none" opacity=".7"/>'
             '<circle cx="536" cy="262" r="26" fill="url(#greenStar)"/>'
             '<path d="M582 262a46 11 0 0 1 -92 0" stroke="#b8ffd0" stroke-width="2.5" fill="none"/>'
             f'<path class="lead" d="M536 292V552"/>')
    # Blue God Star: about as high as the Zen Temple, in a corner of the map; glows blue at night
    o.append('<circle cx="1232" cy="455" r="62" fill="url(#gBlue)" class="pulse"/><circle cx="1232" cy="455" r="22" fill="url(#blueStar)"/>')
    # Sky Hideout: a cloud high in the sky
    o.append('<g><ellipse cx="984" cy="286" rx="66" ry="15" fill="#aab6cc"/><circle cx="954" cy="276" r="18" fill="#dfe6f2"/>'
             '<circle cx="984" cy="266" r="24" fill="#eef2f8"/><circle cx="1014" cy="277" r="17" fill="#dfe6f2"/>'
             '<ellipse cx="984" cy="284" rx="60" ry="9" fill="#dfe6f2"/></g>')
    return "".join(o)


def zen() -> str:
    """The Floating Zen Temple, with its ten PP spots where Chapter 7 places them."""
    cx = 300
    o = [f'<path d="M188 492Q200 470 300 472Q402 470 414 492Q380 560 304 600Q226 560 188 492Z" fill="url(#rockUnder)"/>',
         '<path d="M246 548v22M268 566v18M332 566v16M356 546v20" stroke="#47507a" stroke-width="1.6"/>',
         '<path d="M178 520l10 4-4 9-9-4zM420 536l9 3-3 8-9-3z" fill="#2c3352"/>']
    # terraces: A (lawns either side of the waterfall), B (lawn, bridge, lantern), C (moai, tree), D (gate)
    o.append('<path d="M190 492Q196 482 222 480H384Q408 482 412 492Z" fill="#4f9a62"/>'
             '<path d="M214 466Q218 456 236 455H366Q384 456 388 466V480H214Z" fill="#3f8456"/>'
             '<path d="M226 455V440Q230 431 246 430H356Q370 431 374 440V455Z" fill="#4f9a62"/>'
             '<path d="M268 430V414Q272 406 284 406H318Q330 406 332 414V430Z" fill="#3f8456"/>')
    # waterfall from under the bridge, over the lower terrace and off the island
    o.append('<rect x="290" y="458" width="22" height="140" fill="url(#falls)" opacity=".85"/>'
             '<path class="fall" d="M295 460V596M301 460V600M307 460V594" stroke="#e8fbff" stroke-width="1.6" fill="none"/>'
             '<ellipse cx="301" cy="600" rx="20" ry="5" fill="#d9f6ff" opacity=".35"/>')
    # the red bridge above the waterfall
    o.append('<path d="M278 458Q301 444 324 458" stroke="#e0483e" stroke-width="4" fill="none"/>'
             '<path d="M282 456v-8M301 449v-7M320 456v-8M282 449Q301 436 320 449" stroke="#e0483e" stroke-width="1.8" fill="none"/>')
    # Spirit Lantern (right of the bridge), Yin Yang Lawn (left of it)
    o.append('<circle cx="350" cy="442" r="14" fill="url(#gGold)" class="pulse"/><rect x="346" y="436" width="8" height="12" rx="2" fill="#ffcf6b"/>'
             '<path d="M350 448v6" stroke="#8a6b3c" stroke-width="2"/>')
    o.append('<circle cx="250" cy="446" r="7" fill="#f4f4f4"/><path d="M250 439a3.5 3.5 0 0 1 0 7a3.5 3.5 0 0 0 0 7a7 7 0 0 1 0-14z" fill="#1d2230"/>'
             '<circle cx="250" cy="442.5" r="1.2" fill="#1d2230"/><circle cx="250" cy="449.5" r="1.2" fill="#f4f4f4"/>')
    # Life Tree (golden leaves, above the lantern), Mind Moai (purple-glowing stone head, above the lawn)
    o.append('<circle cx="350" cy="404" r="22" fill="url(#gGold)" class="pulse"/><path d="M350 430v-18" stroke="#7a5a35" stroke-width="3"/>'
             '<circle cx="342" cy="408" r="8" fill="#ffd34d"/><circle cx="356" cy="404" r="9" fill="#ffc531"/><circle cx="349" cy="397" r="7" fill="#ffe17a"/>')
    o.append('<circle cx="250" cy="414" r="20" fill="url(#gViolet)" class="pulse"/>'
             '<path d="M242 430V410Q242 400 250 400Q258 400 258 410V430Z" fill="#8a8fa6"/>'
             '<path d="M245 410h4M252 410h4M248 417h4M246 423h8" stroke="#4b4f63" stroke-width="1.6"/>')
    # trees on the temple
    o.extend(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#2f7a4f"/>' for x, y, r in ((206, 482, 6), (396, 482, 6), (232, 448, 5), (370, 448, 5)))
    # the red Spirit Gate at the top, and the Crescent Moon behind and above it
    o.append('<path d="M290 406v-22M312 406v-22" stroke="#e0483e" stroke-width="3.2"/>'
             '<path d="M284 385h34M286 391h30" stroke="#e0483e" stroke-width="3"/><path d="M282 382q19-5 38 0" stroke="#b23a2c" stroke-width="2.4" fill="none"/>')
    o.append('<circle cx="350" cy="338" r="34" fill="url(#gGold)" opacity=".45"/>'
             '<path d="M342 316a24 24 0 1 0 26 34a19 19 0 1 1 -26 -34z" fill="#f6e7a7"/>')
    # spot numbers
    spots = {1: (366, 489), 2: (236, 489), 3: (301, 436), 4: (320, 520), 5: (370, 434), 6: (232, 456),
             7: (374, 398), 8: (226, 404), 9: (301, 372), 10: (368, 326)}
    for n, (x, y) in spots.items():
        o.append(f'<circle cx="{x}" cy="{y}" r="8.5" fill="{PILL["PP"]}" stroke="{INK}" stroke-width="1.4"/>'
                 f'<text class="num" x="{x}" y="{y + 3.8}">{n}</text>')
    return "".join(o)


def zen_panel(x: float, y: float) -> str:
    w, rows = 296, len(ZEN)
    h = 50 + 19.5 * rows
    o = [f'<rect class="card" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>', badge(x + 11, y + 10, "C"),
         f'<text class="ct" x="{x + 37}" y="{y + 23}">Floating Zen Temple</text>']
    p, _ = pill(x + 12, y + 44, "PP")
    o.append(p + f'<text class="cl" x="{x + 46}" y="{y + 44}">10 spots, needs → gives</text>')
    for i, (n, name, req, mult, lab) in enumerate(ZEN):
        ry = y + 66 + 19.5 * i
        o.append(f'<circle cx="{x + 20}" cy="{ry - 4}" r="7.5" fill="{PILL["PP"]}"/><text class="num" x="{x + 20}" y="{ry}" style="font-size:9.5px">{n}</text>'
                 f'<text class="zt" x="{x + 34}" y="{ry}">{e(name)}{" (" + lab + ")" if lab != "C" else ""}</text>'
                 f'<text class="zr" x="{x + 196}" y="{ry}" text-anchor="end">{e(req)}</text>'
                 f'<text class="zv" x="{x + w - 12}" y="{ry}" text-anchor="end">{e(mult)}</text>')
    return "".join(o)


def legend(x: float, y: float) -> str:
    w = 318
    o = [f'<rect class="card" x="{x}" y="{y}" width="{w}" height="120" rx="10"/>']
    for row, items in enumerate(((("FS", "Fist Strength"), ("BT", "Body Toughness")),
                                 (("PP", "Psychic Power"), ("GANG", "gang zone")))):
        cx = x + 12
        for kind, text in items:
            p, pw = pill(cx, y + 26 + 24 * row, kind)
            o.append(p + f'<text class="cl" x="{cx + pw + 6}" y="{y + 26 + 24 * row}">{text}</text>')
            cx += 152
    grid = (("C", "confirmed", 0, 0), ("P", "partly tested", 1, 0), ("R", "reported", 0, 1),
            ("U", "unverified", 1, 1), ("T1", "official patch notes", 0, 2))
    for lab, text, col, row in grid:
        bx, by = x + 12 + 152 * col, y + 63 + 19 * row
        o.append(badge(bx, by, lab) + f'<text class="cl" x="{bx + (25 if len(lab) == 1 else 29)}" y="{by + 12.5}" '
                 f'style="font-size:12px">{text}</text>')
    return "".join(o)


def labels() -> str:
    o = []
    # titles and layer headings
    o.append('<text x="24" y="44" style="font-size:27px;font-weight:800;letter-spacing:2px;fill:#fff">THE SPTS WORLD</text>'
             '<text x="24" y="67" style="font-size:14.5px;font-weight:600;fill:#cfe0ff">Side view by height · not to scale</text>'
             '<text x="24" y="87" style="font-size:12px;fill:#9fb0d6">Heights follow the guide\'s written descriptions; the left-to-right order is partly arbitrary.</text>')
    o.append(badge(414, 24, "U") + '<text class="hd" x="440" y="37">SPACE · NOTHING DOCUMENTED BEYOND THE GOD STARS</text>')
    o.append('<path d="M26 386V368m-5 6 5-6 5 6" stroke="#ffe0b8" stroke-width="2" fill="none"/>'
             '<text class="hd" x="38" y="382" style="fill:#ffe0b8">SKY · NEEDS FLY (TIER 9)</text>')
    o.append(f'<text class="hd" x="20" y="{SEA + 26}">SEA · WATER RUN (TIER 6) OR FLY</text>')
    # sky cards
    o.append(card(690, 118, 214, "Red God Star", "C", [(None, "highest point · walkable"), ("FS", "x800,000 · needs 10T")]))
    o.append(card(582, 228, 214, "Green God Star", "C", [(None, "high above the Iceberg"), ("FS", "x40,000 · needs 100B")]))
    o.append(card(1048, 252, 220, "Sky Hideout", "R", [(None, "a cloud high in the sky"), ("GANG", "T6 Primal")]))
    o.append(card(994, 404, 200, "Blue God Star", "C", [(None, "glows blue at night"), ("FS", "x2,000 · needs 1B")]))
    o.append(card(768, 384, 196, "Crystal", "C", [(None, "on the Tornado's cloud"), ("FS", "x100 · needs only Fly")]))
    o.append(zen_panel(16, 108))
    # sea cards: row 1 and row 2, each joined to its place by a leader line
    row1, row2 = SEA + 36, SEA + 128
    o.append(leader(CAMP, SEA + 8, row1) + card(354, row1, 168, "Campfire", "R", [(None, "just past the city"), ("GANG", "T3 Crusher")]))
    o.append(leader(624, SEA + 2, row1) + card(560, row1, 146, "Storm Island", "R", [(None, "near the Tornado"), ("GANG", "T4 Scarface")]))
    o.append(leader(831, SEA + 2, row1) + card(752, row1, 158, "Old Runic", "R", [(None, "past the Tornado"), ("GANG", "T5 The Bolt")]))
    o.append(leader(1112, SEA + 7, row1) + card(990, row1, 212, "Fire and Ice", "C", [(None, "sandbank camp: fire + ice side"), ("GANG", "T7 Rogue · T8 Slayer")]))
    o.append(leader(536, SEA + 64, row2) + card(428, row2, 190, "Iceberg", "C", [(None, "opening at the bottom"), ("BT", "x20 · needs 100K")]))
    o.append(leader(721, SEA + 2, row2) + card(630, row2, 200, "Tornado", "C", [(None, "on a tall rock pillar"), ("BT", "x50 · needs 1M")]))
    o.append(leader(958, SEA + 2, row2) + card(846, row2, 244, "Volcano", "C", [("BT", "x100 · needs 10M"), ("GANG", "T9 Champion · T10 Overlord"), (None, "in the cave in its side (R)")]))
    o.append(leader(1222, SEA + 2, row2) + card(1104, row2, 164, "NPC Island", "T1", [(None, "snowy, with trees"), (None, "role unverified (U)")]))
    o.append(card(12, row1, 330, "City Island · spawn · walk", "C", [
        (None, "Safe Zone (no damage) · Sath, all 60 quests"),
        ("FS", "the Rock x10 · from Main Quest Tier 3"),
        ("BT", "City Port baths x5 / x10 (100 / 10K)"),
        ("BT", "DST pools x2,000 → x800,000 (1B–10T)"),
        (None, "Gym (AFK MS/JF) · Exclusive Shop · park"),
        ("GANG", "T1 Bully at Diamond Motor"),
        ("GANG", "T2 Gangster · over the bridge"),
    ]))
    o.append(tag(1004, 632, "Volcano Cave"))
    return "".join(o)


def build() -> str:
    body = [
        f'<rect width="{W}" height="{SEA}" fill="url(#sky)"/>', stars(),
        f'<rect y="{SEA - 170}" width="{W}" height="170" fill="url(#horizon)"/>',
        f'<rect y="{SEA - 110}" width="{W}" height="110" fill="url(#fog)"/>',
        sky_things(), zen(),
        f'<rect y="{SEA}" width="{W}" height="{H - SEA}" fill="url(#sea)"/>',
        f'<path class="wave" d="M0 {SEA + 6}H{W}M0 {SEA + 18}H{W}" stroke="#9fd0ff" stroke-opacity=".28" stroke-width="1.4"/>',
        f'<path d="M0 {SEA}H{W}" stroke="#ffd9a8" stroke-opacity=".55" stroke-width="1.5"/>',
        city(), sea_things(), labels(), legend(950, 14),
    ]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" '
            f'aria-labelledby="t d">\n<title id="t">{e(TITLE)}</title>\n<desc id="d">{e(DESC)}</desc>\n'
            f'<!-- Generated by tools/render_world_map.py from Chapter 7. Edit that script, not this file. -->\n'
            + defs() + "\n" + "\n".join(body) + "\n</svg>\n")


def main() -> int:
    ap = argparse.ArgumentParser(description="Draw assets/maps/world-schematic.svg (Chapter 7, Figure 7.1).")
    ap.add_argument("--check", action="store_true", help="exit 1 if the SVG is out of date")
    args = ap.parse_args()
    svg = build()
    old = OUT.read_text(encoding="utf-8") if OUT.exists() else None
    if args.check:
        if old != svg:
            print(f"out of date: {OUT.relative_to(ROOT)}")
            return 1
        return 0
    if old != svg:
        OUT.write_text(svg, encoding="utf-8")
        print(f"wrote {OUT.relative_to(ROOT)} ({len(svg.encode('utf-8')):,} bytes)")
    else:
        print(f"unchanged {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
