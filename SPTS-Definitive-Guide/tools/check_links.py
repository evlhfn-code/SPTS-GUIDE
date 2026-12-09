#!/usr/bin/env python3
"""Check every relative link and #anchor in the guide's Markdown files.

Usage:  python3 tools/check_links.py [--all]

Without --all, research/raw/ (verbatim source snapshots) is skipped.

Anchors are computed the way GitHub renders headings (github-slugger):
lower-case the heading's plain text, drop every character that is not a
letter, number, mark, connector punctuation, space or hyphen, turn spaces into
hyphens, and add -1, -2 ... to repeated slugs.  Explicit <a id="..."> and
<a name="..."> anchors are also accepted.

Exit status is 1 if any link is broken, so the script can be used in CI.
"""
from __future__ import annotations

import os
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINK_RE = re.compile(r"(?<!\\)!?\[(?:[^\[\]]|\[[^\[\]]*\])*\]\(\s*<?([^)\s>]+)>?(?:\s+\"[^\"]*\")?\s*\)")
HEADING_RE = re.compile(r"^(#{1,6})\s+(.*?)\s*#*\s*$")
ANCHOR_RE = re.compile(r"<a\s+(?:id|name)=\"([^\"]+)\"", re.I)
FENCE_RE = re.compile(r"^\s*(```|~~~)")


def plain_text(md: str) -> str:
    """Reduce inline Markdown in a heading to the text GitHub slugs."""
    s = re.sub(r"!\[([^\]]*)\]\([^)]*\)", r"\1", md)          # images
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)            # links
    s = re.sub(r"<[^>]+>", "", s)                             # inline html
    s = s.replace("`", "")
    s = re.sub(r"(\*\*|__)(.*?)\1", r"\2", s)                 # bold
    s = re.sub(r"(?<![\w*])([*_])(?!\s)(.*?)(?<!\s)\1(?![\w*])", r"\2", s)  # italics
    s = s.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
    return s


def slugify(text: str) -> str:
    out = []
    for ch in plain_text(text).lower():
        cat = unicodedata.category(ch)
        if ch in " -" or cat[0] in "LNM" or cat == "Pc":
            out.append(ch)
    return "".join(out).replace(" ", "-")


class Slugger:
    """GitHub's de-duplication of heading anchors (github-slugger): the second
    "Sources" becomes "sources-1", skipping any slug that is already taken."""

    def __init__(self) -> None:
        self.occurrences: dict[str, int] = {}

    def slug(self, heading: str) -> str:
        original = result = slugify(heading)
        while result in self.occurrences:
            self.occurrences[original] += 1
            result = f"{original}-{self.occurrences[original]}"
        self.occurrences[result] = 0
        return result


def anchors_of(path: Path) -> set[str]:
    slugger = Slugger()
    result: set[str] = set()
    in_fence = False
    for line in path.read_text(encoding="utf-8").splitlines():
        if FENCE_RE.match(line):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        for a in ANCHOR_RE.findall(line):
            result.add(a)
        m = HEADING_RE.match(line)
        if m:
            result.add(slugger.slug(m.group(2)))
    return result


def links_of(path: Path):
    in_fence = False
    for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if FENCE_RE.match(line):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        # ignore inline code spans
        line = re.sub(r"`[^`]*`", "", line)
        for target in LINK_RE.findall(line):
            yield lineno, target


def main() -> int:
    include_raw = "--all" in sys.argv
    files = sorted(p for p in ROOT.rglob("*.md")
                   if include_raw or "research/raw" not in p.as_posix())
    cache: dict[Path, set[str]] = {}
    broken = 0
    checked = 0
    for f in files:
        for lineno, target in links_of(f):
            if re.match(r"^[a-z][a-z0-9+.-]*:", target, re.I):   # http:, mailto:, ...
                continue
            checked += 1
            path_part, _, frag = target.partition("#")
            dest = (f.parent / path_part).resolve() if path_part else f
            rel = os.path.relpath(f, ROOT)
            if not dest.exists():
                print(f"{rel}:{lineno}: missing file -> {target}")
                broken += 1
                continue
            if frag and dest.suffix == ".md":
                if dest not in cache:
                    cache[dest] = anchors_of(dest)
                if frag not in cache[dest]:
                    print(f"{rel}:{lineno}: missing anchor -> {target}")
                    broken += 1
    print(f"\n{checked} relative links checked in {len(files)} files; {broken} broken.")
    return 1 if broken else 0


if __name__ == "__main__":
    sys.exit(main())
