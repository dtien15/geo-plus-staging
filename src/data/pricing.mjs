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
    badge: "Kiểm tra hiện trạng",
    name: 'Audit AI Visibility',
    price: '12.000.000₫',
    priceNumeric: 12000000,
    unit: '/ lượt (5–7 ngày)',
    summary: "Kiểm tra thương hiệu được AI nhắc đến thế nào trên bộ câu hỏi của khách hàng. Bạn nhận báo cáo hiện trạng, vấn đề cần xử lý và việc nên ưu tiên.",
    featured: false,
    serviceHref: '/dich-vu-geo/audit-ai-visibility/',
    priceHref: '/bang-gia-geo/audit-ai-visibility/',
    whatWeDo: ["Chạy bộ 30–50 câu hỏi về nhu cầu khách hàng trên các nền tảng đã thống nhất", "Kiểm tra công cụ tìm kiếm có truy cập và đọc được các trang quan trọng không", "Đối chiếu thông tin doanh nghiệp, nội dung và nguồn tham khảo trên website", "So sánh cách thương hiệu và 3 đối thủ xuất hiện trong lượt kiểm tra"],
    outcomes: ["Báo cáo câu trả lời và nguồn dẫn trên các nền tảng đã thống nhất", "Danh sách vấn đề của website, kèm bằng chứng và mức ưu tiên", "Kế hoạch xử lý để đội ngũ của bạn hoặc GEO PLUS tiếp tục thực hiện"],
  },
  {
    id: 'goi-geo-tron-goi',
    badge: "Triển khai đồng bộ",
    name: 'Gói GEO trọn gói',
    price: '28.000.000₫',
    priceNumeric: 28000000,
    unit: '/ tháng (lộ trình 90 ngày)',
    summary: "Một kế hoạch chung để kiểm tra website, cải thiện nội dung, chuẩn hóa thông tin doanh nghiệp và theo dõi thay đổi trong câu trả lời AI.",
    featured: true,
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    priceHref: '/bang-gia-geo/goi-geo-tron-goi/',
    whatWeDo: ["Kiểm tra hiện trạng và sắp xếp lại nội dung theo sản phẩm, dịch vụ của doanh nghiệp", "Sửa cài đặt truy cập và chuẩn hóa thông tin doanh nghiệp trên website", "Biên tập các trang và bài viết ưu tiên; khối lượng được ghi rõ trong đề xuất", "Chuẩn bị nguồn giới thiệu thương hiệu và báo cáo thay đổi định kỳ"],
    outcomes: ["Kế hoạch triển khai, danh sách trang ưu tiên và đầu mối phụ trách", "Nội dung và cấu hình website đã thực hiện theo phạm vi thống nhất", "Hướng dẫn sử dụng, kết quả kiểm tra và báo cáo so sánh giữa các kỳ"],
  },
  {
    id: 'geo-enterprise',
    badge: 'Quy mô lớn',
    name: 'GEO Enterprise',
    price: '45.000.000₫',
    priceNumeric: 45000000,
    unit: '/ tháng (tùy biến)',
    summary: "Phạm vi triển khai riêng cho doanh nghiệp có nhiều website, nhiều ngôn ngữ hoặc nhiều thị trường, với đầu mối và báo cáo cho từng phần.",
    featured: false,
    serviceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    priceHref: '/bang-gia-geo/goi-geo-tron-goi/',
    whatWeDo: ["Lập kế hoạch cho từng website, ngôn ngữ và thị trường ưu tiên", "Phối hợp chuyên gia để chuẩn bị thông tin, nội dung và dữ liệu có thể công bố", "Đối chiếu hồ sơ doanh nghiệp và nguồn tham khảo tại từng thị trường", "Thống nhất bộ câu hỏi, lịch báo cáo và cách phối hợp với từng nhóm phụ trách"],
    outcomes: ["Kế hoạch theo từng thị trường với khối lượng và người phụ trách", "Nội dung, cấu hình và tài liệu đã thực hiện theo phạm vi", "Báo cáo so sánh giữa các kỳ và dữ liệu truy cập từ AI khi đo được"],
  },
];

