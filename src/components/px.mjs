/**
 * Bo thanh phan giao dien dung chung (Big Update): hero co minh hoa dong, khoi tra loi nhanh,
 * dau hieu, quy trinh, pham vi/ket qua, FAQ, CTA, the lien quan.
 * CSS: /assets/px.css (nap o layout). Chuyen dong: /assets/premium.js + /assets/px-motion.js (GSAP, quang sang CSS; khong con WebGL o hero).
 * Minh hoa khong chua so lieu do; tinh huong mau o Case study van ghi ro "Tình huống minh họa".
 */
import { escapeHtml } from './layout.mjs';
import { ICONS } from '../data/icons.mjs';

const e = escapeHtml;
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function btn(a, i) {
  const cls = a.primary || (i === 0 && a.primary !== false) ? 'pxb pxb--pri' : 'pxb pxb--ghost';
  return `<a class="${cls}" href="${e(a.href)}">${e(a.label)}${cls.includes('pri') ? ARROW : ''}</a>`;
}

/* ------------------------------------------------------------------ HERO */
/* eyebrow khong con hien tren H1 (chi lap lai breadcrumb); giu tham so de cac trang goi khong phai sua. */
export function pxHero({ eyebrow, title, lead, actions = [], visual = '', meta = '', nav = [], chips = [], techHero = true }) {
  return `
  <section class="pxh${techHero ? ' gp-tech-hero' : ''}">
    ${techHero ? '<canvas class="hv-canvas" aria-hidden="true"></canvas>' : ''}
    <div class="px-shell pxh-grid">
      <div class="pxh-copy">
        <h1 id="h1">${title}</h1>
        ${lead ? `<p class="pxh-lead">${e(lead)}</p>` : ''}
        ${actions.length ? `<div class="px-actions">${actions.map(btn).join('')}</div>` : ''}
        ${chips.length ? `<ul class="pxh-chips">${chips.map((c) => `<li>${e(c)}</li>`).join('')}</ul>` : ''}
        ${meta}
      </div>
      ${
        visual
          ? `<div class="pxh-visual">
        <div class="pxh-aura" aria-hidden="true"></div>
        ${visual}
      </div>`
          : ''
      }
    </div>
    ${nav.length ? `<nav class="px-shell pxh-nav" aria-label="Mục lục trang">${nav.map((n) => `<a href="${e(n.href)}">${e(n.label)}</a>`).join('')}</nav>` : ''}
  </section>`;
}

/* --------------------------------------------------------- MINH HOA HERO */
function frame(title, body, note = '') {
  return `<figure class="pxv" aria-hidden="true">
    <div class="pxv-top"><i></i><i></i><i></i><span>${e(title)}</span></div>
    <div class="pxv-body">${body}</div>
    ${note ? `<figcaption>${e(note)}</figcaption>` : ''}
  </figure>`;
}

