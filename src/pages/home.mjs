import { SITE } from '../data/site.mjs';
import { renderLayout, absoluteUrl, buildOrganizationSchema, buildFaqSchema } from '../components/layout.mjs';
import { renderHomeIndustries } from '../components/home-industries.mjs';
import { aiLogo, aiName, AI_ENGINE_KEYS } from '../components/ai-logos.mjs';
import { pxFaq, pxGlyph } from '../components/px.mjs';

const homeFaqs = [
  { question: 'GEO PLUS giúp doanh nghiệp việc gì?', answer: 'GEO PLUS kiểm tra thương hiệu trên ChatGPT, Google AI Overviews, Perplexity và Gemini, rồi đề xuất cải thiện nội dung, kỹ thuật và thông tin doanh nghiệp. Bạn biết website cần sửa gì, phần việc nào nên ưu tiên và cách kiểm tra sau triển khai. Phạm vi được thống nhất theo từng website.' },
  { question: 'Doanh nghiệp đã làm SEO có cần tìm hiểu GEO?', answer: 'Có thể, nếu khách hàng mục tiêu sử dụng AI để khám phá hoặc so sánh giải pháp. GEO tận dụng nội dung và nền tảng kỹ thuật sẵn có, đồng thời xem thương hiệu đang được AI mô tả thế nào và được nhắc đến ra sao trong câu trả lời.' },
  { question: 'Chưa biết thương hiệu xuất hiện thế nào trên AI thì bắt đầu từ đâu?', answer: 'Nên bắt đầu bằng Audit AI Visibility. GEO PLUS kiểm tra trên bộ câu hỏi khách hàng, ghi lại câu trả lời và nguồn dẫn, rồi đối chiếu với website. Bạn nhận báo cáo hiện trạng, danh sách vấn đề và việc nên ưu tiên trước khi quyết định triển khai thêm.' },
  { question: 'GEO có bảo đảm AI giới thiệu doanh nghiệp không?', answer: 'Không. Hệ thống AI có thể thay đổi câu trả lời theo câu hỏi, nguồn dữ liệu và thời điểm. Điều GEO PLUS làm được là cải thiện thông tin trên website và nguồn bên ngoài, đo trên cùng một bộ câu hỏi và báo cáo trung thực những gì thay đổi.' },
];
const services = [
  ['audit-ai-visibility', 'Audit AI Visibility', 'Biết AI đang nói gì về thương hiệu.', 'scan-search'],
  ['goi-geo-tron-goi', 'GEO trọn gói', 'Một kế hoạch cho nội dung, kỹ thuật và đo lường.', 'layers'],
  ['toi-uu-noi-dung-cho-ai', 'Tối ưu nội dung cho AI', 'Trả lời rõ câu khách hỏi trước khi mua.', 'file-text'],
  ['schema-entity', 'Tối ưu kỹ thuật GEO', 'Giúp công cụ tìm kiếm đọc được website.', 'braces'],
];

