# AGENTS.md — Quy tắc cho AI khi code SEO + GEO vào dự án GEO PLUS

> File này dành cho **AI coding agent** (Claude Code, Cursor, Codex, Copilot…). Đọc hết trước khi sửa bất kỳ file nào.
> Con người đọc chiến lược ở [`docs/SEO-GEO-STRATEGY.md`](docs/SEO-GEO-STRATEGY.md). Cấu trúc Silo và danh sách bài cluster ở [`docs/SILO-TOPIC-CLUSTER-MAP.md`](docs/SILO-TOPIC-CLUSTER-MAP.md) — **đọc file này trước khi tạo bất kỳ trang/bài mới**. Tổng quan dự án ở [`README.md`](README.md).

## 0. Nguyên tắc vàng

1. **Nội dung thật, kiểm chứng được.** Không bịa số liệu, khách hàng, case study, giải thưởng, đánh giá, địa chỉ, số điện thoại. Chưa có dữ liệu thì ghi rõ là *mẫu* (nhãn "MẪU") hoặc để trống, không điền cho đẹp.
2. **GEO không phải phép màu.** `llms.txt`, schema, robots chỉ là *điều kiện cần* để AI đọc được. Không viết "đảm bảo được ChatGPT nhắc tên", "top 1", "chắc chắn tăng X%". Mọi cam kết phải kèm điều kiện và đơn vị đo.
3. **Một trang = một ý định tìm kiếm = một H1.** Không để hai trang cạnh tranh cùng truy vấn.
4. **HTML tĩnh phải đủ nội dung.** Mọi nội dung quan trọng nằm trong HTML sinh ra lúc build, không phụ thuộc JavaScript. JS chỉ để tăng cường (tab, bộ lọc, hiệu ứng).
5. **Sửa xong phải chạy `npm run build && npm test`.** Test đỏ thì chưa xong.

## 1. Lệnh

```bash
npm run build     # Sinh site tĩnh vào dist/ (scripts/build.mjs)
npm test          # Kiểm tra: số trang, h1, meta, link nội bộ, JSON-LD, URL tuyệt đối (scripts/verify.mjs)
npm run preview   # Xem tại http://127.0.0.1:4173/
```

Triển khai: push lên `main` → GitHub Actions (`.github/workflows/pages.yml`) build + test + đưa lên GitHub Pages.
Khi build trên Pages, `BASE_PATH=/geo-plus-staging` và `SITE_URL` được workflow truyền vào.

## 2. Cấu trúc và nơi sửa

| Việc | Sửa ở đâu |
| --- | --- |
| Tên thương hiệu, email, SĐT, địa chỉ, domain | `src/data/site.mjs` → `SITE` (đang có giá trị **mẫu**) |
| Danh sách trang đang phát hành | `src/data/site.mjs` → `LIVE_ROUTES` |
| Cấu trúc 6 Silo, menu, footer, breadcrumb | `src/data/site.mjs` → `SILO_GROUPS`, `SUPPORT_PAGES`; render ở `src/components/layout.mjs` |
| Danh mục 4 dịch vụ GEO | `src/data/site.mjs` → `GEO_SERVICES` |
| Giá, gói, FAQ giá | `src/data/pricing.mjs` (nguồn **duy nhất** cho mọi con số giá). Giá/thời hạn/điều khoản **chờ duyệt**: `PRICING_APPROVED = false` → trang hiện "Nhận báo giá"; nội dung loại này luôn đi qua `pending()` |
| `noindex` cho staging | `src/data/deployment.mjs` → `ROBOTS_META`. Mặc định `noindex, nofollow`; chỉ build với `ALLOW_INDEX=1` khi lên domain thật |
| Layout, `<head>`, meta, OG, JSON-LD helper | `src/components/layout.mjs` → `renderLayout`, `buildBreadcrumbSchema`, `buildFaqSchema`, `buildOrganizationSchema` |
| Nội dung từng trang | `src/pages/*.mjs` (mỗi file xuất hàm `render…Page()`) |
| Build, sitemap, llms.txt, robots.txt | `scripts/build.mjs` |
| Kiểm tra tự động | `scripts/verify.mjs` |
| Icon minh họa động (ô kính sáng, có chuyển động) | `src/components/geo-icons.mjs` → `geoIcon()`, CSS `src/assets/geo-icons.css`, JS `src/assets/geo-icons.js`. Quy tắc vẽ và danh sách icon: skill `.claude/skills/geo-icon/SKILL.md` |
| Icon (Lucide gốc, ISC) | `scripts/icons.mjs` → `ICON_MAP`, chạy `npm run icons` để sinh `src/data/icons.mjs` (cần `npm install` một lần; build/CI không cần) |
| Đường dẫn khi chạy dưới `/geo-plus-staging` | `src/data/deployment.mjs` (`publicPath`, tự gắn `BASE_PATH` cho `href/src/action` bắt đầu bằng `/`) |

