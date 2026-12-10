#!/usr/bin/env python3
"""Check whether the game has had an update that the guide does not cover yet.

Usage:
    python3 tools/check_updates.py          # a short report
    python3 tools/check_updates.py --json   # the same as JSON, for scripts

It compares three public records with what the guide says it covers (GUIDE in
tools/build_guide.py) and with the wiki snapshot in research/raw:

  1. The wiki's update log, https://superpowertrainingsimulator.wiki/updates:
     the newest patch listed there against GUIDE["game_version"].
  2. The Roblox Games API, https://games.roblox.com/v1/games?universeIds=767752328:
     the place's last publish time against GUIDE["place_updated"], the newest
     publish the guide has recorded. The developer often republishes the place
     without patch notes, so a newer time is reported but is not an update by
     itself.
  3. The wiki's page index, https://superpowertrainingsimulator.wiki/all: the
     "Updated" time of every page against the same index in the snapshot, so
     wiki edits show up even without a patch. Pages outside the index (the
     update log, the calculator) are compared only by tools/snapshot_wiki.py.

A newer patch means the guide needs work. Edited wiki pages need a look: they
need work only if an edit changes what the guide says. MAINTENANCE.md says how
to tell; tools/snapshot_wiki.py --diff shows the edits.

Exit status: 0 nothing new, 1 a newer patch is listed or wiki pages were edited
since the snapshot, 2 a record could not be read. Needs Python 3.9+ and nothing
else.
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_guide import GUIDE  # noqa: E402  what the guide covers
from snapshot_wiki import SNAPSHOT, to_text  # noqa: E402  the snapshot, and how it was made

UPDATES_URL = "https://superpowertrainingsimulator.wiki/updates"
GAMES_URL = "https://games.roblox.com/v1/games?universeIds=767752328"
INDEX_URL = "https://superpowertrainingsimulator.wiki/all"
INDEX_FILE = SNAPSHOT / "all.txt"
WIKI_TIME = re.compile(r"^\d{1,2} [A-Z][a-z]{2} \d{4}, \d\d:\d\d$")
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; guide-update-check/1.0)"}


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", errors="replace")


def version_key(v: str) -> tuple[int, ...]:
    return tuple(int(p) for p in v.split("."))


def clean(fragment: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", fragment))).strip()[:120]


def wiki_patches(page: str) -> list[dict]:
    """Every numbered patch in the update log: version, title, date, link."""
    found: dict[str, dict] = {}
    for m in re.finditer(r'(?is)<article\b[^>]*\bid="v(\d+)-(\d+)"[^>]*>(.*?)</article>', page):
        version = f"{int(m.group(1))}.{m.group(2)}"
        body = m.group(3)
        title = re.search(r"(?is)<h2\b[^>]*>(.*?)</h2>", body)
        date = re.search(r'(?i)<time\b[^>]*datetime="([^"]+)"', body)
        found[version] = {"version": version, "title": clean(title.group(1)) if title else "",
                          "date": date.group(1) if date else "",
                          "url": f"{UPDATES_URL}#v{m.group(1)}-{m.group(2)}"}
    if not found:  # the page layout changed: fall back to the version labels
        for v in re.findall(r'(?i)class="update-version"[^>]*>\s*(\d+\.\d+)\s*<', page):
            found.setdefault(v, {"version": v, "title": "", "date": "", "url": UPDATES_URL})
    return sorted(found.values(), key=lambda p: version_key(p["version"]), reverse=True)


def page_times(text: str) -> dict[str, str]:
    """The "All pages" index as {page title: its "Updated" time}. Each row is page, section,
    time; the title is the first cell after the previous time (or after the header)."""
    cells = [c.strip() for line in text.splitlines() for c in line.split("|") if c.strip()]
    found: dict[str, str] = {}
    start = None
    for i, cell in enumerate(cells):
        if start is None and cell == "Updated":
            start = i
        elif start is not None and WIKI_TIME.match(cell):
            if i > start + 1:
                found[cells[start + 1]] = cell
            start = i
    return found


def parse_time(stamp: str) -> datetime:
    m = re.match(r"(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)", stamp)
    if not m:
        raise ValueError(f"not a timestamp: {stamp!r}")
    return datetime.strptime(m.group(1), "%Y-%m-%dT%H:%M:%S").replace(tzinfo=timezone.utc)


def main() -> int:
    ap = argparse.ArgumentParser(description="Is there a game update the guide does not cover?")
    ap.add_argument("--json", action="store_true", help="print the result as JSON")
    args = ap.parse_args()

    result: dict = {"guide_version": GUIDE["version"], "game_version": GUIDE["game_version"],
                    "checked": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                    "wiki": None, "roblox": None, "wiki_pages": None, "errors": []}
    covered = version_key(GUIDE["game_version"])

    try:
        patches = wiki_patches(fetch(UPDATES_URL))
        if not patches:
            raise ValueError("no patch numbers found on the page")
        result["wiki"] = {"newest": patches[0],
                          "newer": [p for p in patches if version_key(p["version"]) > covered]}
    except Exception as e:  # noqa: BLE001  report every failure the same way
        result["errors"].append(f"wiki update log: {e}")

    try:
        game = json.loads(fetch(GAMES_URL))["data"][0]
        updated = parse_time(game["updated"])
        recorded = parse_time(GUIDE["place_updated"])
        result["roblox"] = {"name": game.get("name", ""), "updated": game["updated"],
                            "recorded": GUIDE["place_updated"],
                            "republished_since": updated > recorded}
    except Exception as e:  # noqa: BLE001
        result["errors"].append(f"Roblox Games API: {e}")

    try:
        kept = page_times(INDEX_FILE.read_text(encoding="utf-8"))
        live = page_times(to_text(fetch(INDEX_URL)))
        if not live or not kept:
            raise ValueError("no pages found in the index" + ("" if live else " on the live page"))
        result["wiki_pages"] = {
            "listed": len(live),
            "edited": [{"page": p, "updated": live[p], "snapshot": kept[p]}
                       for p in sorted(live) if p in kept and live[p] != kept[p]],
            "new": [{"page": p, "updated": live[p]} for p in sorted(live) if p not in kept],
            "gone": sorted(p for p in kept if p not in live)}
    except Exception as e:  # noqa: BLE001
        result["errors"].append(f"wiki page index: {e}")

    newer = result["wiki"]["newer"] if result["wiki"] else []
    pages = result["wiki_pages"]
    edited = bool(pages and (pages["edited"] or pages["new"] or pages["gone"]))
    result["status"] = ("update-needed" if newer else "wiki-edited" if edited
                        else "error" if result["errors"] else "up-to-date")

    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    else:
        print(f"Guide v{GUIDE['version']} documents game version {GUIDE['game_version']}.")
        if result["wiki"]:
            n = result["wiki"]["newest"]
            print(f"Wiki update log: newest patch {n['version']} \"{n['title']}\" ({n['date'] or 'no date'}).")
            for p in newer:
                print(f"  NOT IN THE GUIDE: {p['version']} \"{p['title']}\" ({p['date'] or 'no date'}) {p['url']}")
        if result["roblox"]:
            r = result["roblox"]
            note = ("published again since the last recorded publish; record it, and look for patch notes"
                    if r["republished_since"] else "no publish since the last recorded one")
            print(f"Roblox: place last published {r['updated']} ({note}; recorded {r['recorded']}).")
        if pages:
            count = len(pages["edited"]) + len(pages["new"]) + len(pages["gone"])
            print(f"Wiki pages: {pages['listed']} listed; "
                  + (f"{count} edited, new or gone since the guide's snapshot (times are CET):"
                     if count else "none edited since the guide's snapshot."))
            for p in pages["edited"]:
                print(f"  EDITED: {p['page']} (updated {p['updated']}; snapshot {p['snapshot']})")
            for p in pages["new"]:
                print(f"  NEW: {p['page']} (updated {p['updated']})")
            for p in pages["gone"]:
                print(f"  GONE: {p}")
        for e in result["errors"]:
            print(f"Could not check: {e}", file=sys.stderr)
        print({"update-needed": "Result: the guide needs an update (see MAINTENANCE.md).",
               "wiki-edited": "Result: no new patch, but wiki pages were edited since the guide's "
                              "snapshot. Step 2 of MAINTENANCE.md says how to tell whether an edit "
                              "changes the guide; if none does, no update is needed.",
               "up-to-date": "Result: the guide covers the newest listed patch, and no wiki page "
                             "was edited since its snapshot.",
               "error": "Result: unknown, a record could not be read."}[result["status"]])
    return {"up-to-date": 0, "update-needed": 1, "wiki-edited": 1, "error": 2}[result["status"]]


if __name__ == "__main__":
    sys.exit(main())
