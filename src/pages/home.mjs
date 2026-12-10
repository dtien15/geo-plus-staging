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
  { question: 'Chưa biết thương hiệu đang hiện thế nào trên AI thì bắt đầu từ đâu?', answer: 'Nên bắt đầu bằng Audit AI Visibility. Chúng tôi hỏi AI những câu khách hàng của bạn hay hỏi, ghi lại thương hiệu có được nhắc tên không, tìm lỗi khiến AI khó đọc website, rồi đề xuất việc nên làm trước. Bạn nhận báo cáo hiện trạng và lộ trình ưu tiên.' },
  { question: 'GEO có bảo đảm AI giới thiệu doanh nghiệp không?', answer: 'Không. Hệ thống AI có thể thay đổi câu trả lời theo câu hỏi, nguồn dữ liệu và thời điểm. Điều chúng tôi làm được là cải thiện thông tin trên website và nguồn bên ngoài, đo trên cùng một bộ câu hỏi và báo cáo trung thực những gì thay đổi.' },
];

const STEPS = [
  { icon: 'compass', tone: 's1', title: 'Kiểm tra & lập lộ trình', text: 'Khảo sát hiện trạng thương hiệu trên AI Search, rà soát cấu trúc website và thống nhất danh sách việc ưu tiên kèm chi phí.', get: 'Báo cáo hiện trạng & lộ trình' },
  { icon: 'layers', tone: 's2', title: 'Thực hiện & tối ưu', text: 'Chuẩn hóa thông tin doanh nghiệp, dữ liệu có cấu trúc Schema, cài đặt truy cập cho AI crawler và biên tập nội dung trọng tâm.', get: 'Cấu hình kỹ thuật & nội dung' },
  { icon: 'bar-chart', tone: 's3', title: 'Đo lường & báo cáo', text: 'Kiểm tra lại trên cùng bộ câu hỏi tại ChatGPT, AI Overviews, Perplexity, Gemini; đối chiếu nguồn dẫn và mức độ nhắc tên.', get: 'Báo cáo so sánh theo kỳ' },
  { icon: 'rocket', tone: 's4', title: 'Cải thiện & mở rộng', text: 'Bổ sung nhóm câu hỏi mới, cập nhật nội dung theo sản phẩm và theo dõi thay đổi của các công cụ AI để duy trì kết quả.', get: 'Kế hoạch duy trì dài hạn' },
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
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(-5 110 90)"><rect x="40" y="16" width="120" height="146" rx="12" fill="#fff" stroke="#102333" stroke-width="3.5"/><rect x="76" y="9" width="48" height="16" rx="6" fill="#bcd0ee" stroke="#102333" stroke-width="3"/><rect x="56" y="44" width="20" height="20" rx="5" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M60 54 L66 60 L74 47" fill="none" stroke="#0b57d0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M88 54 H142" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".55"/><rect x="56" y="78" width="20" height="20" rx="5" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M88 88 H134" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".55"/><rect x="56" y="112" width="20" height="20" rx="5" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M88 122 H128" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".55"/></g><g transform="rotate(-10 158 124)"><circle cx="156" cy="120" r="28" fill="#a8e0f6" fill-opacity=".8" stroke="#102333" stroke-width="3.5"/><path d="M177 141 L202 166" stroke="#102333" stroke-width="9" stroke-linecap="round"/><path d="M177 141 L202 166" stroke="#ffd24d" stroke-width="4" stroke-linecap="round"/></g></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(6 110 90)"><circle cx="100" cy="88" r="52" fill="#d9d6ff" stroke="#102333" stroke-width="3.5"/><circle cx="100" cy="88" r="20" fill="#fff" stroke="#102333" stroke-width="3.5"/><g stroke="#102333" stroke-width="3.5" stroke-linecap="round"><path d="M100 24 V42 M100 134 V152 M36 88 H54 M146 88 H164 M55 43 L68 56 M132 120 L145 133 M145 43 L132 56 M68 120 L55 133"/></g><circle cx="100" cy="88" r="52" fill="none" stroke="#102333" stroke-width="3.5" stroke-dasharray="1 0"/></g><g transform="rotate(30 158 122)"><rect x="132" y="112" width="70" height="20" rx="10" fill="#ffd24d" stroke="#102333" stroke-width="3.5"/><circle cx="198" cy="122" r="12" fill="#fff" stroke="#102333" stroke-width="3.5"/></g></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(-4 110 90)"><rect x="26" y="22" width="168" height="136" rx="14" fill="#fff" stroke="#102333" stroke-width="3.5"/><path d="M52 118 A58 58 0 0 1 168 118" fill="none" stroke="#e6edf5" stroke-width="16" stroke-linecap="round"/><path d="M52 118 A58 58 0 0 1 110 60" fill="none" stroke="#8db4f5" stroke-width="16" stroke-linecap="round"/><path d="M110 60 A58 58 0 0 1 150 76" fill="none" stroke="#ffd24d" stroke-width="16" stroke-linecap="round"/><path d="M110 118 L142 82" stroke="#102333" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="118" r="9" fill="#102333"/><path d="M58 142 H162" stroke="#b9c4d0" stroke-width="3.5" stroke-linecap="round"/></g><g transform="rotate(10 178 44)"><circle cx="178" cy="46" r="24" fill="#8db4f5" stroke="#102333" stroke-width="3.5"/><path d="M167 46 L175 54 L190 36" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(32 110 90)"><path d="M110 12 C140 40 142 96 128 128 H92 C78 96 80 40 110 12Z" fill="#fff" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/><circle cx="110" cy="64" r="14" fill="#a8e0f6" stroke="#102333" stroke-width="3.5"/><path d="M92 112 L70 138 L94 130Z M128 112 L150 138 L126 130Z" fill="#f6c6e8" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/><path d="M98 128 C100 148 106 158 110 168 C114 158 120 148 122 128Z" fill="#ffd24d" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/></g><g transform="rotate(12 40 40)"><path d="M40 16 L46 34 L64 40 L46 46 L40 64 L34 46 L16 40 L34 34Z" fill="#ffd24d" stroke="#102333" stroke-width="3" stroke-linejoin="round"/></g></svg>`,
];

