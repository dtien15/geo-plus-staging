/**
 * Nguon du lieu trung tam cho cau truc 6 silo, menu, footer, breadcrumb va danh muc dich vu GEO.
 * Tuan thu so do silo, quy tac cap trang dich vu - bang gia va lien ket noi bo.
 */

export const SITE = {
  brandName: 'GEO PLUS',
  legalName: '',
  tagline: 'Dịch vụ Tối ưu hóa Công cụ Tạo sinh (GEO)',
  domain: process.env.SITE_URL || 'https://dtien15.github.io/geo-plus-staging',
  email: '',
  phone: '0900 000 000',
  phoneHref: 'tel:+84900000000',
  address: 'TP. Hồ Chí Minh, Việt Nam',
  locale: 'vi_VN',
  language: 'vi',
};

/**
 * Cac trang dang phat hanh. Khi build chi xuat cac trang nay; menu, footer va
 * link trong noi dung tro toi trang chua co se duoc an hoac thanh chu thuong.
 * Them duong dan vao day khi trang moi san sang.
 */
export const LIVE_ROUTES = [
  '/',
  // Silo 1: Dich vu GEO
  '/dich-vu-geo/',
  '/dich-vu-geo/audit-ai-visibility/',
  '/dich-vu-geo/goi-geo-tron-goi/',
  '/dich-vu-geo/toi-uu-noi-dung-cho-ai/',
  '/dich-vu-geo/schema-entity/',
  '/dich-vu-geo/llms-txt-crawl-ai/',
  '/dich-vu-geo/digital-pr-brand-mentions/',
  '/dich-vu-geo/theo-doi-trich-dan-ai/',
  // Silo 2: Bang gia GEO
  '/bang-gia-geo/',
  '/bang-gia-geo/goi-geo-tron-goi/',
  '/bang-gia-geo/audit-ai-visibility/',
  // Silo 3: He sinh thai
  '/he-sinh-thai/',
  '/he-sinh-thai/thuong-mai-dien-tu/',
  '/he-sinh-thai/du-lich-khach-san/',
  '/he-sinh-thai/giao-duc-y-te/',
  '/he-sinh-thai/b2b-saas/',
  '/he-sinh-thai/bat-dong-san-tai-chinh/',
  // Silo 4: Kien thuc GEO
  '/kien-thuc/',
  '/kien-thuc/geo-co-ban/',
  '/kien-thuc/geo-co-ban/geo-la-gi/',
  '/kien-thuc/nen-tang-ai/',
  '/kien-thuc/huong-dan/',
  '/kien-thuc/huong-dan/ai-visibility-la-gi/',
  '/kien-thuc/huong-dan/checklist-audit-geo/',
  '/kien-thuc/huong-dan/llms-txt-la-gi/',
  '/kien-thuc/nghien-cuu/',
  // Silo 5: Case study
  '/case-study/',
  '/case-study/theo-nganh/',
  '/case-study/thi-truong/',
  '/case-study/danh-gia/',
  // Silo 6: Cong cu mien phi
  '/cong-cu/',
  '/cong-cu/kiem-tra-ai-visibility/',
  '/cong-cu/kiem-tra-llms-txt/',
  '/cong-cu/tao-schema/',
  // Trang ho tro
  '/lien-he/',
  '/ve-chung-toi/',
  '/chinh-sach/',
];

/**
 * URL cu da doi -> URL moi. Build sinh trang chuyen huong tai URL cu (GitHub Pages khong co 301).
 * Khi len domain that: cau hinh redirect 301 tuong ung o hosting/CDN.
 */
export const REDIRECTS = {
  '/giai-phap/thuong-mai-dien-tu/': '/he-sinh-thai/thuong-mai-dien-tu/',
  '/giai-phap/du-lich-khach-san/': '/he-sinh-thai/du-lich-khach-san/',
  '/giai-phap/giao-duc-y-te/': '/he-sinh-thai/giao-duc-y-te/',
  '/giai-phap/b2b-saas/': '/he-sinh-thai/b2b-saas/',
  '/giai-phap/bat-dong-san-tai-chinh/': '/he-sinh-thai/bat-dong-san-tai-chinh/',
};

