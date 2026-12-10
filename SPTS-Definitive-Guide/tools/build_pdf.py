#!/usr/bin/env python3
"""Make the PDF edition, pdf/The-Definitive-SPTS-Encyclopedia.pdf, with headless Chrome.

Usage:
    python3 tools/build_pdf.py                  # write the PDF
    python3 tools/build_pdf.py --chrome PATH    # use this Chrome or Chromium
    python3 tools/build_pdf.py --keep-html DIR  # also keep the print page it was made from

The PDF is the HTML edition printed: the start page, the chapters, the reference tables, the
research deliverables and the changelog, with a cover, page numbers and bookmarks. The research
notes stay out (links to them go to GitHub), like MASTER-GUIDE.md. Make it when a version is
released, after tools/build_guide.py: a PDF is a large binary file, so committing one for every
small edit would bloat the repository.

Needs pandoc (as build_guide.py does) and Chrome or Chromium 131 or later (for page numbers).
With pikepdf installed (pip install pikepdf) the PDF is also compressed: Chrome writes the tags
that make it readable by screen readers uncompressed, about 8 MB, and pikepdf packs them into
object streams, about 3 MB. Without pikepdf the PDF is written anyway, uncompressed.
"""
from __future__ import annotations

import argparse
import base64
import html
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(TOOLS))
import build_guide as bg  # noqa: E402

CHROMES = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome",
           "/opt/pw-browsers/chromium",
           "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
           r"C:\Program Files\Google\Chrome\Application\chrome.exe"]

# Chrome embeds CFF fonts (.otf, such as Inter) as large Type 3 fonts, so the PDF prefers TrueType ones
PRINT_FONT = '"Liberation Sans", Arial, Helvetica, "DejaVu Sans", sans-serif'
PRINT_CSS = """
:root { --font: %(font)s; }
@page {
  size: A4; margin: 16mm 14mm 17mm;
  @top-left { content: "%(short)s · v%(version)s"; font: 7.5pt %(font)s; color: #7a8291; }
  @top-right { content: "game version %(game)s"; font: 7.5pt %(font)s; color: #7a8291; }
  @bottom-center { content: counter(page) " / " counter(pages); font: 8pt %(font)s; color: #5d6676; }
}
@page :first { @top-left { content: none; } @top-right { content: none; } @bottom-center { content: none; } }
@media print {
  html { font-size: 13px; }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .doc { break-before: page; padding-bottom: 0; margin-bottom: 0; border-bottom: 0; }
  .cover + .doc { break-before: page; }
  h1, h2, h3, h4 { break-after: avoid; }
  /* Chrome builds the bookmarks from the headings and drops the space where a heading wraps
     ("TrainingSimulator"); hanging the space at the line end keeps it */
  h1, h2, h3, h4, h5, h6 { white-space: pre-wrap; }
  tr, figure, .callout, pre { break-inside: avoid; }
  table { font-size: .82rem; }
  th, td { padding: .3rem .45rem; }
  thead th { white-space: normal; }
  .foot { break-before: page; }
  figure.diagram svg, figure.diagram svg * { font-family: %(font)s !important; }
}
.cover { display: flex; flex-direction: column; justify-content: center; min-height: 250mm; break-after: page; }
.cover .title { font-size: 2.6rem; font-weight: 750; line-height: 1.15; margin: 0 0 1rem; color: var(--fg); }
.cover .sub { font-size: 1.15rem; color: var(--muted); margin: 0 0 2.5rem; max-width: 36rem; }
.cover dl { display: grid; grid-template-columns: max-content 1fr; gap: .35rem 1.2rem; margin: 0 0 2.5rem; }
.cover dt { font-weight: 650; }
.cover dd { margin: 0; }
.cover .note { font-size: .9rem; color: var(--muted); max-width: 40rem; }
"""


def find_chrome(given: str | None) -> str:
    for c in ([given] if given else []) + [os.environ.get("CHROME", "")] + CHROMES:
        if c and (shutil.which(c) or Path(c).is_file()):
            return shutil.which(c) or c
    raise SystemExit("Chrome or Chromium not found: pass --chrome PATH or set CHROME")


