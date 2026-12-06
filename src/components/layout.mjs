import { SITE, SILO_GROUPS as ALL_SILO_GROUPS, SUPPORT_PAGES as ALL_SUPPORT_PAGES, isLiveHref } from '../data/site.mjs';
import { TIEN_HEAD, LOGO_SVG } from '../pages/tien-assets.mjs';
import { ROBOTS_META } from '../data/deployment.mjs';
import { ICONS } from '../data/icons.mjs';

// Menu va footer hien du 6 nhom; trang chua phat hanh hien ten binh thuong, khong dan toi trang 404.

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
    ...(SITE.legalName ? { legalName: SITE.legalName } : {}),
    url: absoluteUrl('/'),
    ...(SITE.email ? { email: SITE.email } : {}),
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

const CONTACT_HREF = '/lien-he/';
const CHEVRON =
  '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function isCurrentGroup(group, currentPath) {
  return group.href === currentPath || group.children.some((child) => child.href === currentPath);
}

/**
 * Mot muc trong menu con: trang dang co thi la link, trang chua co thi hien ten binh thuong.
 */
function renderDropItem(item, currentPath, { hub = false, description = '' } = {}) {
  const cls = hub ? 'nav-hub' : 'nav-sub';
  const inner = hub
    ? `<b>${escapeHtml(item.label)}</b>${description ? `<small>${escapeHtml(description)}</small>` : ''}`
    : escapeHtml(item.label);
  if (!isLiveHref(item.href)) {
    return `<span class="${cls}">${inner}</span>`;
  }
  const current = item.href === currentPath ? ' aria-current="page"' : '';
  return `<a class="${cls}" href="${escapeHtml(item.href)}"${current}>${inner}</a>`;
}

/** The dich vu trong mega menu: icon + ten + nhan + mo ta ngan. Trang chua phat hanh hien "Sắp có", khong co link. */
function renderMegaCard(item, currentPath) {
  const live = isLiveHref(item.href);
  const badge = item.badge ? `<em class="mega-badge">${escapeHtml(item.badge)}</em>` : '';
  const soon = live ? '' : '<em class="mega-soon">Sắp có</em>';
  const inner = `<span class="mega-ico">${item.icon && ICONS[item.icon] ? `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[item.icon]}</svg>` : ''}</span><span class="mega-txt"><b>${escapeHtml(item.label)}${badge}${soon}</b>${item.desc ? `<small>${escapeHtml(item.desc)}</small>` : ''}</span>`;
  if (!live) return `<span class="mega-card is-soon">${inner}</span>`;
  const current = item.href === currentPath ? ' aria-current="page"' : '';
  return `<a class="mega-card" href="${escapeHtml(item.href)}"${current}>${inner}</a>`;
}

