/**
 * Noi dung chi tiet cho trang dich vu va trang nganh (Big Update).
 * Viet cho khach hang: answer-first 40-60 tu, dau hieu can lam, quy trinh, FAQ.
 * Khong bia so lieu hieu qua; moc thoi gian la uoc tinh theo pham vi thong thuong.
 * Thoi han va dieu khoan cho duyet di qua pending() (src/data/pricing.mjs).
 */
import { pending } from './pricing.mjs';

const BY_QUOTE = 'Chốt trong báo giá';

export const SERVICE_CONTENT = {
  'goi-geo-tron-goi': {
    visual: 'package',
    titleHtml: pending('Gói GEO trọn gói <em>90 ngày</em>', 'Gói GEO trọn gói: <em>một đầu mối lo toàn bộ</em>'),
    question: 'Gói GEO trọn gói là gì?',
    answer:
      `<b>Gói GEO trọn gói</b> là chương trình triển khai đồng bộ${pending(' trong khoảng 90 ngày', '')}: kiểm tra hiện trạng, mở đường cho AI crawler, chuẩn hóa schema và thực thể, viết lại nội dung trọng tâm theo kiểu trả lời trực diện, xây dựng nhắc tên từ nguồn bên ngoài và đo kết quả hằng tháng trên ChatGPT, Google AI Overviews, Perplexity và Gemini.`,
    facts: [['Thời gian', pending('Khoảng 90 ngày, chia 3 giai đoạn', 'Chia 3 giai đoạn, chốt trong báo giá')], ['Phù hợp', 'Doanh nghiệp muốn làm GEO bài bản'], ['Đo lường', 'Báo cáo hằng tháng trên 4 nền tảng AI']],
    signs: [
      { icon: 'search', title: 'Khách hỏi AI, bạn không xuất hiện', text: 'Câu hỏi về lĩnh vực của bạn có câu trả lời, nhưng AI chỉ nhắc đối thủ hoặc nguồn trung gian.' },
      { icon: 'layers', title: 'Nhiều việc nhỏ, không ai điều phối', text: 'Kỹ thuật, nội dung và PR do nhiều bên làm rời rạc, khó biết việc nào tạo ra thay đổi.' },
      { icon: 'chart', title: 'Cần một lộ trình có mốc đo', text: 'Ban lãnh đạo cần thấy kế hoạch, người chịu trách nhiệm và chỉ số theo dõi từng tháng.' },
    ],
    steps: [
      { title: 'Audit đầu kỳ', text: 'Đo hiện trạng trên bộ câu hỏi chuẩn, rà soát kỹ thuật và đối thủ, chốt danh sách ưu tiên.', time: 'Tuần 1–2' },
      { title: 'Nền tảng kỹ thuật', text: 'robots.txt, llms.txt, HTML đọc được không cần JS, schema Organization, Service, FAQ.', time: 'Tuần 2–4' },
      { title: 'Nội dung & thực thể', text: 'Viết lại trang trọng tâm theo kiểu trả lời trực diện, bổ sung dữ liệu, nguồn và tác giả.', time: 'Tháng 2' },
      { title: 'Uy tín & đo lường', text: 'Nhắc tên từ nguồn bên ngoài, đo lại bộ câu hỏi, báo cáo và điều chỉnh.', time: 'Tháng 3' },
    ],
    faqs: [
      { question: 'Gói trọn gói khác gì thuê lẻ từng hạng mục?', answer: 'Gói trọn gói có một người điều phối chung, một bộ câu hỏi đo lường xuyên suốt và thứ tự ưu tiên theo kết quả audit. Thuê lẻ phù hợp khi bạn đã biết chính xác điểm nghẽn và có đội ngũ tự điều phối phần còn lại.' },
      { question: pending('Sau 90 ngày có cam kết AI nhắc tên không?', 'Làm xong gói có cam kết AI nhắc tên không?'), answer: 'Không ai kiểm soát được câu trả lời của AI. Chúng tôi cam kết khối lượng công việc, tài liệu bàn giao và báo cáo đo trung thực trên cùng một bộ câu hỏi để bạn thấy thay đổi thật sự.' },
      { question: 'Doanh nghiệp cần chuẩn bị gì?', answer: 'Một người phụ trách phía doanh nghiệp, quyền truy cập website hoặc người kỹ thuật phối hợp, thông tin sản phẩm/dịch vụ chính xác và thời gian duyệt nội dung khoảng 2–3 giờ mỗi tuần.' },
      { question: 'Chi phí Audit có được tính vào gói không?', answer: pending('Có. Nếu bạn đã làm Audit AI Visibility với chúng tôi và chuyển sang gói trọn gói, chi phí audit được khấu trừ theo chính sách trên trang bảng giá.', 'Kết quả Audit được dùng làm điểm xuất phát nên không phải kiểm tra lại từ đầu. Cách tính chi phí khi chuyển từ Audit sang gói trọn gói được ghi rõ trong báo giá gửi cho bạn.') },
    ],
  },

  'toi-uu-noi-dung-cho-ai': {
    visual: 'content',
    titleHtml: 'Viết lại nội dung để <em>AI lấy làm câu trả lời</em>',
    question: 'Tối ưu nội dung cho AI là gì?',
    answer:
      '<b>Tối ưu nội dung cho AI</b> là viết lại các trang quan trọng để mô hình ngôn ngữ dễ hiểu và dễ trích: đặt câu trả lời 40–60 từ ngay đầu mục, dùng tiêu đề dạng câu hỏi, thêm bảng so sánh, số liệu có nguồn, hồ sơ tác giả và liên kết các bài trong cùng một chủ đề.',
    facts: [['Đơn vị', 'Cụm 6 bài + 1 trang đích'], ['Trọng tâm', 'Trả lời trực diện, dữ liệu, E-E-A-T'], ['Thời gian', pending('Khoảng 3–5 tuần mỗi cụm', BY_QUOTE)]],
    signs: [
      { icon: 'doc', title: 'Bài dài nhưng không được trích', text: 'Nội dung nhiều chữ, ý chính nằm sâu giữa bài nên AI khó lấy ra một đoạn trả lời rõ ràng.' },
      { icon: 'users', title: 'Không rõ ai viết, dựa trên gì', text: 'Thiếu tác giả, ngày cập nhật và nguồn dẫn khiến nội dung kém tin cậy với cả người đọc và AI.' },
      { icon: 'net', title: 'Bài viết rời rạc', text: 'Các bài không liên kết với nhau và với trang dịch vụ, nên website không thể hiện được chiều sâu chủ đề.' },
    ],
    steps: [
      { title: 'Chọn cụm chủ đề', text: 'Xác định trang đích và 6 câu hỏi khách hàng hay hỏi nhất quanh dịch vụ đó.', time: 'Tuần 1' },
      { title: 'Dàn ý trả lời trước', text: 'Mỗi bài có đoạn trả lời 40–60 từ, H2 dạng câu hỏi, bảng hoặc danh sách.', time: 'Tuần 1–2' },
      { title: 'Viết & duyệt chuyên môn', text: 'Biên tập viên viết, chuyên gia phía bạn duyệt nội dung, bổ sung nguồn và tác giả.', time: 'Tuần 2–4' },
      { title: 'Liên kết & xuất bản', text: 'Nối các bài với trang đích, thêm schema Article/FAQ, đo lại trên bộ câu hỏi.', time: 'Tuần 4–5' },
    ],
    faqs: [
      { question: 'Có cần viết bài mới hay sửa bài cũ?', answer: 'Thường kết hợp cả hai. Bài cũ có lượt truy cập nên được viết lại theo kiểu trả lời trực diện; câu hỏi chưa có bài thì viết mới. Danh sách cụ thể được chốt sau khi rà soát nội dung hiện có.' },
      { question: 'Đoạn trả lời 40–60 từ có làm bài bị ngắn không?', answer: 'Không. Đoạn ngắn đặt ở đầu mục để trả lời ngay; phần giải thích, ví dụ và dữ liệu vẫn nằm bên dưới. Người đọc vội có câu trả lời, người cần chi tiết vẫn đọc tiếp.' },
      { question: 'Ai chịu trách nhiệm về độ chính xác chuyên môn?', answer: 'Chúng tôi viết và biên tập; người có chuyên môn phía doanh nghiệp duyệt trước khi xuất bản và đứng tên tác giả hoặc người kiểm duyệt khi phù hợp.' },
      { question: 'Có dùng AI để viết không?', answer: 'Có thể dùng AI hỗ trợ dàn ý và rà soát, nhưng nội dung cuối cùng do người viết và người duyệt chuyên môn chịu trách nhiệm, có dữ liệu và trải nghiệm thật của doanh nghiệp.' },
    ],
  },

  'schema-entity': {
    visual: 'schema',
    titleHtml: 'Giúp AI <em>hiểu đúng</em> bạn là ai, làm gì',
    question: 'Schema và Entity là gì trong GEO?',
    answer:
      '<b>Schema</b> là dữ liệu có cấu trúc (JSON-LD) mô tả doanh nghiệp, dịch vụ, bảng giá, câu hỏi thường gặp theo chuẩn schema.org. <b>Entity</b> là cách máy nhận diện bạn như một thực thể rõ ràng. Làm đúng hai phần này giúp AI hiểu đúng bạn là ai, làm gì và không nhầm với tổ chức khác.',
    facts: [['Đơn vị', 'Toàn bộ hệ thống website'], ['Chuẩn', 'JSON-LD theo schema.org'], ['Thời gian', pending('Khoảng 2–3 tuần', BY_QUOTE)]],
    signs: [
      { icon: 'search', title: 'AI mô tả sai về bạn', text: 'Tên, dịch vụ hoặc giá bị nhắc sai, lẫn với doanh nghiệp trùng tên hoặc thông tin cũ.' },
      { icon: 'code', title: 'Schema thiếu hoặc lỗi', text: 'Website chưa có dữ liệu có cấu trúc, hoặc có nhưng báo lỗi trên công cụ kiểm tra.' },
      { icon: 'net', title: 'Thông tin không nhất quán', text: 'Tên, địa chỉ, số điện thoại khác nhau giữa website, mạng xã hội và danh bạ.' },
    ],
    steps: [
      { title: 'Kiểm kê thực thể', text: 'Liệt kê tổ chức, dịch vụ, người, sản phẩm và cách gọi chuẩn của từng thực thể.', time: 'Tuần 1' },
      { title: 'Thiết kế đồ thị', text: 'Nối Organization, Service, Offer, FAQPage, Article bằng @id thống nhất.', time: 'Tuần 1–2' },
      { title: 'Triển khai & kiểm tra', text: 'Gắn JSON-LD vào website, kiểm tra trên Schema Validator và Rich Results Test.', time: 'Tuần 2' },
      { title: 'Đồng bộ bên ngoài', text: 'Khớp thông tin với hồ sơ doanh nghiệp, mạng xã hội; thêm sameAs cho hồ sơ thật.', time: 'Tuần 3' },
    ],
    faqs: [
      { question: 'Schema có giúp lên thứ hạng ngay không?', answer: 'Schema không phải nút tăng hạng. Nó giúp công cụ tìm kiếm và AI hiểu chính xác nội dung, từ đó giảm nhầm lẫn và tăng khả năng hiển thị đúng thông tin.' },
      { question: 'Website dùng WordPress có làm được không?', answer: 'Được. Có thể dùng plugin kết hợp JSON-LD tùy chỉnh. Chúng tôi kiểm tra để tránh plugin sinh dữ liệu trùng hoặc mâu thuẫn.' },
      { question: 'sameAs là gì, có cần không?', answer: 'sameAs là danh sách hồ sơ chính thức của doanh nghiệp ở nơi khác (LinkedIn, Facebook, danh bạ…). Nó giúp nối các nguồn về cùng một thực thể. Chỉ khai báo hồ sơ thật, đang hoạt động.' },
      { question: 'Có dùng đánh giá sao (Review) không?', answer: 'Chỉ khi doanh nghiệp có đánh giá thật, hiển thị trên trang và tuân thủ hướng dẫn của Google. Chúng tôi không khai báo đánh giá không tồn tại.' },
    ],
  },

  'llms-txt-crawl-ai': {
    visual: 'crawl',
    titleHtml: 'Để AI <em>vào đọc được</em> website của bạn',
    question: 'llms.txt và crawl AI là gì?',
    answer:
      '<b>Crawl AI</b> là việc các bot như GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot truy cập và đọc website. <b>llms.txt</b> là tệp Markdown đặt ở gốc website, tóm tắt thương hiệu và các trang quan trọng cho mô hình ngôn ngữ. Dịch vụ này đảm bảo bot không bị chặn nhầm và đọc được nội dung chính.',
    facts: [['Đơn vị', 'Một website'], ['Gồm', 'robots.txt, llms.txt, HTML, CDN/WAF'], ['Thời gian', pending('Khoảng 1–2 tuần', BY_QUOTE)]],
    signs: [
      { icon: 'bot', title: 'Bot AI bị chặn mà không biết', text: 'Tường lửa, CDN hoặc robots.txt chặn GPTBot, PerplexityBot nên AI không đọc được trang.' },
      { icon: 'code', title: 'Nội dung chỉ hiện khi chạy JS', text: 'Trang dựng bằng JavaScript nặng, bot đọc HTML ban đầu chỉ thấy khung trống.' },
      { icon: 'doc', title: 'Chưa có bản đồ cho AI', text: 'Website chưa có llms.txt hoặc sitemap lỗi thời, AI không biết trang nào là trọng tâm.' },
    ],
    steps: [
      { title: 'Kiểm tra truy cập', text: 'Thử truy cập bằng user-agent của từng bot AI, đọc log máy chủ và rule CDN/WAF.', time: 'Ngày 1–3' },
      { title: 'Sửa robots & firewall', text: 'Cho phép bot AI hợp lệ, giữ chặn bot xấu, thêm dòng Sitemap.', time: 'Ngày 3–5' },
      { title: 'Viết llms.txt', text: 'Tóm tắt thương hiệu, liệt kê dịch vụ và tài liệu trọng tâm bằng Markdown.', time: 'Ngày 5–7' },
      { title: 'HTML đọc được', text: 'Đảm bảo nội dung chính có trong HTML ban đầu; kiểm tra lại bằng công cụ.', time: 'Tuần 2' },
    ],
    faqs: [
      { question: 'llms.txt có bắt buộc không?', answer: 'Không bắt buộc và chưa phải tiêu chuẩn được mọi nền tảng cam kết sử dụng. Chi phí làm thấp và giúp AI có bản tóm tắt rõ ràng, nên chúng tôi coi đây là việc nên có, không phải yếu tố quyết định.' },
      { question: 'Cho bot AI đọc có bị lấy nội dung không?', answer: 'Bạn có thể chọn: cho bot tìm kiếm (để được trích dẫn) và chặn bot huấn luyện nếu muốn. Chúng tôi giải thích từng bot và để doanh nghiệp quyết định.' },
      { question: 'Website trên Cloudflare có cần chỉnh gì?', answer: 'Thường cần kiểm tra chế độ chặn bot và rule tường lửa, vì cài đặt mặc định có thể chặn một số bot AI hợp lệ.' },
      { question: 'Làm sao biết bot đã đọc được?', answer: 'Dựa vào log máy chủ (user-agent và mã phản hồi), công cụ kiểm tra của từng nền tảng khi có, và thử truy vấn trên AI sau khi nội dung được cập nhật.' },
    ],
  },

  'digital-pr-brand-mentions': {
    visual: 'pr',
    titleHtml: 'Để báo chí, đối tác <em>nhắc tên bạn</em>',
    question: 'Digital PR và brand mentions trong GEO là gì?',
    answer:
      '<b>Brand mention</b> là việc thương hiệu được nhắc tên trên các nguồn bên ngoài như báo ngành, danh bạ, diễn đàn, nghiên cứu. <b>Digital PR</b> là cách chủ động tạo ra những lần nhắc tên đó bằng nội dung chuyên gia và dữ liệu gốc. AI thường tham khảo các nguồn này khi chọn thương hiệu để giới thiệu.',
    facts: [['Đơn vị', 'Một chiến dịch'], ['Kênh', 'Báo ngành, danh bạ, chuyên gia'], ['Thời gian', pending('Khoảng 6–10 tuần', BY_QUOTE)]],
    signs: [
      { icon: 'net', title: 'Chỉ website tự nói về mình', text: 'Ngoài website và mạng xã hội, gần như không có nguồn độc lập nào nhắc đến thương hiệu.' },
      { icon: 'users', title: 'Đối thủ lên báo nhiều hơn', text: 'Khi hỏi AI, các đối thủ được dẫn từ bài báo, bảng xếp hạng, còn bạn thì không.' },
      { icon: 'tag', title: 'Thông tin trên danh bạ lệch nhau', text: 'Tên, địa chỉ, mô tả dịch vụ khác nhau giữa các nơi làm AI khó xác nhận.' },
    ],
    steps: [
      { title: 'Bản đồ nguồn', text: 'Tìm các nguồn AI hay trích trong lĩnh vực của bạn và nơi đối thủ đang xuất hiện.', time: 'Tuần 1–2' },
      { title: 'Câu chuyện & dữ liệu', text: 'Xây góc nhìn chuyên gia, dữ liệu gốc hoặc nghiên cứu nhỏ có giá trị đưa tin.', time: 'Tuần 2–4' },
      { title: 'Tiếp cận & xuất bản', text: 'Liên hệ báo ngành, nền tảng chuyên môn; chuẩn hóa hồ sơ trên danh bạ.', time: 'Tuần 4–8' },
      { title: 'Theo dõi nhắc tên', text: 'Ghi nhận bài đã lên, kiểm tra lại câu trả lời AI, báo cáo kết thúc chiến dịch.', time: 'Tuần 8–10' },
    ],
    faqs: [
      { question: 'Có phải mua bài PR không?', answer: 'Không ưu tiên. Chúng tôi tập trung vào nội dung có giá trị đưa tin và nguồn liên quan. Nếu có bài trả phí, bài đó phải được ghi rõ là tài trợ theo quy định của từng nơi đăng.' },
      { question: 'Có mua backlink không?', answer: 'Không. Mua bán liên kết vi phạm hướng dẫn của công cụ tìm kiếm và có rủi ro. Liên kết, nếu có, đến tự nhiên từ nội dung được trích dẫn.' },
      { question: 'Bao lâu thì AI nhận ra các nhắc tên mới?', answer: 'Không cố định, tùy nền tảng và tần suất cập nhật nguồn. Chúng tôi đo lại sau chiến dịch và theo dõi thêm trong các tháng tiếp theo.' },
      { question: 'Doanh nghiệp cần cung cấp gì?', answer: 'Người có chuyên môn để phỏng vấn hoặc duyệt bài, dữ liệu có thể công bố và thông tin doanh nghiệp chính xác để đồng bộ trên các nguồn.' },
    ],
  },

  'theo-doi-trich-dan-ai': {
    visual: 'track',
    titleHtml: 'Mỗi tháng biết rõ <em>AI có nhắc tên bạn không</em>',
    question: 'Theo dõi trích dẫn AI là gì?',
    answer:
      '<b>Theo dõi trích dẫn AI</b> là đo định kỳ xem thương hiệu có được ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc tên hay dẫn link không, trên một bộ câu hỏi cố định theo hành trình mua hàng. Kết quả cho bạn tỷ lệ Share of Voice, sắc thái và đối thủ đang xuất hiện, để quyết định việc cần làm tiếp.',
    facts: [['Chu kỳ', 'Hằng tháng'], ['Bộ câu hỏi', 'Từ 50 câu, cố định giữa các kỳ'], ['Nền tảng', 'ChatGPT, AI Overviews, Perplexity, Gemini']],
    signs: [
      { icon: 'chart', title: 'Làm GEO mà không đo được', text: 'Đã đầu tư nội dung và kỹ thuật nhưng không biết AI có nhắc bạn nhiều hơn hay không.' },
      { icon: 'search', title: 'Mỗi lần hỏi một kiểu', text: 'Đội ngũ thử hỏi AI ngẫu nhiên, kết quả lúc có lúc không nên không thể so sánh.' },
      { icon: 'users', title: 'Không biết đối thủ đang ở đâu', text: 'Không rõ thương hiệu nào đang chiếm câu trả lời trong lĩnh vực của bạn.' },
    ],
    steps: [
      { title: 'Xây bộ câu hỏi', text: 'Chọn từ 50 câu theo hành trình: tìm hiểu, so sánh, chọn nhà cung cấp.', time: 'Tuần 1' },
      { title: 'Đo kỳ đầu', text: 'Chạy mỗi câu nhiều lần trên 4 nền tảng, ghi nhận nhắc tên, link và sắc thái.', time: 'Tuần 2' },
      { title: 'Báo cáo hằng tháng', text: 'So sánh với kỳ trước, chỉ ra trang cần cập nhật và đối thủ mới xuất hiện.', time: 'Hằng tháng' },
      { title: 'Đề xuất điều chỉnh', text: 'Danh sách việc ưu tiên cho tháng sau, gắn với từng câu hỏi bị mất vị trí.', time: 'Hằng tháng' },
    ],
    faqs: [
      { question: 'Share of Voice tính thế nào?', answer: 'Bằng số lần thương hiệu được nhắc chia cho tổng số lượt chạy câu hỏi, tính riêng theo từng nền tảng và gộp chung. Bộ câu hỏi giữ nguyên giữa các kỳ để so sánh được.' },
      { question: 'Vì sao phải chạy mỗi câu nhiều lần?', answer: 'Câu trả lời AI thay đổi theo thời điểm và ngữ cảnh. Chạy nhiều lần giúp số liệu ổn định hơn so với một lần thử.' },
      { question: 'Có dùng công cụ tự động không?', answer: 'Có thể kết hợp công cụ theo dõi và kiểm tra thủ công. Phương pháp và giới hạn của từng cách được ghi rõ trong báo cáo.' },
      { question: 'Tôi có được giữ dữ liệu không?', answer: 'Có. Bộ câu hỏi, dữ liệu thô và báo cáo thuộc về doanh nghiệp, bạn có thể tiếp tục tự đo sau khi kết thúc hợp đồng.' },
    ],
  },
};

