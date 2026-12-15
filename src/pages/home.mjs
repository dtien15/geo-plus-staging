import { SITE, LIVE_ROUTES } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, absoluteUrl, buildOrganizationSchema, buildFaqSchema, escapeHtml as e } from '../components/layout.mjs';
import { renderHomeIndustries } from '../components/home-industries.mjs';
import { renderHomeHero } from '../components/home-hero.mjs';
import { renderHomeServices } from '../components/home-services.mjs';
import { renderClients, renderCaseStudy } from '../components/home-proof.mjs';
import { renderHomeAiScan } from '../components/home-ai-scan.mjs';
import { renderWhyUs, renderSeoGeo } from '../components/home-trust.mjs';
import { pxSection, pxFaq, pxCta, pxGlyph } from '../components/px.mjs';

const homeFaqs = [
  { question: 'Chi phí GEO được xác định như thế nào?', answer: 'Chi phí phụ thuộc vào quy mô website, phần việc cần cải thiện và phạm vi kiểm tra đã thống nhất. GEO PLUS trao đổi nhu cầu trước khi đề xuất công việc, tài liệu bàn giao và chi phí. Bạn có thể xem cách tính và phạm vi tại nhóm trang Bảng giá GEO.' },
  { question: 'Cần chuẩn bị gì trước khi trao đổi?', answer: 'Bạn có thể bắt đầu bằng địa chỉ website, lĩnh vực kinh doanh và mục tiêu muốn cải thiện. Nếu đã có câu trả lời AI mô tả sai hoặc bỏ sót thương hiệu, hãy lưu lại câu hỏi, nền tảng và thời điểm. Những thông tin này giúp xác định phạm vi cần kiểm tra.' },
  { question: 'GEO PLUS giúp doanh nghiệp việc gì?', answer: 'GEO PLUS giúp doanh nghiệp được các công cụ AI như ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và có cơ sở để nhắc đến: thông tin thương hiệu thống nhất, nội dung trả lời đúng câu khách hay hỏi và nguồn bên ngoài xác nhận. Từng việc cụ thể có ở trang Dịch vụ GEO.' },
  { question: 'Doanh nghiệp đã làm SEO có cần tìm hiểu GEO?', answer: 'Có thể, nếu khách hàng mục tiêu sử dụng AI để khám phá hoặc so sánh giải pháp. GEO tận dụng nội dung và nền tảng kỹ thuật sẵn có, đồng thời xem thương hiệu đang được AI mô tả thế nào và được nhắc đến ra sao trong câu trả lời.' },
  { question: 'Chưa biết AI đang nói gì về thương hiệu thì bắt đầu từ đâu?', answer: 'Nên bắt đầu bằng Audit AI Visibility. Chúng tôi hỏi AI những câu khách hàng của bạn hay hỏi, ghi lại thương hiệu có được nhắc tên không, tìm lỗi khiến AI khó đọc website, rồi đề xuất việc nên làm trước. Bạn nhận báo cáo hiện trạng và lộ trình ưu tiên.' },
  { question: 'Làm GEO bao lâu thì thấy thay đổi?', answer: 'Không có mốc cố định cho mọi website. Thời gian phụ thuộc vào hiện trạng website, số trang cần sửa và lúc các công cụ AI cập nhật lại nguồn. Phần kỹ thuật và nội dung trên website kiểm tra được ngay khi bàn giao; thay đổi trong câu trả lời AI cần đo lại theo kỳ trên cùng một bộ câu hỏi.' },
  { question: 'GEO có bảo đảm AI giới thiệu doanh nghiệp không?', answer: 'Không. Hệ thống AI có thể thay đổi câu trả lời theo câu hỏi, nguồn dữ liệu và thời điểm. Điều chúng tôi làm được là cải thiện thông tin trên website và nguồn bên ngoài, đo trên cùng một bộ câu hỏi và báo cáo trung thực những gì thay đổi.' },
];

