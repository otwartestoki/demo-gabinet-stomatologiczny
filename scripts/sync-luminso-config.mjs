import fs from "node:fs";
import path from "node:path";
import { parse } from "jsonc-parser";

const root = process.cwd();
const cfgPath = path.join(root, "luminso.config.jsonc");
if (!fs.existsSync(cfgPath)) {
  console.error("Brak luminso.config.jsonc");
  process.exit(1);
}

const cfg = parse(fs.readFileSync(cfgPath, "utf8"));
const j = (v) => JSON.stringify(v, null, 2);
const write = (file, content) => {
  const full = path.join(root, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trimStart() + "\n", "utf8");
};

const business = cfg.business || {};
const theme = cfg.theme || {};
const name = business.name || cfg.name || "Luminso";
const businessType = business.type || cfg.businessType || "";
const city = business.city || cfg.city || "";
const colors = {
  primary: theme.primary || "#0ea5e9",
  secondary: theme.secondary || "#e0f2fe",
  accent: theme.accent || "#14b8a6",
};

const logo = cfg.media?.logo || {};
const logoPath =
  logo.src || logo.light || logo.dark || (typeof logo === "string" ? logo : "") || "/media/brand/logo.png";

const galleryImages = Array.isArray(cfg.media?.gallery)
  ? cfg.media.gallery
  : ["/media/gallery-1.webp", "/media/gallery-2.webp", "/media/gallery-3.webp"];

const media = {
  logo: { light: logoPath, dark: logoPath, alt: logo.alt || `Logo ${name}` },
  openGraph: { default: cfg.media?.hero || "/media/hero.webp" },
  images: {
    hero: cfg.media?.hero || "/media/hero.webp",
    about: cfg.media?.about || "/media/about.webp",
    services: cfg.media?.services || cfg.media?.hero || "/media/hero.webp",
    pricing: cfg.media?.pricing || "/media/pricing.webp",
    contact: cfg.media?.contact || "/media/contact.webp",
    before: cfg.media?.before || "/media/before.webp",
    after: cfg.media?.after || "/media/after.webp",
  },
  gallery: galleryImages,
};

const p = cfg.pages || {};
const pages = {
  landing: { enabled: true, href: "/", label: "Start" },
  about: {
    enabled: p.about?.enabled ?? true,
    href: p.about?.href || p.about?.slug || "/o-mnie",
    label: p.about?.label || "O mnie",
    title: p.about?.title || cfg.about?.pageTitle || `O ${name}`,
    subtitle: p.about?.subtitle || cfg.about?.pageLead || cfg.about?.text || cfg.description || "",
    lead: p.about?.lead || cfg.about?.pageLead || cfg.about?.text || cfg.description || "",
    blocks: p.about?.blocks || [],
  },
  services: {
    enabled: p.services?.enabled ?? true,
    href: p.services?.href || p.services?.slug || "/uslugi",
    label: p.services?.label || "Usługi",
    title: p.services?.title || cfg.servicesSection?.fullTitle || "Usługi",
    subtitle: p.services?.subtitle || cfg.servicesSection?.lead || "Poznaj zakres usług.",
  },
  pricing: {
    enabled: p.pricing?.enabled ?? true,
    href: p.pricing?.href || p.pricing?.slug || "/cennik",
    label: p.pricing?.label || "Cennik",
    title: p.pricing?.title || "Cennik",
    subtitle: p.pricing?.subtitle || "Przejrzyste informacje o cenach.",
    intro: p.pricing?.intro || "Ceny są orientacyjne i zależą od zakresu usługi.",
    packages: p.pricing?.packages || cfg.pricing || [],
  },
  gallery: {
    enabled: p.gallery?.enabled ?? true,
    href: p.gallery?.href || p.gallery?.slug || "/galeria",
    label: p.gallery?.label || "Galeria",
    title: p.gallery?.title || cfg.gallerySection?.title || "Galeria",
    subtitle: p.gallery?.subtitle || cfg.gallerySection?.description || "",
  },
  blog: {
    enabled: cfg.blog?.enabled ?? true,
    href: p.blog?.href || p.blog?.slug || "/blog",
    label: p.blog?.label || "Blog",
    title: p.blog?.title || cfg.blog?.pageTitle || cfg.blog?.title || "Blog",
    subtitle: p.blog?.subtitle || cfg.blog?.pageDescription || cfg.blog?.description || "",
  },
  faq: {
    enabled: p.faq?.enabled ?? true,
    href: p.faq?.href || p.faq?.slug || "/faq",
    label: p.faq?.label || "FAQ",
    title: p.faq?.title || "FAQ",
    subtitle: p.faq?.subtitle || "Najczęstsze pytania klientów.",
  },
  contact: {
    enabled: p.contact?.enabled ?? true,
    href: p.contact?.href || p.contact?.slug || "/kontakt",
    label: p.contact?.label || "Kontakt",
    title: p.contact?.title || "Kontakt",
    subtitle: p.contact?.subtitle || "Dane kontaktowe i szybki kontakt.",
  },
};

