#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Luminso AI Media Prompt Generator — Python version
--------------------------------------------------
Ta wersja zastępuje stary generator 7 promptów.
Czyta główny plik luminso.config.jsonc i buduje pełny zestaw promptów:
logo, favicon/OG, hero variants, o mnie/o firmie, usługi, galeria,
tła, CTA, kontakt, współpraca/partnerzy i social preview.
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any, Dict, List


def strip_jsonc(text: str) -> str:
    out = []
    i = 0
    in_string = False
    quote = ""
    escaped = False
    while i < len(text):
        ch = text[i]
        nxt = text[i + 1] if i + 1 < len(text) else ""
        if in_string:
            out.append(ch)
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == quote:
                in_string = False
            i += 1
            continue
        if ch in ('"', "'"):
            in_string = True
            quote = ch
            out.append(ch)
            i += 1
            continue
        if ch == "/" and nxt == "/":
            while i < len(text) and text[i] != "\n":
                i += 1
            out.append("\n")
            continue
        if ch == "/" and nxt == "*":
            i += 2
            while i + 1 < len(text) and not (text[i] == "*" and text[i + 1] == "/"):
                i += 1
            i += 2
            continue
        out.append(ch)
        i += 1
    cleaned = "".join(out)
    cleaned = re.sub(r",\s*([}\]])", r"\1", cleaned)
    return cleaned


def load_config(path: Path) -> Dict[str, Any]:
    return json.loads(strip_jsonc(path.read_text(encoding="utf-8")))


def slugify(value: str) -> str:
    repl = str(value or "").lower()
    repl = repl.replace("ą", "a").replace("ć", "c").replace("ę", "e").replace("ł", "l")
    repl = repl.replace("ń", "n").replace("ó", "o").replace("ś", "s").replace("ż", "z").replace("ź", "z")
    repl = re.sub(r"[^a-z0-9]+", "-", repl).strip("-")
    return repl or "luminso"


def get_enabled(cfg: Dict[str, Any], key: str, default: bool = True) -> bool:
    enabled = ((cfg.get("sections") or {}).get("enabled") or {})
    return bool(enabled.get(key, default))


def first(*values: Any, default: str = "") -> str:
    for v in values:
        if v not in (None, "", []):
            return str(v)
    return default


def brand_data(cfg: Dict[str, Any]) -> Dict[str, str]:
    business = cfg.get("business") or cfg.get("company") or {}
    theme = cfg.get("theme") or cfg.get("brand") or {}
    preset = cfg.get("preset") or {}
    return {
        "name": first(business.get("name"), default="firma"),
        "type": first(business.get("type"), business.get("branch"), default="lokalna firma"),
        "city": first(business.get("city"), default=""),
        "primary": first(theme.get("primary"), default="#0ea5e9"),
        "secondary": first(theme.get("secondary"), default="#e0f2fe"),
        "accent": first(theme.get("accent"), default="#14b8a6"),
        "style": first(preset.get("name"), cfg.get("siteStyle"), default="nowoczesny jasny styl"),
        "style_desc": first(preset.get("description"), default=""),
    }


def make_prompt(brand: Dict[str, str], title: str, target: str, kind: str, aspect: str, goal: str, extra: str = "") -> Dict[str, str]:
    is_logo = kind in {"logo", "favicon", "partner-logo"}
    base_rules = [
        f"Firma: {brand['name']}",
        f"Branża: {brand['type']}",
        f"Lokalizacja: {brand['city']}",
        f"Kolory marki: primary {brand['primary']}, secondary {brand['secondary']}, accent {brand['accent']}",
        f"Styl strony: {brand['style']} {brand['style_desc']}",
    ]
    if is_logo:
        rules = [
            "projekt logo / znaku marki, czysty, profesjonalny, czytelny w małym rozmiarze",
            "bez mockupu na ścianie, bez zdjęcia, bez efektów 3D, bez watermarku",
            "logo na prostym tle, najlepiej wariant wektorowy / flat / SVG style",
        ]
    else:
        rules = [
            "fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa",
            "bez napisów, bez logo, bez watermarków, bez tekstu na grafice",
            "bez CGI, bez 3D, bez sztucznego renderu, bez przesadnego luksusu",
            "naturalni ludzie tylko wtedy, gdy pasuje do branży; bez plastikowych poz i przesadnego retuszu",
        ]
    text = "\n".join([
        f"Wygeneruj asset dla strony internetowej firmy {brand['name']}.",
        *base_rules,
        f"Typ assetu: {kind}.",
        f"Docelowy plik: {target}.",
        f"Kadr / format: {aspect}.",
        f"Cel: {goal}.",
        f"Zasady: {'; '.join(rules)}.",
        extra,
    ]).strip()
    return {"title": title, "target": target, "type": kind, "prompt": text}


