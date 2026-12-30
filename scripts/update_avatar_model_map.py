#!/usr/bin/env python3
"""Update the preserved production bundle's avatar GLB map safely.

The repository contains a Vite production artifact rather than recovered source code.
This patcher is intentionally guarded: it fails when the known bundle shape changes,
so a future build cannot be silently modified incorrectly.
"""

from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
INDEX = DIST / "assets" / "index-DoAJ5-YJ.js"
SERVICE_WORKER = DIST / "sw.js"

AVATAR_FILES = {
    "assets/models/dress-cox-animated.glb": DIST / "assets/models/dress-cox-animated.glb",
    "assets/models/wariacik-rigged.glb": DIST / "assets/models/wariacik-rigged.glb",
}


def replace_once(text: str, old: str, new: str, label: str) -> tuple[str, bool]:
    count = text.count(old)
    if count == 1:
        return text.replace(old, new, 1), True
    if count == 0 and new in text:
        return text, False
    raise SystemExit(f"ERROR: expected one {label} snippet; found {count}.")


def update_revision(sw_text: str, url: str, artifact: Path) -> str:
    digest = hashlib.md5(artifact.read_bytes()).hexdigest()
    pattern = re.compile(
        r'("url"\s*:\s*"' + re.escape(url) + r'",\s*"revision"\s*:\s*)(?:null|"[a-f0-9]{32}")'
    )
    replacement = lambda match: match.group(1) + json.dumps(digest)
    updated, count = pattern.subn(replacement, sw_text)
    if count == 1:
        return updated
    if count > 1:
        raise SystemExit(f"ERROR: duplicate Workbox entries for {url}.")
    return add_precache_entry(sw_text, url, digest)


def add_precache_entry(sw_text: str, url: str, digest: str) -> str:
    marker = "workbox.precacheAndRoute(["
    if sw_text.count(marker) != 1:
        raise SystemExit("ERROR: cannot locate the unique Workbox precache manifest.")
    entry = json.dumps({"url": url, "revision": digest}, separators=(",", ":")) + ","
    return sw_text.replace(marker, marker + entry, 1)


def main() -> None:
    for url, path in AVATAR_FILES.items():
        if not path.is_file():
            raise SystemExit(f"ERROR: required avatar asset is missing: {path}")

    text = INDEX.read_text(encoding="utf-8")
    changes = 0

    text, changed = replace_once(
        text,
        "var Ze={neo:G(`assets/models/Neo.glb`),wonderwoman:G(`assets/models/Wonder_Woman.glb`)}",
        "var Ze={neo:G(`assets/models/Neo.glb`),wonderwoman:G(`assets/models/Wonder_Woman.glb`),drescox:G(`assets/models/dress-cox-animated.glb`),kaptur:G(`assets/models/wariacik-rigged.glb`)}",
        "avatar GLB map",
    )
    changes += int(changed)

    text, changed = replace_once(
        text,
        "function ct(e,t){let n=et.get(e);",
        "function ct(e,t){if(typeof e!=`string`||!e)return t&&it(t,`error`),Promise.resolve(null);let n=et.get(e);",
        "missing-model-path guard",
    )
    changes += int(changed)

    for old, new, label in (
        (
            "modelPath:`assets/dress-cox-avatar.png`",
            "modelPath:`assets/models/dress-cox-animated.glb`",
            "Dress Cox modelPath",
        ),
        (
            "modelPath:`assets/kaptur-avatar.png`",
            "modelPath:`assets/models/wariacik-rigged.glb`",
            "Wariacik modelPath",
        ),
    ):
        text, changed = replace_once(text, old, new, label)
        changes += int(changed)

    INDEX.write_text(text, encoding="utf-8")

    sw = SERVICE_WORKER.read_text(encoding="utf-8")
    sw = update_revision(sw, "assets/index-DoAJ5-YJ.js", INDEX)
    for url, path in AVATAR_FILES.items():
        sw = update_revision(sw, url, path)
    SERVICE_WORKER.write_text(sw, encoding="utf-8")

    print(f"Avatar bundle updates applied: {changes} (0 means already present).")
    print("Updated Workbox revisions for the main bundle and avatar GLBs.")


if __name__ == "__main__":
    main()
