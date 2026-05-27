import fs from 'node:fs';
import path from 'node:path';
import { readJsonc, slugify } from './jsonc-utils.mjs';

const root = process.cwd();
const configPath = path.join(root, 'luminso.config.jsonc');
const outDir = path.join(root, 'generated');
const mdPath = path.join(outDir, 'image-prompts.md');
const jsonPath = path.join(outDir, 'image-prompts.json');

if (!fs.existsSync(configPath)) {
  console.error('Brak pliku luminso.config.jsonc w głównym katalogu projektu.');
  console.error('Uruchom z katalogu projektu, np.: node scripts/generate-image-prompts.mjs');
  process.exit(1);
}

const cfg = readJsonc(configPath);
fs.mkdirSync(outDir, { recursive: true });

const business = cfg.business || {};
const theme = cfg.theme || {};
const preset = cfg.preset || {};
const media = cfg.media || {};
const sections = cfg.sections || {};
const sectionOrder = Array.isArray(sections.order) ? sections.order : [];
const enabled = sections.enabled || {};
const services = Array.isArray(cfg.services) ? cfg.services : [];

const brand = {
  name: business.name || cfg.name || 'firma',
  type: business.type || cfg.businessType || 'lokalna firma',
  city: business.city || cfg.city || '',
  address: business.address || cfg.address || '',
  logoText: business.logoText || cfg.brand?.logoText || '',
  primary: theme.primary || cfg.colors?.primary || '#111827',
  secondary: theme.secondary || cfg.colors?.secondary || '#f3f4f6',
  accent: theme.accent || cfg.colors?.accent || '#64748b',
  background: theme.background || '#ffffff',
  foreground: theme.foreground || '#111827',
  styleName: preset.name || 'naturalny styl firmowy',
  styleDescription: preset.description || '',
  decorative: preset.decorative || 'none',
  radius: preset.radius || 'rounded',
  heroVariant: preset.heroVariant || 'classic',
  galleryAspect: preset.gallery?.aspect || 'photo',
};

const randomSets = {
  camera: [
    'natural documentary photo, miękkie światło dzienne, realistyczna perspektywa',
    'editorial photo for a small local business website, natural light, shallow depth of field',
    'real-life reportage style, clean composition, authentic location, no stock-photo feeling',
    'premium but simple website photography, soft contrast, realistic colors',
  ],
  composition: [
    'ujęcie zza ramienia, bez patrzenia prosto w obiektyw',
    'lekki kadr z boku, dużo spokojnej przestrzeni po jednej stronie',
    'naturalny detal na pierwszym planie i rozmyte tło miejsca pracy',
    'symetryczny, spokojny kadr z dużą ilością światła',
    'ujęcie z poziomu człowieka, bez sztucznej perspektywy i bez efektu reklamy stockowej',
  ],
  mood: [
    'spokojny, profesjonalny klimat',
    'jasny, lokalny i wiarygodny charakter',
    'ciepła, naturalna atmosfera bez przesady',
    'czysty, uporządkowany, nowoczesny klimat',
    'subtelnie premium, ale nadal zwyczajnie i prawdziwie',
  ],
  backgrounds: [
    'fragment wnętrza firmy w tle',
    'recepcja, stanowisko pracy albo naturalny detal branżowy w tle',
    'jasna ściana, fragment wyposażenia i spokojna głębia ostrości',
    'miejsce pracy pokazane dyskretnie, bez chaosu i bez przypadkowych napisów',
  ],
  light: [
    'miękkie światło dzienne z okna',
    'neutralne światło wnętrza, bez mocnych cieni',
    'jasny poranek, delikatny kontrast',
    'światło naturalne zmieszane z subtelnym oświetleniem wnętrza',
  ],
};

function pick(list, seedText) {
  if (!Array.isArray(list) || list.length === 0) return '';
  let h = 0;
  const text = String(seedText || '');
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return list[h % list.length];
}