export const INDUSTRY_CONTENT = {
  '/he-sinh-thai/thuong-mai-dien-tu/': {
    titleHtml: 'GEO cho <em>Thương mại điện tử</em>',
    prompt: 'Nên mua máy lọc không khí nào cho phòng 30m²?',
    answer: 'Với thương mại điện tử, AI thường trả lời câu hỏi so sánh và chọn mua. Để sản phẩm được gợi ý, website cần thông số rõ ràng, bảng so sánh, chính sách bảo hành, đánh giá thật và schema Product/Offer khớp với giá đang bán.',
    signs: ['Mô tả sản phẩm copy từ nhà sản xuất, trùng nhiều nơi', 'Trang danh mục chỉ có lưới sản phẩm, không có nội dung tư vấn', 'Giá và tình trạng hàng trong schema không khớp trang'],
    prompts: ['So sánh hai dòng sản phẩm cùng tầm giá', 'Sản phẩm nào phù hợp nhu cầu cụ thể', 'Cửa hàng nào bán chính hãng, bảo hành tốt'],
  },
  '/he-sinh-thai/du-lich-khach-san/': {
    titleHtml: 'GEO cho <em>Du lịch – Khách sạn</em>',
    prompt: 'Gợi ý khách sạn gần biển ở Đà Nẵng cho gia đình có trẻ nhỏ',
    answer: 'Trong du lịch, AI hay trả lời câu hỏi lịch trình và chọn nơi ở. Website cần thông tin chính thức về vị trí, tiện ích, chính sách, nội dung điểm đến hữu ích và schema Hotel/LocalBusiness, thay vì phụ thuộc hoàn toàn vào các trang đặt phòng trung gian.',
    signs: ['AI dẫn thông tin từ trang đặt phòng thay vì website chính', 'Thiếu nội dung về điểm đến, khoảng cách, tiện ích cụ thể', 'Giá, chính sách hủy không rõ ràng trên website'],
    prompts: ['Khách sạn phù hợp gia đình, cặp đôi, công tác', 'Lịch trình 3 ngày kèm nơi ở gợi ý', 'Nơi nào gần điểm tham quan, có hồ bơi'],
  },
  '/he-sinh-thai/giao-duc-y-te/': {
    titleHtml: 'GEO cho <em>Giáo dục · Y tế</em>',
    prompt: 'Trung tâm nào dạy IELTS uy tín cho người mất gốc ở TP.HCM?',
    answer: 'Giáo dục và y tế là nhóm nội dung ảnh hưởng lớn đến người dùng, nên AI ưu tiên nguồn có chuyên môn rõ ràng. Website cần hồ sơ chuyên gia thật, quy trình minh bạch, nội dung được người có chuyên môn kiểm duyệt và schema Person/Organization nhất quán.',
    signs: ['Bài viết không ghi người viết, người duyệt chuyên môn', 'Thiếu thông tin giấy phép, chứng nhận, đội ngũ', 'Nội dung chung chung, không trả lời câu hỏi cụ thể của học viên, bệnh nhân'],
    prompts: ['Cơ sở nào uy tín cho nhu cầu cụ thể', 'Chi phí và quy trình như thế nào', 'Đội ngũ chuyên môn là ai'],
  },
  '/he-sinh-thai/b2b-saas/': {
    titleHtml: 'GEO cho <em>B2B / SaaS</em>',
    prompt: 'Phần mềm CRM nào phù hợp doanh nghiệp 50 nhân sự, có tích hợp Zalo?',
    answer: 'Khách B2B hỏi AI để lập danh sách nhà cung cấp và so sánh tính năng. Website SaaS cần trang tính năng, tích hợp, bảng giá và tài liệu đọc được không cần JavaScript, kèm trang so sánh trung thực và schema SoftwareApplication.',
    signs: ['Tài liệu sản phẩm nằm trong ứng dụng, bot không đọc được', 'Không có trang so sánh hoặc trang cho từng nhóm khách hàng', 'Giá ẩn hoàn toàn, AI không có thông tin để gợi ý'],
    prompts: ['Công cụ nào phù hợp quy mô và ngành của tôi', 'So sánh tính năng giữa các nhà cung cấp', 'Có tích hợp với hệ thống đang dùng không'],
  },
  '/he-sinh-thai/bat-dong-san-tai-chinh/': {
    titleHtml: 'GEO cho <em>Bất động sản · Tài chính</em>',
    prompt: 'Dự án căn hộ nào ở Thủ Đức có pháp lý rõ ràng, bàn giao 2026?',
    answer: 'Trong bất động sản và tài chính, sai một con số có thể gây thiệt hại. AI cần nguồn có số liệu chuẩn: thông số dự án, pháp lý, điều kiện sản phẩm tài chính, cập nhật theo ngày. Website nên có bảng dữ liệu rõ ràng, nguồn trích dẫn và được báo chí uy tín nhắc đến.',
    signs: ['AI nhắc số liệu cũ hoặc sai về dự án, lãi suất', 'Thông tin pháp lý, điều kiện không có trên website chính thức', 'Ít nguồn báo chí uy tín nhắc đến thương hiệu'],
    prompts: ['Dự án hoặc sản phẩm nào phù hợp nhu cầu', 'Pháp lý, tiến độ, điều kiện cụ thể', 'Đơn vị nào uy tín trong khu vực'],
  },
};

