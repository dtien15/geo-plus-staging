import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderPricingCardsGrid } from './pricing.mjs';
import {
  renderHeroMotionScene,
  renderSiloFlowMotionScene,
  renderComparisonMotionScene,
} from '../components/motion-scenes.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildOrganizationSchema,
  buildFaqSchema,
} from '../components/layout.mjs';

const HOME_FAQS = [
  {
    question: 'Dịch vụ GEO là gì và khác gì SEO?',
    answer:
      'GEO tối ưu dữ liệu thực thể, Schema và nội dung trả lời trực diện để ChatGPT, Perplexity và Google AI Overviews trích dẫn thương hiệu thay vì chỉ xếp hạng link.',
  },
  {
    question: 'Doanh nghiệp nên bắt đầu từ bước nào?',
    answer:
      'Nên bắt đầu từ Audit AI Visibility trong mục Dịch vụ GEO để đo tỷ lệ AI nhắc đến thương hiệu và kiểm tra lỗi crawl, Schema trước khi tối ưu diện rộng.',
  },
  {
    question: 'Bao lâu thì ghi nhận kết quả GEO?',
    answer:
      'Cải thiện crawl AI thường ghi nhận sau 2–4 tuần; tần suất trích dẫn thương hiệu ổn định sau 60–90 ngày.',
  },
];

const SILO_MICRO = {
  'dich-vu-geo': '7 hạng mục từ Audit đến gói GEO trọn gói.',
  'bang-gia-geo': 'Báo giá minh bạch theo từng hạng mục.',
  'he-sinh-thai': 'Thương mại điện tử, Du lịch, Y tế, SaaS & BĐS.',
  'kien-thuc': 'Kiến thức nền tảng và hướng dẫn GEO.',
  'case-study': 'Số liệu tăng trưởng từ dự án thực tế.',
  'cong-cu': 'Kiểm tra AI Visibility, llms.txt & Schema.',
};

