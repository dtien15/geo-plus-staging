/**
 * Cac bai viet noi bat chuan SEO & GEO (Answer-First, bang du lieu, E-E-A-T, lien ket noi bo ve dich vu).
 */

export const ARTICLES = [
  {
    slug: 'geo-la-gi',
    href: '/kien-thuc/geo-co-ban/geo-la-gi/',
    category: 'GEO cơ bản',
    categoryHref: '/kien-thuc/geo-co-ban/',
    title: 'GEO là gì? Nguyên lý giúp thương hiệu được AI trích dẫn',
    excerpt: 'Hiểu đúng bản chất Generative Engine Optimization và 4 yếu tố khiến ChatGPT, Perplexity chọn trích dẫn website của bạn.',
    readTime: '4 phút đọc',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    author: 'Đội ngũ Nghiên cứu GEO PLUS',
    image: '/assets/images/geo-knowledge.jpg',
    imageAlt: 'Minh họa cấu trúc Knowledge Graph và nội dung chuẩn GEO',
    targetServiceHref: '/dich-vu-geo/',
    targetServiceLabel: 'dịch vụ GEO',
    directAnswer:
      'GEO (Generative Engine Optimization) là phương pháp tối ưu nội dung, dữ liệu có cấu trúc (Schema & Entity), tệp llms.txt và độ uy tín thương hiệu ngoài website để các công cụ tìm kiếm AI như ChatGPT, Perplexity, Google AI Overviews và Gemini chọn trích dẫn trực tiếp trong câu trả lời.',
    sections: [
      {
        heading: 'Vì sao doanh nghiệp cần GEO song song với SEO?',
        paragraphs: [
          'Người dùng ngày càng đặt câu hỏi trọn câu trên ChatGPT, Perplexity hoặc đọc phần tổng hợp AI Overviews ngay trên Google thay vì bấm qua nhiều kết quả tìm kiếm. Nếu website chỉ tối ưu mật độ từ khóa mà thiếu câu trả lời rõ ràng và thực thể xác thực, thương hiệu sẽ vắng mặt trong câu trả lời tổng hợp.',
        ],
      },
      {
        heading: '4 trụ cột giúp AI Search tin cậy và trích dẫn',
        list: [
          'Cấu trúc Answer-First: mở đầu mỗi mục bằng đoạn giải đáp trực diện 40–60 từ, rõ khái niệm và phạm vi.',
          'Dữ liệu có cấu trúc & Entity: gắn JSON-LD (Organization, Service, FAQPage, BreadcrumbList) thống nhất danh tính thương hiệu.',
          'Khả năng thu thập AI: cho phép GPTBot, PerplexityBot, Google-Extended đọc HTML sạch và khai báo bản đồ qua llms.txt.',
          'Brand Mentions ngoài website: thương hiệu được nhắc tên đồng nhất trên báo chí chuyên ngành, nghiên cứu gốc và danh bạ uy tín.',
        ],
      },
      {
        heading: 'Bước tiếp theo để áp dụng GEO cho website',
        paragraphs: [
          'Trước khi tái cấu trúc toàn bộ website, doanh nghiệp nên đo mức độ xuất hiện hiện tại qua dịch vụ audit AI visibility tại nhóm Dịch vụ GEO để xác định chính xác điểm nghẽn kỹ thuật và nội dung.',
        ],
      },
    ],
    faqs: [
      {
        question: 'GEO có thay thế hoàn toàn SEO không?',
        answer:
          'Không. SEO vẫn là nền tảng thu thập dữ liệu và uy tín tên miền; GEO mở rộng từ nền tảng đó để nội dung đủ rõ ràng cho mô hình ngôn ngữ lớn tổng hợp và trích dẫn.',
      },
      {
        question: 'Website nhỏ có làm được GEO không?',
        answer:
          'Có. Các website ngách thường dễ được AI trích dẫn nhanh nếu tổ chức cấu trúc nội dung chặt chẽ, trả lời đúng trọng tâm và có số liệu thực tế.',
      },
    ],
  },
  {
    slug: 'ai-visibility-la-gi',
    href: '/kien-thuc/huong-dan/ai-visibility-la-gi/',
    category: 'Hướng dẫn GEO',
    categoryHref: '/kien-thuc/huong-dan/',
    title: 'AI Visibility là gì và cách đo lường trên AI Search',
    excerpt: 'Cách thiết lập bộ prompt kiểm chuẩn và đo Share of Voice thương hiệu trên ChatGPT, Perplexity và AI Overviews.',
    readTime: '5 phút đọc',
    publishedAt: '2026-11-29',
    updatedAt: '2026-12-03',
    author: 'Đội ngũ Nghiên cứu GEO PLUS',
    image: '/assets/images/audit-ai.jpg',
    imageAlt: 'Minh họa bảng đo lường chỉ số AI Visibility trên các nền tảng tìm kiếm AI',
    targetServiceHref: '/dich-vu-geo/audit-ai-visibility/',
    targetServiceLabel: 'dịch vụ audit AI visibility',
    directAnswer:
      'AI Visibility là thước đo mức độ thường xuyên và độ chính xác mà một thương hiệu được nhắc tên, khuyến nghị hoặc gắn liên kết nguồn trong câu trả lời của các công cụ tìm kiếm tạo sinh như ChatGPT, Perplexity, Google AI Overviews và Gemini.',
    sections: [
      {
        heading: '3 chỉ số cốt lõi khi đo AI Visibility',
        list: [
          'Mention Rate (Tỷ lệ nhắc tên): phần trăm câu hỏi ngành có xuất hiện tên thương hiệu của bạn.',
          'Citation Share (Tỷ lệ trích nguồn): tần suất AI gắn đường dẫn trực tiếp về domain website của bạn.',
          'Sentiment & Accuracy (Độ chính xác thông tin): AI mô tả đúng sản phẩm, bảng giá và lợi thế cốt lõi hay đang nhầm lẫn.',
        ],
      },
      {
        heading: 'Cách đo nhanh bằng bộ prompt kiểm chuẩn',
        paragraphs: [
          'Hãy liệt kê 20–30 câu hỏi khách hàng hay hỏi ở 3 giai đoạn: tìm hiểu khái niệm, so sánh giải pháp và chọn nhà cung cấp. Kiểm thử định kỳ trên cùng các nền tảng AI để theo dõi xu hướng tăng trưởng trước và sau khi thực hiện dịch vụ audit AI visibility.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Vì sao thứ hạng Google cao nhưng AI Visibility vẫn thấp?',
        answer:
          'Do nội dung trang đích có thể chặn AI bot trong robots.txt, phụ thuộc render JavaScript nặng, hoặc thiếu đoạn tóm tắt trực diện để AI trích xuất.',
      },
    ],
  },
  {
    slug: 'checklist-audit-geo',
    href: '/kien-thuc/huong-dan/checklist-audit-geo/',
    category: 'Hướng dẫn GEO',
    categoryHref: '/kien-thuc/huong-dan/',
    title: 'Checklist Audit GEO chuẩn cho website doanh nghiệp',
    excerpt: '10 điểm kiểm tra bắt buộc từ robots.txt, llms.txt, Schema JSON-LD đến cấu trúc nội dung và câu trả lời 40–60 từ.',
    readTime: '5 phút đọc',
    publishedAt: '2026-11-30',
    updatedAt: '2026-12-03',
    author: 'Đội ngũ Kỹ thuật GEO PLUS',
    image: '/assets/images/hero-geo.jpg',
    imageAlt: 'Minh họa checklist kiểm toán kỹ thuật GEO và cấu trúc dữ liệu AI',
    targetServiceHref: '/dich-vu-geo/audit-ai-visibility/',
    targetServiceLabel: 'dịch vụ audit AI visibility',
    directAnswer:
      'Checklist Audit GEO gồm 4 nhóm kiểm tra: quyền thu thập của AI crawler (robots.txt, llms.txt), khả năng đọc HTML tĩnh không phụ thuộc JavaScript, độ đầy đủ của Schema & Entity JSON-LD và cấu trúc nội dung trả lời trực diện theo kiến trúc nội dung 3 cấp.',
    sections: [
      {
        heading: 'Danh mục kiểm tra nhanh trước khi tối ưu',
        list: [
          'Kiểm tra robots.txt có đang chặn GPTBot, OAI-SearchBot, PerplexityBot hoặc ClaudeBot hay không.',
          'Đảm bảo website có tệp /llms.txt liệt kê trang trụ cột, dịch vụ chính và tài liệu nền tảng.',
          'Mỗi trang chỉ có 1 thẻ H1 duy nhất, Breadcrumb hiển thị khớp URL và có Schema BreadcrumbList.',
          'Mỗi bài định nghĩa hoặc dịch vụ chính có đoạn tóm tắt Answer-First 40–60 từ và bảng dữ liệu dễ trích xuất.',
        ],
      },
      {
        heading: 'Khi nào nên thực hiện Audit chuyên sâu?',
        paragraphs: [
          'Nếu website có trên 20 trang dịch vụ/bài viết hoặc vừa chuyển đổi giao diện, bạn nên triển khai dịch vụ audit AI visibility để có báo cáo đối chiếu chi tiết với đối thủ đầu ngành.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Bao lâu nên rà soát lại Checklist Audit GEO một lần?',
        answer:
          'Nên kiểm tra mỗi quý một lần hoặc ngay sau mỗi đợt cập nhật lớn về giao diện, cấu trúc URL hay robots.txt.',
      },
    ],
  },
  {
    slug: 'llms-txt-la-gi',
    href: '/kien-thuc/huong-dan/llms-txt-la-gi/',
    category: 'Hướng dẫn GEO',
    categoryHref: '/kien-thuc/huong-dan/',
    title: 'llms.txt là gì? Cách tổ chức bản đồ nội dung cho AI',
    excerpt: 'Tìm hiểu cấu trúc tệp /llms.txt chuẩn Markdown giúp mô hình ngôn ngữ lớn nhanh chóng hiểu đúng dịch vụ trọng tâm.',
    readTime: '4 phút đọc',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-04',
    author: 'Đội ngũ Kỹ thuật GEO PLUS',
    image: '/assets/images/geo-knowledge.jpg',
    imageAlt: 'Minh họa tệp llms.txt kết nối các trang dịch vụ và tài liệu cho AI Crawler',
    targetServiceHref: '/dich-vu-geo/llms-txt-crawl-ai/',
    targetServiceLabel: 'llms.txt và crawl AI',
    directAnswer:
      'llms.txt là tệp văn bản định dạng Markdown đặt tại thư mục gốc (/llms.txt) giúp AI agent và mô hình ngôn ngữ lớn đọc nhanh tóm tắt thương hiệu, danh sách trang dịch vụ trọng tâm và tài liệu chuẩn xác mà không bị nhiễu bởi thành phần giao diện.',
    sections: [
      {
        heading: 'Khác biệt giữa sitemap.xml và llms.txt',
        paragraphs: [
          'sitemap.xml liệt kê toàn bộ URL theo định dạng XML cho công cụ tìm kiếm truyền thống, trong khi llms.txt ưu tiên chọn lọc những trang cốt lõi nhất kèm mô tả ngắn gọn bằng Markdown để LLM tiết kiệm ngữ cảnh khi đọc.',
        ],
      },
      {
        heading: 'Cấu trúc tệp llms.txt nên có',
        list: [
          'Tiêu đề H1 tên thương hiệu và 1 đoạn blockquote mô tả lĩnh vực cốt lõi.',
          'Nhóm liên kết trang trọng tâm: Trang chủ, Dịch vụ GEO, Audit AI Visibility.',
          'Danh sách dịch vụ chính và 6 nhóm nội dung kèm mô tả ngắn 1 dòng.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Đặt llms.txt xong có cần cấu hình thêm robots.txt không?',
        answer:
          'Có. llms.txt chỉ đóng vai trò bản đồ gợi ý, bạn vẫn cần đảm bảo robots.txt và tường lửa cho phép các AI crawler hợp lệ truy cập nội dung.',
      },
    ],
  },
];