**Quy tắc đường dẫn:** luôn viết link nội bộ dạng tuyệt đối từ gốc, có dấu `/` cuối: `/dich-vu-geo/audit-ai-visibility/`. Không viết `https://…` cứng, không viết `../`. Build tự thêm `BASE_PATH`.

## 3. Thêm một trang mới (checklist bắt buộc)

1. Thêm route vào `LIVE_ROUTES` trong `src/data/site.mjs`; nếu thuộc silo thì thêm vào `children` của nhóm tương ứng trong `SILO_GROUPS`.
2. Viết hàm `render…Page()` trong `src/pages/` gọi `renderLayout({...})` với **đủ**:
   - `title` (≤ 60 ký tự, chứa từ khóa chính ở đầu, kết thúc bằng tên thương hiệu), **khác** mọi trang khác.
   - `description` (120–160 ký tự, mô tả đúng nội dung, có hành động/giá trị).
   - `canonicalPath` đúng URL của chính trang đó (không canonical sang trang khác mục đích).
   - `breadcrumbs` (≥ 2 cấp, trang con 3 cấp; tối đa 3 cấp toàn site).
   - `schemas` phù hợp loại trang (xem §6). `renderLayout` đã tự thêm BreadcrumbList.
3. Đăng ký hàm render trong danh sách trang của `scripts/build.mjs`.
4. Đúng **một** `<h1>`, các `<h2>/<h3>` theo thứ tự, không nhảy cấp.
5. Có ít nhất 3 link nội bộ có ngữ cảnh (lên hub, sang trang liên quan, về trang chuyển đổi `/lien-he/`).
6. Chạy `npm run build && npm test`.

Không tạo trang mà không có route trong `LIVE_ROUTES` — build chỉ xuất đúng các route đó, và `verify` kiểm tra số file HTML bằng số route.

### 3b. Silo, Topic Cluster và liên kết nội bộ

- Mỗi trang thuộc **đúng một silo** trong `SILO_GROUPS`; URL nằm dưới URL hub của silo đó, tối đa 3 cấp. (5 trang ngành nằm ở `/giai-phap-theo-nganh/<nganh>/`; URL cũ `/he-sinh-thai/…` và `/giai-phap/<nganh>/` có trang chuyển hướng qua `REDIRECTS` trong `site.mjs`.)
- Bài kiến thức là **cluster**: phải thuộc một cụm trong `GEO_SERVICES[].clusters`, nằm ở `/kien-thuc/<nhom>/<slug>/`. Trước khi viết bài, kiểm tra bản đồ cluster để dùng đúng URL, tiêu đề và pillar đã định; không tạo bài trùng ý định với bài có sẵn.
- Mỗi bài cluster: link **lên** trang dịch vụ pillar, 2–3 link ngang cùng cụm, link về bài "GEO là gì" ở lần nhắc khái niệm đầu tiên, CTA cuối bài tới `/lien-he/`.
- Mỗi trang dịch vụ (pillar): có mục "Tìm hiểu thêm" liệt kê bài cluster **đã phát hành** (không link tới bài chưa có).
- Liên kết giữa silo chỉ theo tuyến: Kiến thức → Dịch vụ · Dịch vụ ↔ Bảng giá · Case study → Dịch vụ · Công cụ → Dịch vụ/Liên hệ · Hệ sinh thái → Dịch vụ + Case study cùng ngành.
- Một anchor text không trỏ tới hai URL khác nhau.
- Khi phát hành bài cluster mới: thêm route vào `LIVE_ROUTES`, thêm vào dữ liệu `ARTICLES`, cập nhật pillar để liên kết xuống, cập nhật `llms.txt`/sitemap (build tự sinh), cập nhật trạng thái trong `docs/SILO-TOPIC-CLUSTER-MAP.md`.

