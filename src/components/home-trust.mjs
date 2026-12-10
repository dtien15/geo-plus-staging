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
  ['Mục tiêu', 'Trang web xếp hạng cao trong danh sách kết quả', 'Thương hiệu được AI hiểu đúng và dùng làm nguồn khi trả lời'],
  ['Nơi hiển thị', 'Google, Bing và các công cụ tìm kiếm truyền thống', 'ChatGPT, Perplexity, Gemini, Claude, Copilot, Google AI Overviews'],
  ['Khách thấy gì', 'Danh sách liên kết, khách tự bấm vào đọc', 'Một câu trả lời tổng hợp, có thể kèm nguồn dẫn'],
  ['Nội dung cần', 'Từ khóa, cấu trúc trang, liên kết', 'Đoạn trả lời trực diện, số liệu có nguồn, bảng so sánh'],
  ['Kỹ thuật cần', 'Tốc độ, thân thiện thiết bị di động, sitemap', 'Bot AI đọc được, schema, thông tin doanh nghiệp thống nhất'],
  ['Cách đo', 'Thứ hạng, lượt hiển thị, lượt nhấp', 'Có được nhắc tên, mô tả đúng, dẫn link không trên cùng bộ câu hỏi'],
  ['Kết quả mong đợi', 'Khách truy cập vào website', 'Thương hiệu có mặt trong quá trình khách chọn nhà cung cấp'],
];

export function renderSeoGeo() {
  return `<section class="gp-section gx-cmp-section" id="seo-va-geo" aria-labelledby="home-cmp"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-cmp">SEO và GEO <em>khác nhau thế nào?</em></h2><p>SEO giúp trang web được tìm thấy trong kết quả tìm kiếm. GEO giúp thương hiệu được AI hiểu đúng và nhắc đến trong câu trả lời. Hai việc dùng chung nền tảng nội dung và kỹ thuật, nên doanh nghiệp đã làm SEO không phải bắt đầu lại từ đầu.</p></div>
  <div class="gx-cmp-wrap"><table class="gx-cmp"><caption>So sánh SEO và GEO theo bảy tiêu chí</caption><thead><tr><th scope="col">Tiêu chí</th><th scope="col" class="is-seo">SEO</th><th scope="col" class="is-geo">GEO</th></tr></thead><tbody>${COMPARE.map(([k, a, b]) => `<tr><th scope="row">${e(k)}</th><td>${e(a)}</td><td>${e(b)}</td></tr>`).join('')}</tbody></table></div>
  <aside class="gx-cmp-note"><b>Cần biết</b><p>SEO vẫn là nền tảng của GEO: website cấu trúc kém, khó truy cập hoặc thông tin mâu thuẫn thì mọi nền tảng đều khó hiểu. GEO làm thêm phần cách doanh nghiệp được trình bày và liên kết với chuyên môn của mình.</p></aside>
  <p class="gx-cmp-more"><a class="gx-link" href="/kien-thuc/geo-co-ban/geo-la-gi/">Đọc thêm: GEO là gì?</a></p>
</div></section>`;
}
