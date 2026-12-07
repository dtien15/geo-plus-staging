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
  '/giai-phap-theo-nganh/',
  '/giai-phap-theo-nganh/thuong-mai-dien-tu/',
  '/giai-phap-theo-nganh/du-lich-khach-san/',
  '/giai-phap-theo-nganh/giao-duc-y-te/',
  '/giai-phap-theo-nganh/b2b-saas/',
  '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/',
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
  '/he-sinh-thai/': '/giai-phap-theo-nganh/',
  '/he-sinh-thai/thuong-mai-dien-tu/': '/giai-phap-theo-nganh/thuong-mai-dien-tu/',
  '/he-sinh-thai/du-lich-khach-san/': '/giai-phap-theo-nganh/du-lich-khach-san/',
  '/he-sinh-thai/giao-duc-y-te/': '/giai-phap-theo-nganh/giao-duc-y-te/',
  '/he-sinh-thai/b2b-saas/': '/giai-phap-theo-nganh/b2b-saas/',
  '/he-sinh-thai/bat-dong-san-tai-chinh/': '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/',

  '/giai-phap/thuong-mai-dien-tu/': '/giai-phap-theo-nganh/thuong-mai-dien-tu/',
  '/giai-phap/du-lich-khach-san/': '/giai-phap-theo-nganh/du-lich-khach-san/',
  '/giai-phap/giao-duc-y-te/': '/giai-phap-theo-nganh/giao-duc-y-te/',
  '/giai-phap/b2b-saas/': '/giai-phap-theo-nganh/b2b-saas/',
  '/giai-phap/bat-dong-san-tai-chinh/': '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/',
};