### 3c. E-E-A-T trên mỗi trang

- Trang dịch vụ và bài kiến thức phải có: tác giả hoặc đơn vị chịu trách nhiệm, `datePublished` + `dateModified`, phương pháp/phạm vi, nguồn trích dẫn kèm năm.
- Chỉ dùng tên người, chức danh, ảnh, đánh giá, logo khách hàng **có thật và được phép**. Chưa có thì không điền; dùng nhãn "MẪU" nếu là minh họa.
- Thông tin liên hệ, pháp nhân hiển thị phải khớp `SITE` và đã được xác nhận.

## 4. SEO on-page — tiêu chuẩn mỗi trang

- **Title:** `Từ khóa chính — lợi ích | GEO PLUS`. Không lặp title giữa hai trang.
- **Meta description:** viết tay cho từng trang, không copy.
- **H1:** nói rõ chủ đề trang bằng ngôn ngữ khách hàng; không nhồi từ khóa.
- **URL:** chữ thường, không dấu, nối bằng `-`, kết thúc `/`, ngắn, bền (đã quy định trong `LIVE_ROUTES`; không đổi URL đã phát hành mà không có redirect).
- **Ảnh:** `<img>` luôn có `alt` mô tả thật, `width`/`height`, `loading="lazy"` (trừ ảnh đầu trang); file phải tồn tại trong `src/assets/images/`. `verify` sẽ fail nếu thiếu `alt` hoặc thiếu file.
- **Ngôn ngữ:** `<html lang="vi">`. Văn bản tiếng Việt có dấu đầy đủ, không lỗi chính tả (verify chặn sẵn vài lỗi đã gặp).
- **Link:** anchor text mô tả đích đến ("Xem bảng giá Audit AI Visibility"), không dùng "bấm vào đây".
- **Nút/CTA chính** luôn dẫn về `/lien-he/` (form tư vấn).
- **Không** có trang cụt: mọi trang phải có đường đi tiếp (hub ↔ con ↔ liên hệ).
- **Không** thêm `noindex` thủ công vào từng trang; bản staging đã `noindex` toàn bộ qua `ROBOTS_META` (`verify` kiểm tra). **Không** thêm trang trùng nội dung.

## 5. GEO — viết nội dung để AI trích dẫn được

Áp dụng cho mọi trang thông tin/dịch vụ:

1. **Answer-first.** Ngay dưới H1 hoặc dưới mỗi H2 dạng câu hỏi, đặt **đoạn trả lời trực diện 40–60 từ**, tự đứng một mình (đọc riêng đoạn đó vẫn hiểu). Sau đó mới giải thích.
2. **H2/H3 dạng câu hỏi thật** ("Audit AI Visibility là gì?", "Làm GEO mất bao lâu?"), không dùng tiêu đề mơ hồ ("Giải pháp đột phá").
3. **Nêu thực thể rõ ràng:** tên đầy đủ lần đầu (Generative Engine Optimization – GEO), định nghĩa, ai làm, cho ai, ở đâu. Dùng nhất quán một cách gọi cho mỗi thực thể (đừng luân phiên "GEO PLUS / Zafago / công ty").
4. **Số liệu có nguồn.** Mỗi con số thống kê kèm nguồn + năm, hoặc ghi "ước tính nội bộ". Bảng so sánh dùng `<table>` thật (AI trích bảng tốt hơn ảnh).
5. **Danh sách và bước** dùng `<ul>/<ol>`, không dùng đoạn dài gồm nhiều ý.
6. **FAQ** 4–8 câu thật sự khách hay hỏi, mỗi câu trả lời 40–80 từ; đồng bộ 100% với JSON-LD `FAQPage` (cùng nguồn dữ liệu, không viết hai lần).
7. **E-E-A-T:** trang dịch vụ/kiến thức có tác giả hoặc đơn vị chịu trách nhiệm, ngày cập nhật (`dateModified`), phương pháp thực hiện, phạm vi *không* làm. Không dùng ảnh/lời chứng thực giả.
8. **Nội dung nằm trong HTML**, không giấu sau tab chỉ render bằng JS. Dùng `<details>/<summary>` cho phần gập (nội dung vẫn có trong HTML).
9. **Nhắc tên thương hiệu đúng ngữ cảnh** (không nhồi). Mục tiêu là câu như "GEO PLUS cung cấp dịch vụ Audit AI Visibility, gồm …" đứng độc lập được.

**Cấm:** văn mẫu AI chung chung ("trong thời đại số ngày nay…"), lặp một đoạn trên nhiều trang, khẳng định không kiểm chứng, bảng giá khác nhau giữa các trang.

## 6. Dữ liệu có cấu trúc (JSON-LD)

Dùng helper trong `layout.mjs`; không viết tay chuỗi JSON trong từng trang.

| Loại trang | Schema |
| --- | --- |
| Mọi trang | `BreadcrumbList` (tự động) |
| Trang chủ | `Organization`, `WebSite` (+ `ProfessionalService` nếu có) |
| Hub (`/dich-vu-geo/`, silo) | `CollectionPage` + `ItemList` chỉ chứa **URL đang phát hành** |
| Trang dịch vụ | `Service` (+ `provider` là Organization), `FAQPage` nếu có FAQ |
| Trang bảng giá | `Offer` với `price` đúng `pricing.mjs`, `priceCurrency: "VND"` — chỉ khi `PRICING_APPROVED = true`; khi chờ duyệt thì không xuất `Offer` |
| Bài kiến thức | `Article`/`TechArticle` có `author`, `datePublished`, `dateModified` |
| Trang liên hệ | `ContactPage` |

Quy tắc: dữ liệu trong schema **phải khớp nội dung hiển thị** (giá, tên, FAQ). Mọi URL tuyệt đối trong JSON-LD, `llms.txt`, `sitemap.xml` chỉ trỏ tới trang trong `LIVE_ROUTES` (verify kiểm tra). Không dùng `aggregateRating`/`Review` khi chưa có đánh giá thật.

## 7. Tệp cho AI crawler

- **`robots.txt`** (sinh từ `scripts/build.mjs`): cho phép `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`; luôn có dòng `Sitemap:`. Không chặn nhầm CSS/JS cần để render.
- **`llms.txt`**: bản đồ nội dung cho LLM — tên site, 1–2 câu mô tả, danh sách trang trọng tâm kèm mô tả một dòng, chỉ trang đang phát hành. Cập nhật mỗi khi thêm trang chính.
- **`sitemap.xml`**: chỉ URL `LIVE_ROUTES`, URL tuyệt đối theo `SITE_URL`.
- Đừng coi `llms.txt` là yếu tố xếp hạng đã được chứng minh; đừng hứa điều đó với khách.

## 8. Hiệu năng và truy cập (ảnh hưởng SEO)

- Không thêm thư viện nặng cho hiệu ứng trang trí. GSAP/Three.js đã có sẵn trong `src/assets/vendor/`; dùng lại, không nhúng CDN mới.
- Hiệu ứng phải tôn trọng `prefers-reduced-motion`, có nút/nội dung thay thế, dừng khi ra khỏi màn hình.
- Tránh layout shift: đặt kích thước cho ảnh, canvas, khung minh họa.
- Màu chữ đạt tương phản AA; nút chính chữ trắng trên nền xanh (token `--blue-brand: #0b57d0`, nền `--bg-page: #ffffff` — verify kiểm tra).
- Điều hướng bằng bàn phím được; có skip-link; `aria-label` cho `<nav>`; `aria-current="page"` cho mục đang xem.

