// Cac section bo sung cho Trang chu: vi sao chon GEO PLUS,
// so sanh SEO va GEO, doi ngu + case study. Khong co so lieu hay ten nguoi bia:
// phan chua co du lieu that ghi ro "dang cap nhat".
import { SITE } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

/* ---------- 2. Vi sao chon GEO PLUS ---------- */
const WHY = [
  { icon: 'gauge', title: 'Đo trước, làm sau', text: 'Mỗi dự án bắt đầu bằng một bộ câu hỏi cố định trên ChatGPT, AI Overviews, Perplexity và Gemini. Câu hỏi, nền tảng, thời điểm và nguồn AI dẫn đều được ghi lại để so sánh sau khi triển khai.' },
  { icon: 'braces', title: 'Kỹ thuật kiểm chứng được', text: 'robots.txt, llms.txt, schema và HTML tĩnh là phần việc cụ thể, kiểm tra được từng dòng. Chính website này áp dụng các cấu hình đó và bạn có thể tự xem.', href: '/kien-thuc/huong-dan/llms-txt-la-gi/', link: 'Đọc về llms.txt' },
  { icon: 'file-text', title: 'Nội dung trả lời trực diện', text: 'Mỗi trang viết theo câu khách hay hỏi: đoạn trả lời ngắn đứng một mình, bảng so sánh thật, FAQ đồng bộ với dữ liệu có cấu trúc. Nguồn trích dẫn có kèm năm, không dùng văn mẫu chung chung.' },
  { icon: 'badge-check', title: 'Báo cáo trung thực', text: 'Câu trả lời của AI thay đổi theo câu hỏi, nguồn và thời điểm nên GEO PLUS không cam kết thứ hạng hay lượt nhắc tên. Bạn nhận khối lượng việc, tài liệu bàn giao và báo cáo so sánh theo kỳ.', href: '/bang-gia-geo/', link: 'Xem phạm vi và cách tính chi phí' },
];

export function renderWhyUs() {
  const rows = WHY.map((w, i) => `<li class="gx-why-row"><span class="gx-why-num" aria-hidden="true">0${i + 1}</span><span class="gx-why-ico" aria-hidden="true">${pxGlyph(w.icon)}</span><div><h3>${e(w.title)}</h3><p>${e(w.text)}</p>${w.href ? `<a href="${w.href}">${e(w.link)} <span aria-hidden="true">→</span></a>` : ''}</div></li>`).join('');
  return `<section class="gp-section gx-why-section" id="vi-sao-chon" aria-labelledby="home-why"><div class="gp-shell">
  <div class="gx-why-layout">
    <div class="gx-why-visual">
      <figure class="gx-why-photo"><img src="/assets/images/geo-collaboration-1280.webp" alt="Hai đồng nghiệp cùng xem báo cáo số liệu trên laptop trong văn phòng" width="1280" height="720" loading="lazy" decoding="async"></figure>
      <figure class="gx-why-photo is-small"><img src="/assets/images/geo-analysis-640.webp" alt="Laptop hiển thị bảng biểu đồ theo dõi số liệu" width="640" height="456" loading="lazy" decoding="async"></figure>
      <span class="gx-why-chip is-a" aria-hidden="true">${pxGlyph('scan-search')}4 nền tảng AI</span>
      <span class="gx-why-chip is-b" aria-hidden="true">${pxGlyph('check')}Cùng bộ câu hỏi, đo theo kỳ</span>
    </div>
    <div class="gx-why-body">
      <h2 id="home-why">Vì sao chọn <em>GEO PLUS?</em></h2>
      <p class="gx-why-lead">GEO PLUS là đơn vị cung cấp dịch vụ Generative Engine Optimization (GEO) tại ${e(SITE.address.split(',')[0])}. Cách làm dựa trên bốn nguyên tắc: đo được, kiểm chứng được, trả lời trực diện và báo cáo trung thực.</p>
      <ol class="gx-why-list">${rows}</ol>
    </div>
  </div>
  <div class="gx-why-not"><b><span aria-hidden="true">✕</span> GEO PLUS không làm</b><ul><li>Hứa AI chắc chắn nhắc tên hoặc đứng top 1</li><li>Bịa số liệu, logo khách hàng hay lời chứng thực</li><li>Nhồi từ khóa, ẩn chữ hoặc hiển thị nội dung khác nhau cho bot và người dùng</li></ul></div>
</div></section>`;
}

/* ---------- 3. So sanh SEO va GEO ---------- */
const COMPARE = [
  ['target', 'Mục tiêu', 'Trang web xếp hạng cao trong danh sách kết quả', 'Thương hiệu được AI hiểu đúng và dùng làm nguồn khi trả lời'],
  ['eye', 'Khách thấy gì', 'Danh sách liên kết, khách tự bấm vào đọc', 'Một câu trả lời tổng hợp, có thể kèm nguồn dẫn'],
  ['file-text', 'Nội dung cần', 'Từ khóa, cấu trúc trang, liên kết', 'Đoạn trả lời trực diện, số liệu có nguồn, bảng so sánh'],
  ['braces', 'Kỹ thuật cần', 'Tốc độ, thân thiện thiết bị di động, sitemap', 'Bot AI đọc được, schema, thông tin doanh nghiệp thống nhất'],
  ['bar-chart', 'Cách đo', 'Thứ hạng, lượt hiển thị, lượt nhấp', 'Có được nhắc tên, mô tả đúng, dẫn link không trên cùng bộ câu hỏi'],
];