/** Link noi bo co dan toi trang dang phat hanh (hoac tep tinh nhu /llms.txt) khong. */
export function isLiveHref(href = '') {
  if (!href.startsWith('/')) return true;
  const pathOnly = href.replace(/[?#].*$/, '');
  if (/\.[a-z0-9]+$/i.test(pathOnly)) return true;
  return LIVE_ROUTES.includes(pathOnly);
}

export const SUPPORT_PAGES = [
  { label: 'Về chúng tôi', href: '/ve-chung-toi/', summary: 'Cách GEO PLUS tổ chức công việc, báo cáo và bàn giao cho doanh nghiệp.' },
  { label: 'Liên hệ & đặt lịch', href: '/lien-he/', summary: 'Trao đổi nhu cầu 1:1 và nhận đề xuất lộ trình GEO.' },
  { label: 'Chính sách & điều khoản', href: '/chinh-sach/', summary: 'Chính sách bảo mật, điều khoản dịch vụ và minh bạch dữ liệu.' },
];

export const SILO_GROUPS = [
  {
    id: 'dich-vu-geo',
    order: 1,
    label: 'Dịch vụ GEO',
    href: '/dich-vu-geo/',
    hubKeyword: 'dịch vụ GEO',
    description: 'Xem các dịch vụ kiểm tra thương hiệu trên AI, cải thiện nội dung và cài đặt website. Chọn phạm vi phù hợp và trao đổi nhu cầu với GEO PLUS.',
    /* Mega menu: cac dich vu xep theo nhom (section = chi so trong menuSections). Them dich vu moi chi can them vao children. */
    menuSections: [
      { title: 'Bắt đầu', featured: true },
      { title: 'Nội dung & uy tín' },
      { title: 'Kỹ thuật' },
      { title: 'Đo lường' },
    ],
    children: [
      { label: 'Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', featured: true, badge: 'Khởi điểm', section: 0, icon: 'scan-search', desc: 'Xem thương hiệu có được nhắc tên, dẫn website và mô tả đúng không.' },
      { label: 'Gói GEO trọn gói', href: '/dich-vu-geo/goi-geo-tron-goi/', featured: true, badge: 'Chủ lực', section: 0, icon: 'layers', desc: 'Một kế hoạch chung cho nội dung, cài đặt website và thông tin doanh nghiệp.' },
      { label: 'Tối ưu nội dung cho AI', href: '/dich-vu-geo/toi-uu-noi-dung-cho-ai/', section: 1, icon: 'file-text', desc: 'Viết hoặc sửa bài để trả lời rõ câu khách hàng cần biết trước khi mua.' },
      { label: 'Schema & Entity', href: '/dich-vu-geo/schema-entity/', section: 2, icon: 'braces', desc: 'Thống nhất thông tin doanh nghiệp và cài phần mô tả cho máy đọc.' },
      { label: 'llms.txt & crawl AI', href: '/dich-vu-geo/llms-txt-crawl-ai/', section: 2, icon: 'bot', desc: 'Kiểm tra cài đặt truy cập và nội dung công cụ tìm kiếm đọc được.' },
      { label: 'Digital PR & brand mentions', href: '/dich-vu-geo/digital-pr-brand-mentions/', section: 1, icon: 'megaphone', desc: 'Chuẩn bị nội dung để giới thiệu tới báo ngành và nguồn liên quan.' },
      { label: 'Theo dõi trích dẫn AI', href: '/dich-vu-geo/theo-doi-trich-dan-ai/', section: 3, icon: 'trending-up', desc: 'Giám sát tỷ lệ xuất hiện, cách AI mô tả thương hiệu và nguồn được trích.' },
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
    id: 'giai-phap-theo-nganh',
    order: 3,
    label: 'Giải pháp theo ngành',
    href: '/giai-phap-theo-nganh/',
    hubKeyword: 'giải pháp GEO theo ngành',
    description: 'Tìm cách cải thiện nội dung và thông tin website theo ngành kinh doanh. Xem câu hỏi khách hàng thường đặt, việc cần chuẩn bị và dịch vụ liên quan.',
    children: [
      { label: 'Thương mại điện tử', href: '/giai-phap-theo-nganh/thuong-mai-dien-tu/' },
      { label: 'Du lịch – khách sạn', href: '/giai-phap-theo-nganh/du-lich-khach-san/' },
      { label: 'Giáo dục · Y tế', href: '/giai-phap-theo-nganh/giao-duc-y-te/' },
      { label: 'B2B và phần mềm SaaS', href: '/giai-phap-theo-nganh/b2b-saas/' },
      { label: 'Bất động sản · Tài chính', href: '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/' },
    ],
  },
  {
    id: 'kien-thuc',
    order: 4,
    label: 'Kiến thức GEO',
    href: '/kien-thuc/',
    hubKeyword: 'kiến thức GEO',
    description: 'Hiểu GEO qua ví dụ, cách tự kiểm tra website và đọc báo cáo AI. Chọn bài nhập môn hoặc hướng dẫn phối hợp với người quản trị theo nhu cầu.',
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
    label: 'Tình huống triển khai',
    href: '/case-study/',
    hubKeyword: 'case study GEO',
    description: 'Xem tình huống minh họa về website, cách xử lý và tiêu chí kiểm tra. Chưa công bố kết quả dự án khách hàng; ví dụ giúp bạn đối chiếu nhu cầu.',
    children: [
      { label: 'Tình huống theo ngành', href: '/case-study/theo-nganh/' },
      { label: 'Triển khai theo thị trường', href: '/case-study/thi-truong/' },
      { label: 'Tiêu chí đánh giá dự án', href: '/case-study/danh-gia/' },
    ],
  },
  {
    id: 'cong-cu',
    order: 6,
    label: 'Công cụ miễn phí',
    href: '/cong-cu/',
    hubKeyword: 'kiểm tra AI visibility',
    description: 'Tự đánh giá website, xem hướng dẫn truy cập trong robots.txt hoặc tạo mẫu thông tin doanh nghiệp. Đọc rõ phạm vi từng công cụ trước khi sử dụng.',
    children: [
      { label: 'Tự đánh giá website cho AI', href: '/cong-cu/kiem-tra-ai-visibility/' },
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
      "Kiểm tra thương hiệu được AI nhắc đến thế nào trên bộ câu hỏi của khách hàng. Bạn nhận báo cáo hiện trạng, vấn đề cần xử lý và việc nên ưu tiên.",
    deliverables: ["Báo cáo câu trả lời và nguồn dẫn trên các nền tảng đã thống nhất", "Danh sách vấn đề của website, kèm bằng chứng và mức ưu tiên", "Kế hoạch xử lý để đội ngũ của bạn hoặc GEO PLUS tiếp tục thực hiện"],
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
      "Một kế hoạch chung để kiểm tra website, cải thiện nội dung, chuẩn hóa thông tin doanh nghiệp và theo dõi thay đổi trong câu trả lời AI.",
    deliverables: ["Kế hoạch triển khai, danh sách trang ưu tiên và đầu mối phụ trách", "Nội dung và cấu hình website đã thực hiện theo phạm vi thống nhất", "Hướng dẫn sử dụng, kết quả kiểm tra và báo cáo so sánh giữa các kỳ"],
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
    priorityTag: 'Nội dung và chuyên môn',
    keyword: 'tối ưu nội dung cho AI',
    shortDesc:
      "Viết mới hoặc sửa các trang quan trọng để trả lời rõ câu khách hàng thường hỏi. Nội dung được bổ sung ví dụ, nguồn tham khảo và người duyệt chuyên môn.",
    deliverables: ["Danh sách câu hỏi khách hàng và đề cương cho từng trang", "Bài viết đã duyệt, kèm nguồn tham khảo và thông tin người phụ trách", "Sơ đồ liên kết bài viết với trang dịch vụ cùng hướng dẫn cập nhật"],
    clusters: [
      { title: 'Cách viết nội dung để AI trích dẫn', href: '/kien-thuc/huong-dan/viet-noi-dung-de-ai-trich-dan/' },
      { title: 'Cách viết đoạn trả lời ngắn ngắn gọn, đủ ý', href: '/kien-thuc/huong-dan/doan-tra-loi-ngan/' },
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
      "Chuẩn hóa thông tin về doanh nghiệp, dịch vụ và chuyên gia, rồi thêm phần mô tả cho máy đọc trên website để giảm thông tin mâu thuẫn.",
    deliverables: ["Bảng thông tin doanh nghiệp đã thống nhất và các hồ sơ cần đối chiếu", "Mã mô tả thông tin doanh nghiệp, dịch vụ và người phụ trách (schema)", "Danh sách trang đã cài đặt, kết quả kiểm tra và hướng dẫn cập nhật"],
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
    priorityTag: 'Khả năng truy cập website',
    keyword: 'llms.txt và crawl AI',
    shortDesc:
      "Kiểm tra và xử lý các cài đặt đang cản công cụ tìm kiếm AI đọc website. Bạn nhận cấu hình đã chỉnh, kết quả kiểm tra và hướng dẫn quản lý.",
    deliverables: ["Danh sách trang và cài đặt đang hạn chế truy cập, kèm kết quả kiểm tra", "Các tệp và cấu hình đã chỉnh theo quyền truy cập doanh nghiệp cho phép", "Hướng dẫn kiểm tra lại; tệp tóm tắt llms.txt nếu thuộc phạm vi"],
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
      "Chuẩn bị nội dung chuyên gia và thông tin doanh nghiệp để giới thiệu tới báo ngành, đối tác và nguồn liên quan; theo dõi nơi thương hiệu được nhắc đến.",
    deliverables: ["Danh sách nguồn phù hợp và kế hoạch nội dung được thống nhất", "Bài viết, hồ sơ và dữ liệu được doanh nghiệp duyệt để công bố", "Báo cáo nơi đã tiếp cận, bài đã xuất bản và thông tin cần theo dõi"],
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
      "Kiểm tra định kỳ trên cùng bộ câu hỏi để biết AI có nhắc tên, dẫn website và mô tả đúng doanh nghiệp không. Báo cáo chỉ ra thay đổi và việc cần xem lại.",
    deliverables: ["Bộ câu hỏi, nền tảng và lịch kiểm tra đã thống nhất", "Dữ liệu câu trả lời, nguồn dẫn và báo cáo so sánh các kỳ", "Danh sách nội dung cần xem lại cùng đề xuất cho kỳ tiếp theo"],
    clusters: [
      { title: 'AI citation là gì', href: '/kien-thuc/huong-dan/ai-citation-la-gi/' },
      { title: 'Công cụ theo dõi AI citation', href: '/kien-thuc/huong-dan/cong-cu-theo-doi-ai-citation/' },
      { title: 'Báo cáo GEO gồm những gì', href: '/kien-thuc/huong-dan/bao-cao-geo/' },
    ],
  },
];
