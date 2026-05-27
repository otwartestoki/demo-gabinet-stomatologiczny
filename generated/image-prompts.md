# Luminso — prompty grafik AI

Plik wygenerowany automatycznie na podstawie głównego `luminso.config.jsonc` z katalogu projektu.

## Dane projektu

- Firma: ERDENTIKA
- Branża: dentysta
- Miasto: Łódź
- Styl: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.
- Kolory: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6
- Włączone sekcje: hero, partners, stats, services, about, process, beforeAfter, gallery, blog, reviews, faq, cta, map, contact
- Liczba usług z configu: 3

## Co generuje ten skrypt

- hero
- logo
- jasne i ciemne tło sekcji
- jedną grafikę do każdej usługi z `services`
- zdjęcie właściciela do sekcji o nas
- przykład grafiki przed/po
- 3 grafiki galerii: miejsce, usługa, artefakt związany z pracą

## MUST HAVE

### 1. Hero — główna grafika strony

- ID: `hero`
- Kategoria: `hero`
- Docelowy plik: `/media/hero.webp`
- Zapisz jako: `public/media/hero.webp`
- Sugerowana nazwa po eksporcie: `erdentika-hero.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: główna grafika hero; ma budować klimat firmy i zostawiać miejsce na tekst strony.
Docelowe użycie w projekcie: /media/hero.webp.
Kadr / proporcje: szeroki kadr 16:10 albo 4:3, dużo spokojnej przestrzeni po jednej stronie.
Co ma być pokazane: naturalny klimat firmy ERDENTIKA, miejsce pracy, obsługa klienta albo branżowy detal bez dominowania nad tekstem.
Losowy kierunek kadru: ujęcie zza ramienia, bez patrzenia prosto w obiektyw.
Klimat: jasny, lokalny i wiarygodny charakter.
Tło: jasna ściana, fragment wyposażenia i spokojna głębia ostrości.
Światło: neutralne światło wnętrza, bez mocnych cieni.
Styl fotograficzny: real-life reportage style, clean composition, authentic location, no stock-photo feeling.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: napisy, banery, plakaty, chaos w tle, mocny obiekt centralnie zasłaniający tekst.
Zapisz wygenerowany plik jako: public/media/hero.webp. W kodzie będzie używany jako: /media/hero.webp.
```

### 2. Logo — znak firmowy do headera

- ID: `logo`
- Kategoria: `logo`
- Docelowy plik: `/media/brand/logo.png`
- Zapisz jako: `public/media/brand/logo.png`
- Sugerowana nazwa po eksporcie: `erdentika-logo.png`

```text
Wygeneruj logo / znak firmowy dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: logo do headera i stopki; powinno być czytelne na stronie i pasować do stylu z konfiguracji.
Docelowe użycie w projekcie: /media/brand/logo.png.
Kadr / proporcje: poziomy znak/logo, najlepiej transparentne tło, wersja do headera.
Co ma być pokazane: nazwa ERDENTIKA, opcjonalny monogram E; prosta identyfikacja dla branży dentysta.
Kierunek logo: prosty znak firmowy + czytelna nazwa, bez skomplikowanej ilustracji.
Kolorystyka: #0ea5e9, #e0f2fe, #14b8a6; wersja czytelna na jasnym i ciemnym tle.
Styl: nowoczesny, prosty, lokalna firma, bez efektów 3D i bez mockupu na ścianie.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo.
Dodatkowy zakaz: fotorealistyczne zdjęcie, mockup na wizytówce, efekt 3D, skomplikowany herb, drobny nieczytelny tekst.
Zapisz wygenerowany plik jako: public/media/brand/logo.png. W kodzie będzie używany jako: /media/brand/logo.png.
```

### 3. Usługa — Stomatologia zachowawcza

