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

/* ---------- Logo nen tang AI (lay tu @lobehub/icons-static-svg, MIT) ----------
   Logo la nhan hieu cua tung cong ty, chi dung de goi ten nen tang. Them nen tang: them dong vao AI_LOGO_MAP. */
const AI_LOGO_MAP = {
  chatgpt: { name: 'ChatGPT', file: 'openai' },
  aio: { name: 'AI Overviews', file: 'google-color' },
  perplexity: { name: 'Perplexity', file: 'perplexity-color' },
  gemini: { name: 'Gemini', file: 'gemini-color' },
  claude: { name: 'Claude', file: 'claude-color' },
  copilot: { name: 'Copilot', file: 'copilot-color' },
  deepseek: { name: 'DeepSeek', file: 'deepseek-color' },
  grok: { name: 'Grok', file: 'grok' },
  metaai: { name: 'Meta AI', file: 'metaai-color' },
};
const lobeDir = path.join(root, 'node_modules', '@lobehub', 'icons-static-svg');
if (!fs.existsSync(lobeDir)) {
  console.error('Chua cai @lobehub/icons-static-svg. Chay: npm install');
  process.exit(1);
}
const lobeVersion = JSON.parse(fs.readFileSync(path.join(lobeDir, 'package.json'), 'utf8')).version;
const logoEntries = Object.entries(AI_LOGO_MAP).map(([key, { name, file }]) => {
  const svg = fs.readFileSync(path.join(lobeDir, 'icons', `${file}.svg`), 'utf8');
  const viewBox = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 24 24';
  const rootTag = (svg.match(/<svg[^>]*>/) || [''])[0];
  const fillRule = (rootTag.match(/fill-rule="([^"]+)"/) || [])[1] || '';
  let i = 0;
  const ids = {};
  const inner = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>[\s\S]*$/, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    // id gradient on dinh, moi lan chen se gan them hau to rieng (xem src/components/ai-logos.mjs)
    .replace(/id="([^"]+)"/g, (m, id) => `id="${(ids[id] = `ai-${key}-${i++}`)}"`)
    .replace(/url\(#([^)]+)\)/g, (m, id) => `url(#${ids[id] || id})`)
    .replace(/\s*\n\s*/g, '')
    .trim();
  return `  ${key}: { name: '${name}', viewBox: '${viewBox}', fillRule: '${fillRule}', svg: '${inner.replace(/'/g, "\'")}' },`;
});
fs.writeFileSync(
  path.join(root, 'src', 'data', 'ai-logos.mjs'),
  `/* FILE TU SINH boi scripts/icons.mjs tu @lobehub/icons-static-svg v${lobeVersion} (giay phep MIT). Khong sua tay.
   Logo la nhan hieu cua OpenAI, Google, Perplexity, Anthropic, Microsoft, DeepSeek, xAI, Meta; chi dung de goi ten nen tang AI. */
export const AI_LOGOS = {
${logoEntries.join('\n')}
};
`
);
console.log(`Da ghi ${logoEntries.length} logo nen tang AI vao src/data/ai-logos.mjs`);
