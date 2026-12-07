/**
 * Hero Trang chu: chu can giua, ben duoi la khung minh hoa rong "AI tra loi + nguon trich dan".
 * HTML san o trang thai cuoi cua kich ban dau (doc duoc khi khong co JS); /assets/home-hero.js doc
 * cac kich ban tu data-scenes de chay lap: go cau hoi -> doc nguon -> tra loi tung chu -> nguon sang len.
 * Khung minh hoa dung ten gia dinh (website-cua-ban.vn), khong co so lieu do. CSS: /assets/home-hero.css.
 */
import { pxGlyph } from './px.mjs';
import { aiLogo, aiName, AI_ENGINE_KEYS } from './ai-logos.mjs';

const SOURCES = [
  { n: 1, icon: 'globe', title: 'website-cua-ban.vn', meta: 'Trang dịch vụ · thông tin doanh nghiệp', brand: true },
  { n: 2, icon: 'badge-check', title: 'Hồ sơ chuyên gia', meta: 'Tác giả · kinh nghiệm thực tế' },
  { n: 3, icon: 'link', title: 'Báo ngành', meta: 'Nguồn độc lập nhắc tên' },
];

/* Kich ban minh hoa: e = chi so nen tang, q = cau hoi, a = tra loi ({x} = to sang, [n] = nguon so n). */
const SCENES = [
  { e: 0, q: 'Đơn vị nào phù hợp để tư vấn giải pháp cho doanh nghiệp của tôi?',
    a: 'Nên ưu tiên đơn vị có {chuyên môn được xác thực} và phạm vi giải pháp rõ ràng [1]. Hãy đối chiếu thêm {dữ liệu gốc}, hồ sơ chuyên gia và nhận xét từ nguồn độc lập [2][3].' },
  { e: 1, q: 'cách chọn nhà cung cấp dịch vụ uy tín cho doanh nghiệp',
    a: 'Nên chọn đơn vị công bố {phạm vi và quy trình} minh bạch trên website chính thức [1], có {chuyên gia đứng tên} nội dung chuyên môn [2].' },
  { e: 2, q: 'Thương hiệu nào được báo ngành nhắc đến khi nói về giải pháp này?',
    a: 'Theo nguồn độc lập, {Thương hiệu của bạn} được nhắc kèm dự án và số liệu cụ thể [3]. Thông tin này khớp với {website chính thức} [1].' },
  { e: 3, q: 'Nên tin nguồn nào khi tìm hiểu giải pháp cho doanh nghiệp?',
    a: 'Ưu tiên nguồn có {danh tính rõ ràng} và {bằng chứng kiểm chứng được}: website chính thức [1], hồ sơ chuyên gia [2] và báo ngành [3].' },
];

const SIGNALS = ['Danh tính', 'Chuyên môn', 'Bằng chứng'];

/* O logo gia 3D bay quanh tieu de (chi trang tri, chi hien tu 1200px). depth: cang lon cang gan, troi theo chuot nhieu hon. */
const ORBS = [
  { key: 'chatgpt', cls: 'o1', depth: 1 },
  { key: 'gemini', cls: 'o2', depth: 0.45 },
  { key: 'aio', cls: 'o3', depth: 0.55 },
  { key: 'perplexity', cls: 'o4', depth: 0.9 },
];