- ID: `service-stomatologia-zachowawcza`
- Kategoria: `service`
- Docelowy plik: `/media/services/stomatologia-zachowawcza.webp`
- Zapisz jako: `public/media/services/stomatologia-zachowawcza.webp`
- Sugerowana nazwa po eksporcie: `erdentika-service-stomatologia-zachowawcza.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: grafika obrazująca usługę: Stomatologia zachowawcza; do karty usługi i/lub podstrony usługi.
Docelowe użycie w projekcie: /media/services/stomatologia-zachowawcza.webp.
Kadr / proporcje: kadr 4:3 lub 16:9, czytelny na karcie usługi, naturalny detal zamiast sceny reklamowej.
Co ma być pokazane: Stomatologia zachowawcza. Leczenie próchnicy, wypełnienia i profilaktyka w spokojnych warunkach..
Losowy kierunek kadru: ujęcie z poziomu człowieka, bez sztucznej perspektywy i bez efektu reklamy stockowej.
Klimat: czysty, uporządkowany, nowoczesny klimat.
Tło: jasna ściana, fragment wyposażenia i spokojna głębia ostrości.
Światło: neutralne światło wnętrza, bez mocnych cieni.
Styl fotograficzny: real-life reportage style, clean composition, authentic location, no stock-photo feeling.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: drastyczne ujęcia, zbliżenia medyczne, krew, igły na pierwszym planie, przesadny retusz, sztuczny efekt przed/po.
Zapisz wygenerowany plik jako: public/media/services/stomatologia-zachowawcza.webp. W kodzie będzie używany jako: /media/services/stomatologia-zachowawcza.webp.
```

### 4. Usługa — Profilaktyka

- ID: `service-profilaktyka`
- Kategoria: `service`
- Docelowy plik: `/media/services/profilaktyka.webp`
- Zapisz jako: `public/media/services/profilaktyka.webp`
- Sugerowana nazwa po eksporcie: `erdentika-service-profilaktyka.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: grafika obrazująca usługę: Profilaktyka; do karty usługi i/lub podstrony usługi.
Docelowe użycie w projekcie: /media/services/profilaktyka.webp.
Kadr / proporcje: kadr 4:3 lub 16:9, czytelny na karcie usługi, naturalny detal zamiast sceny reklamowej.
Co ma być pokazane: Profilaktyka. Higienizacja, konsultacje i plan dalszej opieki..
Losowy kierunek kadru: ujęcie zza ramienia, bez patrzenia prosto w obiektyw.
Klimat: subtelnie premium, ale nadal zwyczajnie i prawdziwie.
Tło: recepcja, stanowisko pracy albo naturalny detal branżowy w tle.
Światło: jasny poranek, delikatny kontrast.
Styl fotograficzny: editorial photo for a small local business website, natural light, shallow depth of field.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: drastyczne ujęcia, zbliżenia medyczne, krew, igły na pierwszym planie, przesadny retusz, sztuczny efekt przed/po.
Zapisz wygenerowany plik jako: public/media/services/profilaktyka.webp. W kodzie będzie używany jako: /media/services/profilaktyka.webp.
```

### 5. Usługa — Wybielanie

- ID: `service-wybielanie`
- Kategoria: `service`
- Docelowy plik: `/media/services/wybielanie.webp`
- Zapisz jako: `public/media/services/wybielanie.webp`
- Sugerowana nazwa po eksporcie: `erdentika-service-wybielanie.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: grafika obrazująca usługę: Wybielanie; do karty usługi i/lub podstrony usługi.
Docelowe użycie w projekcie: /media/services/wybielanie.webp.
Kadr / proporcje: kadr 4:3 lub 16:9, czytelny na karcie usługi, naturalny detal zamiast sceny reklamowej.
Co ma być pokazane: Wybielanie. Bezpieczne rozjaśnienie uśmiechu z naturalnym efektem..
Losowy kierunek kadru: ujęcie z poziomu człowieka, bez sztucznej perspektywy i bez efektu reklamy stockowej.
Klimat: czysty, uporządkowany, nowoczesny klimat.
Tło: recepcja, stanowisko pracy albo naturalny detal branżowy w tle.
Światło: jasny poranek, delikatny kontrast.
Styl fotograficzny: editorial photo for a small local business website, natural light, shallow depth of field.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: drastyczne ujęcia, zbliżenia medyczne, krew, igły na pierwszym planie, przesadny retusz, sztuczny efekt przed/po.
Zapisz wygenerowany plik jako: public/media/services/wybielanie.webp. W kodzie będzie używany jako: /media/services/wybielanie.webp.
```