export const SPECIALIZED_SERVICE_PRICING = {
  'toi-uu-noi-dung-cho-ai': {
    price: '8.000.000₫',
    unit: '/ cụm 6 bài + 1 trang đích',
    whatWeDo: ["Rà soát bài cũ và câu hỏi khách hàng để chọn trang cần sửa hoặc viết mới", "Viết phần trả lời ngắn, bổ sung ví dụ, nguồn tham khảo và người duyệt", "Kết nối các bài cùng chủ đề với trang dịch vụ liên quan"],
    outcomes: ["Danh sách câu hỏi khách hàng và đề cương cho từng trang", "Bài viết đã duyệt, kèm nguồn tham khảo và thông tin người phụ trách"],
  },
  'schema-entity': {
    price: '9.000.000₫',
    unit: '/ hệ thống website',
    whatWeDo: ["Thống nhất tên, mô tả, dịch vụ và thông tin người phụ trách", "Cài phần mô tả cho máy đọc trên các trang liên quan (schema JSON-LD)", "Kiểm tra lỗi và đối chiếu mã với thông tin người đọc nhìn thấy"],
    outcomes: ["Bảng thông tin doanh nghiệp đã thống nhất và các hồ sơ cần đối chiếu", "Mã mô tả thông tin doanh nghiệp, dịch vụ và người phụ trách (schema)"],
  },
  'llms-txt-crawl-ai': {
    price: '6.000.000₫',
    unit: '/ website',
    whatWeDo: ["Kiểm tra quyền truy cập và nội dung công cụ tìm kiếm đọc được", "Rà soát tệp hướng dẫn truy cập robots.txt và cài đặt tường lửa", "Điều chỉnh các trang quan trọng và chuẩn bị bản tóm tắt llms.txt nếu phù hợp"],
    outcomes: ["Danh sách trang và cài đặt đang hạn chế truy cập, kèm kết quả kiểm tra", "Các tệp và cấu hình đã chỉnh theo quyền truy cập doanh nghiệp cho phép"],
  },
  'digital-pr-brand-mentions': {
    price: '15.000.000₫',
    unit: '/ chiến dịch',
    whatWeDo: ["Chuẩn bị bài chuyên gia, phỏng vấn và dữ liệu doanh nghiệp có thể công bố", "Thống nhất hồ sơ doanh nghiệp trên các nguồn liên quan", "Tiếp cận nguồn phù hợp và ghi nhận bài đã xuất bản; không bảo đảm bên thứ ba đăng bài"],
    outcomes: ["Danh sách nguồn phù hợp và kế hoạch nội dung được thống nhất", "Bài viết, hồ sơ và dữ liệu được doanh nghiệp duyệt để công bố"],
  },
  'theo-doi-trich-dan-ai': {
    price: '5.000.000₫',
    unit: '/ tháng',
    whatWeDo: ["Thiết lập một bộ từ 50 câu hỏi về nhu cầu khách hàng; số câu chốt trong đề xuất", "Kiểm tra theo kỳ trên 4 nền tảng, ghi lại nhắc tên, đường dẫn và độ đúng của thông tin", "So sánh dữ liệu giữa các kỳ và đề xuất trang cần xem lại"],
    outcomes: ["Bộ câu hỏi, nền tảng và lịch kiểm tra đã thống nhất", "Dữ liệu câu trả lời, nguồn dẫn và báo cáo so sánh các kỳ"],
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
      'Kiểm tra 30 câu hỏi khách hàng trên ChatGPT, Perplexity và AI Overviews',
      'Kiểm tra quyền truy cập và nội dung công cụ tìm kiếm đọc được',
      'Đối chiếu thông tin doanh nghiệp và nội dung của 20 trang ưu tiên',
    ],
    outcomes: [
      'Báo cáo thương hiệu được nhắc đến thế nào và danh sách vấn đề cần xem lại',
      pending('Kế hoạch hành động 30–60 ngày + 1 buổi giải đáp 1:1', 'Kế hoạch hành động theo thứ tự ưu tiên + buổi giải đáp kết quả'),
    ],
  },
  {
    name: 'Audit Chuyên Sâu + Đối Thủ',
    badge: 'Có phân tích đối thủ',
    price: '18.000.000₫',
    priceNumeric: 18000000,
    unit: '/ lần · 7 ngày làm việc',
    featured: true,
    whatWeDo: [
      'Kiểm tra từ 50 câu hỏi ở các bước tìm hiểu, so sánh và chọn nhà cung cấp trên 4 nền tảng AI',
      'So sánh cách 3 đối thủ xuất hiện trong cùng các lượt kiểm tra',
      'Rà soát nội dung, thông tin doanh nghiệp và mối liên kết giữa các trang',
    ],
    outcomes: [
      'Danh sách câu hỏi chưa có nội dung trả lời và các trang nên bổ sung',
      pending('Lộ trình 90 ngày chi tiết từng tuần + tệp mẫu llms.txt & Schema chuẩn', 'Danh sách việc theo thứ tự ưu tiên, kèm hướng dẫn và tệp cấu hình phù hợp'),
    ],
  },
];