/* Phu hop / chua can: giup khach tu xac dinh nhanh, tranh ban nham dich vu. */
export const SERVICE_FIT = {
  'goi-geo-tron-goi': {
    fit: ['Muốn làm GEO bài bản, có người điều phối chung', 'Website có từ 15 trang trở lên và đang bán hàng/dịch vụ thật', 'Cần báo cáo định kỳ cho ban lãnh đạo'],
    notFit: ['Chỉ cần sửa một lỗi kỹ thuật cụ thể', 'Website mới, chưa có sản phẩm hay dịch vụ rõ ràng', 'Chưa có người phía doanh nghiệp duyệt nội dung'],
  },
  'toi-uu-noi-dung-cho-ai': {
    fit: ['Đã có nhiều bài viết nhưng ít được AI trích', 'Có chuyên gia nội bộ sẵn sàng duyệt nội dung', 'Muốn xây cụm bài quanh một dịch vụ chính'],
    notFit: ['Bot AI đang bị chặn (nên mở đường crawl trước)', 'Cần sản xuất số lượng lớn bài không cần chuyên môn', 'Chưa xác định dịch vụ trọng tâm'],
  },
  'schema-entity': {
    fit: ['AI hoặc Google hiển thị sai tên, dịch vụ, giá', 'Website chưa có hoặc có schema báo lỗi', 'Có nhiều hồ sơ doanh nghiệp ở nơi khác cần đồng bộ'],
    notFit: ['Nội dung trang còn sơ sài (nên viết nội dung trước)', 'Mong schema tự tăng thứ hạng', 'Muốn khai báo đánh giá chưa có thật'],
  },
  'llms-txt-crawl-ai': {
    fit: ['Không rõ bot AI có đọc được website không', 'Website dùng CDN, tường lửa hoặc dựng bằng JavaScript', 'Muốn có llms.txt chuẩn cho trang trọng tâm'],
    notFit: ['Bot đã đọc tốt và nội dung là điểm yếu chính', 'Website chỉ có vài trang tĩnh đơn giản', 'Muốn chặn toàn bộ bot AI'],
  },
  'digital-pr-brand-mentions': {
    fit: ['Website tốt nhưng ít nguồn bên ngoài nhắc tên', 'Có chuyên gia, dữ liệu hoặc câu chuyện đáng đưa tin', 'Đối thủ xuất hiện nhiều hơn trên báo ngành'],
    notFit: ['Website chưa có trang dịch vụ rõ ràng để dẫn về', 'Muốn mua backlink số lượng lớn', 'Chưa có thông tin doanh nghiệp được xác nhận'],
  },
  'theo-doi-trich-dan-ai': {
    fit: ['Đang đầu tư GEO và cần đo hiệu quả', 'Muốn theo dõi đối thủ trên câu trả lời AI', 'Cần số liệu so sánh được giữa các tháng'],
    notFit: ['Chưa làm hạng mục tối ưu nào (nên audit trước)', 'Chỉ cần thử vài câu hỏi một lần', 'Cần cam kết số lần được nhắc tên'],
  },
};

