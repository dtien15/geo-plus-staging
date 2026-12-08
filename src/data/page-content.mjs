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
    titleHtml: pending('Gói GEO trọn gói <em>90 ngày</em>', 'Gói GEO trọn gói: <em>một kế hoạch, một đầu mối</em>'),
    question: 'Gói GEO trọn gói là gì?',
    answer: "<b>Gói GEO trọn gói</b> là kế hoạch cải thiện website có một đầu mối điều phối. GEO PLUS kiểm tra hiện trạng, chọn trang cần sửa, chuẩn hóa thông tin doanh nghiệp và biên tập nội dung. Bạn nhận tài liệu bàn giao cùng báo cáo định kỳ; công việc, thời gian và trách nhiệm được thống nhất trước.",
    facts: [['Thời gian', pending('Khoảng 90 ngày, chia 3 giai đoạn', 'Chia 3 giai đoạn, chốt trong báo giá')], ['Phù hợp', 'Doanh nghiệp muốn làm GEO bài bản'], ['Đo lường', 'Báo cáo hằng tháng trên 4 nền tảng AI']],
    signs: [
      { icon: 'search', title: 'Khách hỏi AI, bạn không xuất hiện', text: 'Câu hỏi về lĩnh vực của bạn có câu trả lời, nhưng AI chỉ nhắc đối thủ hoặc nguồn trung gian.' },
      { icon: 'layers', title: 'Nhiều việc nhỏ, không ai điều phối', text: 'Kỹ thuật, nội dung và PR do nhiều bên làm rời rạc, khó biết việc nào tạo ra thay đổi.' },
      { icon: 'chart', title: 'Cần một lộ trình có mốc đo', text: 'Ban lãnh đạo cần thấy kế hoạch, người chịu trách nhiệm và chỉ số theo dõi từng tháng.' },
    ],
    steps: [
  {
    "title": "Kiểm tra hiện trạng",
    "text": "Ghi nhận thương hiệu trên bộ câu hỏi đã chọn, rà soát website và thống nhất trang cần ưu tiên.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Sửa nền tảng website",
    "text": "Phối hợp kỹ thuật xử lý cài đặt truy cập và thông tin doanh nghiệp đã thống nhất.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Biên tập nội dung",
    "text": "Viết hoặc sửa trang quan trọng, bổ sung nguồn và gửi người có chuyên môn duyệt.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Đối chiếu và bàn giao",
    "text": "Kiểm tra lại, so sánh dữ liệu với kỳ đầu và bàn giao tài liệu cho đội ngũ.",
    "time": "Thống nhất trong đề xuất"
  }
],
    faqs: [
      { question: 'Gói trọn gói khác gì thuê lẻ từng hạng mục?', answer: 'Gói trọn gói có một người điều phối chung, một bộ câu hỏi đo lường xuyên suốt và thứ tự ưu tiên theo kết quả audit. Thuê lẻ phù hợp khi bạn đã biết chính xác vấn đề cần xử lý và có đội ngũ tự điều phối phần còn lại.' },
      { question: pending('Sau 90 ngày có cam kết AI nhắc tên không?', 'Làm xong gói có cam kết AI nhắc tên không?'), answer: 'Không ai kiểm soát được câu trả lời của AI. Chúng tôi cam kết khối lượng công việc, tài liệu bàn giao và báo cáo đo trung thực trên cùng một bộ câu hỏi để bạn thấy thay đổi thật sự.' },
      { question: 'Doanh nghiệp cần chuẩn bị gì?', answer: 'Một người phụ trách phía doanh nghiệp, quyền truy cập website hoặc người kỹ thuật phối hợp, thông tin sản phẩm/dịch vụ chính xác và lịch duyệt nội dung được thống nhất trước.' },
      { question: 'Chi phí Audit có được tính vào gói không?', answer: pending('Có. Nếu bạn đã làm Audit AI Visibility với chúng tôi và chuyển sang gói trọn gói, chi phí audit được khấu trừ theo chính sách trên trang bảng giá.', 'Kết quả Audit được dùng làm điểm xuất phát nên không phải kiểm tra lại từ đầu. Cách tính chi phí khi chuyển từ Audit sang gói trọn gói được ghi rõ trong báo giá gửi cho bạn.') },
    ],
  },

  'toi-uu-noi-dung-cho-ai': {
    visual: 'content',
    titleHtml: 'Viết lại nội dung để <em>AI lấy làm câu trả lời</em>',
    question: 'Tối ưu nội dung cho AI là gì?',
    answer: "<b>Tối ưu nội dung cho AI</b> là sửa hoặc viết các trang để trả lời rõ câu khách hàng cần biết trước khi mua. GEO PLUS xác định câu hỏi, viết câu trả lời, bổ sung ví dụ và nguồn tham khảo. Người có chuyên môn phía doanh nghiệp duyệt nội dung trước khi xuất bản.",
    facts: [['Đơn vị', 'Nhóm bài và trang dịch vụ theo đề xuất'], ['Trọng tâm', 'Câu trả lời rõ, nguồn tin và người duyệt'], ['Thời gian', pending('Khoảng 3–5 tuần mỗi cụm', BY_QUOTE)]],
    signs: [
      { icon: 'doc', title: 'Bài dài nhưng không được trích', text: 'Nội dung nhiều chữ, ý chính nằm sâu giữa bài nên AI khó lấy ra một đoạn trả lời rõ ràng.' },
      { icon: 'users', title: 'Không rõ ai viết, dựa trên gì', text: 'Thiếu tác giả, ngày cập nhật và nguồn dẫn khiến nội dung kém tin cậy với cả người đọc và AI.' },
      { icon: 'net', title: 'Bài viết rời rạc', text: 'Các bài không liên kết với nhau và với trang dịch vụ, nên website không thể hiện được chiều sâu chủ đề.' },
    ],
    steps: [
  {
    "title": "Chọn câu hỏi và trang",
    "text": "Rà soát bài cũ, trao đổi với người hiểu khách hàng và chọn nội dung cần làm trước.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Duyệt đề cương",
    "text": "Nêu câu trả lời chính, ví dụ cần có và dữ liệu doanh nghiệp cần cung cấp.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Viết và duyệt nội dung",
    "text": "Biên tập bài, đối chiếu nguồn và gửi người có chuyên môn phía doanh nghiệp xác nhận.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Đăng bài và bàn giao",
    "text": "Kết nối bài với trang liên quan, kiểm tra hiển thị và hướng dẫn cập nhật sau này.",
    "time": "Thống nhất trong đề xuất"
  }
],
    faqs: [
      { question: 'Có cần viết bài mới hay sửa bài cũ?', answer: 'Thường kết hợp cả hai. Bài cũ có lượt truy cập nên được viết lại theo kiểu trả lời trực diện; câu hỏi chưa có bài thì viết mới. Danh sách cụ thể được chốt sau khi rà soát nội dung hiện có.' },
      { question: 'Viết câu trả lời ngắn có làm bài thiếu thông tin không?', answer: 'Không. Đoạn ngắn đặt ở đầu mục để trả lời ngay; phần giải thích, ví dụ và dữ liệu vẫn nằm bên dưới. Người đọc vội có câu trả lời, người cần chi tiết vẫn đọc tiếp.' },
      { question: 'Ai chịu trách nhiệm về độ chính xác chuyên môn?', answer: 'Chúng tôi viết và biên tập; người có chuyên môn phía doanh nghiệp duyệt trước khi xuất bản và đứng tên tác giả hoặc người kiểm duyệt khi phù hợp.' },
      { question: 'Có dùng AI để viết không?', answer: 'Có thể dùng AI hỗ trợ dàn ý và rà soát, nhưng nội dung cuối cùng do người viết và người duyệt chuyên môn chịu trách nhiệm, có dữ liệu và trải nghiệm thật của doanh nghiệp.' },
    ],
  },

  'schema-entity': {
    visual: 'schema',
    titleHtml: 'Giúp AI <em>hiểu đúng</em> bạn là ai, làm gì',
    question: 'Schema và Entity là gì trong GEO?',
    answer: "<b>Schema</b> là phần mô tả thông tin theo mẫu để máy đọc; <b>Entity</b> là doanh nghiệp, người hoặc dịch vụ được mô tả. GEO PLUS thống nhất thông tin này, thêm mã vào website và kiểm tra lỗi. Bạn không cần biết lập trình; đội kỹ thuật phối hợp cài đặt và nhận tài liệu bàn giao.",
    facts: [['Đơn vị', 'Toàn bộ hệ thống website'], ['Chuẩn', 'Thông tin theo mẫu schema.org'], ['Thời gian', pending('Khoảng 2–3 tuần', BY_QUOTE)]],
    signs: [
      { icon: 'search', title: 'AI mô tả sai về bạn', text: 'Tên, dịch vụ hoặc giá bị nhắc sai, lẫn với doanh nghiệp trùng tên hoặc thông tin cũ.' },
      { icon: 'code', title: 'Schema thiếu hoặc lỗi', text: 'Website chưa có dữ liệu có cấu trúc, hoặc có nhưng báo lỗi trên công cụ kiểm tra.' },
      { icon: 'net', title: 'Thông tin không nhất quán', text: 'Tên, địa chỉ, số điện thoại khác nhau giữa website, mạng xã hội và danh bạ.' },
    ],
    steps: [
  {
    "title": "Thống nhất thông tin",
    "text": "Xác nhận tên, lĩnh vực, dịch vụ, người phụ trách và các hồ sơ chính thức được sử dụng.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Chọn cách mô tả",
    "text": "Xác định trang nào mô tả doanh nghiệp, dịch vụ hoặc chuyên gia để cài mã phù hợp.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Cài đặt và kiểm tra",
    "text": "Đội kỹ thuật thêm mã mô tả cho máy đọc, đối chiếu với trang và kiểm tra lỗi.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Bàn giao hướng dẫn",
    "text": "Ghi rõ nơi đã cài, kết quả kiểm tra và cách cập nhật khi thông tin thay đổi.",
    "time": "Thống nhất trong đề xuất"
  }
],
    faqs: [
      { question: 'Schema có giúp lên thứ hạng ngay không?', answer: 'Mã mô tả thông tin không bảo đảm tăng thứ hạng hoặc được AI dẫn nguồn. Mục đích là trình bày thông tin nhất quán để máy có thể đọc. Bạn nhận phần đã cài và kết quả kiểm tra, còn sự xuất hiện trên nền tảng cần được theo dõi riêng.' },
      { question: 'Website dùng WordPress có làm được không?', answer: 'Được. Có thể dùng plugin kết hợp JSON-LD tùy chỉnh. Chúng tôi kiểm tra để tránh plugin sinh dữ liệu trùng hoặc mâu thuẫn.' },
      { question: 'sameAs là gì, có cần không?', answer: 'sameAs là danh sách hồ sơ chính thức của doanh nghiệp ở nơi khác (LinkedIn, Facebook, danh bạ…). Nó giúp nối các nguồn về cùng một thực thể. Chỉ khai báo hồ sơ thật, đang hoạt động.' },
      { question: 'Có dùng đánh giá sao (Review) không?', answer: 'Chỉ khi doanh nghiệp có đánh giá thật, hiển thị trên trang và tuân thủ hướng dẫn của Google. Chúng tôi không khai báo đánh giá không tồn tại.' },
    ],
  },

  'llms-txt-crawl-ai': {
    visual: 'crawl',
    titleHtml: 'Để AI <em>vào đọc được</em> website của bạn',
    question: 'llms.txt và crawl AI là gì?',
    answer: "<b>Crawl</b> là việc công cụ tự động truy cập và đọc trang. GEO PLUS kiểm tra cài đặt đang cản truy cập, nội dung đọc được và quyền doanh nghiệp cho phép. Tệp <b>llms.txt</b> là bản tóm tắt tùy chọn về website; có tệp này không bảo đảm AI sử dụng hoặc dẫn nguồn.",
    facts: [['Đơn vị', 'Một website'], ['Gồm', 'Quyền truy cập, nội dung và cấu hình website'], ['Thời gian', pending('Khoảng 1–2 tuần', BY_QUOTE)]],
    signs: [
      { icon: 'bot', title: 'Bot AI bị chặn mà không biết', text: 'Cài đặt truy cập có thể chặn bot cần dùng. Cần phân biệt bot tìm kiếm với bot thu thập dữ liệu huấn luyện.' },
      { icon: 'code', title: 'Nội dung chỉ hiện khi chạy JS', text: 'Trang dựng bằng JavaScript nặng, bot đọc HTML ban đầu chỉ thấy khung trống.' },
      { icon: 'doc', title: 'Chưa có bản đồ cho AI', text: 'Website chưa có llms.txt hoặc sitemap lỗi thời, AI không biết trang nào là trọng tâm.' },
    ],
    steps: [
  {
    "title": "Kiểm tra truy cập",
    "text": "Đối chiếu hướng dẫn robots.txt, phản hồi website và nhật ký truy cập khi có quyền xem.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Chốt quyền cho phép",
    "text": "Giải thích công cụ nào dùng cho tìm kiếm, công cụ nào phục vụ huấn luyện để doanh nghiệp quyết định.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Điều chỉnh cấu hình",
    "text": "Phối hợp kỹ thuật sửa phần chặn nhầm và bổ sung tệp hướng dẫn thuộc phạm vi.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Kiểm tra lại và bàn giao",
    "text": "Ghi nhận nội dung truy cập được, giới hạn còn tồn tại và cách đội ngũ tự kiểm tra lại.",
    "time": "Thống nhất trong đề xuất"
  }
],
    faqs: [
      { question: 'llms.txt có bắt buộc không?', answer: 'Không bắt buộc và chưa phải tiêu chuẩn được mọi nền tảng cam kết sử dụng. GEO PLUS chỉ đề xuất tệp này khi phù hợp. Nội dung rõ ràng và khả năng truy cập vẫn cần được kiểm tra riêng.' },
      { question: 'Cho bot AI đọc có bị lấy nội dung không?', answer: 'Bạn có thể chọn: cho bot tìm kiếm (để được trích dẫn) và chặn bot huấn luyện nếu muốn. Chúng tôi giải thích từng bot và để doanh nghiệp quyết định.' },
      { question: 'Website trên Cloudflare có cần chỉnh gì?', answer: 'Thường cần kiểm tra chế độ chặn bot và rule tường lửa, vì cài đặt mặc định có thể chặn một số bot AI hợp lệ.' },
      { question: 'Làm sao biết bot đã đọc được?', answer: 'Dựa vào log máy chủ (user-agent và mã phản hồi), công cụ kiểm tra của từng nền tảng khi có, và thử truy vấn trên AI sau khi nội dung được cập nhật.' },
    ],
  },

  'digital-pr-brand-mentions': {
    visual: 'pr',
    titleHtml: 'Để báo chí, đối tác <em>nhắc tên bạn</em>',
    question: 'Digital PR và brand mentions trong GEO là gì?',
    answer: "<b>Digital PR</b> là giới thiệu nội dung có giá trị tới báo chí và nguồn chuyên môn; <b>brand mention</b> là một lần thương hiệu được nhắc tên. GEO PLUS chuẩn bị chủ đề, dữ liệu được phép công bố và kế hoạch tiếp cận. Việc đăng bài và lựa chọn nguồn của AI do bên thứ ba quyết định.",
    facts: [['Đơn vị', 'Một chiến dịch'], ['Kênh', 'Báo ngành, danh bạ, chuyên gia'], ['Thời gian', pending('Khoảng 6–10 tuần', BY_QUOTE)]],
    signs: [
      { icon: 'net', title: 'Chỉ website tự nói về mình', text: 'Ngoài website và mạng xã hội, gần như không có nguồn độc lập nào nhắc đến thương hiệu.' },
      { icon: 'users', title: 'Đối thủ lên báo nhiều hơn', text: 'Khi hỏi AI, các đối thủ được dẫn từ bài báo, bảng xếp hạng, còn bạn thì không.' },
      { icon: 'tag', title: 'Thông tin trên danh bạ lệch nhau', text: 'Tên, địa chỉ, mô tả dịch vụ khác nhau giữa các nơi làm AI khó xác nhận.' },
    ],
    steps: [
  {
    "title": "Chọn nguồn phù hợp",
    "text": "Tìm báo ngành, tổ chức và kênh chuyên môn có liên quan đến khách hàng mục tiêu.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Chuẩn bị nội dung",
    "text": "Phỏng vấn chuyên gia và xác nhận câu chuyện, dữ liệu được phép công bố.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Giới thiệu tới nguồn",
    "text": "Gửi nội dung tới bên phù hợp; việc chấp nhận và lịch đăng do nơi tiếp nhận quyết định.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Ghi nhận kết quả",
    "text": "Bàn giao danh sách nơi đã tiếp cận, bài đã đăng và thông tin cần theo dõi tiếp.",
    "time": "Thống nhất trong đề xuất"
  }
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
    answer: "<b>Theo dõi trích dẫn AI</b> là kiểm tra định kỳ xem công cụ AI có nhắc doanh nghiệp, dẫn website và mô tả đúng thông tin không. GEO PLUS dùng cùng bộ câu hỏi giữa các kỳ, lưu câu trả lời và nguồn dẫn. Bạn nhận báo cáo so sánh để chọn việc cần điều chỉnh.",
    facts: [['Chu kỳ', 'Hằng tháng'], ['Bộ câu hỏi', 'Một bộ từ 50 câu; số câu chốt trước khi đo'], ['Nền tảng', 'ChatGPT, AI Overviews, Perplexity, Gemini']],
    signs: [
      { icon: 'chart', title: 'Làm GEO mà không đo được', text: 'Đã đầu tư nội dung và kỹ thuật nhưng không biết AI có nhắc bạn nhiều hơn hay không.' },
      { icon: 'search', title: 'Mỗi lần hỏi một kiểu', text: 'Đội ngũ thử hỏi AI ngẫu nhiên, kết quả lúc có lúc không nên không thể so sánh.' },
      { icon: 'users', title: 'Không biết đối thủ đang ở đâu', text: 'Không rõ thương hiệu nào đang chiếm câu trả lời trong lĩnh vực của bạn.' },
    ],
    steps: [
  {
    "title": "Thống nhất cách đo",
    "text": "Chọn bộ câu hỏi, nền tảng, số lượt kiểm tra và lịch báo cáo trong đề xuất.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Ghi nhận kỳ đầu",
    "text": "Lưu câu trả lời, tên thương hiệu, đường dẫn và thông tin đúng hoặc cần đính chính.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "So sánh theo kỳ",
    "text": "Lặp lại theo cách đo đã chốt; ghi rõ thay đổi nền tảng hoặc điều kiện có thể ảnh hưởng.",
    "time": "Thống nhất trong đề xuất"
  },
  {
    "title": "Đề xuất bước tiếp",
    "text": "Nêu nội dung cần cập nhật và dữ liệu cần kiểm tra thêm, không kết luận chỉ từ một lần hỏi.",
    "time": "Thống nhất trong đề xuất"
  }
],
    faqs: [
      { question: 'Share of Voice tính thế nào?', answer: 'Trong báo cáo này, tỷ lệ được nhắc tên bằng số lượt trả lời có tên thương hiệu chia cho tổng lượt kiểm tra. Ví dụ minh họa: có tên ở 6 trong 20 lượt thì tỷ lệ là 30%. Cần ghi nền tảng, bộ câu hỏi và cách đếm để so sánh các kỳ.' },
      { question: 'Vì sao phải chạy mỗi câu nhiều lần?', answer: 'Câu trả lời AI thay đổi theo thời điểm và ngữ cảnh. Chạy nhiều lần giúp số liệu ổn định hơn so với một lần thử.' },
      { question: 'Có dùng công cụ tự động không?', answer: 'Có thể kết hợp công cụ theo dõi và kiểm tra thủ công. Phương pháp và giới hạn của từng cách được ghi rõ trong báo cáo.' },
      { question: 'Tôi có được giữ dữ liệu không?', answer: 'Có. Bộ câu hỏi, dữ liệu thô và báo cáo thuộc về doanh nghiệp, bạn có thể tiếp tục tự đo sau khi kết thúc hợp đồng.' },
    ],
  },
};

