import { SITE, SILO_GROUPS as ALL_SILO_GROUPS, SUPPORT_PAGES as ALL_SUPPORT_PAGES, TOOLS_NAV, isLiveHref } from '../data/site.mjs';
import { LOGO_SVG, TIEN_HEAD } from '../pages/tien-assets.mjs';
import { ROBOTS_META } from '../data/deployment.mjs';
import { ICONS } from '../data/icons.mjs';
import { renderLeadPopup } from './lead-popup.mjs';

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
    '@id': absoluteUrl('/#organization'),
    name: SITE.brandName,
    description: 'GEO PLUS cung cấp dịch vụ GEO (Generative Engine Optimization) cho doanh nghiệp: kiểm tra, cải thiện nội dung và kỹ thuật website để các công cụ AI hiểu đúng thương hiệu.',
    logo: { '@type': 'ImageObject', url: absoluteUrl('/assets/images/logo-geo-plus.png'), width: 512, height: 512 },
    ...(SITE.legalName ? { legalName: SITE.legalName } : {}),
    url: absoluteUrl('/'),
    ...(SITE.email ? { email: SITE.email } : {}),
    ...(SITE.phone && !/^0900[\s0]*$/.test(SITE.phone) ? { telephone: SITE.phone } : {}),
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
 * Chen breadcrumb vao dau hero (section dau tien cua trang) de nen hero tran lien len duoi header nhu Trang chu.
 * Moi trang co breadcrumb phai mo dau bang section .pxh, .thero hoac .c-hero.
 */
function placeBreadcrumbInHero(content, breadcrumbHtml, canonicalPath) {
  if (!breadcrumbHtml) return content;
  const hero = content.match(/<section\b[^>]*>/);
  if (!hero || !/class="[^"]*\b(pxh|thero|c-hero)\b/.test(hero[0])) {
    throw new Error(`${canonicalPath}: section dau tien phai la hero (.pxh, .thero, .c-hero) de dat breadcrumb`);
  }
  const at = hero.index + hero[0].length;
  return content.slice(0, at) + breadcrumbHtml + content.slice(at);
}

/**
 * Nhip mau section dung chung cho moi trang (xem src/assets/geo-theme.css).
 * Chi co 3 sac: "dark" (nen navy cua hero), "mist" va "light" (xanh lanh nhat).
 * Section toi lay theo danh sach / class san co, cac section sang tu xen ke mist - light,
 * nen them hoac bot section thi hai khoi sang ke nhau van khac mau.
 */
const TONED_SECTION = new Set(['gp-section', 'px-sec', 'gx-cta', 'summary', 'sec', 'section']);
const DARK_SECTION = new Set([
  'pf-clients', 'gx-problems', 'gs-section', 'pf-cases', 'gx-process', 'ts-stages-sec',
  'px-sec--dark', 'dark', 'px-sec--cta', 'gx-cta',
]);

/**
 * Trang chu chi co HAI tong, di theo cum y nghia chu khong theo tung section:
 *   trang = phan doc hieu (van de + dich vu / so sanh / vi sao + nganh / bai viet + hoi dap)
 *   navy  = phan trinh dien va keu goi (hero + khach hang / AI doc website / case study / quy trinh / CTA)
 * data-edge danh dau dau va cuoi moi cum trang de bo goc (xem muc 15 trong geo-theme.css).
 */
const HOME_WHITE = new Set(['gx-problems', 'gx-svc-section', 'gx-cmp-section', 'gx-why-section', 'gx-industries', 'gx-learn', 'px-sec--soft']);
const isHomeWhite = (cls) => cls.split(/\s+/).some((n) => HOME_WHITE.has(n));

function applyHomeTones(content) {
  const all = [...content.matchAll(/<section\b[^>]*?class="([^"]*)"/g)].map((m) => isHomeWhite(m[1]));
  let i = -1;
  return content.replace(/<section\b([^>]*?)class="([^"]*)"/g, (tag, before, cls) => {
    i += 1;
    if (!cls.split(/\s+/).some((n) => TONED_SECTION.has(n))) return tag;
    if (!all[i]) return `<section data-tone="dark"${before}class="${cls}"`;
    const edge = [!all[i - 1] && 'start', !all[i + 1] && 'end'].filter(Boolean).join(' ');
    return `<section data-tone="light"${edge ? ` data-edge="${edge}"` : ''}${before}class="${cls}"`;
  });
}

function applySectionTones(content, isHome = false) {
  if (isHome) return applyHomeTones(content);
  let light = false;
  return content.replace(/<section\b([^>]*?)class="([^"]*)"/g, (tag, before, cls) => {
    const names = cls.split(/\s+/);
    if (!names.some((n) => TONED_SECTION.has(n))) return tag;
    let tone = 'dark';
    if (!names.some((n) => DARK_SECTION.has(n))) {
      tone = light ? 'light' : 'mist';
      light = !light;
    }
    return `<section data-tone="${tone}"${before}class="${cls}"`;
  });
}

