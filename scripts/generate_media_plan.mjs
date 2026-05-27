import fs from "node:fs";
import path from "node:path";

const configPath = process.argv[2] || "luminso.config.jsonc";
const raw = fs.readFileSync(configPath, "utf8");

function stripJsonc(input) {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|\s)\/\/.*$/gm, "");
}

const config = JSON.parse(stripJsonc(raw));
const business = config.business || {};
const theme = config.theme || {};
const preset = config.preset || {};
const media = config.media || {};

const items = [
  ["hero", media.hero, "MUST", "szeroki kadr 16:10 lub 4:3, dużo miejsca z lewej lub prawej pod tekst"],
  ["about", media.about, "MUST", "naturalne zdjęcie zespołu, wnętrza albo detalu branżowego"],
  ["contact", media.contact, "MUST", "recepcja, wejście, mapa mentalna lokalności, spokojny kadr"],
  ["pricing", media.pricing, "NICE", "detal usługi, karta, neutralne tło"],
  ["before", media.before, "NICE", "zdjęcie przed — tylko jeśli branża pasuje"],
  ["after", media.after, "NICE", "zdjęcie po — naturalny efekt, bez przesady"],
  ...((media.gallery || []).map((src, i) => [`gallery-${i + 1}`, src, "NICE", "zdjęcie do galerii, naturalne, bez napisów"])),
];

const lines = [];
lines.push(`# Plan grafik dla ${business.name || "firmy"}`);
lines.push("");
lines.push(`Branża: ${business.type || "brak"}`);
lines.push(`Lokalizacja: ${business.city || "brak"}`);
lines.push(`Styl: ${preset.name || "brak"} — ${preset.description || ""}`);
lines.push(`Kolory: primary ${theme.primary || ""}, secondary ${theme.secondary || ""}, accent ${theme.accent || ""}`);
lines.push("");
lines.push("## Nazwy plików do wygenerowania i podmiany");
lines.push("");
for (const [key, src, priority, note] of items) {
  if (!src) continue;
  lines.push(`### ${priority}: ${key}`);
  lines.push(`Docelowy plik: \`${src}\``);
  lines.push(`Prompt: Fotorealistyczne naturalne zdjęcie dla strony firmy ${business.name || ""}. Branża: ${business.type || ""}. Lokalizacja: ${business.city || ""}. Cel: ${note}. Kolory zgodne z marką: primary ${theme.primary || ""}, secondary ${theme.secondary || ""}, accent ${theme.accent || ""}. Styl strony: ${preset.name || ""} — ${preset.description || ""}. Bez napisów, logo, watermarków, CGI, 3D, sztucznego renderu, agresywnych reklam i przesadnego luksusu.`);
  lines.push("");
}

fs.mkdirSync("media-plan", { recursive: true });
fs.writeFileSync(path.join("media-plan", "MEDIA_PLAN.md"), lines.join("\n"), "utf8");
console.log("Wygenerowano: media-plan/MEDIA_PLAN.md");
