import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { ECOSYSTEM_INDUSTRIES } from '../data/pricing.mjs';
import { renderLayout, escapeHtml, absoluteUrl } from '../components/layout.mjs';

const INDUSTRY_MATRIX = [
  {
    href: '/giai-phap/thuong-mai-dien-tu/',
    name: 'Thương mại điện tử',
    aiNeed: 'So sánh sản phẩm, thông số, chính sách bảo hành & đánh giá thật',
    schemaFocus: 'Product, Offer, AggregateRating, FAQPage',
    challenge: 'Mô tả sản phẩm ngắn hoặc trùng lặp từ nhà sản xuất khiến AI bỏ qua khi gợi ý mua sắm.',
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    serviceLabel: 'Gói GEO trọn gói',
  },
  {
    href: '/giai-phap/du-lich-khach-san/',
    name: 'Du lịch – khách sạn',
    aiNeed: 'Lịch trình gợi ý, vị trí, tiện ích phòng, trải nghiệm địa phương',
    schemaFocus: 'Hotel, LocalBusiness, TouristAttraction',
    challenge: 'Thông tin phụ thuộc vào OTA, website chính thiếu dữ liệu điểm đến và bảng giá rõ ràng.',
    serviceHref: '/dich-vu-geo/audit-ai-visibility/',
    serviceLabel: 'Audit AI Visibility',
  },
  {
    href: '/giai-phap/giao-duc-y-te/',
    name: 'Giáo dục · Y tế',
    aiNeed: 'Xác thực chuyên môn tác giả, cơ sở kiểm chứng, quy trình minh bạch',
    schemaFocus: 'Person, EducationalOrganization, MedicalOrganization',
    challenge: 'Nhóm nội dung YMYL đòi hỏi tín hiệu E-E-A-T và hồ sơ chuyên gia chặt chẽ để AI tin cậy.',
    serviceHref: '/dich-vu-geo/schema-entity/',
    serviceLabel: 'Schema & Entity',
  },
  {
    href: '/giai-phap/b2b-saas/',
    name: 'B2B / SaaS',
    aiNeed: 'So sánh tính năng, tích hợp API, tài liệu kỹ thuật và case thực tế',
    schemaFocus: 'SoftwareApplication, TechArticle, Organization',
    challenge: 'Tài liệu sản phẩm rời rạc hoặc ẩn sau SPA khiến AI crawler khó lập chỉ mục tính năng cốt lõi.',
    serviceHref: '/dich-vu-geo/llms-txt-crawl-ai/',
    serviceLabel: 'llms.txt & crawl AI',
  },
  {
    href: '/giai-phap/bat-dong-san-tai-chinh/',
    name: 'Bất động sản · Tài chính',
    aiNeed: 'Thông số dự án, pháp lý, điều kiện dịch vụ và độ chính xác số liệu',
    schemaFocus: 'FinancialProduct, RealEstateListing, Organization',
    challenge: 'Số liệu dễ bị AI tổng hợp sai lệch nếu thiếu bảng dữ liệu chuẩn và nguồn báo chí uy tín.',
    serviceHref: '/dich-vu-geo/digital-pr-brand-mentions/',
    serviceLabel: 'Digital PR & brand mentions',
  },
];

export function renderEcosystemHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'he-sinh-thai');

  const cardsHtml = INDUSTRY_MATRIX.map(
    (item, idx) => `
      <article class="gp-module" data-reveal data-delay="${idx * 55}">
        <div class="gp-module-top">
          <span class="gp-module-icon" aria-hidden="true">${['▤', '◎', '✦', '⌘', '◇'][idx]}</span>
          <span>Lĩnh vực 0${idx + 1}</span>
        </div>
        <h3><a href="${escapeHtml(item.href)}">${escapeHtml(item.name)}</a></h3>
        <p class="gp-module-tag">${escapeHtml(item.aiNeed)}</p>
        <p style="font-size:14.5px;margin-bottom:16px">${escapeHtml(item.challenge)}</p>
        <dl style="margin-top:auto">
          <div>
            <dt>Trọng tâm thực thể</dt>
            <dd><code>${escapeHtml(item.schemaFocus)}</code></dd>
          </div>
          <div>
            <dt>Hướng khởi đầu</dt>
            <dd><a href="${escapeHtml(item.serviceHref)}">${escapeHtml(item.serviceLabel)}</a></dd>
          </div>
        </dl>
        <a href="${escapeHtml(item.href)}">Xem giải pháp ${escapeHtml(item.name)} →</a>
      </article>
    `
  ).join('');

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">HỆ SINH THÁI GEO THEO NGÀNH</p>
          <h1 id="h1">Hệ sinh thái giải pháp<br><span>theo 5 lĩnh vực trọng điểm.</span></h1>
        </div>
        <div>
          <p>Mỗi ngành có cách người mua đặt câu hỏi và tiêu chuẩn kiểm chứng nguồn khác nhau trên AI Search. Chọn lĩnh vực của doanh nghiệp để xem cấu trúc thực thể, nội dung và hạng mục ưu tiên.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/audit-ai-visibility/">Audit AI Visibility</a>
            <a class="gp-text-link" href="/bang-gia-geo/">Xem bảng giá GEO</a>
          </div>
        </div>
      </div>
      <nav class="gp-shell gp-service-index" aria-label="5 lĩnh vực trong Hệ sinh thái">
        ${INDUSTRY_MATRIX.map((i) => `<a href="${escapeHtml(i.href)}">${escapeHtml(i.name)}</a>`).join('')}
      </nav>
    </section>

    <section class="gp-section gp-soft" aria-labelledby="eco-grid-title">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">CẤU TRÚC THEO NGÀNH</p>
            <h2 id="eco-grid-title">5 nhóm doanh nghiệp<br>trong hệ sinh thái GEO PLUS</h2>
          </div>
          <p>Kết nối dữ liệu đặc thù ngành với cấu trúc nội dung, Schema.org và giải pháp triển khai phù hợp.</p>
        </div>
        <div class="gp-module-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>

    <section class="gp-section">
      <div class="gp-shell gp-service-close" data-reveal>
        <div>
          <p class="gp-eyebrow">KIỂM TRA HIỆN TRẠNG NGÀNH</p>
          <h2>Doanh nghiệp bạn nằm trong lĩnh vực nào?</h2>
          <p>Bắt đầu bằng đợt kiểm tra bộ prompt đặc thù ngành để biết AI đang nhắc tên ai và vì sao.</p>
        </div>
        <a class="gp-button" href="/lien-he/">Nhận tư vấn theo ngành</a>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `${group.label} | 5 Lĩnh vực triển khai GEO - ${SITE.brandName}`,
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

