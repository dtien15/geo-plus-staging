/* Trich icon tu goi lucide-static (devDependency) vao src/data/icons.mjs.
   Build va CI khong can node_modules: chi file sinh ra duoc commit.
   Them icon: them dong vao ICON_MAP (khoa dung trong code -> ten file Lucide), roi chay `npm run icons`.
   Tra ten icon tai https://lucide.dev/icons */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = path.join(root, 'node_modules', 'lucide-static');
const iconsDir = path.join(pkgDir, 'icons');

const ICON_MAP = {
  search: 'search',
  'scan-search': 'scan-search',
  bot: 'bot',
  'file-text': 'file-text',
  braces: 'braces',
  code: 'code',
  network: 'network',
  'trending-up': 'trending-up',
  'bar-chart': 'chart-column',
  'shield-check': 'shield-check',
  sparkles: 'sparkles',
  clock: 'clock',
  users: 'users',
  tag: 'tag',
  layers: 'layers',
  megaphone: 'megaphone',
  rocket: 'rocket',
  'shopping-bag': 'shopping-bag',
  'map-pin': 'map-pin',
  'graduation-cap': 'graduation-cap',
  cloud: 'cloud',
  landmark: 'landmark',
  target: 'target',
  link: 'link',
  'badge-check': 'badge-check',
  message: 'message-square',
  compass: 'compass',
  'list-checks': 'list-checks',
  gauge: 'gauge',
  globe: 'globe',
  'heart-pulse': 'heart-pulse',
  eye: 'eye',
  route: 'route',
  package: 'package',
  check: 'check',
};
/* Ten cu trong code van dung duoc */
const ALIASES = { doc: 'file-text', net: 'network', chart: 'trending-up', shield: 'shield-check', spark: 'sparkles' };

if (!fs.existsSync(iconsDir)) {
  console.error('Chua cai lucide-static. Chay: npm install');
  process.exit(1);
}
const { version } = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
const license = fs.readFileSync(path.join(pkgDir, 'LICENSE'), 'utf8').trim();

const entries = Object.entries(ICON_MAP).map(([key, file]) => {
  const svg = fs.readFileSync(path.join(iconsDir, `${file}.svg`), 'utf8');
  const inner = svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>[\s\S]*$/, '')
    .replace(/\s*\n\s*/g, '')
    .replace(/\s+\/>/g, '/>')
    .trim();
  if (!inner) throw new Error(`Icon rong: ${file}`);
  return `  '${key}': '${inner.replace(/'/g, "\\'")}',`;
});

const out = `/* FILE TU SINH boi scripts/icons.mjs tu lucide-static v${version}. Khong sua tay: sua ICON_MAP roi chay \`npm run icons\`.
   Icon: Lucide (https://lucide.dev). Giay phep:

${license.split('\n').map((l) => `   ${l}`.trimEnd()).join('\n')}
*/
export const ICONS = {
${entries.join('\n')}
};
${Object.entries(ALIASES).map(([a, k]) => `ICONS['${a}'] = ICONS['${k}'];`).join('\n')}
`;
fs.writeFileSync(path.join(root, 'src', 'data', 'icons.mjs'), out);
console.log(`Da ghi ${entries.length} icon (lucide-static v${version}) vao src/data/icons.mjs`);