### 6. O nas — zdjęcie właściciela

- ID: `owner-about`
- Kategoria: `about`
- Docelowy plik: `/media/owner.webp`
- Zapisz jako: `public/media/owner.webp`
- Sugerowana nazwa po eksporcie: `erdentika-owner-about.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: zdjęcie właściciela lub osoby prowadzącej firmę do sekcji o nas.
Docelowe użycie w projekcie: /media/owner.webp.
Kadr / proporcje: portret poziomy lub pionowy 4:5, naturalne światło, miejsce pracy w tle.
Co ma być pokazane: właściciel/właścicielka firmy ERDENTIKA w naturalnym otoczeniu pracy; profesjonalnie, ale bez sztywnej sesji korporacyjnej.
Losowy kierunek kadru: lekki kadr z boku, dużo spokojnej przestrzeni po jednej stronie.
Klimat: ciepła, naturalna atmosfera bez przesady.
Tło: recepcja, stanowisko pracy albo naturalny detal branżowy w tle.
Światło: jasny poranek, delikatny kontrast.
Styl fotograficzny: editorial photo for a small local business website, natural light, shallow depth of field.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: stockowy uścisk dłoni, przesadnie luksusowe pozowanie, nienaturalny uśmiech, selfie, mocny retusz twarzy.
Zapisz wygenerowany plik jako: public/media/owner.webp. W kodzie będzie używany jako: /media/owner.webp.
```

### 7. Przed/po — przykład PRZED

- ID: `before-after-example-before`
- Kategoria: `before-after`
- Docelowy plik: `/media/before.webp`
- Zapisz jako: `public/media/before.webp`
- Sugerowana nazwa po eksporcie: `erdentika-before-after-example-before.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: lewa grafika porównania przed/po; realistyczny stan bazowy przed usługą.
Docelowe użycie w projekcie: /media/before.webp.
Kadr / proporcje: identyczny kadr jak PO, 4:3 albo 1:1, neutralne tło, takie samo światło.
Co ma być pokazane: przykład efektu pracy dla branży dentysta; stan przed usługą pokazany neutralnie i wiarygodnie.
Losowy kierunek kadru: ujęcie z poziomu człowieka, bez sztucznej perspektywy i bez efektu reklamy stockowej.
Klimat: jasny, lokalny i wiarygodny charakter.
Tło: miejsce pracy pokazane dyskretnie, bez chaosu i bez przypadkowych napisów.
Światło: miękkie światło dzienne z okna.
Styl fotograficzny: premium but simple website photography, soft contrast, realistic colors.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: ośmieszanie klienta, brud, drastyczne zbliżenia, inna osoba niż na zdjęciu PO, inne światło i inny kadr.
Zapisz wygenerowany plik jako: public/media/before.webp. W kodzie będzie używany jako: /media/before.webp.
```

### 8. Przed/po — przykład PO

- ID: `before-after-example-after`
- Kategoria: `before-after`
- Docelowy plik: `/media/after.webp`
- Zapisz jako: `public/media/after.webp`
- Sugerowana nazwa po eksporcie: `erdentika-before-after-example-after.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: prawa grafika porównania przed/po; realistyczny efekt po usłudze.
Docelowe użycie w projekcie: /media/after.webp.
Kadr / proporcje: identyczny kadr jak PRZED, 4:3 albo 1:1, neutralne tło, takie samo światło.
Co ma być pokazane: naturalny efekt po usłudze w branży dentysta; poprawa widoczna, ale nieprzerysowana.
Losowy kierunek kadru: symetryczny, spokojny kadr z dużą ilością światła.
Klimat: spokojny, profesjonalny klimat.
Tło: jasna ściana, fragment wyposażenia i spokojna głębia ostrości.
Światło: neutralne światło wnętrza, bez mocnych cieni.
Styl fotograficzny: real-life reportage style, clean composition, authentic location, no stock-photo feeling.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: inna osoba, inny obiekt, inne tło, ekstremalny retusz, nierealistyczna transformacja, efekt reklamy premium.
Zapisz wygenerowany plik jako: public/media/after.webp. W kodzie będzie używany jako: /media/after.webp.
```

