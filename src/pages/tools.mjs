import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxHero, pxVisual, pxAnswer, pxHead, pxSection, pxCards, pxSteps, pxFaq, pxCta } from '../components/px.mjs';

const TOOLS_LIST = [
  { href: '/cong-cu/kiem-tra-ai-visibility/', icon: 'search', title: 'Tự đánh giá website cho AI', desc: 'Tự chấm mức sẵn sàng của website và nhận bộ câu hỏi để thử trên ChatGPT, Perplexity, Gemini.' },
  { href: '/cong-cu/kiem-tra-llms-txt/', icon: 'bot', title: 'Kiểm tra llms.txt & robots.txt', desc: 'Xem bot AI nào đang bị chặn trong robots.txt và tạo nhanh tệp /llms.txt chuẩn Markdown.' },
  { href: '/cong-cu/tao-schema/', icon: 'code', title: 'Tạo schema JSON-LD', desc: 'Tạo mã mô tả doanh nghiệp và dịch vụ để người quản trị rà soát, cài vào website.' },
];

const TOOL_NAV = TOOLS_LIST.map((t) => ({ label: t.title, href: t.href }));
const PRIVACY = 'Công cụ chạy hoàn toàn trong trình duyệt của bạn, không gửi hay lưu dữ liệu nhập vào.';

const TOOL_CTA = pxCta({
  eyebrow: 'Cần kiểm tra sâu hơn?',
  title: 'Để đội ngũ <em>audit đầy đủ</em> cho website của bạn',
  text: 'Công cụ miễn phí giúp rà soát bước đầu. Audit AI Visibility đo trên bộ câu hỏi thật, so sánh với đối thủ và đưa ra lộ trình ưu tiên.',
  actions: [
    { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
    { label: 'Bảng giá Audit', href: '/bang-gia-geo/audit-ai-visibility/' },
  ],
});

function otherTools(current) {
  return pxSection({
    tone: 'soft',
    inner: `${pxHead({ eyebrow: 'Công cụ khác', title: 'Thử thêm công cụ miễn phí' })}
    ${pxCards(TOOLS_LIST.filter((t) => t.href !== current).map((t) => ({ icon: t.icon, title: t.title, text: t.desc, href: t.href, more: `Mở ${t.title}` })), { cols: 2 })}`,
  });
}

function toolLayout({ title, description, path, label, content, faqs, toolName }) {
  return renderLayout({
    title,
    description,
    canonicalPath: path,
    activePath: '/cong-cu/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Công cụ miễn phí', href: '/cong-cu/' },
      { label, href: path },
    ],
    scripts: '<script src="/assets/geo-tools.js" defer></script>',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: toolName,
        url: absoluteUrl(path),
        description,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Trình duyệt web',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'VND' },
        provider: { '@type': 'Organization', name: SITE.brandName, url: absoluteUrl('/') },
      },
      buildFaqSchema(faqs),
    ],
    content,
  });
}

export function renderToolsHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'cong-cu');

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Công cụ miễn phí',
      title: 'Công cụ <em>kiểm tra GEO</em> miễn phí',
      lead: `${group.description} ${PRIVACY}`,
      actions: [
        { label: 'Kiểm tra miễn phí', href: '/cong-cu/kiem-tra-ai-visibility/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('crawl'),
      nav: TOOL_NAV,
    })}

    ${pxAnswer({
      question: 'Nên dùng công cụ nào trước?',
      answer: 'Bắt đầu với <b>Tự đánh giá website cho AI</b> để biết website đang thiếu nền tảng nào và lấy bộ câu hỏi thử trên AI. Nếu bot AI có thể đang bị chặn, dùng <b>Kiểm tra llms.txt & robots.txt</b>. Nếu website chưa có dữ liệu có cấu trúc, dùng <b>Tạo schema JSON-LD</b> để có mã mẫu.',
      facts: [['Số công cụ', '3 công cụ'], ['Chi phí', 'Miễn phí, không cần đăng ký'], ['Dữ liệu', 'Không gửi ra ngoài trình duyệt']],
    })}

    ${pxSection({
      id: 'cong-cu',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Bộ công cụ', title: '3 công cụ <em>tự kiểm tra</em>' })}
      ${pxCards(TOOLS_LIST.map((t) => ({ icon: t.icon, title: t.title, text: t.desc, href: t.href, more: `Mở ${t.title}` })), { cols: 3 })}`,
    })}

    ${TOOL_CTA}
  </div>`;

  return renderLayout({
    title: `Công cụ GEO miễn phí | ${SITE.brandName}`,
    description: group.description,
    canonicalPath: group.href,
    activePath: group.href,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: group.label, href: group.href },
    ],
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: group.label,
        url: absoluteUrl(group.href),
        description: group.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: TOOLS_LIST.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: absoluteUrl(t.href) })),
        },
      },
    ],
    content,
  });
}