/** Gan nhan cot cho tung o cua .px-table: dien thoai xep moi dong thanh mot the, khong phai keo ngang. */
function labelTableCells(content) {
  return content.replace(/<table class="px-table">[\s\S]*?<\/table>/g, (table) => {
    const head = (table.match(/<thead>[\s\S]*?<\/thead>/) || [''])[0];
    const labels = [...head.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
    if (!labels.length) return table;
    return table.replace(/(<tbody>)([\s\S]*?)(<\/tbody>)/, (all, open, rows, close) => open + rows.replace(/<tr>([\s\S]*?)<\/tr>/g, (row, cells) => {
      let i = 0;
      return `<tr>${cells.replace(/<(th|td)\b/g, (tag, name) => {
        const label = labels[i++];
        return name === 'td' && label ? `<td data-label="${label.replace(/"/g, '&quot;')}"` : tag;
      })}</tr>`;
    }) + close);
  });
}

const CONTACT_HREF = '/lien-he/';
const CHEVRON =
  '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function isCurrentGroup(group, currentPath) {
  return group.href === currentPath || group.children.some((child) => child.href === currentPath);
}

/** Mui ten nho hien khi re chuot / focus vao mot muc menu con (bao hieu bam de di thang toi trang). */
const NAV_ARROW =
  '<svg class="nav-go" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const SOON_TAG = '<em class="nav-soon">Sắp có</em>';
const NAV_EXT =
  '<svg class="nav-ext" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>';

/**
 * Mot muc trong menu con: chi ten trang (khong mo ta dai). Trang dang co la link kem mui ten hien khi hover;
 * trang chua phat hanh hien ten mo + nhan "Sắp có", khong co link.
 */
function renderDropItem(item, currentPath, { hub = false, label = item.label } = {}) {
  const cls = hub ? 'nav-sub nav-hub' : 'nav-sub';
  const text = `<span class="nav-lbl">${escapeHtml(label)}</span>`;
  if (!isLiveHref(item.href)) {
    return `<span class="${cls} is-soon">${text}${SOON_TAG}</span>`;
  }
  const current = item.href === currentPath ? ' aria-current="page"' : '';
  return `<a class="${cls}" href="${escapeHtml(item.href)}"${current}>${text}${NAV_ARROW}</a>`;
}

/** Mot dich vu trong mega menu: icon nho + ten (+ nhan ngan), khong mo ta. Trang chua phat hanh hien "Sắp có", khong co link. */
function renderMegaCard(item, currentPath) {
  const live = isLiveHref(item.href);
  const icon = item.icon && ICONS[item.icon] ? `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[item.icon]}</svg>` : '';
  const badge = item.badge ? `<em class="mega-badge">${escapeHtml(item.badge)}</em>` : '';
  const inner = `<span class="mega-ico">${icon}</span><span class="nav-lbl">${escapeHtml(item.label)}</span>${live ? badge + NAV_ARROW : SOON_TAG}`;
  if (!live) return `<span class="mega-card is-soon">${inner}</span>`;
  const current = item.href === currentPath ? ' aria-current="page"' : '';
  return `<a class="mega-card" href="${escapeHtml(item.href)}"${current}>${inner}</a>`;
}

/** Mega menu gon cho nhom co menuSections (hien chi Dich vu GEO): luoi 2 cot theo nhom dich vu, dong cuoi dan toi hub va bang gia. */
function renderMegaDrop(group, id, currentPath) {
  const sections = group.menuSections
    .map((sec, i) => {
      const items = group.children.filter((child) => (child.section ?? 0) === i);
      if (!items.length) return '';
      return `<div class="mega-col"><p class="mega-t">${escapeHtml(sec.title)}</p><ul>${items
        .map((child) => `<li>${renderMegaCard(child, currentPath)}</li>`)
        .join('')}</ul></div>`;
    })
    .join('');
  return `<div class="nav-drop nav-mega" id="${id}"><div class="mega-grid">${sections}</div></div>`;
}

/**
 * Header dung chung (giao dien ban Audit): logo, du 6 nhom menu (moi nhom co menu con), nut Lien he.
 * Desktop: menu con gon tha xuong duoi tung muc. Man hinh hep: nut "Menu" mo ngan keo truot tu phai sang,
 * phan con ho ben trai la lop nen mo (.nav-scrim), bam vao do de dong. Dieu khien bang assets/tien/site.js.
 */
export function renderHeader(currentPath = '/') {
  // Cong cu mien phi: mot nut sang subdomain rieng (khong dropdown); chua co dia chi cong khai thi hien "Sắp có", khong link.
  const toolsHtml = TOOLS_NAV.href
    ? `<a class="nav-tools" href="${escapeHtml(TOOLS_NAV.href)}" target="_blank" rel="noopener">${escapeHtml(TOOLS_NAV.label)}${NAV_EXT}</a>`
    : `<span class="nav-tools is-soon" aria-disabled="true">${escapeHtml(TOOLS_NAV.label)}<em class="nav-soon">Sắp có</em></span>`;
  const groupsHtml = ALL_SILO_GROUPS.map((group) => {
    const id = `nav-${group.id}`;
    const mega = Array.isArray(group.menuSections);
    const top = `<div class="nav-trigger"><a class="nav-top" href="${escapeHtml(group.href)}${ROBOTS_META.startsWith('noindex') ? '?v=editorial-4services' : ''}"${group.href === currentPath ? ' aria-current="page"' : ''}>${escapeHtml(group.label)}</a><button class="nav-expand" type="button" aria-label="Mở danh mục ${escapeHtml(group.label)}" aria-expanded="false" aria-controls="${id}">${CHEVRON}</button></div>`;
    const drop = mega
      ? renderMegaDrop(group, id, currentPath)
      : `<div class="nav-drop" id="${id}">
            <ul>${[
              ...group.children.map((child) => `<li>${renderDropItem(child, currentPath)}</li>`),
            ].join('')}</ul>
          </div>`;
    return `
        <div class="nav-item${mega ? ' is-mega' : ''}${isCurrentGroup(group, currentPath) ? ' is-current' : ''}">
          ${top}
          ${drop}
        </div>`;
  }).join('');

  return `
    <a class="skip-link" href="#main-content">Chuyển đến nội dung chính</a>
    <header class="tp th">
      <div class="wrap">
        <a class="logo" href="/" aria-label="${escapeHtml(SITE.brandName)}, về trang chủ">${LOGO_SVG}<span>GEO <b>PLUS</b></span></a>
        <nav class="nav" id="site-nav" aria-label="Menu chính">
        <div class="nav-head"><span>Menu</span><button class="nav-close" type="button" aria-label="Đóng menu"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
        <a class="nav-home" href="/"${currentPath === '/' ? ' aria-current="page"' : ''}>Trang chủ</a>${groupsHtml}${toolsHtml}
        <a class="nav-cta" href="${CONTACT_HREF}"${currentPath === CONTACT_HREF ? ' aria-current="page"' : ''}>Nhận tư vấn GEO</a>
        </nav>
        <div class="nav-scrim" aria-hidden="true"></div>
        <a class="th-bar-cta" href="${CONTACT_HREF}"><i aria-hidden="true"></i>Tư vấn GEO</a>
        <button class="menu-btn" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="site-nav"><i aria-hidden="true"></i></button>
      </div>
    </header>
    <div class="th-float"><a class="th-float-cta" href="${CONTACT_HREF}"><i aria-hidden="true"></i>Nhận tư vấn GEO</a><button class="th-float-menu" type="button" aria-label="Hiện menu"><i aria-hidden="true"></i></button></div>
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
export function renderFooter({ homePhotoCredit = false } = {}) {
  // Cong cu mien phi xep chung cot voi Bang gia (cot ngan nhat) de cac cot can nhau.
  const toolsFoot = TOOLS_NAV.href
    ? `<p class="fh fh-next"><a href="${escapeHtml(TOOLS_NAV.href)}" target="_blank" rel="noopener">${escapeHtml(TOOLS_NAV.label)}</a></p>`
    : `<p class="fh fh-next">${escapeHtml(TOOLS_NAV.label)} <em class="foot-soon">Sắp có</em></p>`;
  // Tieu de cot la link toi trang tong quan cua nhom, nen khong lap lai dong "Tong quan ...".
  const groupsHtml = ALL_SILO_GROUPS.map(
    (group) => `
          <div class="foot-col">
            <p class="fh">${isLiveHref(group.href) ? `<a href="${escapeHtml(group.href)}">${escapeHtml(group.label)}</a>` : escapeHtml(group.label)}</p>
            <ul>${group.children.map(renderFootItem).join('')}</ul>${group.href === '/bang-gia-geo/' ? toolsFoot : ''}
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
        <div class="foot-main">
        <div class="foot-top">
          <svg class="foot-st" viewBox="0 0 150 130" aria-hidden="true" focusable="false"><g transform="rotate(-8 75 65)"><path d="M18 18 H132 a10 10 0 0 1 10 10 V82 a10 10 0 0 1 -10 10 H70 L44 114 V92 H18 a10 10 0 0 1 -10 -10 V28 a10 10 0 0 1 10 -10Z" fill="#fff" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 44 H108 M30 58 H88 M30 72 H100" stroke="#0f2230" stroke-width="3.5" stroke-linecap="round" opacity=".5"/><circle cx="124" cy="24" r="20" fill="#8fa8ff" stroke="#0f2230" stroke-width="3.5"/><path d="M114 24 L121 31 L134 16" fill="none" stroke="#0f2230" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>
          <div class="foot-brand">
            <a class="logo" href="/" aria-label="${escapeHtml(SITE.brandName)}, về trang chủ">${LOGO_SVG}<span>GEO <b>PLUS</b></span></a>
            <p>GEO PLUS kiểm tra thương hiệu trên AI, cải thiện nội dung và thông tin website, rồi báo cáo những thay đổi có thể đối chiếu.</p>
          </div>
          <div class="foot-reach">
            <ul class="foot-contact">
              ${SITE.email ? `<li><a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a></li>` : ''}
              ${SITE.phone && !/^0900[\s0]*$/.test(SITE.phone) ? `<li><a href="${escapeHtml(SITE.phoneHref)}">${escapeHtml(SITE.phone)}</a></li>` : ''}
              <li>${escapeHtml(SITE.address)}</li>
            </ul>
            <a class="foot-cta" href="${CONTACT_HREF}"><i aria-hidden="true"></i>Nhận tư vấn / báo giá</a>
          </div>
        </div>
        <nav class="foot-links" aria-label="Danh mục trang">${groupsHtml}
        </nav>
        </div>
        <div class="foot-bottom">
          <span>© 2026 ${escapeHtml(SITE.brandName)}. Bảo lưu mọi quyền.</span>
          <nav aria-label="Liên kết phụ">${supportHtml}<a href="/llms.txt">llms.txt</a><a href="/sitemap.xml">Sitemap</a></nav>
        </div>
        ${homePhotoCredit ? '<p class="foot-photo-credit">Ảnh minh họa: Carlos Muza, Kaitlyn Baker, Vitaly Gariev, Polina Kuzovkova, Jaykumar Bherwani, Long Chung, Rosemary Media, Nappy và Ben Spray / <a href="https://unsplash.com/license" rel="noopener">Unsplash</a>.</p>' : ''}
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
  // Keep the original homepage and Audit presentation, including their motion layer.
  const originalDesign = canonicalPath === '/' || canonicalPath === '/dich-vu-geo/audit-ai-visibility/';
  const extraScripts =
    content.includes('class="hv-canvas"') && !scripts.includes('home-hero.js')
      ? `${scripts}<script src="/assets/home-hero.js" defer></script>`
      : scripts;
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
<html lang="${escapeHtml(SITE.language)}" data-design="${originalDesign ? 'geo-original' : 'geo-editorial'}" data-type="service">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="page-type" content="service">
  <meta name="site-kind" content="other">
  <meta name="theme-color" content="#071529">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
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
  <link rel="stylesheet" href="/assets/styles.css">${TIEN_HEAD}${head}
  <link rel="stylesheet" href="/assets/premium.css">
  <link rel="stylesheet" href="/assets/px.css">
  <link rel="stylesheet" href="/assets/section-spacing.css">
  ${originalDesign ? '' : '<link rel="stylesheet" href="/assets/taste-design.css"><link rel="stylesheet" href="/assets/site-paper.css">'}
  <link rel="stylesheet" href="/assets/geo-theme.css">
  <link rel="stylesheet" href="/assets/lead-popup.css">
  ${schemaTags}
</head>
<body${originalDesign ? '' : ' class="geo-editorial"'} data-page="${canonicalPath === '/' ? 'home' : canonicalPath.split('/').filter(Boolean)[0]}">
  <div class="scroll-progress" aria-hidden="true"></div>
  ${renderHeader(canonicalPath)}
  <main id="main-content">
    ${placeBreadcrumbInHero(labelTableCells(applySectionTones(content, canonicalPath === '/')), renderBreadcrumb(breadcrumbs, { showOnHome: showBreadcrumbOnHome }), canonicalPath)}
  </main>
  ${renderFooter()}
  ${renderLeadPopup()}
  <script src="/assets/main.js" defer></script>
  <script src="/assets/tien/site.js" defer></script>${extraScripts}
  ${originalDesign ? '<script src="/assets/premium.js" defer></script><script src="/assets/px-motion.js" defer></script>' : '<script src="/assets/taste-design.js" defer></script><script src="/assets/px-motion.js" defer></script>'}
  <script src="/assets/lead-popup.js" defer></script>
</body>
</html>
`;
}
