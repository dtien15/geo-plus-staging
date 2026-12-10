import { SITE, GEO_SERVICES, LIVE_ROUTES } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, absoluteUrl, buildOrganizationSchema, buildFaqSchema, escapeHtml as e } from '../components/layout.mjs';
import { renderHomeIndustries } from '../components/home-industries.mjs';
import { renderHomeHero } from '../components/home-hero.mjs';
import { renderHomeAiScan } from '../components/home-ai-scan.mjs';
import { pxSection, pxFaq, pxCta, pxGlyph } from '../components/px.mjs';

const homeFaqs = [
  { question: 'Chi phí GEO được xác định như thế nào?', answer: 'Chi phí phụ thuộc vào quy mô website, phần việc cần cải thiện và phạm vi kiểm tra đã thống nhất. GEO PLUS trao đổi nhu cầu trước khi đề xuất công việc, tài liệu bàn giao và chi phí. Bạn có thể xem cách tính và phạm vi tại nhóm trang Bảng giá GEO.' },
  { question: 'Cần chuẩn bị gì trước khi trao đổi?', answer: 'Bạn có thể bắt đầu bằng địa chỉ website, lĩnh vực kinh doanh và mục tiêu muốn cải thiện. Nếu đã có câu trả lời AI mô tả sai hoặc bỏ sót thương hiệu, hãy lưu lại câu hỏi, nền tảng và thời điểm. Những thông tin này giúp xác định phạm vi cần kiểm tra.' },
  { question: 'GEO PLUS giúp doanh nghiệp việc gì?', answer: 'GEO PLUS giúp doanh nghiệp được các công cụ AI như ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và có cơ sở để nhắc đến: thông tin thương hiệu thống nhất, nội dung trả lời đúng câu khách hay hỏi và nguồn bên ngoài xác nhận. Từng việc cụ thể có ở trang Dịch vụ GEO.' },
  { question: 'Doanh nghiệp đã làm SEO có cần tìm hiểu GEO?', answer: 'Có thể, nếu khách hàng mục tiêu sử dụng AI để khám phá hoặc so sánh giải pháp. GEO tận dụng nội dung và nền tảng kỹ thuật sẵn có, đồng thời xem thương hiệu đang được AI mô tả thế nào và được nhắc đến ra sao trong câu trả lời.' },
  { question: 'Chưa biết thương hiệu đang hiện thế nào trên AI thì bắt đầu từ đâu?', answer: 'Nên bắt đầu bằng Audit AI Visibility. Chúng tôi hỏi AI những câu khách hàng của bạn hay hỏi, ghi lại thương hiệu có được nhắc tên không, tìm lỗi khiến AI khó đọc website, rồi đề xuất việc nên làm trước. Bạn nhận báo cáo hiện trạng và lộ trình ưu tiên.' },
  { question: 'GEO có bảo đảm AI giới thiệu doanh nghiệp không?', answer: 'Không. Hệ thống AI có thể thay đổi câu trả lời theo câu hỏi, nguồn dữ liệu và thời điểm. Điều chúng tôi làm được là cải thiện thông tin trên website và nguồn bên ngoài, đo trên cùng một bộ câu hỏi và báo cáo trung thực những gì thay đổi.' },
];

// Cach trinh bay rieng cho Trang chu; ten, URL va tai lieu ban giao lay tu GEO_SERVICES.
const SERVICE_COPY = {
  'audit-ai-visibility': { icon: 'gauge', fit: 'Chưa biết AI đang nói gì về mình', text: 'Hỏi AI bộ câu khách hàng hay hỏi, ghi lại thương hiệu có được nhắc tên, mô tả đúng và dẫn link không, rồi xếp việc cần sửa theo mức ưu tiên.' },
  'toi-uu-noi-dung-cho-ai': { icon: 'file-text', fit: 'Bài nhiều nhưng thiếu câu trả lời cụ thể', text: 'Viết mới hoặc sửa các trang quan trọng để trả lời rõ câu khách hay hỏi.' },
  'schema-entity': { icon: 'braces', fit: 'AI nói sai hoặc nhầm thông tin công ty', text: 'Thống nhất thông tin doanh nghiệp, sửa lỗi truy cập và dữ liệu có cấu trúc.' },
  'goi-geo-tron-goi': { icon: 'layers', fit: 'Cần một đầu mối từ kiểm tra đến theo dõi', text: 'Kiểm tra, nội dung, kỹ thuật và báo cáo so sánh giữa các kỳ trong một kế hoạch.' },
};
const SERVICE_ORDER = ['audit-ai-visibility', 'toi-uu-noi-dung-cho-ai', 'schema-entity', 'goi-geo-tron-goi'];
const services = SERVICE_ORDER.map((slug) => ({ ...GEO_SERVICES.find((s) => s.slug === slug), ...SERVICE_COPY[slug] }));
const serviceNames = services.map((s) => s.name);
const AI_PLATFORMS = ['ChatGPT', 'AI Overviews', 'Perplexity', 'Gemini'];

