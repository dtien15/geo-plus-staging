GATE: ERROR — lần gate trước không khởi động được Chrome trong sandbox; không chạy lại gate sau ERROR. Lượt Trang chủ này dùng các kiểm tra trình duyệt độc lập bên dưới, không tuyên bố GATE: PASS.

# Trang chủ GEO PLUS và CTA — 08/12/2026

Loại: website dịch vụ tư vấn GEO cho doanh nghiệp (service / other).

## Hướng thiết kế

Hero chữ lớn đi cùng khung phạm vi kiểm tra do website tự dựng bằng HTML. Khung chỉ mô tả câu hỏi, nền tảng và đầu việc; không có điểm số, biểu đồ hiệu quả hoặc kết quả khách hàng giả. Giữ xanh #0b57d0, trắng, xanh than; font và kiểu nút dùng chung. Giữ khung 1360px và nhịp section 80px / 48px theo yêu cầu dự án.

Giọng văn: mô tả công việc và tài liệu, dùng câu hỏi khách B2B thực sự cần làm rõ. Phân biệt việc thuê đơn vị thực hiện với kết quả xuất hiện trên AI vốn không thể bảo đảm.

## Mạch đọc

1. GEO PLUS làm gì, kiểm tra thông tin nào, liên hệ hoặc xem dịch vụ.
2. Những vấn đề khiến khách khó tìm hiểu doanh nghiệp; giữ tương tác Khám phá / So sánh / Quyết định.
3. Chọn một trong bốn phạm vi dịch vụ; nội dung chi tiết vẫn nằm ở hub và trang con.
4. Phần mới: tài liệu bàn giao, danh sách ưu tiên và hướng dẫn quản lý. Mục này trả lời doanh nghiệp nhận được gì sau khi thuê dịch vụ.
5. Giải pháp theo ngành: giữ hai dòng chạy độc lập và các URL đã chốt.
6. Quy trình phối hợp: ảnh thật và ba bước dọc, thay cho dải ba cột ít phân cấp.
7. Cách kiểm tra thay đổi và giới hạn của việc đo.
8. FAQ lấy chung nguồn với JSON-LD.
9. CTA chốt bước tiếp theo tới Liên hệ hoặc Audit.

Các đoạn giải thích trùng nhau về nguồn AI và hành trình tìm hiểu được gộp lại; không thêm section chỉ để tăng chiều dài. Không đổi route, số dịch vụ, giá hoặc backend form.

## CTA

Lỗi xuất phát từ justify-items:center trong khối cũ: đoạn văn có chiều rộng nội tại nên tự căn giữa khác với H2. Sửa thành grid có cạnh và hàng rõ ràng; tiêu đề/mô tả bên trái, nút hoặc form bên phải. Trên mobile xếp một cột. Form giữ nguyên action, phương thức và trường dữ liệu. CTA này áp dụng chung cho component pxCta, gồm cả Audit trong ảnh phản hồi.

## Ảnh và chuyển động

- Ảnh sổ tay của Jan Kahánek, CC0, qua Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Tabel_day_1_(Unsplash).jpg. Đây là ảnh minh họa cho việc chuẩn bị kế hoạch, không phải văn phòng hay nhân sự của GEO PLUS. Dùng các bản WebP 500/960/1280px qua srcset. Credit đặt một dòng ở footer; nguồn lưu trong src/assets/images/credits.json.
- Không tạo thêm ảnh AI. Giữ ảnh ngành đã có theo yêu cầu trước đó.
- Một lần vào hero và chuyển sắc độ nhẹ của ảnh quy trình; không làm ẩn nội dung. Tôn trọng giảm chuyển động. Hai rail giữ hành vi hover từng dòng riêng theo brief.

## Kiểm tra và giới hạn

Kết quả được cập nhật sau vòng rà cuối. Quy chuẩn một section cao đúng một màn hình của kit không được áp dụng vì yêu cầu giữ nhịp nội dung 80/48. Không coi các hình tài liệu là bằng chứng dự án đã thực hiện.

### Kết quả kiểm tra

- `npm run build` và `npm test`: đạt, 35 trang, 3.185 liên kết nội bộ, 76 ảnh, 89 JSON-LD.
- Copy-lint Trang chủ: 0 FAIL, 1 WARN về 7 số thứ tự (4 FAQ và 3 mục của cấu trúc bàn giao). Giữ vì đây là các danh sách có thứ tự. Ba câu trích dẫn là câu hỏi minh họa của khách, không phải testimonial; không có Review schema.
- Ảnh chụp toàn trang desktop 1440px và mobile 390px cho Trang chủ, Audit; có thêm preview riêng của component CTA để xem chính xác cạnh trái của H2, mô tả, form và liên kết phụ. Preview này chỉ nằm trong dist tạm để rà, được xóa khi build lại, không phát hành.
- Layout checker tại 1440×900, 1024×768, 820×1180, 768×1024, 390×844: overflowX=false ở cả năm kích thước; không phát hiện spill/overlap trong lượt này. Đã xem ảnh hero mobile và desktop, khối bàn giao, quy trình và CTA.
- Các phát hiện khác của layout checker chưa được coi là PASS: edge-left (82), bleed-one-side (5), hero-fold (6), neighbour (21), neighbour-ground (4), screen-height (10), screen-short (29), sparse (2). Cạnh text ở các cột và band ngành tràn viền là bố cục theo brief; các quy tắc ép section đúng một màn hình không áp dụng cho nhịp nội dung 80/48 đã yêu cầu. Đây không phải chứng nhận đạt toàn bộ kit.
- Form tiếp tục dùng chức năng hiện tại; không có backend mới, tracking hay dịch vụ nhận dữ liệu bên ngoài.

### Đường dẫn responsive trên Pages

Bổ sung xử lý srcset trong prepareHtml để mọi kích thước ảnh đều có BASE_PATH. Test mới đã bắt được lỗi URL /assets/images/... nằm ngoài /geo-plus-staging trước khi sửa. Sau sửa, build + test xanh ở cả gốc localhost và BASE_PATH của Pages; kiểm tra từng candidate ảnh tồn tại trong dist.
