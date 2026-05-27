# Luminso — jedno źródło treści

Od teraz treści mają pochodzić z jednego pliku:

```txt
luminso.config.jsonc
```

Paczka dodaje generator:

```txt
scripts/sync-luminso-config.mjs
```

i ustawia go jako `predev` oraz `prebuild`, więc przed:

```txt
npm run dev
npm run build
```

automatycznie aktualizują się pliki-adaptery:

```txt
src/config/site.ts
src/data/content.ts
src/config/content.ts
src/config/pages.ts
src/config/media.ts
src/config/template.ts
src/config/sections.ts
```

Dzięki temu komponenty mogą dalej importować stare ścieżki, ale teksty są generowane z `luminso.config.jsonc`.

## Po podmianie

Uruchom:

```powershell
powershell -ExecutionPolicy Bypass -File .\cleanup-luminso-content.ps1
npm run build
```

## Co usuwa cleanup

```txt
src/components/sections/src
luminso.config.json
luminso.config.media-fixed.jsonc
src/config/luminso.config.json
.next
```