function renderServices() {
  const [audit, ...rest] = services;
  const featured = `<article class="gx-svc-feature">
    <div class="gx-svc-top"><span class="gx-svc-icon">${pxGlyph(audit.icon)}</span><span class="gx-svc-tag">Nên bắt đầu ở đây</span></div>
    <h3>${e(audit.name)}</h3>
    <p class="gx-svc-fit">Phù hợp khi: ${e(audit.fit)}</p>
    <p>${e(audit.text)}</p>
    <ul class="gx-svc-platforms" aria-label="Nền tảng AI được kiểm tra">${AI_PLATFORMS.map((p) => `<li>${e(p)}</li>`).join('')}</ul>
    <div class="gx-svc-get"><b>Bạn nhận</b><ul>${audit.deliverables.map((d) => `<li>${pxGlyph('check')}${e(d)}</li>`).join('')}</ul></div>
    <a class="gx-svc-cta" href="${audit.href}">Xem dịch vụ ${e(audit.name)}</a>
  </article>`;
  const items = rest.map((s) => `<li><article class="gx-svc-item">
    <span class="gx-svc-icon">${pxGlyph(s.icon)}</span>
    <div><h3>${e(s.name)}</h3><p class="gx-svc-fit">Phù hợp khi: ${e(s.fit)}</p><p>${e(s.text)}</p><a href="${s.href}">Xem dịch vụ ${e(s.name)}</a></div>
  </article></li>`).join('');
  return `<section class="gp-section gx-svc-section" id="dich-vu" aria-labelledby="home-services"><div class="gp-shell">
  <div class="gx-section-intro"><h2 id="home-services">GEO PLUS làm những <em>dịch vụ nào?</em></h2><div><p>GEO PLUS cung cấp 4 dịch vụ GEO: ${serviceNames.slice(0, -1).map(e).join(', ')} và ${e(serviceNames.at(-1))}. Mỗi dịch vụ ghi rõ phạm vi và tài liệu bàn giao. Chưa rõ mình cần gì thì bắt đầu bằng ${e(audit.name)}.</p><div class="gx-service-links"><a class="gp-text-link" href="/dich-vu-geo/">So sánh 4 dịch vụ GEO</a><a class="gp-text-link" href="/bang-gia-geo/">Xem phạm vi và cách tính chi phí</a></div></div></div>
  <div class="gx-svc-grid">${featured}<ul class="gx-svc-list">${items}</ul></div>
</div></section>`;
}

const JOURNEY = [
  { id: 'discover', label: 'Khám phá', ask: 'Tôi đang gặp vấn đề gì?', icon: 'compass', tag: 'NHU CẦU THÔNG TIN', title: 'Khách chưa biết mình gặp vấn đề gì', text: 'Website cần bài giải thích bằng lời dễ hiểu, có ví dụ đúng ngành của bạn.', question: 'Vì sao khách hàng không tìm thấy thương hiệu của tôi trên AI?', needs: ['Bài giải thích vấn đề bằng lời dễ hiểu', 'Ví dụ đúng ngành, đúng quy mô khách hàng', 'Phần hỏi đáp cho câu khách hay hỏi'] },
  { id: 'compare', label: 'So sánh', ask: 'Cách nào phù hợp với tôi?', icon: 'layers', tag: 'NHU CẦU ĐỐI CHIẾU', title: 'Khách đang so sánh nhiều bên', text: 'Website cần nói rõ dịch vụ dành cho ai, cần chuẩn bị gì, không phù hợp khi nào, kèm bảng so sánh thật.', question: 'Nên cải thiện nội dung trước hay xử lý kỹ thuật trước?', needs: ['Trang dịch vụ ghi rõ dành cho ai, không phù hợp khi nào', 'Bảng so sánh phương án, phạm vi và thời gian', 'Điều kiện và việc khách cần chuẩn bị'] },
  { id: 'decide', label: 'Quyết định', ask: 'Tôi có thể tin vào điều gì?', icon: 'badge-check', tag: 'NHU CẦU XÁC THỰC', title: 'Khách cần lý do để tin bạn', text: 'Website cần những thứ khách tự kiểm tra được: người phụ trách, cách làm, tài liệu mẫu, nơi khác nhắc đến bạn.', question: 'Đơn vị này có kinh nghiệm và cách làm phù hợp với doanh nghiệp tôi không?', needs: ['Người phụ trách và cách làm được nêu rõ', 'Tài liệu mẫu khách tự xem được', 'Báo ngành, đối tác nhắc đến doanh nghiệp'] },
];

