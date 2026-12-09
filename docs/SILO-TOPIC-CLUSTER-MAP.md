# Bản đồ Silo và Topic Cluster — GEO PLUS

> Dành cho con người và AI. Dữ liệu lấy từ `src/data/site.mjs` (`SILO_GROUPS`, `GEO_SERVICES`, `LIVE_ROUTES`) tại thời điểm viết; code đổi thì cập nhật file này.
> Quy tắc triển khai: [`AGENTS.md`](../AGENTS.md) · Chiến lược tổng: [`SEO-GEO-STRATEGY.md`](SEO-GEO-STRATEGY.md)

## 1. Mô hình

```
Trang chủ  /
├── Silo 1  Dịch vụ GEO        /dich-vu-geo/             hub; 4 trang dịch vụ, mỗi trang là PILLAR của một cụm
├── Silo 2  Bảng giá GEO       /bang-gia-geo/            hub; 2 trang giá cặp với dịch vụ
├── Silo 3  Giải pháp theo ngành       /giai-phap-theo-nganh/            hub; 5 trang ngành /giai-phap-theo-nganh/<nganh>/
├── Silo 4  Kiến thức GEO      /kien-thuc/               hub; nơi đặt các bài CLUSTER (/kien-thuc/<nhom>/<bai>/)
├── Silo 5  Case study         /case-study/              hub; theo ngành, thị trường, đánh giá
└── (Công cụ miễn phí đã tách sang subdomain riêng, chỉ còn nút trên menu — xem `TOOLS_URL` trong `src/data/site.mjs`)
Trang hỗ trợ: /lien-he/, /ve-chung-toi/, /chinh-sach/
```

Quy tắc silo: tối đa **3 cấp**; liên kết dày *trong* một silo, liên kết *giữa các silo* chỉ theo các tuyến có chủ đích (§4).

## 2. Kết quả rà soát cấu trúc hiện tại

| Hạng mục | Kết quả |
| --- | --- |
| 6 hub silo đều có trang, có trong menu và footer | Đạt |
| Độ sâu URL | Đạt: 1 trang gốc, 9 cấp 1, 21 cấp 2, 4 cấp 3 (không trang nào quá 3 cấp) |
| Breadcrumb hiển thị + schema `BreadcrumbList` ở mọi trang | Đạt (`verify.mjs` kiểm tra) |
| Mỗi trang dịch vụ là pillar của một cụm bài | Đạt về thiết kế, **chưa đạt về nội dung** |
| Bài cluster đã viết | **3/25** URL trong `GEO_SERVICES.clusters` đã có trang |
| URL của silo Giải pháp theo ngành | Đạt: hub `/giai-phap-theo-nganh/` và 5 trang ngành `/giai-phap-theo-nganh/<nganh>/` (URL cũ `/giai-phap/…` chuyển hướng) |
| Cặp trang dịch vụ ↔ bảng giá | Đạt cho 2 dịch vụ chính; 2 dịch vụ chuyên sâu có giá nhúng trong trang dịch vụ |
| Link pillar ↔ cluster | 22 URL cluster chưa tồn tại nên chưa liên kết được |

**Cập nhật URL nhóm ngành theo tên menu (07/12/2026):** cả hub và 5 trang ngành nằm dưới `/giai-phap-theo-nganh/`, đúng quy tắc URL theo silo.

- Hub và 5 URL cũ `/he-sinh-thai/…`, cùng 5 URL `/giai-phap/<nganh>/` được giữ bằng trang chuyển hướng (khai báo ở `REDIRECTS` trong `src/data/site.mjs`; build tự sinh, trang chuyển hướng có `noindex` và canonical về URL mới).
- GitHub Pages không hỗ trợ redirect 301 máy chủ. Khi lên domain thật: cấu hình 301 `/giai-phap/<nganh>/` → `/giai-phap-theo-nganh/<nganh>/` ở hosting/CDN.

## 3. Topic Cluster theo từng dịch vụ

Mỗi cụm gồm 1 **pillar** (trang dịch vụ, ý định thương mại) và các **bài cluster** (trang kiến thức, ý định thông tin) trả lời câu hỏi khách thật sự hỏi. Cluster liên kết *lên* pillar; pillar liên kết *xuống* cluster.

