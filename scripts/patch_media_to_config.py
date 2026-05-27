from __future__ import annotations

import re
from pathlib import Path

ROOT = Path.cwd()
CONFIG_CANDIDATES = [
    ROOT / "luminso.config.jsonc",
    ROOT / "luminso.config.with-descriptions.jsonc",
    ROOT / "src" / "config" / "luminso.config.jsonc",
]

MEDIA_REPLACEMENTS = {
    "/media/hero.svg": "/media/hero.webp",
    "/media/about.svg": "/media/about.webp",
    "/media/pricing.svg": "/media/pricing.webp",
    "/media/contact.svg": "/media/contact.webp",
    "/media/before.svg": "/media/before.webp",
    "/media/after.svg": "/media/after.webp",
    "/media/gallery-1.svg": "/media/gallery-1.webp",
    "/media/gallery-2.svg": "/media/gallery-2.webp",
    "/media/gallery-3.svg": "/media/gallery-3.webp",
}

# Celowo nie zmieniamy logo/partnerów/social na webp, bo to zwykle są ikony/logo i SVG/PNG są OK.

def patch_file(path: Path) -> int:
    text = path.read_text(encoding="utf-8")
    original = text
    for old, new in MEDIA_REPLACEMENTS.items():
        text = text.replace(old, new)
    if text != original:
        backup = path.with_suffix(path.suffix + ".bak")
        if not backup.exists():
            backup.write_text(original, encoding="utf-8")
        path.write_text(text, encoding="utf-8")
        return 1
    return 0


def patch_configs() -> None:
    changed = 0
    for path in CONFIG_CANDIDATES:
        if path.exists():
            changed += patch_file(path)
            print(f"OK config: {path}")
    if changed == 0:
        print("Nie znaleziono configu albo nie było już starych ścieżek .svg do podmiany.")


def scan_hardcoded_svg() -> None:
    print("\nSkanuję twarde odwołania do /media/*.svg w src...")
    src = ROOT / "src"
    if not src.exists():
        print("Brak folderu src — pomijam skan komponentów.")
        return
    pattern = re.compile(r"/media/[A-Za-z0-9_./-]+\.svg")
    found = []
    for p in src.rglob("*.tsx"):
        text = p.read_text(encoding="utf-8", errors="ignore")
        matches = sorted(set(pattern.findall(text)))
        if matches:
            found.append((p, matches))
    if not found:
        print("OK: nie znaleziono twardych /media/*.svg w komponentach TSX.")
        return
    print("Znaleziono miejsca do ręcznej poprawki na config.media.*:")
    for p, matches in found:
        print(f"- {p}: {', '.join(matches)}")


if __name__ == "__main__":
    patch_configs()
    scan_hardcoded_svg()
