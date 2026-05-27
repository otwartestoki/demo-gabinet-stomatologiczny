export const MEDIA_SCHEMA_VERSION = '3.0.0';

export const ASSET_TYPES = {
  photo: 'photo',
  background: 'background',
  logo: 'logo',
  icon: 'icon',
  social: 'social',
};

export function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

export function isEnabled(cfg, section) {
  return cfg?.sections?.enabled?.[section] !== false;
}

export function isPageEnabled(cfg, page) {
  return cfg?.pages?.[page]?.enabled !== false;
}

export function getGalleryTargets(cfg) {
  const gallery = safeArray(cfg?.media?.gallery);
  const count = Math.max(gallery.length, safeArray(cfg?.galleryItems).length, 3);
  return Array.from({ length: count }, (_, i) => gallery[i] || `/media/gallery-${i + 1}.webp`);
}

export function buildMediaManifest(cfg) {
  const business = cfg.business || {};
  const theme = cfg.theme || {};
  const preset = cfg.preset || {};
  const media = cfg.media || {};
  const assets = [];

  const add = (asset) => assets.push({
    required: true,
    priority: 'MUST HAVE',
    format: 'webp',
    ...asset,
  });

  // BRANDING — zawsze wymagane
  add({
    id: 'logo-light',
    section: 'branding',
    type: ASSET_TYPES.logo,
    format: 'svg',
    target: media.logoLight || '/media/logo-light.svg',
    aspect: 'transparent SVG / horizontal logo / light text version',
    usage: 'jasna wersja logo do ciemnego headera, stopki i wariantów na ciemnym tle',
  });

  add({
    id: 'logo-dark',
    section: 'branding',
    type: ASSET_TYPES.logo,
    format: 'svg',
    target: media.logoDark || '/media/logo-dark.svg',
    aspect: 'transparent SVG / horizontal logo / dark text version',
    usage: 'ciemna wersja logo do jasnego tła',
  });

  add({
    id: 'logo-mark',
    section: 'branding',
    type: ASSET_TYPES.logo,
    format: 'svg',
    target: media.logoMark || '/media/logo-mark.svg',
    aspect: 'transparent SVG / square symbol only',
    usage: 'sam znak marki bez tekstu: favicon, ikona aplikacji, małe miejsca w UI',
  });

  add({
    id: 'favicon',
    section: 'branding',
    type: ASSET_TYPES.icon,
    format: 'png',
    target: '/favicon.png',
    aspect: '512x512 square icon based on logo-mark',
    usage: 'favicon i app icon, uproszczony znak marki bez tekstu',
  });

  add({
    id: 'og-image',
    section: 'branding',
    type: ASSET_TYPES.social,
    format: 'jpg',
    target: media.ogImage || '/media/og-image.jpg',
    aspect: '1200x630 social preview',
    usage: 'grafika udostępniania w social media i komunikatorach, spójna z hero i logo',
  });

  if (isEnabled(cfg, 'hero')) {
    add({ id: 'hero', section: 'hero', type: ASSET_TYPES.photo, target: media.hero || '/media/hero.webp', aspect: '16:10 desktop / wide hero', usage: 'główne zdjęcie hero, z miejscem pod tekst i bez dominującego obiektu' });
    add({ id: 'hero-mobile', section: 'hero', type: ASSET_TYPES.photo, required: false, priority: 'NICE TO HAVE', target: media.heroMobile || '/media/hero-mobile.webp', aspect: '4:5 mobile hero crop', usage: 'mobilny kadr hero, czytelny na telefonie' });
  }

  // ABOUT — osobno landing i osobno podstrona /o-mnie
  if (isEnabled(cfg, 'about')) {
    add({
      id: 'about-section',
      section: 'about',
      type: ASSET_TYPES.photo,
      target: media.about || '/media/about.webp',
      aspect: '4:3 photo',
      usage: 'zdjęcie sekcji O mnie/O firmie na landing page: wnętrze, detal pracy albo spokojna obsługa',
    });
  }

  if (isPageEnabled(cfg, 'about')) {
    add({
      id: 'about-page-hero',
      section: 'aboutPage',
      type: ASSET_TYPES.photo,
      target: media.aboutPageHero || '/media/about-page-hero.webp',
      aspect: '16:9 or 16:10 wide photo',
      usage: 'główna grafika na osobną podstronę /o-mnie; bardziej opisowa, budująca zaufanie, z miejscem pod nagłówek strony',
    });

    add({
      id: 'about-page-detail',
      section: 'aboutPage',
      type: ASSET_TYPES.photo,
      required: false,
      priority: 'NICE TO HAVE',
      target: media.aboutPageDetail || '/media/about-page-detail.webp',
      aspect: '4:3 photo / detail crop',
      usage: 'dodatkowe zdjęcie detalu na podstronę /o-mnie: sprzęt, wnętrze, dłonie przy pracy, spokojny lokalny detal',
    });
  }

  if (isEnabled(cfg, 'services')) {
    const services = safeArray(cfg.services);
    services.slice(0, Math.max(services.length, 3)).forEach((service, i) => {
      add({ id: `service-${i + 1}`, section: 'services', type: ASSET_TYPES.photo, required: false, priority: 'NICE TO HAVE', target: `/media/services/service-${i + 1}.webp`, aspect: '4:3 service card', usage: `zdjęcie do usługi: ${service?.title || `Usługa ${i + 1}`}` });
    });
  }

  if (isEnabled(cfg, 'gallery')) {
    getGalleryTargets(cfg).forEach((target, i) => {
      add({ id: `gallery-${i + 1}`, section: 'gallery', type: ASSET_TYPES.photo, target, aspect: cfg?.preset?.gallery?.aspect || 'photo 4:3', usage: `zdjęcie galerii ${i + 1}, spójne z pozostałymi kadrami` });
    });
  }

  if (isEnabled(cfg, 'beforeAfter')) {
    add({ id: 'before', section: 'beforeAfter', type: ASSET_TYPES.photo, target: media.before || '/media/before.webp', aspect: 'same crop as after', usage: 'zdjęcie PRZED do slidera porównawczego' });
    add({ id: 'after', section: 'beforeAfter', type: ASSET_TYPES.photo, target: media.after || '/media/after.webp', aspect: 'same crop as before', usage: 'zdjęcie PO do slidera porównawczego' });
  }

  if (isEnabled(cfg, 'partners')) {
    const partners = safeArray(cfg.partners);
    const minCount = Math.max(partners.length, cfg?.partnersSection?.minItems || 6);
    for (let i = 0; i < minCount; i++) {
      const partner = partners[i] || {};
      add({
        id: `partner-${i + 1}`,
        section: 'partners',
        type: ASSET_TYPES.logo,
        format: 'svg',
        target: partner.logo || `/media/partners/partner-${i + 1}.svg`,
        aspect: 'transparent SVG logo, horizontal or compact',
        usage: `logo do karuzeli współpracy: ${partner.name || `Partner ${i + 1}`}`,
      });
    }
    add({ id: 'partners-background', section: 'partners', type: ASSET_TYPES.background, required: false, priority: 'NICE TO HAVE', target: '/media/backgrounds/partners-bg.webp', aspect: '21:9 very soft background', usage: 'opcjonalne subtelne tło pod karuzelę partnerów' });
  }

  if (isEnabled(cfg, 'cta')) {
    add({ id: 'cta-bg', section: 'cta', type: ASSET_TYPES.background, required: false, priority: 'NICE TO HAVE', target: media?.backgrounds?.ctaBackground || '/media/backgrounds/cta-bg.webp', aspect: '21:9 soft background', usage: 'subtelne tło CTA, bez mocnych obiektów' });
  }

  if (isEnabled(cfg, 'contact')) {
    add({ id: 'contact', section: 'contact', type: ASSET_TYPES.photo, target: media.contact || '/media/contact.webp', aspect: '4:3 contact/location photo', usage: 'kontakt: wejście, recepcja, lokalny detal lub spokojny kadr miejsca' });
  }

  return {
    version: MEDIA_SCHEMA_VERSION,
    generatedFrom: 'luminso.config.jsonc',
    business: { name: business.name || '', type: business.type || '', city: business.city || '' },
    theme: { primary: theme.primary || '', secondary: theme.secondary || '', accent: theme.accent || '' },
    preset: { name: preset.name || '', description: preset.description || '' },
    assets,
  };
}
