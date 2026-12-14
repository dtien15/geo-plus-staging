import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { ECOSYSTEM_INDUSTRIES } from '../data/pricing.mjs';
import { INDUSTRY_CONTENT, INDUSTRY_FAQ } from '../data/page-content.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxHero, pxVisual, pxAnswer, pxHead, pxSection, pxCards, pxScope, pxCta, pxFaq } from '../components/px.mjs';

const INDUSTRY_MATRIX = [
  {
    href: '/giai-phap-theo-nganh/thuong-mai-dien-tu/',
    name: 'Thương mại điện tử',
    icon: 'shopping-bag',
    platform: 'ChatGPT',
    aiNeed: 'So sánh sản phẩm, thông số, chính sách bảo hành & đánh giá thật',
    schemaFocus: 'Product, Offer, FAQPage',
    challenge: 'Mô tả sản phẩm ngắn hoặc trùng lặp từ nhà sản xuất khiến AI bỏ qua khi gợi ý mua sắm.',
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    serviceLabel: 'Gói GEO trọn gói',
  },
  {
    href: '/giai-phap-theo-nganh/du-lich-khach-san/',
    name: 'Du lịch – khách sạn',
    icon: 'map-pin',
    platform: 'Google AI Overviews',
    aiNeed: 'Lịch trình gợi ý, vị trí, tiện ích phòng, trải nghiệm địa phương',
    schemaFocus: 'Hotel, LocalBusiness, TouristAttraction',
    challenge: 'Thông tin phụ thuộc vào trang đặt phòng trung gian, website chính thiếu dữ liệu điểm đến và giá rõ ràng.',
    serviceHref: '/dich-vu-geo/audit-ai-visibility/',
    serviceLabel: 'Audit AI Visibility',
  },
  {
    href: '/giai-phap-theo-nganh/giao-duc-y-te/',
    name: 'Giáo dục · Y tế',
    icon: 'graduation-cap',
    platform: 'Perplexity',
    aiNeed: 'Xác thực chuyên môn tác giả, cơ sở kiểm chứng, quy trình minh bạch',
    schemaFocus: 'Person, EducationalOrganization, MedicalOrganization',
    challenge: 'Nội dung ảnh hưởng đến sức khỏe, học tập đòi hỏi hồ sơ chuyên gia rõ ràng để AI tin cậy.',
    serviceHref: '/dich-vu-geo/schema-entity/',
    serviceLabel: 'Tối ưu kỹ thuật GEO',
  },
  {
    href: '/giai-phap-theo-nganh/b2b-saas/',
    name: 'B2B và phần mềm SaaS',
    icon: 'cloud',
    platform: 'ChatGPT',
    aiNeed: 'So sánh tính năng, tích hợp API, tài liệu kỹ thuật và ví dụ sử dụng',
    schemaFocus: 'SoftwareApplication, TechArticle, Organization',
    challenge: 'Tài liệu sản phẩm rời rạc hoặc chỉ hiện khi chạy JavaScript khiến AI crawler khó đọc tính năng cốt lõi.',
    serviceHref: '/dich-vu-geo/schema-entity/',
    serviceLabel: 'Tối ưu kỹ thuật GEO',
  },
  {
    href: '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/',
    name: 'Bất động sản · Tài chính',
    icon: 'landmark',
    platform: 'Gemini',
    aiNeed: 'Thông số dự án, pháp lý, điều kiện dịch vụ và độ chính xác số liệu',
    schemaFocus: 'FinancialProduct, RealEstateListing, Organization',
    challenge: 'Số liệu dễ bị AI tổng hợp sai nếu thiếu bảng dữ liệu chuẩn và nguồn báo chí uy tín.',
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    serviceLabel: 'GEO trọn gói',
  },
];

// Nhan ngan cho nut thu hai o hero trang nganh (de 2 nut dung cung hang tren dien thoai)
const SHORT_SERVICE_LABEL = {
  '/dich-vu-geo/schema-entity/': 'Xem kỹ thuật GEO',
  '/dich-vu-geo/goi-geo-tron-goi/': 'Xem GEO trọn gói',
  '/dich-vu-geo/audit-ai-visibility/': 'Xem dịch vụ Audit',
};

