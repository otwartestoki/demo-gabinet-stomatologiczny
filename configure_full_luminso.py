#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Luminso full configurator
- reads luminso.config.jsonc / luminso.config.json
- supports comments in JSONC files
- copies images/logos/backgrounds into public/
- generates src/config/site.ts, src/data/content.ts, src/config/media.ts,
  src/config/sections.ts and src/config/template.ts

Run from project root:
  py configure_full_luminso.py
  py configure_full_luminso.py luminso.config.jsonc
  py configure_full_luminso.py --watch
"""
from __future__ import annotations

import json
import re
import shutil
import sys
import time
from pathlib import Path
from typing import Any, Dict, List

ROOT = Path.cwd()
WATCH_MODE = "--watch" in sys.argv
CONFIG_ARG = next((arg for arg in sys.argv[1:] if not arg.startswith("--")), None)

def default_config_path() -> Path:
    for name in ["luminso.config.jsonc", "luminso.config.with-descriptions.jsonc", "luminso.config.json"]:
        candidate = ROOT / name
        if candidate.exists():
            return candidate
    return ROOT / "luminso.config.jsonc"

CONFIG_PATH = Path(CONFIG_ARG) if CONFIG_ARG else default_config_path()

SECTION_TYPES = [
    "hero", "partners", "stats", "services", "about", "process", "beforeAfter",
    "gallery", "blog", "reviews", "faq", "cta", "map", "contact"
]
PAGE_TYPES = ["about", "services", "pricing", "gallery", "blog", "faq", "contact"]
DEFAULT_PAGE_META = {
    "about": ("/o-mnie", "O mnie"),
    "services": ("/uslugi", "Usługi"),
    "pricing": ("/cennik", "Cennik"),
    "gallery": ("/galeria", "Galeria"),
    "blog": ("/blog", "Blog"),
    "faq": ("/faq", "FAQ"),
    "contact": ("/kontakt", "Kontakt"),
}


def fail(msg: str) -> None:
    print(f"ERROR: {msg}")
    sys.exit(1)


def strip_jsonc(text: str) -> str:
    """Remove // and /* */ comments and trailing commas from JSONC text."""
    out: list[str] = []
    i = 0
    in_string = False
    escape = False
    while i < len(text):
        ch = text[i]
        nxt = text[i + 1] if i + 1 < len(text) else ""
        if in_string:
            out.append(ch)
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                in_string = False
            i += 1
            continue
        if ch == '"':
            in_string = True
            out.append(ch)
            i += 1
            continue
        if ch == "/" and nxt == "/":
            i += 2
            while i < len(text) and text[i] not in "\r\n":
                i += 1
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


def read_json(path: Path) -> Dict[str, Any]:
    if not path.exists():
        fail(f"Nie znaleziono pliku konfiguracji: {path}")
    try:
        raw = path.read_text(encoding="utf-8")
        return json.loads(strip_jsonc(raw) if path.suffix.lower() == ".jsonc" else raw)
    except json.JSONDecodeError as exc:
        fail(f"Błąd JSON/JSONC w {path}: {exc}")


def slugify(value: str) -> str:
    value = value.lower().strip()
    repl = {
        "ą": "a", "ć": "c", "ę": "e", "ł": "l", "ń": "n", "ó": "o", "ś": "s", "ż": "z", "ź": "z",
        "ä": "a", "ö": "o", "ü": "u", "ß": "ss",
    }
    for a, b in repl.items():
        value = value.replace(a, b)
    value = re.sub(r"[^a-z0-9]+", "-", value).strip("-")
    return value or "item"


def ts(value: Any) -> str:
    """JSON -> TS literal."""
    return json.dumps(value, ensure_ascii=False, indent=2)


def ensure_dir(path: Path) -> None:
    path.mkdir(parents=True, exist_ok=True)


