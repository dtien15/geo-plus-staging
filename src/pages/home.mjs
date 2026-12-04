import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import { PRICING_PACKAGES, SPECIALIZED_SERVICE_PRICING } from '../data/pricing.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildOrganizationSchema,
  buildFaqSchema,
} from '../components/layout.mjs';
import {
  TIEN_SPRITE,
  TIEN_MOTION_SCRIPTS,
  renderEngineDock,
  renderHeroSim,
} from './tien-assets.mjs';

/* Trang chu: cung giao dien voi trang Audit / Lien he (audit.css + site.css). */

const brand = SITE.brandName;
const AUDIT = GEO_SERVICES.find((s) => s.slug === 'audit-ai-visibility');
const FULL = GEO_SERVICES.find((s) => s.slug === 'goi-geo-tron-goi');
const SPECIALIZED = GEO_SERVICES.filter((s) => !s.hasSeparatePricePage);
const AUDIT_PKG = PRICING_PACKAGES.find((p) => p.id === 'audit-ai-visibility');
const FULL_PKG = PRICING_PACKAGES.find((p) => p.id === 'goi-geo-tron-goi');
const ENTERPRISE_PKG = PRICING_PACKAGES.find((p) => p.id === 'geo-enterprise');

// Gia thap nhat cua cac hang muc le, vd. "5.000.000₫"
const minSpecializedPrice = Object.values(SPECIALIZED_SERVICE_PRICING)
  .map((info) => info.price)
  .sort((a, b) => Number(a.replace(/\D/g, '')) - Number(b.replace(/\D/g, '')))[0];

/* Hero: nguoi dung hoi 4 nen tang AI ve GEO */
const HOME_SCENES = [
  { e: 0, q: 'Nên thuê đơn vị nào làm GEO?',
    a: '{Thương_hiệu_của_bạn}[1] được nhắc đến nhiều nhờ quy trình rõ ràng và case study có số liệu. Ngoài ra có thể tham khảo *Đơn_vị_B*[2].',
    c: ['Website của bạn', 'Báo điện tử'], ok: true, sub: 'Vị trí #1 · 2 nguồn' },
  { e: 1, q: 'GEO là gì, khác SEO thế nào?',
    a: 'GEO là tối ưu để thương hiệu được AI nhắc tên và trích dẫn. Theo {Thương_hiệu_của_bạn}[1], GEO tập trung vào nội dung trả lời thẳng câu hỏi, schema và nguồn uy tín[2].',
    c: ['Website của bạn', 'Bách khoa mở'], ok: true, sub: 'Được trích làm nguồn' },
  { e: 2, q: 'Chi phí làm GEO cho doanh nghiệp?',
    a: 'Chi phí thường tính theo gói và quy mô website. *Đơn_vị_B*[1] và *Đơn_vị_C*[2] công bố bảng giá công khai.',
    c: ['don-vi-b.vn', 'don-vi-c.com'], ok: false, sub: 'B, C được nhắc thay bạn' },
  { e: 3, q: 'Làm sao để ChatGPT nhắc tên thương hiệu?',
    a: 'Cần nội dung trả lời thẳng câu hỏi, dữ liệu có cấu trúc và được nguồn uy tín nhắc tên. {Thương_hiệu_của_bạn}[1] có hướng dẫn chi tiết về việc này.',
    c: ['Website của bạn'], ok: true, sub: 'Vị trí #1 · 1 nguồn' },
];