function renderProcess() {
  const steps = STEPS.map((s, i) => `<li class="pc-step${i % 2 ? ' is-flip' : ''}">
      <div class="pc-note"><h3>${e(s.title)}</h3><p>${e(s.text)}</p><span class="pc-get">Bạn nhận: <b>${e(s.get)}</b></span></div>
      <div class="pc-mark" aria-hidden="true">0${i + 1}</div>
      <div class="pc-art wy-art" aria-hidden="true">${STEP_ART[i]}</div>
    </li>`).join('');
  return `<section class="gp-section gx-process gx-process-standalone" aria-labelledby="home-process"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="home-process">Làm việc với GEO PLUS thế nào?</h2><p>Bốn bước từ kiểm tra hiện trạng đến duy trì dài hạn. Bạn luôn biết rõ phần việc, tài liệu bàn giao và trách nhiệm hai bên trước khi bắt đầu.</p></div>
    <ol class="pc-line">${steps}</ol>
    <div class="pc-sticky">
      <div class="pc-sn is-y"><h3>Thực hành GEO ngay trên site này</h3><p>Tệp llms.txt, dữ liệu có cấu trúc Schema và nội dung trả lời trực diện đang vận hành thực tế tại đây.</p><a class="gx-link gx-plain" href="/kien-thuc/huong-dan/llms-txt-la-gi/">Đọc về llms.txt</a></div>
      <div class="pc-sn is-b"><h3>Bắt đầu từ Audit hoặc từng hạng mục</h3><p>Bạn có thể bắt đầu từ một đợt Audit, tối ưu từng hạng mục hoặc đồng hành theo giai đoạn phù hợp nguồn lực.</p><a class="gx-link gx-plain" href="/bang-gia-geo/">Xem cách tính chi phí</a></div>
    </div>
  </div></section>`;
}