function renderJourney() {
  const num = (i) => String(i + 1).padStart(2, '0');
  const controls = JOURNEY.map((j, i) => `<button type="button" data-journey="${j.id}" aria-pressed="${i === 0}"><span class="gx-jc-num" aria-hidden="true">${num(i)}</span><span class="gx-jc-text"><span>${e(j.label)}</span><small>${e(j.ask)}</small></span><span class="gx-jc-icon">${pxGlyph(j.icon)}</span></button>`).join('');
  const panels = JOURNEY.map((j, i) => `<article data-journey-panel="${j.id}"><span class="gx-jp-mark" aria-hidden="true">${num(i)}</span><span class="gx-panel-tag">BƯỚC ${num(i)} · ${j.tag}</span><h3>${e(j.title)}</h3><p>${e(j.text)}</p><div class="gx-jp-demo"><div class="gx-jp-ask"><span>Khách hỏi AI</span>“${e(j.question)}”</div><div class="gx-jp-needs"><b>Website cần có</b><ul>${j.needs.map((n) => `<li>${pxGlyph('check')}${e(n)}</li>`).join('')}</ul></div></div></article>`).join('');
  return `<div class="gx-how-journey"><h3 id="home-journey">Website cần trả lời gì ở mỗi bước khách tìm hiểu?</h3><div class="gx-journey"><div class="gx-journey-controls" role="group" aria-label="Giai đoạn tìm hiểu">${controls}</div><div class="gx-journey-panels"><div class="gx-jp-progress" aria-hidden="true"><i></i></div>${panels}</div></div></div>`;
}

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

function renderProcess() {
  return `<section class="gp-section gx-process gx-process-standalone" aria-labelledby="home-process"><div class="gp-shell">
    <div class="gx-section-intro"><h2 id="home-process">Làm việc với GEO PLUS <em>thế nào?</em></h2><p>Bốn bước từ kiểm tra hiện trạng đến duy trì dài hạn. Bạn luôn biết rõ phần việc, tài liệu bàn giao và trách nhiệm hai bên trước khi bắt đầu.</p></div>
    <ol class="gx-proc-grid">${STEPS.map((s, i) => `<li class="gx-proc-card is-${s.tone}"><div class="gx-proc-ribbon" aria-hidden="true"><span>0${i + 1}</span></div><span class="gx-proc-ico" aria-hidden="true">${pxGlyph(s.icon)}</span><h3>${e(s.title)}</h3><p>${e(s.text)}</p><span class="gx-step-get">Bạn nhận: <b>${e(s.get)}</b></span></li>`).join('')}</ol>
  </div></section>`;
}

