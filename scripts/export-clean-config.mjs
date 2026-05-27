import fs from 'node:fs';
import path from 'node:path';
import { readJsonc } from './jsonc-utils.mjs';

const root = process.cwd();
const input = path.join(root, 'luminso.config.jsonc');
const rootOutput = path.join(root, 'luminso.config.json');
const srcConfigDir = path.join(root, 'src', 'config');
const srcOutput = path.join(srcConfigDir, 'luminso.config.json');

if (!fs.existsSync(input)) {
  console.error('Brak pliku luminso.config.jsonc w głównym katalogu projektu.');
  process.exit(1);
}

const config = readJsonc(input);
const json = JSON.stringify(config, null, 2);

fs.mkdirSync(srcConfigDir, { recursive: true });
fs.writeFileSync(rootOutput, json, 'utf8');
fs.writeFileSync(srcOutput, json, 'utf8');

console.log(`OK: zapisano ${rootOutput}`);
console.log(`OK: zapisano ${srcOutput}`);