const REPORT_ART = [
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(-5 110 90)"><rect x="24" y="28" width="172" height="124" rx="16" fill="#fff" stroke="#102333" stroke-width="3.5"/><path d="M24 58 H196" stroke="#102333" stroke-width="3.5"/><path d="M24 44 a16 16 0 0 1 16 -16 H180 a16 16 0 0 1 16 16 V58 H24Z" fill="#a8e0f6"/><path d="M24 58 H196" stroke="#102333" stroke-width="3.5"/><circle cx="42" cy="43" r="4.5" fill="#fff" stroke="#102333" stroke-width="2.5"/><circle cx="58" cy="43" r="4.5" fill="#fff" stroke="#102333" stroke-width="2.5"/><path d="M60 106 C78 78 142 78 160 106 C142 134 78 134 60 106Z" fill="#fff" stroke="#102333" stroke-width="4" stroke-linejoin="round"/><circle cx="110" cy="106" r="17" fill="#0b57d0" stroke="#102333" stroke-width="3.5"/><circle cx="110" cy="106" r="6" fill="#102333"/><circle cx="116" cy="100" r="3.5" fill="#fff"/></g><g transform="rotate(12 184 40)"><path d="M184 14 L191 33 L210 40 L191 47 L184 66 L177 47 L158 40 L177 33Z" fill="#ffd24d" stroke="#102333" stroke-width="3.2" stroke-linejoin="round"/></g></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(4 110 90)"><rect x="18" y="40" width="88" height="112" rx="14" fill="#fff" stroke="#102333" stroke-width="3.5"/><circle cx="62" cy="76" r="17" fill="#ffe08a" stroke="#102333" stroke-width="3.5"/><path d="M32 134 C34 108 90 108 92 134Z" fill="#d9d6ff" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/><rect x="114" y="22" width="88" height="112" rx="14" fill="#fff" stroke="#102333" stroke-width="3.5"/><circle cx="158" cy="58" r="17" fill="#f6c6e8" stroke="#102333" stroke-width="3.5"/><path d="M128 116 C130 90 186 90 188 116Z" fill="#a8e0f6" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/><circle cx="176" cy="142" r="24" fill="#8db4f5" stroke="#102333" stroke-width="3.5"/><path d="M165 142 L173 150 L188 132" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(-4 110 90)"><rect x="24" y="22" width="150" height="136" rx="14" fill="#fff" stroke="#102333" stroke-width="3.5"/><rect x="42" y="106" width="24" height="38" rx="4" fill="#a8e0f6" stroke="#102333" stroke-width="3"/><rect x="78" y="84" width="24" height="60" rx="4" fill="#d9d6ff" stroke="#102333" stroke-width="3"/><rect x="114" y="62" width="24" height="82" rx="4" fill="#8db4f5" stroke="#102333" stroke-width="3"/><path d="M42 78 L84 56 L112 66 L158 34" fill="none" stroke="#0b57d0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M144 32 H160 V48" fill="none" stroke="#0b57d0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(10 178 120)"><circle cx="178" cy="120" r="30" fill="#ffd24d" stroke="#102333" stroke-width="3.5"/><circle cx="178" cy="120" r="21" fill="none" stroke="#102333" stroke-width="2.5" stroke-dasharray="4 4"/><text x="178" y="130" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" font-size="26" fill="#102333">$</text></g></svg>`,
  `<svg class="wy-svg" viewBox="0 0 220 180" aria-hidden="true" focusable="false"><g transform="rotate(3 110 90)"><rect x="30" y="16" width="130" height="150" rx="12" fill="#fff" stroke="#102333" stroke-width="3.5"/><rect x="70" y="10" width="50" height="16" rx="6" fill="#f6c6e8" stroke="#102333" stroke-width="3"/><path d="M48 52 H112 M48 66 H92" stroke="#b9c4d0" stroke-width="3.5" stroke-linecap="round"/><path d="M46 138 L72 108 L94 122 L124 88 L144 96" fill="none" stroke="#0b57d0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="72" cy="108" r="5" fill="#fff" stroke="#102333" stroke-width="3"/><circle cx="124" cy="88" r="5" fill="#fff" stroke="#102333" stroke-width="3"/></g><g transform="rotate(-8 160 128)"><circle cx="156" cy="124" r="30" fill="#a8e0f6" fill-opacity=".75" stroke="#102333" stroke-width="3.5"/><path d="M178 146 L204 170" stroke="#102333" stroke-width="9" stroke-linecap="round"/><path d="M178 146 L204 170" stroke="#ffd24d" stroke-width="4" stroke-linecap="round"/><path d="M142 126 L152 136 L170 114" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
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

function renderLearn() {
  const picks = ARTICLES.filter((a) => LIVE_ROUTES.includes(a.href));
  if (!picks.length) return '';
  return `<section class="gp-section gx-learn" aria-labelledby="home-learn"><div class="gp-shell">
  <div class="gx-learn-head">
    <div class="gx-learn-heading">
      <h2 id="home-learn">Muốn tự tìm hiểu <em>GEO trước?</em></h2>
      <p>Hướng dẫn thực tế dành cho lãnh đạo và đội ngũ marketing trước khi triển khai tối ưu thương hiệu trên AI.</p>
    </div>
    <a class="gx-link" href="/kien-thuc/">Xem tất cả bài Kiến thức GEO</a>
  </div>
  <ul class="gx-learn-grid" data-learn-grid>${picks.map((a, idx) => `<li data-learn-item="${idx}"><a class="gx-learn-card" href="${a.href}">
    <div class="gx-learn-media"><img src="${a.image}" alt="${e(a.imageAlt)}" width="1280" height="720" loading="lazy" decoding="async"></div>
    <div class="gx-learn-body">
      <div class="gx-learn-meta"><em>${e(a.category)}</em><span>${e(a.readTime)}</span></div>
      <h3>${e(a.title)}</h3>
      <p class="gx-learn-by">Viết ngày ${e(a.publishedAt.split('-').reverse().join('/'))} bởi ${e(a.author)}</p>
    </div>
  </a></li>`).join('')}</ul>
  <nav class="gx-learn-pager" aria-label="Phân trang bài viết Kiến thức GEO" data-learn-pager hidden>
    <div class="gx-pager-btns">
      <button type="button" class="gx-pager-btn is-prev" data-learn-prev aria-label="Trang trước"><span aria-hidden="true">←</span> Trước</button>
      <button type="button" class="gx-pager-btn is-next" data-learn-next aria-label="Trang sau">Sau <span aria-hidden="true">→</span></button>
    </div>
  </nav>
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
  `<svg class="fd-svg" viewBox="0 0 220 170" aria-hidden="true" focusable="false"><g transform="rotate(-5 110 85)"><rect x="30" y="26" width="160" height="112" rx="14" fill="#fff" stroke="#102333" stroke-width="3.5"/><circle cx="76" cy="68" r="18" fill="#a8e0f6" stroke="#102333" stroke-width="3.5"/><path d="M50 118 C52 96 100 96 102 118" fill="#a8e0f6" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/><path d="M114 56 H168 M114 74 H160 M114 92 H150" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".5"/></g><g transform="rotate(8 170 40)"><circle cx="172" cy="42" r="22" fill="#8db4f5" stroke="#102333" stroke-width="3.5"/><path d="M162 42 L170 50 L184 33" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
  `<svg class="fd-svg" viewBox="0 0 220 170" aria-hidden="true" focusable="false"><g transform="rotate(4 110 85)"><rect x="40" y="14" width="140" height="142" rx="12" fill="#fff" stroke="#102333" stroke-width="3.5"/><path d="M60 40 H130" stroke="#102333" stroke-width="5" stroke-linecap="round"/><rect x="58" y="58" width="104" height="44" rx="8" fill="#dbe8ff" stroke="#0b57d0" stroke-width="3"/><path d="M68 72 H150 M68 86 H132" stroke="#0b57d0" stroke-width="3.5" stroke-linecap="round"/><path d="M60 122 H150 M60 138 H120" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".4"/></g><g transform="rotate(-12 38 130)"><path d="M38 108 L44 124 L60 130 L44 136 L38 152 L32 136 L16 130 L32 124Z" fill="#ffd24d" stroke="#102333" stroke-width="3" stroke-linejoin="round"/></g></svg>`,
  `<svg class="fd-svg" viewBox="0 0 220 170" aria-hidden="true" focusable="false"><g transform="rotate(-4 110 85)"><circle cx="110" cy="84" r="26" fill="#fff" stroke="#102333" stroke-width="3.5"/><path d="M99 84 H121 M110 73 V95" stroke="#102333" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="40" r="17" fill="#f6c6e8" stroke="#102333" stroke-width="3.5"/><circle cx="184" cy="46" r="17" fill="#ffd24d" stroke="#102333" stroke-width="3.5"/><circle cx="46" cy="132" r="17" fill="#a8e0f6" stroke="#102333" stroke-width="3.5"/><circle cx="178" cy="130" r="17" fill="#c9bdfa" stroke="#102333" stroke-width="3.5"/><path d="M53 50 L90 72 M170 56 L129 74 M58 122 L92 100 M166 120 L128 98" stroke="#102333" stroke-width="3.5" stroke-linecap="round"/></g></svg>`,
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
<section class="gp-section gx-problems" aria-labelledby="home-situations"><div class="gp-shell"><div class="gx-heading"><h2 id="home-situations"><span class="h-line">Doanh nghiệp bạn có đang gặp</span> <span class="h-line"><em>những vấn đề này?</em></span></h2><p>Ba tình huống doanh nghiệp hay gặp khi bắt đầu để ý đến cách AI nói về mình.</p></div><div class="gx-use-grid"><article class="gx-use-card"><span class="gx-use-icon"><svg class="us-svg" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><g transform="rotate(-6 36 36)"><rect x="10" y="9" width="42" height="50" rx="7" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M19 23 H43 M19 33 H38" stroke="#102333" stroke-width="3" stroke-linecap="round" opacity=".5"/><circle cx="46" cy="46" r="12" fill="#ffd24d" stroke="#102333" stroke-width="3"/><path d="M42 42 L50 50 M50 42 L42 50" stroke="#102333" stroke-width="3" stroke-linecap="round"/></g></svg></span><h3>Website đẹp, bài nhiều, mà khách không tìm thấy</h3><p>Bài đăng đều nhưng có thể vẫn thiếu câu trả lời khách cần để chọn sản phẩm, dịch vụ.</p><a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Xem dịch vụ Tối ưu nội dung cho AI</a></article><article class="gx-use-card"><span class="gx-use-icon"><svg class="us-svg" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><g transform="rotate(5 36 36)"><path d="M8 14 a6 6 0 0 1 6 -6 H58 a6 6 0 0 1 6 6 V40 a6 6 0 0 1 -6 6 H34 L20 58 V46 H14 a6 6 0 0 1 -6 -6Z" fill="#fff" stroke="#102333" stroke-width="3" stroke-linejoin="round"/><path d="M36 17 V31" stroke="#d6336c" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="38" r="3" fill="#d6336c"/></g></svg></span><h3>AI nói sai về công ty bạn</h3><p>Sai lĩnh vực, sai địa chỉ, nhầm công ty trùng tên, thường do thông tin mỗi nơi ghi một kiểu.</p><a href="/dich-vu-geo/schema-entity/">Xem dịch vụ Schema &amp; Entity</a></article><article class="gx-use-card"><span class="gx-use-icon"><svg class="us-svg" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><g transform="rotate(-4 36 36)"><circle cx="36" cy="36" r="27" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M45 27 L40 40 L27 45 L32 32Z" fill="#8db4f5" stroke="#102333" stroke-width="3" stroke-linejoin="round"/><circle cx="36" cy="36" r="3" fill="#102333"/></g></svg></span><h3>Muốn làm nhưng không biết bắt đầu từ đâu</h3><p>Kiểm tra hiện trạng trước giúp bạn không tốn tiền vào việc chưa cần.</p><a href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra thương hiệu trên AI</a></article></div></div></section>
${renderHomeServices()}
${renderHomeAiScan()}
${renderSeoGeo()}
${renderCaseStudy()}
${renderWhyUs()}
${renderHomeIndustries()}
${renderProcess()}
${renderLearn()}
<div class="px px-embed">${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(homeFaqs, { title: 'Doanh nghiệp hay hỏi gì về GEO?', lead: 'Những câu được hỏi nhiều nhất trước khi bắt đầu.' }).replace('pxb pxb--ghost', 'gx-link') })}</div><section class="gx-cta" aria-labelledby="home-cta"><div class="gp-shell"><div class="gx-cta-card">
  <svg class="gx-st gx-st-a" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><g transform="rotate(-8 75 65)"><path d="M18 18 H132 a10 10 0 0 1 10 10 V82 a10 10 0 0 1 -10 10 H70 L44 114 V92 H18 a10 10 0 0 1 -10 -10 V28 a10 10 0 0 1 10 -10Z" fill="#fff" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 44 H108 M30 58 H88 M30 72 H100" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".55"/><circle cx="124" cy="24" r="20" fill="#8db4f5" stroke="#102333" stroke-width="3.5"/><path d="M114 24 L121 31 L134 16" fill="none" stroke="#102333" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><svg class="gx-st gx-st-b" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><g transform="rotate(9 75 65)"><circle cx="62" cy="56" r="40" fill="#a8e0f6" stroke="#102333" stroke-width="3.5"/><circle cx="62" cy="56" r="28" fill="#fff" stroke="#102333" stroke-width="3"/><path d="M92 86 L128 118" stroke="#102333" stroke-width="9" stroke-linecap="round"/><path d="M92 86 L128 118" stroke="#ffd24d" stroke-width="4" stroke-linecap="round"/><path d="M48 62 L58 52 L66 60 L78 44" fill="none" stroke="#0b57d0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><svg class="gx-st gx-st-c" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><g transform="rotate(12 40 40)"><path d="M40 6 L48 32 L74 40 L48 48 L40 74 L32 48 L6 40 L32 32Z" fill="#ffd24d" stroke="#102333" stroke-width="3.5" stroke-linejoin="round"/></g></svg>
  <h2 id="home-cta">Xem AI đang nói gì về doanh nghiệp bạn</h2>
  <p>Gửi địa chỉ website. GEO PLUS trao đổi với bạn về hiện trạng và việc nên làm đầu tiên.</p>
  <div class="gx-cta-actions"><a class="gx-cta-btn" href="/lien-he/">Nhận lộ trình GEO</a><a class="gx-link" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra mức độ sẵn sàng GEO</a></div>
</div></div></section></div>`;
  return renderLayout({ title: 'GEO PLUS | Xây vị thế thương hiệu trong kỷ nguyên AI', description: 'GEO PLUS giúp doanh nghiệp được ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và nhắc đến khi khách hàng hỏi về sản phẩm, dịch vụ.', canonicalPath: '/', breadcrumbs: [{ label: 'Trang chủ', href: '/' }], head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css"><link rel="stylesheet" href="/assets/home-hero.css"><link rel="stylesheet" href="/assets/home-sections.css"><link rel="stylesheet" href="/assets/home-ai-scan.css"><link rel="stylesheet" href="/assets/home-extra.css"><link rel="stylesheet" href="/assets/home-paper.css">', scripts: '<script src="/assets/vendor/gsap.min.js" defer></script><script src="/assets/geo-motion.js" defer></script><script src="/assets/home-hero.js" defer></script><script src="/assets/home-industries.js" defer></script><script src="/assets/home-ai-scan.js" defer></script>', content, schemas: [buildOrganizationSchema(), buildFaqSchema(homeFaqs), { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE.brandName, url: absoluteUrl('/'), inLanguage: 'vi-VN' }] });
}
