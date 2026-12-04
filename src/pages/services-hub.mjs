import { GEO_SERVICES } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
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
    .map(
      (service) => `
      <article class="card${service.isAuditEntry ? ' card--highlight' : ''}">
        <div>
          <span class="card__tag">${escapeHtml(service.priorityTag)}</span>
          <h3 style="margin-top:8px"><a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a></h3>
          <p class="card__desc">${escapeHtml(SHORT_SERVICE_DESC[service.slug] || service.shortDesc)}</p>
        </div>
        <div class="card__actions">
          <a class="btn btn--primary btn--sm" href="${escapeHtml(service.href)}">Chi tiết</a>
          <a class="btn btn--outline btn--sm" href="${escapeHtml(service.priceHref)}">Bảng giá</a>
        </div>
      </article>
    `
    )
    .join('');

  const specializedCardsHtml = specializedServices
    .map(
      (service) => `
      <article class="service-row">
        <div>
          <span class="card__tag">${escapeHtml(service.priorityTag)}</span>
          <h3 style="margin-top:8px"><a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a></h3>
          <p class="card__desc">${escapeHtml(SHORT_SERVICE_DESC[service.slug] || service.shortDesc)}</p>
        </div>
        <a class="card__more" href="${escapeHtml(service.href)}">Chi tiết &amp; giá →</a>
      </article>
    `
    )
    .join('');

  const guideArticlesHtml = ARTICLES.slice(1, 4)
    .map(
      (article) => `
      <article class="card article-card">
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
      <div class="container">
        <span class="eyebrow">Silo 1 · Dịch vụ GEO</span>
        <h1 id="services-hub-title">Dịch vụ GEO cho doanh nghiệp</h1>
        <p class="hero__summary">
          7 hạng mục tối ưu từ Audit AI Visibility, <code>llms.txt</code>, Schema &amp; Entity đến nội dung chuẩn trích dẫn trên AI Search.
        </p>
        <div class="btn-group">
          <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
          <a class="btn btn--outline" href="/bang-gia-geo/">Xem Bảng giá GEO</a>
        </div>
      </div>
    </section>

    <section id="audit-ai-visibility" class="section section--tint" aria-labelledby="audit-entry-title">
      <div class="container">
        <div class="audit-spotlight hero__grid">
          <div>
            <span class="audit-spotlight__tag">Lối vào Audit · Bấm từ Trang chủ</span>
            <h2 id="audit-entry-title">Audit AI Visibility</h2>
            <p class="card__desc" style="margin-bottom:18px">
              Đo tỷ lệ thương hiệu xuất hiện trên ChatGPT, Perplexity, AI Overviews và phát hiện lỗi crawl AI trước khi triển khai gói trọn gói.
            </p>
            <div class="btn-group">
              <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Vào trang Audit</a>
              <a class="btn btn--outline" href="/bang-gia-geo/audit-ai-visibility/">Xem bảng giá audit</a>
            </div>
          </div>
          <figure class="visual-frame">
            <img
              src="/assets/images/audit-ai.jpg"
              alt="Minh họa đo lường và kiểm toán Audit AI Visibility trên các nền tảng tìm kiếm AI"
              width="640"
              height="360"
              fetchpriority="high"
            >
          </figure>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="catalog-title">
      <div class="container">
        <div class="section__header">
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
        <div class="section__header">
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
        <div class="section__header">
          <div>
            <span class="eyebrow">Hỏi đáp</span>
            <h2 id="services-faq-title">Câu hỏi thường gặp</h2>
          </div>
          <a class="card__more" href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO là gì? →</a>
        </div>
        <div class="faq-list" style="margin-bottom:28px">
          ${faqHtml}
        </div>

        <div class="cta-banner">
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
        url: absoluteUrl(service.href),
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
