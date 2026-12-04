# Website Dịch vụ GEO (GEO PLUS)

Website tĩnh chuẩn **GEO (Generative Engine Optimization)** được xây dựng với giao diện **nền trắng chữ xanh**, kiến trúc **Silo 6 nhóm** tối đa 3 cấp, tích hợp sẵn `Header`, `Footer`, `Menu 6 nhóm`, `Breadcrumb dùng chung`, dữ liệu có cấu trúc JSON-LD (`Organization`, `WebSite`, `ProfessionalService`, `CollectionPage`, `Service`, `BreadcrumbList`, `FAQPage`), cùng `robots.txt`, `llms.txt` và `sitemap.xml`.

## Cấu trúc thư mục

- `src/data/site.mjs`: Nguồn dữ liệu tập trung cho 6 nhóm Silo, 7 dịch vụ GEO, cặp trang dịch vụ – bảng giá và trang hỗ trợ.
- `src/components/layout.mjs`: Layout dùng chung (`renderHeader`, `renderFooter`, `renderBreadcrumb`, JSON-LD helpers).
- `src/pages/home.mjs`: Trang chủ (`/`) tập trung thương hiệu GEO PLUS, góc nhìn và giá trị; dẫn vào Dịch vụ GEO & Audit AI Visibility.
- `src/pages/services-hub.mjs`: Trang Hub `/dich-vu-geo/` đặt lối vào nổi bật cho trang Audit (`#audit-ai-visibility`) cùng danh sách 7 dịch vụ GEO.
- `src/pages/audit-service.mjs`: Trang đích `/dich-vu-geo/audit-ai-visibility/` cho luồng bấm từ Trang chủ → Dịch vụ GEO → Audit.
- `src/pages/silo-shells.mjs`: Các trang hub/con của 5 silo còn lại và trang hỗ trợ (`/ve-chung-toi/`, `/lien-he/`, `/chinh-sach/`).
- `src/assets/styles.css` & `src/assets/main.js`: Giao diện nền trắng chữ xanh, responsive, không phụ thuộc framework ngoài.
- `scripts/build.mjs`: Build toàn bộ HTML tĩnh + `robots.txt` + `llms.txt` + `sitemap.xml` vào `dist/`.
- `scripts/server.mjs`: Server preview tĩnh hỗ trợ URL chuẩn dấu gạch chéo cuối (`/`).
- `scripts/verify.mjs`: Kiểm tra tự động toàn bộ trang HTML, liên kết nội bộ và JSON-LD.

## Lệnh sử dụng

```bash
npm run build   # Sinh toàn bộ website tĩnh vào thư mục dist/
npm test        # Kiểm tra cấu trúc trang, liên kết nội bộ và JSON-LD
npm run preview # Chạy server xem trước tại http://127.0.0.1:4173/
```

## Phạm vi bản chạy nội bộ

Chỉ xuất 4 trang: `/`, `/dich-vu-geo/`, `/dich-vu-geo/audit-ai-visibility/`, `/lien-he/`.
Luồng nghiệm thu: Trang chủ → Dịch vụ GEO → Audit AI Visibility → Nhận tư vấn / báo giá → Gửi yêu cầu tư vấn.
Header, footer và breadcrumb dùng chung. Menu giữ đủ 6 nhóm; trang chưa triển khai hiển thị tên bình thường, không gắn nhãn “Sắp có” và không dẫn đến trang 404.

Form bắt buộc tên, website và email hoặc số điện thoại. Hiện chỉ xác thực trong trình duyệt, chưa có backend tiếp nhận; thông báo thành công là kết quả thử form.
Thông tin pháp nhân, domain, email và số điện thoại trong `src/data/site.mjs` vẫn là cấu hình cũ/mẫu, cần xác nhận trước khi công khai. Đặt `SITE_URL` khi build trên domain chính thức.

## Phân vai nội dung và tìm kiếm

| Trang | Ý định chính | Nhóm truy vấn định hướng | Nội dung sở hữu |
| --- | --- | --- | --- |
| `/` | Tìm hiểu thương hiệu | GEO PLUS, GEO PLUS là ai | Định vị, góc nhìn, giá trị và nguyên tắc đồng hành |
| `/dich-vu-geo/` | Tìm giải pháp và nhà cung cấp | dịch vụ GEO, triển khai GEO, giải pháp GEO cho doanh nghiệp | Danh mục, phạm vi hạng mục, nhu cầu phù hợp, phối hợp và FAQ thương mại |
| `/dich-vu-geo/audit-ai-visibility/` | Tìm dịch vụ kiểm tra cụ thể | audit AI visibility, kiểm tra hiện diện AI | Phạm vi kiểm tra, quy trình và kết quả audit |
| `/lien-he/` | Chuyển đổi | liên hệ GEO PLUS, tư vấn GEO | Form yêu cầu tư vấn |

