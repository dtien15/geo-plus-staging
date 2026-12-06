/**
 * Logo that cua 4 nen tang AI (nguon: src/data/ai-logos.mjs, sinh boi `npm run icons`).
 * Moi lan chen co hau to id rieng de gradient (Gemini, AI Overviews) khong trung id trong cung trang.
 * Logo chi trang tri (aria-hidden); ten nen tang luon nam canh logo bang chu.
 */
import { AI_LOGOS } from '../data/ai-logos.mjs';

export const AI_ENGINE_KEYS = ['chatgpt', 'aio', 'perplexity', 'gemini'];

let seq = 0;

export function aiLogo(key, cls = '') {
  const logo = AI_LOGOS[key];
  if (!logo) return '';
  seq += 1;
  const svg = logo.svg.replace(/(id="|url\(#)(ai-[a-z]+-\d+)/g, `$1$2-${seq}`);
  const fillRule = logo.fillRule ? ` fill-rule="${logo.fillRule}"` : '';
  return `<svg class="ai-logo ai-logo--${key}${cls ? ` ${cls}` : ''}" viewBox="${logo.viewBox}"${fillRule} aria-hidden="true" focusable="false">${svg}</svg>`;
}

export function aiName(key) {
  return AI_LOGOS[key]?.name ?? key;
}
