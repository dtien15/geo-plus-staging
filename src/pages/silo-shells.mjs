import { SITE, SILO_GROUPS, GEO_SERVICES, SUPPORT_PAGES } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import {
  SPECIALIZED_SERVICE_PRICING,
  ECOSYSTEM_INDUSTRIES,
} from '../data/pricing.mjs';
import { renderLayout, escapeHtml, absoluteUrl } from '../components/layout.mjs';

/**
 * Tao cac trang con lai: He sinh thai (5 nganh theo hinh), 5 dich vu chuyen sau co bang gia tich hop, Kien thuc, Case study, Cong cu va trang ho tro.
 */
export function getShellPages() {
  const pages = [];
  const articleHrefSet = new Set(ARTICLES.map((a) => a.href));
  const customPaths = new Set([
    '/bang-gia-geo/',
    '/bang-gia-geo/audit-ai-visibility/',
    '/bang-gia-geo/goi-geo-tron-goi/',
  ]);

  // 1. Hub cua cac silo con lai (nhom 3, 4, 5, 6; nhom 2 da co pricing.mjs rieng)
  for (const group of SILO_GROUPS) {
    if (group.id === 'dich-vu-geo' || group.id === 'bang-gia-geo') continue;

    if (group.id === 'kien-thuc') {
      const articlesGridHtml = ARTICLES.map(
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
      ).join('');

      pages.push({
        path: group.href,
        render: () =>
          renderLayout({
            title: `${group.label} | ${SITE.brandName}`,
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
              },
            ],
            content: `
              <section class="hero hero--compact">
                <div class="container" data-hero-step="1">
                  <span class="eyebrow">Nhóm ${group.order} · ${escapeHtml(group.hubKeyword)}</span>
                  <h1>${escapeHtml(group.label)}</h1>
                  <p class="hero__summary">${escapeHtml(group.description)}</p>
                  <div class="btn-group">
                    <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
                    <a class="btn btn--outline" href="/dich-vu-geo/">Xem Dịch vụ GEO</a>
                  </div>
                </div>
              </section>
              <section class="section section--tint">
                <div class="container">
                  <div class="section__header" data-reveal>
                    <div>
                      <span class="eyebrow">Bài viết chuẩn GEO</span>
                      <h2>Tài liệu nền tảng &amp; hướng dẫn thực hành</h2>
                    </div>
                  </div>
                  <div class="grid-2">
                    ${articlesGridHtml}
                  </div>
                </div>
              </section>
            `,
          }),
      });
    } else {
      const childrenCards = group.children
        .map((child, idx) => {
          const industry = ECOSYSTEM_INDUSTRIES[child.href];
          const desc = industry
            ? industry.summary
            : `Thành phần thuộc nhóm ${group.label} trong cấu trúc Silo chuẩn GEO.`;
          return `
            <article class="card" data-reveal data-delay="${idx * 60}">
              <div>
                <span class="card__tag">${escapeHtml(group.label)}</span>
                <h3 style="margin-top:8px"><a href="${escapeHtml(child.href)}">${escapeHtml(child.label)}</a></h3>
                <p class="card__desc">${escapeHtml(desc)}</p>
              </div>
              <a class="card__more" href="${escapeHtml(child.href)}">Xem chi tiết →</a>
            </article>
          `;
        })
        .join('');

      pages.push({
        path: group.href,
        render: () =>
          renderLayout({
            title: `${group.label} | ${SITE.brandName}`,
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
              },
            ],
            content: `
              <section class="hero hero--compact">
                <div class="container" data-hero-step="1">
                  <span class="eyebrow">Nhóm ${group.order} · ${escapeHtml(group.hubKeyword)}</span>
                  <h1>${escapeHtml(group.label)}</h1>
                  <p class="hero__summary">${escapeHtml(group.description)}</p>
                  <div class="btn-group">
                    <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
                    <a class="btn btn--outline" href="/bang-gia-geo/">Xem Bảng giá GEO</a>
                  </div>
                </div>
              </section>
              <section class="section section--tint">
                <div class="container">
                  <div class="section__header" data-reveal>
                    <h2>Các mục trong ${escapeHtml(group.label)}</h2>
                  </div>
                  <div class="grid-3">
                    ${childrenCards}
                  </div>
                </div>
              </section>
            `,
          }),
      });
    }

    for (const child of group.children) {
      if (articleHrefSet.has(child.href) || customPaths.has(child.href)) continue;

      const industry = ECOSYSTEM_INDUSTRIES[child.href];
      if (industry) {
        pages.push({
          path: child.href,
          render: () =>
            renderLayout({
              title: `${industry.name} | Hệ sinh thái GEO - ${SITE.brandName}`,
              description: industry.summary,
              canonicalPath: child.href,
              activePath: group.href,
              breadcrumbs: [
                { label: 'Trang chủ', href: '/' },
                { label: group.label, href: group.href },
                { label: industry.name, href: child.href },
              ],
              content: `
                <section class="hero hero--compact">
                  <div class="container" data-hero-step="1">
                    <span class="eyebrow">Hệ sinh thái · ${escapeHtml(industry.name)}</span>
                    <h1>${escapeHtml(industry.headline)}</h1>
                    <p class="hero__summary">${escapeHtml(industry.summary)}</p>
                    <div class="btn-group">
                      <a class="btn btn--primary" href="${escapeHtml(industry.recommendedServiceHref)}">Xem dịch vụ phù hợp</a>
                      <a class="btn btn--outline" href="${escapeHtml(industry.recommendedPriceHref)}">Xem bảng giá</a>
                    </div>
                  </div>
                </section>
                <section class="section section--tint">
                  <div class="container grid-2">
                    <article class="card" data-reveal>
                      <div>
                        <span class="card__tag">Doanh nghiệp được làm gì</span>
                        <h2 style="margin-top:10px">Hạng mục triển khai theo ngành</h2>
                        <ul class="check-list">
                          ${industry.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
                        </ul>
                      </div>
                      <a class="card__more" href="${escapeHtml(industry.recommendedServiceHref)}">Chi tiết dịch vụ phù hợp ngành này →</a>
                    </article>

                    <article class="card" data-reveal data-delay="70">
                      <div>
                        <span class="card__tag">Khách hàng đạt được</span>
                        <h2 style="margin-top:10px">Giá trị đầu ra thực tế</h2>
                        <ul class="outcome-list" style="margin-top:12px">
                          ${industry.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
                        </ul>
                      </div>
                      <div class="card__actions" style="margin-top:14px">
                        <a class="btn btn--primary btn--sm" href="/lien-he/">Đặt lịch tư vấn</a>
                        <a class="btn btn--outline btn--sm" href="/he-sinh-thai/">Về Hệ sinh thái</a>
                      </div>
                    </article>
                  </div>
                </section>
              `,
            }),
        });
        continue;
      }

      pages.push({
        path: child.href,
        render: () =>
          renderLayout({
            title: `${child.label} | ${group.label} - ${SITE.brandName}`,
            description: `${child.label} thuộc nhóm ${group.label} trên hệ thống ${SITE.brandName}.`,
            canonicalPath: child.href,
            activePath: group.href,
            breadcrumbs: [
              { label: 'Trang chủ', href: '/' },
              { label: group.label, href: group.href },
              { label: child.label, href: child.href },
            ],
            content: `
              <section class="hero hero--compact">
                <div class="container" data-hero-step="1">
                  <span class="eyebrow">${escapeHtml(group.label)}</span>
                  <h1>${escapeHtml(child.label)}</h1>
                  <p class="hero__summary">
                    Nội dung thuộc nhóm <strong>${escapeHtml(group.label)}</strong>, kết nối đồng bộ với <a href="/dich-vu-geo/">Dịch vụ GEO</a> và <a href="/dich-vu-geo/audit-ai-visibility/">Audit AI Visibility</a>.
                  </p>
                  <div class="btn-group">
                    <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
                    <a class="btn btn--outline" href="${escapeHtml(group.href)}">Về ${escapeHtml(group.label)}</a>
                  </div>
                </div>
              </section>
            `,
          }),
      });
    }
  }

  // 2. Cac trang dich vu con lai trong Silo 1 (gom Goi tron goi + 5 dich vu co bang gia tich hop)
  for (const service of GEO_SERVICES) {
    if (service.slug === 'audit-ai-visibility') continue;

    const clusterList = service.clusters
      .map(
        (c) => `<li><a href="${escapeHtml(c.href)}">${escapeHtml(c.title)}</a></li>`
      )
      .join('');

    const inlinePrice = SPECIALIZED_SERVICE_PRICING[service.slug];

    pages.push({
      path: service.href,
      render: () =>
        renderLayout({
          title: `${service.name} | Dịch vụ GEO - ${SITE.brandName}`,
          description: service.shortDesc,
          canonicalPath: service.href,
          activePath: '/dich-vu-geo/',
          breadcrumbs: [
            { label: 'Trang chủ', href: '/' },
            { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
            { label: service.name, href: service.href },
          ],
          schemas: [
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.name,
              url: absoluteUrl(service.href),
              serviceType: service.keyword,
              description: service.shortDesc,
              provider: {
                '@type': 'Organization',
                name: SITE.brandName,
                url: absoluteUrl('/'),
              },
            },
          ],
          content: `
            <section class="hero hero--compact">
              <div class="container" data-hero-step="1">
                <span class="eyebrow">Dịch vụ GEO · ${escapeHtml(service.priorityTag)}</span>
                <h1>${escapeHtml(service.name)}</h1>
                <p class="hero__summary">${escapeHtml(service.shortDesc)}</p>
                <ul class="check-list">
                  ${service.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                </ul>
                <div class="btn-group">
                  <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn</a>
                  ${
                    service.hasSeparatePricePage
                      ? `<a class="btn btn--outline" href="${escapeHtml(service.priceHref)}">${escapeHtml(service.priceLabel)}</a>`
                      : `<a class="btn btn--outline" href="#bang-gia">Xem bảng giá trong trang</a>`
                  }
                  <a class="btn btn--outline" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
                </div>
              </div>
            </section>
            ${
              service.hasSeparatePricePage || !inlinePrice
                ? ''
                : `
            <section id="bang-gia" class="section section--tint">
              <div class="container">
                <div class="pricing-card is-featured" data-reveal>
                  <div>
                    <div class="pricing-card__head">
                      <span class="card__tag">Bảng giá tích hợp</span>
                      <h2>Chi phí triển khai ${escapeHtml(service.name)}</h2>
                      <div class="pricing-card__price">
                        <strong>${escapeHtml(inlinePrice.price)}</strong>
                        <span>${escapeHtml(inlinePrice.unit)}</span>
                      </div>
                    </div>
                    <div class="grid-2">
                      <div class="pricing-card__group">
                        <span class="pricing-card__label">Doanh nghiệp được làm gì</span>
                        <ul class="check-list">
                          ${inlinePrice.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
                        </ul>
                      </div>
                      <div class="pricing-card__group pricing-card__group--outcome">
                        <span class="pricing-card__label">Khách hàng đạt được</span>
                        <ul class="outcome-list">
                          ${inlinePrice.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="card__actions">
                    <a class="btn btn--primary btn--sm" href="/lien-he/">Nhận báo giá chi tiết</a>
                    <a class="btn btn--outline btn--sm" href="/case-study/">Xem kết quả thực tế</a>
                  </div>
                </div>
              </div>
            </section>
            `
            }
            <section class="section">
              <div class="container">
                <div class="card" data-reveal>
                  <div>
                    <h2>Bài viết liên quan</h2>
                    <ul class="card__links">
                      ${clusterList}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          `,
        }),
    });

    for (const cluster of service.clusters) {
      if (articleHrefSet.has(cluster.href)) continue;
      pages.push({
        path: cluster.href,
        render: () =>
          renderLayout({
            title: `${cluster.title} | Kiến thức GEO - ${SITE.brandName}`,
            description: `${cluster.title} — Hướng dẫn hỗ trợ cho dịch vụ ${service.name}.`,
            canonicalPath: cluster.href,
            activePath: '/kien-thuc/',
            breadcrumbs: [
              { label: 'Trang chủ', href: '/' },
              { label: 'Kiến thức GEO', href: '/kien-thuc/' },
              { label: cluster.title, href: cluster.href },
            ],
            content: `
              <section class="hero hero--compact">
                <div class="container" data-hero-step="1">
                  <span class="eyebrow">Hướng dẫn GEO</span>
                  <h1>${escapeHtml(cluster.title)}</h1>
                  <p class="hero__summary">
                    Tài liệu hỗ trợ cho <a href="${escapeHtml(service.href)}">${escapeHtml(service.keyword)}</a>. Kiểm tra hiện trạng website ngay với <a href="/dich-vu-geo/audit-ai-visibility/">dịch vụ audit AI visibility</a>.
                  </p>
                  <div class="btn-group">
                    <a class="btn btn--primary" href="${escapeHtml(service.href)}">Xem ${escapeHtml(service.name)}</a>
                    <a class="btn btn--outline" href="/dich-vu-geo/">Tất cả Dịch vụ GEO</a>
                  </div>
                </div>
              </section>
            `,
          }),
      });
    }
  }

  // Cac bai cluster cua Audit chua co trong ARTICLES
  const auditService = GEO_SERVICES.find((s) => s.slug === 'audit-ai-visibility');
  for (const cluster of auditService.clusters) {
    if (articleHrefSet.has(cluster.href)) continue;
    pages.push({
      path: cluster.href,
      render: () =>
        renderLayout({
          title: `${cluster.title} | Kiến thức GEO - ${SITE.brandName}`,
          description: `${cluster.title} — Hướng dẫn thuộc cụm chủ đề Audit AI Visibility.`,
          canonicalPath: cluster.href,
          activePath: '/kien-thuc/',
          breadcrumbs: [
            { label: 'Trang chủ', href: '/' },
            { label: 'Kiến thức GEO', href: '/kien-thuc/' },
            { label: cluster.title, href: cluster.href },
          ],
          content: `
            <section class="hero hero--compact">
              <div class="container" data-hero-step="1">
                <span class="eyebrow">Hướng dẫn · Audit AI Visibility</span>
                <h1>${escapeHtml(cluster.title)}</h1>
                <p class="hero__summary">
                  Tài liệu hỗ trợ trực tiếp cho <a href="/dich-vu-geo/audit-ai-visibility/">dịch vụ audit AI visibility</a>.
                </p>
                <div class="btn-group">
                  <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
                  <a class="btn btn--outline" href="/dich-vu-geo/">Về Dịch vụ GEO</a>
                </div>
              </div>
            </section>
          `,
        }),
    });
  }

  // 3. Cac trang ho tro ngoai silo (/ve-chung-toi/, /lien-he/, /chinh-sach/)
  for (const support of SUPPORT_PAGES) {
    pages.push({
      path: support.href,
      render: () =>
        renderLayout({
          title: `${support.label} | ${SITE.brandName}`,
          description: support.summary,
          canonicalPath: support.href,
          activePath: support.href,
          breadcrumbs: [
            { label: 'Trang chủ', href: '/' },
            { label: support.label, href: support.href },
          ],
          content: `
            <section class="hero hero--compact">
              <div class="container" data-hero-step="1">
                <span class="eyebrow">Thông tin doanh nghiệp</span>
                <h1>${escapeHtml(support.label)}</h1>
                <p class="hero__summary">
                  ${escapeHtml(support.summary)} ${SITE.email ? `Email: <a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a> · ` : ''}Hotline: <a href="${escapeHtml(SITE.phoneHref)}">${escapeHtml(SITE.phone)}</a>.
                </p>
                <div class="btn-group">
                  <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Đặt lịch Audit AI Visibility</a>
                  <a class="btn btn--outline" href="/bang-gia-geo/">Xem Bảng giá GEO</a>
                </div>
              </div>
            </section>
          `,
        }),
    });
  }

  const seen = new Set();
  return pages.filter((p) => {
    if (seen.has(p.path)) return false;
    seen.add(p.path);
    return true;
  });
}
