import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';

const KNOWLEDGE_CATEGORIES = [
  {
    href: '/kien-thuc/geo-co-ban/',
    badge: 'Danh mục 01',
    title: 'GEO cơ bản',
    desc: 'Khái niệm cốt lõi, phân biệt GEO vs SEO vs AEO và thuật ngữ nền tảng.',
  },
  {
    href: '/kien-thuc/nen-tang-ai/',
    badge: 'Danh mục 02',
    title: 'Nền tảng AI',
    desc: 'Cách ChatGPT, Google AI Overviews, Perplexity và Gemini thu thập và trích dẫn nguồn.',
  },
  {
    href: '/kien-thuc/huong-dan/',
    badge: 'Danh mục 03',
    title: 'Hướng dẫn thực hành',
    desc: 'Checklist Audit GEO, cấu hình llms.txt, viết đoạn trả lời 40–60 từ và đo AI Visibility.',
  },
  {
    href: '/kien-thuc/nghien-cuu/',
    badge: 'Danh mục 04',
    title: 'Nghiên cứu & dữ liệu',
    desc: 'Khung đo lường prompt benchmark và các yếu tố kỹ thuật tác động tới AI citation.',
  },
];

function renderArticleCards(list) {
  return list
    .map(
      (article, idx) => `
      <article class="card article-card" data-reveal data-delay="${idx * 65}">
        <a class="article-card__thumb" href="${escapeHtml(article.href)}">
          <img
            src="${escapeHtml(article.image)}"
            alt="${escapeHtml(article.imageAlt)}"
            width="640"
            height="360"
            loading="lazy"
          >
        </a>
        <div class="article-card__body">
          <div>
            <span class="card__tag">${escapeHtml(article.category)} · ${escapeHtml(article.readTime)}</span>
            <h3 style="margin-top:8px"><a href="${escapeHtml(article.href)}">${escapeHtml(article.title)}</a></h3>
            <p class="card__desc">${escapeHtml(article.excerpt)}</p>
          </div>
          <a class="card__more" href="${escapeHtml(article.href)}">Đọc bài viết →</a>
        </div>
      </article>
    `
    )
    .join('');
}

export function renderKnowledgeHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'kien-thuc');

  const catsHtml = KNOWLEDGE_CATEGORIES.map(
    (c, idx) => `
      <article class="card" data-reveal data-delay="${idx * 55}">
        <div>
          <span class="card__tag">${escapeHtml(c.badge)}</span>
          <h3 style="margin-top:8px"><a href="${escapeHtml(c.href)}">${escapeHtml(c.title)}</a></h3>
          <p class="card__desc">${escapeHtml(c.desc)}</p>
        </div>
        <a class="card__more" href="${escapeHtml(c.href)}">Khám phá danh mục →</a>
      </article>
    `
  ).join('');

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">NHÓM 4 · KIẾN THỨC GEO</p>
          <h1 id="h1">Thư viện kiến thức<br><span>chuẩn SEO &amp; GEO thực chiến.</span></h1>
        </div>
        <div>
          <p>${escapeHtml(group.description)}</p>
          <div class="gp-actions">
            <a class="gp-button" href="/kien-thuc/geo-co-ban/geo-la-gi/">Đọc bài: GEO là gì</a>
            <a class="gp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra Audit AI Visibility</a>
          </div>
        </div>
      </div>
      <nav class="gp-shell gp-service-index" aria-label="4 danh mục kiến thức">
        ${KNOWLEDGE_CATEGORIES.map((c) => `<a href="${escapeHtml(c.href)}">${escapeHtml(c.title)}</a>`).join('')}
      </nav>
    </section>

    <section class="gp-section">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">CHỦ ĐỀ TRỤ CỘT</p>
            <h2>4 nhóm tài liệu nền tảng</h2>
          </div>
          <p>Mỗi danh mục liên kết trực tiếp về bài hướng dẫn và dịch vụ GEO tương ứng.</p>
        </div>
        <div class="grid-2">
          ${catsHtml}
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">BÀI VIẾT NỔI BẬT</p>
            <h2>Đọc nhiều nhất về GEO &amp; AI Search</h2>
          </div>
          <a class="gp-text-link" href="/cong-cu/">Thử công cụ kiểm tra miễn phí →</a>
        </div>
        <div class="grid-2">
          ${renderArticleCards(ARTICLES)}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `${group.label} | Tài liệu & Hướng dẫn - ${SITE.brandName}`,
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

