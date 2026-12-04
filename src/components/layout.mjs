import { SITE, SILO_GROUPS as ALL_SILO_GROUPS, SUPPORT_PAGES as ALL_SUPPORT_PAGES, isLiveHref } from '../data/site.mjs';

// Menu va footer chi hien muc co trang dang phat hanh (xem LIVE_ROUTES)
const SILO_GROUPS = ALL_SILO_GROUPS.map((group) => ({
  ...group,
  children: group.children.filter((child) => isLiveHref(child.href)),
})).filter((group) => isLiveHref(group.href) || group.children.length);
const SUPPORT_PAGES = ALL_SUPPORT_PAGES.filter((page) => isLiveHref(page.href));

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function absoluteUrl(path = '/') {
  const base = SITE.domain.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function buildBreadcrumbSchema(breadcrumbs = []) {
  if (!breadcrumbs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandName,
    legalName: SITE.legalName,
    url: absoluteUrl('/'),
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
    knowsAbout: [
      'Generative Engine Optimization (GEO)',
      'AI Visibility Audit',
      'Schema.org & Entity Optimization',
      'llms.txt & AI Crawlers',
      'Digital PR & Brand Mentions',
    ],
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Breadcrumb dung chung cho toan website, khop 100% voi cau truc URL silo va BreadcrumbList JSON-LD.
 */
export function renderBreadcrumb(breadcrumbs = [], { showOnHome = false } = {}) {
  if (!breadcrumbs.length) return '';
  if (breadcrumbs.length === 1 && !showOnHome) return '';

  const itemsHtml = breadcrumbs
    .map((crumb, index) => {
      const isLast = index === breadcrumbs.length - 1;
      if (isLast) {
        return `<li class="breadcrumb__item" aria-current="page"><span>${escapeHtml(crumb.label)}</span></li>`;
      }
      return `<li class="breadcrumb__item"><a href="${escapeHtml(crumb.href)}">${escapeHtml(crumb.label)}</a></li>`;
    })
    .join('');

  return `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <div class="container">
        <ol class="breadcrumb__list">
          ${itemsHtml}
        </ol>
      </div>
    </nav>
  `;
}

/**
 * Header dung chung voi menu 6 nhom silo da thong nhat + CTA dat lich tu van.
 */
export function renderHeader(activePath = '/') {
  const navItemsHtml = SILO_GROUPS.map((group) => {
    const isActive =
      activePath === group.href ||
      (group.href !== '/' && activePath.startsWith(group.href));

    const childrenHtml = group.children
      .map((child) => {
        const badge = child.badge
          ? `<span class="nav-dropdown__badge">${escapeHtml(child.badge)}</span>`
          : '';
        return `
          <li>
            <a class="nav-dropdown__link${child.featured ? ' is-featured' : ''}" href="${escapeHtml(child.href)}">
              <span>${escapeHtml(child.label)}</span>
              ${badge}
            </a>
          </li>
        `;
      })
      .join('');

    return `
      <li class="nav__item has-dropdown${isActive ? ' is-active' : ''}">
        <div class="nav__trigger-wrap">
          <a class="nav__link" href="${escapeHtml(group.href)}"${isActive ? ' aria-current="page"' : ''}>
            ${escapeHtml(group.label)}
          </a>
          <button
            class="nav__submenu-toggle"
            type="button"
            aria-expanded="false"
            aria-label="Mở menu con ${escapeHtml(group.label)}"
          >
            <span aria-hidden="true">▾</span>
          </button>
        </div>
        <ul class="nav-dropdown" aria-label="Danh mục ${escapeHtml(group.label)}">
          ${childrenHtml}
        </ul>
      </li>
    `;
  }).join('');

  return `
    <a class="skip-link" href="#main-content">Chuyển đến nội dung chính</a>
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="/" aria-label="${escapeHtml(SITE.brandName)} - Trang chủ">
          <span class="brand__mark" aria-hidden="true">GEO</span>
          <strong class="brand__name">${escapeHtml(SITE.brandName)}</strong>
        </a>

        <button
          class="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="primary-navigation"
          aria-label="Mở hoặc đóng menu điều hướng"
        >
          Menu
        </button>

        <nav id="primary-navigation" class="primary-nav" aria-label="Menu chính 6 nhóm GEO">
          <ul class="nav__list">
            ${navItemsHtml}
          </ul>
          <div class="site-header__actions">
            <a class="btn btn--primary btn--sm" href="/lien-he/">Đặt lịch tư vấn</a>
          </div>
        </nav>
      </div>
    </header>
  `;
}

/**
 * Footer dung chung gom 6 nhom silo, trang ho tro va thong tin NAP dong bo.
 */
export function renderFooter() {
  const groupsHtml = SILO_GROUPS.map((group) => {
    const linksHtml = group.children
      .slice(0, 3)
      .map(
        (child) =>
          `<li><a href="${escapeHtml(child.href)}">${escapeHtml(child.label)}</a></li>`
      )
      .join('');

    return `
      <div class="footer-col">
        <h3 class="footer-col__title">
          <a href="${escapeHtml(group.href)}">${escapeHtml(group.order)}. ${escapeHtml(group.label)}</a>
        </h3>
        <ul class="footer-col__list">
          ${linksHtml}
        </ul>
      </div>
    `;
  }).join('');

  const supportHtml = SUPPORT_PAGES.map(
    (page) => `<li><a href="${escapeHtml(page.href)}">${escapeHtml(page.label)}</a></li>`
  ).join('');

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__top">
          <div class="footer-brand">
            <a class="brand" href="/">
              <span class="brand__mark" aria-hidden="true">GEO</span>
              <strong class="brand__name">${escapeHtml(SITE.brandName)}</strong>
            </a>
            <p class="footer-brand__desc">
              Giải pháp tối ưu hiển thị và trích dẫn thương hiệu trên ChatGPT, Perplexity &amp; Google AI Overviews.
            </p>
            <p class="footer-contact">
              <a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a> ·
              <a href="${escapeHtml(SITE.phoneHref)}">${escapeHtml(SITE.phone)}</a> ·
              ${escapeHtml(SITE.address)}
            </p>
          </div>

          <div class="footer-grid" aria-label="Sơ đồ 6 nhóm nội dung website">
            ${groupsHtml}
          </div>
        </div>

        <div class="site-footer__bottom">
          <p class="site-footer__copy">© 2026 ${escapeHtml(SITE.brandName)}. Bảo lưu mọi quyền.</p>
          <ul class="footer-support-links" aria-label="Trang hỗ trợ">
            ${supportHtml}
            <li><a href="/llms.txt">llms.txt</a></li>
            <li><a href="/sitemap.xml">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  `;
}

export function renderLayout({
  title,
  description,
  canonicalPath = '/',
  activePath = '/',
  ogImage = '/assets/images/hero-geo.jpg',
  breadcrumbs = [],
  showBreadcrumbOnHome = false,
  schemas = [],
  content = '',
  head = '',
  scripts = '',
}) {
  const canonicalUrl = absoluteUrl(canonicalPath);
  const ogImageUrl = absoluteUrl(ogImage);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const allSchemas = [
    ...schemas,
    ...(breadcrumbs.length > 1 && breadcrumbSchema ? [breadcrumbSchema] : []),
  ].filter(Boolean);

  const schemaTags = allSchemas
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
    )
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="${escapeHtml(SITE.language)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${escapeHtml(SITE.locale)}">
  <meta property="og:site_name" content="${escapeHtml(SITE.brandName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}">
  <script>document.documentElement.classList.add('js-motion');</script>
  <link rel="stylesheet" href="/assets/styles.css">${head}
  ${schemaTags}
</head>
<body>
  <div class="scroll-progress" aria-hidden="true"></div>
  ${renderHeader(activePath)}
  ${renderBreadcrumb(breadcrumbs, { showOnHome: showBreadcrumbOnHome })}
  <main id="main-content">
    ${content}
  </main>
  ${renderFooter()}
  <script src="/assets/main.js" defer></script>${scripts}
</body>
</html>
`;
}
