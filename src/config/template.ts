export type LandingSectionType =
  | 'hero'
  | 'partners'
  | 'stats'
  | 'services'
  | 'about'
  | 'process'
  | 'beforeAfter'
  | 'gallery'
  | 'blog'
  | 'reviews'
  | 'faq'
  | 'cta'
  | 'map'
  | 'contact';

export type StandalonePageType = 'about' | 'services' | 'pricing' | 'gallery' | 'blog' | 'faq' | 'contact';

export const landingSections = [
  {
    "type": "hero",
    "enabled": true,
    "navLabel": "Hero",
    "anchor": "hero"
  },
  {
    "type": "partners",
    "enabled": true,
    "navLabel": "Partners",
    "anchor": "partners"
  },
  {
    "type": "stats",
    "enabled": true,
    "navLabel": "Stats",
    "anchor": "stats"
  },
  {
    "type": "services",
    "enabled": true,
    "navLabel": "Services",
    "anchor": "services"
  },
  {
    "type": "about",
    "enabled": true,
    "navLabel": "About",
    "anchor": "about"
  },
  {
    "type": "process",
    "enabled": true,
    "navLabel": "Process",
    "anchor": "process"
  },
  {
    "type": "beforeAfter",
    "enabled": true,
    "navLabel": "Przed/po",
    "anchor": "before-after"
  },
  {
    "type": "gallery",
    "enabled": true,
    "navLabel": "Gallery",
    "anchor": "gallery"
  },
  {
    "type": "blog",
    "enabled": true,
    "navLabel": "Blog",
    "anchor": "blog"
  },
  {
    "type": "reviews",
    "enabled": true,
    "navLabel": "Reviews",
    "anchor": "reviews"
  },
  {
    "type": "faq",
    "enabled": true,
    "navLabel": "Faq",
    "anchor": "faq"
  },
  {
    "type": "cta",
    "enabled": true,
    "navLabel": "Cta",
    "anchor": "cta"
  },
  {
    "type": "map",
    "enabled": true,
    "navLabel": "Map",
    "anchor": "map"
  },
  {
    "type": "contact",
    "enabled": true,
    "navLabel": "Contact",
    "anchor": "contact"
  }
] as const;
export const standalonePages = [
  {
    "type": "about",
    "enabled": true,
    "href": "/o-mnie",
    "path": "/o-mnie",
    "label": "O mnie",
    "navLabel": "O mnie"
  },
  {
    "type": "services",
    "enabled": true,
    "href": "/uslugi",
    "path": "/uslugi",
    "label": "Usługi",
    "navLabel": "Usługi"
  },
  {
    "type": "pricing",
    "enabled": true,
    "href": "/cennik",
    "path": "/cennik",
    "label": "Cennik",
    "navLabel": "Cennik"
  },
  {
    "type": "gallery",
    "enabled": true,
    "href": "/galeria",
    "path": "/galeria",
    "label": "Galeria",
    "navLabel": "Galeria"
  },
  {
    "type": "blog",
    "enabled": true,
    "href": "/blog",
    "path": "/blog",
    "label": "Blog",
    "navLabel": "Blog"
  },
  {
    "type": "faq",
    "enabled": true,
    "href": "/faq",
    "path": "/faq",
    "label": "FAQ",
    "navLabel": "FAQ"
  },
  {
    "type": "contact",
    "enabled": true,
    "href": "/kontakt",
    "path": "/kontakt",
    "label": "Kontakt",
    "navLabel": "Kontakt"
  }
] as const;
export const navigation = {
  "menuStyle": "dark",
  "menuLayout": "default",
  "logoMode": "mark-text",
  "logoHref": "/",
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
  "maxLandingLinks": 4,
  "showStandalonePagesInMenu": true,
  "ctaHref": "/kontakt"
} as const;
