# Trang chủ: ảnh thực tế và nội dung ngắn hơn

GATE: ERROR — lần chạy trước không khởi động được Chrome trong sandbox; không chạy lại gate và không coi thay đổi này là đạt toàn bộ gate của skill.

## Thay đổi

- Hero dùng ảnh chụp công việc phân tích dữ liệu, thay khung báo cáo dựng bằng chữ.
- Phần chính giảm từ khoảng 1.426 xuống 710 từ; giữ nội dung dịch vụ, FAQ và đường đi tiếp.
- Chín ảnh chụp thực tế: ba ảnh công việc và sáu ảnh ngành. Nguồn, tác giả và giấy phép nằm trong `src/assets/images/home-photo-sources.json`; ghi công tại footer.
- Ảnh là minh họa, không được mô tả là nhân sự, văn phòng hoặc kết quả khách hàng GEO PLUS.
- Trình tự: nhu cầu → chọn dịch vụ → tài liệu bàn giao → ngành nghề → Audit → FAQ → tư vấn.
- Giữ URL, bốn dịch vụ, schema, form và trạng thái noindex của staging.

## Kiểm tra

- Build và test với BASE_PATH của Pages: 35 trang, 3.180 liên kết nội bộ, 78 ảnh và 89 schema hợp lệ.
- Headless layout tại 1440, 1024, 820, 768 và 390px: không tràn ngang. Đã xem ảnh chụp toàn trang desktop 1440px và mobile 390px.
- Copy lint: không có FAIL; một cảnh báo về các mục đánh số.
- Bộ kiểm tra bố cục còn báo về mép cột, rail tràn viền có chủ đích, section không đúng một màn hình và hero mobile dài hơn màn hình. Giữ section theo nội dung và nhịp khoảng cách 80/48px theo yêu cầu người dùng; không thêm khoảng trống để đạt số màn hình cố định. Đây không phải báo cáo toàn bộ skill PASS.