## 9. Giao diện — quy ước hiện có

- Nền trắng, chữ xanh/than, một font hiển thị + một font nội dung. Không thêm bảng màu mới.
- **Trang chủ chỉ hai tông: navy và trắng**, xen kẽ theo *cụm ý nghĩa* (trắng = đọc hiểu, navy = trình diễn/kêu gọi), không đổi màu theo từng section. Khai báo cụm trắng ở `HOME_WHITE` trong `layout.mjs`, kiểu ở mục 15 của `src/assets/geo-theme.css`.
- Có hai nhóm CSS riêng, **đừng trộn class**: `styles.css` (nền tảng), `geo-pages.css`/`geo-motion.css` (nhóm trang của Hiếu), `tien/audit.css` + `tien/site.css` (nhóm trang `.tp` của Tiến — header, footer, trang Trang chủ/Dịch vụ/Audit/Liên hệ).
- Header/footer dùng chung từ `layout.mjs` (menu đủ 6 nhóm, trang chưa phát hành hiện "Sắp có", không có link). Sửa menu ở **một** chỗ.
- Nút dùng chung một kiểu cho toàn site, khai báo ở cuối `px.css` (khối "He nut chung toan site"): mọi nút bo tròn, có vòng tròn mũi tên chéo bên trái; rê chuột thì vòng tròn lan ra phủ kín nút, chừa lại viền dày màu nền cũ, mũi tên xoay ngang. Nút xanh có vòng trắng; nút trắng thì ngược màu (vòng xanh). Thêm loại nút mới thì thêm class vào khối đó, không viết kiểu nút riêng.

## 10. Việc KHÔNG được làm

- Không bịa dữ liệu doanh nghiệp, số liệu hiệu quả, logo khách hàng, lời chứng thực.
- Không đổi `SITE.email/phone/address/domain` thành giá trị "trông thật" khi chưa được xác nhận.
- Không thêm trang ngoài `LIVE_ROUTES`; không để link chết (build sẽ gỡ link CTA chết và biến link thường thành chữ — đó là lưới an toàn, không phải cách làm).
- Không hardcode giá ngoài `pricing.mjs`; không lặp bảng giá ở Trang chủ (verify chặn).
- Không nhồi từ khóa, không ẩn chữ, không cloaking (nội dung cho bot khác người dùng).
- Không thêm tracking, form gửi dữ liệu ra ngoài hoặc dịch vụ bên thứ ba khi chưa có yêu cầu. Form tư vấn hiện chỉ xác thực phía trình duyệt, **chưa có backend**; đừng giả vờ đã gửi dữ liệu thật. Mọi câu chữ quanh form (trang Liên hệ, CTA dẫn về form) không được nói "đã nhận yêu cầu" khi `FORM_LIVE = false` (`src/pages/contact.mjs`).
- Không commit `dist/`, `.env`, khóa API.

## 11. Định nghĩa "xong" cho một thay đổi SEO/GEO

- [ ] `npm run build && npm test` xanh.
- [ ] Mỗi trang đổi: title/description/H1 riêng, canonical đúng, đúng một H1.
- [ ] Có đoạn answer-first + FAQ đồng bộ với schema (nếu là trang thông tin/dịch vụ).
- [ ] Schema hợp lệ, khớp nội dung hiển thị, URL chỉ trỏ trang phát hành.
- [ ] `llms.txt`/`sitemap.xml` phản ánh trang mới.
- [ ] Mở trang bằng trình duyệt ở 1440px và 390px, không tràn ngang, menu mobile dùng được.
- [ ] Không còn nội dung mẫu bị trình bày như thật.