function renderReport() {
  const cards = BENTO_CARDS.map((c, i) => `
    <article class="gx-bento-card" tabindex="0">
      <div class="gx-bento-front">
        <div class="gx-bento-top">
          <span class="gx-bento-ico" aria-hidden="true">${pxGlyph(c.icon)}</span>
          <span class="gx-bento-num">0${i + 1}</span>
        </div>
        <h3>${e(c.title)}</h3>
        <p>${e(c.summary)}</p>
        <span class="gx-bento-hint" aria-hidden="true">Xem chi tiết ↗</span>
      </div>
      <div class="gx-bento-overlay">
        <span class="gx-bento-wm" aria-hidden="true">${pxGlyph(c.icon)}</span>
        <ol class="gx-bento-list">${c.details.map((d) => `<li>${e(d)}</li>`).join('')}</ol>
        <a class="gx-bento-more" href="${c.href}">${e(c.cta)} <span aria-hidden="true">→</span></a>
      </div>
    </article>`).join('');

  return `<section class="gp-section gx-report-section" aria-labelledby="home-report"><div class="gp-shell">
    <div class="gx-bento-head">
      <span class="gx-report-eyebrow"><i aria-hidden="true"></i>Giá trị cho doanh nghiệp</span>
      <h2 id="home-report">Làm GEO giúp doanh nghiệp <em>tăng trưởng gì?</em></h2>
      <p>GEO biến website thành nguồn thông tin đáng tin cậy để AI giới thiệu thương hiệu tới đúng người đang tìm mua — mở rộng lượt biết đến tự nhiên, đón khách có nhu cầu thật và đóng góp doanh thu dài hạn.</p>
    </div>

    <div class="gx-bento-grid">
      <article class="gx-bento-feature">
        <svg class="gx-bento-arcs" viewBox="0 0 360 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M40 220 C 40 120, 120 40, 360 20" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="1.5"/>
          <path d="M110 220 C 110 140, 180 75, 360 60" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1.5"/>
          <path d="M180 220 C 180 165, 240 115, 360 105" fill="none" stroke="rgba(155,240,214,.16)" stroke-width="1.5"/>
        </svg>
        <span class="gx-bf-tag">GEO PLUS · Tối ưu tìm kiếm AI</span>
        <h3>Nền tảng tăng trưởng trên AI Search</h3>
        <p>Giúp doanh nghiệp hiện diện đúng ngữ cảnh trên ChatGPT, AI Overviews, Perplexity và Gemini khi khách hàng đặt câu hỏi tìm kiếm giải pháp.</p>
        <p>Chuẩn hóa đồng bộ nội dung trả lời trực diện, Schema &amp; Entity và đo lường đối chiếu theo từng kỳ thay vì phỏng đoán.</p>
        <div class="gx-bf-foot">
          <a class="gx-bf-link" href="/dich-vu-geo/audit-ai-visibility/">Xem phạm vi và tài liệu Audit <span aria-hidden="true">→</span></a>
        </div>
      </article>
      ${cards}
    </div>
  </div></section>`;
}

