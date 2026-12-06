import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import {
  PRICING_PACKAGES,
  SPECIALIZED_SERVICE_PRICING,
  AUDIT_TIERS,
  PRICING_APPROVED,
  QUOTE_LABEL,
  pending,
  priceOf,
  unitOf,
} from '../data/pricing.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';
import { pxHero, pxVisual, pxAnswer, pxSection, pxFaq, pxCta, pxSteps, pxHead } from '../components/px.mjs';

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
    question: 'Chi phí dịch vụ GEO được tính thế nào?',
    answer: pending(
      'Toàn bộ phần kỹ thuật (llms.txt, schema, cấu trúc nội dung), biên tập nội dung và báo cáo đo lường trong gói đều được chốt rõ phạm vi ngay từ hợp đồng ban đầu, không phát sinh ngoài phạm vi đó.',
      'Chi phí phụ thuộc số trang cần xử lý, nền tảng kỹ thuật của website, khối lượng nội dung và số thị trường. Bạn gửi website, chúng tôi xem hiện trạng rồi gửi báo giá ghi rõ từng việc sẽ làm và tài liệu bàn giao.'
    ),
  },
  {
    question: 'Làm Audit AI Visibility xong rồi chuyển sang Gói GEO trọn gói thì sao?',
    answer: pending(
      'Doanh nghiệp được khấu trừ 100% chi phí Audit vào tháng đầu tiên khi ký tiếp Gói GEO trọn gói trong vòng 30 ngày.',
      'Kết quả Audit được dùng làm điểm xuất phát cho Gói GEO trọn gói, nên bạn không phải kiểm tra lại từ đầu. Cách tính chi phí khi chuyển gói sẽ được ghi rõ trong báo giá gửi cho bạn.'
    ),
  },
  {
    question: 'Các dịch vụ lẻ như schema hay llms.txt có làm riêng được không?',
    answer: pending(
      'Có. Doanh nghiệp có đội ngũ nội dung sẵn có thể chọn triển khai lẻ từng hạng mục kỹ thuật với mức phí cố định theo website.',
      'Có. Nếu đội ngũ của bạn đã tự làm nội dung, bạn có thể chỉ thuê phần kỹ thuật như schema hoặc llms.txt. Mỗi phần được báo giá riêng theo website.'
    ),
  },
];

