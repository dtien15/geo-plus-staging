import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl } from '../components/layout.mjs';

const CASE_PATTERNS = [
  {
    sector: 'B2B / SaaS',
    situation: 'Trang tính năng xây dựng theo SPA nặng JS, thiếu tệp llms.txt và thiếu bảng đối chiếu tính năng.',
    action: 'Chuyển pre-render HTML tĩnh cho các trang lõi, thêm /llms.txt, chuẩn hóa SoftwareApplication Schema và bảng so sánh.',
    verify: 'Kiểm tra trực tiếp AI crawler đọc 100% nội dung trang dịch vụ và ghi nhận trích dẫn nguồn chính thức trong bộ prompt so sánh.',
  },
  {
    sector: 'Thương mại điện tử',
    situation: 'Danh mục sản phẩm thiếu đoạn tư vấn chọn mua và thông số kỹ thuật rời rạc khó tổng hợp.',
    action: 'Bổ sung khối hướng dẫn chọn mua 40–60 từ ở đầu danh mục, đồng bộ Product / Offer Schema và bài hướng dẫn liên quan.',
    verify: 'Đối chiếu khả năng trích xuất thông số sản phẩm và độ chính xác giá/chính sách trên các nền tảng tìm kiếm AI.',
  },
  {
    sector: 'Giáo dục · Y tế',
    situation: 'Bài viết chuyên môn dài nhưng thiếu hồ sơ tác giả, thời điểm cập nhật và nguồn trích dẫn kiểm chứng.',
    action: 'Gắn Schema Person cho chuyên gia phụ trách, tách cấu trúc câu hỏi thường gặp và liên kết về trang dịch vụ chủ lực.',
    verify: 'Kiểm định hợp lệ dữ liệu có cấu trúc 100% và theo dõi bộ câu hỏi tư vấn chuyên ngành theo chu kỳ hàng tháng.',
  },
];

