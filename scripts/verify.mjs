import { BASE_PATH, publicPath, routePath, ROBOTS_META } from '../src/data/deployment.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { SITE, GEO_SERVICES, SILO_GROUPS, LIVE_ROUTES, REDIRECTS, isLiveHref } from '../src/data/site.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');

function walkHtmlFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkHtmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function run() {
  const requiredFiles = [
    'index.html',
    path.join('dich-vu-geo', 'index.html'),
    path.join('dich-vu-geo', 'audit-ai-visibility', 'index.html'),
    'robots.txt',
    'llms.txt',
    'sitemap.xml',
    path.join('assets', 'styles.css'),
    path.join('assets', 'main.js'),
    path.join('assets', 'images', 'hero-geo.jpg'),
    path.join('assets', 'images', 'audit-ai.jpg'),
    path.join('assets', 'images', 'geo-knowledge.jpg'),
    ...LIVE_ROUTES.map((route) => path.join(route.slice(1), 'index.html')),
  ];

  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(DIST, rel)), `Missing required output file: ${rel}`);
  }

  // Chi xuat dung cac trang trong LIVE_ROUTES (+ trang chuyen huong tu URL cu)
  const redirectFiles = new Set(Object.keys(REDIRECTS).map((r) => path.join(DIST, r.slice(1), 'index.html')));
  for (const [from, to] of Object.entries(REDIRECTS)) {
    assert.ok(LIVE_ROUTES.includes(to), `Redirect target not live: ${from} -> ${to}`);
    const html = fs.readFileSync(path.join(DIST, from.slice(1), 'index.html'), 'utf8');
    assert.ok(html.includes('http-equiv="refresh"') && html.includes(`<link rel="canonical" href="${SITE.domain.replace(/\/+$/, '')}${to}">`), `Bad redirect page ${from}`);
  }
  const htmlFiles = walkHtmlFiles(DIST).filter((f) => !redirectFiles.has(f));
  assert.equal(htmlFiles.length, LIVE_ROUTES.length, `Expected ${LIVE_ROUTES.length} HTML files, got ${htmlFiles.length}`);

  // Moi URL tuyet doi cua site trong JSON-LD, llms.txt va sitemap phai tro toi trang dang phat hanh
  const siteBase = SITE.domain.replace(/\/+$/, '').replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
  const checkAbsoluteUrls = (text, where) => {
    const urlRegex = new RegExp(siteBase + '(/[^"\\s)<]*)', 'g');
    let m;
    while ((m = urlRegex.exec(text)) !== null) {
      assert.ok(isLiveHref(m[1]), `URL to unpublished page "${m[1]}" in ${where}`);
    }
  };
  checkAbsoluteUrls(fs.readFileSync(path.join(DIST, 'llms.txt'), 'utf8'), 'llms.txt');
  checkAbsoluteUrls(fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8'), 'sitemap.xml');

  // Check every internal link and every JSON-LD script across all HTML files
  let checkedLinks = 0;
  let checkedImages = 0;
  let checkedSchemas = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');

    // Khong con nhan cu "Giải pháp theo ngành" hoac loi go "giải pháo"
    assert.ok(!html.includes('giải pháo'), `Typo found in ${file}`);
    assert.ok(!html.toLowerCase().includes('giải pháo'), `Typo found in ${file}`);

    // Single H1 per page + SEO/GEO meta tags
    const h1Matches = html.match(/<h1\b/gi) || [];
    assert.equal(h1Matches.length, 1, `Expected exactly 1 <h1> in ${file}, found ${h1Matches.length}`);
    assert.ok(html.includes('<meta name="description"'), `Missing meta description in ${file}`);
    assert.ok(html.includes('<link rel="canonical"'), `Missing canonical link in ${file}`);
    assert.ok(html.includes('<meta property="og:image"'), `Missing og:image in ${file}`);
    assert.ok(html.includes('<meta name="twitter:card"'), `Missing twitter:card in ${file}`);
    assert.ok(/<html\b[^>]*\blang="vi"[^>]*>/i.test(html), `Missing lang="vi" in ${file}`);
    // Staging: moi trang phai noindex (tru khi build voi ALLOW_INDEX=1)
    assert.ok(html.includes(`<meta name="robots" content="${ROBOTS_META}">`), `Wrong robots meta in ${file}`);

    // Verify all <img> tags have valid src in dist/ and non-empty alt
    const imgRegex = /<img\b[^>]*>/gi;
    let imgMatch;
    while ((imgMatch = imgRegex.exec(html)) !== null) {
      const tag = imgMatch[0];
      const srcMatch = /src="([^"]+)"/i.exec(tag);
      const altMatch = /alt="([^"]*)"/i.exec(tag);
      assert.ok(srcMatch, `<img> missing src in ${file}`);
      assert.ok(altMatch && altMatch[1].trim().length > 0, `<img> missing descriptive alt in ${file}`);
      const imgPath = path.join(DIST, routePath(srcMatch[1]).replace(/^\/+/, ''));
      assert.ok(fs.existsSync(imgPath), `Missing image asset ${srcMatch[1]} referenced in ${file}`);
      checkedImages += 1;
    }

    // Responsive candidates need the same deployment prefix and asset checks as src.
    for (const [, candidates] of html.matchAll(/\bsrcset="([^"]*)"/g)) {
      for (const candidate of candidates.split(',')) {
        const src = candidate.trim().split(/\s+/)[0];
        if (!src.startsWith('/') || src.startsWith('//')) continue;
        const local = routePath(src.split(/[?#]/)[0]);
        assert.ok(fs.existsSync(path.join(DIST, local.replace(/^\/+/, ''))), `Broken responsive image ${src} in ${file}`);
      }
    }

    // Valid JSON-LD
    const schemaRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
    let schemaMatch;
    while ((schemaMatch = schemaRegex.exec(html)) !== null) {
      JSON.parse(schemaMatch[1]);
      checkAbsoluteUrls(schemaMatch[1], `JSON-LD of ${file}`);
      checkedSchemas += 1;
    }

    // Assets and form actions must also stay inside the deployed repository path.
    for (const [, , href] of html.matchAll(/\b(src|action|poster)="(\/(?!\/)[^"]*)"/g)) {
      const local = routePath(href.split(/[?#]/)[0]);
      const target = local.endsWith('/') ? path.join(DIST, local.slice(1), 'index.html') : path.join(DIST, local.slice(1));
      assert.ok(fs.existsSync(target), `Broken asset/form target ${href} in ${file}`);
    }
    if (BASE_PATH) {
      const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)[1];
      assert.ok(canonical.startsWith(SITE.domain.replace(/\/+$/, '') + '/'), `Incorrect deployed canonical: ${canonical}`);
    }

    // Internal links resolve in dist/
    // Cho phep query (vd. ?v=<hash> cua CSS/JS do build gan) nhung van kiem tra file dich
    const hrefRegex = /href="(\/[^"#?]*)(\?[^"#]*)?(#[^"]*)?"/g;
    let hrefMatch;
    while ((hrefMatch = hrefRegex.exec(html)) !== null) {
      const targetPath = routePath(hrefMatch[1]);
      checkedLinks += 1;
      const diskTarget = targetPath.endsWith('/')
        ? path.join(DIST, targetPath.slice(1), 'index.html')
        : path.join(DIST, targetPath.slice(1));
      assert.ok(fs.existsSync(diskTarget), `Broken internal link "${targetPath}" in ${file}`);
    }
  }

  // Verify 6 silo groups appear in shared header/footer on Home and /dich-vu-geo/
  const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const servicesHtml = fs.readFileSync(path.join(DIST, 'dich-vu-geo', 'index.html'), 'utf8');
  const auditHtml = fs.readFileSync(path.join(DIST, 'dich-vu-geo', 'audit-ai-visibility', 'index.html'), 'utf8');

  for (const group of SILO_GROUPS) {
    assert.ok(isLiveHref(group.href), `Menu group hub not live: ${group.href}`);
    assert.ok(homeHtml.includes(group.label), `Home missing group ${group.label}`);
    assert.ok(servicesHtml.includes(group.label), `/dich-vu-geo/ missing group ${group.label}`);
    for (const child of group.children) {
      assert.ok(isLiveHref(child.href), `Menu child route not live: ${child.href}`);
    }
  }

  // Moi trang con tren menu va ho tro (ngoai trang chu) phai co Breadcrumb hien thi va BreadcrumbList JSON-LD
  for (const route of LIVE_ROUTES) {
    if (route === '/') continue;
    const pageHtml = fs.readFileSync(path.join(DIST, route.slice(1), 'index.html'), 'utf8');
    assert.ok(pageHtml.includes('aria-label="Breadcrumb"'), `Missing visual Breadcrumb on ${route}`);
    assert.ok(pageHtml.includes('"@type":"BreadcrumbList"'), `Missing BreadcrumbList schema on ${route}`);
  }

  // Consolidation must be complete across live routes, menu and redirects.
  assert.equal(GEO_SERVICES.length, 4, 'Expected four customer-facing GEO services');
  const serviceMenu = SILO_GROUPS.find(g => g.id === 'dich-vu-geo');
  assert.equal(serviceMenu.children.length, 4, 'Service menu must contain exactly four services');
  for (const slug of ['llms-txt-crawl-ai', 'digital-pr-brand-mentions', 'theo-doi-trich-dan-ai']) {
    const oldRoute = `/dich-vu-geo/${slug}/`;
    assert.ok(!LIVE_ROUTES.includes(oldRoute) && LIVE_ROUTES.includes(REDIRECTS[oldRoute]), `Missing consolidation redirect for ${oldRoute}`);
  }
  assert.ok(!serviceMenu.children.some(item => item.badge), 'Unexpected service menu badge');

  // Verify Homepage -> /dich-vu-geo/ & Audit entry links
  assert.ok(homeHtml.includes(`href="${publicPath('/dich-vu-geo/')}"`), 'Home missing link to /dich-vu-geo/');
  assert.ok(
    homeHtml.includes(`href="${publicPath('/dich-vu-geo/#audit-ai-visibility')}"`) ||
      homeHtml.includes(`href="${publicPath('/dich-vu-geo/audit-ai-visibility/')}"`),
    'Home missing entry link to Audit'
  );

  // Verify /dich-vu-geo/ has shared breadcrumb and Audit entry spotlight
  assert.ok(servicesHtml.includes('aria-label="Breadcrumb"'), '/dich-vu-geo/ missing shared Breadcrumb');
  assert.ok(servicesHtml.includes('id="audit-ai-visibility"'), '/dich-vu-geo/ missing #audit-ai-visibility entry section');
  assert.ok(servicesHtml.includes(`href="${publicPath('/dich-vu-geo/audit-ai-visibility/')}"`), '/dich-vu-geo/ missing link to Audit page');

  // Verify Audit page has 3-level breadcrumb
  assert.ok(auditHtml.includes('aria-label="Breadcrumb"'), 'Audit page missing shared Breadcrumb');
  assert.ok(auditHtml.includes('"@type":"BreadcrumbList"'), 'Audit page missing BreadcrumbList schema');

  // Verify CSS white background + blue text theme & .tp a.btn--primary white text override
  const css = fs.readFileSync(path.join(DIST, 'assets', 'styles.css'), 'utf8');
  const siteCss = fs.readFileSync(path.join(DIST, 'assets', 'tien', 'site.css'), 'utf8');
  assert.ok(css.includes('--bg-page: #ffffff'), 'CSS missing white background token');
  assert.ok(css.includes('--blue-brand: #0b57d0'), 'CSS missing blue brand token');
  assert.ok(siteCss.includes('.tp a.btn--primary') && siteCss.includes('color:#ffffff'), 'Missing white text override for .tp a.btn--primary');

  // Distinct search intent: brand homepage vs commercial service collection.
  assert.ok(!homeHtml.includes('12.000.000₫'), 'Home must not repeat service pricing');
  assert.ok(servicesHtml.includes('data-filter="ky-thuat"'), 'Service catalog missing technical filter');
  const titleOf = html => /<title>(.*?)<\/title>/.exec(html)[1];
  const h1Of = html => /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)[1];
  assert.notEqual(titleOf(homeHtml), titleOf(servicesHtml), 'Home and services need distinct titles');
  assert.notEqual(h1Of(homeHtml), h1Of(servicesHtml), 'Home and services need distinct H1s');
  assert.ok(homeHtml.includes('"@type":"WebSite"'), 'Home missing website identity');
  assert.ok(servicesHtml.includes('"@type":"CollectionPage"'), 'Services missing collection schema');
  assert.ok(homeHtml.includes('data-journey="compare"'), 'Home missing customer journey interaction');
  assert.ok(servicesHtml.includes('id="chon-pham-vi"'), 'Services missing scope selection guidance');
  const visuals = fs.readFileSync(path.resolve(DIST, '..', 'src', 'components', 'geo-visuals.mjs'), 'utf8');
  const motion = fs.readFileSync(path.join(DIST, 'assets', 'geo-motion.js'), 'utf8');
  for (const route of ['geo-route-tech', 'geo-route-content', 'geo-route-trust', 'geo-route-output']) {
    assert.ok(visuals.includes(`id="${route}"`) && visuals.includes(`data-route="${route}"`), `Missing route/particle pair: ${route}`);
  }
  assert.ok(motion.includes('getPointAtLength'), 'Flow particles must follow SVG paths');
  assert.ok(!homeHtml.includes('Sắp có') && !servicesHtml.includes('Sắp có'), 'Unexpected coming soon label');

  console.log(
    `Verification passed: ${htmlFiles.length} HTML pages, ${checkedLinks} internal links, ${checkedImages} images, ${checkedSchemas} JSON-LD schemas valid.`
  );
}

run();