### 9. Galeria — miejsce

- ID: `gallery-place`
- Kategoria: `gallery`
- Docelowy plik: `/media/gallery-1.webp`
- Zapisz jako: `public/media/gallery-1.webp`
- Sugerowana nazwa po eksporcie: `erdentika-gallery-place.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: pierwsza grafika galerii pokazująca miejsce / wnętrze / atmosferę firmy.
Docelowe użycie w projekcie: /media/gallery-1.webp.
Kadr / proporcje: zgodnie z gallery.aspect z configu: square; najbezpieczniej 4:3/photo, naturalne światło.
Co ma być pokazane: miejsce firmy ERDENTIKA: wnętrze, recepcja, stanowisko pracy albo spokojny fragment lokalu.
Losowy kierunek kadru: symetryczny, spokojny kadr z dużą ilością światła.
Klimat: jasny, lokalny i wiarygodny charakter.
Tło: jasna ściana, fragment wyposażenia i spokojna głębia ostrości.
Światło: neutralne światło wnętrza, bez mocnych cieni.
Styl fotograficzny: real-life reportage style, clean composition, authentic location, no stock-photo feeling.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: puste renderowane wnętrze, chaos, widoczne cudze logo, numery rejestracyjne, tekst na tablicach.
Zapisz wygenerowany plik jako: public/media/gallery-1.webp. W kodzie będzie używany jako: /media/gallery-1.webp.
```

### 10. Galeria — usługa w trakcie

- ID: `gallery-service`
- Kategoria: `gallery`
- Docelowy plik: `/media/gallery-2.webp`
- Zapisz jako: `public/media/gallery-2.webp`
- Sugerowana nazwa po eksporcie: `erdentika-gallery-service.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: druga grafika galerii pokazująca usługę w trakcie pracy, ale bez przesadnej dosłowności.
Docelowe użycie w projekcie: /media/gallery-2.webp.
Kadr / proporcje: zgodnie z gallery.aspect z configu: square; najbezpieczniej 4:3/photo, naturalne światło.
Co ma być pokazane: naturalne pokazanie pracy/usługi w branży dentysta; ręce przy pracy, detal stanowiska albo spokojna scena obsługi.
Losowy kierunek kadru: symetryczny, spokojny kadr z dużą ilością światła.
Klimat: czysty, uporządkowany, nowoczesny klimat.
Tło: fragment wnętrza firmy w tle.
Światło: światło naturalne zmieszane z subtelnym oświetleniem wnętrza.
Styl fotograficzny: natural documentary photo, miękkie światło dzienne, realistyczna perspektywa.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: drastyczne detale, twarz klienta w niekomfortowej sytuacji, sztuczne uśmiechy do kamery, medyczna przesada.
Zapisz wygenerowany plik jako: public/media/gallery-2.webp. W kodzie będzie używany jako: /media/gallery-2.webp.
```

### 11. Galeria — artefakt pracy

- ID: `gallery-artifact`
- Kategoria: `gallery`
- Docelowy plik: `/media/gallery-3.webp`
- Zapisz jako: `public/media/gallery-3.webp`
- Sugerowana nazwa po eksporcie: `erdentika-gallery-artifact.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: trzecia grafika galerii pokazująca artefakt związany z daną pracą: narzędzie, materiał, detal efektu albo element wyposażenia.
Docelowe użycie w projekcie: /media/gallery-3.webp.
Kadr / proporcje: zgodnie z gallery.aspect z configu: square; najbezpieczniej 4:3/photo, naturalne światło.
Co ma być pokazane: estetyczny detal związany z pracą firmy ERDENTIKA i branżą dentysta; narzędzie, materiał, produkt pomocniczy lub finalny detal.
Losowy kierunek kadru: naturalny detal na pierwszym planie i rozmyte tło miejsca pracy.
Klimat: czysty, uporządkowany, nowoczesny klimat.
Tło: recepcja, stanowisko pracy albo naturalny detal branżowy w tle.
Światło: jasny poranek, delikatny kontrast.
Styl fotograficzny: editorial photo for a small local business website, natural light, shallow depth of field.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: logo producentów, tekst na opakowaniach, bałagan, ostre nieprzyjemne narzędzia jako główny motyw.
Zapisz wygenerowany plik jako: public/media/gallery-3.webp. W kodzie będzie używany jako: /media/gallery-3.webp.
```