const SERVICE_NAME_BY_HREF = {
  '/dich-vu-geo/audit-ai-visibility/': 'Audit AI Visibility',
  '/dich-vu-geo/goi-geo-tron-goi/': 'Gói GEO trọn gói',
  '/dich-vu-geo/toi-uu-noi-dung-cho-ai/': 'Tối ưu nội dung cho AI',
  '/dich-vu-geo/schema-entity/': 'Tối ưu kỹ thuật GEO',
};

const PRICE_NAME_BY_HREF = {
  '/bang-gia-geo/audit-ai-visibility/': 'Giá Audit AI Visibility',
  '/bang-gia-geo/goi-geo-tron-goi/': 'Giá Gói GEO trọn gói',
};

export function renderEcosystemHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'giai-phap-theo-nganh');

  const table = `<div class="px-table-wrap"><table class="px-table">
    <thead><tr><th scope="col">Lĩnh vực</th><th scope="col">AI cần thông tin gì</th><th scope="col">Thông tin cần làm rõ</th><th scope="col">Nên bắt đầu từ</th></tr></thead>
    <tbody>${INDUSTRY_MATRIX.map(
      (i) => `<tr><th scope="row"><a href="${escapeHtml(i.href)}">${escapeHtml(i.name)}</a></th><td>${escapeHtml(i.aiNeed)}</td><td><code>${escapeHtml(i.aiNeed)}</code></td><td><a href="${escapeHtml(i.serviceHref)}">${escapeHtml(i.serviceLabel)}</a></td></tr>`
    ).join('')}</tbody>
  </table></div>`;

  const content = `<div class="px">
    ${pxHero({
      techHero: true,
      eyebrow: 'GEO theo ngành',
      title: 'Mỗi ngành, <em>khách hỏi AI một kiểu</em>',
      lead: 'Mỗi ngành có cách khách hàng đặt câu hỏi cho AI và tiêu chuẩn tin cậy khác nhau. Chọn lĩnh vực của bạn để xem AI cần thông tin gì và nên ưu tiên hạng mục nào.',
      actions: [
        { label: 'Nhận tư vấn', href: '/lien-he/' },
        { label: 'Bảng giá GEO', href: '/bang-gia-geo/', primary: false },
      ],
      visual: '<img class="taste-hero-photo" src="/assets/images/industry-b2b.webp" alt="Minh họa trao đổi nhu cầu website theo lĩnh vực kinh doanh" width="720" height="480">',
      nav: INDUSTRY_MATRIX.map((i) => ({ label: i.name, href: i.href })),
    })}

    ${pxAnswer({
      question: 'Vì sao GEO cần làm khác nhau theo từng ngành?',
      answer: 'Vì mỗi ngành có loại câu hỏi và tiêu chuẩn tin cậy riêng. Thương mại điện tử cần thông số và giá, du lịch cần vị trí và tiện ích, giáo dục – y tế cần chuyên môn được xác thực, B2B cần thông tin năng lực và điều kiện hợp tác rõ ràng, bất động sản – tài chính cần số liệu chính xác. Ưu tiên đúng giúp tránh đầu tư dàn trải.',
      facts: [['Số lĩnh vực', '5 nhóm ngành'], ['Đo lường', 'Bộ câu hỏi riêng cho từng ngành'], ['Bắt đầu', 'Audit AI Visibility']],
    })}

    ${pxSection({
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Chọn lĩnh vực', title: 'Bạn đang kinh doanh <em>trong ngành nào</em>?' })}
      ${pxCards(INDUSTRY_MATRIX.map((i) => ({ icon: i.icon, tag: i.serviceLabel, title: i.name, text: i.challenge, href: i.href, more: `Giải pháp ${i.name}` })), { cols: 3 })}`,
    })}

    ${pxSection({
      inner: `${pxHead({ eyebrow: 'So sánh nhanh', title: 'AI cần gì ở mỗi ngành?', lead: 'Bảng tóm tắt giúp bạn biết nên chuẩn bị dữ liệu gì và bắt đầu từ hạng mục nào.' })}
      ${table}
      <p class="px-byline">Xem thêm <a href="/case-study/theo-nganh/">tình huống minh họa theo ngành</a> và <a href="/dich-vu-geo/">toàn bộ dịch vụ GEO</a>.</p>`,
    })}

    ${pxCta({
      eyebrow: 'Kiểm tra theo ngành',
      title: 'AI đang nhắc tên ai <em>trong ngành của bạn</em>?',
      text: 'Bắt đầu bằng bộ câu hỏi đặc thù ngành để biết vị trí hiện tại và đối thủ đang được gợi ý.',
      actions: [
        { label: 'Nhận tư vấn', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/' },
      ],
    })}
  </div>`;

  return renderLayout({
    title: `${group.label} | 5 Lĩnh vực triển khai GEO - ${SITE.brandName}`,
    description: group.description,
    canonicalPath: group.href,
    activePath: group.href,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: group.label, href: group.href },
    ],
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: group.label,
        url: absoluteUrl(group.href),
        description: group.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: INDUSTRY_MATRIX.map((i, idx) => ({ '@type': 'ListItem', position: idx + 1, name: i.name, url: absoluteUrl(i.href) })),
        },
      },
    ],
    content,
  });
}

export function renderIndustryPage(href) {
  const industry = ECOSYSTEM_INDUSTRIES[href];
  const meta = INDUSTRY_MATRIX.find((m) => m.href === href);
  const c = INDUSTRY_CONTENT[href];
  const siblings = INDUSTRY_MATRIX.filter((m) => m.href !== href);
  const faqs = INDUSTRY_FAQ[href] || [];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: `GEO theo ngành · ${industry.name}`,
      title: c.titleHtml,
      lead: industry.summary,
      actions: [
        { label: 'Nhận tư vấn', href: '/lien-he/' },
        { label: SHORT_SERVICE_LABEL[meta.serviceHref] || `Xem ${meta.serviceLabel}`, href: meta.serviceHref, primary: false },
      ],
      chips: [],
      visual: `<img class="taste-hero-photo" src="/assets/images/industry-${({'thuong-mai-dien-tu':'retail','du-lich-khach-san':'hospitality','giao-duc-y-te':'education','b2b-saas':'b2b','bat-dong-san-tai-chinh':'property'})[meta.href.split('/').filter(Boolean).at(-1)]}.webp" alt="Minh họa lĩnh vực ${escapeHtml(meta.name)}" width="720" height="480">`,
      nav: [
        { label: 'Trả lời nhanh', href: '#tra-loi-nhanh' },
        { label: 'Dấu hiệu', href: '#dau-hieu' },
        { label: 'Câu hỏi khách hay hỏi AI', href: '#cau-hoi-ai' },
        { label: 'Phạm vi', href: '#pham-vi' },
        ...(faqs.length ? [{ label: 'Câu hỏi thường gặp', href: '#cau-hoi' }] : []),
        { label: 'Lĩnh vực khác', href: '#linh-vuc-khac' },
      ],
    })}

    ${pxAnswer({
      question: `GEO cho ${industry.name} cần tập trung vào đâu?`,
      answer: c.answer,
      facts: [['AI cần', meta.aiNeed], ['Cần xác nhận', 'Thông tin chính thức và người phụ trách'], ['Nên bắt đầu', meta.serviceLabel]],
    })}

    ${pxSection({
      id: 'dau-hieu',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Dấu hiệu', title: 'Website ngành bạn có <em>đang gặp</em> những điều này?', lead: meta.challenge })}
      ${pxCards(c.signs.map((t, i) => ({ icon: ['eye', 'file-text', 'link'][i] || 'sparkles', title: t, text: i === 0 ? 'Khi đó AI dễ chọn nguồn khác để trả lời thay vì website của bạn.' : i === 1 ? 'Người đọc và AI đều thiếu căn cứ để tin và trích dẫn.' : 'Thông tin lệch nhau làm giảm độ tin cậy của toàn bộ website.' })), { cols: 3 })}`,
    })}

    ${pxSection({
      id: 'cau-hoi-ai',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Hành vi tìm kiếm', title: 'Khách hàng ngành này <em>hỏi AI</em> những gì?', lead: 'Các nhóm câu hỏi này là cơ sở để xây bộ câu hỏi đo lường riêng cho doanh nghiệp.' })}
      ${pxCards(
        c.prompts.map((p, i) => ({
          tag: ['Tìm hiểu', 'So sánh', 'Chọn nhà cung cấp'][i],
          title: p,
          text: [
            'Khách mới bắt đầu tìm hiểu nhu cầu. Website cần trang giải thích rõ, có đoạn trả lời ngắn.',
            'Khách đặt các lựa chọn cạnh nhau. Bảng so sánh và thông số có nguồn giúp AI trích đúng.',
            'Khách sắp ra quyết định. Thông tin liên hệ, giá, chính sách và đánh giá thật cần nhất quán.',
          ][i],
        })),
        { cols: 3, numbered: true }
      )}`,
    })}

    ${pxSection({
      id: 'pham-vi',
      inner: `${pxHead({ eyebrow: 'Triển khai', title: `Ngành ${escapeHtml(industry.name)} <em>nên làm gì trước?</em>`, lead: 'Phạm vi cụ thể được chốt sau khi đo hiện trạng bằng bộ câu hỏi đặc thù ngành.' })}
      ${pxScope({
        doItems: [...industry.whatWeDo, `Loại mã mô tả thông tin dành cho kỹ thuật: ${meta.schemaFocus}`],
        getItems: [...industry.outcomes, 'Báo cáo định kỳ trên bộ câu hỏi riêng của ngành'],
        note: 'Không cam kết vị trí trên AI. Kết quả được đo và báo cáo trung thực trên cùng một bộ câu hỏi giữa các kỳ.',
      })}
      <div class="px-actions" style="margin-top:28px">
        <a class="pxb pxb--pri" href="${escapeHtml(industry.recommendedServiceHref)}">Xem ${escapeHtml(SERVICE_NAME_BY_HREF[industry.recommendedServiceHref] || meta.serviceLabel)}</a>
        <a class="pxb pxb--ghost" href="${escapeHtml(industry.recommendedPriceHref)}">Xem ${escapeHtml(PRICE_NAME_BY_HREF[industry.recommendedPriceHref] || 'bảng giá GEO')}</a>
      </div>`,
    })}

    ${faqs.length ? pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(faqs, { lead: `Những câu doanh nghiệp ${industry.name} hay hỏi trước khi triển khai GEO.` }) }) : ''}

    ${pxSection({
      id: 'linh-vuc-khac',
      inner: `${pxHead({ eyebrow: 'Lĩnh vực khác', title: 'Xem cách làm <em>ở ngành khác</em>' })}
      ${pxCards(siblings.map((s) => ({ icon: s.icon, tag: s.serviceLabel, title: s.name, text: s.aiNeed, href: s.href, more: `Giải pháp ${s.name}` })), { cols: 4 })}
      <p class="px-byline">Xem <a href="/giai-phap-theo-nganh/">tổng quan giải pháp theo ngành</a> hoặc <a href="/case-study/theo-nganh/">tình huống minh họa theo ngành</a>.</p>`,
    })}

    ${pxCta({
      eyebrow: industry.name,
      title: 'Muốn biết AI đang gợi ý <em>ai trong ngành bạn</em>?',
      text: 'Gửi website, đội ngũ sẽ chạy thử bộ câu hỏi đặc thù ngành và đề xuất bước bắt đầu.',
      actions: [
        { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/' },
      ],
    })}
  </div>`;

  return renderLayout({
    title: `${industry.name} | GEO theo ngành - ${SITE.brandName}`,
    description: industry.summary,
    canonicalPath: href,
    activePath: '/giai-phap-theo-nganh/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Giải pháp theo ngành', href: '/giai-phap-theo-nganh/' },
      { label: industry.name, href: href },
    ],
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: industry.headline,
        url: absoluteUrl(href),
        description: industry.summary,
        about: { '@type': 'Thing', name: industry.name },
        publisher: { '@type': 'Organization', name: SITE.brandName, url: absoluteUrl('/') },
      },
      buildFaqSchema(faqs),
    ].filter(Boolean),
    content,
  });
}
