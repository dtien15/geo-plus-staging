// BASE_PATH is empty locally and /repository-name on GitHub project Pages.
const raw = (process.env.BASE_PATH || '').trim();
if (raw && (!raw.startsWith('/') || /[?#\\]/.test(raw) || raw.includes('..'))) {
  throw new Error('BASE_PATH must be an absolute URL path without query, fragment or traversal');
}
export const BASE_PATH = raw.replace(/\/+$/, '');
// Ban staging/demo mac dinh gan noindex cho moi trang. Chi dat ALLOW_INDEX=1 khi len domain that
// va gia, thoi han, dieu khoan da duoc duyet (xem AGENTS.md).
export const ALLOW_INDEX = process.env.ALLOW_INDEX === '1';
export const ROBOTS_META = ALLOW_INDEX
  ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  : 'noindex, nofollow';
export function publicPath(href) {
  return href.startsWith('/') && !href.startsWith('//') ? `${BASE_PATH}${href}` : href;
}
export function routePath(href) {
  if (!BASE_PATH) return href;
  if (href === BASE_PATH) return '/';
  if (!href.startsWith(`${BASE_PATH}/`)) throw new Error(`URL outside deployment path: ${href}`);
  return href.slice(BASE_PATH.length);
}
export function prepareHtml(html) {
  return html.replace(/\b(href|src|action|poster)="(\/(?!\/)[^"]*)"/g,
    (_, attribute, href) => `${attribute}="${publicPath(href)}"`)
    .replace(/\bsrcset="([^"]*)"/g, (_, candidates) =>
      `srcset="${candidates.replace(/(^|,\s*)(\/(?!\/)[^\s,]+)/g,
        (_, separator, href) => `${separator}${publicPath(href)}`)}"`);
}

/* Dia chi API nhan lead cua CRM (POST JSON, xem docs/LEAD-API.md).
   De trong = form van la ban thu nghiem (khong gui di dau). Dat khi build: LEAD_ENDPOINT=https://... */
export const LEAD_ENDPOINT = (process.env.LEAD_ENDPOINT || '').trim();