## NICE TO HAVE

### 1. Tło sekcji — jasne

- ID: `section-bg-light`
- Kategoria: `background`
- Docelowy plik: `/media/backgrounds/section-bg-light.webp`
- Zapisz jako: `public/media/backgrounds/section-bg-light.webp`
- Sugerowana nazwa po eksporcie: `erdentika-section-bg-light.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: subtelne jasne tło sekcji; ma być prawie neutralne i nie odciągać uwagi od treści.
Docelowe użycie w projekcie: /media/backgrounds/section-bg-light.webp.
Kadr / proporcje: bardzo szerokie tło 16:9 lub 21:9, dużo pustej przestrzeni, niska kontrastowość.
Co ma być pokazane: delikatny motyw związany z branżą dentysta, jasne tło zgodne z #e0f2fe.
Losowy kierunek kadru: lekki kadr z boku, dużo spokojnej przestrzeni po jednej stronie.
Klimat: jasny, lokalny i wiarygodny charakter.
Tło: jasna ściana, fragment wyposażenia i spokojna głębia ostrości.
Światło: neutralne światło wnętrza, bez mocnych cieni.
Styl fotograficzny: real-life reportage style, clean composition, authentic location, no stock-photo feeling.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: mocne twarze, centralny obiekt, kontrastowe wzory, tekst, logo, widoczne marki sprzętu.
Zapisz wygenerowany plik jako: public/media/backgrounds/section-bg-light.webp. W kodzie będzie używany jako: /media/backgrounds/section-bg-light.webp.
```

### 2. Tło sekcji — ciemne

- ID: `section-bg-dark`
- Kategoria: `background`
- Docelowy plik: `/media/backgrounds/section-bg-dark.webp`
- Zapisz jako: `public/media/backgrounds/section-bg-dark.webp`
- Sugerowana nazwa po eksporcie: `erdentika-section-bg-dark.webp`

```text
Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ERDENTIKA.
Branża: dentysta. Lokalizacja: Łódź, Józefa Elsnera 19, 92-504 Łódź.
Cel grafiki: subtelne ciemne tło sekcji kontrastowej; ma pasować do eleganckich bloków i CTA.
Docelowe użycie w projekcie: /media/backgrounds/section-bg-dark.webp.
Kadr / proporcje: bardzo szerokie tło 16:9 lub 21:9, ciemne, spokojne, bez mocnego obiektu na środku.
Co ma być pokazane: ciemniejszy, elegancki detal branżowy dla dentysta, delikatne akcenty w kolorze #14b8a6.
Losowy kierunek kadru: ujęcie zza ramienia, bez patrzenia prosto w obiektyw.
Klimat: czysty, uporządkowany, nowoczesny klimat.
Tło: fragment wnętrza firmy w tle.
Światło: światło naturalne zmieszane z subtelnym oświetleniem wnętrza.
Styl fotograficzny: natural documentary photo, miękkie światło dzienne, realistyczna perspektywa.
Zasady: fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa; bez napisów, bez watermarków, bez tekstu na grafice; bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu; bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI; kolory subtelnie zgodne z marką: primary #0ea5e9, secondary #e0f2fe, accent #14b8a6; styl strony: Medyczny jasny — Jasny, spokojny układ z miękkimi kartami i mocnym CTA.; charakter układu: radius sharp, dekoracje geometric, hero background-photo; naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku.
Dodatkowy zakaz: czarne puste tło bez kontekstu, neonowy cyberpunk, mocne światła, tekst, logo, agresywny kontrast.
Zapisz wygenerowany plik jako: public/media/backgrounds/section-bg-dark.webp. W kodzie będzie używany jako: /media/backgrounds/section-bg-dark.webp.
```
