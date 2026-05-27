import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = process.argv[2] || path.join(root, 'generated', 'media-manifest.json');
if (!fs.existsSync(manifestPath)) {
  console.error('Brak generated/media-manifest.json. Najpierw uruchom: node scripts/generate-image-prompts.mjs');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const missing = [];
const existing = [];
for (const asset of manifest.assets || []) {
  const rel = String(asset.target || '').replace(/^\//, '');
  const full = path.join(root, 'public', rel);
  if (fs.existsSync(full)) existing.push(asset.target); else missing.push(asset.target);
}
console.log(`Assety istniejące: ${existing.length}`);
console.log(`Assety brakujące: ${missing.length}`);
if (missing.length) {
  console.log('\nBrakujące pliki:');
  missing.forEach(x => console.log(`- ${x}`));
  process.exitCode = 1;
}