// Chi xuat Offer khi gia da duyet (schema phai khop noi dung hien thi)
function buildOfferSchema(name, priceNumeric, urlPath, description) {
  if (!PRICING_APPROVED) return null;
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
              <strong>${escapeHtml(priceOf(pkg))}</strong>
              <span>${escapeHtml(unitOf(pkg))}</span>
            </div>
            <p class="card__desc">${escapeHtml(pkg.summary)}</p>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Chúng tôi làm gì cho bạn</span>
            <ul class="check-list">
              ${doList}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Bạn nhận được gì</span>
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
        <tr role="row">
          <th scope="row" role="rowheader">
            <a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a>
          </th>
          <td role="cell" data-label="Chi phí">
            <strong style="color:var(--blue-brand)">${escapeHtml(priceOf(info))}</strong>
            <div style="font-size:0.82rem;color:var(--text-muted)">${escapeHtml(unitOf(info))}</div>
          </td>
          <td role="cell" data-label="Công việc chính">${escapeHtml(info.whatWeDo[0])}</td>
          <td role="cell" data-label="Kết quả đạt được">${escapeHtml(info.outcomes[0])}</td>
        </tr>
      `;
    })
    .join('');

  const [audit, growth, enterprise] = PRICING_PACKAGES;

  const top = `<div class="px">
    ${pxHero({
      eyebrow: 'Bảng giá GEO',
      title: pending('Bảng giá dịch vụ GEO <em>minh bạch</em>', 'Bảng giá dịch vụ GEO <em>theo website</em>'),
      lead: pending(
        'Mỗi gói công khai chi phí, phạm vi công việc và tài liệu bàn giao. Không phát sinh ngoài phạm vi đã chốt trong đề xuất.',
        'Mỗi gói ghi rõ chúng tôi làm gì và bạn nhận được gì. Chi phí được báo riêng sau khi xem website của bạn, vì mỗi website có số trang và hiện trạng khác nhau.'
      ),
      actions: [
        { label: 'Nhận báo giá theo website', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('package'),
      chips: pending([`${audit.name} ${audit.price}`, `${growth.name} ${growth.price}/tháng`], [`${audit.name}: ${QUOTE_LABEL}`, `${growth.name}: ${QUOTE_LABEL}`]),
      nav: [
        { label: '3 gói trọng tâm', href: '#packages-heading' },
        { label: 'Dịch vụ lẻ', href: '#specialized-pricing-heading' },
        { label: 'Câu hỏi về chi phí', href: '#cau-hoi' },
      ],
    })}
    ${pxAnswer({
      question: 'Làm GEO tốn bao nhiêu tiền?',
      answer: pending(
        `Tại ${escapeHtml(SITE.brandName)}, <b>${escapeHtml(audit.name)}</b> có giá ${escapeHtml(audit.price)} ${escapeHtml(audit.unit)}. <b>${escapeHtml(growth.name)}</b> có giá ${escapeHtml(growth.price)} ${escapeHtml(growth.unit)}, và <b>${escapeHtml(enterprise.name)}</b> từ ${escapeHtml(enterprise.price)} ${escapeHtml(enterprise.unit)}. Các hạng mục lẻ như schema, llms.txt hay nội dung có giá cố định theo phạm vi.`,
        `Chi phí làm GEO tại ${escapeHtml(SITE.brandName)} phụ thuộc số trang cần xử lý, nền tảng kỹ thuật, khối lượng nội dung và số thị trường. Có ba lựa chọn chính: <b>${escapeHtml(audit.name)}</b> để kiểm tra hiện trạng, <b>${escapeHtml(growth.name)}</b> để triển khai đồng bộ và <b>${escapeHtml(enterprise.name)}</b> cho hệ thống lớn. Gửi website để nhận báo giá riêng.`
      ),
      facts: pending(
        [['Bắt đầu từ', audit.price], ['Gói phổ biến', `${growth.price}/tháng`], ['Khấu trừ', 'Phí Audit khi nâng cấp gói']],
        [['Chi phí', QUOTE_LABEL], ['Cách tính', 'Theo quy mô website'], ['Nên bắt đầu', audit.name]]
      ),
    })}
  </div>`;

  const bottom = `<div class="px">
    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(PRICING_FAQS, { title: 'Câu hỏi về chi phí' }) })}
    ${pxCta({
      eyebrow: 'Chưa chắc chọn gói nào?',
      title: 'Bắt đầu bằng <em>Audit AI Visibility</em>',
      text: pending(
        `Đặt lịch tư vấn 1:1 hoặc bắt đầu với ${audit.name} từ ${audit.price} để biết nên đầu tư vào hạng mục nào trước.`,
        `Đặt lịch tư vấn hoặc bắt đầu với ${audit.name} để biết website của bạn nên ưu tiên làm gì trước.`
      ),
      actions: [
        { label: 'Đặt lịch tư vấn', href: '/lien-he/' },
        { label: 'Xem báo giá Audit chi tiết', href: '/bang-gia-geo/audit-ai-visibility/' },
      ],
    })}
  </div>`;

  const content = `
    <section class="section section--tint" aria-labelledby="packages-heading">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">3 gói trọng tâm</span>
            <h2 id="packages-heading">Chi tiết gói dịch vụ &amp; kết quả đạt được</h2>
          </div>
          <p>${pending('Khấu trừ 100% phí Audit khi nâng cấp lên Gói GEO trọn gói.', 'Mỗi gói ghi rõ việc chúng tôi làm và kết quả bạn nhận được. Chi phí được báo theo website.')}</p>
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

        <div class="table-wrap table-wrap--stack" data-reveal data-delay="60">
          <table class="geo-table" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Dịch vụ</th>
                <th scope="col" role="columnheader">Chi phí</th>
                <th scope="col" role="columnheader">Công việc chính</th>
                <th scope="col" role="columnheader">Kết quả đạt được</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              ${specializedRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>

  `;

  return renderLayout({
    title: `Bảng giá dịch vụ GEO: các gói & báo giá | ${SITE.brandName}`,
    description: pending(
      `Bảng giá dịch vụ GEO minh bạch: ${audit.name} từ ${audit.price}, ${growth.name} ${growth.price}/tháng và 5 hạng mục chuyên sâu kèm đầu ra cụ thể.`,
      `Các gói dịch vụ GEO: ${audit.name}, ${growth.name}, ${enterprise.name} và 5 dịch vụ lẻ, ghi rõ việc làm và kết quả. Gửi website để nhận báo giá.`
    ),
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
    ].filter(Boolean),
    content: `${top}<div class="tp gp gx">${content}</div>${bottom}`,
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
              <strong>${escapeHtml(priceOf(tier))}</strong>
              <span>${escapeHtml(unitOf(tier))}</span>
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

  const [t1, t2] = AUDIT_TIERS;
  const top = `<div class="px">
    ${pxHero({
      eyebrow: 'Bảng giá GEO · Audit AI Visibility',
      title: 'Báo giá <em>Audit AI Visibility</em>',
      lead: pending(
        'Đo thương hiệu trên ChatGPT, Google AI Overviews, Perplexity và Gemini, rà soát kỹ thuật cho AI crawler và nhận lộ trình ưu tiên. Chi phí Audit được khấu trừ khi tiếp tục triển khai Gói GEO trọn gói.',
        'Kiểm tra thương hiệu của bạn trên ChatGPT, Google AI Overviews, Perplexity và Gemini, rà soát kỹ thuật cho AI crawler và nhận lộ trình ưu tiên. Chi phí được báo theo quy mô website.'
      ),
      actions: [
        { label: 'Đặt lịch tư vấn', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('track'),
      chips: AUDIT_TIERS.map((t) => pending(`${t.name} ${t.price}`, t.name)),
    })}
    ${pxAnswer({
      question: 'Audit AI Visibility giá bao nhiêu?',
      answer: pending(
        `<b>${escapeHtml(t1.name)}</b> có giá ${escapeHtml(t1.price)} ${escapeHtml(t1.unit)}. <b>${escapeHtml(t2.name)}</b> có giá ${escapeHtml(t2.price)} ${escapeHtml(t2.unit)}. Cả hai đều bàn giao báo cáo hiện trạng trên AI, danh sách lỗi kỹ thuật cần sửa và lộ trình ưu tiên; khác nhau ở số câu hỏi kiểm tra và độ sâu phân tích đối thủ.`,
        `Chi phí Audit AI Visibility được báo theo quy mô website và số thị trường cần kiểm tra. Có hai lựa chọn: <b>${escapeHtml(t1.name)}</b> và <b>${escapeHtml(t2.name)}</b>. Cả hai đều bàn giao báo cáo hiện trạng trên AI, danh sách lỗi kỹ thuật cần sửa và lộ trình ưu tiên; khác nhau ở số câu hỏi kiểm tra và độ sâu phân tích đối thủ.`
      ),
      facts: AUDIT_TIERS.map((t) => [t.name, pending(`${t.price} ${t.unit}`, QUOTE_LABEL)]),
    })}
  </div>`;
  const bottom = `<div class="px">
    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(PRICING_FAQS, { title: 'Câu hỏi về chi phí' }) })}
    ${pxCta({
      eyebrow: 'Bắt đầu',
      title: pending('Kiểm tra AI Visibility <em>trong 5–7 ngày</em>', 'Biết thương hiệu của bạn <em>đang ở đâu trên AI</em>'),
      text: 'Nhận báo cáo tỷ lệ được AI nhắc tên, danh sách lỗi cần sửa để AI đọc được website và lộ trình việc cần làm.',
      actions: [
        { label: 'Đặt lịch tư vấn', href: '/lien-he/' },
        { label: 'Xem toàn bộ bảng giá GEO', href: '/bang-gia-geo/' },
      ],
    })}
  </div>`;

  const content = `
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

  `;

  return renderLayout({
    title: `Báo giá Audit AI Visibility | Bảng giá GEO - ${SITE.brandName}`,
    description: pending(
      `Báo giá dịch vụ Audit AI Visibility từ ${t1.price}: kiểm thử câu hỏi trên AI Search, rà soát llms.txt, schema & entity và bàn giao lộ trình 30–90 ngày.`,
      'Báo giá Audit AI Visibility theo quy mô website: kiểm tra câu hỏi trên AI Search, rà soát llms.txt, schema và bàn giao lộ trình việc cần làm.'
    ),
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
    ].filter(Boolean),
    content: `${top}<div class="tp gp gx">${content}</div>${bottom}`,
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
              <strong>${escapeHtml(priceOf(pkg))}</strong>
              <span>${escapeHtml(unitOf(pkg))}</span>
            </div>
            <p class="card__desc">${escapeHtml(pkg.summary)}</p>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Chúng tôi làm gì cho bạn</span>
            <ul class="check-list">
              ${pkg.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Bạn nhận được gì</span>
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

  const [growth, enterprise] = fullPackages;
  const top = `<div class="px">
    ${pxHero({
      eyebrow: 'Bảng giá GEO · Gói trọn gói',
      title: pending('Báo giá <em>GEO trọn gói</em> 90 ngày', 'Báo giá <em>GEO trọn gói</em>'),
      lead: 'Một lộ trình làm đồng bộ: sửa kỹ thuật để AI đọc được website, làm rõ thông tin doanh nghiệp, viết lại nội dung trả lời đúng câu khách hay hỏi, tăng nguồn bên ngoài nhắc tên và đo kết quả định kỳ.',
      actions: [
        { label: 'Nhận đề xuất lộ trình', href: '/lien-he/' },
        { label: 'Xem dịch vụ Gói GEO trọn gói', href: '/dich-vu-geo/goi-geo-tron-goi/', primary: false },
      ],
      visual: pxVisual('package'),
      chips: fullPackages.map((p) => pending(`${p.name} ${p.price}/tháng`, p.name)),
    })}
    ${pxAnswer({
      question: 'Gói GEO trọn gói giá bao nhiêu?',
      answer: pending(
        `<b>${escapeHtml(growth.name)}</b> có giá ${escapeHtml(growth.price)} ${escapeHtml(growth.unit)}, phù hợp doanh nghiệp một thị trường. <b>${escapeHtml(enterprise.name)}</b> từ ${escapeHtml(enterprise.price)} ${escapeHtml(enterprise.unit)} cho hệ thống nhiều ngành, nhiều ngôn ngữ. Phí Audit đầu kỳ được khấu trừ khi ký gói trong vòng 30 ngày.`,
        `Chi phí Gói GEO trọn gói được báo theo số trang, khối lượng nội dung và số thị trường của website. <b>${escapeHtml(growth.name)}</b> phù hợp doanh nghiệp một thị trường; <b>${escapeHtml(enterprise.name)}</b> dành cho hệ thống nhiều ngành, nhiều ngôn ngữ. Gửi website để nhận lộ trình và báo giá riêng.`
      ),
      facts: fullPackages.map((p) => [p.name, pending(`${p.price} ${p.unit}`, QUOTE_LABEL)]),
    })}
  </div>`;
  const bottom = `<div class="px">
    ${pxSection({
      id: 'lo-trinh',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Lộ trình triển khai', title: 'Làm gì và <em>bàn giao gì</em> ở mỗi giai đoạn?', lead: 'Thời gian từng giai đoạn được chốt trong báo giá, theo quy mô website của bạn.' })}
      ${pxSteps([
        { title: 'Giai đoạn 1 · Nền tảng', text: 'Kiểm tra hiện trạng, dựng khung nội dung, cài llms.txt và sửa các chỗ đang chặn AI đọc website. Bàn giao: báo cáo hiện trạng, danh sách lỗi đã sửa.' },
        { title: 'Giai đoạn 2 · Nội dung & thông tin doanh nghiệp', text: 'Gắn dữ liệu có cấu trúc (schema), viết lại các trang quan trọng để trả lời thẳng câu khách hay hỏi. Bàn giao: trang đã xuất bản, mã schema.' },
        { title: 'Giai đoạn 3 · Uy tín & đo lường', text: 'Tăng nguồn bên ngoài nhắc tên thương hiệu, đo lại bộ câu hỏi của ngành. Bàn giao: báo cáo so sánh với lúc bắt đầu và đề xuất tiếp theo.' },
        { title: 'Sau khi hoàn thành', text: 'Tiếp tục theo dõi định kỳ hoặc để đội ngũ của bạn tự vận hành với tài liệu đã bàn giao.', time: 'Tùy chọn' },
      ])}`,
    })}
    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(PRICING_FAQS, { title: 'Câu hỏi về chi phí' }) })}
    ${pxCta({
      eyebrow: 'Sẵn sàng triển khai?',
      title: 'Nhận lộ trình và ngân sách <em>theo ngành của bạn</em>',
      text: 'Đặt lịch trao đổi để nhận đề xuất phạm vi, mốc bàn giao và chi phí phù hợp.',
      actions: [
        { label: 'Đặt lịch tư vấn', href: '/lien-he/' },
        { label: 'Xem toàn bộ bảng giá GEO', href: '/bang-gia-geo/' },
      ],
    })}
  </div>`;

  const content = `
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

  `;

  return renderLayout({
    title: `Báo giá dịch vụ GEO trọn gói | Bảng giá GEO - ${SITE.brandName}`,
    description: pending(
      `Báo giá dịch vụ GEO trọn gói từ ${growth.price}/tháng: làm gì và bàn giao gì trong 90 ngày về kỹ thuật llms.txt, schema, nội dung và đo trích dẫn AI.`,
      'Báo giá dịch vụ GEO trọn gói theo website: làm gì và bàn giao gì ở từng giai đoạn về kỹ thuật llms.txt, schema, nội dung và đo trích dẫn AI.'
    ),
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
    ].filter(Boolean),
    content: `${top}<div class="tp gp gx">${content}</div>${bottom}`,
  });
}
