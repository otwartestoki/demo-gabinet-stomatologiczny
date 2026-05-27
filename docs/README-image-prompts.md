# Luminso — generator zróżnicowanych promptów AI

Ta paczka dodaje prosty generator promptów do fotorealistycznych grafik dla stron tworzonych w `luminso-starter`.

## Pliki do podmiany / dodania

Wklej do projektu:

```txt
scripts/generate_image_prompts.py
luminso.image-prompts.config.jsonc
docs/README-image-prompts.md
```

## Jak uruchomić

W głównym folderze projektu:

```bash
py scripts/generate_image_prompts.py
```

albo:

```bash
python scripts/generate_image_prompts.py
```

Wynik zapisze się do pliku:

```txt
generated-image-prompts.md
```

## Jak zmienić firmę / branżę / kolory

Edytuj plik:

```txt
luminso.image-prompts.config.jsonc
```

Przykład:

```jsonc
{
  "company": {
    "name": "ERDENTIKA",
    "branch": "dentysta",
    "city": "Łódź"
  },
  "brand": {
    "primary": "#0ea5e9",
    "secondary": "#e0f2fe",
    "accent": "#14b8a6"
  },
  "siteStyle": "Medyczny jasny — jasny, spokojny układ z miękkimi kartami i mocnym CTA"
}
```

## Co generuje skrypt

Skrypt generuje prompty dla:

```txt
/media/hero.svg
/media/about.svg
/media/gallery-1.svg
/media/gallery-2.svg
/media/gallery-3.svg
/media/section-bg-soft.svg
/media/cta-bg.svg
```

Prompty są podzielone na:

- `MUST` — podstawowe grafiki potrzebne na stronie,
- `NICE TO HAVE` — dodatkowe tła sekcji.

## Dlaczego prompty są bardziej zróżnicowane

Skrypt osobno losuje:

- klimat zdjęcia,
- kadr,
- kompozycję,
- tło,
- detal branżowy,
- efekt fotograficzny,
- styl obiektywu,
- układ hero,
- zakazy typu: bez tekstu, bez logo, bez CGI, bez 3D.

Dzięki temu kolejne grafiki nie powinny wyglądać jak kopie z tym samym układem.

## Powtarzalny wynik

Jeżeli chcesz dostać dokładnie ten sam zestaw promptów, użyj `--seed`:

```bash
py scripts/generate_image_prompts.py --seed 123
```

## Eksport do JSON

```bash
py scripts/generate_image_prompts.py --json generated-image-prompts.json
```
