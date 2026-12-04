import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import {
  PRICING_PACKAGES,
  SPECIALIZED_SERVICE_PRICING,
  AUDIT_TIERS,
} from '../data/pricing.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';

// Link phu duoi the gia: chi hien link toi trang dang phat hanh
function renderSublinks(links) {
  const live = links.filter((link) => link.href && isLiveHref(link.href));
  if (!live.length) return '';
  return `<div class="pricing-card__sublinks">${live
    .map((link) => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`)
    .join('<span>·</span>')}</div>`;
}

const PRICING_FAQS = [
  {
    question: 'Chi phí dịch vụ GEO có phát sinh thêm ngoài báo giá không?',
    answer:
      'Không. Toàn bộ hạng mục kỹ thuật (llms.txt, Schema, Silo), biên tập nội dung và báo cáo đo lường trong gói đều được chốt rõ phạm vi ngay từ hợp đồng ban đầu.',
  },
  {
    question: 'Nếu làm Audit AI Visibility xong rồi nâng cấp lên Gói trọn gói thì sao?',
    answer:
      'Doanh nghiệp được khấu trừ 100% chi phí Audit vào tháng đầu tiên khi ký tiếp Gói GEO trọn gói trong vòng 30 ngày.',
  },
  {
    question: 'Các dịch vụ lẻ như Schema hay llms.txt có bán riêng không?',
    answer:
      'Có. Doanh nghiệp có đội ngũ nội dung sẵn có thể chọn triển khai lẻ từng hạng mục kỹ thuật với mức phí cố định theo website.',
  },
];

function buildOfferSchema(name, priceNumeric, urlPath, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name,
    url: absoluteUrl(urlPath),
    priceCurrency: 'VND',
    price: priceNumeric,
    description,
    seller: {
      '@type': 'Organization',
      name: SITE.brandName,
      url: absoluteUrl('/'),
    },
  };
}

export function renderPricingCardsGrid({ compact = false } = {}) {
  return PRICING_PACKAGES.map((pkg, idx) => {
    const doList = (compact ? pkg.whatWeDo.slice(0, 3) : pkg.whatWeDo)
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    const outcomeList = (compact ? pkg.outcomes.slice(0, 2) : pkg.outcomes)
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    return `
      <article class="pricing-card${pkg.featured ? ' is-featured' : ''}" data-reveal data-delay="${idx * 70}">
        <div>
          <div class="pricing-card__head">
            <span class="card__tag">${escapeHtml(pkg.badge)}</span>
            <h3>${escapeHtml(pkg.name)}</h3>
            <div class="pricing-card__price">
              <strong>${escapeHtml(pkg.price)}</strong>
              <span>${escapeHtml(pkg.unit)}</span>
            </div>
            <p class="card__desc">${escapeHtml(pkg.summary)}</p>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Doanh nghiệp được làm gì</span>
            <ul class="check-list">
              ${doList}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Khách hàng đạt được</span>
            <ul class="outcome-list">
              ${outcomeList}
            </ul>
          </div>
        </div>

        <div class="pricing-card__footer">
          <a class="btn ${pkg.featured ? 'btn--primary' : 'btn--outline'}" href="/lien-he/">Đặt lịch tư vấn</a>
          ${renderSublinks([
            { href: pkg.priceHref, label: 'Chi tiết bảng giá' },
            { href: pkg.serviceHref, label: 'Xem dịch vụ' },
          ])}
        </div>
      </article>
    `;
  }).join('');
}

export function renderPricingHubPage() {
  const specializedRows = GEO_SERVICES.filter((s) => !s.hasSeparatePricePage)
    .map((service) => {
      const info = SPECIALIZED_SERVICE_PRICING[service.slug];
      return `
        <tr>
          <th scope="row">
            <a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a>
          </th>
          <td>
            <strong style="color:var(--blue-brand)">${escapeHtml(info.price)}</strong>
            <div style="font-size:0.82rem;color:var(--text-muted)">${escapeHtml(info.unit)}</div>
          </td>
          <td>${escapeHtml(info.whatWeDo[0])}</td>
          <td>${escapeHtml(info.outcomes[0])}</td>
        </tr>
      `;
    })
    .join('');

  const faqHtml = PRICING_FAQS.map(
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
    <section class="hero hero--compact" aria-labelledby="pricing-hub-title">
      <div class="container" data-hero-step="1">
        <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Silo 2 · Bảng giá GEO</span>
        <h1 id="pricing-hub-title">Bảng giá dịch vụ GEO minh bạch theo hạng mục</h1>
        <p class="hero__summary">
          Mỗi gói dịch vụ đều công khai rõ chi phí, phạm vi công việc thực hiện và kết quả đầu ra khách hàng nhận được.
        </p>
        <div class="btn-group">
          <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn báo giá</a>
          <a class="btn btn--outline" href="/dich-vu-geo/audit-ai-visibility/">Xem chi tiết Audit AI Visibility</a>
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="packages-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">3 gói trọng tâm</span>
            <h2 id="packages-heading">Chi tiết gói dịch vụ &amp; kết quả đạt được</h2>
          </div>
          <p>Khấu trừ 100% phí Audit khi nâng cấp lên Gói GEO trọn gói.</p>
        </div>

        <div class="pricing-grid">
          ${renderPricingCardsGrid({ compact: false })}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="specialized-pricing-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Triển khai theo từng lớp</span>
            <h2 id="specialized-pricing-heading">Bảng giá 5 dịch vụ chuyên sâu (tích hợp trong trang dịch vụ)</h2>
          </div>
          <a class="card__more" href="/dich-vu-geo/">Xem tất cả Dịch vụ GEO →</a>
        </div>

        <div class="table-wrap" data-reveal data-delay="60">
          <table class="geo-table">
            <thead>
              <tr>
                <th scope="col">Dịch vụ</th>
                <th scope="col">Mức phí tham khảo</th>
                <th scope="col">Công việc chính</th>
                <th scope="col">Kết quả đạt được</th>
              </tr>
            </thead>
            <tbody>
              ${specializedRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="pricing-faq-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Giải đáp chi phí</span>
            <h2 id="pricing-faq-heading">Câu hỏi thường gặp về bảng giá</h2>
          </div>
        </div>
        <div class="faq-list" data-reveal data-delay="50" style="margin-bottom:28px">
          ${faqHtml}
        </div>

        <div class="cta-banner" data-reveal data-delay="80">
          <div class="cta-banner__content">
            <h2>Chưa chắc website nên chọn gói nào?</h2>
            <p>Đặt lịch tư vấn 1:1 hoặc bắt đầu với gói Audit AI Visibility chỉ từ 12.000.000₫.</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
            <a class="btn btn--outline" href="/bang-gia-geo/audit-ai-visibility/">Xem giá Audit chi tiết</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Bảng giá dịch vụ GEO | Audit AI Visibility & Gói trọn gói - ${SITE.brandName}`,
    description:
      'Bảng giá dịch vụ GEO minh bạch: Audit AI Visibility từ 12 triệu, Gói GEO trọn gói 28 triệu/tháng và 5 hạng mục chuyên sâu kèm đầu ra cụ thể.',
    canonicalPath: '/bang-gia-geo/',
    activePath: '/bang-gia-geo/',
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Bảng giá GEO', href: '/bang-gia-geo/' },
    ],
    schemas: [
      ...PRICING_PACKAGES.map((p) =>
        buildOfferSchema(p.name, p.priceNumeric, p.priceHref, p.summary)
      ),
      buildFaqSchema(PRICING_FAQS),
    ],
    content: `<div class="tp gp gx">${content}</div>`,
  });
}

