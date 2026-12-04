# Website Dịch vụ GEO (Zafago GEO)

Website tĩnh chuẩn **GEO (Generative Engine Optimization)** được xây dựng với giao diện **nền trắng chữ xanh**, kiến trúc **Silo 6 nhóm** tối đa 3 cấp, tích hợp sẵn `Header`, `Footer`, `Menu 6 nhóm`, `Breadcrumb dùng chung`, dữ liệu có cấu trúc JSON-LD (`Organization`, `WebSite`, `ProfessionalService`, `CollectionPage`, `Service`, `BreadcrumbList`, `FAQPage`), cùng `robots.txt`, `llms.txt` và `sitemap.xml`.

## Cấu trúc thư mục

- `src/data/site.mjs`: Nguồn dữ liệu tập trung cho 6 nhóm Silo, 7 dịch vụ GEO, cặp trang dịch vụ – bảng giá và trang hỗ trợ.
- `src/components/layout.mjs`: Layout dùng chung (`renderHeader`, `renderFooter`, `renderBreadcrumb`, JSON-LD helpers).
- `src/pages/home.mjs`: Trang chủ (`/`) với từ khóa `dịch vụ GEO`, lối vào Dịch vụ GEO & Audit AI Visibility.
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