export function renderIndustryPage(href) {
  const industry = ECOSYSTEM_INDUSTRIES[href];
  const meta = INDUSTRY_MATRIX.find((m) => m.href === href);
  const siblings = INDUSTRY_MATRIX.filter((m) => m.href !== href);

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">HỆ SINH THÁI · ${escapeHtml(industry.name.toUpperCase())}</p>
          <h1 id="h1">${escapeHtml(industry.headline)}</h1>
        </div>
        <div>
          <p>${escapeHtml(industry.summary)}</p>
          <div class="gp-actions">
            <a class="gp-button" href="${escapeHtml(industry.recommendedServiceHref)}">Xem dịch vụ phù hợp</a>
            <a class="gp-text-link" href="${escapeHtml(industry.recommendedPriceHref)}">Xem bảng giá</a>
          </div>
        </div>
      </div>
      <nav class="gp-shell gp-service-index" aria-label="Điều hướng ngành">
        <a href="#thuc-hien">Hạng mục triển khai</a>
        <a href="#ket-qua">Giá trị đạt được</a>
        <a href="#linh-vuc-khac">Lĩnh vực khác</a>
      </nav>
    </section>

    <section class="gp-section" id="thuc-hien">
      <div class="gp-shell">
        <div class="grid-2">
          <article class="pricing-card is-featured" data-reveal>
            <div>
              <div class="pricing-card__head">
                <span class="card__tag">Doanh nghiệp được làm gì</span>
                <h2>Hạng mục trọng tâm cho ${escapeHtml(industry.name)}</h2>
                <p class="card__desc">${escapeHtml(meta ? meta.challenge : '')}</p>
              </div>
              <div class="pricing-card__group">
                <span class="pricing-card__label">Phạm vi triển khai</span>
                <ul class="check-list">
                  ${industry.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
                  ${meta ? `<li>Chuẩn hóa Schema đặc thù: <code>${escapeHtml(meta.schemaFocus)}</code></li>` : ''}
                </ul>
              </div>
            </div>
            <div class="pricing-card__footer">
              <a class="btn btn--primary" href="${escapeHtml(industry.recommendedServiceHref)}">Xem chi tiết dịch vụ đề xuất</a>
            </div>
          </article>

          <article class="pricing-card" id="ket-qua" data-reveal data-delay="70">
            <div>
              <div class="pricing-card__head">
                <span class="card__tag">Khách hàng đạt được</span>
                <h2>Giá trị đầu ra thực tế</h2>
                <p class="card__desc">Tập trung giải quyết truy vấn có ý định tìm kiếm cao: <em>${escapeHtml(meta ? meta.aiNeed : '')}</em>.</p>
              </div>
              <div class="pricing-card__group pricing-card__group--outcome">
                <span class="pricing-card__label">Kết quả mục tiêu</span>
                <ul class="outcome-list">
                  ${industry.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
                  <li>Đo lường định kỳ bằng bộ câu hỏi đặc thù ngành trên 4 nền tảng AI</li>
                </ul>
              </div>
            </div>
            <div class="pricing-card__footer">
              <a class="btn btn--outline" href="${escapeHtml(industry.recommendedPriceHref)}">Xem bảng giá tương ứng</a>
              <div class="pricing-card__sublinks">
                <a href="/lien-he/">Đặt lịch tư vấn riêng cho ngành</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft" id="linh-vuc-khac">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">HỆ SINH THÁI</p>
            <h2>Khám phá các lĩnh vực khác</h2>
          </div>
          <a class="gp-text-link" href="/he-sinh-thai/">Về tổng quan Hệ sinh thái →</a>
        </div>
        <div class="grid-2">
          ${siblings
            .map(
              (s) => `
              <article class="card" data-reveal>
                <div>
                  <span class="card__tag">Hệ sinh thái</span>
                  <h3 style="margin-top:8px"><a href="${escapeHtml(s.href)}">${escapeHtml(s.name)}</a></h3>
                  <p class="card__desc">${escapeHtml(s.aiNeed)}</p>
                </div>
                <a class="card__more" href="${escapeHtml(s.href)}">Xem chi tiết →</a>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `${industry.name} | Hệ sinh thái GEO - ${SITE.brandName}`,
    description: industry.summary,
    canonicalPath: href,
    activePath: '/he-sinh-thai/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Hệ sinh thái', href: '/he-sinh-thai/' },
      { label: industry.name, href: href },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: industry.headline,
        url: absoluteUrl(href),
        description: industry.summary,
      },
    ],
    content,
  });
}
