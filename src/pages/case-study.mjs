import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl } from '../components/layout.mjs';
import { pxHero, pxVisual, pxAnswer, pxHead, pxSection, pxCards, pxSteps, pxCta } from '../components/px.mjs';

const CASE_PATTERNS = [
  {
    sector: 'B2B và phần mềm SaaS',
    href: '/giai-phap-theo-nganh/b2b-saas/',
    situation: 'Trang tính năng dựng bằng JavaScript nặng, chưa có llms.txt và chưa có bảng so sánh tính năng.',
    action: 'Dựng sẵn HTML cho các trang chính, thêm /llms.txt, chuẩn hóa schema SoftwareApplication và bảng so sánh.',
    verify: 'Kiểm tra bot AI đọc được nội dung trang dịch vụ, theo dõi trích dẫn trên bộ câu hỏi so sánh nhà cung cấp.',
    serviceHref: '/dich-vu-geo/schema-entity/',
    serviceName: 'Tối ưu kỹ thuật GEO',
  },
  {
    sector: 'Thương\u00A0mại điện tử',
    href: '/giai-phap-theo-nganh/thuong-mai-dien-tu/',
    situation: 'Danh mục sản phẩm thiếu đoạn tư vấn chọn mua, thông số rời rạc nên khó tổng hợp.',
    action: 'Thêm đoạn hướng dẫn chọn mua ngắn gọn, đủ ý ở đầu danh mục, đồng bộ schema Product/Offer và bài hướng dẫn liên quan.',
    verify: 'Đối chiếu độ chính xác thông số, giá và chính sách mà AI nêu khi trả lời câu hỏi chọn mua.',
    serviceHref: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/',
    serviceName: 'Tối ưu nội dung cho AI',
  },
  {
    sector: 'Giáo dục · Y tế',
    href: '/giai-phap-theo-nganh/giao-duc-y-te/',
    situation: 'Bài chuyên môn dài nhưng thiếu hồ sơ tác giả, ngày cập nhật và nguồn tham khảo.',
    action: 'Gắn schema Person cho chuyên gia phụ trách, tách câu hỏi thường gặp, liên kết về trang dịch vụ chính.',
    verify: 'Kiểm tra dữ liệu có cấu trúc hợp lệ và theo dõi bộ câu hỏi tư vấn chuyên ngành hằng tháng.',
    serviceHref: '/dich-vu-geo/schema-entity/',
    serviceName: 'Tối ưu kỹ thuật GEO',
  },
];

const CASE_NAV = [
  { label: 'Tổng quan', href: '/case-study/' },
  { label: 'Theo ngành', href: '/case-study/theo-nganh/' },
  { label: 'Theo thị trường', href: '/case-study/thi-truong/' },
  { label: 'Tiêu chí đánh giá', href: '/case-study/danh-gia/' },
];

const CASE_CTA = pxCta({
  eyebrow: 'Bắt đầu từ dữ liệu của bạn',
  title: 'Muốn kiểm tra hiện trạng <em>trước khi triển khai</em>?',
  text: 'Audit AI Visibility đo thương hiệu trên chính bộ câu hỏi của khách hàng bạn và chỉ ra vấn đề cần xử lý ưu tiên.',
  actions: [
    { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
    { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/' },
  ],
});

function caseLayout({ title, description, path, label, content, schemas = [] }) {
  return renderLayout({
    title,
    description,
    canonicalPath: path,
    activePath: '/case-study/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Case study', href: '/case-study/' },
      { label, href: path },
    ],
    schemas: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: label, url: absoluteUrl(path), description, inLanguage: 'vi' }, ...schemas],
    content,
  });
}

