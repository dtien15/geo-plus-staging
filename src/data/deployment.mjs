// BASE_PATH is empty locally and /repository-name on GitHub project Pages.
const raw = (process.env.BASE_PATH || '').trim();
if (raw && (!raw.startsWith('/') || /[?#\\]/.test(raw) || raw.includes('..'))) {
  throw new Error('BASE_PATH must be an absolute URL path without query, fragment or traversal');
}
export const BASE_PATH = raw.replace(/\/+$/, '');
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
  return html.replace(/\b(href|src|action)="(\/(?!\/)[^"]*)"/g,
    (_, attribute, href) => `${attribute}="${publicPath(href)}"`);
}