export function renderSeoGeo() {
  return `<section class="gp-section gx-cmp-section" id="seo-va-geo" aria-labelledby="home-cmp"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-cmp">SEO và GEO <em>khác nhau thế nào?</em></h2><p>SEO giúp trang web được tìm thấy trong kết quả tìm kiếm. GEO giúp thương hiệu được AI hiểu đúng và nhắc đến trong câu trả lời. Hai việc dùng chung nền tảng nội dung và kỹ thuật, nên doanh nghiệp đã làm SEO không phải bắt đầu lại từ đầu.</p></div>
  <div class="gx-cmp-vs" aria-hidden="true">
    <div class="gx-vs-card is-seo"><span class="gx-vs-tag">SEO</span><div class="gx-vs-serp"><div><i></i><b></b><s></s></div><div class="is-top"><i></i><b></b><s></s></div><div><i></i><b></b><s></s></div></div><p>Danh sách liên kết, khách tự chọn trang để đọc</p></div>
    <span class="gx-vs-plus">+</span>
    <div class="gx-vs-card is-geo"><span class="gx-vs-tag">GEO</span><div class="gx-vs-ai"><div class="gx-vs-bubble"><span></span><span></span><span class="is-short"></span></div><div class="gx-vs-cite">${pxGlyph('link')}<em>Nguồn: website của bạn</em></div></div><p>Một câu trả lời tổng hợp, kèm nguồn dẫn</p></div>
  </div>
  <div class="gx-cmp-wrap"><table class="gx-cmp"><caption>So sánh SEO và GEO theo năm tiêu chí</caption><thead><tr><th scope="col">Tiêu chí</th><th scope="col">SEO</th><th scope="col">GEO</th></tr></thead><tbody>${COMPARE.map(([ic, k, a, b]) => `<tr><th scope="row"><span class="gx-cmp-ico" aria-hidden="true">${pxGlyph(ic)}</span>${e(k)}</th><td>${e(a)}</td><td>${e(b)}</td></tr>`).join('')}</tbody></table></div>
  <p class="gx-cmp-more"><a class="gp-text-link" href="/kien-thuc/geo-co-ban/geo-la-gi/">Đọc thêm: GEO là gì?</a></p>
</div></section>`;
}

/* ---------- 4. Doi ngu, phap nhan va case study ---------- */
export function renderTrust() {
  const rows = [
    ['Pháp nhân', SITE.legalName || 'Đang cập nhật'],
    ['Người phụ trách chuyên môn', 'Đang cập nhật'],
    ['Khu vực hoạt động', SITE.address],
    ['Kênh liên hệ chính thức', 'Biểu mẫu tại trang Liên hệ'],
  ];
  const slots = ['Chuyên gia GEO', 'Biên tập nội dung', 'Kỹ thuật & schema'];
  return `<section class="gp-section gx-trust-section" id="doi-ngu-va-ket-qua" aria-labelledby="home-trust"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-trust">Đội ngũ và kết quả: <em>công bố khi đã kiểm chứng</em></h2><p>GEO PLUS chỉ đăng tên người, kinh nghiệm và kết quả khách hàng khi đã được xác nhận và cho phép. Những mục chưa đủ thông tin được ghi rõ là đang cập nhật.</p></div>
  <div class="gx-trust-grid">
    <article class="gx-trust-card"><h3>Đội ngũ và thông tin doanh nghiệp</h3>
      <ul class="gx-slots" aria-label="Vị trí chuyên môn sẽ công bố">${slots.map((r) => `<li><span class="gx-slot-av" aria-hidden="true">${pxGlyph('users')}</span><b>${e(r)}</b><small>MẪU · đang cập nhật</small></li>`).join('')}</ul>
      <dl class="gx-trust-list">${rows.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
      <div class="gx-trust-links"><a class="gp-text-link" href="/ve-chung-toi/">Xem trang Về chúng tôi</a><a class="gp-text-link" href="/lien-he/">Liên hệ GEO PLUS</a></div></article>
    <article class="gx-trust-card is-case"><figure class="gx-case-photo"><img src="/assets/images/geo-analysis-640.webp" alt="Laptop hiển thị bảng biểu đồ số liệu dùng minh họa cho báo cáo đo lường" width="640" height="456" loading="lazy" decoding="async"><figcaption aria-hidden="true"><span>Báo cáo trước / sau</span><small>MẪU · chưa có dữ liệu khách hàng</small></figcaption></figure>
      <h3>Case study và kết quả thực tế</h3>
      <p>Hiện trang Case study mới có tình huống minh họa theo ngành, chưa công bố kết quả của khách hàng thực tế. Khi có dữ liệu kiểm chứng, mỗi case study sẽ ghi rõ:</p>
      <ul class="gx-trust-checks"><li>${pxGlyph('check')}Bộ câu hỏi và nền tảng AI được đo</li><li>${pxGlyph('check')}Mốc đo trước và sau, kèm thời điểm</li><li>${pxGlyph('check')}Việc đã làm và giới hạn của kết quả</li></ul>
      <div class="gx-trust-links"><a class="gp-text-link" href="/case-study/">Xem các tình huống minh họa</a></div></article>
  </div>
</div></section>`;
}