const navigationConfig = cfg.navigation || {};
const defaultNav = [
  { label: "Start", href: "/#hero", enabled: true },
  { label: "Oferta", href: "/#services", enabled: true },
  ...["about", "services", "pricing", "gallery", "blog", "faq", "contact"].map((key) => ({
    label: pages[key].label,
    href: pages[key].href,
    enabled: pages[key].enabled,
  })),
];

const navigation = {
  menuStyle: navigationConfig.menuStyle || "dark",
  menuLayout: navigationConfig.menuLayout || "default",
  logoMode: navigationConfig.logoMode || "mark-text",
  logoHref: navigationConfig.logoHref || "/",
  showCtaInHeader: navigationConfig.showCtaInHeader ?? true,
  cta: navigationConfig.cta || { label: cfg.ctaLabel || "Kontakt", href: "/kontakt" },
  items: navigationConfig.items || defaultNav,
  showLandingSectionsInMenu: navigationConfig.showLandingSectionsInMenu ?? false,
  maxLandingLinks: navigationConfig.maxLandingLinks ?? 4,
  showStandalonePagesInMenu: navigationConfig.showStandalonePagesInMenu ?? true,
  ctaHref: navigationConfig.ctaHref || navigationConfig.cta?.href || "/kontakt",
};

const normalizeService = (service, index) => ({
  slug: service.slug || `usluga-${index + 1}`,
  title: service.title || service.name || `Usługa ${index + 1}`,
  short: service.short || service.shortText || service.description || "",
  shortText: service.shortText || service.short || service.description || "",
  description: service.description || service.short || service.shortText || "",
  details: service.details || service.heroLead || service.long || service.description || service.short || service.shortText || "",
  price: service.price || "",
  image: service.image || `/media/services-${index + 1}.webp`,
  category: service.category || "Usługa",
  duration: service.duration || "",
  heroLead: service.heroLead || service.details || service.description || service.short || service.shortText || "",
  sections: service.sections || [],
  bullets: service.bullets || service.features || [],
  faq: service.faq || [],
});

const services = Array.isArray(cfg.services) ? cfg.services.map(normalizeService) : [];

const galleryItems = (cfg.galleryItems || galleryImages).map((item, index) => {
  if (typeof item === "string") {
    return { title: `Zdjęcie ${index + 1}`, category: "Galeria", description: "", alt: `${name} — zdjęcie ${index + 1}`, src: item, image: item };
  }
  const src = item.src || item.image || galleryImages[index] || `/media/gallery-${index + 1}.webp`;
  return { ...item, src, image: item.image || src };
});

const content = {
  hero: cfg.hero || {},
  stats: cfg.stats || [],
  servicesSection: cfg.servicesSection || {},
  services,
  about: {
    title: cfg.about?.title || `O ${name}`,
    text: cfg.about?.text || cfg.description || "",
    pageTitle: cfg.about?.pageTitle || pages.about.title,
    pageLead: cfg.about?.pageLead || pages.about.subtitle,
    paragraphs: cfg.about?.paragraphs || [cfg.about?.text || cfg.description || ""],
  },
  beforeAfter: cfg.beforeAfter || {},
  gallery: {
    title: cfg.gallerySection?.title || "Galeria",
    description: cfg.gallerySection?.description || "",
    items: galleryItems,
  },
  pricing: cfg.pricing || pages.pricing.packages || [],
  process: cfg.process || [],
  faq: Array.isArray(cfg.faq) ? cfg.faq.map((item) => Array.isArray(item) ? { q: item[0], a: item[1] } : item) : [],
};

const presetConfig = cfg.preset || {};
const sectionsConfig = cfg.sections || {};
const sectionOrder = sectionsConfig.order || presetConfig.sectionOrder || ["hero","partners","stats","services","about","process","beforeAfter","gallery","blog","reviews","faq","cta","map","contact"];
const preset = {
  ...presetConfig,
  gallery: presetConfig.gallery || { layout: "slider", columns: 3, aspect: "square", showCaptions: false, showCategories: false, enableLightbox: true, enableFilters: false },
  galleryPage: presetConfig.galleryPage || presetConfig.gallery || { layout: "masonry", columns: 3, aspect: "photo", showCaptions: true, showCategories: true, enableLightbox: true, enableFilters: true },
  sectionOrder,
  sectionBackgrounds: sectionsConfig.backgrounds || presetConfig.sectionBackgrounds || {},
  hero: { ...(presetConfig.hero || {}), image: media.images.hero, imageAlt: presetConfig.hero?.imageAlt || name },
};