def copy_asset(source: str | None, public_subdir: str, fallback: str) -> str:
    """Copy local asset to public_subdir and return public URL. Allows already-public URLs/paths."""
    if not source:
        return fallback
    if source.startswith("http://") or source.startswith("https://") or source.startswith("/"):
        return source

    src = (CONFIG_PATH.parent / source).resolve()
    if not src.exists():
        print(f"WARN: Nie znaleziono assetu: {source}; używam fallbacku {fallback}")
        return fallback

    dest_dir = ROOT / "public" / public_subdir
    ensure_dir(dest_dir)
    safe_name = slugify(src.stem) + src.suffix.lower()
    dest = dest_dir / safe_name
    shutil.copy2(src, dest)
    return f"/{public_subdir}/{safe_name}".replace("//", "/")


def normalize_sections(cfg: Dict[str, Any]) -> List[Dict[str, Any]]:
    raw = cfg.get("sections", {})
    order = raw.get("order", SECTION_TYPES)
    enabled = raw.get("enabled", {})
    result = []
    seen = set()
    for sec in order:
        if sec not in SECTION_TYPES or sec in seen:
            continue
        seen.add(sec)
        result.append({"type": sec, "enabled": bool(enabled.get(sec, True)), "navLabel": {"hero":"Start","partners":"Partnerzy","stats":"Liczby","services":"Oferta","about":"O mnie","process":"Proces","beforeAfter":"Przed/po","gallery":"Galeria","reviews":"Opinie","faq":"FAQ","cta":"CTA","map":"Mapa","contact":"Kontakt"}.get(sec, sec), "anchor": "before-after" if sec == "beforeAfter" else sec})
    for sec in SECTION_TYPES:
        if sec not in seen:
            result.append({"type": sec, "enabled": bool(enabled.get(sec, False)), "navLabel": {"hero":"Start","partners":"Partnerzy","stats":"Liczby","services":"Oferta","about":"O mnie","process":"Proces","beforeAfter":"Przed/po","gallery":"Galeria","reviews":"Opinie","faq":"FAQ","cta":"CTA","map":"Mapa","contact":"Kontakt"}.get(sec, sec), "anchor": "before-after" if sec == "beforeAfter" else sec})
    return result


def normalize_backgrounds(cfg: Dict[str, Any]) -> Dict[str, str]:
    backgrounds = cfg.get("sectionBackgrounds", {}) or cfg.get("sections", {}).get("backgrounds", {})
    out = {}
    for sec in SECTION_TYPES:
        value = backgrounds.get(sec, "bg-white")
        if isinstance(value, dict):
            # You can use {"className":"bg-white"} in config; image fields are copied separately into media.
            value = value.get("className", "bg-white")
        out[sec] = str(value)
    return out


def normalize_gallery_settings(value: Any, fallback_layout: str = "featured") -> Dict[str, Any]:
    raw = value if isinstance(value, dict) else {}
    layout = raw.get("layout", fallback_layout)
    if layout not in ["featured", "masonry", "grid", "slider"]:
        print(f"WARN: Nieznany gallery layout '{layout}', używam '{fallback_layout}'")
        layout = fallback_layout
    columns = raw.get("columns", 3)
    if columns not in [2, 3, 4]:
        columns = 3
    aspect = raw.get("aspect", "photo")
    if aspect not in ["square", "photo", "wide", "portrait"]:
        aspect = "photo"
    return {
        "layout": layout,
        "columns": columns,
        "aspect": aspect,
        "showCaptions": bool(raw.get("showCaptions", True)),
        "showCategories": bool(raw.get("showCategories", True)),
        "enableLightbox": bool(raw.get("enableLightbox", True)),
        "enableFilters": bool(raw.get("enableFilters", True)),
    }


