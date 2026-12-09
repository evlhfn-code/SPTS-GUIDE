#!/usr/bin/env python3
"""Re-render the guide's Mermaid diagrams as static SVG files in assets/diagrams/.

Usage:  python3 tools/render_diagrams.py [--mmdc PATH] [--browser PATH]

The Mermaid code inside the chapters is the only source: GitHub and Obsidian
draw it directly. This script copies each block out, runs mermaid-cli on it and
writes a pure-SVG file (text as SVG <text>, no embedded HTML) with a unique id,
so the same picture can be used in the HTML edition, in other Markdown viewers
and in print.

Needs mermaid-cli (https://github.com/mermaid-js/mermaid-cli): pass --mmdc, set
MMDC, or have `mmdc` on PATH.  If Chromium is not found automatically, pass
--browser or set PUPPETEER_EXECUTABLE_PATH.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# chapter file -> (diagram name, label wrapping width in px)
DIAGRAMS = {
    "chapters/04-progression-walkthrough.md": ("progression-stages", 280),
    "chapters/06-quests-and-npcs.md": ("quest-dependencies", 280),
    "chapters/07-world-and-locations.md": ("world-layers", 280),
    "chapters/08-combat-and-pvp.md": ("combat-ratio-chart", 220),
    "chapters/10-items-and-economy.md": ("economy-flow", 280),
}

MERMAID_BLOCK = re.compile(r"^```mermaid\n(.*?)\n```$", re.S | re.M)


def mermaid_config(wrap: int) -> dict:
    return {
        "theme": "neutral",
        "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif",
        "htmlLabels": False,
        "flowchart": {"htmlLabels": False, "curve": "basis", "wrappingWidth": wrap},
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--mmdc", default=os.environ.get("MMDC") or shutil.which("mmdc"))
    ap.add_argument("--browser", default=os.environ.get("PUPPETEER_EXECUTABLE_PATH"))
    args = ap.parse_args()
    if not args.mmdc:
        print("mermaid-cli not found: pass --mmdc PATH or set MMDC", file=sys.stderr)
        return 2
    out_dir = ROOT / "assets" / "diagrams"
    out_dir.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        puppeteer = {"args": ["--no-sandbox", "--headless=new"]}
        if args.browser:
            puppeteer["executablePath"] = args.browser
        (tmp / "puppeteer.json").write_text(json.dumps(puppeteer))
        for rel, (name, wrap) in DIAGRAMS.items():
            blocks = MERMAID_BLOCK.findall((ROOT / rel).read_text(encoding="utf-8"))
            if len(blocks) != 1:
                print(f"{rel}: expected one mermaid block, found {len(blocks)}", file=sys.stderr)
                return 1
            (tmp / f"{name}.mmd").write_text(blocks[0] + "\n", encoding="utf-8")
            (tmp / f"{name}.json").write_text(json.dumps(mermaid_config(wrap)))
            cmd = [args.mmdc, "-q", "-p", str(tmp / "puppeteer.json"), "-c", str(tmp / f"{name}.json"),
                   "-b", "white", "-I", f"dgm-{name}", "-i", str(tmp / f"{name}.mmd"),
                   "-o", str(out_dir / f"{name}.svg")]
            subprocess.run(cmd, check=True)
            print(f"wrote assets/diagrams/{name}.svg  (from {rel})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