### 1. Audit AI Visibility — pillar `/dich-vu-geo/audit-ai-visibility/` (đã có)

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| Cách kiểm tra thương hiệu có được ChatGPT nhắc đến | `/kien-thuc/huong-dan/kiem-tra-thuong-hieu-tren-chatgpt/` | Chưa viết |
| AI visibility là gì và đo thế nào | `/kien-thuc/huong-dan/ai-visibility-la-gi/` | Đã có |
| Checklist audit GEO cho website | `/kien-thuc/huong-dan/checklist-audit-geo/` | Đã có |
| Vì sao thương hiệu không được AI nhắc đến | `/kien-thuc/huong-dan/vi-sao-khong-duoc-ai-nhac-den/` | Chưa viết |

### 2. Gói GEO trọn gói — pillar `/dich-vu-geo/goi-geo-tron-goi/` (đã có)

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| Lộ trình làm GEO trong 90 ngày | `/kien-thuc/huong-dan/lo-trinh-geo-90-ngay/` | Chưa viết |
| Chi phí làm GEO gồm những gì | `/kien-thuc/huong-dan/chi-phi-lam-geo/` | Chưa viết |
| Làm GEO bao lâu thì thấy kết quả | `/kien-thuc/huong-dan/lam-geo-bao-lau/` | Chưa viết |

#### 2.1. Digital PR & brand mentions — thuộc pillar `/dich-vu-geo/goi-geo-tron-goi/`

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| Brand mention là gì | `/kien-thuc/huong-dan/brand-mention-la-gi/` | Chưa viết |
| Cách được báo chí nhắc tên thương hiệu | `/kien-thuc/huong-dan/duoc-bao-chi-nhac-ten/` | Chưa viết |
| Vì sao AI hay trích dẫn nguồn uy tín | `/kien-thuc/huong-dan/ai-trich-dan-nguon-uy-tin/` | Chưa viết |

#### 2.2. Theo dõi trích dẫn AI — thuộc pillar `/dich-vu-geo/goi-geo-tron-goi/`

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| AI citation là gì | `/kien-thuc/huong-dan/ai-citation-la-gi/` | Chưa viết |
| Công cụ theo dõi AI citation | `/kien-thuc/huong-dan/cong-cu-theo-doi-ai-citation/` | Chưa viết |
| Báo cáo GEO gồm những gì | `/kien-thuc/huong-dan/bao-cao-geo/` | Chưa viết |
### 3. Tối ưu nội dung cho AI — pillar `/dich-vu-geo/toi-uu-noi-dung-cho-ai/` (đã có)

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| Cách viết nội dung để AI trích dẫn | `/kien-thuc/huong-dan/viet-noi-dung-de-ai-trich-dan/` | Chưa viết |
| Cách viết đoạn trả lời ngắn 40–60 từ | `/kien-thuc/huong-dan/doan-tra-loi-ngan/` | Chưa viết |
| Thêm số liệu và nguồn vào bài viết | `/kien-thuc/huong-dan/them-so-lieu-va-nguon/` | Chưa viết |
| E-E-A-T là gì | `/kien-thuc/huong-dan/e-e-a-t-la-gi/` | Chưa viết |

### 4. Tối ưu kỹ thuật GEO — pillar `/dich-vu-geo/schema-entity/` (đã có)

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| Schema markup là gì | `/kien-thuc/huong-dan/schema-markup-la-gi/` | Chưa viết |
| Cách thêm schema FAQ cho website | `/kien-thuc/huong-dan/them-schema-faq/` | Chưa viết |
| Entity là gì trong SEO và GEO | `/kien-thuc/huong-dan/entity-la-gi/` | Chưa viết |
| Knowledge Graph là gì | `/kien-thuc/huong-dan/knowledge-graph-la-gi/` | Chưa viết |

#### 4.1. llms.txt & crawl AI — thuộc pillar `/dich-vu-geo/schema-entity/`

| Bài cluster | URL dự kiến | Trạng thái |
| --- | --- | --- |
| llms.txt là gì | `/kien-thuc/huong-dan/llms-txt-la-gi/` | Đã có |
| Cách tạo file llms.txt | `/kien-thuc/huong-dan/cach-tao-llms-txt/` | Chưa viết |
| Cho phép GPTBot trong robots.txt | `/kien-thuc/huong-dan/cho-phep-gptbot/` | Chưa viết |
| AI crawler là gì | `/kien-thuc/huong-dan/ai-crawler-la-gi/` | Chưa viết |


Ngoài cụm dịch vụ, bài nền tảng `/kien-thuc/geo-co-ban/geo-la-gi/` ("GEO là gì") đã có và đóng vai trò **pillar thông tin** của cả silo Kiến thức: mọi bài cluster nên liên kết về bài này ở lần nhắc đầu tiên đến khái niệm GEO.

## 4. Quy tắc liên kết nội bộ

