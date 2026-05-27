# Luminso Media Pipeline v4

Ta wersja naprawia problem „ciągle 7 promptów”. Generator nie używa już krótkiej, stałej listy assetów. Buduje pełny manifest grafik na podstawie `luminso.config.jsonc`.

## Pliki do podmiany

Skopiuj do projektu:

```powershell
scripts\jsonc-utils.mjs
scripts\generate-image-prompts.mjs
scripts\generate-media-manifest.mjs
scripts\validate-media-assets.mjs
src\components\sections\Partners.tsx
```

Opcjonalnie możesz też porównać przykładowy `luminso.config.jsonc` z paczki z Twoim obecnym configiem.

## Uruchomienie w PowerShell

Z głównego katalogu projektu:

```powershell
node .\scripts\generate-image-prompts.mjs
```

Wynik:

```txt
generated/image-prompts.md
generated/image-prompts.json
generated/media-manifest.json
```

## Sprawdzanie brakujących plików

```powershell
node .\scripts\validate-media-assets.mjs
```

## Co powinno się wygenerować

Dla obecnego configu powinno wyjść kilkadziesiąt promptów, nie 7. W tym:

- logo light,
- logo dark,
- logo mark,
- favicon,
- apple touch icon,
- OG image,
- wiele wariantów hero desktop/mobile,
- grafiki do sekcji i podstrony `/o-mnie`,
- usługi,
- galeria,
- before/after,
- partnerzy/współpraca,
- kontakt,
- CTA,
- tła sekcji.

## Ważne

Prompty typu `HERO VARIANT` są do testowania różnych wyglądów hero. Nie musisz generować wszystkich na produkcję. Aktualny wariant z configu jest oznaczony jako `MUST HAVE`.

## Sekcja współpraca

`Partners.tsx` obsługuje warianty:

```jsonc
"partnersSection": {
  "variant": "carousel", // carousel | grid | cards | strip
  "showHeader": false,
  "showNames": false,
  "grayscale": true,
  "pauseOnHover": true
}
```

Karuzela nie potrzebuje przycisków lewo/prawo. Działa jako automatyczny marquee z pauzą po hover.