Trang chủ không lặp danh mục, bảng giá hoặc FAQ dịch vụ. Trang Dịch vụ chỉ giới thiệu ngắn Audit và dẫn sang trang chi tiết. Mỗi URL giữ canonical riêng, title/H1/mô tả riêng; không canonical hai trang khác mục đích về cùng một URL. Header và footer dùng chung là điều bình thường.
Bộ lọc danh mục là tăng cường phía trình duyệt; toàn bộ nội dung dịch vụ có sẵn trong HTML khi không có JavaScript. CSS mới chỉ áp dụng cho hai trang nâng cấp.
Đây là phân vai nội dung để triển khai, chưa phải bộ từ khóa có số liệu nhu cầu tìm kiếm hoặc bằng chứng thứ hạng. Cần xác nhận domain và đo bằng Search Console sau khi đưa lên môi trường công khai.

## Minh họa và chuyển động của Trang chủ / Dịch vụ GEO

- `src/components/geo-visuals.mjs`: sơ đồ và minh họa HTML/SVG, có nội dung tĩnh đầy đủ.
- `src/assets/geo-world.js`: mạng dữ liệu Three.js trên Trang chủ; giảm độ phân giải trên thiết bị mật độ cao, dừng render khi ra khỏi màn hình hoặc ẩn tab, hỗ trợ nút dừng và reduced motion; có hình thay thế khi WebGL không khả dụng.
- `src/assets/geo-motion.js`: GSAP cho xuất hiện theo cuộn, sơ đồ dữ liệu, radar và minh họa hội thoại. Chỉ chạy vòng lặp trong màn hình; tôn trọng reduced motion.
- `src/assets/geo-motion.css`: CSS chỉ giới hạn cho hai trang nâng cấp. Nội dung hạng mục chi tiết dùng details/summary để giảm chữ hiển thị ban đầu.
- `src/assets/vendor/`: Three.js 0.160.1 và GSAP 3.12.5 lưu cục bộ; giữ thông báo bản quyền/giấy phép trong tệp. Tham khảo giấy phép tại https://threejs.org/ và https://gsap.com/standard-license/ trước khi phân phối lại thư viện.

## Bản chỉnh theo phản hồi hình ảnh

Trang chủ có 10 section: hero, nền tảng giá trị, ví dụ hành trình tìm kiếm, ba giai đoạn tìm hiểu tương tác, hồ sơ tin cậy, tình huống doanh nghiệp, nguyên tắc đồng hành, điểm bắt đầu, FAQ và liên hệ.
Dịch vụ GEO có 11 section: hero, giải thích phạm vi, lối vào Audit, danh mục, chọn phạm vi, tài liệu bàn giao, đo lường, yếu tố chi phí, phối hợp, FAQ và liên hệ.
Chấm luồng dữ liệu lấy vị trí trực tiếp trên đường SVG bằng `getPointAtLength`, không dùng phép dịch ngang. Cảnh Three.js chỉ còn quỹ đạo và điểm thưa; bỏ lưới tam giác và dây chéo dày.
Khối gói tổng thể chuyển sang nền sáng và sơ đồ giai đoạn. Ví dụ hội thoại có câu trả lời đọc được thay cho thanh skeleton. Số section là thông tin kiểm tra cấu trúc, không phải thước đo hay cam kết thứ hạng SEO.

## GitHub Pages

Chọn Settings → Pages → Source: GitHub Actions. Workflow `.github/workflows/pages.yml` tự build, kiểm tra và deploy `dist` mỗi lần push `main`; có thể chạy lại bằng workflow_dispatch.
Workflow lấy `SITE_URL` và `BASE_PATH` trực tiếp từ cấu hình Pages để canonical, sitemap, CSS/JS, liên kết và form hoạt động cả dưới `/geo-plus-staging/` lẫn domain riêng sau này.
`dist` vẫn là đầu ra build, không commit. Không cần cài dependency npm vì build dùng thư viện chuẩn Node. `.nojekyll` được tạo trong đầu ra.
GitHub Pages chỉ phục vụ website tĩnh; form hiện vẫn là demo, chưa có dịch vụ tiếp nhận dữ liệu.
