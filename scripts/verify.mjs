import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { SILO_GROUPS } from '../src/data/site.mjs';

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
    path.join('he-sinh-thai', 'index.html'),
    path.join('giai-phap', 'thuong-mai-dien-tu', 'index.html'),
    path.join('giai-phap', 'du-lich-khach-san', 'index.html'),
    path.join('giai-phap', 'giao-duc-y-te', 'index.html'),
    path.join('giai-phap', 'b2b-saas', 'index.html'),
    path.join('giai-phap', 'bat-dong-san-tai-chinh', 'index.html'),
    path.join('bang-gia-geo', 'index.html'),
    path.join('bang-gia-geo', 'audit-ai-visibility', 'index.html'),
    path.join('bang-gia-geo', 'goi-geo-tron-goi', 'index.html'),
    path.join('kien-thuc', 'geo-co-ban', 'geo-la-gi', 'index.html'),
    path.join('kien-thuc', 'huong-dan', 'ai-visibility-la-gi', 'index.html'),
    path.join('kien-thuc', 'huong-dan', 'checklist-audit-geo', 'index.html'),
    path.join('kien-thuc', 'huong-dan', 'llms-txt-la-gi', 'index.html'),
  ];

  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(DIST, rel)), `Missing required output file: ${rel}`);
  }

  const htmlFiles = walkHtmlFiles(DIST);
  assert.ok(htmlFiles.length >= 10, `Expected >= 10 HTML files, got ${htmlFiles.length}`);

  // Check every internal link and every JSON-LD script across all HTML files
  let checkedLinks = 0;
  let checkedImages = 0;
  let checkedSchemas = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');

    // Khong con nhan cu "Giải pháp theo ngành" hoac loi go "giải pháo"
    assert.ok(!html.includes('Giải pháp theo ngành'), `Old label found in ${file}`);
    assert.ok(!html.toLowerCase().includes('giải pháo'), `Typo found in ${file}`);

    // Single H1 per page + SEO/GEO meta tags
    const h1Matches = html.match(/<h1\b/gi) || [];
    assert.equal(h1Matches.length, 1, `Expected exactly 1 <h1> in ${file}, found ${h1Matches.length}`);
    assert.ok(html.includes('<meta name="description"'), `Missing meta description in ${file}`);
    assert.ok(html.includes('<link rel="canonical"'), `Missing canonical link in ${file}`);
    assert.ok(html.includes('<meta property="og:image"'), `Missing og:image in ${file}`);
    assert.ok(html.includes('<meta name="twitter:card"'), `Missing twitter:card in ${file}`);
    assert.ok(html.includes('<html lang="vi">'), `Missing lang="vi" in ${file}`);

    // Verify all <img> tags have valid src in dist/ and non-empty alt
    const imgRegex = /<img\b[^>]*>/gi;
    let imgMatch;
    while ((imgMatch = imgRegex.exec(html)) !== null) {
      const tag = imgMatch[0];
      const srcMatch = /src="([^"]+)"/i.exec(tag);
      const altMatch = /alt="([^"]*)"/i.exec(tag);
      assert.ok(srcMatch, `<img> missing src in ${file}`);
      assert.ok(altMatch && altMatch[1].trim().length > 0, `<img> missing descriptive alt in ${file}`);
      const imgPath = path.join(DIST, srcMatch[1].replace(/^\/+/, ''));
      assert.ok(fs.existsSync(imgPath), `Missing image asset ${srcMatch[1]} referenced in ${file}`);
      checkedImages += 1;
    }

    // Valid JSON-LD
    const schemaRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
    let schemaMatch;
    while ((schemaMatch = schemaRegex.exec(html)) !== null) {
      JSON.parse(schemaMatch[1]);
      checkedSchemas += 1;
    }

    // Internal links resolve in dist/
    const hrefRegex = /href="(\/[^"#?]*)(#[^"]*)?"/g;
    let hrefMatch;
    while ((hrefMatch = hrefRegex.exec(html)) !== null) {
      const targetPath = hrefMatch[1];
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
    assert.ok(homeHtml.includes(group.label), `Home missing group ${group.label}`);
    assert.ok(servicesHtml.includes(group.label), `/dich-vu-geo/ missing group ${group.label}`);
  }

  // Verify Homepage -> /dich-vu-geo/ & Audit entry links
  assert.ok(homeHtml.includes('href="/dich-vu-geo/"'), 'Home missing link to /dich-vu-geo/');
  assert.ok(
    homeHtml.includes('href="/dich-vu-geo/#audit-ai-visibility"') ||
      homeHtml.includes('href="/dich-vu-geo/audit-ai-visibility/"'),
    'Home missing entry link to Audit'
  );

  // Verify /dich-vu-geo/ has shared breadcrumb and Audit entry spotlight
  assert.ok(servicesHtml.includes('aria-label="Breadcrumb"'), '/dich-vu-geo/ missing shared Breadcrumb');
  assert.ok(servicesHtml.includes('id="audit-ai-visibility"'), '/dich-vu-geo/ missing #audit-ai-visibility entry section');
  assert.ok(servicesHtml.includes('href="/dich-vu-geo/audit-ai-visibility/"'), '/dich-vu-geo/ missing link to Audit page');

  // Verify Audit page has 3-level breadcrumb
  assert.ok(auditHtml.includes('aria-label="Breadcrumb"'), 'Audit page missing shared Breadcrumb');
  assert.ok(auditHtml.includes('"@type":"BreadcrumbList"'), 'Audit page missing BreadcrumbList schema');

  // Verify CSS white background + blue text theme
  const css = fs.readFileSync(path.join(DIST, 'assets', 'styles.css'), 'utf8');
  assert.ok(css.includes('--bg-page: #ffffff'), 'CSS missing white background token');
  assert.ok(css.includes('--blue-brand: #0b57d0'), 'CSS missing blue brand token');

  // Verify pricing pages & Offer schema
  const pricingHtml = fs.readFileSync(path.join(DIST, 'bang-gia-geo', 'index.html'), 'utf8');
  assert.ok(pricingHtml.includes('12.000.000₫'), 'Pricing hub missing 12.000.000₫');
  assert.ok(pricingHtml.includes('28.000.000₫'), 'Pricing hub missing 28.000.000₫');
  assert.ok(pricingHtml.includes('"@type":"Offer"'), 'Pricing hub missing Offer schema');
  assert.ok(homeHtml.includes('12.000.000₫') && homeHtml.includes('28.000.000₫'), 'Home missing pricing cards');

  console.log(
    `Verification passed: ${htmlFiles.length} HTML pages, ${checkedLinks} internal links, ${checkedImages} images, ${checkedSchemas} JSON-LD schemas valid.`
  );
}

run();