def normalize_pages(cfg: Dict[str, Any]) -> Dict[str, Any]:
    raw = cfg.get("pages", {})
    enabled = raw.get("enabled", {}) if isinstance(raw.get("enabled"), dict) else {}
    content = raw.get("content", {}) if isinstance(raw.get("content"), dict) else {}
    pages = []
    for key in PAGE_TYPES:
        href, label = DEFAULT_PAGE_META[key]
        item = raw.get(key, {}) if isinstance(raw.get(key), dict) else {}
        pages.append({
            "type": key,
            "enabled": bool(item.get("enabled", enabled.get(key, True))),
            "href": item.get("href", href),
            "path": item.get("path", href),
            "label": item.get("label", label),
            "navLabel": item.get("navLabel", label),
        })
    return {"items": pages, "content": content}


def generate(cfg: Dict[str, Any]) -> None:
    business = cfg.get("business", {})
    brand_name = business.get("name", cfg.get("name", "Luminso Starter"))
    business_type = business.get("type", "lokalny biznes")
    city = business.get("city", "")
    logo_text = business.get("logoText") or "".join([p[0] for p in brand_name.split()[:2]]).upper()[:2]

    theme = cfg.get("theme", {})
    theme_obj = {
        "primary": theme.get("primary", "#2563eb"),
        "secondary": theme.get("secondary", "#eff6ff"),
        "accent": theme.get("accent", "#f59e0b"),
        "background": theme.get("background", "#ffffff"),
        "foreground": theme.get("foreground", "#111827"),
        "buttonStyle": theme.get("buttonStyle", "pill"),
        "buttonRadius": theme.get("buttonRadius", "pill"),
        "buttonShadow": theme.get("buttonShadow", "none"),
        "inputStyle": theme.get("inputStyle", "default"),
        "inputRadius": theme.get("inputRadius", "soft"),
        "inputShadow": theme.get("inputShadow", "none"),
    }

    media_cfg = cfg.get("media", {})
    logo_light = copy_asset(media_cfg.get("logoLight") or media_cfg.get("logo"), "media", "/media/logo-light.svg")
    logo_dark = copy_asset(media_cfg.get("logoDark") or media_cfg.get("logo"), "media", "/media/logo-dark.svg")
    hero_img = copy_asset(media_cfg.get("hero"), "media", "/media/hero.webp")
    about_img = copy_asset(media_cfg.get("about"), "media", "/media/about.webp")
    pricing_img = copy_asset(media_cfg.get("pricing"), "media", "/media/pricing.webp")
    contact_img = copy_asset(media_cfg.get("contact"), "media", "/media/contact.webp")
    before_img = copy_asset(media_cfg.get("before"), "media", "/media/before.webp")
    after_img = copy_asset(media_cfg.get("after"), "media", "/media/after.webp")

    gallery_urls = []
    for idx, item in enumerate(media_cfg.get("gallery", cfg.get("gallery", []))):
        if isinstance(item, dict):
            src = item.get("image") or item.get("src")
        else:
            src = item
        gallery_urls.append(copy_asset(src, "gallery", f"/media/gallery-{(idx % 3) + 1}.webp"))
    if not gallery_urls:
        gallery_urls = ["/media/gallery-1.webp", "/media/gallery-2.webp", "/media/gallery-3.webp"]

    gallery_items_raw = cfg.get("galleryItems", [])
    gallery_items = []
    for idx, src in enumerate(gallery_urls):
        raw_item = gallery_items_raw[idx] if idx < len(gallery_items_raw) and isinstance(gallery_items_raw[idx], dict) else {}
        gallery_items.append({
            "title": raw_item.get("title", f"Zdjęcie {idx + 1}"),
            "category": raw_item.get("category", "Galeria"),
            "description": raw_item.get("description", ""),
            "alt": raw_item.get("alt", raw_item.get("title", f"Zdjęcie {idx + 1}")),
            "image": raw_item.get("image", "photo"),
        })

    gallery_settings = normalize_gallery_settings(cfg.get("preset", {}).get("gallery"), "featured")
    gallery_page_settings = normalize_gallery_settings(cfg.get("preset", {}).get("galleryPage", cfg.get("preset", {}).get("gallery")), "masonry")

    partner_urls = []
    partners = []
    for idx, item in enumerate(cfg.get("partners", [])):
        if isinstance(item, str):
            item = {"name": f"Partner {idx+1}", "logo": item}
        logo = copy_asset(item.get("logo"), "partners", f"/partners/partner-{(idx % 4) + 1}.svg")
        partner_urls.append(logo)
        partners.append({"name": item.get("name", f"Partner {idx+1}"), "logo": logo})
    if not partners:
        partners = [{"name": f"Partner {i}", "logo": f"/partners/partner-{i}.svg"} for i in range(1, 5)]

    sections = normalize_sections(cfg)
    section_backgrounds = normalize_backgrounds(cfg)
    pages = normalize_pages(cfg)

    hero = cfg.get("hero", {})
    services_raw = cfg.get("services", [])
    services = []
    for idx, s in enumerate(services_raw):
        title = s.get("title", f"Usługa {idx+1}")
        services.append({
            "slug": s.get("slug", slugify(title)),
            "title": title,
            "short": s.get("short", s.get("shortText", f"Krótki opis: {title}.")),
            "details": s.get("details", s.get("heroLead", f"Dokładniejszy opis usługi: {title}.")),
            "price": s.get("price", "wycena indywidualna"),
            "category": s.get("category", "Oferta"),
            "duration": s.get("duration", "zależnie od zakresu"),
            "image": s.get("image", "premium"),
            "bullets": s.get("bullets", ["indywidualne podejście", "jasny zakres", "szybki kontakt"]),
            "sections": s.get("sections", [
                {"title": "Dla kogo?", "text": s.get("short", f"Dla klientów szukających usługi: {title}.")},
                {"title": "Jak wygląda realizacja?", "text": s.get("details", "Najpierw omawiamy potrzeby, potem ustalamy zakres i termin.")},
            ]),
            "faq": s.get("faq", []),
        })
    if not services:
        services = [
            {"slug":"usluga-1","title":"Usługa 1","short":"Krótki opis usługi.","details":"Dokładniejszy opis usługi.","price":"od 150 zł","category":"Oferta","duration":"30–60 min","image":"premium","bullets":["zakres","termin","kontakt"],"sections":[],"faq":[]},
            {"slug":"usluga-2","title":"Usługa 2","short":"Krótki opis usługi.","details":"Dokładniejszy opis usługi.","price":"od 250 zł","category":"Oferta","duration":"60 min","image":"care","bullets":["zakres","termin","kontakt"],"sections":[],"faq":[]},
            {"slug":"usluga-3","title":"Usługa 3","short":"Krótki opis usługi.","details":"Dokładniejszy opis usługi.","price":"od 350 zł","category":"Oferta","duration":"90 min","image":"consultation","bullets":["zakres","termin","kontakt"],"sections":[],"faq":[]},
        ]

    stats = cfg.get("stats", []) or [
        {"value": 3, "suffix": "+", "label": "główne usługi"},
        {"value": 5, "suffix": ".0", "label": "średnia ocena"},
        {"value": 24, "suffix": "h", "label": "szybki kontakt"},
        {"value": 1, "suffix": "", "label": "lokalny zespół"},
    ]
    stats_site = []
    stats_content = []
    for s in stats:
        value = s.get("value", 0)
        suffix = s.get("suffix", "")
        stats_site.append({"value": float(value) if isinstance(value, str) and re.match(r"^\d+(\.\d+)?$", value) else value, "suffix": suffix, "label": s.get("label", "")})
        stats_content.append({"value": f"{value}{suffix}", "label": s.get("label", "")})

    about = cfg.get("about", {})
    process = cfg.get("process", ["Kontakt", "Ustalenie zakresu", "Realizacja", "Dalsza opieka"])
    before_after = cfg.get("beforeAfter", {})
    faq_raw = cfg.get("faq", [])
    faq_pairs = [[x.get("q", x[0] if isinstance(x, list) else "Pytanie"), x.get("a", x[1] if isinstance(x, list) and len(x)>1 else "Odpowiedź")] for x in faq_raw]
    if not faq_pairs:
        faq_pairs = [["Jak umówić termin?", "Najprościej telefonicznie lub przez formularz kontaktowy."], ["Gdzie znajduje się firma?", business.get("address", "Adres do uzupełnienia")]]

    social = []
    for item in cfg.get("social", []):
        icon = copy_asset(item.get("icon"), "social", f"/social/{slugify(item.get('name','link'))}.png")
        social.append({"name": item.get("name", "Link"), "href": item.get("href", "#"), "icon": icon})
    if not social:
        social = [
            {"name": "Facebook", "href": business.get("facebookUrl", "https://facebook.com"), "icon": "/social/facebook.png"},
            {"name": "Instagram", "href": business.get("instagramUrl", "https://instagram.com"), "icon": "/social/instagram.png"},
        ]

    site_obj = {
        "name": brand_name,
        "businessType": business_type,
        "city": city,
        "slug": cfg.get("site", {}).get("slug", cfg.get("slug", slugify(brand_name))),
        "description": cfg.get("description", hero.get("description", f"Strona dla firmy {brand_name}.")),
        "seo": cfg.get("seo", {"title": f"{brand_name} — {business_type} {city}".strip(), "description": cfg.get("description", hero.get("description", ""))}),
        "theme": theme_obj,
        "colors": {"primary": theme_obj["primary"], "secondary": theme_obj["secondary"], "accent": theme_obj["accent"]},
        "brand": {"name": brand_name, "logoText": logo_text},
        "nav": [],
        "ctaLabel": cfg.get("ctaLabel", "Kontakt"),
        "address": business.get("address", ""),
        "phone": business.get("phone", ""),
        "email": business.get("email", ""),
        "facebookUrl": business.get("facebookUrl", "https://facebook.com"),
        "instagramUrl": business.get("instagramUrl", "https://instagram.com"),
        "contact": {"cta": cfg.get("ctaLabel", "Kontakt"), "address": business.get("address", ""), "phone": business.get("phone", ""), "email": business.get("email", "")},
        "hero": {
            "eyebrow": hero.get("eyebrow", "Nowoczesna strona firmowa"),
            "title": hero.get("title", f"{brand_name} — oferta i kontakt"),
            "description": hero.get("description", cfg.get("description", "Krótki opis firmy i najważniejsza obietnica dla klienta.")),
            "primaryCta": hero.get("primaryCta", cfg.get("ctaLabel", "Kontakt")),
            "primaryHref": hero.get("primaryHref", "/kontakt"),
            "secondaryCta": hero.get("secondaryCta", "Zobacz usługi"),
            "secondaryHref": hero.get("secondaryHref", "/uslugi"),
            "stats": hero.get("stats", [{"value":"5.0","label":"ocena"},{"value":"24h","label":"kontakt"},{"value":"100%","label":"lokalnie"}]),
        },
        "pages": {key: {"slug": DEFAULT_PAGE_META[key][0]} for key in PAGE_TYPES},
        "about": {"title": about.get("title", f"O {brand_name}"), "text": about.get("text", "Opis firmy do uzupełnienia.")},
        "services": [{"slug": s["slug"], "title": s["title"], "short": s["short"], "details": s["details"], "price": s["price"]} for s in services],
        "stats": stats_site,
        "process": process,
        "beforeAfter": {"title": before_after.get("title", "Przed i po"), "text": before_after.get("text", "Sekcja efektów lub porównania.")},
        "gallery": gallery_urls,
        "partnersSection": cfg.get("partnersSection", {"showHeader": False, "showNames": False, "title": "Partnerzy i współprace", "description": ""}),
        "partners": partners,
        "blog": cfg.get("blog", {"enabled": True, "title": "Porady i aktualności", "description": "Najnowsze wpisy z bloga przypisane do tej strony w Supabase.", "landingLimit": 3, "pageTitle": "Blog", "pageDescription": "Wszystkie opublikowane wpisy.", "showImages": True, "emptyTitle": "Brak wpisów", "emptyDescription": "Dodaj wpisy w Supabase i ustaw site_slug zgodny z site.slug w konfiguracji.", "fallbackImage": "/media/og-image.svg"}),
        "map": cfg.get("map", {"showHeader": False, "title": "Jak do nas trafić", "description": "Mapa Google na pełną szerokość strony.", "query": f"{brand_name} {business.get('address', city)}", "embedUrl": "", "height": 420}),
        "googleReviews": {"placeId": cfg.get("googleReviews", {}).get("placeId", "TU_WSTAW_PLACE_ID"), "fallback": cfg.get("reviews", [{"author":"Anna","rating":5,"text":"Bardzo dobra obsługa."}])},
        "faq": faq_pairs,
        "social": social,
        "socialLinks": [{"label": x["name"], "href": x["href"], "icon": x["icon"], "image": x["icon"]} for x in social],
    }

    # Navigation from explicit config first; fallback to enabled pages + optional landing anchors.
    navigation_cfg = cfg.get("navigation", {}) if isinstance(cfg.get("navigation", {}), dict) else {}
    explicit_items = navigation_cfg.get("items", []) if isinstance(navigation_cfg.get("items", []), list) else []

    if explicit_items:
        nav_items = []
        for item in explicit_items:
            if not isinstance(item, dict) or item.get("enabled", True) is False:
                continue
            nav_items.append({
                "label": str(item.get("label", "Link")),
                "href": str(item.get("href", "#")),
                "enabled": bool(item.get("enabled", True)),
                "external": bool(item.get("external", False)),
                "highlight": bool(item.get("highlight", False)),
            })
        site_obj["nav"] = [[item["label"], item["href"]] for item in nav_items]
    else:
        nav = [["Start", "/#hero"]]
        if navigation_cfg.get("showLandingSectionsInMenu", False):
            labels = {"services":"Oferta","about":"O mnie","process":"Proces","gallery":"Galeria","blog":"Blog","reviews":"Opinie","faq":"FAQ","contact":"Kontakt","partners":"Partnerzy","stats":"Liczby","beforeAfter":"Przed/po","cta":"CTA","map":"Mapa"}
            max_landing = int(navigation_cfg.get("maxLandingLinks", 99) or 99)
            used = 0
            for sec in sections:
                if used >= max_landing:
                    break
                if sec["enabled"] and sec["type"] != "hero":
                    anchor = "before-after" if sec["type"] == "beforeAfter" else sec["type"]
                    nav.append([labels.get(sec["type"], sec["type"]), f"/#{anchor}"])
                    used += 1
        if navigation_cfg.get("showStandalonePagesInMenu", True):
            for page in pages["items"]:
                if page["enabled"]:
                    nav.append([page["navLabel"], page["href"]])
        site_obj["nav"] = nav

    default_navigation = {
        "menuStyle": "classic",
        "logoMode": "mark-text",
        "logoHref": "/#hero",
        "showCtaInHeader": True,
        "cta": {"label": cfg.get("ctaLabel", "Kontakt"), "href": "/kontakt"},
        "items": [{"label": label, "href": href, "enabled": True} for label, href in site_obj["nav"]],
        "showLandingSectionsInMenu": False,
        "maxLandingLinks": 4,
        "showStandalonePagesInMenu": True,
        "ctaHref": "/kontakt",
    }
    merged_navigation = {**default_navigation, **navigation_cfg}
    if not merged_navigation.get("items"):
        merged_navigation["items"] = default_navigation["items"]

    preset_obj = {
        "name": cfg.get("preset", {}).get("name", cfg.get("styleName", "Luminso custom")),
        "description": cfg.get("preset", {}).get("description", "Preset wygenerowany przez configure_full_luminso.py"),
        "radius": cfg.get("preset", {}).get("radius", "rounded"),
        "decorative": cfg.get("preset", {}).get("decorative", "organic"),
        "heroVariant": cfg.get("preset", {}).get("heroVariant", "soft-shapes"),
        "serviceCardVariant": cfg.get("preset", {}).get("serviceCardVariant", "classic"),
        "galleryVariant": cfg.get("preset", {}).get("galleryVariant", "wide"),
        "gallery": gallery_settings,
        "galleryPage": gallery_page_settings,
        "sectionOrder": [s["type"] for s in sections],
        "sectionBackgrounds": section_backgrounds,
        "hero": {
            "variant": cfg.get("preset", {}).get("heroVariant", "soft-shapes"),
            "eyebrowStyle": cfg.get("preset", {}).get("eyebrowStyle", "pill"),
            "image": hero_img,
            "imageAlt": brand_name,
            "showFloatingCard": bool(hero.get("showFloatingCard", True)),
            "floatingCardTitle": hero.get("floatingCardTitle", "Sprawdź ofertę"),
            "floatingCardText": hero.get("floatingCardText", "Usługi, opinie i kontakt w jednym miejscu."),
        },
    }

    content_obj = {
        "hero": {"eyebrow": site_obj["hero"]["eyebrow"], "title": site_obj["hero"]["title"], "description": site_obj["hero"]["description"], "primaryCta": site_obj["hero"]["primaryCta"], "secondaryCta": site_obj["hero"]["secondaryCta"]},
        "stats": stats_content,
        "servicesSection": cfg.get("servicesSection", {"eyebrow":"Oferta", "previewTitle":"Najczęściej wybierane usługi", "fullTitle":"Pełna oferta", "lead":"Każda usługa może prowadzić do osobnej podstrony z opisem i CTA.", "previewCta":"Zobacz wszystkie", "cardCta":"Dowiedz się więcej"}),
        "services": [{"slug":s["slug"], "title":s["title"], "shortText":s["short"], "image":s["image"], "category":s["category"], "duration":s["duration"], "price":s["price"], "heroLead":s["details"], "sections":s["sections"], "bullets":s["bullets"], "faq":s["faq"]} for s in services],
        "about": {"title": site_obj["about"]["title"], "text": site_obj["about"]["text"], "pageTitle": about.get("pageTitle", f"O {brand_name}"), "pageLead": about.get("pageLead", site_obj["about"]["text"]), "paragraphs": about.get("paragraphs", [site_obj["about"]["text"]])},
        "beforeAfter": {"title": before_after.get("title", "Przed i po"), "before": before_after.get("beforeLabel", "Przed"), "after": before_after.get("afterLabel", "Po")},
        "gallery": {"title": cfg.get("gallerySection", {}).get("title", "Galeria"), "description": cfg.get("gallerySection", {}).get("description", "Zdjęcia i realizacje."), "items": gallery_items},
        "pricing": cfg.get("pricing", [{"name": s["title"], "price": s["price"], "features": s.get("bullets", [])[:3]} for s in services[:3]]),
        "process": process,
        "faq": [{"q": q, "a": a} for q, a in faq_pairs],
    }

    media_obj = {
        "logo": {"light": logo_light, "dark": logo_dark, "alt": f"Logo {brand_name}"},
        "openGraph": {"default": media_cfg.get("ogImage", hero_img)},
        "images": {"hero": hero_img, "about": about_img, "services": media_cfg.get("services", hero_img), "pricing": pricing_img, "contact": contact_img, "before": before_img, "after": after_img},
        "gallery": gallery_urls,
    }

    template_pages = pages["items"]

    ensure_dir(ROOT / "src/config")
    ensure_dir(ROOT / "src/data")
    theme_export = {
        "background": theme_obj["background"],
        "surface": "#ffffff",
        "text": theme_obj["foreground"],
        "muted": "#64748b",
        "primary": theme_obj["primary"],
        "primaryDark": theme_obj["primary"],
        "secondary": theme_obj["secondary"],
        "accent": theme_obj["accent"],
        "border": theme_obj["secondary"],
        "dark": theme_obj["foreground"],
        "radius": "28px",
        "buttonStyle": theme_obj["buttonStyle"],
        "buttonRadius": theme_obj["buttonRadius"],
        "buttonShadow": theme_obj["buttonShadow"],
        "inputStyle": theme_obj["inputStyle"],
        "inputRadius": theme_obj["inputRadius"],
        "inputShadow": theme_obj["inputShadow"],
    }
    (ROOT / "src/config/theme.ts").write_text(f"export const theme = {ts(theme_export)} as const;\n", encoding="utf-8")
    (ROOT / "src/config/site.ts").write_text(f"export const preset = {ts(preset_obj)};\n\nexport const site = {ts(site_obj)};\n", encoding="utf-8")
    (ROOT / "src/config/media.ts").write_text(f"export const media = {ts(media_obj)};\n", encoding="utf-8")
    (ROOT / "src/data/content.ts").write_text(
        f"export const content = {ts(content_obj)};\n\n"
        "export type ServiceItem = (typeof content.services)[number];\n\n"
        "export function getServiceBySlug(slug: string) {\n  return content.services.find((service) => service.slug === slug);\n}\n\n"
        f"export const googleReviewsFallback = {ts([{'name': r.get('author', r.get('name','Klient')), 'rating': r.get('rating',5), 'text': r.get('text',''), 'date': r.get('date','')} for r in site_obj['googleReviews']['fallback']])};\n",
        encoding="utf-8",
    )
    (ROOT / "src/config/sections.ts").write_text(
        "import { preset } from './site';\nimport type { LandingSectionType } from './template';\n\n"
        f"export const sectionVisibility: Record<LandingSectionType, boolean> = {ts({s['type']: s['enabled'] for s in sections})};\n\n"
        "export const sections = preset.sectionOrder\n  .filter((type): type is LandingSectionType => type in sectionVisibility)\n  .map((type) => ({ type, enabled: sectionVisibility[type] }));\n",
        encoding="utf-8",
    )
    (ROOT / "src/config/template.ts").write_text(
        "export type LandingSectionType =\n  | 'hero'\n  | 'partners'\n  | 'stats'\n  | 'services'\n  | 'about'\n  | 'process'\n  | 'beforeAfter'\n  | 'gallery'\n  | 'reviews'\n  | 'faq'\n  | 'cta'\n  | 'map'\n  | 'contact';\n\n"
        "export type StandalonePageType = 'about' | 'services' | 'pricing' | 'gallery' | 'faq' | 'contact';\n\n"
        f"export const landingSections = {ts(sections)};\n\n"
        f"export const standalonePages = {ts(template_pages)};\n\n"
        f"export const navigation = {ts(merged_navigation)};\n\n"
        "export const template = { sections: landingSections, pages: standalonePages };\n",
        encoding="utf-8",
    )

    print("OK: wygenerowano konfigurację strony.")
    print("Zmienione pliki:")
    for p in ["src/config/theme.ts", "src/config/site.ts", "src/config/media.ts", "src/data/content.ts", "src/config/sections.ts", "src/config/template.ts"]:
        print(f" - {p}")


def run_once() -> None:
    print(f"Czytam konfigurację: {CONFIG_PATH}")
    generate(read_json(CONFIG_PATH))


if __name__ == "__main__":
    if WATCH_MODE:
        print(f"Tryb watch aktywny. Obserwuję: {CONFIG_PATH}")
        last_mtime = None
        while True:
            try:
                mtime = CONFIG_PATH.stat().st_mtime
                if last_mtime is None or mtime != last_mtime:
                    last_mtime = mtime
                    run_once()
                    print("Czekam na kolejną zmianę pliku konfiguracji...\n")
                time.sleep(1)
            except KeyboardInterrupt:
                print("Zatrzymano watch.")
                break
    else:
        run_once()
