/**
 * Du lieu bang gia chi tiet cho cac goi dich vu GEO:
 * - Muc gia minh bach
 * - Nhung gi chung toi thuc hien (Doanh nghiep lam gi)
 * - Ket qua khach hang dat duoc (Dau ra & gia tri)
 *
 * GIA, THOI HAN VA DIEU KHOAN DUOI DAY LA BAN NHAP, DANG CHO DUYET.
 * Khi PRICING_APPROVED = false: moi trang hien "Nhận báo giá", khong hien so tien, thoi han goi,
 * uu dai/khau tru; schema Offer khong duoc xuat. Doi thanh true khi da duyet (va kiem tra lai so lieu).
 */
export const PRICING_APPROVED = false;
export const QUOTE_LABEL = 'Nhận báo giá';
export const QUOTE_UNIT = 'Theo quy mô website của bạn';
/** Noi dung gia/thoi han/dieu khoan cho duyet: hien `approved` khi da duyet, nguoc lai hien `fallback`. */
export const pending = (approved, fallback = QUOTE_LABEL) => (PRICING_APPROVED ? approved : fallback);
export const priceOf = (item) => pending(item.price);
export const unitOf = (item) => pending(item.unit, QUOTE_UNIT);

export const PRICING_PACKAGES = [
  {
    id: 'audit-ai-visibility',
    badge: 'Khởi điểm',
    name: 'Audit AI Visibility',
    price: '12.000.000₫',
    priceNumeric: 12000000,
    unit: '/ lượt (5–7 ngày)',
    summary: 'Đo lường hiện trạng thương hiệu trên AI Search và xác định điểm nghẽn kỹ thuật trước khi tối ưu.',
    featured: false,
    serviceHref: '/dich-vu-geo/audit-ai-visibility/',
    priceHref: '/bang-gia-geo/audit-ai-visibility/',
    whatWeDo: [
      'Kiểm thử 30–50 prompt mua hàng thực tế trên ChatGPT, Perplexity, AI Overviews & Gemini',
      'Rà soát robots.txt, llms.txt, tường lửa và khả năng đọc HTML của GPTBot / PerplexityBot',
      'Kiểm định Schema JSON-LD (Organization, Service, FAQPage, BreadcrumbList) & Entity',
      'Đối chiếu cấu trúc nội dung với 3 đối thủ đang được AI trích dẫn nhiều nhất',
    ],
    outcomes: [
      'Biết chính xác tỷ lệ thương hiệu được AI nhắc tên (AI Share of Voice)',
      'Bộ checklist sửa lỗi kỹ thuật crawl & Schema triển khai được ngay',
      pending('Lộ trình tối ưu ưu tiên 30–90 ngày tránh đầu tư dàn trải', 'Lộ trình việc cần làm theo thứ tự ưu tiên, tránh đầu tư dàn trải'),
    ],
  },
  {
    id: 'goi-geo-tron-goi',
    badge: 'Phổ biến nhất',
    name: 'Gói GEO trọn gói',
    price: '28.000.000₫',
    priceNumeric: 28000000,
    unit: '/ tháng (lộ trình 90 ngày)',
    summary: 'Triển khai toàn diện từ kỹ thuật AI crawler, cấu trúc nội dung, Entity đến nội dung chuẩn trích dẫn.',
    featured: true,
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    priceHref: '/bang-gia-geo/goi-geo-tron-goi/',
    whatWeDo: [
      'Bao gồm trọn gói Audit AI Visibility đầu kỳ và tái cấu trúc website thành 6 nhóm nội dung, tối đa 3 cấp',
      'Thiết lập tệp /llms.txt, mở khóa AI crawler và chuẩn hóa đồ thị Schema & Entity',
      'Biên tập 12–16 trang đích & cụm bài chủ đề chuẩn Answer-First 40–60 từ + E-E-A-T',
      'Triển khai Digital PR brand mentions & báo cáo biến động AI Citation hàng tháng',
    ],
    outcomes: [
      'Trang trọng tâm được AI bot đọc được, thông tin thương hiệu nhất quán trên website',
      'Báo cáo so sánh tỷ lệ được nhắc tên & gắn nguồn trên AI Search giữa đầu kỳ và tháng thứ 3',
      'Sở hữu hệ thống nội dung & dữ liệu có cấu trúc tăng trưởng bền vững lâu dài',
    ],
  },
  {
    id: 'geo-enterprise',
    badge: 'Quy mô lớn',
    name: 'GEO Enterprise',
    price: '45.000.000₫',
    priceNumeric: 45000000,
    unit: '/ tháng (tùy biến)',
    summary: 'Giải pháp chuyên sâu cho hệ thống đa ngành, đa ngôn ngữ và chiến dịch phủ uy tín diện rộng.',
    featured: false,
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    priceHref: '/bang-gia-geo/goi-geo-tron-goi/',
    whatWeDo: [
      'Kiến trúc GEO đa thị trường (VI, EN-GB, JA, KO, ZH-CN) và tối ưu trên 100+ URL trọng yếu',
      'Xuất bản báo cáo nghiên cứu dữ liệu gốc (Original Research) thu hút trích dẫn báo chí',
      'Đồng bộ thực thể Knowledge Graph, Wikipedia/Wikidata & chiến dịch Digital PR chuyên sâu',
      'Theo dõi 150+ prompt ngành theo tuần và họp đồng hành chiến lược 1:1',
    ],
    outcomes: [
      'Hệ thống dữ liệu và nội dung đủ chuẩn để AI có cơ sở tham chiếu thương hiệu trong ngành',
      'Mở rộng độ phủ thương hiệu đa quốc gia với dữ liệu đồng nhất không sai lệch',
      'Theo dõi lưu lượng truy cập giới thiệu từ AI (AI Referral) theo từng thị trường',
    ],
  },
];