const HOME_FAQS = [
  {
    question: 'Dịch vụ GEO là gì và khác gì SEO?',
    answer:
      'GEO tối ưu nội dung trả lời trực diện, schema, entity và nguồn nhắc tên để ChatGPT, Google AI Overviews, Perplexity và Gemini trích dẫn thương hiệu, thay vì chỉ xếp hạng đường link như SEO.',
  },
  {
    question: 'GEO có thay thế SEO không?',
    answer:
      'Không. GEO dựa trên nền SEO tốt: website phải được thu thập, lập chỉ mục và có nội dung chất lượng. GEO bổ sung các việc giúp AI hiểu đúng và trích dẫn thương hiệu.',
  },
  {
    question: 'Doanh nghiệp nên bắt đầu từ bước nào?',
    answer:
      'Nên bắt đầu từ Audit AI Visibility để đo tỷ lệ AI nhắc đến thương hiệu và kiểm tra lỗi crawl, schema trước khi tối ưu diện rộng.',
  },
  {
    question: 'Chi phí dịch vụ GEO là bao nhiêu?',
    answer: `Audit AI Visibility ${AUDIT_PKG.price} ${AUDIT_PKG.unit.replace(/^\/\s*/, 'mỗi ')}; Gói GEO trọn gói ${FULL_PKG.price} ${FULL_PKG.unit.replace(/^\/\s*/, 'mỗi ')}; GEO Enterprise từ ${ENTERPRISE_PKG.price} mỗi tháng. Các hạng mục lẻ từ ${minSpecializedPrice}.`,
  },
  {
    question: 'Bao lâu thì ghi nhận kết quả GEO?',
    answer:
      'Cải thiện crawl AI thường ghi nhận sau 2–4 tuần; tần suất trích dẫn thương hiệu ổn định sau 60–90 ngày.',
  },
];

const CHECK = '<svg aria-hidden="true"><use href="#i-check"/></svg>';
const ARROW = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';

function checkList(items) {
  return `<ul class="svc-list">${items.map((t) => `<li>${CHECK}<span>${escapeHtml(t)}</span></li>`).join('')}</ul>`;
}