const REASONS = [
  { icon: 'shield-check', shortTitle: 'Chốt rõ trước khi làm', title: 'Chốt rõ trước khi làm', text: 'Phạm vi, phần việc hai bên và tài liệu bàn giao được trao đổi minh bạch trước khi triển khai.', href: '/dich-vu-geo/', label: 'Xem phạm vi dịch vụ', badgePos: 'tl' },
  { icon: 'scan-search', shortTitle: 'Ưu tiên theo hiện trạng', title: 'Ưu tiên theo hiện trạng', text: 'Bắt đầu từ phần website đang thiếu, có danh sách việc cần làm trước để bạn cân nhắc ngân sách.', href: '/dich-vu-geo/audit-ai-visibility/', label: 'Xem cách kiểm tra', badgePos: 'tr' },
  { icon: 'bar-chart', shortTitle: 'Báo cáo có cơ sở', title: 'Báo cáo có cơ sở đối chiếu', text: 'Ghi lại bộ câu hỏi, nguồn dẫn và thời điểm kiểm tra thay vì chỉ đưa một điểm số chung.', href: '#home-report', label: 'Xem báo cáo mẫu', badgePos: 'tr' },
  { icon: 'braces', shortTitle: 'Thực hành ngay trên site', title: 'Thực hành GEO ngay trên site này', text: 'Tệp llms.txt, dữ liệu có cấu trúc Schema và nội dung trả lời trực diện đang vận hành thực tế tại đây.', href: '/cong-cu/kiem-tra-llms-txt/', label: 'Kiểm tra llms.txt', badgePos: 'tr' },
  { icon: 'layers', shortTitle: 'Một kế hoạch đồng bộ', title: 'Một kế hoạch cho nhiều phần việc', text: 'Nội dung, kỹ thuật Schema & Entity và theo dõi trích dẫn được nối liền khi bạn chọn gói trọn gói.', href: '/dich-vu-geo/goi-geo-tron-goi/', label: 'Xem cách phối hợp', badgePos: 'tl' },
  { icon: 'route', shortTitle: 'Phối hợp linh hoạt', title: 'Phạm vi phối hợp linh hoạt', text: 'Bắt đầu từ một đợt Audit, tối ưu từng hạng mục hoặc đồng hành theo giai đoạn phù hợp nguồn lực.', href: '/bang-gia-geo/', label: 'Xem cách tính chi phí', badgePos: 'tl' },
];
function renderReasons() {
  const orbitNodes = REASONS.map((item, i) => `
    <li class="gx-orbit-node is-n${i + 1} is-${item.badgePos}" style="--step-i:${i}">
      <a class="gx-orbit-card" href="#reason-card-${i + 1}" aria-describedby="reason-title-${i + 1}">
        <span class="gx-orbit-icon" aria-hidden="true">${pxGlyph(item.icon)}</span>
        <span class="gx-orbit-sparks" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="gx-orbit-step">Bước 0${i + 1}</span>
        <strong class="gx-orbit-title">${e(item.shortTitle)}</strong>
      </a>
    </li>`).join('');

  const detailCards = REASONS.map((item, i) => `
    <li class="gx-reason-card" id="reason-card-${i + 1}" style="--step-i:${i}">
      <span class="gx-reason-cutout" aria-hidden="true"></span>
      <span class="gx-reason-badge" aria-hidden="true"><span class="gx-reason-ring"></span>${pxGlyph(item.icon)}</span>
      <span class="gx-reason-step">Bước 0${i + 1}</span>
      <h3 id="reason-title-${i + 1}">${e(item.title)}</h3>
      <p>${e(item.text)}</p>
      <a href="${item.href}">${e(item.label)}</a>
    </li>`).join('');

  return `<section class="gp-section gx-reasons" aria-labelledby="home-reasons"><div class="gp-shell">
    <div class="gx-reasons-head">
      <span class="gx-reasons-eyebrow"><i aria-hidden="true"></i>Cách GEO PLUS làm việc</span>
      <h2 id="home-reasons">Vì sao chọn <em>GEO PLUS?</em></h2>
      <p class="gx-reasons-lead">Bạn cần biết mình đang thuê làm gì, nhận lại gì và sẽ kiểm tra thay đổi ra sao. Quy trình 6 cam kết dưới đây đi từ lúc khảo sát đến khi phối hợp triển khai.</p>
    </div>

    <div class="gx-reasons-orbit" aria-label="Sơ đồ 6 bước phối hợp với GEO PLUS">
      <span class="gx-orbit-torus" aria-hidden="true"></span>
      <span class="gx-orbit-orb is-a" aria-hidden="true"></span>
      <span class="gx-orbit-orb is-b" aria-hidden="true"></span>
      <svg class="gx-orbit-svg" viewBox="0 0 1120 490" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="gxOrbitStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0b57d0" stop-opacity=".42"/>
            <stop offset="50%" stop-color="#2ab5a0" stop-opacity=".62"/>
            <stop offset="100%" stop-color="#0b57d0" stop-opacity=".42"/>
          </linearGradient>
          <marker id="gxOrbitArrow" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#0b57d0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>
        <path id="gx-orbit-loop" class="gx-orbit-loop-guide" d="M 332 132 C 335 190, 412 204, 456 196 M 678 196 C 722 190, 742 238, 764 256 M 880 318 C 862 372, 818 398, 780 398 M 558 398 C 510 374, 494 432, 444 410 M 222 410 C 172 396, 146 354, 142 308 M 142 204 C 148 140, 178 96, 210 88" fill="none"/>
        <path class="gx-orbit-seg" d="M 326 134 C 330 186, 404 202, 454 195" fill="none" marker-end="url(#gxOrbitArrow)"/>
        <path class="gx-orbit-seg" d="M 678 195 C 720 190, 738 232, 762 254" fill="none" marker-end="url(#gxOrbitArrow)"/>
        <path class="gx-orbit-seg" d="M 884 314 C 866 372, 822 398, 780 398" fill="none" marker-end="url(#gxOrbitArrow)"/>
        <path class="gx-orbit-seg" d="M 556 398 C 510 374, 492 432, 444 409" fill="none" marker-end="url(#gxOrbitArrow)"/>
        <path class="gx-orbit-seg" d="M 222 410 C 172 396, 146 356, 142 308" fill="none" marker-end="url(#gxOrbitArrow)"/>
        <path class="gx-orbit-seg" d="M 142 206 C 148 140, 178 96, 210 88" fill="none" marker-end="url(#gxOrbitArrow)"/>
        <path id="gx-orbit-track" class="gx-orbit-track" d="M 326 134 C 360 190, 440 195, 566 195 C 710 195, 840 245, 884 314 C 865 375, 790 400, 670 398 C 530 396, 460 412, 330 410 C 195 408, 142 355, 142 256 C 142 155, 200 88, 320 92 C 350 93, 326 120, 326 134 Z" fill="none"/>
        <circle class="gx-orbit-pulse" data-orbit-route="gx-orbit-track" data-orbit-offset="0" r="5" cx="326" cy="134"/>
        <circle class="gx-orbit-pulse is-mint" data-orbit-route="gx-orbit-track" data-orbit-offset="0.5" r="5" cx="670" cy="398"/>
      </svg>
      <ol class="gx-orbit-list">${orbitNodes}</ol>
    </div>

    <div class="gx-reasons-detail-head">
      <span>Chi tiết từng bước</span>
    </div>
    <ol class="gx-reasons-grid">${detailCards}</ol>
  </div></section>`;
}