function extFromTarget(target, fallback = '.webp') {
  const ext = path.extname(String(target || '')).toLowerCase();
  return ext || fallback;
}

function normalizeTarget(target, fallback) {
  return target || fallback;
}

function publicSavePath(target) {
  const clean = String(target || '').replace(/^\//, '');
  return clean.startsWith('public/') ? clean : `public/${clean}`;
}

function serviceSlug(service, index) {
  return service.slug || slugify(service.title || service.name || `usluga-${index + 1}`);
}

function inferLightDarkBackgroundTarget(kind) {
  const bg = media.backgrounds || {};
  if (kind === 'light') {
    return bg.light || bg.sectionLight || bg.lightBackground || '/media/backgrounds/section-bg-light.webp';
  }
  return bg.dark || bg.sectionDark || bg.darkBackground || '/media/backgrounds/section-bg-dark.webp';
}

function globalRulesFor(assetKind) {
  const rules = [
    'fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa',
    'bez napisów, bez watermarków, bez tekstu na grafice',
    'bez CGI, bez 3D, bez sztucznego renderu, bez plastikowego retuszu',
    'bez agresywnej reklamy, bez kolażu, bez ramki, bez mockupu UI',
    `kolory subtelnie zgodne z marką: primary ${brand.primary}, secondary ${brand.secondary}, accent ${brand.accent}`,
    `styl strony: ${brand.styleName}${brand.styleDescription ? ` — ${brand.styleDescription}` : ''}`,
    `charakter układu: radius ${brand.radius}, dekoracje ${brand.decorative}, hero ${brand.heroVariant}`,
  ];

  if (assetKind !== 'logo') {
    rules.push('naturalni ludzie tylko wtedy, gdy pasuje do branży; bez pozowania jak w stocku');
  }

  return rules;
}

function buildPrompt({ id, title, target, priority = 'MUST HAVE', purpose, aspect, subject, negative = '', assetKind = 'photo', category = 'general' }) {
  const safeTarget = normalizeTarget(target, `/media/${id}.webp`);
  const extension = extFromTarget(safeTarget);
  const fileBase = slugify(`${brand.name}-${id}`);
  const randomSeed = `${brand.name}-${brand.type}-${brand.city}-${brand.styleName}-${id}`;

  const randomBlock = assetKind === 'logo'
    ? [
        'Kierunek logo: prosty znak firmowy + czytelna nazwa, bez skomplikowanej ilustracji.',
        `Kolorystyka: ${brand.primary}, ${brand.secondary}, ${brand.accent}; wersja czytelna na jasnym i ciemnym tle.`,
        'Styl: nowoczesny, prosty, lokalna firma, bez efektów 3D i bez mockupu na ścianie.',
      ]
    : [
        `Losowy kierunek kadru: ${pick(randomSets.composition, randomSeed)}.`,
        `Klimat: ${pick(randomSets.mood, randomSeed + 'mood')}.`,
        `Tło: ${pick(randomSets.backgrounds, randomSeed + 'bg')}.`,
        `Światło: ${pick(randomSets.light, randomSeed + 'light')}.`,
        `Styl fotograficzny: ${pick(randomSets.camera, randomSeed + 'camera')}.`,
      ];

  const promptLines = [
    `Wygeneruj ${assetKind === 'logo' ? 'logo / znak firmowy' : 'fotorealistyczną grafikę'} dla strony internetowej firmy ${brand.name}.`,
    `Branża: ${brand.type}. Lokalizacja: ${brand.city}${brand.address ? `, ${brand.address}` : ''}.`,
    `Cel grafiki: ${purpose}.`,
    `Docelowe użycie w projekcie: ${safeTarget}.`,
    `Kadr / proporcje: ${aspect}.`,
    subject ? `Co ma być pokazane: ${subject}.` : '',
    ...randomBlock,
    `Zasady: ${globalRulesFor(assetKind).join('; ')}.`,
    negative ? `Dodatkowy zakaz: ${negative}.` : '',
    `Zapisz wygenerowany plik jako: ${publicSavePath(safeTarget)}. W kodzie będzie używany jako: ${safeTarget}.`,
  ].filter(Boolean);

  return {
    id,
    category,
    priority,
    title,
    target: safeTarget,
    saveAs: publicSavePath(safeTarget),
    suggestedFileName: `${fileBase}${extension}`,
    aspect,
    prompt: promptLines.join('\n'),
  };
}

const prompts = [];

// 1. Hero
if (enabled.hero !== false) {
  prompts.push(buildPrompt({
    id: 'hero',
    category: 'hero',
    title: 'Hero — główna grafika strony',
    target: media.hero || '/media/hero.webp',
    purpose: 'główna grafika hero; ma budować klimat firmy i zostawiać miejsce na tekst strony',
    aspect: 'szeroki kadr 16:10 albo 4:3, dużo spokojnej przestrzeni po jednej stronie',
    subject: `naturalny klimat firmy ${brand.name}, miejsce pracy, obsługa klienta albo branżowy detal bez dominowania nad tekstem`,
    negative: 'napisy, banery, plakaty, chaos w tle, mocny obiekt centralnie zasłaniający tekst',
  }));
}

// 2. Logo
prompts.push(buildPrompt({
  id: 'logo',
  category: 'logo',
  title: 'Logo — znak firmowy do headera',
  target: media.logo || cfg.brand?.logo || '/media/logo.svg',
  purpose: 'logo do headera i stopki; powinno być czytelne na stronie i pasować do stylu z konfiguracji',
  aspect: 'poziomy znak/logo, najlepiej transparentne tło, wersja do headera',
  subject: `nazwa ${brand.name}${brand.logoText ? `, opcjonalny monogram ${brand.logoText}` : ''}; prosta identyfikacja dla branży ${brand.type}`,
  negative: 'fotorealistyczne zdjęcie, mockup na wizytówce, efekt 3D, skomplikowany herb, drobny nieczytelny tekst',
  assetKind: 'logo',
}));

// 3. Tła jasne i ciemne
prompts.push(buildPrompt({
  id: 'section-bg-light',
  category: 'background',
  priority: 'NICE TO HAVE',
  title: 'Tło sekcji — jasne',
  target: inferLightDarkBackgroundTarget('light'),
  purpose: 'subtelne jasne tło sekcji; ma być prawie neutralne i nie odciągać uwagi od treści',
  aspect: 'bardzo szerokie tło 16:9 lub 21:9, dużo pustej przestrzeni, niska kontrastowość',
  subject: `delikatny motyw związany z branżą ${brand.type}, jasne tło zgodne z ${brand.secondary}`, 
  negative: 'mocne twarze, centralny obiekt, kontrastowe wzory, tekst, logo, widoczne marki sprzętu',
}));

prompts.push(buildPrompt({
  id: 'section-bg-dark',
  category: 'background',
  priority: 'NICE TO HAVE',
  title: 'Tło sekcji — ciemne',
  target: inferLightDarkBackgroundTarget('dark'),
  purpose: 'subtelne ciemne tło sekcji kontrastowej; ma pasować do eleganckich bloków i CTA',
  aspect: 'bardzo szerokie tło 16:9 lub 21:9, ciemne, spokojne, bez mocnego obiektu na środku',
  subject: `ciemniejszy, elegancki detal branżowy dla ${brand.type}, delikatne akcenty w kolorze ${brand.accent}`,
  negative: 'czarne puste tło bez kontekstu, neonowy cyberpunk, mocne światła, tekst, logo, agresywny kontrast',
}));

// 4. Grafiki do każdej usługi
if (enabled.services !== false) {
  services.forEach((service, index) => {
    const title = service.title || service.name || `Usługa ${index + 1}`;
    const slug = serviceSlug(service, index);
    const target = service.image || service.media || `/media/services/${slug}.webp`;
    prompts.push(buildPrompt({
      id: `service-${slug}`,
      category: 'service',
      title: `Usługa — ${title}`,
      target,
      purpose: `grafika obrazująca usługę: ${title}; do karty usługi i/lub podstrony usługi`,
      aspect: 'kadr 4:3 lub 16:9, czytelny na karcie usługi, naturalny detal zamiast sceny reklamowej',
      subject: `${title}. ${service.short || service.details || 'Pokaż usługę w sposób prosty, wiarygodny i bez dosłowności, jeśli temat jest wrażliwy.'}`,
      negative: 'drastyczne ujęcia, zbliżenia medyczne, krew, igły na pierwszym planie, przesadny retusz, sztuczny efekt przed/po',
    }));
  });
}

// 5. Właściciel w sekcji o nas
if (enabled.about !== false) {
  prompts.push(buildPrompt({
    id: 'owner-about',
    category: 'about',
    title: 'O nas — zdjęcie właściciela',
    target: media.owner || media.aboutOwner || '/media/owner.webp',
    purpose: 'zdjęcie właściciela lub osoby prowadzącej firmę do sekcji o nas',
    aspect: 'portret poziomy lub pionowy 4:5, naturalne światło, miejsce pracy w tle',
    subject: `właściciel/właścicielka firmy ${brand.name} w naturalnym otoczeniu pracy; profesjonalnie, ale bez sztywnej sesji korporacyjnej`,
    negative: 'stockowy uścisk dłoni, przesadnie luksusowe pozowanie, nienaturalny uśmiech, selfie, mocny retusz twarzy',
  }));
}

// 6. Przed/po jako przykład grafiki porównawczej
if (enabled.beforeAfter !== false) {
  prompts.push(buildPrompt({
    id: 'before-after-example-before',
    category: 'before-after',
    title: 'Przed/po — przykład PRZED',
    target: media.before || '/media/before.webp',
    purpose: 'lewa grafika porównania przed/po; realistyczny stan bazowy przed usługą',
    aspect: 'identyczny kadr jak PO, 4:3 albo 1:1, neutralne tło, takie samo światło',
    subject: `przykład efektu pracy dla branży ${brand.type}; stan przed usługą pokazany neutralnie i wiarygodnie`,
    negative: 'ośmieszanie klienta, brud, drastyczne zbliżenia, inna osoba niż na zdjęciu PO, inne światło i inny kadr',
  }));

  prompts.push(buildPrompt({
    id: 'before-after-example-after',
    category: 'before-after',
    title: 'Przed/po — przykład PO',
    target: media.after || '/media/after.webp',
    purpose: 'prawa grafika porównania przed/po; realistyczny efekt po usłudze',
    aspect: 'identyczny kadr jak PRZED, 4:3 albo 1:1, neutralne tło, takie samo światło',
    subject: `naturalny efekt po usłudze w branży ${brand.type}; poprawa widoczna, ale nieprzerysowana`,
    negative: 'inna osoba, inny obiekt, inne tło, ekstremalny retusz, nierealistyczna transformacja, efekt reklamy premium',
  }));
}

// 7. Galeria: miejsce, usługa, artefakt
if (enabled.gallery !== false) {
  const galleryTargets = Array.isArray(media.gallery) ? media.gallery : [];
  const galleryAssets = [
    {
      id: 'gallery-place',
      title: 'Galeria — miejsce',
      target: galleryTargets[0] || '/media/gallery-1.webp',
      purpose: 'pierwsza grafika galerii pokazująca miejsce / wnętrze / atmosferę firmy',
      subject: `miejsce firmy ${brand.name}: wnętrze, recepcja, stanowisko pracy albo spokojny fragment lokalu`,
      negative: 'puste renderowane wnętrze, chaos, widoczne cudze logo, numery rejestracyjne, tekst na tablicach',
    },
    {
      id: 'gallery-service',
      title: 'Galeria — usługa w trakcie',
      target: galleryTargets[1] || '/media/gallery-2.webp',
      purpose: 'druga grafika galerii pokazująca usługę w trakcie pracy, ale bez przesadnej dosłowności',
      subject: `naturalne pokazanie pracy/usługi w branży ${brand.type}; ręce przy pracy, detal stanowiska albo spokojna scena obsługi`,
      negative: 'drastyczne detale, twarz klienta w niekomfortowej sytuacji, sztuczne uśmiechy do kamery, medyczna przesada',
    },
    {
      id: 'gallery-artifact',
      title: 'Galeria — artefakt pracy',
      target: galleryTargets[2] || '/media/gallery-3.webp',
      purpose: 'trzecia grafika galerii pokazująca artefakt związany z daną pracą: narzędzie, materiał, detal efektu albo element wyposażenia',
      subject: `estetyczny detal związany z pracą firmy ${brand.name} i branżą ${brand.type}; narzędzie, materiał, produkt pomocniczy lub finalny detal`,
      negative: 'logo producentów, tekst na opakowaniach, bałagan, ostre nieprzyjemne narzędzia jako główny motyw',
    },
  ];

  galleryAssets.forEach((asset) => prompts.push(buildPrompt({
    ...asset,
    category: 'gallery',
    aspect: `zgodnie z gallery.aspect z configu: ${brand.galleryAspect}; najbezpieczniej 4:3/photo, naturalne światło`,
  })));
}

const enabledSections = sectionOrder.filter((s) => enabled[s] !== false).join(', ') || 'brak danych';
const grouped = prompts.reduce((acc, p) => {
  if (!acc[p.priority]) acc[p.priority] = [];
  acc[p.priority].push(p);
  return acc;
}, {});

function renderPromptItem(p, idx) {
  return [
    `### ${idx + 1}. ${p.title}`,
    '',
    `- ID: \`${p.id}\``,
    `- Kategoria: \`${p.category}\``,
    `- Docelowy plik: \`${p.target}\``,
    `- Zapisz jako: \`${p.saveAs}\``,
    `- Sugerowana nazwa po eksporcie: \`${p.suggestedFileName}\``,
    '',
    '```text',
    p.prompt,
    '```',
  ].join('\n');
}

const mdParts = [
  '# Luminso — prompty grafik AI',
  '',
  'Plik wygenerowany automatycznie na podstawie głównego `luminso.config.jsonc` z katalogu projektu.',
  '',
  '## Dane projektu',
  '',
  `- Firma: ${brand.name}`,
  `- Branża: ${brand.type}`,
  `- Miasto: ${brand.city}`,
  `- Styl: ${brand.styleName}${brand.styleDescription ? ` — ${brand.styleDescription}` : ''}`,
  `- Kolory: primary ${brand.primary}, secondary ${brand.secondary}, accent ${brand.accent}`,
  `- Włączone sekcje: ${enabledSections}`,
  `- Liczba usług z configu: ${services.length}`,
  '',
  '## Co generuje ten skrypt',
  '',
  '- hero',
  '- logo',
  '- jasne i ciemne tło sekcji',
  '- jedną grafikę do każdej usługi z `services`',
  '- zdjęcie właściciela do sekcji o nas',
  '- przykład grafiki przed/po',
  '- 3 grafiki galerii: miejsce, usługa, artefakt związany z pracą',
  '',
  '## MUST HAVE',
  '',
  (grouped['MUST HAVE'] || []).map(renderPromptItem).join('\n\n') || 'Brak promptów MUST HAVE.',
  '',
  '## NICE TO HAVE',
  '',
  (grouped['NICE TO HAVE'] || []).map(renderPromptItem).join('\n\n') || 'Brak promptów NICE TO HAVE.',
  '',
];

fs.writeFileSync(mdPath, mdParts.join('\n'), 'utf8');
fs.writeFileSync(jsonPath, JSON.stringify({ generatedFrom: 'luminso.config.jsonc', brand, prompts }, null, 2), 'utf8');

console.log(`OK: wygenerowano ${mdPath}`);
console.log(`OK: wygenerowano ${jsonPath}`);
console.log(`OK: liczba promptów: ${prompts.length}`);