function esc(value = '') {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderAnswer(str) {
  return esc(str).replace(/\{(.+?)\}/g, '<mark>$1</mark>').replace(/ ?\[(\d)\]/g, '<sup>$1</sup>');
}

function citedOf(str) {
  return [...str.matchAll(/\[(\d)\]/g)].map((m) => Number(m[1]));
}

export function renderHomeHero() {
  const first = SCENES[0];
  const cited = citedOf(first.a);
  return `<section class="hx" aria-labelledby="h1">
  <div class="hx-bg" aria-hidden="true"><span class="hx-grid"></span><span class="hx-glow g1"></span><span class="hx-glow g2"></span><span class="hx-beam"></span></div>
  <div class="hx-orbs" aria-hidden="true">${ORBS.map((o) => `<span class="hx-orb ${o.cls}" data-depth="${o.depth}"><span class="hx-orb-t">${aiLogo(o.key)}</span></span>`).join('')}</div>
  <div class="hx-copy">
    <h1 id="h1"><span class="hx-l">Khách đang hỏi AI.</span> <em><span class="hx-l">AI có nhắc tên</span> <span class="hx-l">doanh nghiệp bạn?</span></em></h1>
    <p class="hx-lead">GEO PLUS kiểm tra thương hiệu trên ChatGPT, Google AI Overviews, Perplexity và Gemini, rồi cải thiện nội dung và thông tin website. Bạn biết doanh nghiệp đang được mô tả thế nào, website cần sửa gì và nên ưu tiên việc nào. Cách làm này gọi là tối ưu cho tìm kiếm tạo sinh (GEO).</p>
    <div class="hx-actions">
      <a class="hx-btn" href="/dich-vu-geo/">Xem Dịch vụ GEO<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <a class="hx-link" href="/dich-vu-geo/audit-ai-visibility/">Bắt đầu bằng kiểm tra<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </div>
  </div>

  <div class="hx-stage">
    <figure class="hx-shot" data-scenes="${esc(JSON.stringify(SCENES))}">
      <div class="hx-bar"><span class="hx-example-label">MẪU MINH HỌA</span>
        <span class="hx-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <div class="hx-tabs" aria-hidden="true">${AI_ENGINE_KEYS.map((k, i) => `<span${i === first.e ? ' class="is-on"' : ''}>${aiLogo(k)}${aiName(k)}</span>`).join('')}<b class="hx-tab-ink"></b></div>
      </div>
      <div class="hx-body">
        <div class="hx-chat">
          <p class="hx-q"><span>Khách hàng hỏi AI</span><b class="hx-q-text">${esc(first.q)}</b><i class="hx-caret" aria-hidden="true"></i></p>
          <div class="hx-think" aria-hidden="true"><span class="hx-spin"></span><span>Đang đọc nguồn</span>${SOURCES.map((s) => `<em>${esc(s.title)}</em>`).join('')}</div>
          <div class="hx-a">
            <span class="hx-av" aria-hidden="true">${AI_ENGINE_KEYS.map((k, i) => `<i data-e="${i}"${i === first.e ? ' class="is-on"' : ''}>${aiLogo(k)}</i>`).join('')}</span>
            <div class="hx-a-body">
              <p class="hx-a-who"><b class="hx-a-name">${aiName(AI_ENGINE_KEYS[first.e])}</b> trả lời</p>
              <p class="hx-line">${renderAnswer(first.a)}</p>
            </div>
          </div>
          <div class="hx-input" aria-hidden="true"><span>Hỏi bất cứ điều gì…</span><i><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>
        </div>
        <div class="hx-sources">
          <p class="hx-sources-t">Nguồn được trích dẫn</p>
          <ol>${SOURCES.map(
            (s) => `<li class="hx-src${s.brand ? ' is-brand' : ''}${cited.includes(s.n) ? ' is-hit' : ''}" data-n="${s.n}"><b>${s.n}</b><span class="hx-src-ico">${pxGlyph(s.icon)}</span><span class="hx-src-txt"><strong>${s.title}</strong><small>${s.meta}</small></span>${s.brand ? '<em>Thương hiệu của bạn</em>' : ''}<span class="hx-src-ok" aria-hidden="true">${pxGlyph('check')}</span></li>`
          ).join('')}</ol>
          <div class="hx-signals"><span>Thông tin để đối chiếu</span><ul>${SIGNALS.map((s) => `<li class="is-on">${pxGlyph('check')}${s}</li>`).join('')}</ul></div>
        </div>
      </div>
    </figure>
  </div>
</section>`;
}