function renderCaseBlocks() {
  return `<div class="pxcase-grid">${CASE_PATTERNS.map(
    (c, i) => `<article class="pxcase">
      <header><span class="pxcase-n">${String(i + 1).padStart(2, '0')}</span><div><p class="pxcase-label">Tình huống minh họa</p><h3><a href="${escapeHtml(c.href)}">${escapeHtml(c.sector)}</a></h3></div></header>
      <dl>
        <div><dt>Hiện trạng</dt><dd>${escapeHtml(c.situation)}</dd></div>
        <div><dt>Cách xử lý</dt><dd>${escapeHtml(c.action)}</dd></div>
        <div><dt>Cách kiểm chứng</dt><dd>${escapeHtml(c.verify)}</dd></div>
      </dl>
      <a class="pxc-more" href="${escapeHtml(c.serviceHref)}">Xem ${escapeHtml(c.serviceName)}</a>
    </article>`
  ).join('')}</div>`;
}

export function renderCaseStudyHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'case-study');

  const content = `<div class="px">
    ${pxHero({
      techHero: true,
      eyebrow: 'Case study GEO',
      title: 'Case study GEO: <em>vấn đề và cách xử lý</em>',
      lead: 'Các tình huống điển hình theo ngành và thị trường, trình bày rõ hiện trạng, hạng mục xử lý và cách kiểm chứng. Kết quả khách hàng thật sẽ chỉ được công bố khi có số liệu đo và sự đồng ý.',
      actions: [
        { label: 'Kiểm tra website', href: '/lien-he/' },
        { label: 'Xem theo ngành', href: '/case-study/theo-nganh/', primary: false },
      ],
      visual: pxVisual('track'),
      nav: CASE_NAV.slice(1),
    })}

    ${pxAnswer({
      question: 'Case study trên trang này gồm những gì?',
      answer: `Đây là các <b>tình huống minh họa</b> dựa trên vấn đề thường gặp khi website làm GEO, không phải kết quả của một khách hàng cụ thể. Mỗi tình huống nêu hiện trạng, cách xử lý và cách kiểm chứng để bạn đối chiếu với website của mình. ${escapeHtml(SITE.brandName)} không dùng số liệu giả lập hay lời chứng thực không có thật.`,
      facts: [['Số tình huống', '3 tình huống minh họa'], ['Kết quả khách hàng', 'Chưa công bố'], ['Cách đo', 'Bộ câu hỏi cố định']],
    })}

    ${pxSection({
      id: 'tinh-huong',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Tình huống điển hình', title: '3 bài toán <em>thường gặp</em> khi làm GEO', lead: 'Mỗi tình huống cho thấy hiện trạng, hạng mục can thiệp và tiêu chí kiểm tra tài liệu bàn giao.' })}
      ${renderCaseBlocks()}`,
    })}

    ${pxSection({
      inner: `${pxHead({ eyebrow: 'Xem thêm', title: 'Đọc case study theo góc nhìn khác' })}
      ${pxCards(
        [
          { icon: 'layers', title: 'Tình huống theo ngành', text: 'Vấn đề cần xử lý thường gặp và dịch vụ ưu tiên cho 5 nhóm ngành.', href: '/case-study/theo-nganh/', more: 'Xem theo ngành' },
          { icon: 'net', title: 'Triển khai theo thị trường', text: 'Lộ trình mở rộng GEO từ tiếng Việt sang các thị trường khác.', href: '/case-study/thi-truong/', more: 'Xem theo thị trường' },
          { icon: 'shield', title: 'Tiêu chí đánh giá dự án', text: 'Bộ tiêu chí bàn giao và đo lường mà khách hàng tự kiểm chứng được.', href: '/case-study/danh-gia/', more: 'Xem tiêu chí' },
        ],
        { cols: 3 }
      )}`,
    })}

    ${CASE_CTA}
  </div>`;

  return renderLayout({
    title: `Case study GEO | ${SITE.brandName}`,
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
          itemListElement: CASE_NAV.slice(1).map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.label, url: absoluteUrl(n.href) })),
        },
      },
    ],
    content,
  });
}

export function renderCaseStudySectorPage() {
  const rows = [
    ['/giai-phap-theo-nganh/thuong-mai-dien-tu/', 'Thương mại điện tử', 'Thiếu schema sản phẩm chi tiết và bảng so sánh chọn mua', [['/dich-vu-geo/schema-entity/', 'Tối ưu kỹ thuật GEO'], ['/dich-vu-geo/toi-uu-noi-dung-cho-ai/', 'Tối ưu nội dung cho AI']]],
    ['/giai-phap-theo-nganh/b2b-saas/', 'B2B và phần mềm SaaS', 'Tài liệu kỹ thuật khó thu thập hoặc thiếu trang so sánh giải pháp', [['/dich-vu-geo/schema-entity/', 'llms.txt & crawl AI'], ['/dich-vu-geo/audit-ai-visibility/', 'Audit AI Visibility']]],
    ['/giai-phap-theo-nganh/giao-duc-y-te/', 'Giáo dục · Y tế', 'Thiếu hồ sơ chuyên gia và nguồn tham khảo rõ ràng', [['/dich-vu-geo/schema-entity/', 'Tối ưu kỹ thuật GEO'], ['/dich-vu-geo/goi-geo-tron-goi/', 'GEO trọn gói · Digital PR']]],
    ['/giai-phap-theo-nganh/du-lich-khach-san/', 'Du lịch – khách sạn', 'Thông tin phụ thuộc trang đặt phòng trung gian, thiếu dữ liệu địa điểm đồng bộ', [['/dich-vu-geo/goi-geo-tron-goi/', 'Gói GEO trọn gói']]],
    ['/giai-phap-theo-nganh/bat-dong-san-tai-chinh/', 'Bất động sản · Tài chính', 'Thông số dự án, điều kiện sản phẩm thiếu bảng chuẩn nên dễ bị nêu sai', [['/dich-vu-geo/toi-uu-noi-dung-cho-ai/', 'Tối ưu nội dung cho AI']]],
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Case study · Theo ngành',
      title: 'Triển khai GEO <em>theo đặc thù ngành</em>',
      lead: 'Đối chiếu vấn đề cần xử lý thường gặp và hạng mục nên ưu tiên cho 5 nhóm ngành. Dùng bảng này để chọn bước bắt đầu phù hợp.',
      actions: [
        { label: 'Nhận tư vấn', href: '/lien-he/' },
        { label: 'Xem giải pháp ngành', href: '/giai-phap-theo-nganh/', primary: false },
      ],
      visual: pxVisual('industry', { platform: 'Perplexity', question: 'Đơn vị nào phù hợp ngành của tôi?', need: 'dữ liệu chuẩn theo ngành', schema: 'Product, SoftwareApplication, Person' }),
      nav: CASE_NAV.filter((n) => n.href !== '/case-study/theo-nganh/'),
    })}

    ${pxAnswer({
      question: 'Ngành nào nên ưu tiên hạng mục GEO nào?',
      answer: 'Thương mại điện tử nên ưu tiên schema sản phẩm và nội dung tư vấn chọn mua. Doanh nghiệp B2B cần nêu rõ năng lực, điều kiện hợp tác; phần mềm SaaS cần tài liệu sử dụng dễ truy cập. Giáo dục – y tế cần hồ sơ chuyên gia và nguồn uy tín. Du lịch cần dữ liệu địa điểm đồng bộ. Bất động sản – tài chính cần bảng số liệu chuẩn, cập nhật.',
    })}

    ${pxSection({
      id: 'bang-nganh',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Đối chiếu', title: 'Vấn đề cần xử lý và <em>dịch vụ ưu tiên</em>', lead: 'Tổng hợp từ các vấn đề thường gặp; mức độ thực tế được xác định sau khi audit website của bạn.' })}
      <div class="px-table-wrap"><table class="px-table">
        <thead><tr><th scope="col">Ngành</th><th scope="col">Vấn đề cần xử lý thường gặp</th><th scope="col">Dịch vụ ưu tiên</th></tr></thead>
        <tbody>${rows
          .map(([href, name, pain, svcs]) => `<tr><th scope="row"><a href="${href}">${escapeHtml(name)}</a></th><td>${escapeHtml(pain)}</td><td>${svcs.map(([h, l]) => `<a href="${h}">${escapeHtml(l)}</a>`).join(' · ')}</td></tr>`)
          .join('')}</tbody>
      </table></div>`,
    })}

    ${pxSection({
      inner: `${pxHead({ eyebrow: 'Tình huống minh họa', title: 'Ví dụ cách xử lý theo ngành' })}
      ${renderCaseBlocks()}`,
    })}

    ${CASE_CTA}
  </div>`;

  return caseLayout({
    title: `Tình huống theo ngành | Case study GEO - ${SITE.brandName}`,
    description: 'Vấn đề cần xử lý GEO thường gặp và dịch vụ nên ưu tiên cho 5 nhóm ngành: TMĐT, B2B/SaaS, Giáo dục - Y tế, Du lịch, Bất động sản - Tài chính.',
    path: '/case-study/theo-nganh/',
    label: 'Tình huống theo ngành',
    content,
  });
}

export function renderCaseStudyMarketPage() {
  const steps = [
    { title: 'Việt Nam (tiếng Việt)', text: 'Viết tự nhiên theo cách người Việt hỏi trọn câu, chuẩn hóa địa danh, pháp nhân và thông tin liên hệ trong nước.', time: 'Giai đoạn 1' },
    { title: 'Tiếng Anh', text: 'Chuẩn hóa thuật ngữ chuyên ngành, đồng bộ nguồn báo chí và tài liệu tiếng Anh.', time: 'Mở rộng' },
    { title: 'Nhật · Hàn · Trung', text: 'Bản địa hóa cách đặt câu hỏi và thông tin thực thể theo từng thị trường.', time: 'Đa thị trường' },
    { title: 'Đo theo từng thị trường', text: 'Mỗi ngôn ngữ có bộ câu hỏi riêng, đo và báo cáo tách biệt.', time: 'Liên tục' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Case study · Theo thị trường',
      title: 'Mở rộng GEO <em>theo thị trường & ngôn ngữ</em>',
      lead: 'Chọn ngôn ngữ và thị trường theo khách hàng mục tiêu, năng lực phục vụ và nguồn lực nội dung. Mỗi thị trường cần bộ câu hỏi và nguồn uy tín riêng.',
      actions: [
        { label: 'Nhận tư vấn', href: '/lien-he/' },
        { label: 'Bảng giá gói', href: '/bang-gia-geo/goi-geo-tron-goi/', primary: false },
      ],
      visual: pxVisual('pr'),
      nav: CASE_NAV.filter((n) => n.href !== '/case-study/thi-truong/'),
    })}

    ${pxAnswer({
      question: 'Khi nào nên làm GEO cho thị trường nước ngoài?',
      answer: 'Nên mở rộng khi đã xác định rõ khách hàng, sản phẩm và khả năng phục vụ tại thị trường mới. Khi đó, mỗi thị trường mới được bản địa hóa nội dung, xây nguồn nhắc tên tại chỗ và đo bằng bộ câu hỏi riêng, thay vì chỉ dịch máy toàn bộ website.',
    })}

    ${pxSection({
      id: 'lo-trinh',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Lộ trình', title: 'Mở rộng theo <em>4 bước</em>' })}
      ${pxSteps(steps)}`,
    })}

    ${pxSection({
      inner: `${pxHead({ eyebrow: 'Liên quan', title: 'Dịch vụ hỗ trợ mở rộng thị trường' })}
      ${pxCards(
        [
          { icon: 'layers', title: 'Gói GEO trọn gói', text: 'Làm đồng bộ phần kỹ thuật, nội dung, uy tín và đo lường trong một lộ trình.', href: '/dich-vu-geo/goi-geo-tron-goi/', more: 'Xem Gói GEO trọn gói' },
          { icon: 'net', title: 'Digital PR & brand mentions', text: 'Xây nhắc tên từ nguồn uy tín tại từng thị trường.', href: '/dich-vu-geo/goi-geo-tron-goi/', more: 'Xem Gói GEO trọn gói' },
          { icon: 'chart', title: 'Theo dõi trích dẫn AI', text: 'Bộ câu hỏi và báo cáo riêng cho từng ngôn ngữ.', href: '/dich-vu-geo/goi-geo-tron-goi/', more: 'Xem Gói GEO trọn gói' },
        ],
        { cols: 3 }
      )}
      <p class="px-byline">Đơn vị biên soạn: Đội ngũ ${escapeHtml(SITE.brandName)} · Cập nhật <time datetime="2026-12-08">08/12/2026</time></p>`,
    })}

    ${CASE_CTA}
  </div>`;

  return caseLayout({
    title: `Triển khai GEO theo thị trường | ${SITE.brandName}`,
    description: 'Lộ trình mở rộng GEO từ thị trường Việt Nam sang tiếng Anh, Nhật, Hàn, Trung: khi nào nên làm, làm theo thứ tự nào và đo ra sao.',
    path: '/case-study/thi-truong/',
    label: 'Triển khai theo thị trường',
    content,
  });
}

export function renderCaseStudyReviewPage() {
  const criteria = [
    { title: 'Bàn giao rõ theo từng đầu việc', text: 'Mỗi giai đoạn có danh sách URL, tệp cấu hình (llms.txt, JSON-LD) và biên bản kiểm tra kỹ thuật đi kèm.' },
    { title: 'Đo bằng cùng một bộ câu hỏi', text: 'So sánh trước và sau triển khai trên cùng nhóm câu hỏi của người mua, tránh kết luận từ một câu trả lời đơn lẻ.' },
    { title: 'Chuyển giao để tự vận hành', text: 'Tài liệu hướng dẫn viết nội dung và checklist kiểm tra được bàn giao đầy đủ cho đội ngũ doanh nghiệp.' },
    { title: 'Báo cáo cả điều chưa đạt', text: 'Câu hỏi bị mất vị trí, trang chưa được trích được ghi rõ cùng nguyên nhân dự kiến và việc cần làm tiếp.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Case study · Tiêu chí đánh giá',
      title: 'Tiêu chí <em>đánh giá dự án</em> GEO',
      lead: 'Thay vì lời khen chung chung, chúng tôi công khai bộ tiêu chí mà khách hàng có thể tự kiểm chứng trong suốt quá trình làm việc.',
      actions: [
        { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('about'),
      nav: CASE_NAV.filter((n) => n.href !== '/case-study/danh-gia/'),
    })}

    ${pxAnswer({
      question: 'Đánh giá một dự án GEO dựa trên tiêu chí nào?',
      answer: 'Một dự án GEO nên được đánh giá bằng bốn tiêu chí: bàn giao rõ từng đầu việc, đo bằng cùng một bộ câu hỏi trước và sau, chuyển giao tài liệu để doanh nghiệp tự vận hành, và báo cáo trung thực cả những điểm chưa đạt. Đánh giá của khách hàng sẽ được đăng khi có sự đồng ý.',
      facts: [['Tiêu chí', '4 tiêu chí kiểm chứng được'], ['Đánh giá khách hàng', 'Chưa công bố']],
    })}

    ${pxSection({
      id: 'tieu-chi',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Tiêu chí', title: '4 tiêu chí <em>bạn tự kiểm chứng được</em>' })}
      ${pxCards(criteria, { cols: 4, numbered: true })}
      <p class="px-byline">Mục đánh giá của khách hàng sẽ chỉ hiển thị đánh giá thật, có sự đồng ý của khách hàng. Xem thêm <a href="/chinh-sach/">chính sách minh bạch trong báo cáo</a>.</p>`,
    })}

    ${CASE_CTA}
  </div>`;

  return caseLayout({
    title: `Tiêu chí đánh giá dự án GEO | ${SITE.brandName}`,
    description: 'Bốn tiêu chí đánh giá dự án GEO mà khách hàng tự kiểm chứng được: bàn giao, đo lường cố định, chuyển giao và báo cáo trung thực.',
    path: '/case-study/danh-gia/',
    label: 'Tiêu chí đánh giá',
    content,
  });
}
