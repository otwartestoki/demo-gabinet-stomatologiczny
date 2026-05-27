import fs from 'node:fs';
import path from 'node:path';
import { readJsonc, slugify } from './jsonc-utils.mjs';
import { buildMediaManifest } from './media-schema.mjs';

const root = process.cwd();
const configPath = process.argv[2] || path.join(root, 'luminso.config.jsonc');
const outDir = path.join(root, 'generated');
const outMd = path.join(outDir, 'image-prompts.md');
const outJson = path.join(outDir, 'image-prompts.json');

if (!fs.existsSync(configPath)) {
  console.error(`Brak configu: ${configPath}`);
  process.exit(1);
}

const cfg = readJsonc(configPath);
const manifest = buildMediaManifest(cfg);
fs.mkdirSync(outDir, { recursive: true });

const brand = {
  name: cfg?.business?.name || 'firma',
  type: cfg?.business?.type || 'lokalna firma',
  city: cfg?.business?.city || '',
  address: cfg?.business?.address || '',
  primary: cfg?.theme?.primary || '#111827',
  secondary: cfg?.theme?.secondary || '#f3f4f6',
  accent: cfg?.theme?.accent || '#64748b',
  style: `${cfg?.preset?.name || 'styl firmowy'}${cfg?.preset?.description ? ` — ${cfg.preset.description}` : ''}`,
  aboutTitle: cfg?.about?.pageTitle || cfg?.about?.title || 'O mnie',
  aboutLead: cfg?.about?.pageLead || cfg?.about?.text || '',
};

const rulesPhoto = [
  'fotorealistyczne zdjęcie, naturalne światło, realistyczna perspektywa',
  'bez napisów, bez logo, bez watermarków, bez tekstu na grafice',
  'bez CGI, bez 3D, bez sztucznego renderu, bez przesadnego luksusu',
  'naturalni ludzie tylko wtedy, gdy pasuje do branży; bez plastikowych poz i przesadnego retuszu',
  `kolory subtelnie zgodne z marką: primary ${brand.primary}, secondary ${brand.secondary}, accent ${brand.accent}`,
  `styl strony: ${brand.style}`,
];

function logoPrompt(asset) {
  const isPartner = asset.id.startsWith('partner-');
  const isMark = asset.id === 'logo-mark' || asset.id === 'favicon';
  return [
    `Zaprojektuj ${isMark ? 'prosty znak marki bez tekstu' : 'proste, nowoczesne logo'} dla firmy ${isPartner ? 'przykładowego partnera' : brand.name}.`,
    `Branża strony: ${brand.type}. Lokalizacja: ${brand.city}.`,
    `Docelowe użycie: ${asset.usage}.`,
    `Plik docelowy w projekcie: ${asset.target}.`,
    `Forma: ${asset.aspect}.`,
    `Kolory marki strony: primary ${brand.primary}, secondary ${brand.secondary}, accent ${brand.accent}.`,
    isPartner
      ? 'To ma być neutralny, fikcyjny logotyp partnera do karuzeli współpracy; nie kopiuj istniejących marek.'
      : 'Logo ma być proste, czytelne w małym rozmiarze i pasujące do lokalnej firmy premium bez przesadnego luksusu.',
    isMark
      ? 'Znak powinien działać jako favicon/app icon: bardzo prosty symbol, bez drobnych detali, bez pełnej nazwy firmy.'
      : 'Wersja pozioma: znak + nazwa firmy, transparentne tło.',
    'Bez zdjęć, bez mockupu na ścianie, bez cieni 3D, bez watermarku, bez gotowych ikon stockowych.',
  ].join('\n');
}

function aboutPagePrompt(asset) {
  return [
    `Wygeneruj fotorealistyczną grafikę na osobną podstronę „${brand.aboutTitle}” dla firmy ${brand.name}.`,
    `Branża: ${brand.type}. Lokalizacja: ${brand.city}${brand.address ? `, adres: ${brand.address}` : ''}.`,
    brand.aboutLead ? `Kontekst podstrony: ${brand.aboutLead}` : '',
    `Cel grafiki: ${asset.usage}.`,
    `Docelowy plik w projekcie: ${asset.target}.`,
    `Kadr/proporcja: ${asset.aspect}.`,
    'Zdjęcie ma budować zaufanie: spokojne wnętrze, autentyczny detal pracy, recepcja, stanowisko lub naturalna konsultacja bez pokazywania zabiegu w sposób drastyczny.',
    'Kompozycja: dużo spokojnej przestrzeni pod nagłówek i tekst strony, naturalny lokalny klimat, brak stockowej sztuczności.',
    `Zasady: ${rulesPhoto.join('; ')}.`,
  ].filter(Boolean).join('\n');
}

