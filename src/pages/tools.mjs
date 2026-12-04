import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl } from '../components/layout.mjs';

const TOOLS_LIST = [
  {
    href: '/cong-cu/kiem-tra-ai-visibility/',
    badge: 'Công cụ 01',
    title: 'Kiểm tra AI Visibility',
    desc: 'Sinh bộ prompt kiểm thử theo ngành và tự chấm điểm mức độ sẵn sàng hiển thị AI Search.',
  },
  {
    href: '/cong-cu/kiem-tra-llms-txt/',
    badge: 'Công cụ 02',
    title: 'Kiểm tra llms.txt / robots',
    desc: 'Kiểm tra nhanh quy tắc robots.txt cho AI crawler và tạo mẫu /llms.txt chuẩn Markdown.',
  },
  {
    href: '/cong-cu/tao-schema/',
    badge: 'Công cụ 03',
    title: 'Trình tạo Schema JSON-LD',
    desc: 'Tạo mã Schema Organization & Service hợp lệ để gắn trực tiếp vào thẻ head website.',
  },
];

function toolAuditCta() {
  return `
    <div class="cta-banner" style="margin-top:28px" data-reveal>
      <div class="cta-banner__content">
        <h2>Muốn đo lường chính xác hơn với dữ liệu đối thủ?</h2>
        <p>Công cụ miễn phí giúp rà soát nhanh bước đầu. Hãy để đội ngũ chuyên gia kiểm toán toàn diện cho website của bạn.</p>
      </div>
      <div class="btn-group">
        <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Nhờ chuyên gia audit đầy đủ</a>
        <a class="btn btn--outline" href="/bang-gia-geo/audit-ai-visibility/">Xem bảng giá audit</a>
      </div>
    </div>
  `;
}

export function renderToolsHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'cong-cu');

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">NHÓM 6 · CÔNG CỤ MIỄN PHÍ</p>
          <h1 id="h1">Bộ công cụ kiểm tra<br><span>chuẩn GEO miễn phí.</span></h1>
        </div>
        <div>
          <p>${escapeHtml(group.description)} Chạy trực tiếp trên trình duyệt, không lưu dữ liệu cá nhân.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/cong-cu/kiem-tra-ai-visibility/">Kiểm tra AI Visibility</a>
            <a class="gp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Xem Audit chuyên sâu</a>
          </div>
        </div>
      </div>
      <nav class="gp-shell gp-service-index" aria-label="3 công cụ miễn phí">
        ${TOOLS_LIST.map((t) => `<a href="${escapeHtml(t.href)}">${escapeHtml(t.title)}</a>`).join('')}
      </nav>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-3">
          ${TOOLS_LIST.map(
            (t, idx) => `
            <article class="card" data-reveal data-delay="${idx * 65}">
              <div>
                <span class="card__tag">${escapeHtml(t.badge)}</span>
                <h2 style="margin-top:10px;font-size:1.25rem"><a href="${escapeHtml(t.href)}">${escapeHtml(t.title)}</a></h2>
                <p class="card__desc">${escapeHtml(t.desc)}</p>
              </div>
              <a class="btn btn--primary btn--sm" href="${escapeHtml(t.href)}">Mở công cụ →</a>
            </article>
          `
          ).join('')}
        </div>
        ${toolAuditCta()}
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `${group.label} | Kiểm tra AI Visibility, llms.txt & Schema - ${SITE.brandName}`,
    description: group.description,
    canonicalPath: group.href,
    activePath: group.href,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: group.label, href: group.href },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: group.label,
        url: absoluteUrl(group.href),
        description: group.description,
      },
    ],
    content,
  });
}

