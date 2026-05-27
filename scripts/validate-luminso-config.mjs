import fs from 'node:fs';
import path from 'node:path';
import { readJsonc } from './jsonc-utils.mjs';

const root = process.cwd();
const configPath = path.join(root, 'luminso.config.jsonc');
const errors = [];
const warnings = [];

function requireValue(obj, key, label) {
  if (!obj || obj[key] === undefined || obj[key] === null || obj[key] === '') {
    errors.push(`Brakuje: ${label}`);
  }
}

if (!fs.existsSync(configPath)) {
  console.error('Brak pliku luminso.config.jsonc w głównym katalogu projektu.');
  process.exit(1);
}

let config;
try {
  config = readJsonc(configPath);
} catch (err) {
  console.error('Nie udało się odczytać JSONC:', err.message);
  process.exit(1);
}

requireValue(config.business, 'name', 'business.name');
requireValue(config.business, 'type', 'business.type');
requireValue(config.business, 'city', 'business.city');
requireValue(config.theme, 'primary', 'theme.primary');
requireValue(config.theme, 'secondary', 'theme.secondary');
requireValue(config.theme, 'accent', 'theme.accent');

if (!Array.isArray(config.sections?.order)) errors.push('sections.order musi być tablicą.');
if (!config.sections?.enabled) errors.push('sections.enabled musi istnieć.');
if (!config.media) errors.push('media musi istnieć.');

const enabled = config.sections?.enabled || {};
const order = config.sections?.order || [];
for (const key of Object.keys(enabled)) {
  if (enabled[key] && !order.includes(key)) warnings.push(`Sekcja włączona, ale nie ma jej w sections.order: ${key}`);
}

for (const [name, value] of Object.entries(config.media?.backgrounds || {})) {
  if (value && !String(value).startsWith('/')) warnings.push(`Tło ${name} nie zaczyna się od / — sprawdź ścieżkę: ${value}`);
}

if (errors.length) {
  console.error('\nBŁĘDY KONFIGURACJI:');
  errors.forEach(e => console.error(`- ${e}`));
  process.exit(1);
}

console.log('OK: konfiguracja jest poprawna.');
if (warnings.length) {
  console.log('\nOstrzeżenia:');
  warnings.forEach(w => console.log(`- ${w}`));
}