// Hinh ve o Trang chu chi dung mot bang mau: xanh navy, xanh duong, va mot mau nhan vang.
const ART_COLORS = {
  '#34d399': '#38bdf8', '#10b981': '#0b57d0', '#0d9488': '#0b57d0', '#6ee7b7': '#7dd3fc',
  '#a78bfa': '#60a5fa', '#c4b5fd': '#bfdbfe', '#6366f1': '#0b57d0', '#818cf8': '#60a5fa', '#ede9fe': '#dbeafe', '#e9d5ff': '#dbeafe',
  '#fb7185': '#fbbf24', '#fda4af': '#fde68a', '#e11d48': '#f59e0b', '#fb923c': '#f59e0b',
  '#0f172a': '#071830', '#1e1b4b': '#112d54', '#1e293b': '#112d54',
};
const unifyArt = (html) => html.replace(/<svg class="(?:us-svg|wy-svg|pf-svg|gx-st)\b[\s\S]*?<\/svg>/g,
  (svg) => svg.replace(/#[0-9a-f]{6}\b/g, (c) => ART_COLORS[c] || c));

const STEPS = [
  { icon: 'compass', tone: 's1', title: 'Kiểm tra & lập lộ trình', text: 'Hỏi AI các câu khách hay hỏi, rà soát website và thống nhất danh sách việc ưu tiên kèm chi phí.', get: 'Báo cáo hiện trạng & lộ trình' },
  { icon: 'layers', tone: 's2', title: 'Thực hiện & tối ưu', text: 'Thống nhất thông tin doanh nghiệp, gắn dữ liệu có cấu trúc (schema), mở quyền cho bot AI và viết lại các trang quan trọng.', get: 'Cấu hình kỹ thuật & nội dung' },
  { icon: 'bar-chart', tone: 's3', title: 'Đo lường & báo cáo', text: 'Hỏi lại đúng bộ câu hỏi ban đầu trên ChatGPT, AI Overviews, Perplexity và Gemini, rồi so mức nhắc tên và nguồn dẫn.', get: 'Báo cáo so sánh theo kỳ' },
  { icon: 'rocket', tone: 's4', title: 'Cải thiện & mở rộng', text: 'Thêm nhóm câu hỏi mới, cập nhật nội dung theo sản phẩm và theo dõi thay đổi của các công cụ AI.', get: 'Kế hoạch duy trì dài hạn' },
];
const BENTO_CARDS = [
  {
    icon: 'eye',
    title: 'Tăng lượt biết thương hiệu',
    summary: 'Doanh nghiệp xuất hiện tự nhiên ngay khi khách hàng hỏi AI so sánh sản phẩm, dịch vụ trong ngành.',
    details: [
      'Xuất hiện trên ChatGPT, AI Overviews, Perplexity và Gemini đúng ngữ cảnh tìm kiếm.',
      'Mở rộng độ phủ thương hiệu tự nhiên mà không tốn phí cho từng lượt nhấp.',
      'Giảm nhầm lẫn tên gọi hoặc sai thông tin doanh nghiệp trên các công cụ AI.',
    ],
    href: '/dich-vu-geo/schema-entity/',
    cta: 'Xem dịch vụ Schema & Entity',
  },
  {
    icon: 'users',
    title: 'Đón khách có nhu cầu thật',
    summary: 'AI trích dẫn đúng năng lực kèm đường dẫn trực tiếp về trang dịch vụ, giúp người mua hiểu trước khi liên hệ.',
    details: [
      'Trang đích trả lời đúng câu hỏi về phạm vi, điều kiện và cách sử dụng.',
      'Khách hàng truy cập từ nguồn AI đã nắm thông tin cơ bản trước khi trao đổi.',
      'Cải thiện chất lượng lượt điền form và giảm thời gian tư vấn lặp lại.',
    ],
    href: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/',
    cta: 'Xem dịch vụ Tối ưu nội dung cho AI',
  },
  {
    icon: 'trending-up',
    title: 'Cơ hội đơn hàng & doanh thu',
    summary: 'Hệ thống nội dung và dữ liệu chuẩn hóa tiếp tục tạo khách hàng tiềm năng ổn định theo thời gian.',
    details: [
      'Tạo nền tảng chuyển đổi dài hạn thay vì phụ thuộc hoàn toàn vào quảng cáo trả phí.',
      'Đón đầu nhóm khách hàng có thói quen hỏi AI trước khi ra quyết định mua.',
      'Đồng bộ nội dung – kỹ thuật thành tài sản số dùng lâu dài cho doanh nghiệp.',
    ],
    href: '/dich-vu-geo/goi-geo-tron-goi/',
    cta: 'Xem dịch vụ Gói GEO trọn gói',
  },
  {
    icon: 'bar-chart',
    title: 'Đo lường minh bạch theo kỳ',
    summary: 'Theo dõi mức độ nhắc tên, mô tả đúng và dẫn link trên cùng bộ câu hỏi giữa trước và sau khi tối ưu.',
    details: [
      'Ghi lại đầy đủ câu hỏi, nền tảng và nguồn AI trích dẫn thay vì ước tính cảm tính.',
      'Đối chiếu tiến triển theo từng kỳ để điều chỉnh đúng hạng mục đang thiếu.',
      'Không hứa suông vị trí cố định — báo cáo trung thực theo dữ liệu ghi nhận.',
    ],
    href: '/dich-vu-geo/audit-ai-visibility/',
    cta: 'Xem dịch vụ Audit AI Visibility',
  },
];

const STEP_ART = [
  `<svg class="wy-svg pc-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-st0-t" x1="40" y1="20" x2="180" y2="160" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#38d9ff"/><stop offset="1" stop-color="#2563eb"/></linearGradient><radialGradient id="gp-st0-s" cx="70" cy="40" r="90" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><filter id="gp-st0-b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter><filter id="gp-st0-g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect x="46" y="30" width="128" height="128" rx="34" fill="#2563eb" opacity=".55" filter="url(#gp-st0-b)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st0-t)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st0-s)"/><rect x="41" y="21" width="138" height="138" rx="33" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"/><g fill="none" stroke="#ffffff" stroke-opacity=".32" stroke-width="2" stroke-linecap="round"><path d="M52 132h14l8 8v10M168 48h-12l-8-8V30"/></g><g fill="#ffffff" fill-opacity=".55"><circle cx="52" cy="132" r="3"/><circle cx="74" cy="150" r="3"/><circle cx="168" cy="48" r="3"/><circle cx="148" cy="30" r="3"/></g><g filter="url(#gp-st0-g)" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="74" y="48" width="56" height="72" rx="10"/><path d="M86 68h30M86 82h22M86 96h14"/><circle cx="130" cy="112" r="17"/><path d="M142 124l14 14"/></g><path d="M70 104h44" stroke="#ffffff" stroke-opacity=".9" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/><circle cx="130" cy="112" r="6" fill="#ffffff"/></svg>`,
  `<svg class="wy-svg pc-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-st1-t" x1="40" y1="20" x2="180" y2="160" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a78cff"/><stop offset="1" stop-color="#4f46e5"/></linearGradient><radialGradient id="gp-st1-s" cx="70" cy="40" r="90" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><filter id="gp-st1-b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter><filter id="gp-st1-g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect x="46" y="30" width="128" height="128" rx="34" fill="#4f46e5" opacity=".55" filter="url(#gp-st1-b)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st1-t)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st1-s)"/><rect x="41" y="21" width="138" height="138" rx="33" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"/><g fill="none" stroke="#ffffff" stroke-opacity=".32" stroke-width="2" stroke-linecap="round"><path d="M52 132h14l8 8v10M168 48h-12l-8-8V30"/></g><g fill="#ffffff" fill-opacity=".55"><circle cx="52" cy="132" r="3"/><circle cx="74" cy="150" r="3"/><circle cx="168" cy="48" r="3"/><circle cx="148" cy="30" r="3"/></g><g filter="url(#gp-st1-g)" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M88 62L66 90l22 28M132 62l22 28-22 28M118 56l-16 68"/></g><g fill="#ffffff"><circle cx="150" cy="46" r="5"/><path d="M150 32v8M150 52v8M136 46h8M156 46h8" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  `<svg class="wy-svg pc-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-st2-t" x1="40" y1="20" x2="180" y2="160" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3ee6c4"/><stop offset="1" stop-color="#0891b2"/></linearGradient><radialGradient id="gp-st2-s" cx="70" cy="40" r="90" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><filter id="gp-st2-b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter><filter id="gp-st2-g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect x="46" y="30" width="128" height="128" rx="34" fill="#0891b2" opacity=".55" filter="url(#gp-st2-b)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st2-t)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st2-s)"/><rect x="41" y="21" width="138" height="138" rx="33" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"/><g fill="none" stroke="#ffffff" stroke-opacity=".32" stroke-width="2" stroke-linecap="round"><path d="M52 132h14l8 8v10M168 48h-12l-8-8V30"/></g><g fill="#ffffff" fill-opacity=".55"><circle cx="52" cy="132" r="3"/><circle cx="74" cy="150" r="3"/><circle cx="168" cy="48" r="3"/><circle cx="148" cy="30" r="3"/></g><g filter="url(#gp-st2-g)" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M70 128V108M92 128V96M114 128V84M136 128V70M62 136h96"/><path d="M68 92l24-14 22 8 34-30M134 54h16v16"/></g><g fill="#ffffff"><circle cx="92" cy="78" r="4.5"/><circle cx="114" cy="86" r="4.5"/></g></svg>`,
  `<svg class="wy-svg pc-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-st3-t" x1="40" y1="20" x2="180" y2="160" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd15c"/><stop offset="1" stop-color="#f97316"/></linearGradient><radialGradient id="gp-st3-s" cx="70" cy="40" r="90" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><filter id="gp-st3-b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter><filter id="gp-st3-g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect x="46" y="30" width="128" height="128" rx="34" fill="#f97316" opacity=".55" filter="url(#gp-st3-b)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st3-t)"/><rect x="40" y="20" width="140" height="140" rx="34" fill="url(#gp-st3-s)"/><rect x="41" y="21" width="138" height="138" rx="33" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"/><g fill="none" stroke="#ffffff" stroke-opacity=".32" stroke-width="2" stroke-linecap="round"><path d="M52 132h14l8 8v10M168 48h-12l-8-8V30"/></g><g fill="#ffffff" fill-opacity=".55"><circle cx="52" cy="132" r="3"/><circle cx="74" cy="150" r="3"/><circle cx="168" cy="48" r="3"/><circle cx="148" cy="30" r="3"/></g><g filter="url(#gp-st3-g)" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M110 42c18 14 22 40 16 66H94c-6-26-2-52 16-66z"/><path d="M94 96l-14 16 2 10 14-6M126 96l14 16-2 10-14-6"/><path d="M102 122c2 10 6 16 8 20 2-4 6-10 8-20"/></g><circle cx="110" cy="76" r="8" fill="#ffffff"/><g fill="#ffffff"><path d="M148 52l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><circle cx="72" cy="60" r="3.5"/><circle cx="150" cy="128" r="3"/></g></svg>`,
];

function renderProcess() {
  const steps = STEPS.map((s, i) => `<li class="pc-step${i % 2 ? ' is-flip' : ''}">
      <div class="pc-note"><h3>${e(s.title)}</h3><p>${e(s.text)}</p><span class="pc-get">Bạn nhận: <b>${e(s.get)}</b></span></div>
      <div class="pc-mark" aria-hidden="true">0${i + 1}</div>
      <div class="pc-art wy-art" aria-hidden="true">${STEP_ART[i]}</div>
    </li>`).join('');
  return `<section class="gp-section gx-process gx-process-standalone" aria-labelledby="home-process"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="home-process">Làm việc với GEO PLUS <em>thế nào?</em></h2><p>Bốn bước, từ kiểm tra hiện trạng đến duy trì dài hạn. Phần việc, tài liệu bàn giao và trách nhiệm hai bên được thống nhất trước khi bắt đầu.</p></div>
    <ol class="pc-line">${steps}</ol>
    <div class="pc-more"><p>Bạn có thể làm một đợt Audit, chọn từng hạng mục hoặc đi theo giai đoạn, tùy nguồn lực.</p><a class="gx-link" href="/bang-gia-geo/">Xem cách tính chi phí</a></div>
  </div></section>`;
}

const REPORT_ART = [
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-rp0-bg" x1="24" y1="28" x2="196" y2="152" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8f1ff"/></linearGradient><linearGradient id="gp-rp0-eye" x1="90" y1="88" x2="130" y2="124" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs><rect x="24" y="28" width="172" height="124" rx="18" fill="url(#gp-rp0-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><path d="M24 46 a18 18 0 0 1 18 -18 H178 a18 18 0 0 1 18 18 V56 H24Z" fill="#0f2738"/><circle cx="42" cy="42" r="3" fill="#38bdf8"/><circle cx="54" cy="42" r="3" fill="#8db4f5"/><path d="M58 104 C78 74 142 74 162 104 C142 134 78 134 58 104Z" fill="#fff" stroke="#0b57d0" stroke-width="2.2" stroke-linejoin="round"/><circle cx="110" cy="104" r="18" fill="url(#gp-rp0-eye)"/><circle cx="110" cy="104" r="6" fill="#0f2738"/><circle cx="116" cy="98" r="3.5" fill="#fff"/></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-rp1-bg" x1="18" y1="22" x2="202" y2="152" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8f1ff"/></linearGradient><linearGradient id="gp-rp1-orb" x1="154" y1="118" x2="198" y2="162" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect x="20" y="38" width="84" height="112" rx="16" fill="url(#gp-rp1-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><circle cx="62" cy="74" r="16" fill="#dbeafe" stroke="#0b57d0" stroke-width="1.6"/><path d="M34 132 C36 108 88 108 90 132Z" fill="#8db4f5" fill-opacity=".45"/><rect x="114" y="22" width="84" height="112" rx="16" fill="url(#gp-rp1-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><circle cx="156" cy="58" r="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><path d="M128 116 C130 92 182 92 184 116Z" fill="#38bdf8" fill-opacity=".35"/><circle cx="176" cy="140" r="24" fill="#fff" stroke="#0b57d0" stroke-opacity=".2" stroke-width="1.5"/><circle cx="176" cy="140" r="19" fill="url(#gp-rp1-orb)"/><path d="M167 140 L173 146 L186 132" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-rp2-bg" x1="24" y1="22" x2="174" y2="158" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8f1ff"/></linearGradient><linearGradient id="gp-rp2-bar" x1="114" y1="62" x2="138" y2="144" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs><rect x="24" y="22" width="150" height="136" rx="18" fill="url(#gp-rp2-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><rect x="42" y="106" width="22" height="38" rx="6" fill="#cbd5e1" fill-opacity=".6"/><rect x="78" y="84" width="22" height="60" rx="6" fill="#8db4f5"/><rect x="114" y="62" width="22" height="82" rx="6" fill="url(#gp-rp2-bar)"/><path d="M42 78 L84 56 L112 66 L158 34" fill="none" stroke="#0b57d0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M144 32 H160 V48" fill="none" stroke="#0b57d0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="178" cy="120" r="28" fill="#fff" stroke="#0b57d0" stroke-opacity=".22" stroke-width="1.5"/><circle cx="178" cy="120" r="22" fill="url(#gp-rp2-bar)"/><path d="M178 107 V133 M171 114 H183 C186 114 186 120 182 120 H174 C170 120 170 126 174 126 H185" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-rp3-bg" x1="30" y1="18" x2="162" y2="162" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8f1ff"/></linearGradient><linearGradient id="gp-rp3-orb" x1="130" y1="98" x2="182" y2="150" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect x="30" y="18" width="132" height="146" rx="18" fill="url(#gp-rp3-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><rect x="70" y="11" width="52" height="14" rx="7" fill="#0f2738"/><path d="M48 52 H112 M48 66 H92" stroke="#0f2738" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/><path d="M46 138 L72 108 L94 122 L124 88 L144 96" fill="none" stroke="#0b57d0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="72" cy="108" r="4" fill="#fff" stroke="#0b57d0" stroke-width="2"/><circle cx="124" cy="88" r="4" fill="#fff" stroke="#0284c7" stroke-width="2"/><circle cx="156" cy="124" r="28" fill="#fff" stroke="#0b57d0" stroke-opacity=".22" stroke-width="1.5"/><circle cx="156" cy="124" r="21" fill="#dbeafe" fill-opacity=".6" stroke="url(#gp-rp3-orb)" stroke-width="3"/><path d="M146 124 L153 131 L167 116" fill="none" stroke="#0b57d0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 142 L198 166" stroke="#0f2738" stroke-width="5" stroke-linecap="round"/></svg>`,
];

function renderReport() {
  const cols = BENTO_CARDS.map((c, i) => `<li class="rp-col"><div class="wy-art" aria-hidden="true"><span class="rp-num">0${i + 1}</span>${REPORT_ART[i]}</div><h3>${e(c.title)}</h3><p>${e(c.summary)}</p><a class="gx-link gx-plain" href="${c.href}">${e(c.cta)}</a></li>`).join('');
  return `<section class="gp-section gx-report-section" aria-labelledby="home-report"><div class="gp-shell">
    <div class="gx-cmp-head">
      <h2 id="home-report">Làm GEO giúp doanh nghiệp tăng trưởng gì?</h2>
      <p>GEO biến website thành nguồn thông tin đáng tin cậy để AI giới thiệu thương hiệu tới đúng người đang tìm mua: mở rộng lượt biết đến tự nhiên, đón khách có nhu cầu thật và đóng góp doanh thu dài hạn.</p>
    </div>
    <ul class="rp-grid">${cols}</ul>
    <div class="rp-foot"><a class="gx-link" href="/dich-vu-geo/audit-ai-visibility/">Xem phạm vi và tài liệu Audit</a></div>
  </div></section>`;
}

// Anh rieng cho the bai viet o Trang chu: ba anh khac nhau, dung noi dung bai, nhe hon anh goc.
const LEARN_IMAGES = {
  '/kien-thuc/geo-co-ban/geo-la-gi/': { src: '/assets/images/learn-geo-overview-800.webp', w: 800, h: 450 },
  '/kien-thuc/huong-dan/ai-visibility-la-gi/': { src: '/assets/images/geo-analysis-640.webp', alt: 'Bảng số liệu phân tích website trên màn hình laptop', w: 640, h: 456 },
  '/kien-thuc/huong-dan/checklist-audit-geo/': { src: '/assets/images/geo-helpful-content.webp', alt: 'Minh họa trang nội dung hỏi đáp trên laptop, bên cạnh là danh sách kiểm tra', w: 960, h: 640 },
};

function renderLearn() {
  const picks = ARTICLES.filter((a) => LIVE_ROUTES.includes(a.href)).slice(0, 3).map((a) => {
    const im = LEARN_IMAGES[a.href] || {};
    return { ...a, image: im.src || a.image, imageAlt: im.alt || a.imageAlt, w: im.w || 1280, h: im.h || 720 };
  });
  if (!picks.length) return '';
  return `<section class="gp-section gx-learn" aria-labelledby="home-learn"><div class="gp-shell">
  <div class="gx-learn-head">
    <div class="gx-learn-heading">
      <h2 id="home-learn">Muốn tự tìm hiểu <em>GEO trước?</em></h2>
      <p>Ba bài nên đọc trước cho lãnh đạo và đội ngũ marketing.</p>
    </div>
    <a class="gx-link" href="/kien-thuc/">Xem tất cả bài viết</a>
  </div>
  <ul class="gx-learn-grid" data-learn-grid>${picks.map((a, idx) => `<li data-learn-item="${idx}"><a class="gx-learn-card" href="${a.href}">
    <div class="gx-learn-media"><img src="${a.image}" alt="${e(a.imageAlt)}" width="${a.w}" height="${a.h}" loading="lazy" decoding="async"></div>
    <div class="gx-learn-body">
      <div class="gx-learn-meta"><em>${e(a.category)}</em><span>${e(a.readTime)}</span></div>
      <h3>${e(a.title)}</h3>
      <p class="gx-learn-by">Viết ngày ${e(a.publishedAt.split('-').reverse().join('/'))} bởi ${e(a.author)}</p>
    </div>
  </a></li>`).join('')}</ul>
</div></section>`;
}

const FOUNDATION_STEPS = [
  {
    num: '01',
    tab: 'Đồng nhất tên tuổi công ty',
    beforeLabel: 'TRƯỚC ĐÓ — Mỗi nơi ghi một kiểu',
    beforeTags: ['Cty ABC', 'abc.vn', 'Công ty TNHH ABC', 'Địa chỉ cũ'],
    bridge: 'ĐỒNG BỘ',
    afterLabel: 'SAU — AI nhận ra đúng 1 thương hiệu',
    afterTitle: 'Tên, lĩnh vực & liên hệ đồng nhất',
    afterBadges: ['Website', 'Google Maps', 'Schema'],
    title: 'Giúp AI nhận diện đúng tên tuổi doanh nghiệp',
    text: 'Cùng một công ty nhưng website, fanpage và danh bạ lại ghi tên, địa chỉ hay dịch vụ khác nhau khiến AI dễ hiểu nhầm hoặc gộp sai đơn vị khác. Chuẩn hóa đồng nhất giúp AI gọi đúng tên và mô tả chính xác doanh nghiệp của bạn.',
    tags: ['Tên thương hiệu chuẩn', 'Thông tin liên hệ đồng bộ', 'Khai báo Schema'],
  },
  {
    num: '02',
    tab: 'Nội dung trả lời đúng câu hỏi',
    beforeLabel: 'TRƯỚC ĐÓ — Nói chung chung, thiếu số liệu',
    beforeTags: ['Dịch vụ chất lượng cao', 'Liên hệ báo giá', 'Không rõ điều kiện'],
    bridge: 'CẤU TRÚC LẠI',
    afterLabel: 'SAU — Trả lời đúng câu khách hay hỏi',
    afterTitle: 'Rõ dành cho ai, phạm vi & chi phí',
    afterBadges: ['Trả lời trực diện', 'Bảng so sánh', 'FAQ chuẩn'],
    title: 'Viết rõ điều khách cần trước khi mua',
    text: 'Thay vì chỉ giới thiệu cảm tính, mỗi trang dịch vụ nêu thẳng sản phẩm hợp với ai, phạm vi công việc và điều kiện áp dụng để cả khách hàng lẫn AI trích dẫn được ngay.',
    tags: ['Answer-first', 'Bảng so sánh rõ', 'Câu hỏi thường gặp'],
  },
  {
    num: '03',
    tab: 'Nguồn ngoài xác thực uy tín',
    beforeLabel: 'TRƯỚC ĐÓ — Chỉ tự nói trên web riêng',
    beforeTags: ['Thiếu bài nhắc tên độc lập', 'Chưa có hồ sơ đối chiếu'],
    bridge: 'ĐỐI CHIẾU',
    afterLabel: 'SAU — Nhiều nguồn uy tín xác nhận',
    afterTitle: 'Báo ngành · Hiệp hội · Đối tác',
    afterBadges: ['Báo chuyên ngành', 'Đối tác', 'Dẫn chứng thật'],
    title: 'Tạo nguồn độc lập để AI kiểm chứng',
    text: 'Khi tên thương hiệu và năng lực xuất hiện nhất quán trên báo ngành, hiệp hội và trang đối tác, công cụ AI có cơ sở kiểm chứng chéo thay vì chỉ dựa vào nội dung bạn tự viết.',
    tags: ['Báo chuyên ngành', 'Hiệp hội uy tín', 'Đối chiếu chéo'],
  },
];

const FOUND_ART = [
  `<svg class="fd-svg" viewBox="0 0 220 170" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-fd0-bg" x1="30" y1="26" x2="190" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8f1ff"/></linearGradient><linearGradient id="gp-fd0-orb" x1="150" y1="20" x2="194" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs><rect x="30" y="26" width="160" height="114" rx="18" fill="url(#gp-fd0-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><circle cx="76" cy="68" r="18" fill="#dbeafe" stroke="#0b57d0" stroke-width="1.6"/><path d="M50 118 C52 96 100 96 102 118" fill="#8db4f5" fill-opacity=".45" stroke="#0b57d0" stroke-width="1.4" stroke-linejoin="round"/><path d="M114 58 H168 M114 74 H160 M114 90 H148" stroke="#0f2738" stroke-opacity=".48" stroke-width="2.2" stroke-linecap="round"/><circle cx="172" cy="42" r="22" fill="url(#gp-fd0-orb)" stroke="#fff" stroke-width="2"/><path d="M162 42 L169 49 L183 34" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  `<svg class="fd-svg" viewBox="0 0 220 170" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-fd1-bg" x1="40" y1="16" x2="180" y2="154" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8f1ff"/></linearGradient><linearGradient id="gp-fd1-hi" x1="58" y1="58" x2="162" y2="100" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect x="40" y="16" width="140" height="138" rx="18" fill="url(#gp-fd1-bg)" stroke="#0f2738" stroke-opacity=".2" stroke-width="1.6"/><path d="M60 40 H130" stroke="#0f2738" stroke-opacity=".7" stroke-width="2.6" stroke-linecap="round"/><rect x="58" y="58" width="104" height="44" rx="10" fill="url(#gp-fd1-hi)" fill-opacity=".14" stroke="#0b57d0" stroke-width="1.6"/><path d="M70 74 H148 M70 86 H130" stroke="#0b57d0" stroke-width="2.2" stroke-linecap="round"/><path d="M60 120 H150 M60 134 H120" stroke="#0f2738" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/><circle cx="40" cy="130" r="16" fill="#fff" stroke="#8db4f5" stroke-width="1.4"/><path d="M40 120 L42.5 127.5 L50 130 L42.5 132.5 L40 140 L37.5 132.5 L30 130 L37.5 127.5Z" fill="#0b57d0"/></svg>`,
  `<svg class="fd-svg" viewBox="0 0 220 170" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-fd2-core" x1="88" y1="62" x2="132" y2="106" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0b57d0"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs><circle cx="110" cy="85" r="56" fill="none" stroke="#8db4f5" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M48 44 L92 72 M172 44 L128 72 M48 126 L92 98 M172 126 L128 98" stroke="#0b57d0" stroke-opacity=".5" stroke-width="1.8" stroke-dasharray="3 3" stroke-linecap="round"/><circle cx="110" cy="85" r="24" fill="url(#gp-fd2-core)"/><path d="M100 85 H120 M110 75 V95" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="42" cy="40" r="14" fill="#fff" stroke="#0b57d0" stroke-width="1.8"/><circle cx="178" cy="40" r="14" fill="#fff" stroke="#06b6d4" stroke-width="1.8"/><circle cx="42" cy="130" r="14" fill="#fff" stroke="#06b6d4" stroke-width="1.8"/><circle cx="178" cy="130" r="14" fill="#fff" stroke="#0b57d0" stroke-width="1.8"/></svg>`,
];

function renderFoundation() {
  const tabs = FOUNDATION_STEPS.map((st, i) => `<button type="button" class="fd-tab" role="tab" id="fd-tab-${i}" aria-controls="fd-panel-${i}" aria-selected="${i === 0}"><b>${st.num}</b><span>${e(st.tab)}</span><i class="fd-bar" aria-hidden="true"></i></button>`).join('');
  const panels = FOUNDATION_STEPS.map((st, i) => `<div class="fd-panel" role="tabpanel" id="fd-panel-${i}" aria-labelledby="fd-tab-${i}">
      <div class="fd-art" aria-hidden="true">${FOUND_ART[i]}</div>
      <div class="fd-body">
        <h3>${e(st.title)}</h3>
        <p>${e(st.text)}</p>
        <div class="fd-ba"><div class="is-before"><small>Trước</small><span>${e(st.beforeLabel.split(' — ')[1] || st.beforeLabel)}</span></div><i class="fd-arrow" aria-hidden="true"></i><div class="is-after"><small>Sau</small><span>${e(st.afterTitle)}</span></div></div>
        <div class="fd-tags">${st.tags.map((t) => `<span>${e(t)}</span>`).join('')}</div>
      </div>
    </div>`).join('');
  return `<section class="gp-section gx-brand-foundation" id="goc-nhin" aria-labelledby="brand-foundation"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="brand-foundation">GEO hoạt động như thế nào?</h2>
      <p>GEO cải thiện nội dung, thông tin doanh nghiệp và nguồn bên ngoài để AI có cơ sở hiểu đúng thương hiệu. Việc triển khai bám theo câu hỏi khách hàng khi tìm hiểu, so sánh và lựa chọn. Tìm hiểu khái niệm <a href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO (Generative Engine Optimization)</a>.</p></div>
    <div class="fd-wrap"><div class="fd-tabs" role="tablist" aria-label="Ba việc GEO làm">${tabs}</div><div class="fd-panels">${panels}</div></div>
  </div></section>`;
}

export function renderHomePage() {
  const content = `<div class="tp gp gx gp-home">
${renderHomeHero()}
${renderClients()}
<section class="gp-section gx-problems" aria-labelledby="home-situations"><div class="gp-shell"><div class="gx-heading"><h2 id="home-situations"><span class="h-line">Doanh nghiệp bạn có đang gặp</span> <span class="h-line"><em>những vấn đề này?</em></span></h2><p>Ba tình huống phổ biến khi doanh nghiệp bắt đầu kiểm tra cách AI nói về mình.</p></div><div class="gx-use-grid"><article class="gx-use-card"><span class="gx-use-icon"><svg class="us-svg" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-us0-bg" x1="10" y1="8" x2="54" y2="62" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs><rect x="10" y="9" width="44" height="52" rx="10" fill="url(#gp-us0-bg)" stroke="#a78bfa" stroke-opacity=".55" stroke-width="1.5"/><path d="M20 22 H44 M20 31 H38 M20 40 H32" stroke="#c4b5fd" stroke-width="2.2" stroke-linecap="round"/><circle cx="48" cy="48" r="13.5" fill="#0f172a" stroke="#fbbf24" stroke-opacity=".7" stroke-width="1.2" stroke-dasharray="3 3" class="gp-i-spin"/><circle cx="48" cy="48" r="10.5" fill="#f59e0b"/><path d="M44 44 L52 52 M52 44 L44 52" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></span><h3>Website đẹp, bài viết nhiều, AI vẫn không nhắc tên</h3><p>Bài đăng đều nhưng có thể vẫn thiếu câu trả lời cụ thể mà khách cần để chọn sản phẩm, dịch vụ.</p><a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Xem cách tối ưu nội dung</a></article><article class="gx-use-card"><span class="gx-use-icon"><svg class="us-svg" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-us1-bg" x1="8" y1="8" x2="64" y2="56" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#071830"/><stop offset="100%" stop-color="#102b52"/></linearGradient></defs><path d="M8 16 a8 8 0 0 1 8 -8 H56 a8 8 0 0 1 8 8 V42 a8 8 0 0 1 -8 8 H32 L18 62 V50 H16 a8 8 0 0 1 -8 -8Z" fill="url(#gp-us1-bg)" stroke="#38bdf8" stroke-opacity=".5" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 22 H42 M20 32 H34" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round" class="gp-i-flow"/><circle cx="52" cy="46" r="13.5" fill="#071830" stroke="#fb7185" stroke-opacity=".55" stroke-width="1.2" class="gp-i-pulse"/><circle cx="52" cy="46" r="10.5" fill="#e11d48"/><path d="M52 40.5 V47" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="51" r="1.4" fill="#fff"/></svg></span><h3>AI mô tả sai doanh nghiệp bạn</h3><p>Sai lĩnh vực, sai địa chỉ hoặc nhầm với công ty trùng tên, thường do mỗi nơi ghi thông tin một kiểu.</p><a href="/dich-vu-geo/schema-entity/">Xem cách đồng bộ thông tin</a></article><article class="gx-use-card"><span class="gx-use-icon"><svg class="us-svg" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-us2-bg" x1="10" y1="10" x2="62" y2="62" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#071830"/><stop offset="100%" stop-color="#112d54"/></linearGradient><linearGradient id="gp-us2-pt" x1="25" y1="25" x2="47" y2="47" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs><circle cx="36" cy="36" r="27" fill="url(#gp-us2-bg)" stroke="#34d399" stroke-opacity=".55" stroke-width="1.5"/><circle cx="36" cy="36" r="21" fill="none" stroke="#6ee7b7" stroke-opacity=".6" stroke-width="1.2" stroke-dasharray="4 4" class="gp-i-spin"/><path d="M47 25 L41 41 L25 47 L31 31Z" fill="url(#gp-us2-pt)" class="gp-i-float"/><circle cx="36" cy="36" r="3" fill="#fff"/></svg></span><h3>Muốn làm GEO nhưng chưa biết bắt đầu từ đâu</h3><p>Kiểm tra hiện trạng trước để không tốn tiền vào những việc chưa cần.</p><a href="/dich-vu-geo/audit-ai-visibility/">Xem dịch vụ Audit</a></article></div></div></section>
${renderHomeAiScan()}
${renderSeoGeo()}
${renderHomeServices()}
${renderCaseStudy()}
${renderWhyUs()}
${renderHomeIndustries()}
${renderProcess()}
${renderLearn()}
<div class="px px-embed">${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(homeFaqs, { title: 'Doanh nghiệp hay hỏi gì về GEO?', lead: 'Những câu được hỏi nhiều nhất trước khi bắt đầu.', ask: 'Nhận tư vấn GEO' }).replace('pxb pxb--ghost', 'gx-link') })}</div><section class="gx-cta" aria-labelledby="home-cta"><div class="gp-shell"><div class="gx-cta-card">
  <svg class="gx-st gx-st-a" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-cta-bg" x1="12" y1="18" x2="136" y2="104" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#071830"/><stop offset="100%" stop-color="#112d54"/></linearGradient><linearGradient id="gp-cta-orb" x1="100" y1="8" x2="144" y2="50" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0d9488"/><stop offset="100%" stop-color="#34d399"/></linearGradient></defs><path d="M18 22 a12 12 0 0 1 12 -12 H122 a12 12 0 0 1 12 12 V78 a12 12 0 0 1 -12 12 H66 L40 112 V90 H30 a12 12 0 0 1 -12 -12Z" fill="url(#gp-cta-bg)" stroke="#38bdf8" stroke-opacity=".48" stroke-width="1.6" stroke-linejoin="round"/><rect x="32" y="28" width="54" height="10" rx="5" fill="#0b57d0" fill-opacity=".45" stroke="#38bdf8" stroke-opacity=".4" stroke-width="1"/><path d="M32 50 H112 M32 62 H96 M32 74 H82" stroke="#7dd3fc" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round" class="gp-i-flow"/><circle cx="122" cy="26" r="22" fill="none" stroke="#34d399" stroke-opacity=".6" stroke-width="1.2" stroke-dasharray="4 4" class="gp-i-spin"/><circle cx="122" cy="26" r="17" fill="url(#gp-cta-orb)" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" class="gp-i-float"/><path d="M114 26 L120 32 L131 20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="gx-st gx-st-b" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><defs><linearGradient id="gp-ctb-bg" x1="20" y1="16" x2="104" y2="96" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient><linearGradient id="gp-ctb-ring" x1="22" y1="16" x2="102" y2="96" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs><circle cx="62" cy="56" r="43" fill="none" stroke="#a78bfa" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="5 5" class="gp-i-spin"/><circle cx="62" cy="56" r="34" fill="url(#gp-ctb-bg)" stroke="url(#gp-ctb-ring)" stroke-width="4"/><path d="M44 64 L56 52 L65 59 L80 42" fill="none" stroke="#34d399" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="42" r="4.5" fill="#fbbf24" class="gp-i-pulse"/><path d="M90 84 L126 118" stroke="#0f2738" stroke-width="7" stroke-linecap="round"/><path d="M90 84 L126 118" stroke="#a78bfa" stroke-width="2.4" stroke-linecap="round"/></svg>
  <h2 id="home-cta">Xem AI đang nói gì <em>về doanh nghiệp bạn</em></h2>
  <p>Gửi địa chỉ website, GEO PLUS xem trước rồi trao đổi với bạn về hiện trạng và việc nên làm đầu tiên.</p>
  <div class="gx-cta-actions"><a class="gx-cta-btn" href="/lien-he/">Nhận tư vấn GEO</a><a class="gx-link" href="/dich-vu-geo/audit-ai-visibility/">Xem dịch vụ Audit</a></div>
</div></div></section></div>`;
  return renderLayout({ title: 'Dịch vụ GEO giúp AI hiểu đúng thương hiệu | GEO PLUS', description: 'GEO PLUS kiểm tra cách ChatGPT, Gemini, Perplexity và AI Overviews nói về thương hiệu, rồi cải thiện nội dung, kỹ thuật website để AI hiểu đúng.', canonicalPath: '/', breadcrumbs: [{ label: 'Trang chủ', href: '/' }], head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css"><link rel="stylesheet" href="/assets/home-hero.css"><link rel="stylesheet" href="/assets/home-sections.css"><link rel="stylesheet" href="/assets/home-ai-scan.css"><link rel="stylesheet" href="/assets/home-extra.css"><link rel="stylesheet" href="/assets/home-paper.css">', scripts: '<script src="/assets/vendor/gsap.min.js" defer></script><script src="/assets/geo-motion.js" defer></script><script src="/assets/home-hero.js" defer></script><script src="/assets/home-industries.js" defer></script><script src="/assets/home-ai-scan.js" defer></script>', content: unifyArt(content), schemas: [buildOrganizationSchema(), buildFaqSchema(homeFaqs), { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE.brandName, url: absoluteUrl('/'), inLanguage: 'vi-VN', publisher: { '@id': absoluteUrl('/#organization') } }] });
}
