// Cac section bo sung cho Trang chu: cong cu kiem tra GEO, vi sao chon GEO PLUS,
// so sanh SEO va GEO, doi ngu + case study. Khong co so lieu hay ten nguoi bia:
// phan chua co du lieu that ghi ro "dang cap nhat".
import { SITE } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

/* ---------- 1. Cong cu kiem tra muc do san sang cho AI ---------- */
export const CHECK_ITEMS = [
  { id: 'robots', q: 'robots.txt không chặn các bot AI (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended)', fix: 'Rà lại robots.txt để các bot AI đọc được trang dịch vụ và bài kiến thức.', href: '/dich-vu-geo/schema-entity/', link: 'Xem dịch vụ Schema & Entity' },
  { id: 'html', q: 'Nội dung chính (giá, điều kiện, câu trả lời) có sẵn trong HTML, không chỉ hiện sau khi chạy JavaScript', fix: 'Dựng sẵn nội dung quan trọng trong HTML để bot không phải chạy JavaScript mới thấy.', href: '/dich-vu-geo/schema-entity/', link: 'Xem dịch vụ Schema & Entity' },
  { id: 'answer', q: 'Mỗi trang dịch vụ có đoạn trả lời trực diện 40–60 từ ngay dưới tiêu đề', fix: 'Thêm đoạn trả lời trực diện dưới tiêu đề để AI có đoạn trích đứng một mình.', href: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/', link: 'Xem dịch vụ Tối ưu nội dung cho AI' },
  { id: 'faq', q: 'Có phần hỏi đáp thật, trả lời đúng câu khách hay hỏi', fix: 'Viết phần hỏi đáp từ câu khách thật sự hỏi, đồng bộ với dữ liệu có cấu trúc FAQPage.', href: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/', link: 'Xem dịch vụ Tối ưu nội dung cho AI' },
  { id: 'schema', q: 'Có dữ liệu có cấu trúc (schema.org) khai báo tên, lĩnh vực và liên hệ doanh nghiệp', fix: 'Khai báo Organization và loại schema phù hợp từng trang, khớp với nội dung hiển thị.', href: '/dich-vu-geo/schema-entity/', link: 'Xem dịch vụ Schema & Entity' },
  { id: 'nap', q: 'Tên, địa chỉ, số điện thoại giống nhau trên website, Google Maps, mạng xã hội và danh bạ', fix: 'Thống nhất tên thương hiệu và thông tin liên hệ ở mọi nơi để AI không gộp nhầm.', href: '/dich-vu-geo/schema-entity/', link: 'Xem dịch vụ Schema & Entity' },
  { id: 'sources', q: 'Có nguồn bên ngoài nhắc tên doanh nghiệp (báo ngành, hiệp hội, đối tác)', fix: 'Bổ sung nguồn độc lập để AI có cơ sở đối chiếu thay vì chỉ dựa vào website của bạn.', href: '/dich-vu-geo/goi-geo-tron-goi/', link: 'Xem dịch vụ Gói GEO trọn gói' },
  { id: 'measure', q: 'Đã từng hỏi AI các câu khách hay hỏi và ghi lại kết quả để so sánh theo thời gian', fix: 'Lập bộ câu hỏi cố định và ghi lại câu trả lời của từng nền tảng AI để có mốc so sánh.', href: '/dich-vu-geo/audit-ai-visibility/', link: 'Xem dịch vụ Audit AI Visibility' },
];

export function renderGeoCheck() {
  const items = CHECK_ITEMS.map((it, i) => `<li><label class="gx-chk-item"><input type="checkbox" name="${it.id}" data-fix="${e(it.fix)}" data-href="${e(it.href)}" data-link="${e(it.link)}"><span class="gx-chk-box" aria-hidden="true"></span><span class="gx-chk-q"><i>${String(i + 1).padStart(2, '0')}</i>${e(it.q)}</span></label></li>`).join('');
  return `<section class="gp-section gx-chk-section" id="kiem-tra-geo" aria-labelledby="home-check"><div class="gp-shell">
  <div class="gx-section-intro"><h2 id="home-check">Website của bạn đã sẵn sàng <em>cho AI chưa?</em></h2><div><p>Công cụ này là bản tự đánh giá nhanh gồm 8 điều kiện nền tảng để AI đọc và trích dẫn được website. Bạn tick những mục đã có, công cụ cho điểm và liệt kê việc cần cải thiện. Công cụ không quét website của bạn; để kiểm tra thực tế bằng cách hỏi AI, hãy dùng <a href="/dich-vu-geo/audit-ai-visibility/">Audit AI Visibility</a>.</p></div></div>
  <form class="gx-chk" data-geo-check novalidate>
    <div class="gx-chk-domain"><label for="chk-domain">Website của bạn <small>(không bắt buộc, dùng để điền sẵn khi bạn chuyển sang trang tư vấn)</small></label><input id="chk-domain" name="website" type="text" inputmode="url" autocomplete="url" placeholder="vidu.com"></div>
    <fieldset class="gx-chk-list"><legend>Website của bạn đã có những điều kiện nào?</legend><ul>${items}</ul></fieldset>
    <div class="gx-chk-actions"><button class="tbtn" type="submit">Xem kết quả</button><span class="gx-chk-note">Kết quả chỉ xử lý trên trình duyệt của bạn, không gửi đi đâu.</span></div>
    <div class="gx-chk-result" data-check-result tabindex="-1" aria-live="polite" hidden>
      <div class="gx-chk-score"><b data-check-score>0/8</b><div><strong data-check-level></strong><p data-check-summary></p></div></div>
      <div class="gx-chk-todo"><h3>Việc nên làm trước</h3><ul data-check-todo></ul></div>
      <div class="gx-chk-next"><a class="gp-button" data-check-contact href="/lien-he/">Trao đổi về kết quả này</a><a class="gp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra thực tế bằng Audit AI Visibility</a></div>
    </div>
  </form>
</div></section>`;
}

/* ---------- 2. Vi sao chon GEO PLUS ---------- */
const WHY = [
  { icon: 'gauge', title: 'Đo trước, làm sau', text: 'Mỗi dự án bắt đầu bằng một bộ câu hỏi cố định trên ChatGPT, AI Overviews, Perplexity và Gemini. Câu hỏi, nền tảng, thời điểm và nguồn AI dẫn đều được ghi lại để so sánh sau khi triển khai.' },
  { icon: 'braces', title: 'Kỹ thuật kiểm chứng được', text: 'robots.txt, llms.txt, schema và HTML tĩnh là phần việc cụ thể, kiểm tra được từng dòng. Chính website này áp dụng các cấu hình đó và bạn có thể tự xem.', href: '/kien-thuc/huong-dan/llms-txt-la-gi/', link: 'Đọc về llms.txt' },
  { icon: 'file-text', title: 'Nội dung trả lời trực diện', text: 'Mỗi trang viết theo câu khách hay hỏi: đoạn trả lời ngắn đứng một mình, bảng so sánh thật, FAQ đồng bộ với dữ liệu có cấu trúc. Nguồn trích dẫn có kèm năm, không dùng văn mẫu chung chung.' },
  { icon: 'badge-check', title: 'Báo cáo trung thực', text: 'Câu trả lời của AI thay đổi theo câu hỏi, nguồn và thời điểm nên GEO PLUS không cam kết thứ hạng hay lượt nhắc tên. Bạn nhận khối lượng việc, tài liệu bàn giao và báo cáo so sánh theo kỳ.', href: '/bang-gia-geo/', link: 'Xem phạm vi và cách tính chi phí' },
];

export function renderWhyUs() {
  return `<section class="gp-section gx-why-section" id="vi-sao-chon" aria-labelledby="home-why"><div class="gp-shell">
  <div class="gx-section-intro"><h2 id="home-why">Vì sao chọn <em>GEO PLUS?</em></h2><p>GEO PLUS là đơn vị cung cấp dịch vụ Generative Engine Optimization (GEO) tại ${e(SITE.address.split(',')[0])}. Cách làm của chúng tôi dựa trên bốn nguyên tắc: đo được, kiểm chứng được, trả lời trực diện và báo cáo trung thực.</p></div>
  <ul class="gx-why-grid">${WHY.map((w) => `<li class="gx-why-card"><span class="gx-why-ico" aria-hidden="true">${pxGlyph(w.icon)}</span><h3>${e(w.title)}</h3><p>${e(w.text)}</p>${w.href ? `<a href="${w.href}">${e(w.link)} <span aria-hidden="true">→</span></a>` : ''}</li>`).join('')}</ul>
  <div class="gx-why-not"><b>GEO PLUS không làm:</b><ul><li>Hứa AI chắc chắn nhắc tên hoặc đứng top 1</li><li>Bịa số liệu, logo khách hàng hay lời chứng thực</li><li>Nhồi từ khóa, ẩn chữ hoặc hiển thị nội dung khác nhau cho bot và người dùng</li></ul></div>
</div></section>`;
}

/* ---------- 3. So sanh SEO va GEO ---------- */
const COMPARE = [
  ['Mục tiêu', 'Trang web xếp hạng cao trong danh sách kết quả', 'Thương hiệu được AI hiểu đúng và dùng làm nguồn khi trả lời'],
  ['Khách thấy gì', 'Danh sách liên kết, khách tự bấm vào đọc', 'Một câu trả lời tổng hợp, có thể kèm nguồn dẫn'],
  ['Nội dung cần', 'Từ khóa, cấu trúc trang, liên kết', 'Đoạn trả lời trực diện, số liệu có nguồn, bảng so sánh'],
  ['Kỹ thuật cần', 'Tốc độ, thân thiện thiết bị di động, sitemap', 'Bot AI đọc được, schema, thông tin doanh nghiệp thống nhất'],
  ['Cách đo', 'Thứ hạng, lượt hiển thị, lượt nhấp', 'Có được nhắc tên, mô tả đúng, dẫn link không trên cùng bộ câu hỏi'],
];

export function renderSeoGeo() {
  return `<section class="gp-section gx-cmp-section" id="seo-va-geo" aria-labelledby="home-cmp"><div class="gp-shell">
  <div class="gx-section-intro"><h2 id="home-cmp">SEO và GEO <em>khác nhau thế nào?</em></h2><p>SEO giúp trang web được tìm thấy trong kết quả tìm kiếm. GEO giúp thương hiệu được AI hiểu đúng và nhắc đến trong câu trả lời. Hai việc dùng chung nền tảng nội dung và kỹ thuật, nên doanh nghiệp đã làm SEO không phải bắt đầu lại từ đầu.</p></div>
  <div class="gx-cmp-wrap"><table class="gx-cmp"><caption>So sánh SEO và GEO theo năm tiêu chí</caption><thead><tr><th scope="col">Tiêu chí</th><th scope="col">SEO</th><th scope="col">GEO</th></tr></thead><tbody>${COMPARE.map(([k, a, b]) => `<tr><th scope="row">${e(k)}</th><td>${e(a)}</td><td>${e(b)}</td></tr>`).join('')}</tbody></table></div>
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
  return `<section class="gp-section gx-trust-section" id="doi-ngu-va-ket-qua" aria-labelledby="home-trust"><div class="gp-shell">
  <div class="gx-section-intro"><h2 id="home-trust">Đội ngũ và kết quả: <em>công bố khi đã kiểm chứng</em></h2><p>GEO PLUS chỉ đăng tên người, kinh nghiệm và kết quả khách hàng khi đã được xác nhận và cho phép. Những mục chưa đủ thông tin được ghi rõ là đang cập nhật.</p></div>
  <div class="gx-trust-grid">
    <article class="gx-trust-card"><h3>Đội ngũ và thông tin doanh nghiệp</h3>
      <dl class="gx-trust-list">${rows.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
      <div class="gx-trust-links"><a class="gp-text-link" href="/ve-chung-toi/">Xem trang Về chúng tôi</a><a class="gp-text-link" href="/lien-he/">Liên hệ GEO PLUS</a></div></article>
    <article class="gx-trust-card"><h3>Case study và kết quả thực tế</h3>
      <p>Hiện trang Case study mới có tình huống minh họa theo ngành, chưa công bố kết quả của khách hàng thực tế. Khi có dữ liệu kiểm chứng, mỗi case study sẽ ghi rõ:</p>
      <ul class="gx-trust-checks"><li>${pxGlyph('check')}Bộ câu hỏi và nền tảng AI được đo</li><li>${pxGlyph('check')}Mốc đo trước và sau, kèm thời điểm</li><li>${pxGlyph('check')}Việc đã làm và giới hạn của kết quả</li></ul>
      <div class="gx-trust-links"><a class="gp-text-link" href="/case-study/">Xem các tình huống minh họa</a></div></article>
  </div>
</div></section>`;
}