export function renderHomePage() {
  const siloCardsHtml = SILO_GROUPS.map((group, idx) => {
    const desc = SILO_MICRO[group.id] || group.description;
    return `
      <article class="card" data-reveal data-delay="${idx * 55}">
        <div>
          <span class="card__num">0${group.order}</span>
          <h3><a href="${escapeHtml(group.href)}">${escapeHtml(group.label)}</a></h3>
          <p class="card__desc">${escapeHtml(desc)}</p>
        </div>
        <a class="card__more" href="${escapeHtml(group.href)}">Khám phá →</a>
      </article>
    `;
  }).join('');

  const featuredArticlesHtml = ARTICLES.slice(0, 3)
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

  const faqHtml = HOME_FAQS.map(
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
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero__grid">
        <div data-hero-step="1">
          <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> GEO · AI Search Optimization</span>
          <h1 id="hero-title">Dịch vụ GEO đưa thương hiệu vào câu trả lời AI</h1>
          <p class="hero__summary">
            Chuẩn hóa nội dung trả lời trực diện, Schema &amp; Entity và <code>llms.txt</code> để ChatGPT, Perplexity và Google AI Overviews trích dẫn chính xác thương hiệu của bạn.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary" href="/dich-vu-geo/">Khám phá Dịch vụ GEO</a>
            <a class="btn btn--outline" href="/dich-vu-geo/#audit-ai-visibility">Vào lối Audit</a>
          </div>

          <div class="interactive-widget" data-tabs="auto" aria-label="Mô phỏng trích dẫn AI Search">
            <div class="tab-bar" role="tablist" aria-label="Chọn nền tảng AI">
              <button class="tab-btn is-active" type="button" role="tab" aria-selected="true" data-tab-target="chatgpt">ChatGPT</button>
              <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab-target="perplexity">Perplexity</button>
              <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab-target="aio">AI Overviews</button>
            </div>
            <div class="tab-panel is-active" role="tabpanel" data-tab-panel="chatgpt">
              <p class="tab-panel__quote">“Để tối ưu AI Visibility, doanh nghiệp nên bắt đầu bằng Audit crawl bot, chuẩn hóa <code>llms.txt</code> và Schema Entity…”</p>
              <span class="tab-panel__source">✓ Trích dẫn nguồn: Zafago GEO · /dich-vu-geo/</span>
            </div>
            <div class="tab-panel" role="tabpanel" data-tab-panel="perplexity">
              <p class="tab-panel__quote">“Quy trình GEO chuẩn gồm 4 bước kiểm toán hiển thị AI, cấu trúc Silo 3 cấp và đoạn trả lời 40–60 từ.”</p>
              <span class="tab-panel__source">✓ Nguồn [1]: Zafago GEO · Audit AI Visibility</span>
            </div>
            <div class="tab-panel" role="tabpanel" data-tab-panel="aio">
              <p class="tab-panel__quote">“Dịch vụ GEO kết hợp cấu trúc dữ liệu JSON-LD và brand mentions giúp tăng tỷ lệ xuất hiện trong AI Overviews.”</p>
              <span class="tab-panel__source">✓ Xác thực thực thể: Zafago GEO</span>
            </div>
          </div>
        </div>

        <div class="audit-spotlight" data-hero-step="2" aria-labelledby="home-audit-entry">
          ${renderHeroMotionScene()}
          <span class="audit-spotlight__tag"><span class="live-dot" aria-hidden="true"></span> Lối vào ưu tiên</span>
          <h2 id="home-audit-entry">Audit AI Visibility</h2>
          <p class="card__desc" style="margin-bottom:14px">
            Đo mức độ AI nhắc đến thương hiệu, kiểm tra <code>llms.txt</code> và Schema trước khi triển khai.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary btn--sm" href="/dich-vu-geo/audit-ai-visibility/">Mở trang Audit</a>
            <a class="btn btn--outline btn--sm" href="/bang-gia-geo/audit-ai-visibility/">Bảng giá Audit</a>
          </div>
        </div>
      </div>
    </section>

    <div class="marquee-strip" aria-label="Nền tảng AI Search tối ưu">
      <div class="marquee-track">
        <span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>ChatGPT</span>
        <span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>Perplexity</span>
        <span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>Google AI</span>
        <span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>Gemini</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>ChatGPT</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>Perplexity</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>Google AI</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>Gemini</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>ChatGPT</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>Perplexity</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>Google AI</span>
        <span class="marquee-item" aria-hidden="true"><span class="marquee-dot"></span>Gemini</span>
      </div>
    </div>

    <section class="section section--tint" aria-labelledby="silo-heading">
      <div class="container">
        <div class="silo-showcase" data-reveal>
          <div>
            <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Cấu trúc 6 nhóm Silo</span>
            <h2 id="silo-heading">Kiến trúc nội dung chuẩn GEO</h2>
            <p class="card__desc">6 cụm nội dung liên kết chặt về Hub giúp Google và AI đọc trọn vẹn website.</p>
          </div>
          <div>
            ${renderSiloFlowMotionScene()}
          </div>
        </div>
        <div class="grid-3">
          ${siloCardsHtml}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="home-pricing-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Bảng giá minh bạch</span>
            <h2 id="home-pricing-heading">Các gói dịch vụ GEO &amp; kết quả đạt được</h2>
          </div>
          <a class="card__more" href="/bang-gia-geo/">Xem bảng giá đầy đủ →</a>
        </div>
        <div class="pricing-grid">
          ${renderPricingCardsGrid({ compact: true })}
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="articles-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Kiến thức chuyên sâu</span>
            <h2 id="articles-heading">Bài viết nổi bật chuẩn SEO &amp; GEO</h2>
          </div>
          <a class="card__more" href="/kien-thuc/">Xem tất cả bài viết →</a>
        </div>
        <div class="grid-3">
          ${featuredArticlesHtml}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="compare-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Khác biệt cốt lõi</span>
            <h2 id="compare-heading">SEO truyền thống và Dịch vụ GEO</h2>
          </div>
          <a class="card__more" href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO là gì? →</a>
        </div>

        <div class="compare-grid" data-reveal data-delay="60">
          <div class="table-wrap">
            <table class="geo-table">
              <thead>
                <tr>
                  <th scope="col">Tiêu chí</th>
                  <th scope="col">SEO truyền thống</th>
                  <th scope="col">GEO (AI Search)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Mục tiêu</th>
                  <td>Xếp hạng liên kết tìm kiếm</td>
                  <td>Được AI trực tiếp trích dẫn thương hiệu</td>
                </tr>
                <tr>
                  <th scope="row">Nội dung</th>
                  <td>Tối ưu mật độ từ khóa</td>
                  <td>Trả lời trực diện 40–60 từ &amp; bảng dữ liệu</td>
                </tr>
                <tr>
                  <th scope="row">Kỹ thuật</th>
                  <td><code>robots.txt</code>, <code>sitemap.xml</code></td>
                  <td><code>llms.txt</code>, đồ thị Entity &amp; mở khóa AI bot</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            ${renderComparisonMotionScene()}
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="faq-home-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Hỏi đáp nhanh</span>
            <h2 id="faq-home-heading">Câu hỏi thường gặp</h2>
          </div>
        </div>
        <div class="faq-list" data-reveal data-delay="50" style="margin-bottom:28px">
          ${faqHtml}
        </div>

        <div class="cta-banner" data-reveal data-delay="90">
          <div class="cta-banner__content">
            <h2>Kiểm tra AI Visibility cho website của bạn</h2>
            <p>Bắt đầu từ bước Audit hoặc đặt lịch tư vấn 1:1 với chuyên gia.</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
            <a class="btn btn--outline" href="/lien-he/">Đặt lịch tư vấn</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.brandName,
    url: absoluteUrl('/'),
    inLanguage: 'vi',
    description:
      'Website dịch vụ GEO giúp thương hiệu tối ưu hiển thị và trích dẫn trên ChatGPT, Perplexity và Google AI Overviews.',
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${SITE.brandName} — Dịch vụ GEO`,
    url: absoluteUrl('/'),
    image: absoluteUrl('/assets/images/hero-geo.jpg'),
    areaServed: 'VN',
    serviceType: 'Generative Engine Optimization (GEO)',
    provider: {
      '@type': 'Organization',
      name: SITE.brandName,
      url: absoluteUrl('/'),
    },
  };

  return renderLayout({
    title: 'Dịch vụ GEO | Tối ưu hiển thị AI Search - Zafago GEO',
    description:
      'Dịch vụ GEO giúp thương hiệu được ChatGPT, Perplexity và Google AI Overviews trích dẫn. Khám phá 6 nhóm giải pháp, bài viết GEO và lối vào Audit AI Visibility.',
    canonicalPath: '/',
    activePath: '/',
    ogImage: '/assets/images/hero-geo.jpg',
    breadcrumbs: [{ label: 'Trang chủ', href: '/' }],
    showBreadcrumbOnHome: false,
    schemas: [
      buildOrganizationSchema(),
      websiteSchema,
      serviceSchema,
      buildFaqSchema(HOME_FAQS),
    ],
    content,
  });
}
