#!/usr/bin/env python3
"""Take a fresh text snapshot of the Super Power Training Simulator Wiki and say what changed.

Usage:
    python3 tools/snapshot_wiki.py             # fetch, compare with research/raw, list the changes
    python3 tools/snapshot_wiki.py --diff      # ... and print a line diff of every changed page
    python3 tools/snapshot_wiki.py --out DIR   # ... and keep the fresh snapshot in DIR
    python3 tools/snapshot_wiki.py --update    # ... and replace the snapshot in research/raw with it

The snapshot in research/raw/superpowertrainingsimulator.wiki/ holds one text file per wiki
page (wiki__fist-strength.txt is https://superpowertrainingsimulator.wiki/wiki/fist-strength).
This script fetches every page in it, plus every page the wiki's sitemap lists that the
snapshot lacks, and converts each one the way the snapshot was made: the page's <main>
element without the site sidebar, tags removed, blank lines dropped. Pages are fetched one a
second; the wiki's robots.txt allows everything but /admin/.

A changed page is a lead, not a fact: read the change on the live page, find its source
(a patch note, a test) and only then change the guide. MAINTENANCE.md explains the steps.

Exit status: 0 nothing changed, 1 something changed (or is new or gone), 2 a fetch failed.
Needs Python 3.9+ and nothing else.
"""
from __future__ import annotations

import argparse
import difflib
import html
import re
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SNAPSHOT = ROOT / "research" / "raw" / "superpowertrainingsimulator.wiki"
SITE = "https://superpowertrainingsimulator.wiki"
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; guide-update-check/1.0)"}
SAFE_PATH = re.compile(r"^/(?:[A-Za-z0-9_-]+(?:/[A-Za-z0-9_-]+)*)?$")
SKIP_PREFIXES = ("/admin", "/submit", "/privacy", "/removal-request", "/assets")


def page_to_file(path: str) -> str:
    """URL path -> snapshot file name: /wiki/fly -> wiki__fly.txt, / -> index.txt."""
    return "index.txt" if path == "/" else path.strip("/").replace("/", "__") + ".txt"


def file_to_page(name: str) -> str:
    return "/" if name == "index.txt" else "/" + name[:-4].replace("__", "/")


def fetch(url: str, tries: int = 3) -> str:
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read().decode("utf-8", errors="replace")
        except urllib.error.HTTPError as e:
            if e.code == 404 or attempt == tries - 1:
                raise
        except (urllib.error.URLError, TimeoutError):
            if attempt == tries - 1:
                raise
        time.sleep(2 * (attempt + 1))
    raise RuntimeError("unreachable")


def to_text(page: str) -> str:
    """The page's <main> element as text, the way the snapshot in research/raw was made."""
    m = re.search(r"(?is)<main\b[^>]*>(.*)</main>", page)
    s = m.group(1) if m else page
    # the site sidebar (latest update, staff box); infoboxes are <aside class="infobox"> and stay
    s = re.sub(r'(?is)<aside\b[^>]*class="[^"]*\bhome-side\b[^"]*"[^>]*>.*?</aside>', " ", s)
    s = re.sub(r"(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", s)
    s = re.sub(r"(?i)<br\s*/?>", "\n", s)
    s = re.sub(r"(?i)</(p|div|h[1-6]|li|tr|section|article|table|ul|ol|summary|details)>", "\n", s)
    s = re.sub(r"(?i)<(td|th)[^>]*>", " | ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n\s*\n+", "\n", s)
    return s.strip() + "\n"


def sitemap_pages() -> list[str]:
    xml = fetch(SITE + "/sitemap.xml")
    pages = []
    for loc in re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml):
        if not loc.startswith(SITE + "/") and loc != SITE:
            continue
        path = loc[len(SITE):] or "/"
        if SAFE_PATH.match(path) and not path.startswith(SKIP_PREFIXES):
            pages.append(path)
    return pages


def main() -> int:
    ap = argparse.ArgumentParser(description="Fetch the wiki again and compare it with research/raw.")
    ap.add_argument("--diff", action="store_true", help="print a line diff of every changed page")
    ap.add_argument("--out", help="folder to keep the fresh snapshot in")
    ap.add_argument("--update", action="store_true", help="replace the snapshot in research/raw")
    ap.add_argument("--delay", type=float, default=1.0, help="seconds between requests (default 1)")
    args = ap.parse_args()

    known = sorted(f.name for f in SNAPSHOT.glob("*.txt"))
    pages = {file_to_page(f) for f in known}
    try:
        listed = sitemap_pages()
    except Exception as e:  # noqa: BLE001  report and go on with the known pages
        print(f"warning: could not read the sitemap ({e}); checking the known pages only", file=sys.stderr)
        listed = []
    new_pages = sorted(set(listed) - pages)
    out = Path(args.out) if args.out else Path(tempfile.mkdtemp(prefix="wiki-snapshot-"))
    out.mkdir(parents=True, exist_ok=True)

    changed, added, gone, failed = [], [], [], []
    for i, path in enumerate(sorted(pages) + new_pages):
        name = page_to_file(path)
        if i:
            time.sleep(args.delay)
        try:
            text = to_text(fetch(SITE + path))
        except urllib.error.HTTPError as e:
            (gone if e.code == 404 else failed).append(name)
            print(f"{'gone' if e.code == 404 else 'FAILED':8} {name}  (HTTP {e.code})")
            continue
        except Exception as e:  # noqa: BLE001
            failed.append(name)
            print(f"FAILED   {name}  ({e})")
            continue
        (out / name).write_text(text, encoding="utf-8")
        old_file = SNAPSHOT / name
        if not old_file.exists():
            added.append(name)
            print(f"NEW      {name}  ({SITE + path})")
            continue
        old = old_file.read_text(encoding="utf-8")
        if old != text:
            changed.append(name)
            d = list(difflib.unified_diff(old.splitlines(), text.splitlines(), lineterm="", n=0))
            plus = sum(1 for l in d if l.startswith("+") and not l.startswith("+++"))
            minus = sum(1 for l in d if l.startswith("-") and not l.startswith("---"))
            print(f"changed  {name}  (+{plus} -{minus} lines)  {SITE + path}")
            if args.diff:
                for l in d[2:]:
                    print("    " + l)

    print(f"\n{len(pages) + len(new_pages)} pages: {len(changed)} changed, {len(added)} new, "
          f"{len(gone)} gone, {len(failed)} failed. Fresh snapshot: {out}")
    if args.update and not failed:
        for name in changed + added:
            (SNAPSHOT / name).write_text((out / name).read_text(encoding="utf-8"), encoding="utf-8")
        print(f"Updated {len(changed) + len(added)} files in {SNAPSHOT.relative_to(ROOT)}. "
              "Set the capture date in its README.md; pages listed as gone were left in place.")
    elif args.update:
        print("Not updating research/raw: some pages could not be fetched.", file=sys.stderr)
    if failed:
        return 2
    return 1 if changed or added or gone else 0


if __name__ == "__main__":
    sys.exit(main())