export const SPECIALIZED_SERVICE_PRICING = {
  'toi-uu-noi-dung-cho-ai': {
    price: '8.000.000₫',
    unit: '/ cụm 6 bài + 1 trang đích',
    whatWeDo: [
      'Tái cấu trúc đoạn mở đầu Answer-First 40–60 từ và Heading dạng câu hỏi',
      'Bổ sung bảng so sánh dữ liệu, số liệu dẫn nguồn và hồ sơ tác giả E-E-A-T',
      'Liên kết nội bộ theo cụm chủ đề về trang dịch vụ trụ cột',
    ],
    outcomes: [
      'LLM dễ dàng trích xuất trực tiếp đoạn trả lời và bảng số liệu chính xác',
      'Tăng khả năng xuất hiện trong Google AI Overviews và câu trả lời Perplexity',
    ],
  },
  'schema-entity': {
    price: '9.000.000₫',
    unit: '/ hệ thống website',
    whatWeDo: [
      'Triển khai đồ thị JSON-LD liên kết Organization, Service, FAQPage, Article, BreadcrumbList',
      'Khai báo thuộc tính Entity (sameAs, knowsAbout, areaServed, priceSpecification)',
      'Kiểm tra và sửa lỗi trên Schema Markup Validator & Rich Results Test',
    ],
    outcomes: [
      'Công cụ AI nhận diện chính xác thương hiệu, dịch vụ, bảng giá và lĩnh vực chuyên môn',
      'Giảm nhầm lẫn thông tin thương hiệu khi AI tổng hợp từ nhiều nguồn',
    ],
  },
  'llms-txt-crawl-ai': {
    price: '6.000.000₫',
    unit: '/ website',
    whatWeDo: [
      'Khởi tạo tệp /llms.txt chuẩn Markdown định hướng trang cốt lõi cho mô hình ngôn ngữ lớn',
      'Rà soát robots.txt, rule CDN/WAF cho GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot',
      'Tối ưu HTML ngữ nghĩa tĩnh để AI crawler đọc đầy đủ nội dung không cần đợi JS nặng',
    ],
    outcomes: [
      'AI crawler hợp lệ truy cập được nội dung quan trọng, không bị chặn nhầm',
      'Bot AI có bản tóm tắt rõ ràng (llms.txt, sitemap) để tìm thấy trang mới của doanh nghiệp',
    ],
  },
  'digital-pr-brand-mentions': {
    price: '15.000.000₫',
    unit: '/ chiến dịch',
    whatWeDo: [
      'Xây dựng tuyến bài chuyên gia, phỏng vấn & dữ liệu gốc đăng trên báo chí, blog uy tín',
      'Đồng bộ thông tin doanh nghiệp (NAP) trên thư mục chuyên ngành & Google Business Profile',
      'Tối ưu đồng xuất hiện (Co-occurrence) giữa tên thương hiệu và từ khóa dịch vụ GEO',
    ],
    outcomes: [
      'Tăng độ tin cậy thực thể từ nguồn bên thứ ba — tín hiệu quan trọng để AI ưu tiên đề xuất',
      'Mở rộng nhắc tên thương hiệu tự nhiên trên các trang AI thường dùng làm nguồn trích dẫn',
    ],
  },
  'theo-doi-trich-dan-ai': {
    price: '5.000.000₫',
    unit: '/ tháng',
    whatWeDo: [
      'Thiết lập 50+ bộ câu hỏi kiểm chuẩn cố định theo hành trình tìm kiếm khách hàng',
      'Đo lường định kỳ tỷ lệ nhắc tên, vị trí trích nguồn và sắc thái nội dung trên 4 nền tảng AI',
      'Gửi báo cáo biến động hàng tháng kèm danh sách trang cần cập nhật ngay',
    ],
    outcomes: [
      'Nắm rõ hiệu quả đầu tư GEO qua số liệu Share of Voice minh bạch từng tháng',
      'Phát hiện sớm biến động thuật toán hoặc đối thủ vượt mặt để điều chỉnh kịp thời',
    ],
  },
};

