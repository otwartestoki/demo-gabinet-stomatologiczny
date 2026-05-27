# Implementacja w istniejącym Luminso Starter

## Cel

Starter ma bazować na jednym pliku:

```txt
/luminso.config.jsonc
```

Ten plik zostaje w głównym katalogu projektu.

## Minimalny wariant

Wystarczy wkleić katalog `scripts` i plik `luminso.config.jsonc`, a następnie dodać komendy do `package.json`.

## Zalecany workflow

1. Edytujesz `luminso.config.jsonc`.
2. Uruchamiasz `npm run config:check`.
3. Uruchamiasz `npm run images:prompts`.
4. Kopiujesz prompty z `generated/image-prompts.md` do generatora AI.
5. Wygenerowane grafiki zapisujesz pod ścieżkami wskazanymi w promptach, np. `/public/media/hero.jpg`.
6. W razie potrzeby aktualizujesz ścieżki w `media`.

## Dlaczego tak

Dzięki temu konfigurator strony i generator grafik nie rozjeżdżają się. Nazwy, kolory, styl, tła i sekcje pochodzą z jednego miejsca.
