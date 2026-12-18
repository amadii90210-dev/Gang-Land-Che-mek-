#!/usr/bin/env python3
"""Validate the committed static production artifact used by GitHub Pages."""

from hashlib import md5
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
INDEX = DIST / "index.html"
NOT_FOUND = DIST / "404.html"
SW = DIST / "sw.js"
LAYOUT_FIX = DIST / "assets" / "chelmek-layout-fix.css"


class AssetParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.references: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        candidates = ("src",) if tag == "script" else ("href",) if tag == "link" else ()
        for key in candidates:
            value = attributes.get(key)
            if value:
                self.references.append(value)


def require_precache_revision(path: str, artifact: Path) -> None:
    pattern = re.compile(
        r'\{\s*"url":\s*"' + re.escape(path) + r'",\s*"revision":\s*"([a-f0-9]{32})"\s*\}'
    )
    match = pattern.search(SW.read_text(encoding="utf-8"))
    if not match:
        raise SystemExit(f"ERROR: dist/sw.js does not precache {path} with an MD5 revision.")
    actual = md5(artifact.read_bytes()).hexdigest()
    if match.group(1) != actual:
        raise SystemExit(
            f"ERROR: stale service-worker revision for {path}: {match.group(1)} != {actual}."
        )


def main() -> None:
    if not INDEX.is_file() or INDEX.stat().st_size == 0:
        raise SystemExit("ERROR: dist/index.html is missing or empty; refusing to publish a different game.")

    html = INDEX.read_text(encoding="utf-8")
    parser = AssetParser()
    parser.feed(html)

    missing: list[str] = []
    for reference in parser.references:
        parsed = urlsplit(reference)
        if parsed.scheme or parsed.netloc or not parsed.path:
            continue
        relative = unquote(parsed.path).lstrip("/")
        target = (DIST / relative).resolve()
        if not target.is_relative_to(DIST.resolve()):
            missing.append(reference)
        elif not target.is_file():
            missing.append(reference)

    if missing:
        raise SystemExit("ERROR: dist/index.html references missing/unsafe files:\n  " + "\n  ".join(missing))

    if not list((DIST / "assets").glob("index-*.js")):
        raise SystemExit("ERROR: no Vite application entry bundle found under dist/assets/.")
    if not list((DIST / "assets").glob("index-*.css")):
        raise SystemExit("ERROR: no application stylesheet found under dist/assets/.")
    if not LAYOUT_FIX.is_file() or not any(
        urlsplit(reference).path.removeprefix("./").lstrip("/") == "assets/chelmek-layout-fix.css"
        for reference in parser.references
    ):
        raise SystemExit("ERROR: the documented layout hotfix is missing or not linked from index.html.")
    if not SW.is_file():
        raise SystemExit("ERROR: dist/sw.js is missing.")
    require_precache_revision("index.html", INDEX)
    require_precache_revision("assets/chelmek-layout-fix.css", LAYOUT_FIX)

    if not (DIST / ".nojekyll").is_file():
        raise SystemExit("ERROR: dist/.nojekyll is missing.")
    if not NOT_FOUND.is_file():
        raise SystemExit("ERROR: dist/404.html is missing.")
    if NOT_FOUND.read_bytes() != INDEX.read_bytes():
        raise SystemExit("ERROR: dist/404.html must mirror the final index.html for Pages fallback.")

    print(f"OK: validated {len(parser.references)} HTML references in {INDEX.relative_to(ROOT)}")
    print("OK: Vite bundles, layout hotfix, Workbox revisions, .nojekyll and 404.html are consistent")


if __name__ == "__main__":
    main()