export const INDUSTRY_CONTENT = {
  '/giai-phap-theo-nganh/thuong-mai-dien-tu/': {
    titleHtml: 'GEO cho <em>Thương mại điện tử</em>',
    prompt: 'Nên mua máy lọc không khí nào cho phòng 30m²?',
    answer: 'Với website bán hàng, GEO tập trung làm rõ sản phẩm phù hợp với ai, thông số, giá và điều kiện mua. GEO PLUS đối chiếu thông tin giữa trang sản phẩm, danh mục và nguồn liên quan, bổ sung nội dung tư vấn chọn mua. Mục tiêu là có thông tin nhất quán để khách hàng so sánh.',
    signs: ['Mô tả sản phẩm copy từ nhà sản xuất, trùng nhiều nơi', 'Trang danh mục chỉ có lưới sản phẩm, không có nội dung tư vấn', 'Giá và tình trạng hàng trong schema không khớp trang'],
    prompts: ['So sánh hai dòng sản phẩm cùng tầm giá', 'Sản phẩm nào phù hợp nhu cầu cụ thể', 'Cửa hàng nào bán chính hãng, bảo hành tốt'],
  },
  '/giai-phap-theo-nganh/du-lich-khach-san/': {
    titleHtml: 'GEO cho <em>Du lịch – Khách sạn</em>',
    prompt: 'Gợi ý khách sạn gần biển ở Đà Nẵng cho gia đình có trẻ nhỏ',
    answer: 'Khách tìm khách sạn hoặc tour thường hỏi về vị trí, tiện ích, lịch trình và điều kiện đặt dịch vụ. GEO PLUS giúp website chính trả lời rõ các câu hỏi này, đối chiếu thông tin với kênh liên quan và ghi nhận cách AI mô tả. Không bảo đảm lượt đặt phòng hay vị trí giới thiệu.',
    signs: ['AI dẫn thông tin từ trang đặt phòng thay vì website chính', 'Thiếu nội dung về điểm đến, khoảng cách, tiện ích cụ thể', 'Giá, chính sách hủy không rõ ràng trên website'],
    prompts: ['Khách sạn phù hợp gia đình, cặp đôi, công tác', 'Lịch trình 3 ngày kèm nơi ở gợi ý', 'Nơi nào gần điểm tham quan, có hồ bơi'],
  },
  '/giai-phap-theo-nganh/giao-duc-y-te/': {
    titleHtml: 'GEO cho <em>Giáo dục · Y tế</em>',
    prompt: 'Trung tâm nào dạy IELTS uy tín cho người mất gốc ở TP.HCM?',
    answer: 'Với giáo dục và y tế, trước hết cần xác nhận thông tin cơ sở, người có chuyên môn và nguồn tham khảo. GEO PLUS hỗ trợ tổ chức nội dung, ghi người duyệt và ngày cập nhật. Nội dung đào tạo và sức khỏe cần được người có thẩm quyền của đơn vị kiểm tra trước khi công bố.',
    signs: ['Bài viết không ghi người viết, người duyệt chuyên môn', 'Thiếu thông tin giấy phép, chứng nhận, đội ngũ', 'Nội dung chung chung, không trả lời câu hỏi cụ thể của học viên, bệnh nhân'],
    prompts: ['Cơ sở nào uy tín cho nhu cầu cụ thể', 'Chi phí và quy trình như thế nào', 'Đội ngũ chuyên môn là ai'],
  },
  '/giai-phap-theo-nganh/b2b-saas/': {
    titleHtml: 'GEO cho <em>B2B và phần mềm SaaS</em>',
    prompt: 'Phần mềm CRM nào phù hợp doanh nghiệp 50 nhân sự, có tích hợp Zalo?',
    answer: 'Khách B2B cần hiểu nhà cung cấp phục vụ ai, có năng lực gì và điều kiện hợp tác thế nào. GEO PLUS làm rõ thông tin này trên website. Với doanh nghiệp phần mềm SaaS, có thể bổ sung tính năng, kết nối hệ thống và tài liệu sử dụng để người mua dễ so sánh.',
    signs: ['Thông tin năng lực hoặc tài liệu sản phẩm khó tìm, cần đăng nhập mới xem được', 'Không có trang so sánh hoặc trang cho từng nhóm khách hàng', 'Thiếu cách nhận báo giá hoặc điều kiện hợp tác để khách hàng đánh giá'],
    prompts: ['Công cụ nào phù hợp quy mô và ngành của tôi', 'So sánh tính năng giữa các nhà cung cấp', 'Có tích hợp với hệ thống đang dùng không'],
  },
  '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/': {
    titleHtml: 'GEO cho <em>Bất động sản · Tài chính</em>',
    prompt: 'Dự án căn hộ nào ở Thủ Đức có pháp lý rõ ràng, bàn giao 2026?',
    answer: 'Với bất động sản và tài chính, website cần nêu nguồn số liệu, ngày cập nhật và điều kiện áp dụng. GEO PLUS hỗ trợ sắp xếp thông tin và đối chiếu cách AI mô tả với nguồn chính thức. Đơn vị phụ trách xác nhận chuyên môn; việc biên tập không bảo đảm AI luôn đưa thông tin đúng.',
    signs: ['AI nhắc số liệu cũ hoặc sai về dự án, lãi suất', 'Thông tin pháp lý, điều kiện không có trên website chính thức', 'Ít nguồn báo chí uy tín nhắc đến thương hiệu'],
    prompts: ['Dự án hoặc sản phẩm nào phù hợp nhu cầu', 'Pháp lý, tiến độ, điều kiện cụ thể', 'Đơn vị nào uy tín trong khu vực'],
  },
};

