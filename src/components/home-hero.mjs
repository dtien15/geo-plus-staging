/**
 * Hero Trang chu: chu can giua, ben duoi la khung minh hoa rong "AI tra loi + nguon trich dan".
 * Moi noi dung nam trong HTML (khong JS van du). Chuyen dong: /assets/home-hero.js (GSAP), CSS: /assets/home-hero.css.
 * Khung minh hoa ghi ro "Minh hoa", khong trinh bay nhu ket qua do that.
 */
import { pxGlyph } from './px.mjs';

const ENGINES = ['ChatGPT', 'AI Overviews', 'Perplexity', 'Gemini'];

const SOURCES = [
  { n: 1, icon: 'globe', title: 'website-cua-ban.vn', meta: 'Trang dịch vụ · dữ liệu Organization', brand: true },
  { n: 2, icon: 'badge-check', title: 'Hồ sơ chuyên gia', meta: 'Tác giả · kinh nghiệm thực tế' },
  { n: 3, icon: 'link', title: 'Báo ngành', meta: 'Nguồn độc lập nhắc tên' },
];

export function renderHomeHero() {
  return `<section class="hx" aria-labelledby="h1">
  <div class="hx-bg" aria-hidden="true"><span class="hx-grid"></span><span class="hx-glow g1"></span><span class="hx-glow g2"></span><span class="hx-beam"></span></div>
  <div class="hx-copy">
    <p class="hx-badge"><i></i>GEO PLUS · Thương hiệu &amp; AI Search</p>
    <h1 id="h1"><span class="hx-l">Thương hiệu của bạn.</span> <em><span class="hx-l">Một vị thế mới</span> <span class="hx-l">trong thế giới AI.</span></em></h1>
    <p class="hx-lead">GEO PLUS giúp doanh nghiệp được ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và nhắc đến khi khách hàng hỏi về sản phẩm, dịch vụ của bạn.</p>
    <div class="hx-actions">
      <a class="hx-btn" href="/dich-vu-geo/">Xem Dịch vụ GEO<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <a class="hx-link" href="/dich-vu-geo/audit-ai-visibility/">Bắt đầu với Audit AI Visibility</a>
    </div>
    <ul class="hx-engines" aria-label="Các nền tảng AI">${ENGINES.map((e) => `<li>${e}</li>`).join('')}</ul>
  </div>

  <div class="hx-stage">
    <figure class="hx-shot">
      <div class="hx-bar">
        <span class="hx-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <div class="hx-tabs" aria-hidden="true">${ENGINES.map((e, i) => `<span${i === 0 ? ' class="is-on"' : ''}>${e}</span>`).join('')}<b class="hx-tab-ink"></b></div>
        <span class="hx-tag">Minh họa</span>
      </div>
      <div class="hx-body">
        <div class="hx-chat">
          <p class="hx-q"><span>Khách hàng hỏi AI</span>Đơn vị nào phù hợp để tư vấn giải pháp cho doanh nghiệp của tôi?</p>
          <div class="hx-a">
            <span class="hx-spark">${pxGlyph('sparkles')}</span>
            <div class="hx-a-body">
              <p class="hx-line">Nên ưu tiên đơn vị có <mark>chuyên môn được xác thực</mark> và phạm vi giải pháp rõ ràng <sup>1</sup></p>
              <p class="hx-line">Đối chiếu thêm <mark>dữ liệu gốc</mark>, hồ sơ chuyên gia và nhận xét từ nguồn độc lập <sup>2</sup><sup>3</sup></p>
              <div class="hx-skel" aria-hidden="true"><i></i><i></i></div>
            </div>
          </div>
        </div>
        <div class="hx-sources">
          <p class="hx-sources-t">Nguồn được trích dẫn</p>
          <ol>${SOURCES.map(
            (s) => `<li class="hx-src${s.brand ? ' is-brand' : ''}"><b>${s.n}</b><span class="hx-src-ico">${pxGlyph(s.icon)}</span><span class="hx-src-txt"><strong>${s.title}</strong><small>${s.meta}</small></span>${s.brand ? '<em>Thương hiệu của bạn</em>' : ''}</li>`
          ).join('')}</ol>
          <div class="hx-signals"><span>Tín hiệu AI cần</span><ul><li>${pxGlyph('check')}Danh tính</li><li>${pxGlyph('check')}Chuyên môn</li><li>${pxGlyph('check')}Bằng chứng</li></ul></div>
        </div>
      </div>
      <figcaption>Minh họa cách AI tổng hợp câu trả lời và dẫn nguồn · không phải kết quả đo thực tế</figcaption>
    </figure>
  </div>
</section>`;
}
