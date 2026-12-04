import { GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { PRICING_PACKAGES, SPECIALIZED_SERVICE_PRICING } from '../data/pricing.mjs';
import {
  renderAuditMotionScene,
  renderSiloFlowMotionScene,
  renderMiniMotionIcon,
} from '../components/motion-scenes.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';

const SERVICES_HUB_FAQS = [
  {
    question: 'Nên chọn Audit AI Visibility hay Gói GEO trọn gói trước?',
    answer:
      'Nên bắt đầu với Audit AI Visibility để đo hiện trạng hiển thị và phát hiện lỗi crawl AI, Schema trước khi triển khai Gói GEO trọn gói.',
  },
  {
    question: 'Vì sao chỉ 2 dịch vụ chính có trang bảng giá riêng?',
    answer:
      'Audit AI Visibility và Gói GEO trọn gói tách thành cặp trang dịch vụ – bảng giá song song để rõ ý định tìm kiếm. 5 hạng mục còn lại tích hợp giá ngay trong trang.',
  },
];

const SHORT_SERVICE_DESC = {
  'audit-ai-visibility': 'Đo tỷ lệ nhắc tên thương hiệu và phát hiện rào cản crawl AI, Schema.',
  'goi-geo-tron-goi': 'Triển khai trọn bộ kỹ thuật AI, Silo, Entity và nội dung trích dẫn.',
  'toi-uu-noi-dung-cho-ai': 'Cấu trúc Answer-First 40–60 từ, bảng dữ liệu & E-E-A-T.',
  'schema-entity': 'Chuẩn hóa JSON-LD và đồ thị thực thể thương hiệu.',
  'llms-txt-crawl-ai': 'Thiết lập llms.txt, robots.txt và HTML sạch cho AI bot.',
  'digital-pr-brand-mentions': 'Tăng độ phủ nhắc tên thương hiệu trên nguồn uy tín.',
  'theo-doi-trich-dan-ai': 'Đo Share of Voice trên ChatGPT, Perplexity, AI Overviews.',
};

export function renderServicesHubPage() {
  const pairedServices = GEO_SERVICES.filter((s) => s.hasSeparatePricePage);
  const specializedServices = GEO_SERVICES.filter((s) => !s.hasSeparatePricePage);

  const pairedCardsHtml = pairedServices
    .map((service, idx) => {
      const pkg = PRICING_PACKAGES.find((p) => p.id === service.slug);
      return `
      <article class="card${service.isAuditEntry ? ' card--highlight' : ''}" data-reveal data-delay="${idx * 70}">
        <div>
          <div class="card__top-row">
            <span class="card__tag">${escapeHtml(service.priorityTag)}</span>
            ${renderMiniMotionIcon(service.isAuditEntry ? 'radar' : 'orbit')}
          </div>
          <h3 style="margin-top:8px"><a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a></h3>
          ${
            pkg
              ? `<div class="pricing-card__price" style="margin-top:6px"><strong>${escapeHtml(pkg.price)}</strong><span>${escapeHtml(pkg.unit)}</span></div>`
              : ''
          }
          <p class="card__desc">${escapeHtml(SHORT_SERVICE_DESC[service.slug] || service.shortDesc)}</p>
        </div>
        <div class="card__actions">
          <a class="btn btn--primary btn--sm" href="${escapeHtml(service.href)}">Chi tiết</a>
          <a class="btn btn--outline btn--sm" href="${escapeHtml(service.priceHref)}">Bảng giá</a>
        </div>
      </article>
    `;
    })
    .join('');

  const specializedCardsHtml = specializedServices
    .map((service, idx) => {
      const info = SPECIALIZED_SERVICE_PRICING[service.slug];
      return `
      <article class="service-row" data-reveal data-delay="${idx * 55}">
        <div>
          <div class="card__top-row">
            <span class="card__tag">${escapeHtml(service.priorityTag)}</span>
            ${info ? `<strong style="font-size:0.88rem;color:var(--blue-brand)">Từ ${escapeHtml(info.price)}</strong>` : ''}
          </div>
          <h3 style="margin-top:8px"><a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a></h3>
          <p class="card__desc">${escapeHtml(SHORT_SERVICE_DESC[service.slug] || service.shortDesc)}</p>
        </div>
        <a class="card__more" href="${escapeHtml(service.href)}">Chi tiết &amp; bảng giá →</a>
      </article>
    `;
    })
    .join('');

  const guideArticlesHtml = ARTICLES.slice(1, 4)
    .map(
      (article, idx) => `
      <article class="card article-card" data-reveal data-delay="${idx * 70}">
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
            <span class="card__tag">${escapeHtml(article.readTime)}</span>
            <h3 style="margin-top:8px"><a href="${escapeHtml(article.href)}">${escapeHtml(article.title)}</a></h3>
          </div>
          <a class="card__more" href="${escapeHtml(article.href)}">Đọc hướng dẫn →</a>
        </div>
      </article>
    `
    )
    .join('');

  const faqHtml = SERVICES_HUB_FAQS.map(
    (item) => `
      <details class="faq-item">
        <summary>${escapeHtml(item.question)}</summary>
        <div class="faq-item__body">
          <p>${escapeHtml(item.answer)}</p>
        </div>
      </details>
    `
  ).join('');

  const content = `
    <section class="hero hero--compact" aria-labelledby="services-hub-title">
      <div class="container hero__grid">
        <div data-hero-step="1">
          <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Silo 1 · Dịch vụ GEO</span>
          <h1 id="services-hub-title">Dịch vụ GEO cho doanh nghiệp</h1>
          <p class="hero__summary">
            7 hạng mục tối ưu từ Audit AI Visibility, <code>llms.txt</code>, Schema &amp; Entity đến nội dung chuẩn trích dẫn trên AI Search.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
            <a class="btn btn--outline" href="/bang-gia-geo/">Xem Bảng giá GEO</a>
          </div>
        </div>
        <div data-hero-step="2">
          ${renderSiloFlowMotionScene()}
        </div>
      </div>
    </section>

    <section id="audit-ai-visibility" class="section section--tint" aria-labelledby="audit-entry-title">
      <div class="container">
        <div class="audit-spotlight hero__grid" data-hero-step="2">
          <div>
            <span class="audit-spotlight__tag"><span class="live-dot" aria-hidden="true"></span> Lối vào Audit · Bấm từ Trang chủ</span>
            <h2 id="audit-entry-title">Audit AI Visibility</h2>
            <p class="card__desc" style="margin-bottom:14px">
              Đo tỷ lệ thương hiệu xuất hiện trên ChatGPT, Perplexity, AI Overviews và phát hiện lỗi crawl AI trước khi triển khai gói trọn gói.
            </p>

            <div class="interactive-widget" data-tabs="auto" style="margin-top:0;margin-bottom:16px" aria-label="4 trụ cột Audit">
              <div class="tab-bar" role="tablist">
                <button class="tab-btn is-active" type="button" role="tab" aria-selected="true" data-tab-target="a1">1. Visibility</button>
                <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab-target="a2">2. Crawl</button>
                <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab-target="a3">3. Schema</button>
                <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab-target="a4">4. Silo</button>
              </div>
              <div class="tab-panel is-active" role="tabpanel" data-tab-panel="a1">
                <p class="tab-panel__quote">Chấm điểm Share of Voice trên ChatGPT, Perplexity &amp; AI Overviews theo bộ prompt ngành.</p>
              </div>
              <div class="tab-panel" role="tabpanel" data-tab-panel="a2">
                <p class="tab-panel__quote">Rà soát <code>robots.txt</code>, <code>llms.txt</code> và khả năng đọc HTML tĩnh của AI crawler.</p>
              </div>
              <div class="tab-panel" role="tabpanel" data-tab-panel="a3">
                <p class="tab-panel__quote">Kiểm định JSON-LD (Organization, Service, FAQPage, BreadcrumbList) &amp; Entity.</p>
              </div>
              <div class="tab-panel" role="tabpanel" data-tab-panel="a4">
                <p class="tab-panel__quote">Đánh giá cấu trúc Silo 3 cấp, đoạn trả lời ngắn và lộ trình tối ưu 30–90 ngày.</p>
              </div>
            </div>

            <div class="btn-group">
              <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Vào trang Audit</a>
              <a class="btn btn--outline" href="/bang-gia-geo/audit-ai-visibility/">Xem bảng giá audit</a>
            </div>
          </div>
          <div>
            ${renderAuditMotionScene()}
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="catalog-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Danh mục dịch vụ</span>
            <h2 id="catalog-title">2 gói trọng tâm &amp; 5 dịch vụ chuyên sâu</h2>
          </div>
          <a class="card__more" href="/case-study/">Xem kết quả thực tế →</a>
        </div>

        <div class="grid-2" style="margin-bottom:20px">
          ${pairedCardsHtml}
        </div>

        <div class="service-list">
          ${specializedCardsHtml}
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="services-articles-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Tài liệu hỗ trợ</span>
            <h2 id="services-articles-title">Bài viết hướng dẫn nên đọc</h2>
          </div>
          <a class="card__more" href="/kien-thuc/">Mở Kiến thức GEO →</a>
        </div>
        <div class="grid-3">
          ${guideArticlesHtml}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="services-faq-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Hỏi đáp</span>
            <h2 id="services-faq-title">Câu hỏi thường gặp</h2>
          </div>
          <a class="card__more" href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO là gì? →</a>
        </div>
        <div class="faq-list" data-reveal data-delay="50" style="margin-bottom:28px">
          ${faqHtml}
        </div>

        <div class="cta-banner" data-reveal data-delay="90">
          <div class="cta-banner__content">
            <h2>Bắt đầu từ bước Audit AI Visibility</h2>
            <p>Đánh giá nhanh hiện trạng website và nhận lộ trình tối ưu phù hợp.</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
            <a class="btn btn--outline" href="/lien-he/">Đặt lịch tư vấn</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Dịch vụ GEO — Zafago GEO',
    url: absoluteUrl('/dich-vu-geo/'),
    image: absoluteUrl('/assets/images/audit-ai.jpg'),
    description:
      '7 dịch vụ GEO từ Audit AI Visibility, Gói GEO trọn gói đến tối ưu nội dung, Schema & Entity, llms.txt và Digital PR.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: GEO_SERVICES.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.name,
        // Chi gan URL khi trang dich vu da phat hanh
        ...(isLiveHref(service.href) ? { url: absoluteUrl(service.href) } : {}),
      })),
    },
  };

  return renderLayout({
    title: 'Dịch vụ GEO | Audit AI Visibility & Gói GEO - Zafago GEO',
    description:
      'Danh mục Dịch vụ GEO tinh gọn: lối vào Audit AI Visibility, Gói GEO trọn gói và 5 hạng mục tối ưu chuyên sâu cho AI Search.',
    canonicalPath: '/dich-vu-geo/',
    activePath: '/dich-vu-geo/',
    ogImage: '/assets/images/audit-ai.jpg',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
    ],
    schemas: [collectionSchema, buildFaqSchema(SERVICES_HUB_FAQS)],
    content,
  });
}
