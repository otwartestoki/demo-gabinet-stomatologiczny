# Luminso v15 — globalna poprawka mediów

Problem: starter miał w configu zdjęcia jako `.svg`, np. `/media/hero.svg`, `/media/about.svg`, `/media/gallery-1.svg`. To działa dla ilustracji, ale nie dla fotorealistycznych grafik z AI.

Rozwiązanie: zdjęcia sekcji przechodzą na stałe nazwy `.webp` w `public/media`, a komponenty mają pobierać ścieżki z `config.media`, nie z wpisanych na sztywno plików SVG.

## Co podmienić

1. Skopiuj:

```txt
src/lib/media.ts
src/components/common/LuminsoImage.tsx
scripts/patch_media_to_config.py
scripts/generate_media_plan.mjs
```

2. W głównym `luminso.config.jsonc` albo `luminso.config.with-descriptions.jsonc` zmień tylko sekcję `media` według pliku:

```txt
luminso.config.media-fixed.jsonc
```

3. Uruchom z głównego folderu projektu:

```bash
py scripts/patch_media_to_config.py
```

4. Wygeneruj listę grafik i promptów:

```bash
node scripts/generate_media_plan.mjs luminso.config.jsonc
```

Jeżeli główny config nazywa się inaczej:

```bash
node scripts/generate_media_plan.mjs luminso.config.with-descriptions.jsonc
```

## Pliki, które potem tylko podmieniasz

Wrzucaj wygenerowane grafiki tutaj:

```txt
public/media/hero.webp
public/media/about.webp
public/media/pricing.webp
public/media/contact.webp
public/media/before.webp
public/media/after.webp
public/media/gallery-1.webp
public/media/gallery-2.webp
public/media/gallery-3.webp
public/media/backgrounds/hero-background.webp
public/media/backgrounds/services-background.webp
public/media/backgrounds/about-background.webp
public/media/backgrounds/contact-background.webp
```

## Jak poprawić komponenty

Jeżeli komponent ma twardo wpisane:

```tsx
<Image src="/media/hero.svg" ... />
```

zmień na:

```tsx
<LuminsoImage src={config.media.hero} alt="" className="..." priority />
```

Dla galerii:

```tsx
<LuminsoImage src={config.media.gallery[index]} alt={item.alt || item.title} className="..." />
```

Dla before/after:

```tsx
<LuminsoImage src={config.media.before} alt="Przed" />
<LuminsoImage src={config.media.after} alt="Po" />
```

Logo i ikony mogą nadal być SVG. Poprawka dotyczy zdjęć sekcji.
