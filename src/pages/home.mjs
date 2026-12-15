import { geoIcon } from '../components/geo-icons.mjs';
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

// Khung keu goi cuoi trang: cam ket hien duoi o nhap website.
// CHI dien khi cong ty da xac nhan la that (vi du 'Không ràng buộc', 'Phản hồi trong 1 ngày làm việc'). De trong thi khong hien.
const CTA_NOTES = [];

// The minh hoa "AI tra loi the nao": doi thu duoc nhac, thuong hieu ban chua thay. Chi la hinh minh hoa (aria-hidden).
function renderAiPeek() {
  const engines = ['ChatGPT', 'Gemini', 'Perplexity', 'AI Overviews'].map((n, i) => `<span class="ap-eng" style="--i:${i}">${n}</span>`).join('');
  return `<div class="ai-peek" aria-hidden="true" data-gi-live>
    <div class="ap-top">${engines}</div>
    <p class="ap-q">Nên chọn đơn vị nào cho lĩnh vực của tôi?</p>
    <div class="ap-a"><i></i><i></i></div>
    <ol class="ap-list"><li style="--i:0"><b>1</b><span>Đối thủ A</span><em class="ap-ok">Được nhắc</em></li><li style="--i:1"><b>2</b><span>Đối thủ B</span><em class="ap-ok">Được nhắc</em></li><li class="is-you" style="--i:2"><b>?</b><span>Thương hiệu của bạn</span><em class="ap-no">Chưa thấy</em></li></ol>
  </div>`;
}

// Icon dong cho 4 buoc quy trinh (khuon chung: src/components/geo-icons.mjs).
const STEP_ART = [['audit', 'blue'], ['code', 'violet'], ['chart', 'teal'], ['rocket', 'amber']].map(([n, hue]) => geoIcon(n, { hue, cls: 'pc-svg' }));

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
<section class="gp-section gx-problems" aria-labelledby="home-situations"><div class="gp-shell"><div class="gx-heading"><h2 id="home-situations"><span class="h-line">Doanh nghiệp bạn có đang gặp</span> <span class="h-line"><em>những vấn đề này?</em></span></h2><p>Ba tình huống phổ biến khi doanh nghiệp bắt đầu kiểm tra cách AI nói về mình.</p></div><div class="gx-use-grid"><article class="gx-use-card"><span class="gx-use-icon">${geoIcon('unseen', { hue: 'rose', cls: 'us-svg' })}</span><h3>Website đẹp, bài viết nhiều, AI vẫn không nhắc tên</h3><p>Bài đăng đều nhưng có thể vẫn thiếu câu trả lời cụ thể mà khách cần để chọn sản phẩm, dịch vụ.</p><a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Xem cách tối ưu nội dung</a></article><article class="gx-use-card"><span class="gx-use-icon">${geoIcon('wrong-answer', { hue: 'amber', cls: 'us-svg' })}</span><h3>AI mô tả sai doanh nghiệp bạn</h3><p>Sai lĩnh vực, sai địa chỉ hoặc nhầm với công ty trùng tên, thường do mỗi nơi ghi thông tin một kiểu.</p><a href="/dich-vu-geo/schema-entity/">Xem cách đồng bộ thông tin</a></article><article class="gx-use-card"><span class="gx-use-icon">${geoIcon('compass', { hue: 'blue', cls: 'us-svg' })}</span><h3>Muốn làm GEO nhưng chưa biết bắt đầu từ đâu</h3><p>Kiểm tra hiện trạng trước để không tốn tiền vào những việc chưa cần.</p><a href="/dich-vu-geo/audit-ai-visibility/">Xem dịch vụ Audit</a></article></div></div></section>
${renderHomeAiScan()}
${renderSeoGeo()}
${renderHomeServices()}
${renderCaseStudy()}
${renderWhyUs()}
${renderHomeIndustries()}
${renderProcess()}
${renderLearn()}
<div class="px px-embed">${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(homeFaqs, { title: 'Doanh nghiệp hay hỏi gì về GEO?', lead: 'Những câu được hỏi nhiều nhất trước khi bắt đầu.', ask: 'Nhận tư vấn GEO' }).replace('pxb pxb--ghost', 'gx-link') })}</div><section class="gx-cta" aria-labelledby="home-cta"><div class="gp-shell"><div class="gx-cta-card">
  <div class="cta-copy">
  <h2 id="home-cta">Xem AI đang nói gì <em>về doanh nghiệp bạn</em></h2>
  <p>Nhập website của bạn. GEO PLUS sẽ liên hệ để thống nhất những câu khách hay hỏi, rồi kiểm tra cách ChatGPT, Gemini, Perplexity và AI Overviews trả lời.</p>
  <form class="hv-form cta-form" action="/lien-he/" method="get"><label class="sr-only" for="cta-website">Website của bạn</label><input id="cta-website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="tencongty.vn" required><button class="tbtn" type="submit">Kiểm tra website của tôi</button></form>
  ${CTA_NOTES.length ? `<p class="cta-notes">${CTA_NOTES.map(e).join(' · ')}</p>` : ''}
  <a class="cta-more" href="/dich-vu-geo/audit-ai-visibility/">Xem Audit AI Visibility gồm những gì</a>
  </div>
  ${renderAiPeek()}
</div></div></section></div>`;
  return renderLayout({ title: 'Dịch vụ GEO giúp AI hiểu đúng thương hiệu | GEO PLUS', description: 'GEO PLUS kiểm tra cách ChatGPT, Gemini, Perplexity và AI Overviews nói về thương hiệu, rồi cải thiện nội dung, kỹ thuật website để AI hiểu đúng.', canonicalPath: '/', breadcrumbs: [{ label: 'Trang chủ', href: '/' }], head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css"><link rel="stylesheet" href="/assets/home-hero.css"><link rel="stylesheet" href="/assets/home-sections.css"><link rel="stylesheet" href="/assets/home-ai-scan.css"><link rel="stylesheet" href="/assets/home-extra.css"><link rel="stylesheet" href="/assets/home-paper.css"><link rel="stylesheet" href="/assets/geo-icons.css">', scripts: '<script src="/assets/vendor/gsap.min.js" defer></script><script src="/assets/geo-motion.js" defer></script><script src="/assets/home-hero.js" defer></script><script src="/assets/home-industries.js" defer></script><script src="/assets/home-ai-scan.js" defer></script><script src="/assets/geo-icons.js" defer></script>', content: unifyArt(content), schemas: [buildOrganizationSchema(), buildFaqSchema(homeFaqs), { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE.brandName, url: absoluteUrl('/'), inLanguage: 'vi-VN', publisher: { '@id': absoluteUrl('/#organization') } }] });
}