/** Mega menu cho nhom co menuSections (hien chi Dich vu GEO): dich vu xep theo nhom, du cho nhieu dich vu ve sau. */
function renderMegaDrop(group, id, currentPath) {
  const sections = group.menuSections
    .map((sec, i) => {
      const items = group.children.filter((child) => (child.section ?? 0) === i);
      if (!items.length) return '';
      return `<div class="mega-col${sec.featured ? ' is-featured' : ''}"><p class="mega-t">${escapeHtml(sec.title)}</p><ul>${items
        .map((child) => `<li>${renderMegaCard(child, currentPath)}</li>`)
        .join('')}</ul></div>`;
    })
    .join('');
  const hubLive = isLiveHref(group.href);
  const all = hubLive ? `<a class="mega-all" href="${escapeHtml(group.href)}">Xem tất cả ${escapeHtml(group.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : '';
  const price = isLiveHref('/bang-gia-geo/') ? `<a href="/bang-gia-geo/">Xem Bảng giá GEO</a>` : '';
  return `<div class="nav-drop nav-mega" id="${id}">
            <div class="mega-head">${renderDropItem(group, currentPath, { hub: true, description: group.description })}${all}</div>
            <div class="mega-grid">${sections}</div>
            <div class="mega-foot"><span>Chưa rõ nên bắt đầu từ đâu? Kể cho chúng tôi tình hình hiện tại của thương hiệu.</span><span class="mega-foot-links">${price}<a class="mega-cta" href="${CONTACT_HREF}">Nhận tư vấn</a></span></div>
          </div>`;
}

/**
 * Header dung chung (giao dien ban Audit): logo, du 6 nhom menu (moi nhom co menu con), nut Lien he.
 * Tren man hinh hep menu thu vao nut "Menu"; cac nhom mo/dong bang assets/tien/site.js.
 */
export function renderHeader(currentPath = '/') {
  const groupsHtml = ALL_SILO_GROUPS.map((group) => {
    const id = `nav-${group.id}`;
    const children = group.children
      .map((child) => `<li>${renderDropItem(child, currentPath)}</li>`)
      .join('');
    const mega = Array.isArray(group.menuSections);
    const top = `<button class="nav-top" type="button" aria-expanded="false" aria-controls="${id}">${escapeHtml(group.label)}${CHEVRON}</button>`;
    if (mega) {
      return `
        <div class="nav-item is-mega${isCurrentGroup(group, currentPath) ? ' is-current' : ''}">
          ${top}
          ${renderMegaDrop(group, id, currentPath)}
        </div>`;
    }
    return `
        <div class="nav-item${isCurrentGroup(group, currentPath) ? ' is-current' : ''}">
          ${top}
          <div class="nav-drop" id="${id}">
            ${renderDropItem(group, currentPath, { hub: true, description: group.description })}
            <ul>${children}</ul>
          </div>
        </div>`;
  }).join('');

  return `
    <a class="skip-link" href="#main-content">Chuyển đến nội dung chính</a>
    <header class="tp th">
      <div class="wrap">
        <a class="logo" href="/" aria-label="${escapeHtml(SITE.brandName)}, về trang chủ">${LOGO_SVG}<span>GEO <b>PLUS</b></span></a>
        <nav class="nav" id="site-nav" aria-label="Menu chính">
        <a class="nav-home" href="/"${currentPath === '/' ? ' aria-current="page"' : ''}>Trang chủ</a>${groupsHtml}
        <a class="nav-cta" href="${CONTACT_HREF}"${currentPath === CONTACT_HREF ? ' aria-current="page"' : ''}>Liên hệ</a>
        </nav>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav"><i aria-hidden="true"></i>Menu</button>
      </div>
    </header>
  `;
}

/** Muc trong footer: link neu trang dang co, chu mo neu trang chua co. */
function renderFootItem(item) {
  if (!isLiveHref(item.href)) {
    return `<li><span>${escapeHtml(item.label)}</span></li>`;
  }
  return `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`;
}

/**
 * Footer dung chung (giao dien ban Audit): thuong hieu, lien he, du 6 nhom trang va trang ho tro.
 */
export function renderFooter() {
  const groupsHtml = ALL_SILO_GROUPS.map(
    (group) => `
          <div>
            <p class="fh">${escapeHtml(group.label)}</p>
            <ul>${[{ label: `Tổng quan ${group.label}`, href: group.href }, ...group.children].map(renderFootItem).join('')}</ul>
          </div>`
  ).join('');

  const supportHtml = ALL_SUPPORT_PAGES.map((page) =>
    isLiveHref(page.href)
      ? `<a href="${escapeHtml(page.href)}">${escapeHtml(page.label)}</a>`
      : `<span>${escapeHtml(page.label)}</span>`
  ).join('');

  return `
    <footer class="tp tf">
      <div class="wrap">
        <div class="foot-top">
          <div class="foot-brand">
            <a class="logo" href="/" aria-label="${escapeHtml(SITE.brandName)}, về trang chủ">${LOGO_SVG}<span>GEO <b>PLUS</b></span></a>
            <p>Dịch vụ GEO giúp thương hiệu được ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc tên và trích dẫn.</p>
          </div>
          <div class="foot-reach">
            <ul class="foot-contact">
              ${SITE.email ? `<li><a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a></li>` : ''}
              <li><a href="${escapeHtml(SITE.phoneHref)}">${escapeHtml(SITE.phone)}</a></li>
              <li>${escapeHtml(SITE.address)}</li>
            </ul>
            <a class="tbtn light" href="${CONTACT_HREF}">Nhận tư vấn / báo giá</a>
          </div>
        </div>
        <nav class="foot-links" aria-label="Danh mục trang">${groupsHtml}
        </nav>
        <div class="foot-bottom">
          <span>© 2026 ${escapeHtml(SITE.brandName)}. Bảo lưu mọi quyền.</span>
          <nav aria-label="Liên kết phụ">${supportHtml}<a href="/llms.txt">llms.txt</a><a href="/sitemap.xml">Sitemap</a></nav>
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
  <meta name="robots" content="${ROBOTS_META}">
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
  <link rel="stylesheet" href="/assets/styles.css">${TIEN_HEAD}${head}
  <link rel="stylesheet" href="/assets/premium.css">
  <link rel="stylesheet" href="/assets/px.css">
  ${schemaTags}
</head>
<body>
  <div class="scroll-progress" aria-hidden="true"></div>
  ${renderHeader(canonicalPath)}
  ${renderBreadcrumb(breadcrumbs, { showOnHome: showBreadcrumbOnHome })}
  <main id="main-content">
    ${content}
  </main>
  ${renderFooter()}
  <script src="/assets/main.js" defer></script>
  <script src="/assets/tien/site.js" defer></script>${scripts}
  <script src="/assets/premium.js" defer></script>
  ${content.includes('class="px') ? '<script src="/assets/px-motion.js" defer></script>' : ''}
</body>
</html>
`;
}