function photoPrompt(asset) {
  return [
    `Wygeneruj fotorealistyczną grafikę dla strony internetowej firmy ${brand.name}.`,
    `Branża: ${brand.type}. Lokalizacja: ${brand.city}.`,
    `Sekcja: ${asset.section}. Cel grafiki: ${asset.usage}.`,
    `Docelowy plik w projekcie: ${asset.target}.`,
    `Kadr/proporcja: ${asset.aspect}.`,
    `Zasady: ${rulesPhoto.join('; ')}.`,
    asset.section === 'hero' ? 'Kompozycja hero: dużo spokojnej przestrzeni po jednej stronie pod tekst strony.' : '',
    asset.section === 'about' ? 'Kompozycja sekcji O mnie/O firmie: naturalne zdjęcie zaufania, bez sztucznego pozowania.' : '',
    asset.section === 'partners' ? 'Kompozycja ma nie dominować nad logo w karuzeli partnerów.' : '',
    asset.section === 'beforeAfter' ? 'Zdjęcie musi nadawać się do porównania przed/po: neutralne tło, podobny kadr i światło.' : '',
  ].filter(Boolean).join('\n');
}

function promptFor(asset) {
  const baseFile = slugify(`${brand.name}-${asset.id}`);

  if (asset.type === 'logo' || asset.type === 'icon') {
    return { ...asset, suggestedFileName: asset.format === 'svg' ? `${baseFile}.svg` : `${baseFile}.${asset.format}`, prompt: logoPrompt(asset) };
  }

  if (asset.section === 'aboutPage') {
    return { ...asset, suggestedFileName: `${baseFile}.${asset.format}`, prompt: aboutPagePrompt(asset) };
  }

  if (asset.type === 'social') {
    return {
      ...asset,
      suggestedFileName: `${baseFile}.${asset.format}`,
      prompt: [
        `Wygeneruj grafikę social preview dla strony firmy ${brand.name}.`,
        `Branża: ${brand.type}. Lokalizacja: ${brand.city}.`,
        `Format: ${asset.aspect}. Użycie: ${asset.usage}.`,
        `Zastosuj klimat strony: ${brand.style}. Kolory: ${brand.primary}, ${brand.secondary}, ${brand.accent}.`,
        'Może zawierać abstrakcyjne tło i miejsce na logo, ale nie dodawaj żadnego tekstu, napisów ani watermarków.',
      ].join('\n'),
    };
  }

  return { ...asset, suggestedFileName: `${baseFile}.${asset.format}`, prompt: photoPrompt(asset) };
}

const prompts = manifest.assets.map(promptFor);
fs.writeFileSync(outJson, JSON.stringify({ generatedFrom: 'luminso.config.jsonc', prompts }, null, 2), 'utf8');

const group = (name, items) => `## ${name}\n\n${items.map((p, i) => `### ${i + 1}. ${p.id}\n\n- Sekcja: ${p.section}\n- Typ: ${p.type}\n- Docelowy plik: \`${p.target}\`\n- Sugerowana nazwa eksportu: \`${p.suggestedFileName}\`\n\n\`\`\`text\n${p.prompt}\n\`\`\``).join('\n\n') || 'Brak.'}`;

const must = prompts.filter(p => p.priority === 'MUST HAVE');
const nice = prompts.filter(p => p.priority !== 'MUST HAVE');
const logo = must.filter(p => p.section === 'branding');
const about = must.filter(p => p.section === 'about' || p.section === 'aboutPage');
const otherMust = must.filter(p => p.section !== 'branding' && p.section !== 'about' && p.section !== 'aboutPage');

const md = `# Luminso — komplet promptów AI\n\nWygenerowane na podstawie aktywnych sekcji i media manifestu.\n\nNajważniejsze: ten plik zawiera teraz obowiązkowo prompty na logo oraz grafikę do podstrony \`/o-mnie\`.\n\n${group('BRANDING / LOGO — MUST HAVE', logo)}\n\n${group('O MNIE / O FIRMIE — MUST HAVE', about)}\n\n${group('POZOSTAŁE GRAFIKI — MUST HAVE', otherMust)}\n\n${group('NICE TO HAVE', nice)}\n`;
fs.writeFileSync(outMd, md, 'utf8');
console.log(`OK: ${outMd}`);
console.log(`OK: ${outJson}`);
