# GEO PLUS — Website dịch vụ GEO

Website tĩnh về **Generative Engine Optimization (GEO)**: kiến trúc Silo 6 nhóm, header/footer/breadcrumb dùng chung, JSON-LD, `robots.txt`, `llms.txt`, `sitemap.xml`.

- Demo: https://dtien15.github.io/geo-plus-staging/
- Chiến lược SEO + GEO (cho con người): [`docs/SEO-GEO-STRATEGY.md`](docs/SEO-GEO-STRATEGY.md)
- Bản đồ Silo + Topic Cluster: [`docs/SILO-TOPIC-CLUSTER-MAP.md`](docs/SILO-TOPIC-CLUSTER-MAP.md)
- Quy tắc cho AI khi code: [`AGENTS.md`](AGENTS.md) (`CLAUDE.md` trỏ về cùng file)

## Chạy dự án

Cần Node.js 22.

```bash
npm run build     # Sinh site tĩnh vào dist/
npm test          # Kiểm tra trang, h1, meta, link nội bộ, JSON-LD
npm run preview   # Xem tại http://127.0.0.1:4173/
```

Push lên `main` sẽ tự build, test và đưa lên GitHub Pages (`.github/workflows/pages.yml`).

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/data/site.mjs` | Thông tin site, 6 Silo, 4 dịch vụ, `LIVE_ROUTES` (trang đang phát hành) |
| `src/data/pricing.mjs` | Nguồn duy nhất cho giá và gói |
| `src/components/layout.mjs` | Layout, header (menu 6 nhóm), footer, breadcrumb, helper JSON-LD |
| `src/pages/` | Nội dung từng trang (mỗi file xuất các hàm `render…Page`) |
| `src/assets/` | CSS, JS, ảnh; `vendor/` chứa GSAP và Three.js bản cục bộ |
| `scripts/` | `build.mjs` (build), `verify.mjs` (kiểm tra), `server.mjs` (preview) |

## Trang chưa phát hành

Menu và footer luôn hiện đủ 6 nhóm. Mục nào chưa nằm trong `LIVE_ROUTES` hiện nhãn "Sắp có" và không có link. Thêm đường dẫn vào `LIVE_ROUTES` để mở mục đó.

## Việc còn thiếu trước khi công khai

- Thông tin pháp nhân, email, số điện thoại, địa chỉ trong `src/data/site.mjs` vẫn là **giá trị mẫu**.
- Form tư vấn chỉ xác thực trong trình duyệt, **chưa có backend** nhận dữ liệu.
- Chưa có domain chính thức; đặt `SITE_URL` khi build trên domain thật.
- Chưa có số liệu Search Console; bảng từ khóa trong tài liệu chiến lược là phân vai định hướng, chưa phải dữ liệu nhu cầu tìm kiếm.
