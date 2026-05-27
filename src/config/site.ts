export const preset = {
  "name": "Medyczny jasny",
  "description": "Jasny, spokojny układ z miękkimi kartami i mocnym CTA.",
  "radius": "sharp",
  "decorative": "geometric",
  "heroVariant": "background-photo",
  "eyebrowStyle": "line",
  "serviceCardVariant": "classic",
  "galleryVariant": "square",
  "gallery": {
    "layout": "slider",
    "columns": 3,
    "aspect": "landscape",
    "showCaptions": false,
    "showCategories": false,
    "enableLightbox": true,
    "enableFilters": false
  },
  "galleryPage": {
    "layout": "masonry",
    "columns": 3,
    "aspect": "photo",
    "showCaptions": true,
    "showCategories": true,
    "enableLightbox": true,
    "enableFilters": true
  },
  "sectionOrder": [
    "hero",
    "partners",
    "stats",
    "services",
    "about",
    "process",
    "beforeAfter",
    "gallery",
    "blog",
    "reviews",
    "faq",
    "cta",
    "map",
    "contact"
  ],
  "sectionBackgrounds": {
    "hero": "bg-[var(--soft)]",
    "partners": "bg-white",
    "stats": "bg-[var(--soft)]",
    "services": "bg-white",
    "about": "bg-[var(--soft)]",
    "process": "bg-white",
    "beforeAfter": "bg-[var(--secondary)]",
    "gallery": "bg-white",
    "blog": "bg-[var(--soft)]",
    "reviews": "bg-[var(--soft)]",
    "faq": "bg-white",
    "cta": "bg-white",
    "map": "bg-white",
    "contact": "bg-[var(--soft)]"
  },
  "hero": {
    "image": "/media/hero.webp",
    "imageAlt": "ERDENTIKA"
  }
} as const;