def print_page() -> str:
    """The HTML edition without the research notes, with a cover, page furniture and absolute links."""
    docs = bg.collect()
    docs["note"] = []
    page = bg.build_html(docs, bg.REPO_URL)
    g = bg.GUIDE
    cover = (
        '<section class="cover">\n'
        # not a heading: the start page's own title follows, and two bookmarks with one name would be noise
        f'<p class="title">{html.escape(g["title"])}</p>\n'
        '<p class="sub">An unofficial, sourced guide to the rebuilt Super Power Training Simulator on '
        'Roblox: stats, training, quests, powers, combat, items and progression.</p>\n<dl>'
        f'<dt>Guide version</dt><dd>{html.escape(g["version"])}</dd>'
        f'<dt>Research closed</dt><dd>{html.escape(g["research_closed"])}</dd>'
        f'<dt>Game version</dt><dd>{html.escape(g["game_version"])}</dd>'
        f'<dt>Online edition</dt><dd><a href="{bg.page_url("html/index.html")}">{bg.page_url("html/index.html")}</a></dd>'
        f'<dt>Player tools</dt><dd><a href="{bg.page_url("html/tools.html")}">{bg.page_url("html/tools.html")}</a></dd>'
        f'<dt>World map</dt><dd><a href="{bg.page_url("html/map.html")}">{bg.page_url("html/map.html")}</a></dd>'
        f'<dt>Sources</dt><dd><a href="{bg.REPO_URL}">{bg.REPO_URL}</a></dd></dl>\n'
        '<p class="note">Every value carries a label: T1 official, C confirmed, P partly tested, R reported, '
        'R+ reported and checked on a second site, D derived in this guide, U unverified. The research '
        'notes are not in this PDF; links to them open on GitHub. Text: CC BY-SA 4.0, much of it adapted '
        "from the Super Power Training Simulator Wiki. Unofficial fan guide, not affiliated with the game's "
        'developers or with Roblox.</p>\n</section>\n')
    css = PRINT_CSS % {"short": g["short"], "version": g["version"], "game": g["game_version"], "font": PRINT_FONT}
    page = page.replace("</style>", css + "</style>", 1)
    page = page.replace('<html lang="en">', '<html lang="en" data-theme="light">', 1)
    page = page.replace('<main id="main" tabindex="-1">\n', '<main id="main" tabindex="-1">\n' + cover, 1)
    # SVG pictures in <img> elements (the world map) are not styled by the page: give them the font
    # too, and stop their animations, so the printed picture does not depend on when Chrome prints it
    def svg_font(m: re.Match) -> str:
        svg = base64.b64decode(m.group(1)).decode("utf-8")
        svg = re.sub(r"system-ui[^;}\"<]*sans-serif", PRINT_FONT.replace('"', ""), svg)
        head, end, tail = svg.rpartition("</svg>")
        svg = head + "<style>*{animation:none!important}</style>" + end + tail
        return 'src="data:image/svg+xml;base64,' + base64.b64encode(svg.encode("utf-8")).decode("ascii") + '"'
    page = re.sub(r'src="data:image/svg\+xml;base64,([^"]+)"', svg_font, page)
    # the page is printed from a temporary folder: links that are relative to html/ become addresses
    page = page.replace('href="tools.html"', f'href="{bg.page_url("html/tools.html")}"')
    page = page.replace('href="map.html"', f'href="{bg.page_url("html/map.html")}"')
    return page


def main() -> int:
    ap = argparse.ArgumentParser(description="Make the PDF edition with headless Chrome.")
    ap.add_argument("--chrome", help="Chrome or Chromium to use (default: search PATH, then $CHROME)")
    ap.add_argument("--out", default=str(bg.ROOT / bg.PDF_PATH), help="where to write the PDF")
    ap.add_argument("--keep-html", help="folder to keep the print page in")
    args = ap.parse_args()
    chrome = find_chrome(args.chrome)
    out = Path(args.out).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(args.keep_html).resolve() if args.keep_html else Path(tmp)
        src.mkdir(parents=True, exist_ok=True)
        page = src / "print.html"
        page.write_text(print_page(), encoding="utf-8")
        cmd = [chrome, "--headless", "--disable-gpu", "--no-pdf-header-footer",
               "--generate-pdf-document-outline", "--run-all-compositor-stages-before-draw",
               "--virtual-time-budget=20000", f"--user-data-dir={Path(tmp) / 'profile'}",
               f"--print-to-pdf={out}", page.as_uri()]
        if hasattr(os, "geteuid") and os.geteuid() == 0:
            cmd.insert(1, "--no-sandbox")  # Chrome refuses to start as root without it (containers)
        run = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
        if run.returncode != 0 or not out.exists():
            sys.stderr.write(run.stderr[-2000:])
            raise SystemExit("Chrome did not write the PDF")
    try:
        import pikepdf
    except ImportError:
        print("pikepdf is not installed, so the PDF is not compressed (pip install pikepdf)")
    else:
        packed = out.with_suffix(".packed.pdf")
        with pikepdf.open(out) as pdf:
            pdf.save(packed, object_stream_mode=pikepdf.ObjectStreamMode.generate,
                     compress_streams=True, recompress_flate=True)
        packed.replace(out)
    size = out.stat().st_size
    pages = ""
    if shutil.which("pdfinfo"):
        info = subprocess.run(["pdfinfo", str(out)], capture_output=True, text=True).stdout
        pages = next((ln.split(":", 1)[1].strip() + " pages, " for ln in info.splitlines() if ln.startswith("Pages:")), "")
    print(f"wrote {os.path.relpath(out, bg.ROOT)} ({pages}{size / 1e6:.1f} MB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
