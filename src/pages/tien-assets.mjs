/* Phan dung chung cho giao dien cua Tien (moi trang: header, footer, Trang chu, Dich vu GEO, Audit, Lien he).
   TIEN_HEAD duoc renderLayout chen vao <head> cua moi trang. */
// layout.mjs import file nay, nen dung ham escape rieng de tranh vong import
function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const TIEN_HEAD = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="/assets/tien/audit.css">
  <link rel="stylesheet" href="/assets/tien/site.css">`;

/* GSAP + chuyen dong (hero mo phong AI, nen mang nut). Trang nao co #hero-viz / #hero-canvas thi dung. */
export const TIEN_MOTION_SCRIPTS = `
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
  <script src="/assets/tien/audit-motion.js" defer></script>`;

export const LOGO_SVG =
  '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0f2230"/><circle cx="16" cy="16" r="8" fill="none" stroke="#d3efe4" stroke-width="3"/><circle cx="23" cy="9" r="3.6" fill="#0b57d0"/></svg>';

/* Bo icon dung lai qua <use href="#i-..."> */
export const TIEN_SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <symbol id="i-chat" viewBox="0 0 64 64"><path d="M10 14h38a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H30l-10 9v-9H10a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><path d="M16 24h24M16 32h14" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="14" r="8" fill="#0b57d0"/></symbol>
  <symbol id="i-bot" viewBox="0 0 64 64"><rect x="6" y="32" width="6" height="10" rx="3" fill="#0f2230"/><rect x="52" y="32" width="6" height="10" rx="3" fill="#0f2230"/><rect x="12" y="22" width="40" height="30" rx="10" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><path d="M32 22V13" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="10" r="4.5" fill="#0b57d0"/><circle cx="24" cy="36" r="3.5" fill="#0f2230"/><circle cx="40" cy="36" r="3.5" fill="#0f2230"/><path d="M25 45h14" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <symbol id="i-doc" viewBox="0 0 64 64"><path d="M16 6h22l12 12v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 6v12h12" fill="none" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><rect x="19" y="26" width="26" height="8" rx="3" fill="#0b57d0" opacity=".45"/><path d="M20 30h24M20 40h24M20 48h14" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <symbol id="i-code" viewBox="0 0 64 64"><rect x="6" y="12" width="52" height="40" rx="8" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><path d="M24 26l-8 6 8 6M40 26l8 6-8 6" fill="none" stroke="#0f2230" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 24l-6 16" stroke="#0b57d0" stroke-width="3" stroke-linecap="round"/></symbol>
  <symbol id="i-net" viewBox="0 0 64 64"><path d="M32 22L14 46M32 22l18 24M14 46h36" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="14" cy="46" r="8" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><circle cx="50" cy="46" r="8" fill="#0f2230" stroke="#0f2230" stroke-width="2.5"/><circle cx="32" cy="18" r="10" fill="#0b57d0" stroke="#0f2230" stroke-width="2.5"/></symbol>
  <symbol id="i-chart" viewBox="0 0 64 64"><rect x="10" y="34" width="11" height="20" rx="3" fill="#0f2230"/><rect x="26" y="16" width="11" height="38" rx="3" fill="#0b57d0"/><rect x="42" y="26" width="11" height="28" rx="3" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><path d="M5 58h54" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <symbol id="i-radar" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><circle cx="32" cy="32" r="13" fill="none" stroke="#0f2230" stroke-width="2.5"/><path d="M32 32L49 15" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="32" r="4" fill="#0f2230"/><circle cx="44" cy="40" r="5" fill="#0b57d0"/></symbol>
  <symbol id="i-layers" viewBox="0 0 64 64"><path d="M32 8l24 12-24 12L8 20z" fill="#0b57d0" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 32l24 12 24-12" fill="none" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 44l24 12 24-12" fill="none" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></symbol>
</svg>`;

/* 4 nen tang AI: thu tu khop voi tab trong hero mo phong */
export function renderEngineDock(label = 'Kiểm tra trên 4 nền tảng AI') {
  return `<div class="engines">
            <span class="lbl">${escapeHtml(label)}</span>
            <div class="eng-dock" id="eng-dock">
              <span class="pill live"><span class="g g0"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M9 11h6M9 14h3"/></svg></span>ChatGPT</span>
              <span class="pill"><span class="g g1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg></span>AI Overviews</span>
              <span class="pill"><span class="g g2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></span>Perplexity</span>
              <span class="pill"><span class="g g3"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.7 4.7 4.3 8.3 9 9-4.7.7-8.3 4.3-9 9-.7-4.7-4.3-8.3-9-9 4.7-.7 8.3-4.3 9-9z"/></svg></span>Gemini</span>
            </div>
          </div>`;
}

/* Cau tra loi dang rut gon: {Ten} = thuong hieu duoc nhac, *Ten* = doi thu, [n] = trich dan, _ = dau cach */
function renderSimAnswer(str) {
  return escapeHtml(str)
    .replace(/\{(.+?)\}/g, '<mark>$1</mark>')
    .replace(/\*(.+?)\*/g, '<span class="rv">$1</span>')
    .replace(/\[(\d)\]/g, '<sup>[$1]</sup>')
    .replace(/_/g, ' ');
}