export function renderVisibilityToolPage() {
  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CÔNG CỤ 01 · AI VISIBILITY</p>
          <h1 id="h1">Kiểm tra mức độ sẵn sàng<br><span>AI Visibility của website.</span></h1>
        </div>
        <div>
          <p>Nhập tên thương hiệu, chọn lĩnh vực và đánh dấu các tiêu chí kỹ thuật hiện có để nhận ngay điểm sẵn sàng và bộ câu hỏi tự kiểm tra trên ChatGPT, Perplexity, Gemini.</p>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-2 tool-grid" id="tool-visibility">
          <div class="card">
            <h2 style="font-size:1.25rem">1. Thông tin website &amp; Checklist</h2>
            <div class="tool-field">
              <label for="vis-brand">Tên thương hiệu</label>
              <input id="vis-brand" type="text" value="Doanh nghiệp của bạn" placeholder="Ví dụ: Zafago">
            </div>
            <div class="tool-field">
              <label for="vis-industry">Lĩnh vực</label>
              <select id="vis-industry">
                <option value="Thương mại điện tử">Thương mại điện tử</option>
                <option value="B2B / SaaS">B2B / SaaS</option>
                <option value="Du lịch – khách sạn">Du lịch – khách sạn</option>
                <option value="Giáo dục · Y tế">Giáo dục · Y tế</option>
                <option value="Bất động sản · Tài chính">Bất động sản · Tài chính</option>
              </select>
            </div>
            <div class="tool-checks">
              <label><input type="checkbox" class="vis-check" checked> Website có nội dung HTML đọc được không cần JS nặng</label>
              <label><input type="checkbox" class="vis-check" checked> Cho phép GPTBot, PerplexityBot trong <code>robots.txt</code></label>
              <label><input type="checkbox" class="vis-check"> Đã có tệp <code>/llms.txt</code> ở thư mục gốc</label>
              <label><input type="checkbox" class="vis-check"> Đã gắn Schema Organization, Service &amp; FAQPage</label>
              <label><input type="checkbox" class="vis-check"> Trang chính có đoạn trả lời trực diện 40–60 từ</label>
            </div>
          </div>

          <div class="card is-featured">
            <div>
              <div class="card__top-row">
                <span class="card__tag">Kết quả đánh giá nhanh</span>
                <strong id="vis-score" style="font-size:1.5rem;color:var(--blue-brand)">40%</strong>
              </div>
              <div class="tool-meter" aria-hidden="true"><span id="vis-meter" style="width:40%"></span></div>
              <p id="vis-status" class="card__desc" style="margin-top:8px">Website mới đáp ứng một phần nền tảng cơ bản; nên bổ sung llms.txt và Schema.</p>
              <h3 style="margin-top:16px">Bộ câu hỏi thử trên AI Search</h3>
              <ol id="vis-prompts" class="tool-prompt-list"></ol>
            </div>
            <button type="button" class="btn btn--outline btn--sm" id="vis-copy">Sao chép bộ câu hỏi</button>
          </div>
        </div>

        ${toolAuditCta()}
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Công cụ kiểm tra AI Visibility miễn phí | ${SITE.brandName}`,
    description: 'Tự đánh giá độ sẵn sàng AI Visibility và tạo bộ câu hỏi kiểm tra thương hiệu trên ChatGPT, Perplexity, AI Overviews.',
    canonicalPath: '/cong-cu/kiem-tra-ai-visibility/',
    activePath: '/cong-cu/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Công cụ miễn phí', href: '/cong-cu/' },
      { label: 'Kiểm tra AI Visibility', href: '/cong-cu/kiem-tra-ai-visibility/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    scripts: '<script src="/assets/geo-tools.js" defer></script>',
    content,
  });
}

export function renderLlmsToolPage() {
  const sampleRobots = `User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ClaudeBot\nDisallow: /`;

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CÔNG CỤ 02 · LLMS.TXT &amp; ROBOTS</p>
          <h1 id="h1">Kiểm tra robots.txt<br><span>&amp; tạo tệp llms.txt chuẩn.</span></h1>
        </div>
        <div>
          <p>Dán nội dung <code>robots.txt</code> để kiểm tra trạng thái truy cập của các AI crawler phổ biến, hoặc tạo nhanh tệp <code>/llms.txt</code> cho website.</p>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-2 tool-grid">
          <div class="card">
            <h2 style="font-size:1.25rem">Kiểm tra quy tắc AI Bot trong robots.txt</h2>
            <div class="tool-field">
              <label for="robots-input">Dán nội dung tệp robots.txt của bạn</label>
              <textarea id="robots-input" rows="7">${escapeHtml(sampleRobots)}</textarea>
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn--primary btn--sm" id="robots-check">Kiểm tra ngay</button>
              <button type="button" class="btn btn--outline btn--sm" id="robots-sample">Nạp mẫu chuẩn</button>
            </div>
            <ul id="robots-result" class="tool-bot-list"></ul>
          </div>

          <div class="card">
            <h2 style="font-size:1.25rem">Tạo nhanh tệp /llms.txt</h2>
            <div class="tool-field">
              <label for="llms-name">Tên thương hiệu</label>
              <input id="llms-name" type="text" value="GEO PLUS">
            </div>
            <div class="tool-field">
              <label for="llms-desc">Mô tả 1 câu</label>
              <input id="llms-desc" type="text" value="Dịch vụ tối ưu hóa công cụ tạo sinh (GEO) cho doanh nghiệp.">
            </div>
            <div class="tool-field">
              <label for="llms-url">URL trang chủ</label>
              <input id="llms-url" type="url" value="https://example.vn/">
            </div>
            <pre class="tool-code" id="llms-output"></pre>
            <button type="button" class="btn btn--outline btn--sm" id="llms-copy">Sao chép nội dung llms.txt</button>
          </div>
        </div>

        ${toolAuditCta()}
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Kiểm tra llms.txt & robots.txt miễn phí | ${SITE.brandName}`,
    description: 'Kiểm tra quyền truy cập của GPTBot, PerplexityBot, ClaudeBot trong robots.txt và tạo nhanh tệp llms.txt chuẩn Markdown.',
    canonicalPath: '/cong-cu/kiem-tra-llms-txt/',
    activePath: '/cong-cu/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Công cụ miễn phí', href: '/cong-cu/' },
      { label: 'Kiểm tra llms.txt / robots', href: '/cong-cu/kiem-tra-llms-txt/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    scripts: '<script src="/assets/geo-tools.js" defer></script>',
    content,
  });
}