const HOME_TOOLS = [
  { icon: 'scan-search', title: 'Tự đánh giá website cho AI', text: 'Rà từng mục và nhận bộ câu hỏi để tự thử thương hiệu trên AI.', href: '/cong-cu/kiem-tra-ai-visibility/', sample: 'Nội dung rõ ràng · Thông tin nhất quán' },
  { icon: 'braces', title: 'Kiểm tra llms.txt / robots', text: 'Đọc quy tắc truy cập của bot và chuẩn bị bản đồ nội dung cho website.', href: '/cong-cu/kiem-tra-llms-txt/', sample: 'User-agent: GPTBot · Allow: /' },
  { icon: 'file-text', title: 'Tạo schema cho website', text: 'Điền thông tin để tạo mã mô tả doanh nghiệp, rồi gửi người quản trị rà soát.', href: '/cong-cu/tao-schema/', sample: 'Organization · Service · JSON-LD' },
];
function renderTools() {
  return `<section class="gp-section gx-home-tools" aria-labelledby="home-tools"><div class="gp-shell"><div class="gx-section-intro"><h2 id="home-tools">Muốn tự kiểm tra <em>trước?</em></h2><div><p>Thử các công cụ GEO miễn phí để rà soát bước đầu. Công cụ chạy trong trình duyệt, không gửi hay lưu thông tin bạn nhập. Kết quả tự đánh giá giúp bạn chuẩn bị câu hỏi khi trao đổi, không thay thế một đợt Audit đầy đủ.</p><a class="gp-text-link" href="/cong-cu/">Xem tất cả công cụ GEO</a></div></div><ul class="gx-tool-list">${HOME_TOOLS.map(t => `<li><a href="${t.href}"><div class="gx-tool-preview" aria-hidden="true">${pxGlyph(t.icon)}<span>${e(t.sample)}</span></div><h3>${e(t.title)}</h3><p>${e(t.text)}</p><span class="gx-tool-open">Mở công cụ <i aria-hidden="true">↗</i></span></a></li>`).join('')}</ul></div></section>`;
}