export const ECOSYSTEM_INDUSTRIES = {
  '/giai-phap-theo-nganh/thuong-mai-dien-tu/': {
    name: 'Thương mại điện tử',
    headline: 'GEO cho sàn & website Thương mại điện tử',
    summary: 'Làm rõ thông số, giá và chính sách trên website bán hàng để khách dễ so sánh sản phẩm và công cụ tìm kiếm có nguồn thông tin nhất quán.',
    whatWeDo: [
      'Đối chiếu thông số, giá và đánh giá có thật; cài mã mô tả sản phẩm cho máy đọc',
      'Bổ sung câu trả lời ngắn và tiêu chí chọn mua trên trang danh mục, bài tư vấn',
    ],
    outcomes: [
      'Trang sản phẩm và danh mục đã bổ sung thông số, nội dung tư vấn và nguồn thông tin',
      'Kết quả đối chiếu thông tin sản phẩm và đề xuất theo dõi lượt truy cập khi có dữ liệu',
    ],
    recommendedServiceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    recommendedPriceHref: '/bang-gia-geo/goi-geo-tron-goi/',
  },
  '/giai-phap-theo-nganh/du-lich-khach-san/': {
    name: 'Du lịch – khách sạn',
    headline: 'GEO cho ngành Du lịch – Khách sạn & Lưu trú',
    summary: 'Bổ sung thông tin chính thức về khách sạn, tour và điểm đến để người tìm hiểu có cơ sở so sánh, thay vì chỉ dựa vào trang đặt phòng trung gian.',
    whatWeDo: [
      'Chuẩn hóa địa chỉ, tiện ích và chính sách; thêm mã mô tả địa điểm cho máy đọc',
      'Xây dựng nội dung lịch trình, kinh nghiệm theo mùa và bảng giá phòng dễ trích dẫn',
    ],
    outcomes: [
      'Nội dung vị trí, tiện ích, chính sách và lịch trình đã được duyệt',
      'Bảng đối chiếu thông tin giữa website chính và trang đặt phòng, kèm đề xuất cập nhật',
    ],
    recommendedServiceHref: '/dich-vu-geo/audit-ai-visibility/',
    recommendedPriceHref: '/bang-gia-geo/audit-ai-visibility/',
  },
  '/giai-phap-theo-nganh/giao-duc-y-te/': {
    name: 'Giáo dục · Y tế',
    headline: 'GEO cho Giáo dục và Y tế: rõ chuyên môn, rõ nguồn',
    summary: 'Làm rõ đội ngũ chuyên môn, người duyệt nội dung và nguồn tham khảo về đào tạo hoặc sức khỏe. Chỉ sử dụng thông tin đã được xác nhận và được phép công bố.',
    whatWeDo: [
      'Bổ sung hồ sơ người viết, người duyệt chuyên môn và nguồn tham khảo được xác nhận',
      'Tổ chức thư viện hỏi đáp FAQ chuẩn xác, dễ kiểm chứng theo từng chuyên khoa/chương trình học',
    ],
    outcomes: [
      'Hồ sơ chuyên gia, nguồn tham khảo và quy trình duyệt nội dung đã thống nhất',
      'Danh sách trang đã cập nhật, kèm người chịu trách nhiệm và ngày rà soát',
    ],
    recommendedServiceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    recommendedPriceHref: '/bang-gia-geo/goi-geo-tron-goi/',
  },
  '/giai-phap-theo-nganh/b2b-saas/': {
    name: 'B2B và phần mềm SaaS',
    headline: 'GEO cho doanh nghiệp B2B & Phần mềm SaaS',
    summary: 'Làm rõ năng lực, điều kiện hợp tác và thông tin sản phẩm cho khách B2B. Với phần mềm SaaS, bổ sung tính năng, cách kết nối và tài liệu sử dụng.',
    whatWeDo: [
      'Viết tiêu chí so sánh nhà cung cấp; với phần mềm, bổ sung tính năng, cách kết nối và tài liệu sử dụng',
      'Chuẩn bị ví dụ dự án có dữ liệu được phép công bố và giới thiệu tới nguồn liên quan',
    ],
    outcomes: [
      'Các trang giới thiệu giải pháp, tiêu chí lựa chọn và tính năng đã được cập nhật',
      'Hướng dẫn theo dõi lượt truy cập và yêu cầu tư vấn hoặc dùng thử khi có dữ liệu',
    ],
    recommendedServiceHref: '/dich-vu-geo/audit-ai-visibility/',
    recommendedPriceHref: '/bang-gia-geo/audit-ai-visibility/',
  },
  '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/': {
    name: 'Bất động sản · Tài chính',
    headline: 'GEO cho Bất động sản & Dịch vụ Tài chính',
    summary: 'Trình bày rõ thông số dự án, nguồn dữ liệu và điều kiện sản phẩm tài chính. Đối chiếu thông tin AI nêu với nguồn chính thức và ngày cập nhật.',
    whatWeDo: [
      'Sắp xếp thông số dự án, điều kiện sản phẩm và nguồn xác nhận thành bảng dễ đối chiếu',
      'Chuẩn bị nội dung chuyên gia và dữ liệu có nguồn để giới thiệu trên kênh phù hợp',
    ],
    outcomes: [
      'Bảng dữ liệu đã ghi nguồn, ngày cập nhật và điều kiện áp dụng',
      'Danh sách thông tin cần sửa hoặc bổ sung sau khi đối chiếu với nguồn chính thức',
    ],
    recommendedServiceHref: '/dich-vu-geo/goi-geo-tron-goi/',
    recommendedPriceHref: '/bang-gia-geo/goi-geo-tron-goi/',
  },
};

SPECIALIZED_SERVICE_PRICING['schema-entity'].whatWeDo = ["Kiểm tra bot, robots.txt, HTML và các trang ưu tiên", "Thống nhất thông tin doanh nghiệp và triển khai schema phù hợp", "Sửa cấu hình được duyệt, đối chiếu sau triển khai và hướng dẫn cập nhật", "Bổ sung llms.txt khi thuộc phạm vi; không hứa vị trí trên AI"];
// Consolidation changes the technical scope, not its unapproved price. Reapprove before enabling published prices.
SPECIALIZED_SERVICE_PRICING['schema-entity'].outcomes = ['Cấu hình truy cập, HTML và mã schema theo phạm vi đã duyệt', 'Biên bản kiểm tra trước–sau và hướng dẫn cập nhật; llms.txt khi phù hợp'];