/** Link noi bo co dan toi trang dang phat hanh (hoac tep tinh nhu /llms.txt) khong. */
export function isLiveHref(href = '') {
  if (!href.startsWith('/')) return true;
  const pathOnly = href.replace(/[?#].*$/, '');
  if (/\.[a-z0-9]+$/i.test(pathOnly)) return true;
  return LIVE_ROUTES.includes(pathOnly);
}

export const SUPPORT_PAGES = [
  { label: 'Về chúng tôi', href: '/ve-chung-toi/', summary: 'Đội ngũ chuyên gia SEO, Schema và GEO.' },
  { label: 'Liên hệ & đặt lịch', href: '/lien-he/', summary: 'Đặt lịch tư vấn 1:1 và nhận đề xuất lộ trình GEO.' },
  { label: 'Chính sách & điều khoản', href: '/chinh-sach/', summary: 'Chính sách bảo mật, điều khoản dịch vụ và minh bạch dữ liệu.' },
];

export const SILO_GROUPS = [
  {
    id: 'dich-vu-geo',
    order: 1,
    label: 'Dịch vụ GEO',
    href: '/dich-vu-geo/',
    hubKeyword: 'dịch vụ GEO',
    description: 'Triển khai toàn diện từ Audit AI Visibility, tối ưu nội dung, Schema & Entity đến theo dõi trích dẫn AI.',
    /* Mega menu: cac dich vu xep theo nhom (section = chi so trong menuSections). Them dich vu moi chi can them vao children. */
    menuSections: [
      { title: 'Bắt đầu', featured: true },
      { title: 'Nội dung & uy tín' },
      { title: 'Kỹ thuật' },
      { title: 'Đo lường' },
    ],
    children: [
      { label: 'Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', featured: true, badge: 'Khởi điểm', section: 0, icon: 'scan-search', desc: 'Đo mức độ thương hiệu được 4 nền tảng AI nhắc tên, chỉ ra điểm nghẽn.' },
      { label: 'Gói GEO trọn gói', href: '/dich-vu-geo/goi-geo-tron-goi/', featured: true, badge: 'Chủ lực', section: 0, icon: 'layers', desc: 'Triển khai đồng bộ kỹ thuật, nội dung, Schema và tín hiệu thương hiệu.' },
      { label: 'Tối ưu nội dung cho AI', href: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/', section: 1, icon: 'file-text', desc: 'Viết lại nội dung dạng trả lời trực diện để AI dễ trích dẫn.' },
      { label: 'Schema & Entity', href: '/dich-vu-geo/schema-entity/', section: 2, icon: 'braces', desc: 'Dữ liệu có cấu trúc JSON-LD giúp AI hiểu đúng thực thể thương hiệu.' },
      { label: 'llms.txt & crawl AI', href: '/dich-vu-geo/llms-txt-crawl-ai/', section: 2, icon: 'bot', desc: 'Cấu hình robots.txt, llms.txt, sitemap để bot AI đọc trọn nội dung.' },
      { label: 'Digital PR & brand mentions', href: '/dich-vu-geo/digital-pr-brand-mentions/', section: 1, icon: 'megaphone', desc: 'Tăng tần suất được nhắc tên trên báo ngành và nguồn uy tín.' },
      { label: 'Theo dõi trích dẫn AI', href: '/dich-vu-geo/theo-doi-trich-dan-ai/', section: 3, icon: 'trending-up', desc: 'Giám sát tỷ lệ xuất hiện, sắc thái câu trả lời và nguồn được trích.' },
    ],
  },
  {
    id: 'bang-gia-geo',
    order: 2,
    label: 'Bảng giá GEO',
    href: '/bang-gia-geo/',
    hubKeyword: 'báo giá dịch vụ GEO',
    description: 'Chi phí minh bạch cho Gói GEO trọn gói, Audit AI Visibility và các hạng mục tối ưu theo nhu cầu.',
    children: [
      { label: 'Giá gói GEO trọn gói', href: '/bang-gia-geo/goi-geo-tron-goi/' },
      { label: 'Giá Audit AI Visibility', href: '/bang-gia-geo/audit-ai-visibility/' },
    ],
  },
  {
    id: 'he-sinh-thai',
    order: 3,
    label: 'Hệ sinh thái',
    href: '/he-sinh-thai/',
    hubKeyword: 'hệ sinh thái GEO',
    description: 'Hệ sinh thái giải pháp GEO chuyên sâu theo 5 lĩnh vực trọng điểm.',
    children: [
      { label: 'Thương mại điện tử', href: '/he-sinh-thai/thuong-mai-dien-tu/' },
      { label: 'Du lịch – khách sạn', href: '/he-sinh-thai/du-lich-khach-san/' },
      { label: 'Giáo dục · Y tế', href: '/he-sinh-thai/giao-duc-y-te/' },
      { label: 'B2B / SaaS', href: '/he-sinh-thai/b2b-saas/' },
      { label: 'Bất động sản · Tài chính', href: '/he-sinh-thai/bat-dong-san-tai-chinh/' },
    ],
  },
  {
    id: 'kien-thuc',
    order: 4,
    label: 'Kiến thức GEO',
    href: '/kien-thuc/',
    hubKeyword: 'kiến thức GEO',
    description: 'Hệ thống tài liệu nền tảng, hướng dẫn thực hành, nền tảng AI và nghiên cứu dữ liệu về GEO.',
    children: [
      { label: 'GEO là gì', href: '/kien-thuc/geo-co-ban/geo-la-gi/' },
      { label: 'GEO cơ bản', href: '/kien-thuc/geo-co-ban/' },
      { label: 'Nền tảng AI', href: '/kien-thuc/nen-tang-ai/' },
      { label: 'Hướng dẫn thực hành', href: '/kien-thuc/huong-dan/' },
      { label: 'Nghiên cứu & dữ liệu', href: '/kien-thuc/nghien-cuu/' },
    ],
  },
  {
    id: 'case-study',
    order: 5,
    label: 'Case study',
    href: '/case-study/',
    hubKeyword: 'case study GEO',
    description: 'Bằng chứng triển khai thực tế theo ngành, theo thị trường và đánh giá từ khách hàng.',
    children: [
      { label: 'Case study theo ngành', href: '/case-study/theo-nganh/' },
      { label: 'Case study theo thị trường', href: '/case-study/thi-truong/' },
      { label: 'Testimonial', href: '/case-study/danh-gia/' },
    ],
  },
  {
    id: 'cong-cu',
    order: 6,
    label: 'Công cụ miễn phí',
    href: '/cong-cu/',
    hubKeyword: 'kiểm tra AI visibility',
    description: 'Bộ công cụ tự kiểm tra nhanh AI Visibility, tệp llms.txt / robots.txt và tạo Schema JSON-LD.',
    children: [
      { label: 'Kiểm tra AI Visibility', href: '/cong-cu/kiem-tra-ai-visibility/' },
      { label: 'Kiểm tra llms.txt / robots', href: '/cong-cu/kiem-tra-llms-txt/' },
      { label: 'Trình tạo schema', href: '/cong-cu/tao-schema/' },
    ],
  },
];

export const GEO_SERVICES = [
  {
    slug: 'audit-ai-visibility',
    name: 'Audit AI Visibility',
    href: '/dich-vu-geo/audit-ai-visibility/',
    priceHref: '/bang-gia-geo/audit-ai-visibility/',
    priceLabel: 'Xem bảng giá audit AI visibility',
    hasSeparatePricePage: true,
    isAuditEntry: true,
    priorityTag: 'Bước khởi đầu đề xuất',
    keyword: 'dịch vụ audit AI visibility',
    shortDesc:
      'Đo lường chính xác mức độ thương hiệu được ChatGPT, Perplexity, Google AI Overviews và Gemini nhắc tên, chỉ ra điểm nghẽn crawl AI, Schema và nội dung.',
    deliverables: [
      'Báo cáo tỷ lệ xuất hiện thương hiệu trên 4 nhóm AI Search theo bộ prompt ngành',
      'Kiểm tra khả năng thu thập dữ liệu của GPTBot, PerplexityBot, Google-Extended, llms.txt',
      'Đánh giá cấu trúc Schema.org, thực thể (Entity) và khoảng trống nội dung so với đối thủ',
      'Kế hoạch hành động ưu tiên theo tác động trong 30–90 ngày',
    ],
    clusters: [
      { title: 'Cách kiểm tra thương hiệu có được ChatGPT nhắc đến', href: '/kien-thuc/huong-dan/kiem-tra-thuong-hieu-tren-chatgpt/' },
      { title: 'AI visibility là gì và đo thế nào', href: '/kien-thuc/huong-dan/ai-visibility-la-gi/' },
      { title: 'Checklist audit GEO cho website', href: '/kien-thuc/huong-dan/checklist-audit-geo/' },
      { title: 'Vì sao thương hiệu không được AI nhắc đến', href: '/kien-thuc/huong-dan/vi-sao-khong-duoc-ai-nhac-den/' },
    ],
  },
  {
    slug: 'goi-geo-tron-goi',
    name: 'Gói GEO trọn gói',
    href: '/dich-vu-geo/goi-geo-tron-goi/',
    priceHref: '/bang-gia-geo/goi-geo-tron-goi/',
    priceLabel: 'Xem bảng giá gói GEO trọn gói',
    hasSeparatePricePage: true,
    priorityTag: 'Dịch vụ chủ lực',
    keyword: 'dịch vụ GEO trọn gói',
    shortDesc:
      'Triển khai đồng bộ kỹ thuật crawl AI, cấu trúc nội dung, Schema & Entity, tối ưu nội dung trích dẫn và xây dựng tín hiệu thương hiệu trong 90+ ngày.',
    deliverables: [
      'Audit nền tảng, thiết kế kiến trúc nội dung và cụm chủ đề theo hành trình tìm kiếm AI',
      'Chuẩn hóa Schema.org, Entity và tệp llms.txt / robots.txt cho toàn bộ website',
      'Biên tập nội dung Answer-First, số liệu và nguồn trích dẫn đáng tin cậy',
      'Theo dõi tần suất trích dẫn AI và báo cáo tăng trưởng định kỳ hàng tháng',
    ],
    clusters: [
      { title: 'Lộ trình làm GEO trong 90 ngày', href: '/kien-thuc/huong-dan/lo-trinh-geo-90-ngay/' },
      { title: 'Chi phí làm GEO gồm những gì', href: '/kien-thuc/huong-dan/chi-phi-lam-geo/' },
      { title: 'Làm GEO bao lâu thì thấy kết quả', href: '/kien-thuc/huong-dan/lam-geo-bao-lau/' },
    ],
  },
  {
    slug: 'toi-uu-noi-dung-cho-ai',
    name: 'Tối ưu nội dung cho AI',
    href: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/',
    priceHref: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/#bang-gia',
    priceLabel: 'Bảng giá tích hợp trong trang dịch vụ',
    hasSeparatePricePage: false,
    priorityTag: 'Nội dung & E-E-A-T',
    keyword: 'tối ưu nội dung cho AI',
    shortDesc:
      'Tái cấu trúc bài viết theo mẫu trả lời trực diện 40–60 từ, bổ sung bảng so sánh, số liệu gốc và tín hiệu E-E-A-T để LLM dễ trích xuất.',
    deliverables: [
      'Chuẩn hóa cấu trúc Heading dạng câu hỏi – trả lời ngắn rõ ràng',
      'Bổ sung dữ liệu định lượng, trích nguồn uy tín và hồ sơ tác giả E-E-A-T',
      'Xây dựng cụm bài hỗ trợ (cụm chủ đề) gắn kết về trang đích',
    ],
    clusters: [
      { title: 'Cách viết nội dung để AI trích dẫn', href: '/kien-thuc/huong-dan/viet-noi-dung-de-ai-trich-dan/' },
      { title: 'Cách viết đoạn trả lời ngắn 40–60 từ', href: '/kien-thuc/huong-dan/doan-tra-loi-ngan/' },
      { title: 'Thêm số liệu và nguồn vào bài viết', href: '/kien-thuc/huong-dan/them-so-lieu-va-nguon/' },
      { title: 'E-E-A-T là gì', href: '/kien-thuc/huong-dan/e-e-a-t-la-gi/' },
    ],
  },
  {
    slug: 'schema-entity',
    name: 'Schema & Entity',
    href: '/dich-vu-geo/schema-entity/',
    priceHref: '/dich-vu-geo/schema-entity/#bang-gia',
    priceLabel: 'Bảng giá tích hợp trong trang dịch vụ',
    hasSeparatePricePage: false,
    priorityTag: 'Dữ liệu có cấu trúc',
    keyword: 'schema và entity cho GEO',
    shortDesc:
      'Xây dựng đồ thị dữ liệu có cấu trúc JSON-LD (Organization, Service, FAQPage, BreadcrumbList, Person) giúp AI hiểu đúng thực thể thương hiệu.',
    deliverables: [
      'Thiết lập Schema JSON-LD lồng ghép thực thể (sameAs, knowsAbout, areaServed)',
      'Đồng bộ thực thể doanh nghiệp trên website và các nguồn Knowledge Graph',
      'Kiểm định hợp lệ không lỗi trên Schema Validator và Rich Results',
    ],
    clusters: [
      { title: 'Schema markup là gì', href: '/kien-thuc/huong-dan/schema-markup-la-gi/' },
      { title: 'Cách thêm schema FAQ cho website', href: '/kien-thuc/huong-dan/them-schema-faq/' },
      { title: 'Entity là gì trong SEO và GEO', href: '/kien-thuc/huong-dan/entity-la-gi/' },
      { title: 'Knowledge Graph là gì', href: '/kien-thuc/huong-dan/knowledge-graph-la-gi/' },
    ],
  },
  {
    slug: 'llms-txt-crawl-ai',
    name: 'llms.txt & crawl AI',
    href: '/dich-vu-geo/llms-txt-crawl-ai/',
    priceHref: '/dich-vu-geo/llms-txt-crawl-ai/#bang-gia',
    priceLabel: 'Bảng giá tích hợp trong trang dịch vụ',
    hasSeparatePricePage: false,
    priorityTag: 'Kỹ thuật AI Crawler',
    keyword: 'llms.txt và crawl AI',
    shortDesc:
      'Cấu hình robots.txt, tệp llms.txt, sitemap và HTML tĩnh ngữ nghĩa để GPTBot, ClaudeBot, PerplexityBot đọc trọn vẹn nội dung quan trọng.',
    deliverables: [
      'Khởi tạo tệp /llms.txt chuẩn hóa bản đồ nội dung cho mô hình ngôn ngữ lớn',
      'Rà soát robots.txt, tường lửa/CDN tránh chặn nhầm AI crawler hợp lệ',
      'Tối ưu render HTML sạch để bot đọc nội dung không phụ thuộc JavaScript nặng',
    ],
    clusters: [
      { title: 'llms.txt là gì', href: '/kien-thuc/huong-dan/llms-txt-la-gi/' },
      { title: 'Cách tạo file llms.txt', href: '/kien-thuc/huong-dan/cach-tao-llms-txt/' },
      { title: 'Cho phép GPTBot trong robots.txt', href: '/kien-thuc/huong-dan/cho-phep-gptbot/' },
      { title: 'AI crawler là gì', href: '/kien-thuc/huong-dan/ai-crawler-la-gi/' },
    ],
  },
  {
    slug: 'digital-pr-brand-mentions',
    name: 'Digital PR & brand mentions',
    href: '/dich-vu-geo/digital-pr-brand-mentions/',
    priceHref: '/dich-vu-geo/digital-pr-brand-mentions/#bang-gia',
    priceLabel: 'Bảng giá tích hợp trong trang dịch vụ',
    hasSeparatePricePage: false,
    priorityTag: 'Uy tín ngoài website',
    keyword: 'digital PR và brand mentions',
    shortDesc:
      'Gia tăng tần suất thương hiệu được nhắc tên trên báo chí chuyên ngành, nghiên cứu gốc và danh bạ uy tín để AI tăng độ tin cậy khi đề xuất.',
    deliverables: [
      'Chiến lược phủ nhắc tên thương hiệu (co-occurrence & brand mention) trên nguồn uy tín',
      'Xuất bản tài sản dữ liệu gốc và bài chuyên gia dễ được AI tham chiếu',
      'Đồng bộ NAP và hồ sơ doanh nghiệp đa nền tảng',
    ],
    clusters: [
      { title: 'Brand mention là gì', href: '/kien-thuc/huong-dan/brand-mention-la-gi/' },
      { title: 'Cách được báo chí nhắc tên thương hiệu', href: '/kien-thuc/huong-dan/duoc-bao-chi-nhac-ten/' },
      { title: 'Vì sao AI hay trích dẫn nguồn uy tín', href: '/kien-thuc/huong-dan/ai-trich-dan-nguon-uy-tin/' },
    ],
  },
  {
    slug: 'theo-doi-trich-dan-ai',
    name: 'Theo dõi trích dẫn AI',
    href: '/dich-vu-geo/theo-doi-trich-dan-ai/',
    priceHref: '/dich-vu-geo/theo-doi-trich-dan-ai/#bang-gia',
    priceLabel: 'Bảng giá tích hợp trong trang dịch vụ',
    hasSeparatePricePage: false,
    priorityTag: 'Đo lường & Báo cáo',
    keyword: 'theo dõi trích dẫn AI',
    shortDesc:
      'Giám sát định kỳ tỷ lệ xuất hiện thương hiệu, sắc thái câu trả lời và đường dẫn được trích nguồn trên các công cụ tìm kiếm AI.',
    deliverables: [
      'Bộ câu hỏi kiểm chuẩn (prompt benchmark) cố định theo hành trình mua hàng',
      'Theo dõi Share of Voice trên ChatGPT, Perplexity, Google AI Overviews',
      'Báo cáo biến động hàng tháng và đề xuất điều chỉnh nội dung kịp thời',
    ],
    clusters: [
      { title: 'AI citation là gì', href: '/kien-thuc/huong-dan/ai-citation-la-gi/' },
      { title: 'Công cụ theo dõi AI citation', href: '/kien-thuc/huong-dan/cong-cu-theo-doi-ai-citation/' },
      { title: 'Báo cáo GEO gồm những gì', href: '/kien-thuc/huong-dan/bao-cao-geo/' },
    ],
  },
];