def build_prompts(cfg: Dict[str, Any]) -> List[Dict[str, str]]:
    brand = brand_data(cfg)
    media = cfg.get("media") or {}
    prompts: List[Dict[str, str]] = []

    # Branding — always required
    branding = [
        ("Logo główne — light", "/media/brand/logo-light.svg", "logo", "transparentne tło, poziomy znak logo", "jasny wariant logo do ciemniejszych teł"),
        ("Logo główne — dark", "/media/brand/logo-dark.svg", "logo", "transparentne tło, poziomy znak logo", "ciemny wariant logo do jasnego headera"),
        ("Logo symbol", "/media/brand/logo-symbol.svg", "logo", "kwadratowy znak, bez długiego tekstu", "sam sygnet / symbol marki"),
        ("Favicon", "/media/brand/favicon.png", "favicon", "kwadrat 1:1, prosty czytelny symbol", "ikona przeglądarki i aplikacji"),
        ("OG image", "/media/og-image.jpg", "social", "1200x630, szeroki kadr social preview", "grafika do udostępniania strony w social media"),
    ]
    for b in branding:
        prompts.append(make_prompt(brand, *b))

    # Many hero variants — not just one image
    hero_variants = [
        ("split-classic", "klasyczny hero: tekst po jednej stronie, zdjęcie po drugiej"),
        ("floating-cards", "hero z miejscem na pływające karty, badge i liczby"),
        ("full-background-cinematic", "pełnoekranowe tło hero z miejscem pod overlay i tekst"),
        ("editorial-asymmetric", "asymetryczny kadr premium, dużo negative space"),
        ("bento-grid", "hero pod układ bento z kilkoma kartami zdjęciowymi"),
        ("trust-first", "hero nastawiony na zaufanie: miejsce na opinie, oceny i liczby"),
        ("local-business", "lokalny charakter miejsca, przyjazny i wiarygodny"),
        ("layered-blur", "miękkie tło z przestrzenią pod glass cards"),
        ("ultra-minimal", "minimalistyczny, jasny, bardzo czysty kadr"),
        ("storytelling", "większy emocjonalny kadr opowiadający historię firmy"),
        ("offer-first", "kompozycja pod mocne CTA i ofertę"),
        ("grid-collage", "kilka naturalnych ujęć do kolażu hero"),
        ("human-centered", "naturalna osoba/ekspert jako centralny element zaufania"),
        ("ambient-background", "bardzo subtelne tło bez dominującego obiektu"),
        ("metrics-hero", "miejsce na statystyki i liczby w pierwszym ekranie"),
    ]
    if get_enabled(cfg, "hero", True):
        for variant, desc in hero_variants:
            prompts.append(make_prompt(brand, f"Hero desktop — {variant}", f"/media/hero/{variant}-desktop.webp", "hero", "16:9 albo 16:10, desktop, dużo miejsca na tekst", desc, "Nie centruj obiektu; zostaw spokojną przestrzeń pod nagłówek i CTA."))
            prompts.append(make_prompt(brand, f"Hero mobile — {variant}", f"/media/hero/{variant}-mobile.webp", "hero", "pionowy/mobile 4:5 lub 3:4", desc, "Kadr musi działać na telefonie, bez ucinania najważniejszego elementu."))

    # About / O mnie / O firmie page
    about_targets = [
        ("O mnie / O firmie — hero strony", "/media/about/about-page-hero.webp", "about", "16:9 albo 16:10", "główna grafika na podstronę O mnie / O firmie"),
        ("O mnie / O firmie — portret / ekspert", "/media/about/about-person.webp", "about", "4:5 albo 3:4", "naturalny portret właściciela/eksperta lub osoby reprezentującej firmę"),
        ("O mnie / O firmie — wnętrze", "/media/about/about-interior.webp", "about", "4:3", "wiarygodne zdjęcie miejsca pracy lub wnętrza firmy"),
        ("O mnie / O firmie — detal pracy", "/media/about/about-detail.webp", "about", "4:3 lub 3:2", "detal branżowy, narzędzia, ręce przy pracy, spokojny reportaż"),
    ]
    for item in about_targets:
        prompts.append(make_prompt(brand, *item))

    # Services
    if get_enabled(cfg, "services", True):
        service_count = max(6, len(cfg.get("services") or []))
        prompts.append(make_prompt(brand, "Usługi — cover sekcji", "/media/services/services-cover.webp", "service", "16:9", "uniwersalny cover sekcji usług"))
        for i in range(1, service_count + 1):
            prompts.append(make_prompt(brand, f"Usługa — zdjęcie {i}", f"/media/services/service-{i}.webp", "service", "4:3", f"zdjęcie do karty usługi numer {i}"))

    # Gallery
    if get_enabled(cfg, "gallery", True):
        gallery = media.get("gallery") if isinstance(media.get("gallery"), list) else []
        count = max(8, len(gallery))
        for i in range(1, count + 1):
            target = gallery[i - 1] if i - 1 < len(gallery) else f"/media/gallery/gallery-{i}.webp"
            prompts.append(make_prompt(brand, f"Galeria — zdjęcie {i}", target, "gallery", "4:3, naturalny kadr galerii", f"spójne zdjęcie do galerii, ujęcie numer {i}"))

    # Backgrounds / CTA / Contact
    bg_items = [
        ("Tło sekcji soft", "/media/backgrounds/section-bg-soft.webp", "background", "21:9 lub 16:9, mało kontrastowe", "subtelne tło sekcji"),
        ("Tło CTA", "/media/backgrounds/cta-bg.webp", "background", "16:9, miejsce na tekst i przycisk", "tło sekcji wezwania do działania"),
        ("Tło gradient/photo blur", "/media/backgrounds/photo-blur-bg.webp", "background", "21:9, miękkie rozmycie", "dekoracyjne tło pod karty i sekcje"),
        ("Kontakt — lokalizacja/recepcja", "/media/contact/contact.webp", "contact", "4:3 lub 16:9", "zdjęcie do sekcji kontaktowej"),
        ("Kontakt — detal", "/media/contact/contact-detail.webp", "contact", "4:3", "detal miejsca, wejścia, recepcji albo lokalności"),
    ]
    for item in bg_items:
        prompts.append(make_prompt(brand, *item))

    # Collaboration / partners carousel
    if get_enabled(cfg, "collaboration", True) or get_enabled(cfg, "partners", True):
        prompts.append(make_prompt(brand, "Współpraca — tło karuzeli", "/media/collaboration/collaboration-bg.webp", "background", "21:9, subtelne tło", "tło dla sekcji współpraca / partnerzy / zaufali nam"))
        for i in range(1, 9):
            prompts.append(make_prompt(brand, f"Partner logo {i}", f"/media/partners/partner-{i}.svg", "partner-logo", "poziome logo SVG, transparentne tło", f"neutralne przykładowe logo partnera numer {i}; nie używaj prawdziwych marek"))
        for i in range(1, 5):
            prompts.append(make_prompt(brand, f"Współpraca — karta {i}", f"/media/collaboration/card-{i}.webp", "collaboration", "4:3", f"grafika do karty współpracy/case study numer {i}"))

    # Social / decorative
    for item in [
        ("Social post preview", "/media/social/social-preview.webp", "social", "1080x1080", "grafika zapowiedzi strony do social media"),
        ("Social story preview", "/media/social/story-preview.webp", "social", "1080x1920", "pionowa grafika do relacji"),
        ("Dekoracja abstrakcyjna", "/media/decor/decor-1.svg", "logo", "wektorowa dekoracja SVG", "delikatny kształt dekoracyjny zgodny z marką"),
        ("Dekoracja pattern", "/media/decor/pattern.svg", "logo", "powtarzalny pattern SVG", "subtelny wzór tła zgodny z marką"),
    ]:
        prompts.append(make_prompt(brand, *item))

    return prompts