const site = {
  ...cfg,
  name,
  business,
  businessType,
  city,
  slug: cfg.slug || name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
  description: cfg.description || "",
  seo: cfg.seo || { title: `${name} — ${businessType} ${city}`.trim(), description: cfg.description || "" },
  theme,
  colors,
  brand: { name, logoText: business.logoText || cfg.brand?.logoText || name.slice(0, 1) },
  nav: navigation.items.filter((item) => item.enabled !== false).map((item) => [item.label, item.href]),
  ctaLabel: cfg.ctaLabel || navigation.cta.label,
  address: business.address || "",
  phone: business.phone || "",
  email: business.email || "",
  facebookUrl: business.facebookUrl || "",
  instagramUrl: business.instagramUrl || "",
  contact: { cta: cfg.ctaLabel || navigation.cta.label, address: business.address || "", phone: business.phone || "", email: business.email || "" },
  pages,
  media,
  services,
  about: content.about,
  gallery: galleryImages,
  faq: Array.isArray(cfg.faq) ? cfg.faq.map((item) => Array.isArray(item) ? item : [item.q, item.a]) : [],
  socialLinks: cfg.socialLinks || cfg.social || [],
};

const landingTypes = ["hero","partners","stats","services","about","process","beforeAfter","gallery","blog","reviews","faq","cta","map","contact"];
const sectionEnabled = sectionsConfig.enabled || {};
const landingSections = sectionOrder.filter((type) => landingTypes.includes(type)).map((type) => ({
  type,
  enabled: sectionEnabled[type] ?? true,
  navLabel: type === "beforeAfter" ? "Przed/po" : type[0].toUpperCase() + type.slice(1),
  anchor: type === "beforeAfter" ? "before-after" : type,
}));

const standalonePages = ["about","services","pricing","gallery","blog","faq","contact"].map((key) => ({
  type: key,
  enabled: pages[key].enabled !== false,
  href: pages[key].href,
  path: pages[key].href,
  label: pages[key].label,
  navLabel: pages[key].label,
}));

write("src/config/site.ts", `export const preset = ${j(preset)} as const;\n\nexport const site = ${j(site)} as const;`);
write("src/config/media.ts", `import { site } from "./site";\n\nexport const media = site.media;`);
write("src/config/pages.ts", `import { site } from "./site";\n\nexport const pages = site.pages;`);
write("src/config/content.ts", `import { content } from "@/data/content";\n\nexport { content };`);
write("src/data/content.ts", `export const content = ${j(content)} as const;\n\nexport type ServiceItem = (typeof content.services)[number];\n\nexport function getServiceBySlug(slug: string) {\n  return content.services.find((service) => service.slug === slug);\n}\n\nexport const googleReviewsFallback = ${j((cfg.googleReviews?.fallback || []).map((r) => ({ name: r.name || r.author || "Pacjent", rating: r.rating || 5, text: r.text || "", date: r.date || "" })))} as const;`);
write("src/config/template.ts", `export type LandingSectionType =\n  | 'hero'\n  | 'partners'\n  | 'stats'\n  | 'services'\n  | 'about'\n  | 'process'\n  | 'beforeAfter'\n  | 'gallery'\n  | 'blog'\n  | 'reviews'\n  | 'faq'\n  | 'cta'\n  | 'map'\n  | 'contact';\n\nexport type StandalonePageType = 'about' | 'services' | 'pricing' | 'gallery' | 'blog' | 'faq' | 'contact';\n\nexport const landingSections = ${j(landingSections)} as const;\nexport const standalonePages = ${j(standalonePages)} as const;\nexport const navigation = ${j(navigation)} as const;`);
write("src/config/sections.ts", `import { preset } from './site';\nimport type { LandingSectionType } from './template';\n\nexport const sectionVisibility: Record<LandingSectionType, boolean> = {\n${landingTypes.map((type) => `  ${JSON.stringify(type)}: ${(sectionEnabled[type] ?? true) ? "true" : "false"},`).join("\n")}\n};\n\nexport const sections = preset.sectionOrder\n  .filter((type): type is LandingSectionType => type in sectionVisibility)\n  .map((type) => ({ type, enabled: sectionVisibility[type] }));`);

console.log("OK: treści wygenerowane z luminso.config.jsonc");
