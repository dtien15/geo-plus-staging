import { SITE, GEO_SERVICES } from '../data/site.mjs';
import { PRICING_PACKAGES, SPECIALIZED_SERVICE_PRICING } from '../data/pricing.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';

export function renderServiceDetailPage(service) {
  const isFullPackage = service.slug === 'goi-geo-tron-goi';
  const pkg = PRICING_PACKAGES.find((p) => p.id === service.slug);
  const inlinePrice = SPECIALIZED_SERVICE_PRICING[service.slug];
  const siblings = GEO_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  const whatWeDo = pkg ? pkg.whatWeDo : inlinePrice ? inlinePrice.whatWeDo : service.deliverables;
  const outcomes = pkg
    ? pkg.outcomes
    : inlinePrice
      ? inlinePrice.outcomes
      : ['Đo lường rõ đầu ra theo tiêu chuẩn GEO'];

  const pricingBlock = isFullPackage
    ? `
      <div class="gp-integrated" data-reveal>
        <div>
          <span class="gp-chip">CẶP TRANG DỊCH VỤ – BẢNG GIÁ</span>
          <h3>Báo giá Gói GEO trọn gói</h3>
          <p>Xem bảng so sánh chi tiết gói GEO Growth (28.000.000₫/tháng) &amp; GEO Enterprise (45.000.000₫/tháng) cùng lộ trình triển khai 90 ngày.</p>
          <a class="gp-text-link" href="/bang-gia-geo/goi-geo-tron-goi/">Xem bảng giá gói GEO trọn gói →</a>
        </div>
        <div class="gx-package-map">
          <div><span>Tháng 1</span><b>Audit &amp; Kỹ thuật AI</b></div>
          <div><span>Tháng 2</span><b>Nội dung &amp; Entity</b></div>
          <div><span>Tháng 3</span><b>Digital PR &amp; Đo lường</b></div>
          <small>Khấu trừ 100% chi phí Audit đầu kỳ nếu ký tiếp gói 90 ngày.</small>
        </div>
      </div>`
    : inlinePrice
      ? `
      <div class="pricing-card is-featured" id="bang-gia" data-reveal>
        <div>
          <div class="pricing-card__head">
            <span class="card__tag">Bảng giá tích hợp trong trang</span>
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
          <a class="btn btn--primary btn--sm" href="/lien-he/">Nhận đề xuất &amp; báo giá</a>
          <a class="btn btn--outline btn--sm" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra Audit trước</a>
        </div>
      </div>`
      : '';

  const serviceFaqs = [
    {
      question: `Khi nào nên triển khai ${service.name}?`,
      answer: `Phù hợp khi website đã xác định rõ nhu cầu ở mảng ${service.priorityTag.toLowerCase()} hoặc sau khi hoàn thành Audit AI Visibility để xử lý đúng điểm nghẽn ưu tiên.`,
    },
    {
      question: `${service.name} bàn giao những tài liệu gì?`,
      answer: service.deliverables.join('; ') + '.',
    },
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">DỊCH VỤ GEO · ${escapeHtml(service.priorityTag.toUpperCase())}</p>
          <h1 id="h1">${escapeHtml(service.name)}</h1>
        </div>
        <div>
          <p>${escapeHtml(service.shortDesc)}</p>
          <div class="gp-actions">
            <a class="gp-button" href="/lien-he/">Đặt lịch tư vấn</a>
            <a class="gp-text-link" href="${isFullPackage ? '/bang-gia-geo/goi-geo-tron-goi/' : '#bang-gia'}">${isFullPackage ? 'Xem bảng giá gói' : 'Xem chi phí tích hợp'}</a>
          </div>
        </div>
      </div>
      <nav class="gp-shell gp-service-index" aria-label="Điều hướng dịch vụ">
        <a href="#pham-vi">Phạm vi &amp; Đầu ra</a>
        <a href="${isFullPackage ? '/bang-gia-geo/goi-geo-tron-goi/' : '#bang-gia'}">Chi phí triển khai</a>
        <a href="#dich-vu-khac">Dịch vụ liên quan</a>
      </nav>
    </section>

    <section class="gp-section" id="pham-vi">
      <div class="gp-shell">
        <div class="grid-2" style="margin-bottom:36px">
          <article class="card" data-reveal>
            <div>
              <span class="card__tag">Phạm vi triển khai</span>
              <h2 style="margin-top:10px;font-size:1.35rem">Công việc thực hiện</h2>
              <ul class="check-list" style="margin-top:14px">
                ${whatWeDo.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          </article>

          <article class="card" data-reveal data-delay="70">
            <div>
              <span class="card__tag">Kết quả mục tiêu</span>
              <h2 style="margin-top:10px;font-size:1.35rem">Đầu ra &amp; Giá trị đạt được</h2>
              <ul class="outcome-list" style="margin-top:14px">
                ${outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
            <a class="card__more" href="/case-study/">Xem khung kiểm chứng thực tế →</a>
          </article>
        </div>

        ${pricingBlock}
      </div>
    </section>

    <section class="gp-section gp-soft" id="dich-vu-khac">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">HẠNG MỤC KHÁC TRONG SILO 1</p>
            <h2>Dịch vụ GEO liên quan</h2>
          </div>
          <a class="gp-text-link" href="/dich-vu-geo/">Về tổng quan Dịch vụ GEO →</a>
        </div>
        <div class="grid-2">
          ${siblings
            .map(
              (s) => `
              <article class="card" data-reveal>
                <div>
                  <span class="card__tag">${escapeHtml(s.priorityTag)}</span>
                  <h3 style="margin-top:8px"><a href="${escapeHtml(s.href)}">${escapeHtml(s.name)}</a></h3>
                  <p class="card__desc">${escapeHtml(s.shortDesc)}</p>
                </div>
                <a class="card__more" href="${escapeHtml(s.href)}">Chi tiết dịch vụ →</a>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `${service.name} | Dịch vụ GEO - ${SITE.brandName}`,
    description: service.shortDesc,
    canonicalPath: service.href,
    activePath: '/dich-vu-geo/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
      { label: service.name, href: service.href },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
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
      buildFaqSchema(serviceFaqs),
    ],
    content,
  });
}

export function renderAboutPage() {
  const pillars = [
    ['Trung thực dữ liệu', 'Không cam kết vị trí ảo trên AI Search; mọi đề xuất đều gắn với công việc và chỉ số kiểm chứng được.'],
    ['Chuẩn kỹ thuật & Nội dung', 'Kết hợp chặt chẽ kỹ sư dữ liệu cấu trúc (Schema, llms.txt) với biên tập viên chuyên sâu theo ngành.'],
    ['Chuyển giao bền vững', 'Mỗi dự án đều bàn giao tài liệu, khung prompt đo lường và quy trình để đội ngũ nội bộ tiếp nối lâu dài.'],
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">VỀ CHÚNG TÔI · ${escapeHtml(SITE.brandName)}</p>
          <h1 id="h1">Xây dựng nền tảng thương hiệu<br><span>đáng tin cậy trong kỷ nguyên AI.</span></h1>
        </div>
        <div>
          <p>${escapeHtml(SITE.brandName)} (${escapeHtml(SITE.legalName)}) tập trung vào chiến lược hiện diện thương hiệu trên các công cụ tìm kiếm tạo sinh, đặt sự minh bạch dữ liệu và giá trị thực tế cho người đọc làm trọng tâm.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/">Khám phá Dịch vụ GEO</a>
            <a class="gp-text-link" href="/lien-he/">Liên hệ đội ngũ</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">NGUYÊN TẮC HOẠT ĐỘNG</p>
            <h2>3 giá trị cốt lõi trong mọi dự án</h2>
          </div>
        </div>
        <div class="grid-3">
          ${pillars
            .map(
              ([title, desc], idx) => `
              <article class="card" data-reveal data-delay="${idx * 65}">
                <span class="card__num">0${idx + 1}</span>
                <h3>${escapeHtml(title)}</h3>
                <p class="card__desc">${escapeHtml(desc)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Về chúng tôi | ${SITE.brandName}`,
    description: `Tìm hiểu về ${SITE.brandName}, sứ mệnh tối ưu hóa công cụ tạo sinh (GEO) và nguyên tắc đồng hành minh bạch cùng doanh nghiệp.`,
    canonicalPath: '/ve-chung-toi/',
    activePath: '/ve-chung-toi/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Về chúng tôi', href: '/ve-chung-toi/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}

export function renderPolicyPage() {
  const sections = [
    ['1. Bảo mật thông tin & dữ liệu website', 'Mọi thông tin liên hệ, tên miền, cấu trúc dữ liệu và báo cáo Audit AI Visibility của khách hàng chỉ phục vụ cho mục đích tư vấn và triển khai dự án, không chia sẻ cho bên thứ ba khi chưa có sự đồng ý.'],
    ['2. Quyền sở hữu nội dung & tài sản kỹ thuật', 'Toàn bộ bài viết, tệp llms.txt, mã Schema JSON-LD và tài liệu hướng dẫn bàn giao thuộc quyền sở hữu đầy đủ của doanh nghiệp khách hàng sau khi nghiệm thu.'],
    ['3. Tiêu chuẩn minh bạch trong báo cáo', 'Các công cụ tìm kiếm AI thay đổi câu trả lời theo thời điểm và ngữ cảnh truy vấn. Chúng tôi cam kết báo cáo trung thực dựa trên bộ câu hỏi kiểm chuẩn cố định, không sử dụng số liệu giả lập.'],
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CHÍNH SÁCH &amp; ĐIỀU KHOẢN</p>
          <h1 id="h1">Chính sách bảo mật<br><span>và nguyên tắc triển khai.</span></h1>
        </div>
        <div>
          <p>Quy định minh bạch về bảo mật dữ liệu khách hàng, quyền sở hữu tài sản số và tiêu chuẩn nghiệm thu dịch vụ tại ${escapeHtml(SITE.brandName)}.</p>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-3">
          ${sections
            .map(
              ([title, desc], idx) => `
              <article class="card" data-reveal data-delay="${idx * 65}">
                <h3>${escapeHtml(title)}</h3>
                <p class="card__desc">${escapeHtml(desc)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Chính sách & điều khoản | ${SITE.brandName}`,
    description: `Chính sách bảo mật thông tin, quyền sở hữu tài sản và điều khoản minh bạch dịch vụ tại ${SITE.brandName}.`,
    canonicalPath: '/chinh-sach/',
    activePath: '/chinh-sach/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Chính sách & điều khoản', href: '/chinh-sach/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}