export const AUDIT_TIERS = [
  {
    name: 'Audit Tiêu Chuẩn',
    badge: 'Website vừa & nhỏ',
    price: '12.000.000₫',
    priceNumeric: 12000000,
    unit: '/ lần · 5 ngày làm việc',
    whatWeDo: [
      'Kiểm thử 30 prompt ngành trên ChatGPT, Perplexity, AI Overviews',
      'Kiểm tra robots.txt, llms.txt, tốc độ đọc HTML cho AI bot',
      'Rà soát Schema.org và cấu trúc nội dung 20 URL trọng điểm',
    ],
    outcomes: [
      'Báo cáo điểm AI Visibility & danh sách lỗi cần xử lý ngay',
      pending('Kế hoạch hành động 30–60 ngày + 1 buổi giải đáp 1:1', 'Kế hoạch hành động theo thứ tự ưu tiên + buổi giải đáp kết quả'),
    ],
  },
  {
    name: 'Audit Chuyên Sâu + Đối Thủ',
    badge: 'Khuyên dùng',
    price: '18.000.000₫',
    priceNumeric: 18000000,
    unit: '/ lần · 7 ngày làm việc',
    featured: true,
    whatWeDo: [
      'Kiểm thử 50+ prompt toàn hành trình mua hàng trên 4 nền tảng AI',
      'Phân tích chi tiết 3 đối thủ đang chiếm trích dẫn hàng đầu ngành',
      'Audit toàn diện Schema Graph, Entity & cấu trúc nội dung toàn site',
    ],
    outcomes: [
      'Bản đồ khoảng trống nội dung & danh sách cụm bài chủ đề cần viết ngay',
      pending('Lộ trình 90 ngày chi tiết từng tuần + tệp mẫu llms.txt & Schema chuẩn', 'Lộ trình chi tiết theo từng bước + tệp mẫu llms.txt & schema'),
    ],
  },
];