export function pxVisual(kind, opts = {}) {
  switch (kind) {
    case 'schema':
      return frame('schema.jsonld', `<pre class="pxv-code"><span class="k">"@context"</span>: <span class="s">"https://schema.org"</span>,
<span class="k">"@type"</span>: <span class="s">"Organization"</span>,
<span class="k">"name"</span>: <span class="s">"Thương hiệu của bạn"</span>,
<span class="k">"knowsAbout"</span>: [<span class="s">"GEO"</span>, <span class="s">"AI Search"</span>],
<span class="k">"sameAs"</span>: [<span class="s">"linkedin…"</span>, <span class="s">"wikidata…"</span>],
<span class="k">"makesOffer"</span>: { <span class="k">"@type"</span>: <span class="s">"Service"</span> }</pre>
        <div class="pxv-entity"><b>Entity</b><span>Tổ chức</span><span>Dịch vụ</span><span>Chuyên gia</span><span>Bảng giá</span></div>`);
    case 'crawl':
      return frame('robots.txt · llms.txt', `<ul class="pxv-bots">
        ${['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'].map((b, i) => `<li style="--d:${i * 0.35}s"><span class="pxv-bot">${b}</span><span class="pxv-bar"><i></i></span><span class="pxv-ok">Đọc được</span></li>`).join('')}
      </ul>
      <div class="pxv-file"><b>/llms.txt</b><span># Thương hiệu</span><span>## Dịch vụ chính</span><span>- [Audit AI Visibility](…)</span></div>`);
    case 'content':
      return frame('Câu trả lời AI', `<div class="pxv-chat">
        <p class="pxv-q">${e(opts.question || 'Nên chọn đơn vị nào để làm GEO?')}</p>
        <div class="pxv-a"><span class="pxv-spark">✦</span><p>Câu trả lời nên <mark>rõ ý ngay từ đầu</mark>, rồi bổ sung giải thích, ví dụ và nguồn tham khảo để người đọc kiểm chứng.</p></div>
        <div class="pxv-cites"><span>Nguồn 1 · website của bạn</span><span>Nguồn 2 · bài chuyên gia</span></div>
      </div>`);
    case 'pr':
      return frame('Nguồn nhắc tên thương hiệu', `<svg class="pxv-net" viewBox="0 0 340 220">
        <g class="lines">${[[54, 56], [286, 56], [54, 178], [286, 178], [170, 28]].map(([x, y]) => `<line x1="170" y1="118" x2="${x}" y2="${y}"/>`).join('')}</g>
        <circle class="core" cx="170" cy="118" r="46"/><text x="170" y="122" text-anchor="middle" class="core-t" style="font-size:11.5px">Thương hiệu</text>
        ${[['Báo ngành', 54, 56, 40], ['Danh bạ', 286, 56, 40], ['Diễn đàn', 54, 178, 202], ['Nghiên cứu', 286, 178, 202], ['Website', 170, 28, 14]].map(([t, x, y, ly], i) => `<g class="node" style="--d:${i * 0.4}s"><circle cx="${x}" cy="${y}" r="7"/><text x="${x}" y="${ly}" text-anchor="middle">${t}</text></g>`).join('')}
      </svg>`);
    case 'track':
      return frame('Tỷ lệ được nhắc tên qua các kỳ', `<svg class="pxv-chart" viewBox="0 0 320 180">
        <g class="grid">${[30, 70, 110, 150].map((y) => `<line x1="20" x2="310" y1="${y}" y2="${y}"/>`).join('')}</g>
        <path class="area" d="M20 150 L70 138 L120 128 L170 104 L220 92 L270 70 L310 58 L310 160 L20 160Z"/>
        <path class="line" d="M20 150 L70 138 L120 128 L170 104 L220 92 L270 70 L310 58"/>
        <path class="line rival" d="M20 120 L70 118 L120 121 L170 116 L220 118 L270 114 L310 115"/>
        ${[[170, 104], [270, 70], [310, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')}
      </svg>
      <div class="pxv-legend"><span class="me">Thương hiệu của bạn</span><span class="rv">Đối thủ</span></div>`, 'MẪU — số liệu minh họa');
    case 'package':
      return frame('Lộ trình triển khai', `<ol class="pxv-road">
        ${[['Giai đoạn 1', 'Kiểm tra & kỹ thuật', 92], ['Giai đoạn 2', 'Nội dung & thông tin doanh nghiệp', 64], ['Giai đoạn 3', 'Nguồn nhắc tên & đo lường', 38]].map(([m, t, w], i) => `<li style="--w:${w}%;--d:${i * 0.25}s"><span>${m}</span><b>${t}</b><i></i></li>`).join('')}
      </ol>`);
    case 'industry':
      return frame(opts.platform || 'ChatGPT', `<div class="pxv-chat">
        <p class="pxv-q">${e(opts.question || '')}</p>
        <div class="pxv-a"><span class="pxv-spark">✦</span><p>AI tổng hợp từ các nguồn có dữ liệu rõ ràng: <mark>${e(opts.need || 'thông tin có cấu trúc')}</mark>.</p></div>
        <div class="pxv-cites">${(opts.schema || '').split(',').slice(0, 3).map((s) => `<span>${e(s.trim())}</span>`).join('')}</div>
      </div>`);
    case 'about':
      return frame('Nguyên tắc làm việc', `<ul class="pxv-principles">
        ${['Không hứa thứ hạng trên AI', 'Đo bằng bộ câu hỏi cố định', 'Bàn giao tài liệu, để khách hàng tự quản lý'].map((t, i) => `<li style="--d:${i * 0.3}s"><span>0${i + 1}</span>${t}</li>`).join('')}
      </ul>`, 'Cam kết làm việc của đội ngũ');
    case 'services':
      return frame('4 phạm vi dịch vụ GEO', `<ul class="pxv-principles">
        ${[
          'Audit AI Visibility · Kiểm tra hiện trạng',
          'Gói GEO trọn gói · Phối hợp đồng bộ',
          'Tối ưu nội dung cho AI · Dễ được trích dẫn',
          'Tối ưu kỹ thuật GEO · Schema, Entity & llms.txt',
        ].map((t, i) => `<li style="--d:${i * 0.22}s"><span>0${i + 1}</span>${t}</li>`).join('')}
      </ul>`, 'Chọn từng hạng mục hoặc bắt đầu từ Audit AI Visibility');
    default:
      return '';
  }
}

