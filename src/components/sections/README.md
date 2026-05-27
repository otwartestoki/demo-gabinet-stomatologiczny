# Podmiana hero — ważne

W tej wersji `Hero.tsx` NIE bierze już zdjęcia z `preset.hero.image`.
Bierze je z:

```ts
media.images.hero
```

Czyli zmieniasz tylko plik:

```txt
src/config/media.ts
```

Jeśli wygenerowane zdjęcie zapiszesz jako:

```txt
public/media/hero.png
```

to w `media.ts` musi być:

```ts
hero: "/media/hero.png"
```

Po podmianie zrestartuj dev server:

```bash
Ctrl + C
npm run dev
```

Sprawdź też w przeglądarce:

```txt
http://localhost:3000/media/hero.png
```

Jeśli widzisz nowe zdjęcie pod tym adresem, a strona dalej pokazuje stare, wyczyść cache przeglądarki albo otwórz w trybie incognito.