export function renderCaseStudyHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'case-study');

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">NHÓM 5 · CASE STUDY &amp; BẰNG CHỨNG</p>
          <h1 id="h1">Case study GEO.<br><span>Triển khai thật, đo lường thật.</span></h1>
        </div>
        <div>
          <p>Khung hồ sơ triển khai mẫu theo ngành, thị trường và tiêu chí nghiệm thu minh bạch. Chúng tôi không dùng số liệu giả lập mà trình bày rõ bài toán, cách xử lý và cách kiểm chứng kết quả.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra website của bạn</a>
            <a class="gp-text-link" href="/case-study/theo-nganh/">Xem theo ngành</a>
          </div>
        </div>
      </div>
      <nav class="gp-shell gp-service-index" aria-label="Các mục trong Case study">
        <a href="/case-study/theo-nganh/">Case study theo ngành</a>
        <a href="/case-study/thi-truong/">Case study theo thị trường</a>
        <a href="/case-study/danh-gia/">Tiêu chí đánh giá</a>
      </nav>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="gp-section-head" data-reveal>
          <div>
            <p class="gp-eyebrow">HỒ SƠ TRIỂN KHAI MẪU</p>
            <h2>3 tình huống điển hình trong dự án GEO</h2>
          </div>
          <p>Mỗi tình huống cho thấy rõ hiện trạng, hạng mục can thiệp và tiêu chí kiểm tra đầu ra.</p>
        </div>

        <div class="grid-3">
          ${CASE_PATTERNS.map(
            (c, idx) => `
            <article class="card" data-reveal data-delay="${idx * 65}">
              <div>
                <span class="card__tag">${escapeHtml(c.sector)}</span>
                <h3 style="margin-top:10px">Hiện trạng</h3>
                <p class="card__desc" style="margin-bottom:12px">${escapeHtml(c.situation)}</p>
                <h3>Cách triển khai</h3>
                <p class="card__desc" style="margin-bottom:12px">${escapeHtml(c.action)}</p>
                <h3>Cách kiểm chứng</h3>
                <p class="card__desc">${escapeHtml(c.verify)}</p>
              </div>
              <a class="card__more" href="/dich-vu-geo/">Xem dịch vụ áp dụng →</a>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="gp-section">
      <div class="gp-shell gp-service-close" data-reveal>
        <div>
          <p class="gp-eyebrow">BẮT ĐẦU TỪ DỮ LIỆU WEBSITE CỦA BẠN</p>
          <h2>Muốn kiểm tra hiện trạng trước khi triển khai?</h2>
          <p>Đặt lịch Audit AI Visibility để nhận đánh giá thực tế trên chính bộ câu hỏi của doanh nghiệp bạn.</p>
        </div>
        <a class="gp-button" href="/lien-he/">Đặt lịch tư vấn</a>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `${group.label} | Khung triển khai & Kiểm chứng - ${SITE.brandName}`,
    description: group.description,
    canonicalPath: group.href,
    activePath: group.href,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: group.label, href: group.href },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: group.label,
        url: absoluteUrl(group.href),
        description: group.description,
      },
    ],
    content,
  });
}

export function renderCaseStudySectorPage() {
  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CASE STUDY · THEO NGÀNH</p>
          <h1 id="h1">Triển khai GEO<br><span>theo đặc thù từng ngành.</span></h1>
        </div>
        <div>
          <p>Đối chiếu bài toán và hạng mục ưu tiên trên 5 nhóm ngành trong Hệ sinh thái GEO PLUS.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/he-sinh-thai/">Xem Hệ sinh thái 5 ngành</a>
            <a class="gp-text-link" href="/dich-vu-geo/goi-geo-tron-goi/">Xem Gói GEO trọn gói</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="table-wrap" data-reveal>
          <table class="geo-table">
            <thead>
              <tr>
                <th scope="col">Ngành</th>
                <th scope="col">Điểm nghẽn thường gặp</th>
                <th scope="col">Dịch vụ ưu tiên</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row"><a href="/giai-phap/thuong-mai-dien-tu/">Thương mại điện tử</a></th>
                <td>Thiếu Schema sản phẩm chi tiết &amp; bảng so sánh chọn mua</td>
                <td><a href="/dich-vu-geo/schema-entity/">Schema &amp; Entity</a> + <a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Nội dung AI</a></td>
              </tr>
              <tr>
                <th scope="row"><a href="/giai-phap/b2b-saas/">B2B / SaaS</a></th>
                <td>Tài liệu kỹ thuật khó crawl hoặc thiếu trang đối chiếu giải pháp</td>
                <td><a href="/dich-vu-geo/llms-txt-crawl-ai/">llms.txt &amp; crawl AI</a> + <a href="/dich-vu-geo/audit-ai-visibility/">Audit</a></td>
              </tr>
              <tr>
                <th scope="row"><a href="/giai-phap/giao-duc-y-te/">Giáo dục · Y tế</a></th>
                <td>Thiếu xác thực chuyên gia và nguồn tham chiếu rõ ràng</td>
                <td><a href="/dich-vu-geo/schema-entity/">Schema Person</a> + <a href="/dich-vu-geo/digital-pr-brand-mentions/">Digital PR</a></td>
              </tr>
              <tr>
                <th scope="row"><a href="/giai-phap/du-lich-khach-san/">Du lịch – khách sạn</a></th>
                <td>Nội dung phụ thuộc OTA, thiếu dữ liệu địa điểm đồng bộ</td>
                <td><a href="/dich-vu-geo/goi-geo-tron-goi/">Gói GEO trọn gói</a></td>
              </tr>
              <tr>
                <th scope="row"><a href="/giai-phap/bat-dong-san-tai-chinh/">Bất động sản · Tài chính</a></th>
                <td>Thông số dự án, điều kiện sản phẩm thiếu bảng chuẩn dễ sai lệch</td>
                <td><a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Nội dung chuẩn dữ liệu</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Case study theo ngành | Case study GEO - ${SITE.brandName}`,
    description: 'Phân tích bài toán và giải pháp GEO theo từng ngành: TMĐT, B2B/SaaS, Giáo dục - Y tế, Du lịch và Tài chính.',
    canonicalPath: '/case-study/theo-nganh/',
    activePath: '/case-study/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Case study', href: '/case-study/' },
      { label: 'Case study theo ngành', href: '/case-study/theo-nganh/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}

export function renderCaseStudyMarketPage() {
  const markets = [
    ['Việt Nam (VI)', 'Ưu tiên tiếng Việt tự nhiên theo hành vi hỏi trọn câu, chuẩn hóa địa danh & pháp nhân trong nước.', 'Giai đoạn 1'],
    ['Quốc tế (EN-GB / EN)', 'Chuẩn hóa thuật ngữ chuyên ngành, đồng bộ nguồn báo chí và nghiên cứu gốc tiếng Anh.', 'Mở rộng'],
    ['Nhật Bản (JA) · Hàn Quốc (KO) · Trung Quốc (ZH-CN)', 'Bản địa hóa cấu trúc câu hỏi và thực thể theo thị trường khi bản tiếng Việt đã ổn định.', 'Đa thị trường'],
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CASE STUDY · THEO THỊ TRƯỜNG</p>
          <h1 id="h1">Mở rộng GEO<br><span>theo thị trường &amp; ngôn ngữ.</span></h1>
        </div>
        <div>
          <p>Theo lộ trình triển khai chuẩn Silo, doanh nghiệp chỉ nhân bản đa ngôn ngữ sau khi cấu trúc lõi và dữ liệu tiếng Việt đã vận hành ổn định.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/goi-geo-tron-goi/">Xem gói GEO đa thị trường</a>
            <a class="gp-text-link" href="/bang-gia-geo/goi-geo-tron-goi/">Xem báo giá</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-3">
          ${markets
            .map(
              ([name, desc, tag], idx) => `
              <article class="card" data-reveal data-delay="${idx * 60}">
                <div>
                  <span class="card__tag">${escapeHtml(tag)}</span>
                  <h3 style="margin-top:10px">${escapeHtml(name)}</h3>
                  <p class="card__desc">${escapeHtml(desc)}</p>
                </div>
                <a class="card__more" href="/lien-he/">Trao đổi kế hoạch thị trường →</a>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Case study theo thị trường | Case study GEO - ${SITE.brandName}`,
    description: 'Chiến lược mở rộng GEO theo thị trường Việt Nam và đa ngôn ngữ EN, JA, KO, ZH-CN.',
    canonicalPath: '/case-study/thi-truong/',
    activePath: '/case-study/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Case study', href: '/case-study/' },
      { label: 'Case study theo thị trường', href: '/case-study/thi-truong/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}

export function renderCaseStudyReviewPage() {
  const criteria = [
    ['1. Nghiệm thu minh bạch theo đầu việc', 'Mỗi giai đoạn bàn giao đều có URL cụ thể, tệp cấu hình (llms.txt, JSON-LD) và biên bản kiểm tra kỹ thuật đi kèm.'],
    ['2. Đo lường cùng bộ câu hỏi cố định', 'So sánh trước và sau triển khai trên cùng nhóm prompt người mua để tránh đánh giá cảm tính từ một câu trả lời đơn lẻ.'],
    ['3. Chuyển giao làm chủ nội bộ', 'Tài liệu hướng dẫn biên tập Answer-First và checklist kiểm tra được bàn giao đầy đủ cho đội ngũ doanh nghiệp.'],
  ];

  const content = `<div class="tp gp gx">
    <section class="gp-service-hero">
      <div class="gp-shell gp-service-heading">
        <div>
          <p class="gp-eyebrow">CASE STUDY · TIÊU CHÍ ĐÁNH GIÁ</p>
          <h1 id="h1">Tiêu chuẩn nghiệm thu<br><span>và đánh giá dự án GEO.</span></h1>
        </div>
        <div>
          <p>Thay vì sử dụng lời khen ngợi chung chung, chúng tôi công khai bộ tiêu chí đánh giá mà mọi khách hàng có thể kiểm chứng trực tiếp trong quá trình đồng hành.</p>
          <div class="gp-actions">
            <a class="gp-button" href="/dich-vu-geo/audit-ai-visibility/">Trải nghiệm bước Audit</a>
            <a class="gp-text-link" href="/lien-he/">Đặt lịch trao đổi</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gp-section gp-soft">
      <div class="gp-shell">
        <div class="grid-3">
          ${criteria
            .map(
              ([title, desc], idx) => `
              <article class="card" data-reveal data-delay="${idx * 60}">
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
    title: `Testimonial & Tiêu chí đánh giá | Case study GEO - ${SITE.brandName}`,
    description: 'Tiêu chí đánh giá chất lượng triển khai và nghiệm thu minh bạch trong các dự án GEO PLUS.',
    canonicalPath: '/case-study/danh-gia/',
    activePath: '/case-study/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Case study', href: '/case-study/' },
      { label: 'Testimonial', href: '/case-study/danh-gia/' },
    ],
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    content,
  });
}