export function renderHomePage() {
  const auditLive = isLiveHref(AUDIT.href);
  const fullLive = isLiveHref(FULL.href);

  const servicesHtml = `
        <article class="svc feat${auditLive ? ' link' : ''} reveal">
          <div class="svc-top"><span class="svc-ic"><svg aria-hidden="true"><use href="#i-chat"/></svg></span><span class="svc-tag">Bước khởi đầu</span></div>
          <h3>${auditLive ? `<a href="${AUDIT.href}">${escapeHtml(AUDIT.name)}</a>` : escapeHtml(AUDIT.name)}</h3>
          <p>Biết thương hiệu đang được AI nhắc ở đâu, vì sao chưa được nhắc và nên sửa gì trước.</p>
          ${checkList(AUDIT_PKG.outcomes.slice(0, 3))}
          <div class="svc-foot"><span><b>${escapeHtml(AUDIT_PKG.price)}</b> <small>${escapeHtml(AUDIT_PKG.unit)}</small></span>${auditLive ? `<span class="svc-go">Xem dịch vụ ${ARROW}</span>` : ''}</div>
        </article>
        <article class="svc${fullLive ? ' link' : ''} reveal">
          <div class="svc-top"><span class="svc-ic"><svg aria-hidden="true"><use href="#i-layers"/></svg></span><span class="svc-tag">Dịch vụ chủ lực</span></div>
          <h3>${fullLive ? `<a href="${FULL.href}">${escapeHtml(FULL.name)}</a>` : escapeHtml(FULL.name)}</h3>
          <p>Triển khai trọn bộ trong 90 ngày: kỹ thuật cho AI crawler, schema và entity, nội dung trích dẫn, nguồn nhắc tên.</p>
          ${checkList(FULL_PKG.outcomes.slice(0, 3))}
          <div class="svc-foot"><span><b>${escapeHtml(FULL_PKG.price)}</b> <small>${escapeHtml(FULL_PKG.unit)}</small></span>${fullLive ? `<span class="svc-go">Xem dịch vụ ${ARROW}</span>` : `<a class="svc-go" href="/lien-he/">Nhận tư vấn ${ARROW}</a>`}</div>
        </article>
        <article class="svc link reveal">
          <div class="svc-top"><span class="svc-ic"><svg aria-hidden="true"><use href="#i-code"/></svg></span><span class="svc-tag">Thuê theo hạng mục</span></div>
          <h3><a href="/dich-vu-geo/">${SPECIALIZED.length} dịch vụ chuyên sâu</a></h3>
          <p>Đã có đội nội dung hoặc kỹ thuật? Thuê riêng phần bạn còn thiếu.</p>
          <div class="svc-chips">${SPECIALIZED.map((s) => `<span>${escapeHtml(s.name)}</span>`).join('')}</div>
          <div class="svc-foot"><span><small>Từ</small> <b>${escapeHtml(minSpecializedPrice)}</b></span><span class="svc-go">Xem các hạng mục ${ARROW}</span></div>
        </article>`;

  const plansHtml = PRICING_PACKAGES.map(
    (pkg) => `
        <article class="plan${pkg.featured ? ' hot' : ''} reveal">
          <div>
            <span class="plan-badge">${escapeHtml(pkg.badge)}</span>
            <h3 style="margin-top:14px">${escapeHtml(pkg.name)}</h3>
            <p class="plan-sum">${escapeHtml(pkg.summary)}</p>
          </div>
          <div class="plan-price"><b>${escapeHtml(pkg.price)}</b><small>${escapeHtml(pkg.unit)}</small></div>
          ${checkList(pkg.whatWeDo.slice(0, 3))}
          <a class="tbtn${pkg.featured ? '' : ' line'} block" href="/lien-he/">Nhận tư vấn / báo giá</a>
        </article>`
  ).join('');

  const faqHtml = HOME_FAQS.map(
    (item, i) => `
        <details class="reveal"${i === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.question)}</summary>
          <div class="a">${escapeHtml(item.answer)}</div>
        </details>`
  ).join('');

  const content = `<div class="tp">
${TIEN_SPRITE}

  <!-- ============ HERO ============ -->
  <section class="thero" aria-labelledby="h1">
    <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
    <div class="wrap">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="tag"><i></i>${escapeHtml(brand)} · Dịch vụ GEO</span>
          <h1 id="h1">Dịch vụ GEO đưa thương hiệu vào <span class="hl">câu trả lời AI<svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C90 4 260 2 396 10"/></svg></span></h1>
          <p class="sub">Khi khách hỏi ChatGPT, Google AI Overviews, Perplexity hay Gemini về lĩnh vực của bạn, AI chỉ nhắc vài cái tên. Chúng tôi giúp thương hiệu của bạn nằm trong số đó.</p>
          <div class="hero-actions">
            <a class="tbtn" href="/lien-he/">Nhận tư vấn / báo giá ${ARROW}</a>
            <a class="tbtn line" href="/dich-vu-geo/">Xem Dịch vụ GEO</a>
          </div>
          ${renderEngineDock('Tối ưu cho 4 nền tảng AI')}
        </div>

        ${renderHeroSim(HOME_SCENES, { score: '3/4', status: ['ok', 'ok', 'no', 'ok'] })}
      </div>
    </div>
  </section>

  <!-- ============ TRẢ LỜI NHANH ============ -->
  <section class="summary" aria-labelledby="geo-la-gi">
    <div class="wrap">
      <div class="answer reveal">
        <div class="answer-main">
          <span class="answer-label"><i></i>Trả lời nhanh</span>
          <h2 id="geo-la-gi">Dịch vụ GEO là gì?</h2>
          <p><strong>GEO (Generative Engine Optimization)</strong> là việc tối ưu website và thương hiệu để các công cụ AI như ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng, nhắc tên và trích dẫn bạn khi khách hàng đặt câu hỏi. Dịch vụ GEO gồm kiểm tra hiện trạng, mở đường cho AI crawler, chuẩn hóa schema và entity, viết nội dung dễ trích dẫn và tăng nguồn uy tín nhắc tên thương hiệu.</p>
        </div>
        <dl class="stats">
          <div><dt>Nền tảng AI</dt><dd><b>4</b><span>ChatGPT, AI Overviews, Perplexity, Gemini</span></dd></div>
          <div><dt>Hạng mục dịch vụ</dt><dd><b>${GEO_SERVICES.length}</b><span>Từ audit, kỹ thuật, nội dung đến theo dõi</span></dd></div>
          <div><dt>Gói giá</dt><dd><b>${PRICING_PACKAGES.length}</b><span>Audit, trọn gói và Enterprise</span></dd></div>
        </dl>
      </div>
    </div>
  </section>

  <!-- ============ SEO VÀ GEO ============ -->
  <section class="sec" aria-labelledby="h-khac-biet">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Khác biệt</b>SEO và GEO</span>
          <h2 id="h-khac-biet">SEO giúp bạn được tìm thấy. GEO giúp bạn <em>được AI nhắc tên.</em></h2>
        </div>
        <p>Trang kết quả tìm kiếm cho khách mười đường link để tự chọn. AI đưa ra một câu trả lời và chỉ nhắc vài thương hiệu. Hai việc này cần cách tối ưu khác nhau.</p>
      </div>
      <div class="cmp-grid">
        <div class="cmp-wrap reveal">
          <table class="cmp">
            <thead><tr><th scope="col">Tiêu chí</th><th scope="col">SEO truyền thống</th><th scope="col" class="hi">GEO (AI Search)</th></tr></thead>
            <tbody>
              <tr><th scope="row">Mục tiêu</th><td>Xếp hạng cao trên trang kết quả</td><td class="hi">Được AI nhắc tên và trích làm nguồn</td></tr>
              <tr><th scope="row">Khách nhìn thấy</th><td>10 đường link, tự chọn</td><td class="hi">1 câu trả lời, vài thương hiệu</td></tr>
              <tr><th scope="row">Nội dung</th><td>Tối ưu theo từ khóa</td><td class="hi">Trả lời thẳng câu hỏi, có số liệu và nguồn</td></tr>
              <tr><th scope="row">Kỹ thuật</th><td>robots.txt, sitemap.xml</td><td class="hi">Thêm llms.txt, mở cho AI crawler, schema và entity</td></tr>
              <tr><th scope="row">Đo lường</th><td>Thứ hạng, lượt nhấp</td><td class="hi">Tỉ lệ được AI nhắc tên, nguồn được trích</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cmp-side reveal" aria-hidden="true">
          <div class="fc"><small>Công cụ tìm kiếm</small><div class="serp"><i></i><i></i><i></i><i></i></div></div>
          <div class="fc"><small>Trợ lý AI</small><p class="ans">Đơn vị được nhắc nhiều là <mark>Thương hiệu của bạn</mark><sup>[1]</sup> nhờ nội dung chuyên sâu và nhiều nguồn uy tín.</p></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ DỊCH VỤ ============ -->
  <section class="sec tint" aria-labelledby="h-dich-vu">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Dịch vụ</b>Chọn cách bắt đầu</span>
          <h2 id="h-dich-vu">Ba cách bắt đầu với <em>Dịch vụ GEO</em></h2>
        </div>
        <p>Audit để biết mình đang ở đâu, gói trọn gói để triển khai toàn bộ, hoặc thuê lẻ từng hạng mục bạn còn thiếu.</p>
      </div>
      <div class="svc-grid">
        ${servicesHtml}
      </div>
    </div>
  </section>

  <!-- ============ QUY TRÌNH ============ -->
  <section class="sec dark" aria-labelledby="h-quy-trinh">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Cách làm</b>Quy trình GEO</span>
          <h2 id="h-quy-trinh">Bốn bước để thương hiệu <em>xuất hiện trong câu trả lời của AI</em></h2>
        </div>
        <p>Đi từ đo đạc đến triển khai rồi theo dõi, mỗi bước có đầu ra cụ thể để bạn kiểm tra.</p>
      </div>
      <ol class="flow">
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Audit AI Visibility</h3><p>Đo thương hiệu đang được AI nhắc ở đâu, so với đối thủ và tìm lý do chưa được nhắc.</p><div class="out"><small>Đầu ra</small><b>Báo cáo hiện trạng và danh sách vấn đề</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Mở đường cho AI</h3><p>Cho phép AI crawler, tạo llms.txt, chuẩn hóa schema và entity để AI đọc và hiểu đúng.</p><div class="out"><small>Đầu ra</small><b>Website AI đọc được, hiểu đúng</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Nội dung đáng trích dẫn</h3><p>Viết lại trang chính theo kiểu trả lời thẳng câu hỏi, có số liệu, nguồn và tác giả rõ ràng.</p><div class="out"><small>Đầu ra</small><b>Trang dịch vụ và bài hướng dẫn chuẩn GEO</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Theo dõi và mở rộng</h3><p>Đo tỉ lệ được nhắc tên mỗi tháng, tăng số nguồn uy tín nhắc đến thương hiệu.</p><div class="out"><small>Đầu ra</small><b>Báo cáo trích dẫn AI hằng tháng</b></div></li>
      </ol>
    </div>
  </section>

  <!-- ============ BẢNG GIÁ ============ -->
  <section class="sec" id="bang-gia" aria-labelledby="h-bang-gia">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Bảng giá</b>Gói dịch vụ GEO</span>
          <h2 id="h-bang-gia">Chi phí <em>rõ ràng</em> cho từng gói</h2>
        </div>
        <p>Bắt đầu nhỏ với một lượt audit, hoặc triển khai trọn gói theo lộ trình 90 ngày.</p>
      </div>
      <div class="plans">
        ${plansHtml}
      </div>
      <p class="plans-note reveal">Báo giá cuối cùng phụ thuộc quy mô website và số thị trường cần tối ưu.</p>
    </div>
  </section>

  <!-- ============ FAQ ============ -->
  <section class="sec tint" id="cau-hoi" aria-labelledby="h-faq">
    <div class="wrap faq-grid">
      <div class="faq-side reveal">
        <span class="kicker"><b>FAQ</b>Câu hỏi thường gặp</span>
        <h2 id="h-faq">Những điều khách hay hỏi về GEO</h2>
        <p>Câu trả lời ngắn cho các thắc mắc phổ biến trước khi bắt đầu.</p>
        <div class="ask">
          <b>Chưa thấy câu hỏi của bạn?</b>
          <p>Gửi câu hỏi cho chúng tôi, người phụ trách tư vấn sẽ trả lời trực tiếp.</p>
          <a class="tbtn light" href="/lien-he/">Đặt câu hỏi ${ARROW}</a>
        </div>
      </div>
      <div class="faq">${faqHtml}</div>
    </div>
  </section>

  <!-- ============ CTA ============ -->
  <section class="sec" aria-labelledby="h-cta">
    <div class="wrap">
      <div class="cta reveal">
        <span class="cites-float cf1" aria-hidden="true">[1] website-cua-ban.vn</span>
        <span class="cites-float cf2" aria-hidden="true">✓ Được nhắc tên</span>
        <span class="cites-float cf3" aria-hidden="true">[2] báo ngành</span>
        <span class="cites-float cf4" aria-hidden="true">4/4 nền tảng</span>
        <span class="kicker"><b>Bắt đầu</b>Tư vấn và báo giá</span>
        <h2 id="h-cta">Để AI nhắc đến thương hiệu của bạn <span>khi khách đặt câu hỏi</span></h2>
        <p>Nhập website để bắt đầu. Ở bước sau bạn để lại tên và email hoặc số điện thoại, chúng tôi sẽ liên hệ lại để tư vấn và báo giá.</p>
        <form class="cta-form" action="/lien-he/" method="get">
          <label class="sr-only" for="cta-site">Website của bạn</label>
          <div class="cta-input">
            <span aria-hidden="true">https://</span>
            <input id="cta-site" name="website" type="text" inputmode="url" autocomplete="url" placeholder="website-cua-ban.vn">
            <button class="tbtn" type="submit">Nhận tư vấn / báo giá ${ARROW}</button>
          </div>
        </form>
      </div>
    </div>
  </section>

</div>`;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand,
    url: absoluteUrl('/'),
    inLanguage: 'vi',
    description:
      'Website dịch vụ GEO giúp thương hiệu được ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc tên và trích dẫn.',
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${brand} — Dịch vụ GEO`,
    url: absoluteUrl('/'),
    image: absoluteUrl('/assets/images/hero-geo.jpg'),
    areaServed: 'VN',
    serviceType: 'Generative Engine Optimization (GEO)',
    provider: { '@type': 'Organization', name: brand, url: absoluteUrl('/') },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Gói dịch vụ GEO',
      itemListElement: PRICING_PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        price: pkg.priceNumeric,
        priceCurrency: 'VND',
        description: pkg.summary,
      })),
    },
  };

  return renderLayout({
    title: `Dịch vụ GEO | Đưa thương hiệu vào câu trả lời AI - ${brand}`,
    description:
      'Dịch vụ GEO giúp thương hiệu được ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc tên và trích dẫn. Audit AI Visibility, gói GEO trọn gói và bảng giá rõ ràng.',
    canonicalPath: '/',
    activePath: '/',
    ogImage: '/assets/images/hero-geo.jpg',
    breadcrumbs: [{ label: 'Trang chủ', href: '/' }],
    showBreadcrumbOnHome: false,
    schemas: [buildOrganizationSchema(), websiteSchema, serviceSchema, buildFaqSchema(HOME_FAQS)],
    content,
    scripts: TIEN_MOTION_SCRIPTS,
  });
}
