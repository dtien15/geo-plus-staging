import { prepareHtml, publicPath, ALLOW_INDEX } from '../src/data/deployment.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  SITE,
  SILO_GROUPS,
  GEO_SERVICES,
  SUPPORT_PAGES,
  LIVE_ROUTES,
  REDIRECTS,
  isLiveHref,
} from '../src/data/site.mjs';
import { ARTICLES } from '../src/data/articles.mjs';
import { absoluteUrl } from '../src/components/layout.mjs';
import { renderHomePage } from '../src/pages/home.mjs';
import { renderServicesHubPage } from '../src/pages/services-hub.mjs';
import { renderAuditServicePage } from '../src/pages/audit-service.mjs';
import {
  renderPricingHubPage,
  renderAuditPricingPage,
  renderFullPackagePricingPage,
} from '../src/pages/pricing.mjs';
import { renderArticlePage } from '../src/pages/articles.mjs';
import { getShellPages } from '../src/pages/silo-shells.mjs';
import { renderContactPage } from '../src/pages/contact.mjs';
import { renderEcosystemHubPage, renderIndustryPage } from '../src/pages/ecosystem.mjs';
import {
  renderKnowledgeHubPage,
  renderKnowledgeBasicsPage,
  renderKnowledgePlatformsPage,
  renderKnowledgeGuidesPage,
  renderKnowledgeResearchPage,
} from '../src/pages/knowledge.mjs';
import {
  renderCaseStudyHubPage,
  renderCaseStudySectorPage,
  renderCaseStudyMarketPage,
  renderCaseStudyReviewPage,
} from '../src/pages/case-study.mjs';
import {
  renderToolsHubPage,
  renderVisibilityToolPage,
  renderLlmsToolPage,
  renderSchemaToolPage,
} from '../src/pages/tools.mjs';
import {
  renderServiceDetailPage,
  renderAboutPage,
  renderPolicyPage,
} from '../src/pages/service-details.mjs';

// Nut va link "xem them" tro toi trang chua co thi bo han; link trong cau van thanh chu thuong.
const CTA_LINK_CLASS = /\b(btn|tbtn|card__more)\b/;

export const DEAD_LINKS = new Map();

function unlinkDeadAnchors(html, page = '') {
  return html.replace(
    /<a\b([^>]*?)\s+href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (match, before, href, after, inner) => {
      if (isLiveHref(href)) return match;
      const list = DEAD_LINKS.get(page) || new Set();
      list.add(href);
      DEAD_LINKS.set(page, list);
      const attrs = `${before}${after}`;
      if (CTA_LINK_CLASS.test(attrs)) return '';
      return `<span${attrs}>${inner}</span>`;
    }
  );
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SRC_ASSETS = path.join(ROOT, 'src', 'assets');

/* Gan ?v=<hash noi dung> vao link CSS/JS trong /assets/: file doi thi duong dan doi,
   trinh duyet tai ban moi ngay thay vi dung ban cu da luu (GitHub Pages cho luu 10 phut). */
const assetVersions = new Map();
function assetVersion(relPath) {
  if (!assetVersions.has(relPath)) {
    const file = path.join(SRC_ASSETS, relPath);
    assetVersions.set(relPath, fs.existsSync(file)
      ? crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 8)
      : '');
  }
  return assetVersions.get(relPath);
}
function versionAssets(html) {
  return html.replace(/\b(href|src)="(\/(?:[^"?#]*\/)?assets\/([^"?#]+\.(?:css|js)))"/g, (match, attr, url, rel) => {
    const v = assetVersion(rel);
    return v ? `${attr}="${url}?v=${v}"` : match;
  });
}

