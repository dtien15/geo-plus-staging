// Section "AI đọc thấy gì?" trên Trang chủ: dải website mẫu chạy qua vạch quét.
// Tiêu đề, đoạn giải thích và link nằm sẵn trong HTML tĩnh. Các thẻ website mẫu do
// src/assets/home-ai-scan.js tạo ra (trang trí, aria-hidden) để chữ minh họa không lẫn vào
// nội dung thật mà AI crawler đọc. Ảnh đặt trong <template> để build tự gắn BASE_PATH cho src.

const SCAN_IMAGES = [
  ['hospitality', 'Ảnh khu nghỉ dưỡng dùng cho website mẫu ngành khách sạn'],
  ['retail', 'Ảnh cửa hàng dùng cho website mẫu ngành bán lẻ'],
  ['education', 'Ảnh lớp học dùng cho website mẫu ngành đào tạo'],
  ['b2b', 'Ảnh văn phòng dùng cho website mẫu ngành phần mềm doanh nghiệp'],
  ['healthcare', 'Ảnh phòng khám dùng cho website mẫu ngành y tế'],
  ['property', 'Ảnh tòa căn hộ dùng cho website mẫu ngành bất động sản'],
];

export function renderHomeAiScan() {
  return `<section class="gp-section gs-section" aria-labelledby="home-ai-scan">
<div class="gp-shell"><div class="gx-heading"><h2 id="home-ai-scan"><span class="h-line">Website đẹp với khách,</span> <span class="h-line"><em>AI đọc thấy gì?</em></span></h2><p>Khách nhìn thấy hình ảnh, màu sắc và bố cục. Công cụ AI chủ yếu đọc phần chữ trong HTML: tiêu đề, đoạn văn, bảng và dữ liệu có cấu trúc. Trang thiếu giá, điều kiện hay câu trả lời cụ thể thì AI không có gì để trích dẫn, dù giao diện đẹp đến đâu.</p></div></div>
<div class="gs-stage" data-ai-scan hidden aria-hidden="true">
<template data-ai-scan-imgs>${SCAN_IMAGES.map(([k, alt]) => `<img data-key="${k}" src="/assets/images/industry-real-${k}.webp" alt="${alt}" width="720" height="480" loading="lazy">`).join('')}</template>
<div class="gs-line"></div>
<canvas class="gs-canvas"></canvas>
<div class="gs-labels"><span>Phần chữ AI đọc được</span><span>Giao diện khách nhìn thấy</span></div>
<div class="gs-meter"><span>AI trả lời được</span><b class="gs-count">0/0</b><span>câu khách hay hỏi</span></div>
</div>
<div class="gp-shell gs-foot"><p class="gs-note" data-ai-scan-note hidden>Minh họa với website mẫu, không phải khách hàng thật.</p><a class="gp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra website dưới góc nhìn của AI</a></div>
</section>`;
}