/* Phu hop / chua can: giup khach tu xac dinh nhanh, tranh ban nham dich vu. */
export const SERVICE_FIT = {
  'goi-geo-tron-goi': {
    fit: ['Muốn làm GEO bài bản, có người điều phối chung', 'Có nhiều trang sản phẩm, dịch vụ cần xử lý trong cùng một kế hoạch', 'Cần báo cáo định kỳ cho ban lãnh đạo'],
    notFit: ['Chỉ cần sửa một lỗi kỹ thuật cụ thể', 'Chưa xác định rõ sản phẩm, dịch vụ hoặc khách hàng cần phục vụ', 'Chưa có người phía doanh nghiệp duyệt nội dung'],
  },
  'toi-uu-noi-dung-cho-ai': {
    fit: ['Đã có nhiều bài viết nhưng ít được AI trích', 'Có chuyên gia nội bộ sẵn sàng duyệt nội dung', 'Muốn xây cụm bài quanh một dịch vụ chính'],
    notFit: ['Bot AI đang bị chặn (nên mở đường crawl trước)', 'Chỉ cần đăng nhiều bài nhưng chưa có người xác nhận thông tin', 'Chưa xác định dịch vụ trọng tâm'],
  },
  'schema-entity': {
    fit: ['AI hoặc Google hiển thị sai tên, dịch vụ, giá', 'Website chưa có hoặc có schema báo lỗi', 'Có nhiều hồ sơ doanh nghiệp ở nơi khác cần đồng bộ'],
    notFit: ['Chưa có thông tin chính xác để mô tả doanh nghiệp và dịch vụ', 'Mong schema tự tăng thứ hạng', 'Muốn khai báo đánh giá chưa có thật'],
  },
  'llms-txt-crawl-ai': {
    fit: ['Không rõ bot AI có đọc được website không', 'Website dùng CDN, tường lửa hoặc dựng bằng JavaScript', 'Muốn có llms.txt chuẩn cho trang trọng tâm'],
    notFit: ['Bot đã đọc tốt và nội dung là điểm yếu chính', 'Chỉ muốn thêm tệp llms.txt mà chưa có nhu cầu kiểm tra website', 'Muốn chặn toàn bộ bot AI'],
  },
  'digital-pr-brand-mentions': {
    fit: ['Website tốt nhưng ít nguồn bên ngoài nhắc tên', 'Có chuyên gia, dữ liệu hoặc câu chuyện đáng đưa tin', 'Đối thủ xuất hiện nhiều hơn trên báo ngành'],
    notFit: ['Website chưa có trang dịch vụ rõ ràng để dẫn về', 'Muốn mua backlink số lượng lớn', 'Chưa có thông tin doanh nghiệp được xác nhận'],
  },
  'theo-doi-trich-dan-ai': {
    fit: ['Đang đầu tư GEO và cần đo hiệu quả', 'Muốn theo dõi đối thủ trên câu trả lời AI', 'Cần số liệu so sánh được giữa các tháng'],
    notFit: ['Chỉ cần một lần kiểm tra hiện trạng, chưa cần báo cáo định kỳ', 'Chỉ cần thử vài câu hỏi một lần', 'Cần cam kết số lần được nhắc tên'],
  },
};