function photo(name, alt, hero = false) {
  const height = name === 'geo-analysis' ? 912 : name === 'geo-writing' ? 853 : 720;
  return `<img src="/assets/images/${name}-1280.webp" srcset="/assets/images/${name}-640.webp 640w, /assets/images/${name}-1280.webp 1280w" sizes="(max-width: 760px) calc(100vw - 40px), 52vw" alt="${alt}" width="1280" height="${height}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export function renderHomePage() {
  const content = `
  <section class="hp-hero" aria-labelledby="h1" data-enter><div class="gp-shell hp-hero-grid">
    <div class="hp-hero-copy"><p class="hp-kicker">GEO PLUS · Tối ưu thương hiệu trên AI</p><h1 id="h1">Khách đang hỏi AI.<br><em>AI có nhắc tên<br>doanh nghiệp bạn?</em></h1><p class="hp-lead">Kiểm tra thương hiệu trên AI, cải thiện website và biết việc nào cần làm trước để khách hiểu rõ hơn về bạn.</p><div class="hp-actions"><a class="tbtn" href="/lien-he/">Nhận tư vấn</a><a class="tbtn line" href="/dich-vu-geo/">Xem Dịch vụ GEO</a></div></div>
    <div class="hp-hero-photo">${photo('geo-analysis', 'Ảnh minh họa laptop hiển thị dữ liệu phân tích website', true)}</div>
    <div class="hp-engines"><span>Kiểm tra thương hiệu trên</span><ul>${AI_ENGINE_KEYS.map(key => `<li>${aiLogo(key)}<span>${aiName(key)}</span></li>`).join('')}</ul></div>
  </div></section>

  <section class="hp-section hp-work" aria-labelledby="home-services"><div class="gp-shell hp-photo-split">
    <div class="hp-photo hp-writing">${photo('geo-writing', 'Ảnh minh họa biên tập nội dung trên laptop')}</div>
    <div class="hp-work-copy"><p class="hp-kicker">Chọn đúng phần cần làm</p><h2 id="home-services">Website của bạn<br><em>đang thiếu điều gì?</em></h2><p class="hp-intro">Chưa rõ vấn đề thì kiểm tra trước. Đã biết phần cần sửa, chọn dịch vụ phù hợp.</p><div class="hp-service-list">${services.map(([slug, title, desc, icon]) => `<a href="/dich-vu-geo/${slug}/"><span class="hp-icon">${pxGlyph(icon)}</span><div><h3>${title}</h3><p>${desc}</p></div><span class="hp-arrow" aria-hidden="true">↗</span></a>`).join('')}</div></div>
  </div></section>

  <section class="hp-section hp-delivery" aria-labelledby="home-delivery"><div class="gp-shell hp-photo-split hp-reverse">
    <div class="hp-delivery-copy"><p class="hp-kicker">Rõ việc làm · Rõ bàn giao</p><h2 id="home-delivery">Làm xong,<br><em>bạn nhận được gì?</em></h2><ul class="hp-outputs"><li><span>01</span><div><h3>Báo cáo hiện trạng</h3><p>AI nói gì, dẫn nguồn nào và website cần xem lại ở đâu.</p></div></li><li><span>02</span><div><h3>Danh sách việc ưu tiên</h3><p>Biết việc cần làm trước, phần đội nội bộ có thể phối hợp.</p></div></li><li><span>03</span><div><h3>Hướng dẫn quản lý tiếp</h3><p>Nhận nội dung đã sửa và cách kiểm tra khi website thay đổi.</p></div></li></ul><a class="hp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Xem phạm vi Audit <span aria-hidden="true">↗</span></a></div>
    <div class="hp-photo hp-collaboration">${photo('geo-collaboration', 'Ảnh minh họa hai người cùng đối chiếu dữ liệu trên laptop')}</div>
    <div class="hp-workflow"><div class="hp-tabs" role="group" aria-label="Các bước phối hợp"><button type="button" data-journey="discover" aria-pressed="true">Kiểm tra</button><button type="button" data-journey="compare" aria-pressed="false">Chốt việc</button><button type="button" data-journey="decide" aria-pressed="false">Triển khai</button></div><div class="hp-panels"><article data-journey-panel="discover"><p>Thống nhất mục tiêu, câu hỏi khách hàng và phạm vi website cần kiểm tra.</p></article><article data-journey-panel="compare"><p>Chốt phần việc, báo giá, tài liệu bàn giao và trách nhiệm hai bên trước khi triển khai.</p></article><article data-journey-panel="decide"><p>Thực hiện phần đã duyệt, ghi lại thay đổi và hướng dẫn đội ngũ kiểm tra sau bàn giao.</p></article></div></div>
  </div></section>

  ${renderHomeIndustries()}

  <section class="hp-section hp-start" aria-labelledby="home-start"><div class="gp-shell"><div class="hp-start-row"><div><h2 id="home-start">Chưa biết nên bắt đầu từ đâu?</h2><p>Audit giúp bạn biết hiện trạng trước khi chọn phần việc cần đầu tư.</p></div><a class="tbtn" href="/dich-vu-geo/audit-ai-visibility/">Tìm hiểu dịch vụ Audit</a></div><p class="hp-limit">Kết quả được đối chiếu trên cùng bộ câu hỏi và nền tảng. GEO PLUS không bảo đảm AI luôn nhắc tên thương hiệu.</p></div></section>

  <section class="hp-section px hp-faq" id="cau-hoi"><div class="gp-shell">${pxFaq(homeFaqs, { title: 'Câu hỏi thường gặp', lead: '', ask: '' })}</div></section>
  <section class="hp-section hp-close" aria-labelledby="home-next"><div class="gp-shell"><div class="hp-close-inner"><div><h2 id="home-next">Bắt đầu từ<br>website của bạn.</h2><p>Trao đổi mục tiêu để chọn dịch vụ phù hợp.</p></div><a class="tbtn light" href="/lien-he/">Nhận tư vấn / báo giá</a></div></div></section>`;
  return renderLayout({
    title: 'GEO PLUS | Xây vị thế thương hiệu trong kỷ nguyên AI',
    description: 'GEO PLUS kiểm tra thương hiệu trên AI, cải thiện nội dung và kỹ thuật website. Xem dịch vụ, tài liệu bàn giao và chọn phần việc phù hợp với doanh nghiệp.',
    canonicalPath: '/', breadcrumbs: [{ label: 'Trang chủ', href: '/' }],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    scripts: '<script src="/assets/geo-journey.js" defer></script><script src="/assets/home-industries.js" defer></script>', content,
    schemas: [buildOrganizationSchema(), buildFaqSchema(homeFaqs), { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE.brandName, url: absoluteUrl('/'), inLanguage: 'vi-VN' }],
  });
}