export const ECOSYSTEM_INDUSTRIES = {
  '/he-sinh-thai/thuong-mai-dien-tu/': {
    name: 'Thương mại điện tử',
    headline: 'GEO cho sàn & website Thương mại điện tử',
    summary: 'Giúp sản phẩm, danh mục và đánh giá khách hàng được AI Search gợi ý khi người mua hỏi so sánh hoặc chọn mua.',
    whatWeDo: [
      'Chuẩn hóa Schema Product, Offer, AggregateRating và bảng thông số kỹ thuật rõ ràng',
      'Tối ưu trang danh mục & bài tư vấn chọn mua theo mẫu Answer-First 40–60 từ',
    ],
    outcomes: [
      'Sản phẩm và thương hiệu xuất hiện trong câu trả lời gợi ý mua sắm trên ChatGPT & Google AI',
      'Tăng lưu lượng truy cập có ý định mua hàng cao trực tiếp về trang sản phẩm',
    ],
    recommendedServiceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    recommendedPriceHref: '/bang-gia-geo/goi-geo-tron-goi/',
  },
  '/he-sinh-thai/du-lich-khach-san/': {
    name: 'Du lịch – khách sạn',
    headline: 'GEO cho ngành Du lịch – Khách sạn & Lưu trú',
    summary: 'Đưa khách sạn, tour và điểm đến của bạn vào lịch trình gợi ý trực tiếp trên AI Search.',
    whatWeDo: [
      'Gắn Schema LocalBusiness, Hotel, TouristAttraction đồng bộ địa chỉ, tiện ích & chính sách',
      'Xây dựng nội dung lịch trình, kinh nghiệm theo mùa và bảng giá phòng dễ trích dẫn',
    ],
    outcomes: [
      'AI gợi ý đúng tên khách sạn/tour khi du khách hỏi “nên ở đâu”, “lịch trình mấy ngày”',
      'Giảm phụ thuộc hoàn toàn vào OTA nhờ lượt đặt trực tiếp từ AI Referral',
    ],
    recommendedServiceHref: '/dich-vu-geo/audit-ai-visibility/',
    recommendedPriceHref: '/bang-gia-geo/audit-ai-visibility/',
  },
  '/he-sinh-thai/giao-duc-y-te/': {
    name: 'Giáo dục · Y tế',
    headline: 'GEO chuẩn E-E-A-T cho Giáo dục & Y tế',
    summary: 'Đáp ứng tiêu chuẩn xác thực chuyên gia cao nhất để AI Search tin cậy trích dẫn thông tin đào tạo và sức khỏe.',
    whatWeDo: [
      'Xây dựng hồ sơ tác giả chuyên gia (Schema Person, Reviewer) và trích dẫn nguồn khoa học rõ ràng',
      'Tổ chức thư viện hỏi đáp FAQ chuẩn xác, dễ kiểm chứng theo từng chuyên khoa/chương trình học',
    ],
    outcomes: [
      'Tăng độ tin cậy thực thể trước các bộ lọc khắt khe của AI trong nhóm YMYL',
      'Thu hút học viên và bệnh nhân tìm đến cơ sở uy tín được AI xác thực',
    ],
    recommendedServiceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    recommendedPriceHref: '/bang-gia-geo/goi-geo-tron-goi/',
  },
  '/he-sinh-thai/b2b-saas/': {
    name: 'B2B / SaaS',
    headline: 'GEO cho doanh nghiệp B2B & Phần mềm SaaS',
    summary: 'Chiếm vị trí đề xuất hàng đầu khi quản lý và đội ngũ kỹ thuật hỏi AI so sánh giải pháp phần mềm.',
    whatWeDo: [
      'Xây dựng ma trận so sánh tính năng, trang tích hợp API và tài liệu hướng dẫn dễ đọc qua llms.txt',
      'Phủ case study có số liệu ROI thực tế và brand mentions trên cộng đồng công nghệ',
    ],
    outcomes: [
      'Sản phẩm SaaS xuất hiện trong danh sách đề xuất “Top công cụ tốt nhất” trên ChatGPT & Perplexity',
      'Tăng lượng đăng ký demo chất lượng cao từ khách hàng doanh nghiệp',
    ],
    recommendedServiceHref: '/dich-vu-geo/audit-ai-visibility/',
    recommendedPriceHref: '/bang-gia-geo/audit-ai-visibility/',
  },
  '/he-sinh-thai/bat-dong-san-tai-chinh/': {
    name: 'Bất động sản · Tài chính',
    headline: 'GEO cho Bất động sản & Dịch vụ Tài chính',
    summary: 'Chuẩn hóa dữ liệu dự án, pháp lý và sản phẩm tài chính minh bạch để AI tổng hợp chính xác không sai số.',
    whatWeDo: [
      'Tách bạch dữ liệu thông số dự án, lãi suất, bảng tính và câu hỏi pháp lý thành bảng chuẩn Schema',
      'Tăng uy tín thương hiệu qua Digital PR và dữ liệu thị trường gốc đáng tin cậy',
    ],
    outcomes: [
      'AI trích dẫn chính xác thông tin dự án/sản phẩm tài chính, hạn chế sai lệch thông số',
      'Tạo phễu khách hàng tiềm năng có mức độ tin tưởng cao trước khi tư vấn',
    ],
    recommendedServiceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    recommendedPriceHref: '/bang-gia-geo/goi-geo-tron-goi/',
  },
};