export const site = {
  "business": {
    "name": "ERDENTIKA",
    "type": "dentysta",
    "city": "Łódź",
    "address": "Józefa Elsnera 19, 92-504 Łódź",
    "phone": "507 221 375",
    "email": "kontakt@erdentika.pl",
    "logoText": "E",
    "facebookUrl": "https://facebook.com",
    "instagramUrl": "https://instagram.com"
  },
  "description": "ERDENTIKA to kameralny gabinet stomatologiczny w Łodzi, w którym pacjent otrzymuje spokojne wyjaśnienie planu leczenia, jasną informację o kosztach i opiekę dopasowaną do swoich potrzeb.",
  "ctaLabel": "Umów wizytę",
  "theme": {
    "primary": "#0ea5e9",
    "secondary": "#e0f2fe",
    "accent": "#14b8a6",
    "background": "#f8fbff",
    "foreground": "#0f172a",
    "buttonStyle": "square",
    "buttonRadius": "square",
    "buttonShadow": "none",
    "inputStyle": "minimal",
    "inputRadius": "square",
    "inputShadow": "none"
  },
  "preset": {
    "name": "Medyczny jasny",
    "description": "Jasny, spokojny układ z miękkimi kartami i mocnym CTA.",
    "radius": "sharp",
    "decorative": "geometric",
    "heroVariant": "background-photo",
    "eyebrowStyle": "line",
    "serviceCardVariant": "classic",
    "galleryVariant": "square",
    "gallery": {
      "layout": "slider",
      "columns": 3,
      "aspect": "landscape",
      "showCaptions": false,
      "showCategories": false,
      "enableLightbox": true,
      "enableFilters": false
    },
    "galleryPage": {
      "layout": "masonry",
      "columns": 3,
      "aspect": "photo",
      "showCaptions": true,
      "showCategories": true,
      "enableLightbox": true,
      "enableFilters": true
    }
  },
  "media": {
    "logo": {
      "light": "/media/brand/logo.png",
      "dark": "/media/brand/logo.png",
      "alt": "Logo ERDENTIKA"
    },
    "openGraph": {
      "default": "/media/hero.webp"
    },
    "images": {
      "hero": "/media/hero.webp",
      "about": "/media/about.webp",
      "services": "/media/hero.webp",
      "pricing": "/media/pricing.webp",
      "contact": "/media/contact.webp",
      "before": "/media/before.webp",
      "after": "/media/after.webp"
    },
    "gallery": [
      "/media/gallery-1.webp",
      "/media/gallery-2.webp",
      "/media/gallery-3.webp"
    ]
  },
  "sections": {
    "order": [
      "hero",
      "partners",
      "stats",
      "services",
      "about",
      "process",
      "beforeAfter",
      "gallery",
      "blog",
      "reviews",
      "faq",
      "cta",
      "map",
      "contact"
    ],
    "enabled": {
      "hero": true,
      "partners": true,
      "stats": true,
      "services": true,
      "about": true,
      "process": true,
      "beforeAfter": true,
      "gallery": true,
      "blog": true,
      "reviews": true,
      "faq": true,
      "cta": true,
      "map": true,
      "contact": true
    },
    "backgrounds": {
      "hero": "bg-[var(--soft)]",
      "partners": "bg-white",
      "stats": "bg-[var(--soft)]",
      "services": "bg-white",
      "about": "bg-[var(--soft)]",
      "process": "bg-white",
      "beforeAfter": "bg-[var(--secondary)]",
      "gallery": "bg-white",
      "blog": "bg-[var(--soft)]",
      "reviews": "bg-[var(--soft)]",
      "faq": "bg-white",
      "cta": "bg-white",
      "map": "bg-white",
      "contact": "bg-[var(--soft)]"
    }
  },
  "pages": {
    "landing": {
      "enabled": true,
      "href": "/",
      "label": "Start"
    },
    "about": {
      "enabled": true,
      "href": "/o-mnie",
      "label": "O mnie",
      "title": "O gabinecie",
      "subtitle": "Tworzymy miejsce, w którym pacjent wie, co będzie wykonane, ile może kosztować leczenie i jakie są kolejne kroki.",
      "lead": "Tworzymy miejsce, w którym pacjent wie, co będzie wykonane, ile może kosztować leczenie i jakie są kolejne kroki.",
      "blocks": []
    },
    "services": {
      "enabled": true,
      "href": "/uslugi",
      "label": "Usługi",
      "title": "Usługi stomatologiczne",
      "subtitle": "Zebraliśmy najważniejsze usługi w prosty sposób, aby łatwiej było zorientować się w zakresie leczenia i przygotować do pierwszej wizyty."
    },
    "pricing": {
      "enabled": true,
      "href": "/cennik",
      "label": "Cennik",
      "title": "Cennik",
      "subtitle": "Przejrzyste informacje o cenach.",
      "intro": "Ceny są orientacyjne i zależą od zakresu usługi.",
      "packages": [
        {
          "name": "Konsultacja stomatologiczna",
          "price": "od 150 zł",
          "features": [
            "ocena problemu",
            "omówienie możliwości leczenia",
            "orientacyjny plan dalszych kroków"
          ]
        },
        {
          "name": "Higienizacja",
          "price": "od 200 zł",
          "features": [
            "skaling i piaskowanie",
            "polerowanie",
            "instruktaż higieny domowej"
          ]
        },
        {
          "name": "Wypełnienie estetyczne",
          "price": "od 250 zł",
          "features": [
            "dobór koloru",
            "odbudowa ubytku",
            "zalecenia po zabiegu"
          ]
        },
        {
          "name": "Wybielanie",
          "price": "od 699 zł",
          "features": [
            "kwalifikacja",
            "bezpieczny przebieg",
            "zalecenia po wybielaniu"
          ]
        }
      ]
    },
    "gallery": {
      "enabled": true,
      "href": "/galeria",
      "label": "Galeria",
      "title": "Gabinet i przykłady pracy",
      "subtitle": "Zobacz zdjęcia gabinetu, detali pracy oraz materiałów wykorzystywanych podczas wizyt."
    },
    "blog": {
      "enabled": true,
      "href": "/blog",
      "label": "Blog",
      "title": "Porady stomatologiczne",
      "subtitle": "Artykuły przygotowane z myślą o pacjentach, którzy chcą lepiej rozumieć leczenie i profilaktykę."
    },
    "faq": {
      "enabled": true,
      "href": "/faq",
      "label": "FAQ",
      "title": "FAQ",
      "subtitle": "Najczęstsze pytania klientów."
    },
    "contact": {
      "enabled": true,
      "href": "/kontakt",
      "label": "Kontakt",
      "title": "Kontakt",
      "subtitle": "Dane kontaktowe i szybki kontakt."
    }
  },
  "navigation": {
    "menuStyle": "dark",
    "logoMode": "mark-text",
    "logoHref": "",
    "showCtaInHeader": true,
    "cta": {
      "label": "Umów wizytę",
      "href": "/kontakt"
    },
    "items": [
      {
        "label": "Start",
        "href": "/#hero",
        "enabled": true
      },
      {
        "label": "Oferta",
        "href": "/#services",
        "enabled": true
      },
      {
        "label": "O mnie",
        "href": "/o-mnie",
        "enabled": true
      },
      {
        "label": "Usługi",
        "href": "/uslugi",
        "enabled": true
      },
      {
        "label": "Cennik",
        "href": "/cennik",
        "enabled": true
      },
      {
        "label": "Galeria",
        "href": "/galeria",
        "enabled": true
      },
      {
        "label": "Blog",
        "href": "/blog",
        "enabled": true
      },
      {
        "label": "FAQ",
        "href": "/faq",
        "enabled": true
      },
      {
        "label": "Mapa",
        "href": "/#map",
        "enabled": true
      },
      {
        "label": "Kontakt",
        "href": "/kontakt",
        "enabled": true,
        "highlight": true
      }
    ],
    "showLandingSectionsInMenu": false,
    "showStandalonePagesInMenu": true,
    "maxLandingLinks": 4,
    "ctaHref": "/kontakt"
  },
  "hero": {
    "eyebrow": "Gabinet stomatologiczny w Łodzi",
    "title": "Stomatologia bez pośpiechu, z jasnym planem leczenia",
    "description": "Pomagamy zadbać o zdrowy uśmiech w spokojnej atmosferze — od kontroli i profilaktyki po leczenie zachowawcze oraz estetykę. Przed zabiegiem wyjaśniamy, co robimy, dlaczego i jaki będzie orientacyjny koszt.",
    "primaryCta": "Umów wizytę",
    "primaryHref": "/kontakt",
    "secondaryCta": "Sprawdź ofertę",
    "secondaryHref": "/uslugi",
    "floatingCardTitle": "Rejestracja pacjentów",
    "floatingCardText": "Zadzwoń, zapytaj o najbliższy termin lub opisz problem przez formularz kontaktowy.",
    "stats": [
      {
        "value": "4.8",
        "label": "ocena Google"
      },
      {
        "value": "25+",
        "label": "opinii pacjentów"
      },
      {
        "value": "Łódź",
        "label": "Józefa Elsnera 19"
      }
    ]
  },
  "stats": [
    {
      "value": 25,
      "suffix": "+",
      "label": "opinii pacjentów"
    },
    {
      "value": 4.8,
      "suffix": "/5",
      "label": "średnia ocena"
    },
    {
      "value": 3,
      "suffix": "+",
      "label": "obszary opieki"
    },
    {
      "value": 24,
      "suffix": "h",
      "label": "odpowiedź na zgłoszenie"
    }
  ],
  "servicesSection": {
    "eyebrow": "Oferta gabinetu",
    "previewTitle": "Najczęstsze potrzeby pacjentów",
    "fullTitle": "Usługi stomatologiczne",
    "lead": "Zebraliśmy najważniejsze usługi w prosty sposób, aby łatwiej było zorientować się w zakresie leczenia i przygotować do pierwszej wizyty.",
    "previewCta": "Zobacz pełną ofertę",
    "cardCta": "Sprawdź szczegóły"
  },
  "services": [
    {
      "slug": "usluga-1",
      "title": "Stomatologia zachowawcza",
      "short": "Leczenie ubytków, wymiana nieszczelnych wypełnień i odbudowa zębów z naciskiem na komfort pacjenta.",
      "shortText": "Leczenie ubytków, wymiana nieszczelnych wypełnień i odbudowa zębów z naciskiem na komfort pacjenta.",
      "description": "Leczenie ubytków, wymiana nieszczelnych wypełnień i odbudowa zębów z naciskiem na komfort pacjenta.",
      "details": "Podczas wizyty oceniamy stan zęba, omawiamy możliwe rozwiązania i dobieramy sposób leczenia do sytuacji klinicznej. Dbamy o czytelną komunikację, estetykę odbudowy oraz spokojny przebieg zabiegu.",
      "price": "od 150 zł",
      "image": "/media/services-1.webp",
      "category": "Leczenie",
      "duration": "30–60 min",
      "heroLead": "Podczas wizyty oceniamy stan zęba, omawiamy możliwe rozwiązania i dobieramy sposób leczenia do sytuacji klinicznej. Dbamy o czytelną komunikację, estetykę odbudowy oraz spokojny przebieg zabiegu.",
      "sections": [],
      "bullets": [
        "kontrola i diagnostyka",
        "leczenie próchnicy",
        "estetyczne wypełnienia"
      ],
      "faq": []
    },
    {
      "slug": "usluga-2",
      "title": "Profilaktyka i higienizacja",
      "short": "Skaling, piaskowanie, polerowanie oraz instruktaż higieny jamy ustnej dopasowany do codziennych nawyków.",
      "shortText": "Skaling, piaskowanie, polerowanie oraz instruktaż higieny jamy ustnej dopasowany do codziennych nawyków.",
      "description": "Skaling, piaskowanie, polerowanie oraz instruktaż higieny jamy ustnej dopasowany do codziennych nawyków.",
      "details": "Regularna profilaktyka pomaga ograniczyć ryzyko próchnicy i problemów z dziąsłami. Po zabiegu pacjent otrzymuje praktyczne zalecenia dotyczące szczoteczki, nici, irygatora i kontroli domowej higieny.",
      "price": "od 200 zł",
      "image": "/media/services-2.webp",
      "category": "Profilaktyka",
      "duration": "45–60 min",
      "heroLead": "Regularna profilaktyka pomaga ograniczyć ryzyko próchnicy i problemów z dziąsłami. Po zabiegu pacjent otrzymuje praktyczne zalecenia dotyczące szczoteczki, nici, irygatora i kontroli domowej higieny.",
      "sections": [],
      "bullets": [
        "skaling i piaskowanie",
        "polerowanie zębów",
        "zalecenia po wizycie"
      ],
      "faq": []
    },
    {
      "slug": "usluga-3",
      "title": "Wybielanie zębów",
      "short": "Rozjaśnienie uśmiechu po wcześniejszej konsultacji i ocenie bezpieczeństwa zabiegu.",
      "shortText": "Rozjaśnienie uśmiechu po wcześniejszej konsultacji i ocenie bezpieczeństwa zabiegu.",
      "description": "Rozjaśnienie uśmiechu po wcześniejszej konsultacji i ocenie bezpieczeństwa zabiegu.",
      "details": "Przed wybielaniem sprawdzamy stan zębów i dziąseł, omawiamy możliwy efekt oraz przeciwwskazania. Zależy nam na naturalnym rezultacie i bezpiecznym przebiegu całej procedury.",
      "price": "od 699 zł",
      "image": "/media/services-3.webp",
      "category": "Estetyka",
      "duration": "60–90 min",
      "heroLead": "Przed wybielaniem sprawdzamy stan zębów i dziąseł, omawiamy możliwy efekt oraz przeciwwskazania. Zależy nam na naturalnym rezultacie i bezpiecznym przebiegu całej procedury.",
      "sections": [],
      "bullets": [
        "kwalifikacja do zabiegu",
        "naturalny efekt",
        "zalecenia pozabiegowe"
      ],
      "faq": []
    }
  ],
  "about": {
    "title": "O gabinecie ERDENTIKA",
    "text": "ERDENTIKA to lokalny gabinet stomatologiczny w Łodzi, w którym ważne są spokojna rozmowa, przejrzysty plan leczenia i szacunek do czasu pacjenta.",
    "pageTitle": "O gabinecie",
    "pageLead": "Tworzymy miejsce, w którym pacjent wie, co będzie wykonane, ile może kosztować leczenie i jakie są kolejne kroki.",
    "paragraphs": [
      "W ERDENTIKA stawiamy na spokojną diagnostykę i jasne wyjaśnienie planu leczenia. Pacjent nie powinien wychodzić z gabinetu z poczuciem niepewności — dlatego omawiamy zarówno zakres zabiegu, jak i zalecenia po wizycie.",
      "Pracujemy z myślą o pacjentach, którzy cenią konkretną komunikację, uporządkowaną organizację wizyt i przyjazną atmosferę. Każda decyzja terapeutyczna powinna być zrozumiała, a nie narzucona.",
      "Gabinet znajduje się przy ul. Józefa Elsnera 19 w Łodzi. Przyjmujemy pacjentów dorosłych oraz rodziny, które chcą zadbać o profilaktykę, leczenie zachowawcze i estetykę uśmiechu."
    ]
  },
  "process": [
    "Krótka rozmowa i rozpoznanie potrzeby",
    "Badanie oraz omówienie możliwych rozwiązań",
    "Ustalenie planu, kosztów i terminu leczenia",
    "Wizyta oraz zalecenia po zabiegu"
  ],
  "beforeAfter": {
    "title": "Efekty leczenia i estetyki",
    "text": "W tej sekcji można pokazać przykłady zmian, np. odbudowę zęba, poprawę estetyki uśmiechu albo efekt higienizacji.",
    "beforeLabel": "Przed wizytą",
    "afterLabel": "Po zabiegu"
  },
  "partnersSection": {
    "showHeader": false,
    "showNames": false,
    "title": "Materiały i współprace",
    "description": "W pracy korzystamy ze sprawdzonych materiałów, nowoczesnych narzędzi i dobrych praktyk gabinetowych."
  },
  "partners": [
    {
      "name": "Materiały stomatologiczne",
      "logo": "/partners/partner-1.svg"
    },
    {
      "name": "Diagnostyka i obrazowanie",
      "logo": "/partners/partner-2.svg"
    },
    {
      "name": "Profilaktyka jamy ustnej",
      "logo": "/partners/partner-3.svg"
    },
    {
      "name": "Laboratorium protetyczne",
      "logo": "/partners/partner-4.svg"
    }
  ],
  "blog": {
    "enabled": true,
    "title": "Porady dla pacjentów",
    "description": "Krótkie, praktyczne wpisy o profilaktyce, przygotowaniu do wizyty i codziennej higienie jamy ustnej.",
    "landingLimit": 3,
    "pageTitle": "Porady stomatologiczne",
    "pageDescription": "Artykuły przygotowane z myślą o pacjentach, którzy chcą lepiej rozumieć leczenie i profilaktykę.",
    "showImages": true,
    "emptyTitle": "Wpisy w przygotowaniu",
    "emptyDescription": "Wkrótce pojawią się krótkie poradniki dotyczące higienizacji, kontroli i dbania o uśmiech po zabiegach.",
    "fallbackImage": "/media/og-image.svg"
  },
  "map": {
    "showHeader": false,
    "title": "ERDENTIKA — Łódź, Józefa Elsnera 19",
    "description": "Gabinet znajduje się w Łodzi, przy ul. Józefa Elsnera 19. Przed wizytą możesz sprawdzić trasę i dane kontaktowe.",
    "query": "ERDENTIKA Józefa Elsnera 19 Łódź",
    "embedUrl": "",
    "height": 420
  },
  "pricing": [
    {
      "name": "Konsultacja stomatologiczna",
      "price": "od 150 zł",
      "features": [
        "ocena problemu",
        "omówienie możliwości leczenia",
        "orientacyjny plan dalszych kroków"
      ]
    },
    {
      "name": "Higienizacja",
      "price": "od 200 zł",
      "features": [
        "skaling i piaskowanie",
        "polerowanie",
        "instruktaż higieny domowej"
      ]
    },
    {
      "name": "Wypełnienie estetyczne",
      "price": "od 250 zł",
      "features": [
        "dobór koloru",
        "odbudowa ubytku",
        "zalecenia po zabiegu"
      ]
    },
    {
      "name": "Wybielanie",
      "price": "od 699 zł",
      "features": [
        "kwalifikacja",
        "bezpieczny przebieg",
        "zalecenia po wybielaniu"
      ]
    }
  ],
  "faq": [
    [
      "Jak umówić pierwszą wizytę?",
      "Najprościej zadzwonić pod numer podany na stronie albo skorzystać z formularza kontaktowego. W wiadomości warto krótko opisać problem i podać preferowane godziny kontaktu."
    ],
    [
      "Czy przed leczeniem poznam orientacyjny koszt?",
      "Tak. Po badaniu omawiamy zakres leczenia i przedstawiamy orientacyjny koszt. W bardziej złożonych przypadkach plan może wymagać dodatkowej diagnostyki."
    ],
    [
      "Czy higienizacja jest bolesna?",
      "U większości pacjentów zabieg jest dobrze tolerowany. Przy większej nadwrażliwości informujemy, jak można zwiększyć komfort wizyty."
    ],
    [
      "Jak często warto robić przegląd stomatologiczny?",
      "Najczęściej zaleca się kontrolę co 6 miesięcy, ale częstotliwość zależy od stanu zębów, dziąseł i indywidualnych zaleceń lekarza."
    ],
    [
      "Czy mogę przyjść tylko na konsultację?",
      "Tak. Konsultacja pozwala spokojnie omówić problem, sprawdzić możliwe rozwiązania i zdecydować, czy oraz kiedy rozpocząć leczenie."
    ]
  ],
  "reviews": [
    {
      "author": "Anna",
      "rating": 5,
      "text": "Bardzo spokojna atmosfera i jasne wyjaśnienie, co będzie robione. Czułam, że mam wpływ na decyzję o leczeniu."
    },
    {
      "author": "Marek",
      "rating": 5,
      "text": "Konkretny kontakt, termin bez niepotrzebnego przeciągania i dokładne omówienie kosztów przed zabiegiem."
    },
    {
      "author": "Katarzyna",
      "rating": 5,
      "text": "Profesjonalnie i po ludzku. Duży plus za cierpliwe odpowiedzi na pytania oraz zalecenia po wizycie."
    }
  ],
  "social": [
    {
      "name": "Facebook",
      "href": "https://facebook.com",
      "icon": "/social/facebook.png"
    },
    {
      "name": "Instagram",
      "href": "https://instagram.com",
      "icon": "/social/instagram.png"
    },
    {
      "name": "Google Maps",
      "href": "https://maps.google.com",
      "icon": "/social/google-maps.png"
    }
  ],
  "gallerySection": {
    "title": "Gabinet i przykłady pracy",
    "description": "Zobacz zdjęcia gabinetu, detali pracy oraz materiałów wykorzystywanych podczas wizyt."
  },
  "galleryItems": [
    {
      "title": "Gabinet ERDENTIKA",
      "category": "Miejsce",
      "description": "Jasna, uporządkowana przestrzeń przygotowana z myślą o spokojnej wizycie.",
      "alt": "Wnętrze gabinetu stomatologicznego ERDENTIKA w Łodzi"
    },
    {
      "title": "Profilaktyka i higienizacja",
      "category": "Usługa",
      "description": "Przykład obszaru pracy związanego z profilaktyką i higieną jamy ustnej.",
      "alt": "Stanowisko do higienizacji i profilaktyki stomatologicznej"
    },
    {
      "title": "Detale pracy stomatologicznej",
      "category": "Detal",
      "description": "Narzędzia i materiały używane podczas codziennej pracy gabinetu.",
      "alt": "Detal narzędzi stomatologicznych w gabinecie"
    }
  ],
  "galleryOptionsHelp": {
    "layout": [
      "featured — najlepsze na landing page: jedno duże zdjęcie + mniejsze kafle",
      "grid — równa siatka, spokojny układ",
      "masonry — portfolio z dynamicznym układem",
      "slider — poziomy pasek zdjęć"
    ],
    "columns": [
      "2",
      "3",
      "4"
    ],
    "aspect": [
      "square — kwadrat",
      "photo — klasyczne 4:3",
      "wide — szerokie",
      "portrait — pionowe"
    ],
    "booleans": "true = włączone, false = wyłączone"
  },
  "name": "ERDENTIKA",
  "businessType": "dentysta",
  "city": "Łódź",
  "slug": "erdentika",
  "seo": {
    "title": "ERDENTIKA — dentysta Łódź",
    "description": "ERDENTIKA to kameralny gabinet stomatologiczny w Łodzi, w którym pacjent otrzymuje spokojne wyjaśnienie planu leczenia, jasną informację o kosztach i opiekę dopasowaną do swoich potrzeb."
  },
  "colors": {
    "primary": "#0ea5e9",
    "secondary": "#e0f2fe",
    "accent": "#14b8a6"
  },
  "brand": {
    "name": "ERDENTIKA",
    "logoText": "E"
  },
  "nav": [
    [
      "Start",
      "/#hero"
    ],
    [
      "Oferta",
      "/#services"
    ],
    [
      "O mnie",
      "/o-mnie"
    ],
    [
      "Usługi",
      "/uslugi"
    ],
    [
      "Cennik",
      "/cennik"
    ],
    [
      "Galeria",
      "/galeria"
    ],
    [
      "Blog",
      "/blog"
    ],
    [
      "FAQ",
      "/faq"
    ],
    [
      "Mapa",
      "/#map"
    ],
    [
      "Kontakt",
      "/kontakt"
    ]
  ],
  "address": "Józefa Elsnera 19, 92-504 Łódź",
  "phone": "507 221 375",
  "email": "kontakt@erdentika.pl",
  "facebookUrl": "https://facebook.com",
  "instagramUrl": "https://instagram.com",
  "contact": {
    "cta": "Umów wizytę",
    "address": "Józefa Elsnera 19, 92-504 Łódź",
    "phone": "507 221 375",
    "email": "kontakt@erdentika.pl"
  },
  "gallery": [
    "/media/gallery-1.webp",
    "/media/gallery-2.webp",
    "/media/gallery-3.webp"
  ],
  "socialLinks": [
    {
      "name": "Facebook",
      "href": "https://facebook.com",
      "icon": "/social/facebook.png"
    },
    {
      "name": "Instagram",
      "href": "https://instagram.com",
      "icon": "/social/instagram.png"
    },
    {
      "name": "Google Maps",
      "href": "https://maps.google.com",
      "icon": "/social/google-maps.png"
    }
  ]
} as const;