function renderLearn() {
  const picks = ARTICLES.filter((a) => LIVE_ROUTES.includes(a.href));
  if (!picks.length) return '';
  return `<section class="gp-section gx-learn" aria-labelledby="home-learn"><div class="gp-shell">
  <div class="gx-learn-head">
    <div class="gx-learn-heading">
      <span class="gx-learn-eyebrow"><i aria-hidden="true"></i>Thư viện Kiến thức GEO</span>
      <h2 id="home-learn">Muốn tự tìm hiểu <em>GEO trước?</em></h2>
      <p>Hướng dẫn thực tế dành cho lãnh đạo và đội ngũ marketing trước khi triển khai tối ưu thương hiệu trên AI.</p>
    </div>
    <a class="gp-text-link" href="/kien-thuc/">Xem tất cả bài Kiến thức GEO</a>
  </div>
  <ul class="gx-learn-grid" data-learn-grid>${picks.map((a, idx) => `<li data-learn-item="${idx}"><a class="gx-learn-card" href="${a.href}">
    <div class="gx-learn-media">
      <img src="${a.image}" alt="${e(a.imageAlt)}" width="1280" height="720" loading="lazy" decoding="async">
      <div class="gx-learn-chips" aria-hidden="true">
        <span class="gx-learn-cat">${e(a.category)}</span>
        <span class="gx-learn-time">${e(a.readTime)}</span>
      </div>
    </div>
    <div class="gx-learn-body">
      <span class="gx-learn-meta">${e(a.category)} · ${e(a.readTime)}</span>
      <h3>${e(a.title)}</h3>
      <p>${e(a.excerpt)}</p>
      <div class="gx-learn-foot">
        <span class="gx-learn-author">${e(a.author)}</span>
        <span class="gx-learn-cta" aria-hidden="true">Đọc bài <i>↗</i></span>
      </div>
    </div>
  </a></li>`).join('')}</ul>
  <nav class="gx-learn-pager" aria-label="Phân trang bài viết Kiến thức GEO" data-learn-pager hidden>
    <span class="gx-learn-status" data-learn-status></span>
    <div class="gx-pager-btns">
      <button type="button" class="gx-pager-btn is-prev" data-learn-prev aria-label="Trang trước"><span aria-hidden="true">←</span> Trước</button>
      <div class="gx-pager-pages" data-learn-pages></div>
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

function renderFoundation() {
  const frames = FOUNDATION_STEPS.map((st, i) => `
    <div class="gx-log-frame${i === 0 ? ' is-active' : ''}" data-log-frame="${i}">
      <div class="gx-lf-group">
        <span class="gx-lf-label is-before">${e(st.beforeLabel)}</span>
        <div class="gx-lf-pills is-before">${st.beforeTags.map((t) => `<span>${e(t)}</span>`).join('')}</div>
      </div>
      <div class="gx-lf-bridge"><span>${e(st.bridge)}</span></div>
      <div class="gx-lf-group">
        <span class="gx-lf-label is-after">${e(st.afterLabel)}</span>
        <div class="gx-lf-card">
          <strong class="gx-lf-title"><i></i>${e(st.afterTitle)}</strong>
          <div class="gx-lf-badges">${st.afterBadges.map((b) => `<span>${e(b)}</span>`).join('')}</div>
        </div>
      </div>
    </div>`).join('');

  const steps = FOUNDATION_STEPS.map((st, i) => `
    <li class="gx-log-step${i === 0 ? ' is-active' : ''}" data-log-step="${i}">
      <span class="gx-log-num" aria-hidden="true">${st.num}</span>
      <h3>${e(st.title)}</h3>
      <p>${e(st.text)}</p>
      <div class="gx-log-tags">${st.tags.map((t) => `<span>${e(t)}</span>`).join('')}</div>
    </li>`).join('');

  return `<section class="gp-section gx-brand-foundation" id="goc-nhin" aria-labelledby="brand-foundation"><div class="gp-shell">
    <div class="gx-found-head">
      <div class="gx-foundation-intro">
        <h2 id="brand-foundation">GEO hoạt động <em>như thế nào?</em></h2>
        <p>GEO cải thiện nội dung, thông tin doanh nghiệp và nguồn bên ngoài để AI có cơ sở hiểu đúng thương hiệu. Việc triển khai bám theo câu hỏi khách hàng khi tìm hiểu, so sánh và lựa chọn. Tìm hiểu khái niệm <a href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO (Generative Engine Optimization)</a>.</p>
      </div>
      <div class="gx-ask-chip"><span>Ví dụ khách hỏi AI</span>“Phần mềm kế toán nào hợp công ty 20 nhân viên, có xuất hóa đơn điện tử?”</div>
    </div>
    <div class="gx-log-track" data-active="0">
      <div class="gx-log-stage">
        <div class="gx-log-visual">
          <div class="gx-log-panel">
            <div class="gx-log-bar">
              <span class="gx-log-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="gx-log-bar-title" data-log-title>${e(FOUNDATION_STEPS[0].tab)}</span>
              <div class="gx-log-tabs" role="group" aria-label="Chuyển bước minh họa">${FOUNDATION_STEPS.map((st, i) => `<button type="button" data-log-btn="${i}" data-label="${e(st.tab)}" aria-pressed="${i === 0}">${st.num}</button>`).join('')}</div>
            </div>
            <div class="gx-log-progress" aria-hidden="true"><i data-log-progress></i></div>
            <div class="gx-log-viewport">${frames}</div>
          </div>
        </div>
        <div class="gx-log-right">
          <div class="gx-log-rail" aria-hidden="true">
            <span>Cuộn để xem 3 bước</span>
            <div class="gx-log-rail-dots">${FOUNDATION_STEPS.map((_, i) => `<i${i === 0 ? ' class="is-active"' : ''} data-log-dot="${i}"></i>`).join('')}</div>
          </div>
          <ol class="gx-log-steps">${steps}</ol>
        </div>
      </div>
    </div>
  </div><div class="gp-shell">${renderJourney()}</div></section>`;
}

export function renderHomePage() {
  const content = `<div class="tp gp gx gp-home">
${renderHomeHero()}
<section class="gp-section gx-problems" aria-labelledby="home-situations"><div class="gp-shell"><div class="gx-heading"><h2 id="home-situations"><span class="h-line">Doanh nghiệp bạn có đang gặp</span> <span class="h-line"><em>những vấn đề này?</em></span></h2><p>Ba tình huống doanh nghiệp hay gặp khi bắt đầu để ý đến cách AI nói về mình.</p></div><div class="gx-use-grid"><article class="gx-use-card"><span class="gx-use-icon">${pxGlyph('file-text')}</span><h3>Website đẹp, bài nhiều, mà khách không tìm thấy</h3><p>Bài đăng đều nhưng có thể vẫn thiếu câu trả lời khách cần để chọn sản phẩm, dịch vụ.</p><a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Xem dịch vụ Tối ưu nội dung cho AI</a></article><article class="gx-use-card"><span class="gx-use-icon">${pxGlyph('badge-check')}</span><h3>AI nói sai về công ty bạn</h3><p>Sai lĩnh vực, sai địa chỉ, nhầm công ty trùng tên, thường do thông tin mỗi nơi ghi một kiểu.</p><a href="/dich-vu-geo/schema-entity/">Xem dịch vụ Schema &amp; Entity</a></article><article class="gx-use-card"><span class="gx-use-icon">${pxGlyph('scan-search')}</span><h3>Muốn làm nhưng không biết bắt đầu từ đâu</h3><p>Kiểm tra hiện trạng trước giúp bạn không tốn tiền vào việc chưa cần.</p><a href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra thương hiệu trên AI</a></article></div></div></section>
${renderHomeAiScan()}
${renderFoundation()}
${renderServices()}
${renderReasons()}
${renderHomeIndustries()}
${renderProcess()}
${renderReport()}
${renderTools()}
${renderLearn()}
<div class="px px-embed">${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(homeFaqs, { title: 'Doanh nghiệp hay hỏi gì về GEO?', lead: 'Những câu được hỏi nhiều nhất trước khi bắt đầu.' }) })}${pxCta({ eyebrow: 'Cùng GEO PLUS', title: 'Xem AI đang nói gì <em>về doanh nghiệp bạn</em>', text: 'Gửi địa chỉ website. GEO PLUS trao đổi với bạn về hiện trạng và việc nên làm đầu tiên.', actions: [{ label: 'Trao đổi ngay', href: '/lien-he/' }, { label: 'Bắt đầu bằng kiểm tra', href: '/dich-vu-geo/audit-ai-visibility/' }] })}</div></div>`;
  return renderLayout({ title: 'GEO PLUS | Xây vị thế thương hiệu trong kỷ nguyên AI', description: 'GEO PLUS giúp doanh nghiệp được ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và nhắc đến khi khách hàng hỏi về sản phẩm, dịch vụ.', canonicalPath: '/', breadcrumbs: [{ label: 'Trang chủ', href: '/' }], head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css"><link rel="stylesheet" href="/assets/home-hero.css"><link rel="stylesheet" href="/assets/home-sections.css"><link rel="stylesheet" href="/assets/home-ai-scan.css">', scripts: '<script src="/assets/vendor/gsap.min.js" defer></script><script src="/assets/geo-motion.js" defer></script><script src="/assets/home-hero.js" defer></script><script src="/assets/geo-journey.js" defer></script><script src="/assets/home-industries.js" defer></script><script src="/assets/home-ai-scan.js" defer></script>', content, schemas: [buildOrganizationSchema(), buildFaqSchema(homeFaqs), { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE.brandName, url: absoluteUrl('/'), inLanguage: 'vi-VN' }] });
}
