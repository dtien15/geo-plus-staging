// Cac section bo sung cho Trang chu: vi sao chon GEO PLUS,
// so sanh SEO va GEO, doi ngu + case study. Khong co so lieu hay ten nguoi bia:
// phan chua co du lieu that ghi ro "dang cap nhat".
import { geoIcon } from './geo-icons.mjs';
import { SITE } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

/* ---------- 2. Vi sao chon GEO PLUS (3 cot, hinh dan sticker) ---------- */
const WHY = [
  { svg: geoIcon('checklist', { hue: 'blue', cls: 'wy-svg' }), title: 'Đo trước, làm sau', text: 'Mỗi dự án bắt đầu bằng một bộ câu hỏi cố định, đo trên các nền tảng AI và ghi lại để so sánh sau khi triển khai.' },
  { svg: geoIcon('files', { hue: 'violet', cls: 'wy-svg' }), title: 'Việc làm kiểm chứng được', text: 'Tệp robots.txt, llms.txt, schema và nội dung đều mở ra xem được. Chính website này cũng đang áp dụng.', href: '/kien-thuc/huong-dan/llms-txt-la-gi/', link: 'Đọc về llms.txt' },
  { svg: geoIcon('report-shield', { hue: 'teal', cls: 'wy-svg' }), title: 'Báo cáo trung thực', text: 'Không cam kết thứ hạng hay lượt nhắc tên. Bạn nhận khối lượng việc, tài liệu bàn giao và báo cáo so sánh theo kỳ.' },
];

export function renderWhyUs() {
  return `<section class="gp-section gx-why-section" id="vi-sao-chon" aria-labelledby="home-why"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-why">Vì sao chọn <em>GEO PLUS?</em></h2><p>Ba nguyên tắc để bạn tự kiểm tra được phần việc và kết quả, không phải tin vào lời hứa.</p></div>
  <ul class="wy-grid">${WHY.map((w) => `<li class="wy-col"><div class="wy-art" aria-hidden="true">${w.svg}</div><h3>${e(w.title)}</h3><p>${e(w.text)}</p>${w.href ? `<a class="gx-link gx-plain" href="${w.href}">${e(w.link)}</a>` : ''}</li>`).join('')}</ul>
</div></section>`;
}

/* ---------- 3. So sanh SEO va GEO ---------- */
const COMPARE = [
  ['Mục tiêu', 'Trang web xếp hạng cao trong danh sách kết quả', 'Thương hiệu được AI hiểu đúng và dùng làm nguồn khi trả lời'],
  ['Nơi hiển thị', 'Google, Bing và các công cụ tìm kiếm truyền thống', 'ChatGPT, Perplexity, Gemini, Claude, Copilot, Google AI Overviews'],
  ['Khách thấy gì', 'Danh sách liên kết, khách tự bấm vào đọc', 'Một câu trả lời tổng hợp, có thể kèm nguồn dẫn'],
  ['Nội dung cần', 'Từ khóa, cấu trúc trang, liên kết', 'Đoạn trả lời trực diện, số liệu có nguồn, bảng so sánh'],
  ['Kỹ thuật cần', 'Tốc độ, thân thiện thiết bị di động, sitemap', 'Bot AI đọc được trang, có schema, thông tin doanh nghiệp thống nhất'],
  ['Cách đo', 'Thứ hạng, lượt hiển thị, lượt nhấp', 'Số câu hỏi được AI nhắc tên, mô tả đúng và dẫn link'],
  ['Kết quả mong đợi', 'Khách truy cập vào website', 'Thương hiệu có mặt trong quá trình khách chọn nhà cung cấp'],
];

export function renderSeoGeo() {
  return `<section class="gp-section gx-cmp-section" id="seo-va-geo" aria-labelledby="home-cmp"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-cmp">GEO là gì <em>và khác SEO thế nào?</em></h2><p><strong>GEO (Generative Engine Optimization)</strong> là việc cải thiện nội dung, thông tin doanh nghiệp và nguồn bên ngoài để các công cụ AI như ChatGPT, Gemini, Perplexity hiểu đúng thương hiệu và có cơ sở nhắc đến khi trả lời khách hàng. SEO giúp trang web được tìm thấy; GEO giúp thương hiệu có mặt trong câu trả lời.</p></div>
  <div class="gx-cmp-wrap"><table class="gx-cmp"><caption>So sánh SEO và GEO theo bảy tiêu chí</caption><thead><tr><th scope="col">Tiêu chí</th><th scope="col" class="is-seo">SEO</th><th scope="col" class="is-geo">GEO</th></tr></thead><tbody>${COMPARE.map(([k, a, b]) => `<tr><th scope="row">${e(k)}</th><td>${e(a)}</td><td>${e(b)}</td></tr>`).join('')}</tbody></table></div>
  <aside class="gx-cmp-note"><b>Cần biết</b><p>Đã làm SEO thì không phải bắt đầu lại từ đầu: hai việc dùng chung nền tảng nội dung và kỹ thuật. GEO bổ sung phần trả lời thẳng câu khách hỏi và làm rõ doanh nghiệp bạn là ai, giỏi việc gì.</p></aside>
  <p class="gx-cmp-more"><a class="gx-link" href="/kien-thuc/geo-co-ban/geo-la-gi/">Đọc thêm: GEO là gì?</a></p>
</div></section>`;
}