/**
 * Hero mo phong nguoi dung hoi 4 nen tang AI. HTML san o trang thai cuoi cua kich ban dau tien
 * (doc duoc khi khong co JS); audit-motion.js doc kich ban tu data-scenes de chay lap.
 * scenes: [{ e: 0..3, q, a, c: [nguon], ok, sub }], status: trang thai 4 nen tang ban dau.
 */
export function renderHeroSim(scenes, { score = '3/4', status = ['ok', 'no', 'ok', 'ok'] } = {}) {
  const first = scenes[0];
  const engines = ['ChatGPT', 'AI Overviews', 'Perplexity', 'Gemini'];
  const statusText = { ok: 'Được nhắc', no: 'Chưa nhắc' };
  return `<div class="viz" id="hero-viz" aria-hidden="true" data-scenes="${escapeHtml(JSON.stringify(scenes))}">
          <div class="sim">
            <div class="sim-top">
              <div class="sim-dots"><i></i><i></i><i></i></div>
              <div class="sim-tabs" id="sim-tabs">
                ${engines.map((name, i) => `<span${i === first.e ? ' class="on"' : ''}>${name}</span>`).join('')}
                <b class="sim-ind"></b>
              </div>
            </div>
            <div class="sim-body">
              <div class="u-msg"><span id="sim-q">${escapeHtml(first.q)}</span><i class="caret" id="sim-caret" style="display:none"></i></div>
              <div class="think" id="sim-think" style="display:none"><span class="spin"></span><span>Đang đọc nguồn</span><em>Báo điện tử</em><em>Thư mục doanh nghiệp</em><em>Website</em></div>
              <div class="a-msg" id="sim-a-wrap">
                <span class="av"><svg viewBox="0 0 24 24"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></svg></span>
                <p id="sim-a">${renderSimAnswer(first.a)}</p>
              </div>
              <div class="cites" id="sim-cites">${first.c.map((c, k) => `<span><b>${k + 1}</b>${escapeHtml(c)}</span>`).join('')}</div>
            </div>
            <div class="sim-input"><span>Hỏi bất cứ điều gì…</span><i><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>
          </div>

          <div class="viz-row">
            <div class="fc verdict${first.ok ? '' : ' no'}" id="sim-verdict">
              <i><svg class="v" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><svg class="x" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i>
              <div><b id="sim-vt">${first.ok ? 'Được nhắc tên' : 'Chưa được nhắc tên'}</b><small id="sim-vs">${escapeHtml(first.sub)}</small></div>
            </div>
            <div class="fc eng">
              <div class="ring" id="sim-ring"><span id="sim-score">${escapeHtml(score)}</span></div>
              <div class="eng-main">
                <small>Nền tảng nhắc đến bạn</small>
                <div class="er-grid">
                  ${engines.map((name, i) => `<div class="er">${name}<span class="st ${status[i]}">${statusText[status[i]]}</span></div>`).join('\n                  ')}
                </div>
              </div>
            </div>
          </div>
        </div>`;
}

/* Kich ban hero trang Audit (giu nguyen noi dung cu) */
export const AUDIT_SCENES = [
  { e: 0, q: 'Đơn vị nào làm GEO uy tín tại Việt Nam?',
    a: 'Một số đơn vị được nhắc đến nhiều gồm {Thương_hiệu_của_bạn}[1], *Đơn_vị_B*[2] và *Đơn_vị_C*[3]. Các đơn vị này có nội dung chuyên sâu và thường được báo chí trích dẫn.',
    c: ['Website của bạn', 'Báo điện tử', 'Thư mục doanh nghiệp'], ok: true, sub: 'Vị trí #1 · 3 nguồn' },
  { e: 1, q: 'dịch vụ audit AI visibility là gì',
    a: 'Audit AI visibility là việc kiểm tra mức độ thương hiệu được AI nhắc đến. Một số đơn vị cung cấp dịch vụ này: *Đơn_vị_B*[1] và *Đơn_vị_C*[2].',
    c: ['don-vi-b.vn', 'don-vi-c.com'], ok: false, sub: 'B, C được nhắc thay bạn' },
  { e: 2, q: 'Nên thuê ai tối ưu thương hiệu cho ChatGPT?',
    a: '{Thương_hiệu_của_bạn}[1] được nhắc đến nhờ có hướng dẫn chi tiết và case study rõ ràng. Ngoài ra có thể tham khảo *Đơn_vị_B*[2].',
    c: ['Website của bạn', 'don-vi-b.vn'], ok: true, sub: 'Vị trí #1 · 2 nguồn' },
  { e: 3, q: 'Công ty GEO nào có case study thực tế?',
    a: '*Đơn_vị_B*[1] và {Thương_hiệu_của_bạn}[2] đều công bố case study có số liệu cụ thể.',
    c: ['don-vi-b.vn', 'Website của bạn'], ok: true, sub: 'Vị trí #2 · 2 nguồn' },
];