export function renderAuditPricingPage() {
  const tiersHtml = AUDIT_TIERS.map(
    (tier, idx) => `
      <article class="pricing-card${tier.featured ? ' is-featured' : ''}" data-reveal data-delay="${idx * 70}">
        <div>
          <div class="pricing-card__head">
            <span class="card__tag">${escapeHtml(tier.badge)}</span>
            <h2>${escapeHtml(tier.name)}</h2>
            <div class="pricing-card__price">
              <strong>${escapeHtml(tier.price)}</strong>
              <span>${escapeHtml(tier.unit)}</span>
            </div>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Chúng tôi làm gì cho bạn</span>
            <ul class="check-list">
              ${tier.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Kết quả bạn nhận được</span>
            <ul class="outcome-list">
              ${tier.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="pricing-card__footer">
          <a class="btn ${tier.featured ? 'btn--primary' : 'btn--outline'}" href="/lien-he/">Đặt lịch tư vấn Audit</a>
        </div>
      </article>
    `
  ).join('');

  const content = `
    <section class="hero hero--compact" aria-labelledby="audit-pricing-title">
      <div class="container" data-hero-step="1">
        <span class="eyebrow">Bảng giá GEO · Cặp trang song song</span>
        <h1 id="audit-pricing-title">Báo giá Audit AI Visibility</h1>
        <p class="hero__summary">
          <a href="/dich-vu-geo/audit-ai-visibility/">Chi tiết dịch vụ Audit AI Visibility →</a> · Khấu trừ 100% chi phí Audit nếu tiếp tục triển khai Gói GEO trọn gói.
        </p>
        <div class="btn-group">
          <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
          <a class="btn btn--outline" href="/dich-vu-geo/audit-ai-visibility/">Xem quy trình Audit</a>
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="audit-tiers-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">2 tùy chọn kiểm toán</span>
            <h2 id="audit-tiers-title">Chọn gói Audit phù hợp quy mô website</h2>
          </div>
        </div>
        <div class="grid-2">
          ${tiersHtml}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-banner" data-reveal>
          <div class="cta-banner__content">
            <h2>Bắt đầu kiểm toán AI Visibility trong 5–7 ngày</h2>
            <p>Nhận báo cáo Share of Voice, danh sách sửa lỗi crawl AI và lộ trình hành động ngay.</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
            <a class="btn btn--outline" href="/bang-gia-geo/">Xem tất cả bảng giá</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Báo giá Audit AI Visibility | Bảng giá GEO - ${SITE.brandName}`,
    description:
      'Báo giá dịch vụ Audit AI Visibility từ 12.000.000₫: kiểm thử prompt AI Search, rà soát llms.txt, Schema & Entity và bàn giao lộ trình 30–90 ngày.',
    canonicalPath: '/bang-gia-geo/audit-ai-visibility/',
    activePath: '/bang-gia-geo/',
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Bảng giá GEO', href: '/bang-gia-geo/' },
      { label: 'Audit AI Visibility', href: '/bang-gia-geo/audit-ai-visibility/' },
    ],
    schemas: [
      ...AUDIT_TIERS.map((t) =>
        buildOfferSchema(t.name, t.priceNumeric, '/bang-gia-geo/audit-ai-visibility/', t.whatWeDo.join('. '))
      ),
      buildFaqSchema(PRICING_FAQS),
    ],
    content: `<div class="tp gp gx">${content}</div>`,
  });
}

