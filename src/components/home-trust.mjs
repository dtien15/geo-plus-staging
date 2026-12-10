// Cac section bo sung cho Trang chu: vi sao chon GEO PLUS,
// so sanh SEO va GEO, doi ngu + case study. Khong co so lieu hay ten nguoi bia:
// phan chua co du lieu that ghi ro "dang cap nhat".
import { SITE } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

/* ---------- 2. Vi sao chon GEO PLUS (bento voi minh hoa giao dien) ---------- */
const DOT = (c) => `<i class="d-${c}"></i>`;
function trackerMock() {
  const rows = [['Câu hỏi 1', ['g', 'g', 'a', 'g']], ['Câu hỏi 2', ['a', 'n', 'g', 'n']], ['Câu hỏi 3', ['g', 'g', 'g', 'a']]];
  return `<div class="gx-mock gx-mock-track" aria-hidden="true"><div class="gx-mock-bar"><span>Bảng theo dõi</span><em>MẪU</em></div>
  <div class="gx-trk"><span></span>${['ChatGPT', 'AI Overviews', 'Perplexity', 'Gemini'].map((n) => `<b>${n}</b>`).join('')}${rows.map(([q, d]) => `<span>${q}</span>${d.map((c) => `<u>${DOT(c)}</u>`).join('')}`).join('')}</div>
  <div class="gx-trk-key"><span>${DOT('g')}Nhắc tên đúng</span><span>${DOT('a')}Mô tả chưa đúng</span><span>${DOT('n')}Chưa nhắc</span></div></div>`;
}
function codeMock() {
  return `<div class="gx-mock gx-mock-code" aria-hidden="true"><div class="gx-mock-bar"><span>robots.txt</span></div><pre><code><b>User-agent:</b> GPTBot
<b>Allow:</b> /

<b>User-agent:</b> ClaudeBot
<b>Allow:</b> /

<b>Sitemap:</b> /sitemap.xml</code></pre></div>`;
}
function answerMock() {
  return `<div class="gx-mock gx-mock-ans" aria-hidden="true"><div class="gx-ans-h">H2 · Câu hỏi khách hay hỏi</div><div class="gx-ans-box"><small>Đoạn trả lời 40–60 từ</small><span></span><span></span><span class="is-s"></span></div><div class="gx-ans-chips"><em>Bảng so sánh</em><em>FAQ</em><em>Nguồn kèm năm</em></div></div>`;
}