export function renderSchemaToolPage() {
  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CÔNG CỤ 03 · SCHEMA JSON-LD</p>
          <h1 id="h1">Trình tạo Schema<br><span>Organization &amp; Service.</span></h1>
        </div>
        <div>
          <p>Điền thông tin doanh nghiệp và dịch vụ cốt lõi để tạo đoạn mã JSON-LD sạch, sẵn sàng dán vào thẻ <code>&lt;head&gt;</code> của website.</p>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-2 tool-grid">
          <div class="card">
            <h2 style="font-size:1.25rem">Thông tin khai báo thực thể</h2>
            <div class="tool-field">
              <label for="sc-name">Tên doanh nghiệp / thương hiệu</label>
              <input id="sc-name" type="text" value="GEO PLUS">
            </div>
            <div class="tool-field">
              <label for="sc-url">Website URL</label>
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

          <div class="card">
            <h2 style="font-size:1.25rem">Mã JSON-LD đầu ra</h2>
            <pre class="tool-code" id="sc-output"></pre>
            <button type="button" class="btn btn--primary btn--sm" id="sc-copy">Sao chép mã JSON-LD</button>
          </div>
        </div>

        ${toolAuditCta()}
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Trình tạo Schema JSON-LD miễn phí | ${SITE.brandName}`,
    description: 'Tạo nhanh Schema Organization và Service chuẩn JSON-LD giúp AI Search nhận diện chính xác thực thể doanh nghiệp.',
    canonicalPath: '/cong-cu/tao-schema/',
    activePath: '/cong-cu/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Công cụ miễn phí', href: '/cong-cu/' },
      { label: 'Trình tạo schema', href: '/cong-cu/tao-schema/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    scripts: '<script src="/assets/geo-tools.js" defer></script>',
    content,
  });
}