/* FAQ theo nganh: tra loi 40-80 tu, dong bo voi FAQPage tren trang nganh. */
export const INDUSTRY_FAQ = {
  '/giai-phap-theo-nganh/thuong-mai-dien-tu/': [
    { question: 'Cửa hàng online nhỏ có làm GEO được không?', answer: 'Được. Cửa hàng nhỏ nên tập trung vào danh mục bán chạy: mô tả sản phẩm riêng, bảng thông số, chính sách đổi trả rõ ràng và schema Product khớp giá đang bán. Làm tốt vài danh mục trọng tâm hiệu quả hơn dàn trải toàn bộ.' },
    { question: 'Sàn thương mại điện tử có ảnh hưởng đến việc AI gợi ý website không?', answer: 'Có. Trang bán hàng trung gian có thể là một nguồn thông tin. Website chính nên công bố mô tả, giá và chính sách chính xác của doanh nghiệp, bổ sung nội dung tư vấn riêng; không cần sao chép toàn bộ thông tin của sàn.' },
    { question: 'Có nên khai báo đánh giá sao trong schema?', answer: 'Chỉ khi đánh giá là thật, hiển thị trên trang và tuân thủ hướng dẫn của Google. Không tự tạo đánh giá hay khai báo số sao không có trên trang.' },
  ],
  '/giai-phap-theo-nganh/du-lich-khach-san/': [
    { question: 'Khách sạn có cần GEO khi đã có trên trang đặt phòng?', answer: 'Nên có. Trang đặt phòng giúp bán phòng, nhưng AI cũng cần nguồn chính thức về vị trí, tiện ích, chính sách và trải nghiệm riêng. Website chính đầy đủ giúp thông tin AI đưa ra chính xác và có cơ hội dẫn khách về đặt trực tiếp.' },
    { question: 'Nội dung điểm đến có giúp được AI gợi ý không?', answer: 'Có, nếu nội dung hữu ích thật: khoảng cách, thời gian di chuyển, gợi ý lịch trình theo nhóm khách. Nội dung chung chung sao chép từ nơi khác ít có giá trị trích dẫn.' },
    { question: 'Schema nào quan trọng cho khách sạn?', answer: 'Thường là Hotel hoặc LodgingBusiness, kèm địa chỉ, tọa độ, tiện ích, giờ nhận trả phòng và FAQPage cho câu hỏi về chính sách. Thông tin phải khớp với nội dung hiển thị.' },
  ],
  '/giai-phap-theo-nganh/giao-duc-y-te/': [
    { question: 'Vì sao giáo dục và y tế khó được AI trích dẫn hơn?', answer: 'Vì người đọc cần kiểm chứng thông tin ảnh hưởng đến sức khỏe và học tập. Website cần hồ sơ chuyên gia thật, người duyệt nội dung, ngày cập nhật và nguồn tham khảo đáng tin.' },
    { question: 'Có cần bác sĩ hoặc giáo viên đứng tên bài viết không?', answer: 'Nên có người có chuyên môn viết hoặc duyệt, ghi rõ tên, chức danh và trang hồ sơ. Không dùng tên hay chức danh khi chưa được người đó đồng ý.' },
    { question: 'Có được đưa kết quả điều trị hoặc tỷ lệ đỗ lên website không?', answer: 'Chỉ khi số liệu có thật, có nguồn, đúng quy định ngành và được trình bày kèm điều kiện. Số liệu chưa kiểm chứng làm giảm độ tin cậy và có thể vi phạm quy định quảng cáo.' },
  ],
  '/giai-phap-theo-nganh/b2b-saas/': [
    { question: 'Phần mềm SaaS nên ưu tiên trang nào cho GEO?', answer: 'Trang tính năng, trang tích hợp, bảng giá và trang so sánh với giải pháp khác. Đây là những trang AI hay dùng khi người mua hỏi nên chọn công cụ nào cho quy mô và nhu cầu cụ thể.' },
    { question: 'Website dựng bằng React hoặc Vue có vấn đề gì với AI?', answer: 'Nếu nội dung chỉ xuất hiện sau khi chạy JavaScript, nhiều bot có thể không đọc được. Nên dựng sẵn HTML (SSR hoặc tạo tĩnh) cho trang marketing và tài liệu quan trọng.' },
    { question: 'Có nên viết trang so sánh với đối thủ?', answer: 'Có, nếu trung thực: nêu rõ điểm mạnh, điểm yếu và trường hợp mỗi bên phù hợp. Trang so sánh thiên vị hoặc sai thông tin dễ làm giảm uy tín với cả người đọc và AI.' },
  ],
  '/giai-phap-theo-nganh/bat-dong-san-tai-chinh/': [
    { question: 'Làm sao để AI không nêu sai số liệu dự án hay lãi suất?', answer: 'Đưa số liệu chính thức lên website với nguồn, ngày cập nhật và điều kiện áp dụng. Đối chiếu các kênh chính thức khi có thay đổi. Những việc này hỗ trợ kiểm chứng, nhưng không thể bảo đảm AI không dùng nguồn cũ hoặc diễn giải sai; cần tiếp tục theo dõi.' },
    { question: 'Thông tin pháp lý nên trình bày thế nào?', answer: 'Trình bày ngắn gọn, có số văn bản, ngày ban hành và cơ quan cấp nếu được phép công bố. Tránh câu chung chung như “pháp lý hoàn chỉnh” mà không có căn cứ.' },
    { question: 'Báo chí nhắc tên có quan trọng với ngành này không?', answer: 'Báo chí và tổ chức chuyên môn có thể cung cấp nguồn đối chiếu độc lập. Cần ưu tiên nội dung chính xác, phù hợp lĩnh vực và được phép công bố. Việc có bài báo không bảo đảm được AI nhắc tên hoặc thay thế thông tin chính thức của doanh nghiệp.' },
  ],
};