export function renderFullPackagePricingPage() {
  const fullPackages = PRICING_PACKAGES.slice(1);
  const cardsHtml = fullPackages
    .map(
      (pkg, idx) => `
      <article class="pricing-card${pkg.featured ? ' is-featured' : ''}" data-reveal data-delay="${idx * 70}">
        <div>
          <div class="pricing-card__head">
            <span class="card__tag">${escapeHtml(pkg.badge)}</span>
            <h2>${escapeHtml(pkg.name)}</h2>
            <div class="pricing-card__price">
              <strong>${escapeHtml(pkg.price)}</strong>
              <span>${escapeHtml(pkg.unit)}</span>
            </div>
            <p class="card__desc">${escapeHtml(pkg.summary)}</p>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Hạng mục triển khai</span>
            <ul class="check-list">
              ${pkg.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Giá trị khách hàng đạt được</span>
            <ul class="outcome-list">
              ${pkg.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="pricing-card__footer">
          <a class="btn ${pkg.featured ? 'btn--primary' : 'btn--outline'}" href="/lien-he/">Đặt lịch tư vấn gói này</a>
        </div>
      </article>
    `
    )
    .join('');

  const content = `
    <section class="hero hero--compact" aria-labelledby="full-pricing-title">
      <div class="container" data-hero-step="1">
        <span class="eyebrow">Bảng giá GEO · Cặp trang song song</span>
        <h1 id="full-pricing-title">Báo giá dịch vụ GEO trọn gói</h1>
        <p class="hero__summary">
          <a href="/dich-vu-geo/goi-geo-tron-goi/">Chi tiết dịch vụ Gói GEO trọn gói →</a> · Lộ trình đồng bộ 90 ngày đưa thương hiệu vào câu trả lời AI Search.
        </p>
        <div class="btn-group">
          <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
          <a class="btn btn--outline" href="/dich-vu-geo/goi-geo-tron-goi/">Xem chi tiết dịch vụ</a>
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="full-tiers-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Gói triển khai toàn diện</span>
            <h2 id="full-tiers-title">So sánh gói GEO Growth &amp; GEO Enterprise</h2>
          </div>
        </div>
        <div class="grid-2">
          ${cardsHtml}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="roadmap-value-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Minh bạch từng giai đoạn</span>
            <h2 id="roadmap-value-title">Doanh nghiệp làm gì và đạt được gì trong 90 ngày?</h2>
          </div>
        </div>
        <div class="table-wrap" data-reveal data-delay="50">
          <table class="geo-table">
            <thead>
              <tr>
                <th scope="col">Giai đoạn</th>
                <th scope="col">Công việc triển khai</th>
                <th scope="col">Kết quả bàn giao</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Tháng 1</th>
                <td>Audit AI Visibility, dựng khung Silo, cài <code>llms.txt</code> &amp; mở AI crawler</td>
                <td>AI bot đọc sạch 100% trang trọng tâm, sửa dứt điểm lỗi chặn crawl</td>
              </tr>
              <tr>
                <th scope="row">Tháng 2</th>
                <td>Gắn đồ thị Schema Entity &amp; viết bài Answer-First 40–60 từ theo Topic Cluster</td>
                <td>Nội dung đủ chuẩn trích xuất câu trả lời ngắn trên Google AI &amp; Perplexity</td>
              </tr>
              <tr>
                <th scope="row">Tháng 3</th>
                <td>Digital PR brand mentions &amp; đo lường Share of Voice theo bộ prompt ngành</td>
                <td>Tăng trưởng tỷ lệ nhắc tên thương hiệu và lưu lượng giới thiệu từ AI Search</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="container">
        <div class="cta-banner" data-reveal>
          <div class="cta-banner__content">
            <h2>Sẵn sàng triển khai Gói GEO trọn gói?</h2>
            <p>Đặt lịch trao đổi để nhận đề xuất lộ trình và ngân sách tối ưu theo ngành của bạn.</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
            <a class="btn btn--outline" href="/bang-gia-geo/">Xem toàn bộ bảng giá</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Báo giá dịch vụ GEO trọn gói | Bảng giá GEO - ${SITE.brandName}`,
    description:
      'Báo giá dịch vụ GEO trọn gói từ 28.000.000₫/tháng: làm gì và đạt được gì trong 90 ngày về kỹ thuật llms.txt, Schema Entity, nội dung và trích dẫn AI.',
    canonicalPath: '/bang-gia-geo/goi-geo-tron-goi/',
    activePath: '/bang-gia-geo/',
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Bảng giá GEO', href: '/bang-gia-geo/' },
      { label: 'Gói GEO trọn gói', href: '/bang-gia-geo/goi-geo-tron-goi/' },
    ],
    schemas: [
      ...fullPackages.map((p) =>
        buildOfferSchema(p.name, p.priceNumeric, '/bang-gia-geo/goi-geo-tron-goi/', p.summary)
      ),
      buildFaqSchema(PRICING_FAQS),
    ],
    content: `<div class="tp gp gx">${content}</div>`,
  });
}