def save_markdown(prompts: List[Dict[str, str]], cfg: Dict[str, Any], output: Path) -> None:
    brand = brand_data(cfg)
    parts = [
        f"# Luminso — prompty grafik AI dla {brand['name']}",
        "",
        f"Wygenerowano promptów: **{len(prompts)}**",
        "",
        "## Instrukcja",
        "",
        "1. Generuj grafiki zgodnie z polem `Docelowy plik`.",
        "2. Pliki zapisuj dokładnie pod wskazaną ścieżką w folderze `public`.",
        "3. Logo i favicon najlepiej generować jako proste SVG/PNG, zdjęcia jako WEBP.",
        "",
    ]
    current_type = None
    for idx, p in enumerate(prompts, 1):
        if p["type"] != current_type:
            current_type = p["type"]
            parts.append(f"\n## {current_type.upper()}\n")
        parts.extend([
            f"### {idx}. {p['title']}",
            "",
            f"- Docelowy plik: `{p['target']}`",
            "",
            "```text",
            p["prompt"],
            "```",
            "",
        ])
    output.write_text("\n".join(parts), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Luminso full media prompt generator — Python version")
    parser.add_argument("-c", "--config", default="luminso.config.jsonc", help="Ścieżka do głównego configu JSONC")
    parser.add_argument("-o", "--output", default="generated/image-prompts.md", help="Plik wynikowy Markdown")
    parser.add_argument("--json", default="generated/image-prompts.json", help="Plik wynikowy JSON")
    args = parser.parse_args()

    config_path = Path(args.config)
    if not config_path.exists():
        fallback = Path("luminso.config.jsonc")
        raise SystemExit(f"Brak configu: {config_path}. Uruchom z głównego katalogu projektu albo podaj -c luminso.config.jsonc")

    cfg = load_config(config_path)
    prompts = build_prompts(cfg)

    out = Path(args.output)
    out.parent.mkdir(parents=True, exist_ok=True)
    save_markdown(prompts, cfg, out)

    json_out = Path(args.json)
    if args.json:
        json_out.parent.mkdir(parents=True, exist_ok=True)
        json_out.write_text(json.dumps({"count": len(prompts), "prompts": prompts}, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"OK: zapisano {len(prompts)} promptów do: {out}")
    if args.json:
        print(f"OK: zapisano JSON do: {json_out}")


if __name__ == "__main__":
    main()