1. **Cluster → pillar:** mỗi bài cluster có ít nhất 1 link ngữ cảnh tới trang dịch vụ pillar; anchor mô tả dịch vụ, không dùng "xem thêm".
2. **Pillar → cluster:** trang dịch vụ có mục "Tìm hiểu thêm" liệt kê các bài cluster liên quan.
3. **Cluster ↔ cluster** cùng cụm: 2–3 link ngang.
4. **Về hub:** breadcrumb của mọi bài cluster dẫn về `/kien-thuc/`.
5. **Chuyển đổi:** cuối bài có CTA tới `/lien-he/` hoặc công cụ miễn phí phù hợp.
6. **Tuyến liên kết giữa silo được phép:** Kiến thức → Dịch vụ · Dịch vụ ↔ Bảng giá (cặp) · Case study → Dịch vụ · Công cụ → Dịch vụ/Liên hệ · Hệ sinh thái → Dịch vụ + Case study cùng ngành. Không link ngẫu nhiên giữa trang không liên quan.
7. Mỗi trang có tối thiểu 3 link nội bộ có ngữ cảnh; không trang cụt.
8. Không dùng cùng một anchor trỏ tới hai URL khác nhau (tránh cannibalization).

## 5. Thứ tự ưu tiên viết bài cluster

| Ưu tiên | Bài | Lý do |
| --- | --- | --- |
| 1 | Chi phí làm GEO gồm những gì · Làm GEO bao lâu thì thấy kết quả | Truy vấn gần quyết định mua, gắn với trang giá |
| 2 | Vì sao thương hiệu không được AI nhắc đến · Cách kiểm tra thương hiệu trên ChatGPT | Kéo khách vào Audit (dịch vụ khởi điểm) |
| 3 | Schema markup là gì · Entity là gì · Cách tạo llms.txt · Cho phép GPTBot | Chủ đề kỹ thuật ổn định, thể hiện chuyên môn |
| 4 | Viết nội dung để AI trích dẫn · Đoạn trả lời ngắn · E-E-A-T là gì | Cốt lõi GEO, cơ hội được trích dẫn cao |
| 5 | Brand mention · AI citation · Báo cáo GEO | Cần có dữ liệu thật mới viết tốt |

Đây là đề xuất theo logic phễu, **chưa dựa trên số liệu volume**; xác minh bằng công cụ từ khóa trước khi viết hàng loạt.

## 6. Chuẩn một bài cluster

- URL `/kien-thuc/<nhom>/<slug-khong-dau>/`; một H1 rõ chủ đề (thường dạng câu hỏi).
- Đoạn answer-first 40–60 từ ngay dưới H1.
- 4–8 H2 dạng câu hỏi; ít nhất 1 bảng hoặc danh sách; 4+ FAQ đồng bộ với `FAQPage`.
- Schema `Article`/`TechArticle` có `author`, `datePublished`, `dateModified`, `mainEntityOfPage`.
- Có tác giả/đơn vị chịu trách nhiệm, ngày cập nhật, nguồn trích dẫn kèm năm.
- Cuối bài: bài liên quan cùng cụm + CTA phù hợp.
- 800–1.500 từ cho bài thông tin; không độn chữ.

## Cập nhật gộp dịch vụ — 08/12/2026

Bốn pillar chính: Audit AI Visibility, GEO trọn gói, Tối ưu nội dung cho AI và Tối ưu kỹ thuật GEO. Pillar kỹ thuật giữ URL `/dich-vu-geo/schema-entity/`, tiếp nhận cả cụm bài về schema/entity và crawl/llms.txt. Hai cụm Digital PR và theo dõi AI thuộc pillar GEO trọn gói. Danh sách cluster trong `GEO_SERVICES` là dữ liệu hiện hành; các bảng 7 nhóm phía trên là lịch sử phân nhóm trước khi gộp.

| URL cũ | Đích đang phát hành |
| --- | --- |
| `/dich-vu-geo/llms-txt-crawl-ai/` | `/dich-vu-geo/schema-entity/` |
| `/dich-vu-geo/digital-pr-brand-mentions/` | `/dich-vu-geo/goi-geo-tron-goi/` |
| `/dich-vu-geo/theo-doi-trich-dan-ai/` | `/dich-vu-geo/goi-geo-tron-goi/` |

Menu chỉ có bốn dịch vụ, không có nhãn Khởi điểm/Chủ lực. URL cũ là trang chuyển hướng, không nằm trong sitemap hoặc danh mục dịch vụ. PR và theo dõi được ghi trong phạm vi đề xuất, không phải mặc định bao gồm mọi hạng mục.