// Consolidated technical pillar; legacy URLs redirect to this service.
SERVICE_CONTENT['schema-entity'] = {
  "visual": "schema",
  "titleHtml": "Tối ưu kỹ thuật GEO <em>cho website doanh nghiệp</em>",
  "question": "Tối ưu kỹ thuật GEO gồm những gì?",
  "answer": "Tối ưu kỹ thuật GEO gồm kiểm tra quyền truy cập của bot, nội dung HTML, thông tin doanh nghiệp và dữ liệu có cấu trúc. GEO PLUS phối hợp đội kỹ thuật xử lý lỗi theo danh sách trang ưu tiên, kiểm tra sau chỉnh sửa và bàn giao hướng dẫn. Schema và llms.txt không bảo đảm website được AI trích dẫn.",
  "facts": [
    [
      "Phạm vi",
      "Truy cập, HTML, schema và thông tin doanh nghiệp"
    ],
    [
      "Phối hợp",
      "Đầu mối quản trị website của bạn"
    ],
    [
      "Bàn giao",
      "Cấu hình, kết quả kiểm tra và hướng dẫn"
    ]
  ],
  "signs": [
    {
      "icon": "search",
      "title": "AI mô tả sai về bạn",
      "text": "Tên, dịch vụ hoặc giá bị nhắc sai, lẫn với doanh nghiệp trùng tên hoặc thông tin cũ."
    },
    {
      "icon": "bot",
      "title": "Bot AI bị chặn mà không biết",
      "text": "Cài đặt truy cập có thể chặn bot cần dùng. Cần phân biệt bot tìm kiếm với bot thu thập dữ liệu huấn luyện."
    },
    {
      "icon": "code",
      "title": "Schema thiếu hoặc lỗi",
      "text": "Website chưa có dữ liệu có cấu trúc, hoặc có nhưng báo lỗi trên công cụ kiểm tra."
    }
  ],
  "steps": [
    {
      "title": "Kiểm tra nền tảng",
      "text": "Đối chiếu HTML, robots.txt, quyền truy cập và schema trên các trang được chọn.",
      "time": "Chốt trong đề xuất"
    },
    {
      "title": "Thống nhất cách xử lý",
      "text": "Xác nhận dữ liệu doanh nghiệp, quyền bot và phạm vi cấu hình được phép thay đổi.",
      "time": "Chốt trong đề xuất"
    },
    {
      "title": "Triển khai và đối chiếu",
      "text": "Sửa cấu hình chặn nhầm, cài schema khớp nội dung hiển thị và kiểm tra lại.",
      "time": "Chốt trong đề xuất"
    },
    {
      "title": "Bàn giao và hướng dẫn",
      "text": "Ghi lại trang đã xử lý, kết quả kiểm tra và cách cập nhật; bổ sung llms.txt nếu phù hợp.",
      "time": "Chốt trong đề xuất"
    }
  ],
  "faqs": [
    {
      "question": "Dịch vụ đã bao gồm Schema, Entity và llms.txt chưa?",
      "answer": "Đây là các hạng mục trong cùng dịch vụ kỹ thuật GEO. GEO PLUS kiểm tra hiện trạng trước, sau đó ghi rõ phần nào cần làm trong đề xuất. Không phải website nào cũng cần bổ sung mọi hạng mục; llms.txt chỉ được thực hiện khi phù hợp với phạm vi và không được xem là cam kết xuất hiện trên AI."
    },
    {
      "question": "Có cần cho phép tất cả bot AI truy cập không?",
      "answer": "Không. Doanh nghiệp quyết định quyền truy cập dựa trên mục đích của từng bot, chính sách dữ liệu và yêu cầu kinh doanh. GEO PLUS phân biệt bot phục vụ tìm kiếm và bot thu thập cho huấn luyện, rồi phối hợp đội kỹ thuật cấu hình phần đã được cho phép; không tự mở quyền ngoài phạm vi thống nhất."
    },
    {
      "question": "Schema có bảo đảm được AI nhắc tên không?",
      "answer": "Không. Dữ liệu có cấu trúc giúp trình bày thông tin theo mẫu để máy đọc, nhưng không quyết định nền tảng AI sẽ chọn nguồn nào. Phần bàn giao gồm mã đã cài, nội dung đối chiếu và kết quả kiểm tra. Việc thương hiệu xuất hiện cần được theo dõi riêng trên bộ câu hỏi và thời điểm cụ thể."
    },
    {
      "question": "Đội kỹ thuật của doanh nghiệp cần phối hợp ra sao?",
      "answer": "Bạn cần một đầu mối có quyền quản trị website hoặc hỗ trợ triển khai cấu hình đã duyệt. GEO PLUS có thể cung cấp hướng dẫn để đội nội bộ thực hiện, hoặc trực tiếp xử lý phần được cấp quyền. Trách nhiệm, cách kiểm tra và khôi phục cấu hình được ghi trong đề xuất trước khi triển khai."
    }
  ]
};
SERVICE_FIT['schema-entity'] = {"fit": ["Website cần xử lý quyền bot, HTML hoặc schema", "Có đầu mối quản trị phối hợp và duyệt cấu hình", "Muốn có tài liệu kiểm tra và bàn giao rõ ràng"], "notFit": ["Chưa xác định được vấn đề — nên Audit trước", "Chỉ cần viết bài — xem dịch vụ nội dung"]};
SERVICE_CONTENT['goi-geo-tron-goi'].faqs.push({question:'Digital PR và theo dõi AI có nằm trong gói không?',answer:'Có thể nằm trong gói khi phù hợp với mục tiêu và nguồn lực của dự án. Đề xuất ghi rõ việc chuẩn bị nội dung, tiếp cận nguồn bên ngoài, bộ câu hỏi theo dõi và lịch báo cáo. Phí bên thứ ba hoặc xuất bản được trao đổi riêng; không mặc định mọi hạng mục đều nằm trong cùng một mức phí.'});
