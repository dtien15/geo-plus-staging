// Cac section bo sung cho Trang chu: vi sao chon GEO PLUS,
// so sanh SEO va GEO, doi ngu + case study. Khong co so lieu hay ten nguoi bia:
// phan chua co du lieu that ghi ro "dang cap nhat".
import { SITE } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

/* ---------- 2. Vi sao chon GEO PLUS (3 cot, hinh dan sticker) ---------- */
const WHY = [
  { svg: `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(-5 110 90)"><rect x="46" y="14" width="124" height="152" rx="12" fill="#fff" stroke="#102333" stroke-width="3.5"/><rect x="84" y="8" width="48" height="16" rx="6" fill="#bcd0ee" stroke="#102333" stroke-width="3"/>
<rect x="62" y="44" width="22" height="22" rx="5" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M66 55 L72 62 L82 47" fill="none" stroke="#0b57d0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 56 C104 50 112 62 124 55 S146 52 154 56" fill="none" stroke="#102333" stroke-width="3" stroke-linecap="round"/>
<rect x="62" y="80" width="22" height="22" rx="5" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M66 91 L72 98 L82 83" fill="none" stroke="#0b57d0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 92 C104 86 112 98 124 91 S142 88 150 92" fill="none" stroke="#102333" stroke-width="3" stroke-linecap="round"/>
<rect x="62" y="116" width="22" height="22" rx="5" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M94 128 C104 122 112 134 124 127 S140 124 146 128" fill="none" stroke="#102333" stroke-width="3" stroke-linecap="round"/></g>
<g transform="rotate(38 150 128)"><rect x="118" y="120" width="76" height="14" rx="3" fill="#ffd24d" stroke="#102333" stroke-width="3"/><path d="M194 120 L210 127 L194 134 Z" fill="#f4c6a0" stroke="#102333" stroke-width="3" stroke-linejoin="round"/><rect x="118" y="120" width="14" height="14" fill="#f29bb5" stroke="#102333" stroke-width="3"/></g></svg>`, title: 'Đo trước, làm sau', text: 'Mỗi dự án bắt đầu bằng một bộ câu hỏi cố định, đo trên các nền tảng AI và ghi lại để so sánh sau khi triển khai.' },
  { svg: `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(3 110 90)"><rect x="20" y="26" width="180" height="130" rx="14" fill="#fff" stroke="#102333" stroke-width="3.5"/><path d="M20 52 H200" stroke="#102333" stroke-width="3.5"/><path d="M20 40 a14 14 0 0 1 14 -14 H186 a14 14 0 0 1 14 14 V52 H20 Z" fill="#a8e0f6"/><path d="M20 52 H200" stroke="#102333" stroke-width="3.5"/><circle cx="38" cy="39" r="4.5" fill="#fff" stroke="#102333" stroke-width="2.5"/><circle cx="54" cy="39" r="4.5" fill="#fff" stroke="#102333" stroke-width="2.5"/><circle cx="70" cy="39" r="4.5" fill="#fff" stroke="#102333" stroke-width="2.5"/>
<path d="M62 82 L44 100 L62 118" fill="none" stroke="#0b57d0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 82 L176 100 L158 118" fill="none" stroke="#0b57d0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 76 L102 124" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round"/>
<circle cx="188" cy="140" r="22" fill="#8db4f5" stroke="#102333" stroke-width="3.5"/><path d="M177 140 L185 148 L199 131" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`, title: 'Việc làm kiểm chứng được', text: 'robots.txt, llms.txt, schema và nội dung trả lời trực diện: từng việc đều kiểm tra được. Chính website này đã áp dụng.', href: '/kien-thuc/huong-dan/llms-txt-la-gi/', link: 'Đọc về llms.txt' },
  { svg: `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(-3 110 90)"><rect x="30" y="18" width="150" height="144" rx="12" fill="#fff" stroke="#102333" stroke-width="3.5"/>
<rect x="52" y="96" width="24" height="44" rx="4" fill="#d9d6ff" stroke="#102333" stroke-width="3"/><rect x="88" y="74" width="24" height="66" rx="4" fill="#a8e0f6" stroke="#102333" stroke-width="3"/><rect x="124" y="52" width="24" height="88" rx="4" fill="#8db4f5" stroke="#102333" stroke-width="3"/>
<path d="M50 148 H152" stroke="#102333" stroke-width="3" stroke-linecap="round"/><path d="M52 40 H110" stroke="#102333" stroke-width="3.5" stroke-linecap="round"/><path d="M52 54 H86" stroke="#b9c4d0" stroke-width="3" stroke-linecap="round"/></g>
<g transform="rotate(12 168 62)"><circle cx="168" cy="62" r="30" fill="#ffe08a" stroke="#102333" stroke-width="3.5"/><circle cx="168" cy="62" r="21" fill="none" stroke="#102333" stroke-width="2.5" stroke-dasharray="4 4"/><path d="M156 62 L165 71 L181 52" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`, title: 'Báo cáo trung thực', text: 'Không cam kết thứ hạng hay lượt nhắc tên. Bạn nhận khối lượng việc, tài liệu bàn giao và báo cáo so sánh theo kỳ.' },
];

export function renderWhyUs() {
  return `<section class="gp-section gx-why-section" id="vi-sao-chon" aria-labelledby="home-why"><div class="gp-shell">
  <div class="gx-cmp-head"><h2 id="home-why">Vì sao chọn GEO PLUS?</h2></div>
  <ul class="wy-grid">${WHY.map((w) => `<li class="wy-col"><div class="wy-art" aria-hidden="true">${w.svg}</div><h3>${e(w.title)}</h3><p>${e(w.text)}</p>${w.href ? `<a class="gx-link" href="${w.href}">${e(w.link)}</a>` : ''}</li>`).join('')}</ul>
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