/* -------------------------------------------------- TRA LOI NHANH (GEO) */
export function pxAnswer({ id = 'tra-loi-nhanh', question, answer, facts = [] }) {
  return `
  <section class="px-sec" id="${e(id)}">
    <div class="px-shell pxa">
      <div class="pxa-main">
        <p class="pxa-label"><span></span>Trả lời nhanh</p>
        <h2>${e(question)}</h2>
        <p class="pxa-text">${answer}</p>
      </div>
      ${facts.length ? `<dl class="pxa-facts">${facts.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>` : ''}
    </div>
  </section>`;
}

/* ------------------------------------------------------------ TIEU DE */
export function pxHead({ eyebrow, title, lead, align = 'split' }) {
  return `<div class="pxs-head ${align === 'center' ? 'is-center' : ''}">
    <div><h2>${title}</h2></div>
    ${lead ? `<p>${e(lead)}</p>` : ''}
  </div>`;
}

export function pxSection({ id = '', tone = '', inner }) {
  return `<section class="px-sec ${tone ? `px-sec--${tone}` : ''}"${id ? ` id="${e(id)}"` : ''}><div class="px-shell">${inner}</div></section>`;
}

/* ---------------------------------------------- DAU HIEU / THE BIEU TUONG */
/* Icon: Lucide goc, trich tu lucide-static vao src/data/icons.mjs (npm run icons). */
export function pxIcon(name) {
  return `<svg class="px-ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
}
/** Icon tron (khong khung) cho cac trang khac nhom giao dien, co theo mau chu. */
export function pxGlyph(name) {
  return `<svg class="px-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.spark}</svg>`;
}

/* ------------------------------------------- ANH MINH HOA NHO CHO THE */
const THUMBS = {
  'audit-ai-visibility': `<circle cx="60" cy="60" r="34" class="t-track"/><circle cx="60" cy="60" r="34" class="t-arc" pathLength="100" style="--to:38"/><text x="60" y="66" text-anchor="middle" class="t-num">4/4</text><g class="t-pills"><rect x="112" y="22" width="76" height="18" rx="9"/><rect x="112" y="48" width="60" height="18" rx="9"/><rect x="112" y="74" width="68" height="18" rx="9"/></g>`,
  'goi-geo-tron-goi': `<g class="t-bars"><rect x="20" y="28" width="150" height="14" rx="7" style="--w:150"/><rect x="20" y="54" width="110" height="14" rx="7" style="--w:110"/><rect x="20" y="80" width="70" height="14" rx="7" style="--w:70"/></g><g class="t-dots"><circle cx="186" cy="35" r="6"/><circle cx="146" cy="61" r="6"/><circle cx="106" cy="87" r="6"/></g>`,
  'toi-uu-noi-dung-cho-ai': `<rect x="16" y="14" width="96" height="92" rx="10" class="t-card"/><g class="t-lines"><rect x="28" y="30" width="58" height="7" rx="3"/><rect x="28" y="46" width="72" height="5" rx="2.5"/><rect x="28" y="58" width="64" height="5" rx="2.5"/><rect x="28" y="70" width="70" height="5" rx="2.5"/></g><rect x="26" y="42" width="78" height="40" rx="6" class="t-hl"/><path d="M124 60h26" class="t-arrow"/><rect x="156" y="36" width="50" height="48" rx="10" class="t-spark"/><path d="M181 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" class="t-star"/>`,
  'schema-entity': `<g class="t-edges"><path d="M104 60L48 30M104 60L48 90M104 60L168 26M104 60L170 94M104 60L196 60"/></g><circle cx="104" cy="60" r="16" class="t-core"/><g class="t-nodes"><circle cx="48" cy="30" r="8"/><circle cx="48" cy="90" r="8"/><circle cx="168" cy="26" r="8"/><circle cx="170" cy="94" r="8"/><circle cx="196" cy="60" r="7"/></g>`,
  'llms-txt-crawl-ai': `<rect x="14" y="16" width="92" height="88" rx="10" class="t-card"/><g class="t-code"><rect x="26" y="30" width="40" height="6" rx="3"/><rect x="26" y="44" width="64" height="5" rx="2.5"/><rect x="26" y="56" width="52" height="5" rx="2.5"/><rect x="26" y="68" width="60" height="5" rx="2.5"/><rect x="26" y="80" width="44" height="5" rx="2.5"/></g><g class="t-bot"><rect x="138" y="40" width="48" height="38" rx="12"/><circle cx="152" cy="59" r="4"/><circle cx="172" cy="59" r="4"/><path d="M162 30v10"/></g><path d="M110 60h22" class="t-scan"/>`,
  'digital-pr-brand-mentions': `<g class="t-edges"><path d="M108 62L40 28M108 62L44 98M108 62L178 30M108 62L182 96"/></g><circle cx="108" cy="62" r="22" class="t-core"/><g class="t-docs"><rect x="24" y="16" width="34" height="26" rx="6"/><rect x="28" y="86" width="34" height="26" rx="6"/><rect x="162" y="18" width="34" height="26" rx="6"/><rect x="166" y="84" width="34" height="26" rx="6"/></g>`,
  'theo-doi-trich-dan-ai': `<g class="t-grid"><path d="M16 96h192M16 66h192M16 36h192"/></g><path d="M16 92 L56 84 L96 72 L136 56 L176 44 L208 30" class="t-line" pathLength="100"/><path d="M16 74 L56 76 L96 72 L136 74 L176 70 L208 72" class="t-rival"/><g class="t-dots"><circle cx="136" cy="56" r="5"/><circle cx="208" cy="30" r="5"/></g>`,
  industry: `<rect x="18" y="20" width="120" height="80" rx="12" class="t-card"/><rect x="30" y="34" width="60" height="8" rx="4" class="t-q"/><g class="t-lines"><rect x="30" y="52" width="94" height="5" rx="2.5"/><rect x="30" y="64" width="80" height="5" rx="2.5"/><rect x="30" y="76" width="88" height="5" rx="2.5"/></g><circle cx="176" cy="60" r="26" class="t-core"/><path d="M176 46l3.5 10 10 3.5-10 3.5-3.5 10-3.5-10-10-3.5 10-3.5z" class="t-star2"/>`,
};
export function pxThumb(kind) {
  const body = THUMBS[kind] || THUMBS.industry;
  return `<svg class="pxt" viewBox="0 0 220 120" aria-hidden="true" focusable="false">${body}</svg>`;
}

const INDUSTRY_PHOTOS = {'thuong-mai-dien-tu':'retail','du-lich-khach-san':'hospitality','giao-duc-y-te':'education','b2b-saas':'b2b','bat-dong-san-tai-chinh':'property'};
function industryPhoto(item) { const slug=(item.href||'').split('/').filter(Boolean).at(-1); return (item.href||'').startsWith('/giai-phap-theo-nganh/') ? INDUSTRY_PHOTOS[slug] : null; }
export function pxCards(items, { cols = 3, numbered = false } = {}) {
  return `<div class="pxc-grid cols-${cols}">${items
    .map(
      (it, i) => `<article class="pxc${it.thumb ? ' pxc--thumb' : ''}">
      ${industryPhoto(it) ? `<div class="pxc-art"><img class="taste-industry-image" src="/assets/images/industry-${industryPhoto(it)}.webp" alt="Minh họa ${e(it.title)}" width="720" height="480" loading="lazy"></div>` : it.thumb ? `<div class="pxc-art">${pxThumb(it.thumb)}</div>` : ''}
      <div class="pxc-top">${numbered ? `<span class="pxc-num">${String(i + 1).padStart(2, '0')}</span>` : it.thumb ? '' : pxIcon(it.icon)}${it.tag ? `<span class="pxc-tag">${e(it.tag)}</span>` : ''}</div>
      <h3>${it.href ? `<a href="${e(it.href)}">${e(it.title)}</a>` : e(it.title)}</h3>
      <p>${e(it.text)}</p>
      ${it.href ? `<a class="pxc-more" href="${e(it.href)}">${e(it.more || 'Xem chi tiết')} ${ARROW}</a>` : ''}
    </article>`
    )
    .join('')}</div>`;
}

/* ------------------------------------------------------------- QUY TRINH */
export function pxSteps(steps) {
  return `<ol class="pxp">${steps
    .map(
      (s, i) => `<li class="pxp-step">
      <span class="pxp-n">${String(i + 1).padStart(2, '0')}</span>
      <div><h3>${e(s.title)}</h3><p>${e(s.text)}</p>${s.time ? `<small>${e(s.time)}</small>` : ''}</div>
    </li>`
    )
    .join('')}</ol>`;
}

/* -------------------------------------------------- PHAM VI va KET QUA */
export function pxScope({ doTitle = 'Chúng tôi thực hiện', doItems = [], getTitle = 'Bạn nhận được', getItems = [], note = '', negative = false }) {
  return `<div class="pxk">
    <article class="pxk-col">
      <p class="pxk-label">${pxIcon('layers')}${e(doTitle)}</p>
      <ul>${doItems.map((x) => `<li>${e(x)}</li>`).join('')}</ul>
    </article>
    <article class="pxk-col ${negative ? 'pxk-col--no' : 'pxk-col--get'}">
      <p class="pxk-label">${pxIcon(negative ? 'shield' : 'spark')}${e(getTitle)}</p>
      <ul>${getItems.map((x) => `<li>${e(x)}</li>`).join('')}</ul>
      ${note ? `<p class="pxk-note">${e(note)}</p>` : ''}
    </article>
  </div>`;
}

/* --------------------------------------------------- PHU HOP / CHUA PHU HOP */
export function pxFit({ fit = [], notFit = [] }) {
  return `<div class="pxfit">
    <article class="pxfit-col is-yes"><p class="pxfit-label"><span>✓</span>Phù hợp khi</p><ul>${fit.map((x) => `<li>${e(x)}</li>`).join('')}</ul></article>
    <article class="pxfit-col is-no"><p class="pxfit-label"><span>–</span>Chưa cần khi</p><ul>${notFit.map((x) => `<li>${e(x)}</li>`).join('')}</ul></article>
  </div>`;
}

/* ---------------------------------------------------------------- GIA */
export function pxPrice({ id = 'bang-gia', name, price, unit, items = [], actions = [], note = '' }) {
  return `<div class="pxpr" id="${e(id)}">
    <div class="pxpr-main">
      <h2>${e(name)}</h2>
      <p class="pxpr-price"><strong>${e(price)}</strong><span>${e(unit)}</span></p>
      ${note ? `<p class="pxpr-note">${e(note)}</p>` : ''}
      <div class="px-actions">${actions.map(btn).join('')}</div>
    </div>
    <ul class="pxpr-list">${items.map((x) => `<li>${e(x)}</li>`).join('')}</ul>
  </div>`;
}

/* ---------------------------------------------------------------- FAQ */
export function pxFaq(faqs, { title = 'Câu hỏi thường gặp', lead = '', ask = 'Hỏi trực tiếp đội ngũ' } = {}) {
  return `<div class="pxf">
    <div class="pxf-side">
      <h2>${e(title)}</h2>
      ${lead ? `<p>${e(lead)}</p>` : ''}
      ${ask ? `<a class="pxb pxb--ghost" href="/lien-he/">${e(ask)}</a>` : ''}
    </div>
    <div class="pxf-list">${faqs
      .map(
        (f, i) => `<details${i === 0 ? ' open' : ''}>
        <summary><span class="pxf-n">${String(i + 1).padStart(2, '0')}</span>${e(f.question)}</summary>
        <p>${f.answerHtml || e(f.answer)}</p>
      </details>`
      )
      .join('')}</div>
  </div>`;
}

const PX_CTA_CORNER_ART = `<svg class="gx-st gx-st-a" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-pxcta-bg" x1="12" y1="18" x2="136" y2="104" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#071830"/><stop offset="100%" stop-color="#112d54"/></linearGradient><linearGradient id="gp-pxcta-orb" x1="100" y1="8" x2="144" y2="50" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0d9488"/><stop offset="100%" stop-color="#34d399"/></linearGradient></defs><path d="M18 22 a12 12 0 0 1 12 -12 H122 a12 12 0 0 1 12 12 V78 a12 12 0 0 1 -12 12 H66 L40 112 V90 H30 a12 12 0 0 1 -12 -12Z" fill="url(#gp-pxcta-bg)" stroke="#38bdf8" stroke-opacity=".48" stroke-width="1.6" stroke-linejoin="round"/><rect x="32" y="28" width="54" height="10" rx="5" fill="#0b57d0" fill-opacity=".45" stroke="#38bdf8" stroke-opacity=".4" stroke-width="1"/><path d="M32 50 H112 M32 62 H96 M32 74 H82" stroke="#7dd3fc" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round" class="gp-i-flow"/><circle cx="122" cy="26" r="22" fill="none" stroke="#34d399" stroke-opacity=".6" stroke-width="1.2" stroke-dasharray="4 4" class="gp-i-spin"/><circle cx="122" cy="26" r="17" fill="url(#gp-pxcta-orb)" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" class="gp-i-float"/><path d="M114 26 L120 32 L131 20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="gx-st gx-st-b" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-pxctb-bg" x1="20" y1="16" x2="104" y2="96" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient><linearGradient id="gp-pxctb-ring" x1="22" y1="16" x2="102" y2="96" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs><circle cx="62" cy="56" r="43" fill="none" stroke="#a78bfa" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="5 5" class="gp-i-spin"/><circle cx="62" cy="56" r="34" fill="url(#gp-pxctb-bg)" stroke="url(#gp-pxctb-ring)" stroke-width="4"/><path d="M44 64 L56 52 L65 59 L80 42" fill="none" stroke="#34d399" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="42" r="4.5" fill="#fbbf24" class="gp-i-pulse"/><path d="M90 84 L126 118" stroke="#0f2738" stroke-width="7" stroke-linecap="round"/><path d="M90 84 L126 118" stroke="#a78bfa" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="gx-st gx-st-c" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-pxctc-star" x1="16" y1="16" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#fde047"/></linearGradient></defs><circle cx="40" cy="40" r="28" fill="#071830" stroke="#fbbf24" stroke-opacity=".6" stroke-width="1.5"/><circle cx="40" cy="40" r="22" fill="none" stroke="#fde68a" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 4" class="gp-i-spin"/><path d="M40 16 L46 34 L64 40 L46 46 L40 64 L34 46 L16 40 L34 34Z" fill="url(#gp-pxctc-star)" class="gp-i-pulse"/><circle cx="40" cy="40" r="3.5" fill="#fff"/></svg>`;

/* ---------------------------------------------------------------- CTA */
export function pxCta({ eyebrow = 'Bắt đầu', title, text, actions = [], form = null }) {
  return `<section class="px-sec px-sec--cta"><div class="px-shell"><div class="pxcta">
    ${PX_CTA_CORNER_ART}<div class="pxcta-glow" aria-hidden="true"></div>
    <div class="pxcta-rings" aria-hidden="true"><span></span><span></span><span></span></div>
    <span class="pxcta-chip c1" aria-hidden="true">✓ Được nhắc tên</span>
    <span class="pxcta-chip c2" aria-hidden="true">[1] website-cua-ban.vn</span>
    <span class="pxcta-chip c3" aria-hidden="true">4 nền tảng AI</span>
    <span class="pxcta-chip c4" aria-hidden="true">[2] báo ngành</span>
    <h2>${title}</h2>
    ${text ? `<p>${e(text)}</p>` : ''}
    ${form ? `<form class="pxcta-form" action="${e(form.action || '/lien-he/')}" method="get">
      <label class="sr-only" for="pxcta-site">Website của bạn</label>
      <div class="pxcta-input"><span aria-hidden="true">https://</span><input id="pxcta-site" name="website" type="text" inputmode="url" autocomplete="url" placeholder="${e(form.placeholder || 'website-cua-ban.vn')}"><button class="pxb pxb--light" type="submit">${e(form.button || 'Nhận tư vấn')}${ARROW}</button></div>
      ${form.noteHtml ? `<small>${form.noteHtml}</small>` : ''}
    </form>` : ''}
    ${actions.length ? `<div class="px-actions">${actions.map((a, i) => `<a class="${i === 0 ? 'pxb pxb--light' : 'pxb pxb--line'}" href="${e(a.href)}">${e(a.label)}${ARROW}</a>`).join('')}</div>` : ''}
  </div></div></section>`;
}

/* -------------------------------------------------------- NOI DUNG DAI */
export function pxProse(html) {
  return `<div class="pxprose">${html}</div>`;
}

/* ------------------------------------------- BAI VIET DOC THEM + PHAN TRANG */
export function pickServiceLearnArticles(service, articles, isLive) {
  const clusterHrefs = new Set((service?.clusters || []).map((cl) => cl.href));
  const liveArticles = articles.filter((a) => isLive(a.href));
  const isDirect = (a) => clusterHrefs.has(a.href) || a.targetServiceHref === service?.href;
  return [
    ...liveArticles.filter(isDirect),
    ...liveArticles.filter((a) => !isDirect(a)),
  ];
}

export function pxLearnArticles(list, { label = 'Phân trang bài viết đọc thêm' } = {}) {
  return `<div class="pxc-grid cols-3 au-learn-grid" data-learn-grid>${list
    .map(
      (a, idx) => `<article class="pxc pxc--media" data-learn-item="${idx}">
      <a class="pxc-thumb" href="${e(a.href)}" tabindex="-1" aria-hidden="true"><img src="${e(a.image)}" alt="${e(a.imageAlt)}" width="640" height="360" loading="lazy"></a>
      <div class="pxc-body">
        <div class="pxc-top"><span class="pxc-tag">${e(a.category)}</span><span class="pxc-meta">${e(a.readTime)}</span></div>
        <h3><a href="${e(a.href)}">${e(a.title)}</a></h3>
        <p>${e(a.excerpt)}</p>
        <span class="pxc-more" aria-hidden="true">Đọc bài viết ${ARROW}</span>
      </div>
    </article>`
    )
    .join('')}</div>
  <nav class="au-learn-pager" aria-label="${e(label)}" data-learn-pager hidden>
    <span class="au-learn-status" data-learn-status></span>
    <div class="au-pager-btns">
      <button type="button" class="au-pager-btn is-prev" data-learn-prev aria-label="Trang trước"><span aria-hidden="true">←</span> Trước</button>
      <div class="au-pager-pages" data-learn-pages></div>
      <button type="button" class="au-pager-btn is-next" data-learn-next aria-label="Trang sau">Sau <span aria-hidden="true">→</span></button>
    </div>
  </nav>`;
}

export const PX_ARROW = ARROW;