export function renderVisibilityToolPage() {
  const faqs = [
    { question: 'Điểm sẵn sàng có phải là mức độ AI nhắc tên thương hiệu không?', answer: 'Không. Điểm chỉ phản ánh số tiêu chí nền tảng mà bạn tự đánh dấu là đã có. Để biết AI có thật sự nhắc tên thương hiệu hay không, hãy chạy bộ câu hỏi gợi ý trên từng nền tảng hoặc làm Audit AI Visibility.' },
    { question: 'Nên chạy bộ câu hỏi như thế nào cho khách quan?', answer: 'Dùng cửa sổ trò chuyện mới hoặc chế độ ẩn danh, chạy mỗi câu vài lần trên từng nền tảng, ghi lại thương hiệu nào được nhắc và có dẫn link không. Giữ nguyên bộ câu hỏi khi kiểm tra lại sau này.' },
    { question: 'Công cụ có lưu tên thương hiệu tôi nhập không?', answer: 'Không. Mọi tính toán diễn ra trong trình duyệt, dữ liệu không được gửi đến máy chủ nào.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Công cụ · AI Visibility',
      title: 'Tự đánh giá <em>website cho AI</em>',
      lead: 'Đánh dấu thông tin bạn đã xác nhận về website để nhận điểm tự đánh giá và câu hỏi gợi ý. Công cụ không truy cập website hoặc tự hỏi ChatGPT, Perplexity, Gemini; bạn cần thử các câu hỏi đó riêng.',
      actions: [{ label: 'Bắt đầu kiểm tra', href: '#tool-visibility' }],
      chips: ['Miễn phí', 'Không cần đăng ký', 'Không lưu dữ liệu'],
      nav: TOOL_NAV.filter((n) => n.href !== '/cong-cu/kiem-tra-ai-visibility/'),
    })}

    ${pxSection({
      inner: `<div class="pxtool" id="tool-visibility">
        <div class="pxtool-panel">
          <p class="pxtool-step">Bước 1</p>
          <h2>Thông tin website và checklist</h2>
          <div class="tool-field">
            <label for="vis-brand">Tên thương hiệu</label>
            <input id="vis-brand" type="text" value="Doanh nghiệp của bạn" placeholder="Ví dụ: tên thương hiệu của bạn">
          </div>
          <div class="tool-field">
            <label for="vis-industry">Lĩnh vực</label>
            <select id="vis-industry">
              <option value="Thương mại điện tử">Thương mại điện tử</option>
              <option value="B2B và phần mềm SaaS">B2B và phần mềm SaaS</option>
              <option value="Du lịch – khách sạn">Du lịch – khách sạn</option>
              <option value="Giáo dục · Y tế">Giáo dục · Y tế</option>
              <option value="Bất động sản · Tài chính">Bất động sản · Tài chính</option>
            </select>
          </div>
          <div class="tool-checks">
            <label><input type="checkbox" class="vis-check" checked> Người quản trị xác nhận công cụ tìm kiếm đọc được nội dung chính</label>
            <label><input type="checkbox" class="vis-check" checked> Cho phép GPTBot, PerplexityBot trong <code>robots.txt</code></label>
            <label><input type="checkbox" class="vis-check"> Đã có tệp <code>/llms.txt</code> ở thư mục gốc</label>
            <label><input type="checkbox" class="vis-check"> Đã nhờ người quản trị kiểm tra phần mô tả doanh nghiệp, dịch vụ và hỏi đáp cho máy đọc</label>
            <label><input type="checkbox" class="vis-check"> Trang quan trọng trả lời rõ câu khách hàng thường hỏi</label>
          </div>
        </div>
        <div class="pxtool-panel pxtool-panel--out">
          <div class="pxtool-score"><p class="pxtool-step">Kết quả đánh giá nhanh</p><strong id="vis-score">40%</strong></div>
          <div class="tool-meter" aria-hidden="true"><span id="vis-meter" style="width:40%"></span></div>
          <p id="vis-status" class="pxtool-status">Bạn đã tự xác nhận một phần tiêu chí. Điểm này không đo AI có nhắc thương hiệu hay không.</p>
          <h3>Bộ câu hỏi thử trên AI</h3>
          <ol id="vis-prompts" class="tool-prompt-list"></ol>
          <button type="button" class="pxb pxb--ghost" id="vis-copy">Sao chép bộ câu hỏi</button>
        </div>
      </div>
      <p class="px-byline">${PRIVACY}</p>`,
    })}

    ${pxSection({
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Cách dùng kết quả', title: 'Từ điểm số đến <em>việc cần làm</em>' })}
      ${pxSteps([
        { title: 'Đánh dấu trung thực', text: 'Chỉ đánh dấu tiêu chí đã xác minh. Nếu chưa rõ phần kỹ thuật, hỏi người quản trị trước khi chọn.' },
        { title: 'Chạy bộ câu hỏi', text: 'Thử từng câu trên ChatGPT, Perplexity, Gemini và ghi lại thương hiệu được nhắc.' },
        { title: 'So với đối thủ', text: 'Xem đối thủ nào được nhắc nhiều và trang nào của họ được dẫn link.' },
        { title: 'Ưu tiên sửa', text: 'Bắt đầu từ tiêu chí còn thiếu ảnh hưởng nhiều trang nhất.' },
      ])}`,
    })}

    ${pxSection({ id: 'cau-hoi', inner: pxFaq(faqs) })}
    ${otherTools('/cong-cu/kiem-tra-ai-visibility/')}
    ${TOOL_CTA}
  </div>`;

  return toolLayout({
    title: `Tự đánh giá website cho AI | ${SITE.brandName}`,
    description: 'Tự đánh dấu các tiêu chí website và nhận câu hỏi gợi ý để thử trên AI. Công cụ không quét website hoặc tự đo mức độ thương hiệu được nhắc tên.',
    path: '/cong-cu/kiem-tra-ai-visibility/',
    label: 'Tự đánh giá website cho AI',
    toolName: 'Công cụ kiểm tra AI Visibility',
    faqs,
    content,
  });
}

export function renderLlmsToolPage() {
  const sampleRobots = `User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ClaudeBot\nDisallow: /`;
  const faqs = [
    { question: 'Công cụ kiểm tra robots.txt có đọc trực tiếp website của tôi không?', answer: 'Không. Bạn dán nội dung robots.txt vào ô kiểm tra, công cụ phân tích ngay trong trình duyệt. Lưu ý tường lửa hoặc CDN vẫn có thể chặn bot dù robots.txt cho phép; phần này cần kiểm tra trên máy chủ.' },
    { question: 'llms.txt nên đặt ở đâu?', answer: 'Đặt ở thư mục gốc của website, truy cập được tại địa chỉ dạng tenmien.vn/llms.txt, định dạng Markdown, liệt kê các trang quan trọng kèm mô tả một dòng.' },
    { question: 'Có llms.txt thì AI chắc chắn sẽ trích dẫn website không?', answer: 'Không. llms.txt chưa phải tiêu chuẩn mà mọi nền tảng cam kết sử dụng. Đây là bản tóm tắt giúp AI hiểu website nhanh hơn, cần đi cùng nội dung tốt và khả năng truy cập của bot.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Công cụ · llms.txt & robots.txt',
      title: 'Kiểm tra <em>robots.txt</em> và tạo llms.txt',
      lead: 'Dán nội dung robots.txt để xem bot AI phổ biến được phép hay bị chặn, hoặc tạo nhanh tệp /llms.txt cho website.',
      actions: [{ label: 'Bắt đầu kiểm tra', href: '#cong-cu-robots' }],
      chips: ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot'],
      nav: TOOL_NAV.filter((n) => n.href !== '/cong-cu/kiem-tra-llms-txt/'),
    })}

    ${pxSection({
      id: 'cong-cu-robots',
      inner: `<div class="pxtool">
        <div class="pxtool-panel">
          <p class="pxtool-step">Công cụ 1</p>
          <h2>Kiểm tra bot AI trong robots.txt</h2>
          <div class="tool-field">
            <label for="robots-input">Dán nội dung tệp robots.txt của bạn</label>
            <textarea id="robots-input" rows="8">${escapeHtml(sampleRobots)}</textarea>
          </div>
          <div class="px-actions">
            <button type="button" class="pxb pxb--pri" id="robots-check">Kiểm tra ngay</button>
            <button type="button" class="pxb pxb--ghost" id="robots-sample">Dùng mẫu</button>
          </div>
          <ul id="robots-result" class="tool-bot-list"></ul>
        </div>
        <div class="pxtool-panel">
          <p class="pxtool-step">Công cụ 2</p>
          <h2>Tạo nhanh tệp /llms.txt</h2>
          <div class="tool-field">
            <label for="llms-name">Tên thương hiệu</label>
            <input id="llms-name" type="text" value="${escapeHtml(SITE.brandName)}">
          </div>
          <div class="tool-field">
            <label for="llms-desc">Mô tả 1 câu</label>
            <input id="llms-desc" type="text" value="Dịch vụ tối ưu cho công cụ tìm kiếm AI (GEO) cho doanh nghiệp.">
          </div>
          <div class="tool-field">
            <label for="llms-url">URL trang chủ</label>
            <input id="llms-url" type="url" value="https://example.vn/">
          </div>
          <pre class="tool-code" id="llms-output"></pre>
          <button type="button" class="pxb pxb--ghost" id="llms-copy">Sao chép nội dung llms.txt</button>
        </div>
      </div>
      <p class="px-byline">${PRIVACY} Xem thêm bài <a href="/kien-thuc/huong-dan/llms-txt-la-gi/">llms.txt là gì</a>.</p>`,
    })}

    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(faqs) })}
    ${otherTools('/cong-cu/kiem-tra-llms-txt/')}
    ${TOOL_CTA}
  </div>`;

  return toolLayout({
    title: `Kiểm tra llms.txt & robots.txt miễn phí | ${SITE.brandName}`,
    description: 'Dán nội dung robots.txt để xem hướng dẫn truy cập cho công cụ tự động, hoặc chuẩn bị tệp llms.txt mẫu. Công cụ không quét website trực tiếp.',
    path: '/cong-cu/kiem-tra-llms-txt/',
    label: 'Kiểm tra llms.txt / robots',
    toolName: 'Công cụ kiểm tra robots.txt và tạo llms.txt',
    faqs,
    content,
  });
}

export function renderSchemaToolPage() {
  const faqs = [
    { question: 'Mã JSON-LD tạo ra dán vào đâu?', answer: 'Dán vào thẻ head của trang chủ (Organization) và trang dịch vụ tương ứng (Service), bên trong thẻ script type="application/ld+json". Sau đó kiểm tra lại bằng Schema Markup Validator hoặc Rich Results Test.' },
    { question: 'Có cần sửa mã sau khi tạo không?', answer: 'Nên rà lại: thay URL, email bằng thông tin thật của doanh nghiệp, bổ sung sameAs cho hồ sơ chính thức đang hoạt động. Không khai báo đánh giá hay thông tin không hiển thị trên trang.' },
    { question: 'Công cụ có thay thế dịch vụ Tối ưu kỹ thuật GEO không?', answer: 'Không. Công cụ tạo mẫu cơ bản cho hai loại schema. Dịch vụ Tối ưu kỹ thuật GEO thiết kế đồ thị liên kết toàn website, đồng bộ thông tin bên ngoài và kiểm tra lỗi.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Công cụ · Schema JSON-LD',
      title: 'Tạo <em>schema JSON-LD</em> cho doanh nghiệp',
      lead: 'Điền thông tin để tạo mẫu mã mô tả doanh nghiệp và dịch vụ (schema JSON-LD). Bạn có thể gửi mẫu cho người quản trị kiểm tra và cài đặt; công cụ không tự sửa website.',
      actions: [{ label: 'Bắt đầu tạo mã', href: '#cong-cu-schema' }],
      chips: ['Organization', 'Service', 'JSON-LD'],
      nav: TOOL_NAV.filter((n) => n.href !== '/cong-cu/tao-schema/'),
    })}

    ${pxSection({
      id: 'cong-cu-schema',
      inner: `<div class="pxtool">
        <div class="pxtool-panel">
          <p class="pxtool-step">Bước 1</p>
          <h2>Thông tin doanh nghiệp</h2>
          <div class="tool-field">
            <label for="sc-name">Tên doanh nghiệp / thương hiệu</label>
            <input id="sc-name" type="text" value="${escapeHtml(SITE.brandName)}">
          </div>
          <div class="tool-field">
            <label for="sc-url">Địa chỉ website</label>
            <input id="sc-url" type="url" value="https://example.vn/">
          </div>
          <div class="tool-field">
            <label for="sc-service">Tên dịch vụ chính</label>
            <input id="sc-service" type="text" value="Dịch vụ Audit AI Visibility">
          </div>
          <div class="tool-field">
            <label for="sc-desc">Mô tả ngắn dịch vụ</label>
            <textarea id="sc-desc" rows="3">Đo lường hiện diện thương hiệu trên ChatGPT, Perplexity, Google AI Overviews và Gemini.</textarea>
          </div>
          <div class="tool-field">
            <label for="sc-email">Email liên hệ</label>
            <input id="sc-email" type="email" value="hello@example.vn">
          </div>
        </div>
        <div class="pxtool-panel pxtool-panel--code">
          <p class="pxtool-step">Bước 2</p>
          <h2>Mã JSON-LD được tạo</h2>
          <pre class="tool-code" id="sc-output"></pre>
          <button type="button" class="pxb pxb--pri" id="sc-copy">Sao chép mã JSON-LD</button>
        </div>
      </div>
      <p class="px-byline">${PRIVACY} Cần chuẩn hóa thông tin trên nhiều trang? Xem <a href="/dich-vu-geo/schema-entity/">dịch vụ Schema &amp; Entity</a>.</p>`,
    })}

    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(faqs) })}
    ${otherTools('/cong-cu/tao-schema/')}
    ${TOOL_CTA}
  </div>`;

  return toolLayout({
    title: `Trình tạo Schema JSON-LD miễn phí | ${SITE.brandName}`,
    description: 'Tạo nhanh Schema Organization và Service chuẩn JSON-LD giúp AI Search mô tả doanh nghiệp theo mẫu để người quản trị kiểm tra.',
    path: '/cong-cu/tao-schema/',
    label: 'Trình tạo schema',
    toolName: 'Trình tạo schema JSON-LD',
    faqs,
    content,
  });
}
