import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import {
  PRICING_PACKAGES,
  SPECIALIZED_SERVICE_PRICING,
  AUDIT_TIERS,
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
    question: 'Chi phí dịch vụ GEO có phát sinh thêm ngoài báo giá không?',
    answer:
      'Không. Toàn bộ hạng mục kỹ thuật (llms.txt, Schema, cấu trúc nội dung), biên tập nội dung và báo cáo đo lường trong gói đều được chốt rõ phạm vi ngay từ hợp đồng ban đầu.',
  },
  {
    question: 'Nếu làm Audit AI Visibility xong rồi nâng cấp lên Gói trọn gói thì sao?',
    answer:
      'Doanh nghiệp được khấu trừ 100% chi phí Audit vào tháng đầu tiên khi ký tiếp Gói GEO trọn gói trong vòng 30 ngày.',
  },
  {
    question: 'Các dịch vụ lẻ như Schema hay llms.txt có bán riêng không?',
    answer:
      'Có. Doanh nghiệp có đội ngũ nội dung sẵn có thể chọn triển khai lẻ từng hạng mục kỹ thuật với mức phí cố định theo website.',
  },
];

function buildOfferSchema(name, priceNumeric, urlPath, description) {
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
              <strong>${escapeHtml(pkg.price)}</strong>
              <span>${escapeHtml(pkg.unit)}</span>
            </div>
            <p class="card__desc">${escapeHtml(pkg.summary)}</p>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Doanh nghiệp được làm gì</span>
            <ul class="check-list">
              ${doList}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Khách hàng đạt được</span>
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
        <tr>
          <th scope="row">
            <a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a>
          </th>
          <td>
            <strong style="color:var(--blue-brand)">${escapeHtml(info.price)}</strong>
            <div style="font-size:0.82rem;color:var(--text-muted)">${escapeHtml(info.unit)}</div>
          </td>
          <td>${escapeHtml(info.whatWeDo[0])}</td>
          <td>${escapeHtml(info.outcomes[0])}</td>
        </tr>
      `;
    })
    .join('');

  const [audit, growth, enterprise] = PRICING_PACKAGES;

  const top = `<div class="px">
    ${pxHero({
      eyebrow: 'Bảng giá GEO',
      title: 'Bảng giá dịch vụ GEO <em>minh bạch</em>',
      lead: 'Mỗi gói công khai chi phí, phạm vi công việc và tài liệu bàn giao. Không phát sinh ngoài phạm vi đã chốt trong đề xuất.',
      actions: [
        { label: 'Nhận báo giá theo website', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('package'),
      chips: [`${audit.name} ${audit.price}`, `${growth.name} ${growth.price}/tháng`],
      nav: [
        { label: '3 gói trọng tâm', href: '#packages-heading' },
        { label: 'Dịch vụ lẻ', href: '#specialized-pricing-heading' },
        { label: 'Câu hỏi về chi phí', href: '#cau-hoi' },
      ],
    })}
    ${pxAnswer({
      question: 'Làm GEO tốn bao nhiêu tiền?',
      answer: `Tại ${escapeHtml(SITE.brandName)}, <b>${escapeHtml(audit.name)}</b> có giá ${escapeHtml(audit.price)} ${escapeHtml(audit.unit)}. <b>${escapeHtml(growth.name)}</b> có giá ${escapeHtml(growth.price)} ${escapeHtml(growth.unit)}, và <b>${escapeHtml(enterprise.name)}</b> từ ${escapeHtml(enterprise.price)} ${escapeHtml(enterprise.unit)}. Các hạng mục lẻ như schema, llms.txt hay nội dung có giá cố định theo phạm vi.`,
      facts: [['Bắt đầu từ', audit.price], ['Gói phổ biến', `${growth.price}/tháng`], ['Khấu trừ', 'Phí Audit khi nâng cấp gói']],
    })}
  </div>`;

  const bottom = `<div class="px">
    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(PRICING_FAQS, { title: 'Câu hỏi về chi phí' }) })}
    ${pxCta({
      eyebrow: 'Chưa chắc chọn gói nào?',
      title: 'Bắt đầu bằng <em>Audit AI Visibility</em>',
      text: `Đặt lịch tư vấn 1:1 hoặc bắt đầu với ${audit.name} từ ${audit.price} để biết nên đầu tư vào hạng mục nào trước.`,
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
          <p>Khấu trừ 100% phí Audit khi nâng cấp lên Gói GEO trọn gói.</p>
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

        <div class="table-wrap" data-reveal data-delay="60">
          <table class="geo-table">
            <thead>
              <tr>
                <th scope="col">Dịch vụ</th>
                <th scope="col">Mức phí tham khảo</th>
                <th scope="col">Công việc chính</th>
                <th scope="col">Kết quả đạt được</th>
              </tr>
            </thead>
            <tbody>
              ${specializedRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>

  `;

  return renderLayout({
    title: `Bảng giá dịch vụ GEO | Audit AI Visibility & Gói trọn gói - ${SITE.brandName}`,
    description: `Bảng giá dịch vụ GEO minh bạch: ${audit.name} từ ${audit.price}, ${growth.name} ${growth.price}/tháng và 5 hạng mục chuyên sâu kèm đầu ra cụ thể.`,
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
    ],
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
              <strong>${escapeHtml(tier.price)}</strong>
              <span>${escapeHtml(tier.unit)}</span>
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
      lead: 'Đo thương hiệu trên ChatGPT, Google AI Overviews, Perplexity và Gemini, rà soát kỹ thuật cho AI crawler và nhận lộ trình ưu tiên. Chi phí Audit được khấu trừ khi tiếp tục triển khai Gói GEO trọn gói.',
      actions: [
        { label: 'Đặt lịch tư vấn', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('track'),
      chips: AUDIT_TIERS.map((t) => `${t.name} ${t.price}`),
    })}
    ${pxAnswer({
      question: 'Audit AI Visibility giá bao nhiêu?',
      answer: `<b>${escapeHtml(t1.name)}</b> có giá ${escapeHtml(t1.price)} ${escapeHtml(t1.unit)}. <b>${escapeHtml(t2.name)}</b> có giá ${escapeHtml(t2.price)} ${escapeHtml(t2.unit)}. Cả hai đều bàn giao báo cáo hiện trạng trên AI, danh sách lỗi kỹ thuật cần sửa và lộ trình ưu tiên; khác nhau ở số câu hỏi kiểm tra và độ sâu phân tích đối thủ.`,
      facts: AUDIT_TIERS.map((t) => [t.name, `${t.price} ${t.unit}`]),
    })}
  </div>`;
  const bottom = `<div class="px">
    ${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(PRICING_FAQS, { title: 'Câu hỏi về chi phí' }) })}
    ${pxCta({
      eyebrow: 'Bắt đầu',
      title: 'Kiểm tra AI Visibility <em>trong 5–7 ngày</em>',
      text: 'Nhận báo cáo Share of Voice, danh sách lỗi cần sửa cho AI crawler và lộ trình hành động.',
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
    description:
      `Báo giá dịch vụ Audit AI Visibility từ ${t1.price}: kiểm thử câu hỏi trên AI Search, rà soát llms.txt, schema & entity và bàn giao lộ trình 30–90 ngày.`,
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
    ],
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
              <strong>${escapeHtml(pkg.price)}</strong>
              <span>${escapeHtml(pkg.unit)}</span>
            </div>
            <p class="card__desc">${escapeHtml(pkg.summary)}</p>
          </div>

          <div class="pricing-card__group">
            <span class="pricing-card__label">Hạng mục triển khai</span>
            <ul class="check-list">
              ${pkg.whatWeDo.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
            </ul>
          </div>

          <div class="pricing-card__group pricing-card__group--outcome">
            <span class="pricing-card__label">Giá trị khách hàng đạt được</span>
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
      title: 'Báo giá <em>GEO trọn gói</em> 90 ngày',
      lead: 'Kỹ thuật cho AI crawler, schema và thực thể, nội dung trả lời trực diện, nhắc tên từ nguồn bên ngoài và đo lường hằng tháng trong một lộ trình đồng bộ.',
      actions: [
        { label: 'Nhận đề xuất lộ trình', href: '/lien-he/' },
        { label: 'Xem dịch vụ Gói GEO trọn gói', href: '/dich-vu-geo/goi-geo-tron-goi/', primary: false },
      ],
      visual: pxVisual('package'),
      chips: fullPackages.map((p) => `${p.name} ${p.price}/tháng`),
    })}
    ${pxAnswer({
      question: 'Gói GEO trọn gói giá bao nhiêu?',
      answer: `<b>${escapeHtml(growth.name)}</b> có giá ${escapeHtml(growth.price)} ${escapeHtml(growth.unit)}, phù hợp doanh nghiệp một thị trường. <b>${escapeHtml(enterprise.name)}</b> từ ${escapeHtml(enterprise.price)} ${escapeHtml(enterprise.unit)} cho hệ thống nhiều ngành, nhiều ngôn ngữ. Phí Audit đầu kỳ được khấu trừ khi ký gói trong vòng 30 ngày.`,
      facts: fullPackages.map((p) => [p.name, `${p.price} ${p.unit}`]),
    })}
  </div>`;
  const bottom = `<div class="px">
    ${pxSection({
      id: 'lo-trinh',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Lộ trình 90 ngày', title: 'Làm gì và <em>bàn giao gì</em> mỗi tháng?', lead: 'Mốc thời gian là ước tính cho phạm vi thông thường; lịch cụ thể được chốt trong đề xuất.' })}
      ${pxSteps([
        { title: 'Tháng 1 · Nền tảng', text: 'Audit AI Visibility, dựng khung nội dung, cài llms.txt và mở đường cho AI crawler. Bàn giao: báo cáo hiện trạng, danh sách lỗi đã sửa.', time: 'Tuần 1–4' },
        { title: 'Tháng 2 · Nội dung & thực thể', text: 'Gắn đồ thị schema, viết lại trang trọng tâm theo kiểu trả lời trực diện 40–60 từ. Bàn giao: trang đã xuất bản, mã schema.', time: 'Tuần 5–8' },
        { title: 'Tháng 3 · Uy tín & đo lường', text: 'Nhắc tên từ nguồn bên ngoài, đo lại bộ câu hỏi ngành. Bàn giao: báo cáo so sánh đầu kỳ và đề xuất tiếp theo.', time: 'Tuần 9–12' },
        { title: 'Sau 90 ngày', text: 'Tiếp tục theo dõi hằng tháng hoặc để đội ngũ của bạn tự vận hành với tài liệu đã bàn giao.', time: 'Tùy chọn' },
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
    description:
      `Báo giá dịch vụ GEO trọn gói từ ${growth.price}/tháng: làm gì và bàn giao gì trong 90 ngày về kỹ thuật llms.txt, schema, nội dung và đo trích dẫn AI.`,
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
    ],
    content: `${top}<div class="tp gp gx">${content}</div>${bottom}`,
  });
}