export function renderWhyUs() {
  return `<section class="gp-section gx-why-section" id="vi-sao-chon" aria-labelledby="home-why"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-why">Vì sao chọn <em>GEO PLUS?</em></h2><p>GEO PLUS là đơn vị cung cấp dịch vụ Generative Engine Optimization (GEO) tại ${e(SITE.address.split(',')[0])}. Cách làm dựa trên bốn nguyên tắc: đo được, kiểm chứng được, trả lời trực diện và báo cáo trung thực.</p></div>
  <div class="gx-why-bento">
    <article class="gx-why-card is-track"><div class="gx-why-text"><span class="gx-why-ico" aria-hidden="true">${pxGlyph('gauge')}</span><h3>Đo trước, làm sau</h3><p>Mỗi dự án bắt đầu bằng một bộ câu hỏi cố định trên ChatGPT, AI Overviews, Perplexity và Gemini. Câu hỏi, nền tảng, thời điểm và nguồn AI dẫn đều được ghi lại để so sánh sau khi triển khai.</p></div>${trackerMock()}</article>
    <article class="gx-why-card is-code"><div class="gx-why-text"><span class="gx-why-ico" aria-hidden="true">${pxGlyph('braces')}</span><h3>Kỹ thuật kiểm chứng được</h3><p>robots.txt, llms.txt, schema và HTML tĩnh là phần việc cụ thể, kiểm tra được từng dòng. Chính website này áp dụng các cấu hình đó.</p><a href="/kien-thuc/huong-dan/llms-txt-la-gi/">Đọc về llms.txt <span aria-hidden="true">→</span></a></div>${codeMock()}</article>
    <article class="gx-why-card is-ans"><div class="gx-why-text"><span class="gx-why-ico" aria-hidden="true">${pxGlyph('file-text')}</span><h3>Nội dung trả lời trực diện</h3><p>Mỗi trang viết theo câu khách hay hỏi: đoạn trả lời ngắn đứng một mình, bảng so sánh thật, FAQ đồng bộ với dữ liệu có cấu trúc, nguồn có kèm năm.</p></div>${answerMock()}</article>
    <article class="gx-why-card is-honest"><div class="gx-why-text"><span class="gx-why-ico" aria-hidden="true">${pxGlyph('badge-check')}</span><h3>Báo cáo trung thực</h3><p>Câu trả lời của AI thay đổi theo câu hỏi, nguồn và thời điểm nên GEO PLUS không cam kết thứ hạng hay lượt nhắc tên. Bạn nhận khối lượng việc, tài liệu bàn giao và báo cáo so sánh theo kỳ.</p><a href="/bang-gia-geo/">Xem phạm vi và cách tính chi phí <span aria-hidden="true">→</span></a></div>
      <div class="gx-honest-cols"><div><b>Chúng tôi cam kết</b><ul><li>Khối lượng việc rõ ràng</li><li>Tài liệu bàn giao đầy đủ</li><li>Báo cáo đo trên cùng bộ câu hỏi</li></ul></div><div class="is-no"><b>Chúng tôi không làm</b><ul><li>Hứa AI chắc chắn nhắc tên, top 1</li><li>Bịa số liệu, logo, lời chứng thực</li><li>Nhồi từ khóa, ẩn chữ, cloaking</li></ul></div></div></article>
  </div>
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
  const q = 'Phần mềm kế toán nào hợp công ty 20 nhân viên?';
  const results = [['1', 'is-top'], ['2', ''], ['3', '']].map(([n, c]) => `<div class="gx-sr ${c}"><span class="gx-sr-n">${n}</span><div><s></s><b></b><i></i></div></div>`).join('');
  return `<section class="gp-section gx-cmp-section" id="seo-va-geo" aria-labelledby="home-cmp"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-cmp">SEO và GEO <em>khác nhau thế nào?</em></h2><p>SEO giúp trang web được tìm thấy trong kết quả tìm kiếm. GEO giúp thương hiệu được AI hiểu đúng và nhắc đến trong câu trả lời. Hai việc dùng chung nền tảng nội dung và kỹ thuật, nên doanh nghiệp đã làm SEO không phải bắt đầu lại từ đầu.</p></div>
  <div class="gx-vs" aria-hidden="true">
    <div class="gx-vs-panel is-seo"><div class="gx-vs-title"><b>SEO</b><span>Được tìm thấy trong danh sách</span></div>
      <div class="gx-vs-screen"><div class="gx-vs-search">${pxGlyph('scan-search')}<span>${e(q)}</span></div>${results}</div>
      <p>Khách tự so sánh và bấm vào từng trang để đọc.</p></div>
    <span class="gx-vs-badge">VS</span>
    <div class="gx-vs-panel is-geo"><div class="gx-vs-title"><b>GEO</b><span>Được AI nhắc đến trong câu trả lời</span></div>
      <div class="gx-vs-screen"><div class="gx-chat-q">${e(q)}</div><div class="gx-chat-a"><span class="gx-chat-ai">${pxGlyph('spark')}AI trả lời</span><div class="gx-chat-lines"><i></i><i></i><i class="is-s"></i></div><div class="gx-chat-brand"><em>Thương hiệu của bạn</em><span>được nêu tên và mô tả đúng</span></div><div class="gx-chat-src"><span>${pxGlyph('link')}Nguồn 1</span><span>${pxGlyph('link')}Nguồn 2</span></div></div></div>
      <p>AI tổng hợp một câu trả lời, kèm tên thương hiệu và nguồn dẫn.</p></div>
  </div>
  <p class="gx-vs-note">Hình minh họa, không phải kết quả thật của một nền tảng cụ thể.</p>
  <div class="gx-cmp-wrap"><table class="gx-cmp"><caption>So sánh SEO và GEO theo năm tiêu chí</caption><thead><tr><th scope="col" class="gx-cmp-corner">Tiêu chí</th><th scope="col"><span class="gx-cmp-pill">SEO</span></th><th scope="col" class="is-geo"><span class="gx-cmp-pill">GEO</span></th></tr></thead><tbody>${COMPARE.map(([ic, k, a, b]) => `<tr><th scope="row"><span class="gx-cmp-ico" aria-hidden="true">${pxGlyph(ic)}</span>${e(k)}</th><td>${e(a)}</td><td>${e(b)}</td></tr>`).join('')}</tbody></table></div>
  <p class="gx-cmp-more"><a class="gp-text-link" href="/kien-thuc/geo-co-ban/geo-la-gi/">Đọc thêm: GEO là gì?</a></p>
</div></section>`;
}

/* ---------- 4. Doi ngu, phap nhan va case study ---------- */
export function renderTrust() {
  const rows = [
    ['badge-check', 'Pháp nhân', SITE.legalName || 'Đang cập nhật'],
    ['users', 'Người phụ trách chuyên môn', 'Đang cập nhật'],
    ['compass', 'Khu vực hoạt động', SITE.address],
    ['link', 'Kênh liên hệ chính thức', 'Biểu mẫu tại trang Liên hệ'],
  ];
  return `<section class="gp-section gx-trust-section" id="doi-ngu-va-ket-qua" aria-labelledby="home-trust"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-trust">Đội ngũ và kết quả: <em>công bố khi đã kiểm chứng</em></h2><p>GEO PLUS chỉ đăng tên người, kinh nghiệm và kết quả khách hàng khi đã được xác nhận và cho phép. Những mục chưa đủ thông tin được ghi rõ là đang cập nhật.</p></div>
  <div class="gx-trust-grid">
    <article class="gx-trust-card"><div class="gx-team-banner" aria-hidden="true"><span class="gx-team-av">${pxGlyph('users')}</span><span class="gx-team-av">${pxGlyph('users')}</span><span class="gx-team-av">${pxGlyph('users')}</span><em>Hồ sơ chuyên gia · MẪU</em></div>
      <h3>Đội ngũ và thông tin doanh nghiệp</h3>
      <ul class="gx-info">${rows.map(([ic, k, v]) => `<li><span class="gx-info-ico" aria-hidden="true">${pxGlyph(ic)}</span><div><small>${e(k)}</small><b>${e(v)}</b></div></li>`).join('')}</ul>
      <div class="gx-trust-links"><a class="gp-text-link" href="/ve-chung-toi/">Xem trang Về chúng tôi</a><a class="gp-text-link" href="/lien-he/">Liên hệ GEO PLUS</a></div></article>
    <article class="gx-trust-card"><div class="gx-ba" aria-hidden="true"><div class="gx-ba-head"><span>Báo cáo trước / sau</span><em>MẪU · chưa có dữ liệu khách hàng</em></div>
      <div class="gx-ba-rows"><div><small>Được nhắc tên</small><div class="gx-ba-bars"><i style="--w:28%"></i><i class="is-after" style="--w:64%"></i></div></div><div><small>Mô tả đúng</small><div class="gx-ba-bars"><i style="--w:40%"></i><i class="is-after" style="--w:76%"></i></div></div><div><small>Có dẫn link</small><div class="gx-ba-bars"><i style="--w:18%"></i><i class="is-after" style="--w:52%"></i></div></div></div>
      <div class="gx-ba-key"><span><i></i>Trước</span><span><i class="is-after"></i>Sau</span></div></div>
      <h3>Case study và kết quả thực tế</h3>
      <p>Hiện trang Case study mới có tình huống minh họa theo ngành, chưa công bố kết quả của khách hàng thực tế. Khi có dữ liệu kiểm chứng, mỗi case study sẽ ghi rõ:</p>
      <ul class="gx-trust-checks"><li>${pxGlyph('check')}Bộ câu hỏi và nền tảng AI được đo</li><li>${pxGlyph('check')}Mốc đo trước và sau, kèm thời điểm</li><li>${pxGlyph('check')}Việc đã làm và giới hạn của kết quả</li></ul>
      <div class="gx-trust-links"><a class="gp-text-link" href="/case-study/">Xem các tình huống minh họa</a></div></article>
  </div>
</div></section>`;
}