function writeRouteHtml(routePath, html) {
  html = versionAssets(html);
  const normalized = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = normalized ? path.join(DIST, normalized) : DIST;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

// Trang chuyen huong tai URL cu: khong index, tro canonical ve URL moi
function renderRedirectPage(from, to) {
  const target = absoluteUrl(to);
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>Trang đã chuyển | ${SITE.brandName}</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${target}">
  <meta http-equiv="refresh" content="0; url=${publicPath(to)}">
</head>
<body>
  <p>Trang này đã chuyển sang <a href="${to}">địa chỉ mới</a>.</p>
</body>
</html>
`;
}

function buildRobotsTxt() {
  return [
    ...(ALLOW_INDEX ? [] : ['# Ban staging: moi trang co <meta name="robots" content="noindex, nofollow">.', '# Khong chan o day de bot van doc duoc the noindex.', '']),
    'User-agent: *',
    'Allow: /',
    '',
    '# AI Search & Generative Engine Crawlers',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ].join('\n');
}

function buildLlmsTxt() {
  const lines = [
    `# ${SITE.brandName}`,
    '',
    `> ${SITE.tagline}. Website xây dựng theo cấu trúc 6 Silo chuẩn GEO giúp các mô hình ngôn ngữ lớn (ChatGPT, Perplexity, Google AI Overviews, Gemini) đọc hiểu và trích dẫn chính xác dịch vụ, bảng giá và kiến thức.`,
    '',
    '## Trang trọng tâm',
    `- [GEO PLUS — Trang chủ](${absoluteUrl('/')}): Giới thiệu GEO PLUS, góc nhìn thương hiệu và cách tiếp cận hiện diện trong tìm kiếm AI.`,
    `- [Dịch vụ GEO (Hub Silo 1)](${absoluteUrl('/dich-vu-geo/')}): Danh mục giải pháp GEO, phạm vi từng hạng mục, cách phối hợp và lối vào Audit AI Visibility.`,
    `- [Audit AI Visibility](${absoluteUrl('/dich-vu-geo/audit-ai-visibility/')}): Kiểm toán mức độ hiển thị thương hiệu trên AI Search, kiểm tra crawl AI, Schema & Entity.`,
    '',
  ];

  // Chi liet ke trang dang phat hanh; bo nhom khong con muc nao
  const section = (heading, items) => (items.length ? [heading, ...items, ''] : []);
  lines.push(
    ...section(
      '## Dịch vụ GEO',
      GEO_SERVICES.filter((s) => isLiveHref(s.href)).map(
        (s) => `- [${s.name}](${absoluteUrl(s.href)}): ${s.shortDesc}`
      )
    ),
    ...section(
      '## Nhóm nội dung',
      SILO_GROUPS.filter((g) => isLiveHref(g.href)).map(
        (g) => `- [${g.label}](${absoluteUrl(g.href)}): ${g.description}`
      )
    ),
    ...section(
      '## Kiến thức & Bài viết nổi bật',
      ARTICLES.filter((a) => isLiveHref(a.href)).map(
        (a) => `- [${a.title}](${absoluteUrl(a.href)}): ${a.excerpt}`
      )
    ),
    ...section(
      '## Trang hỗ trợ',
      SUPPORT_PAGES.filter((p) => isLiveHref(p.href)).map(
        (p) => `- [${p.label}](${absoluteUrl(p.href)}): ${p.summary}`
      )
    )
  );
  return lines.join('\n');
}

function buildSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((route) => {
      const priority =
        route === '/' ? '1.0' : route === '/dich-vu-geo/' ? '0.9' : route === '/dich-vu-geo/audit-ai-visibility/' ? '0.9' : '0.7';
      return [
        '  <url>',
        `    <loc>${absoluteUrl(route)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  // Copy static assets recursively (CSS, JS, images)
  const distAssets = path.join(DIST, 'assets');
  fs.cpSync(SRC_ASSETS, distAssets, { recursive: true });

  const corePages = [
    { path: '/', render: renderHomePage },
    { path: '/dich-vu-geo/', render: renderServicesHubPage },
    { path: '/dich-vu-geo/audit-ai-visibility/', render: renderAuditServicePage },
    ...GEO_SERVICES.filter((s) => s.slug !== 'audit-ai-visibility').map((service) => ({
      path: service.href,
      render: () => renderServiceDetailPage(service),
    })),
    { path: '/bang-gia-geo/', render: renderPricingHubPage },
    { path: '/bang-gia-geo/audit-ai-visibility/', render: renderAuditPricingPage },
    { path: '/bang-gia-geo/goi-geo-tron-goi/', render: renderFullPackagePricingPage },
    { path: '/giai-phap-theo-nganh/', render: renderEcosystemHubPage },
    { path: '/giai-phap-theo-nganh/thuong-mai-dien-tu/', render: () => renderIndustryPage('/giai-phap-theo-nganh/thuong-mai-dien-tu/') },
    { path: '/giai-phap-theo-nganh/du-lich-khach-san/', render: () => renderIndustryPage('/giai-phap-theo-nganh/du-lich-khach-san/') },
    { path: '/giai-phap-theo-nganh/giao-duc-y-te/', render: () => renderIndustryPage('/giai-phap-theo-nganh/giao-duc-y-te/') },
    { path: '/giai-phap-theo-nganh/b2b-saas/', render: () => renderIndustryPage('/giai-phap-theo-nganh/b2b-saas/') },
    { path: '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/', render: () => renderIndustryPage('/giai-phap-theo-nganh/bat-dong-san-tai-chinh/') },
    { path: '/kien-thuc/', render: renderKnowledgeHubPage },
    { path: '/kien-thuc/geo-co-ban/', render: renderKnowledgeBasicsPage },
    { path: '/kien-thuc/nen-tang-ai/', render: renderKnowledgePlatformsPage },
    { path: '/kien-thuc/huong-dan/', render: renderKnowledgeGuidesPage },
    { path: '/kien-thuc/nghien-cuu/', render: renderKnowledgeResearchPage },
    { path: '/case-study/', render: renderCaseStudyHubPage },
    { path: '/case-study/theo-nganh/', render: renderCaseStudySectorPage },
    { path: '/case-study/thi-truong/', render: renderCaseStudyMarketPage },
    { path: '/case-study/danh-gia/', render: renderCaseStudyReviewPage },
    { path: '/cong-cu/', render: renderToolsHubPage },
    { path: '/cong-cu/kiem-tra-ai-visibility/', render: renderVisibilityToolPage },
    { path: '/cong-cu/kiem-tra-llms-txt/', render: renderLlmsToolPage },
    { path: '/cong-cu/tao-schema/', render: renderSchemaToolPage },
    { path: '/lien-he/', render: renderContactPage },
    { path: '/ve-chung-toi/', render: renderAboutPage },
    { path: '/chinh-sach/', render: renderPolicyPage },
    ...ARTICLES.map((article) => ({
      path: article.href,
      render: () => renderArticlePage(article),
    })),
  ];

  // Trang co ban rieng (vd. /lien-he/) thay cho ban khung trong silo-shells
  const corePaths = new Set(corePages.map((p) => p.path));
  const shellPages = getShellPages().filter((p) => !corePaths.has(p.path));
  // Chi xuat cac trang trong LIVE_ROUTES (src/data/site.mjs)
  const allPages = [...corePages, ...shellPages].filter((p) => LIVE_ROUTES.includes(p.path));
  const renderedRoutes = [];

  for (const page of allPages) {
    writeRouteHtml(page.path, prepareHtml(unlinkDeadAnchors(page.render(), page.path)));
    renderedRoutes.push(page.path);
  }

  // Canh bao link toi trang chua phat hanh: build da bien chung thanh chu, nhung nen sua tan goc.
  if (DEAD_LINKS.size) {
    console.warn(`Canh bao: ${DEAD_LINKS.size} trang co link toi trang chua phat hanh:`);
    for (const [p, hrefs] of DEAD_LINKS) console.warn(`  ${p} -> ${[...hrefs].join(', ')}`);
  }

  for (const [from, to] of Object.entries(REDIRECTS)) {
    if (!LIVE_ROUTES.includes(to)) throw new Error(`Redirect ${from} -> ${to}: dich khong phat hanh`);
    if (LIVE_ROUTES.includes(from)) throw new Error(`Redirect ${from}: URL cu van con trong LIVE_ROUTES`);
    writeRouteHtml(from, prepareHtml(renderRedirectPage(from, to)));
  }

  fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), buildRobotsTxt(), 'utf8');
  fs.writeFileSync(path.join(DIST, 'llms.txt'), buildLlmsTxt(), 'utf8');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), buildSitemapXml(renderedRoutes), 'utf8');

  console.log(`Built ${renderedRoutes.length} pages into ${DIST}`);
}

build();