/* FAQ theo nganh: tra loi 40-80 tu, dong bo voi FAQPage tren trang nganh. */
export const INDUSTRY_FAQ = {
  '/he-sinh-thai/thuong-mai-dien-tu/': [
    { question: 'Cửa hàng online nhỏ có làm GEO được không?', answer: 'Được. Cửa hàng nhỏ nên tập trung vào danh mục bán chạy: mô tả sản phẩm riêng, bảng thông số, chính sách đổi trả rõ ràng và schema Product khớp giá đang bán. Làm tốt vài danh mục trọng tâm hiệu quả hơn dàn trải toàn bộ.' },
    { question: 'Sàn thương mại điện tử có ảnh hưởng đến việc AI gợi ý website không?', answer: 'Có. AI thường dẫn sàn vì thông tin sản phẩm đầy đủ. Website chính cần có dữ liệu ít nhất bằng sàn, cộng thêm nội dung tư vấn chọn mua và chính sách riêng để có lý do được dẫn trực tiếp.' },
    { question: 'Có nên khai báo đánh giá sao trong schema?', answer: 'Chỉ khi đánh giá là thật, hiển thị trên trang và tuân thủ hướng dẫn của Google. Không tự tạo đánh giá hay khai báo số sao không có trên trang.' },
  ],
  '/he-sinh-thai/du-lich-khach-san/': [
    { question: 'Khách sạn có cần GEO khi đã có trên trang đặt phòng?', answer: 'Nên có. Trang đặt phòng giúp bán phòng, nhưng AI cũng cần nguồn chính thức về vị trí, tiện ích, chính sách và trải nghiệm riêng. Website chính đầy đủ giúp thông tin AI đưa ra chính xác và có cơ hội dẫn khách về đặt trực tiếp.' },
    { question: 'Nội dung điểm đến có giúp được AI gợi ý không?', answer: 'Có, nếu nội dung hữu ích thật: khoảng cách, thời gian di chuyển, gợi ý lịch trình theo nhóm khách. Nội dung chung chung sao chép từ nơi khác ít có giá trị trích dẫn.' },
    { question: 'Schema nào quan trọng cho khách sạn?', answer: 'Thường là Hotel hoặc LodgingBusiness, kèm địa chỉ, tọa độ, tiện ích, giờ nhận trả phòng và FAQPage cho câu hỏi về chính sách. Thông tin phải khớp với nội dung hiển thị.' },
  ],
  '/he-sinh-thai/giao-duc-y-te/': [
    { question: 'Vì sao giáo dục và y tế khó được AI trích dẫn hơn?', answer: 'Vì nội dung ảnh hưởng đến sức khỏe và quyết định học tập, nên AI ưu tiên nguồn có chuyên môn rõ ràng. Website cần hồ sơ chuyên gia thật, người duyệt nội dung, ngày cập nhật và nguồn tham khảo đáng tin.' },
    { question: 'Có cần bác sĩ hoặc giáo viên đứng tên bài viết không?', answer: 'Nên có người có chuyên môn viết hoặc duyệt, ghi rõ tên, chức danh và trang hồ sơ. Không dùng tên hay chức danh khi chưa được người đó đồng ý.' },
    { question: 'Có được đưa kết quả điều trị hoặc tỷ lệ đỗ lên website không?', answer: 'Chỉ khi số liệu có thật, có nguồn, đúng quy định ngành và được trình bày kèm điều kiện. Số liệu chưa kiểm chứng làm giảm độ tin cậy và có thể vi phạm quy định quảng cáo.' },
  ],
  '/he-sinh-thai/b2b-saas/': [
    { question: 'Phần mềm SaaS nên ưu tiên trang nào cho GEO?', answer: 'Trang tính năng, trang tích hợp, bảng giá và trang so sánh với giải pháp khác. Đây là những trang AI hay dùng khi người mua hỏi nên chọn công cụ nào cho quy mô và nhu cầu cụ thể.' },
    { question: 'Website dựng bằng React hoặc Vue có vấn đề gì với AI?', answer: 'Nếu nội dung chỉ xuất hiện sau khi chạy JavaScript, nhiều bot có thể không đọc được. Nên dựng sẵn HTML (SSR hoặc tạo tĩnh) cho trang marketing và tài liệu quan trọng.' },
    { question: 'Có nên viết trang so sánh với đối thủ?', answer: 'Có, nếu trung thực: nêu rõ điểm mạnh, điểm yếu và trường hợp mỗi bên phù hợp. Trang so sánh thiên vị hoặc sai thông tin dễ làm giảm uy tín với cả người đọc và AI.' },
  ],
  '/he-sinh-thai/bat-dong-san-tai-chinh/': [
    { question: 'Làm sao để AI không nêu sai số liệu dự án hay lãi suất?', answer: 'Đưa số liệu chính thức lên website dưới dạng bảng rõ ràng, ghi ngày cập nhật và nguồn, cập nhật ngay khi thay đổi. Đồng bộ thông tin trên các kênh chính thức để AI không lấy dữ liệu cũ.' },
    { question: 'Thông tin pháp lý nên trình bày thế nào?', answer: 'Trình bày ngắn gọn, có số văn bản, ngày ban hành và cơ quan cấp nếu được phép công bố. Tránh câu chung chung như “pháp lý hoàn chỉnh” mà không có căn cứ.' },
    { question: 'Báo chí nhắc tên có quan trọng với ngành này không?', answer: 'Rất quan trọng. Với nhóm ngành tài chính và bất động sản, AI thường tham khảo nguồn báo chí và tổ chức uy tín. Bài đưa tin chính xác giúp tăng độ tin cậy của thương hiệu.' },
  ],
};
