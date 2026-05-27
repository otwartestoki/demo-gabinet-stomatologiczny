# Poprawka logo z konfiguracji

Podmień pliki:

- `src/components/Header.tsx`
- `scripts/export-clean-config.mjs`

Logo ustawiasz w głównym pliku `luminso.config.jsonc`, najlepiej tutaj:

```jsonc
"media": {
  "logo": "/media/brand/logo-symbol.svg"
}
```

albo opcjonalnie:

```jsonc
"brand": {
  "logo": "/media/brand/logo-symbol.svg"
}
```

Plik logo musi być w:

```txt
public/media/brand/logo-symbol.svg
```

Po podmianie uruchom:

```powershell
node .\scripts\export-clean-config.mjs
Remove-Item -Recurse -Force .next
npm run dev
```

Ta poprawka naprawia faktyczny używany header: `src/components/Header.tsx`.
Nie dotyka `src/components/layout/Header.tsx`, bo w tej paczce nie on renderuje stronę.