export function renderKnowledgeBasicsPage() {
  const glossary = [
    ['GEO (Generative Engine Optimization)', 'Tối ưu nội dung, kỹ thuật crawl và thực thể để công cụ AI chọn trích dẫn thương hiệu.'],
    ['AI Visibility', 'Tần suất và mức độ chính xác thương hiệu xuất hiện trong câu trả lời của ChatGPT, Perplexity, AI Overviews, Gemini.'],
    ['Answer-First (40–60 từ)', 'Đoạn trả lời trực diện ngay dưới tiêu đề để mô hình ngôn ngữ lớn trích xuất chính xác không bị nhiễu.'],
    ['llms.txt', 'Tệp văn bản Markdown ở gốc website giúp AI agent đọc nhanh sơ đồ nội dung cốt lõi của doanh nghiệp.'],
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">KIẾN THỨC GEO · DANH MỤC 01</p>
          <h1 id="h1">GEO cơ bản.<br><span>Nền tảng để AI hiểu đúng.</span></h1>
        </div>
        <div>
          <p>Tổng hợp khái niệm nền tảng, bảng phân biệt GEO vs SEO truyền thống và từ điển thuật ngữ cốt lõi trước khi triển khai.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/kien-thuc/geo-co-ban/geo-la-gi/">Đọc bài chi tiết: GEO là gì</a>
            <a class="gp-text-link" href="/dich-vu-geo/">Xem Dịch vụ GEO</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">SO SÁNH NHANH</p>
            <h2>GEO, SEO và AEO khác nhau ở đâu?</h2>
          </div>
        </div>
        <div class="table-wrap" data-reveal>
          <table class="geo-table">
            <thead>
              <tr>
                <th scope="col">Phương pháp</th>
                <th scope="col">Mục tiêu chính</th>
                <th scope="col">Yếu tố trọng tâm</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">SEO</th>
                <td>Xếp hạng cao trên danh sách kết quả tìm kiếm</td>
                <td>Từ khóa, liên kết nội bộ, kỹ thuật crawl Googlebot, backlink</td>
              </tr>
              <tr>
                <th scope="row">AEO</th>
                <td>Trả lời trực tiếp cho câu hỏi ngắn / tìm kiếm giọng nói</td>
                <td>Đoạn hỏi đáp súc tích, Featured Snippets, Schema FAQ</td>
              </tr>
              <tr>
                <th scope="row">GEO</th>
                <td>Được mô hình AI tổng hợp nhắc tên &amp; trích nguồn</td>
                <td>Answer-First, Entity Graph, <code>llms.txt</code>, Brand Mentions &amp; số liệu</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">GLOSSARY</p>
            <h2>4 thuật ngữ GEO cần biết</h2>
          </div>
        </div>
        <div class="grid-2">
          ${glossary
            .map(
              ([term, def], idx) => `
              <article class="card" data-reveal data-delay="${idx * 55}">
                <h3>${escapeHtml(term)}</h3>
                <p class="card__desc">${escapeHtml(def)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `GEO cơ bản | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Kiến thức GEO cơ bản: phân biệt GEO, SEO, AEO và từ điển thuật ngữ nền tảng cho tìm kiếm AI.',
    canonicalPath: '/kien-thuc/geo-co-ban/',
    activePath: '/kien-thuc/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label: 'GEO cơ bản', href: '/kien-thuc/geo-co-ban/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}

export function renderKnowledgePlatformsPage() {
  const platforms = [
    {
      name: 'Google AI Overviews',
      crawler: 'Googlebot / Google-Extended',
      howItCites: 'Kết hợp chỉ mục tìm kiếm Google truyền thống, độ uy tín E-E-A-T và các đoạn trả lời ngắn dễ trích xuất.',
      action: 'Tối ưu cấu trúc Heading hỏi-đáp, Schema FAQ/Service và giữ trang tải HTML tĩnh sạch.',
    },
    {
      name: 'ChatGPT / SearchGPT',
      crawler: 'OAI-SearchBot / GPTBot / ChatGPT-User',
      howItCites: 'Đọc các nguồn có câu trả lời trực diện, bảng thông số rõ ràng và thương hiệu có nhắc tên nhất quán trên web.',
      action: 'Cho phép OAI-SearchBot & GPTBot trong robots.txt, tạo /llms.txt và củng cố Brand Mentions.',
    },
    {
      name: 'Perplexity',
      crawler: 'PerplexityBot',
      howItCites: 'Ưu tiên nguồn cập nhật gần đây, bài phân tích có số liệu cụ thể và đường dẫn trích dẫn rõ ràng theo từng ý.',
      action: 'Đưa số liệu, ngày cập nhật rõ ràng và nguồn tham chiếu ngay trong nội dung dịch vụ.',
    },
    {
      name: 'Google Gemini',
      crawler: 'Google-Extended / Entity Graph',
      howItCites: 'Dựa mạnh vào đồ thị thực thể (Knowledge Graph), thông tin đồng nhất giữa website, danh bạ và Google Business Profile.',
      action: 'Đồng bộ Schema Organization, sameAs và thông tin NAP trên toàn bộ hệ sinh thái số.',
    },
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">KIẾN THỨC GEO · DANH MỤC 02</p>
          <h1 id="h1">4 nền tảng AI Search.<br><span>Cách đọc và trích dẫn nguồn.</span></h1>
        </div>
        <div>
          <p>Mỗi công cụ tìm kiếm tạo sinh sử dụng crawler và tín hiệu xếp hạng nguồn khác nhau. Nắm rõ cơ chế giúp bạn tối ưu đúng trọng tâm.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra trên 4 nền tảng</a>
            <a class="gp-text-link" href="/cong-cu/kiem-tra-llms-txt/">Kiểm tra robots.txt &amp; llms.txt</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-2">
          ${platforms
            .map(
              (p, idx) => `
              <article class="gp-module" data-reveal data-delay="${idx * 60}">
                <div class="gp-module-top">
                  <span class="gp-module-icon" aria-hidden="true">✦</span>
                  <code>${escapeHtml(p.crawler)}</code>
                </div>
                <h3>${escapeHtml(p.name)}</h3>
                <dl style="margin-top:12px">
                  <div>
                    <dt>Cơ chế chọn nguồn</dt>
                    <dd>${escapeHtml(p.howItCites)}</dd>
                  </div>
                  <div>
                    <dt>Việc cần làm</dt>
                    <dd>${escapeHtml(p.action)}</dd>
                  </div>
                </dl>
                <a href="/dich-vu-geo/llms-txt-crawl-ai/">Xem dịch vụ llms.txt &amp; crawl AI →</a>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Nền tảng AI Search | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Tìm hiểu cơ chế crawler và trích dẫn nguồn của Google AI Overviews, ChatGPT Search, Perplexity và Gemini.',
    canonicalPath: '/kien-thuc/nen-tang-ai/',
    activePath: '/kien-thuc/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label: 'Nền tảng AI', href: '/kien-thuc/nen-tang-ai/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}

export function renderKnowledgeGuidesPage() {
  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">KIẾN THỨC GEO · DANH MỤC 03</p>
          <h1 id="h1">Hướng dẫn thực hành<br><span>từng bước chuẩn GEO.</span></h1>
        </div>
        <div>
          <p>Các bài hướng dẫn chi tiết hỗ trợ đội ngũ kỹ thuật và nội dung triển khai đúng tiêu chuẩn Answer-First, Schema và Audit AI Visibility.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/cong-cu/">Mở công cụ miễn phí</a>
            <a class="gp-text-link" href="/dich-vu-geo/">Xem Dịch vụ GEO</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-2">
          ${renderArticleCards(ARTICLES)}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Hướng dẫn thực hành GEO | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Bộ bài viết hướng dẫn thực hành GEO: đo AI Visibility, checklist audit website và cấu hình llms.txt.',
    canonicalPath: '/kien-thuc/huong-dan/',
    activePath: '/kien-thuc/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label: 'Hướng dẫn thực hành', href: '/kien-thuc/huong-dan/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}

export function renderKnowledgeResearchPage() {
  const observations = [
    ['Khả năng đọc HTML tĩnh', 'Website phụ thuộc hoàn toàn vào client-side JS thường bị nhiều AI crawler bỏ qua nội dung chính nếu không pre-render.'],
    ['Đoạn tóm tắt 40–60 từ', 'Các trang mở đầu trực diện vào định nghĩa, phạm vi và đối tượng giúp mô hình AI dễ trích xuất chính xác hơn so với văn bản mở đầu dài dòng.'],
    ['Dữ liệu thực thể & Schema', 'Sự thống nhất giữa tên thương hiệu, dịch vụ, FAQPage và hồ sơ bên ngoài giúp giảm sai lệch khi AI tổng hợp đa nguồn.'],
    ['Cấu trúc Silo tối đa 3 cấp', 'Đường dẫn ngắn gọn kèm BreadcrumbList hỗ trợ crawler khám phá đủ cụm nội dung dịch vụ mà không bỏ sót trang con.'],
  ];

  const faqs = [
    {
      question: 'Nghiên cứu dữ liệu trong GEO tập trung vào điều gì?',
      answer: 'Tập trung đo sự thay đổi tỷ lệ nhắc tên thương hiệu, trang được trích dẫn và lỗi kỹ thuật AI crawler theo cùng bộ câu hỏi kiểm chuẩn qua các mốc thời gian.',
    },
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">KIẾN THỨC GEO · DANH MỤC 04</p>
          <h1 id="h1">Nghiên cứu &amp; dữ liệu.<br><span>Đo lường có cơ sở.</span></h1>
        </div>
        <div>
          <p>Tổng hợp khung phân tích kỹ thuật, phương pháp benchmark bộ câu hỏi và những yếu tố ảnh hưởng trực tiếp đến khả năng AI đọc và trích dẫn website.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/theo-doi-trich-dan-ai/">Dịch vụ theo dõi trích dẫn</a>
            <a class="gp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Xem Audit AI Visibility</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">PHƯƠNG PHÁP PHÂN TÍCH</p>
            <h2>4 yếu tố kỹ thuật &amp; nội dung đáng theo dõi</h2>
          </div>
          <p>Khung quan sát thực hành giúp doanh nghiệp tự kiểm chứng trên chính bộ câu hỏi của ngành mình.</p>
        </div>
        <div class="grid-2">
          ${observations
            .map(
              ([title, desc], idx) => `
              <article class="card" data-reveal data-delay="${idx * 55}">
                <span class="card__num">0${idx + 1}</span>
                <h3>${escapeHtml(title)}</h3>
                <p class="card__desc">${escapeHtml(desc)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Nghiên cứu & dữ liệu GEO | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Khung nghiên cứu, phương pháp đo lường prompt benchmark và các yếu tố ảnh hưởng tới trích dẫn AI Search.',
    canonicalPath: '/kien-thuc/nghien-cuu/',
    activePath: '/kien-thuc/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label: 'Nghiên cứu & dữ liệu', href: '/kien-thuc/nghien-cuu/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    schemas: [buildFaqSchema(faqs)],
    content,
  });
}
