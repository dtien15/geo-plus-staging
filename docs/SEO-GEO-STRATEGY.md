# Chiến lược SEO + GEO — GEO PLUS

> Tài liệu chiến lược cho đội GEO PLUS và quản lý xem xét.
> Tài liệu đi kèm: [`SILO-TOPIC-CLUSTER-MAP.md`](SILO-TOPIC-CLUSTER-MAP.md) (cấu trúc Silo + cụm chủ đề) · [`../AGENTS.md`](../AGENTS.md) (quy tắc cho AI khi code).
> Trạng thái: bản demo tại https://dtien15.github.io/geo-plus-staging/ — chưa có domain chính thức, chưa có dữ liệu Search Console. Chỗ nào chưa có dữ liệu thật đều ghi rõ.

## Mục lục

1. Mục tiêu và nguyên tắc
2. Đối tượng và ý định tìm kiếm
3. Kiến trúc Silo
4. Topic Cluster và liên kết nội bộ
5. E-E-A-T: kế hoạch chứng minh uy tín
6. Nghiên cứu từ khóa và phân vai trang
7. Chuẩn nội dung SEO và GEO
8. Thực thể (Entity) và dữ liệu có cấu trúc
9. Nền tảng kỹ thuật
10. Uy tín ngoài website (Off-page, Digital PR)
11. Đo lường
12. Lộ trình 30–60–90 ngày
13. Rủi ro và giới hạn
14. Quyết định cần quản lý duyệt
15. Thuật ngữ

---

## 1. Mục tiêu và nguyên tắc

| Mục tiêu | Chỉ số | Hiện trạng |
| --- | --- | --- |
| Được tìm thấy khi khách tìm "dịch vụ GEO", "audit AI visibility" | Hiển thị, nhấp, vị trí theo truy vấn (Search Console) | Chưa đo (chưa có domain thật) |
| Được ChatGPT, Perplexity, Google AI Overviews, Gemini nhắc tên và trích dẫn | Share of Voice trên bộ prompt chuẩn (§11) | Chưa đo |
| Chuyển đổi thành yêu cầu tư vấn | Số form gửi ở `/lien-he/` | Form chưa có backend |

**Nguyên tắc**

1. **SEO là nền, GEO là lớp phủ.** AI tìm kiếm thường dựa trên nội dung đã được thu thập, lập chỉ mục và tín hiệu uy tín giống SEO; GEO thêm cách viết dễ trích xuất, thực thể rõ ràng và theo dõi trích dẫn.
2. **Kiểm chứng được.** Không bịa số liệu, khách hàng, giải thưởng, đánh giá.
3. **Không hứa điều không kiểm soát.** Không ai bảo đảm AI nhắc tên; chỉ tăng xác suất. Mọi cam kết kèm điều kiện và đơn vị đo.
4. **Một trang = một ý định = một H1.**
5. **Nội dung nằm trong HTML**, không phụ thuộc JavaScript.

## 2. Đối tượng và ý định tìm kiếm

| Nhóm | Họ muốn | Ví dụ truy vấn (định hướng) |
| --- | --- | --- |
| Chủ doanh nghiệp, trưởng marketing | Biết thương hiệu có được AI nhắc không, nên làm gì, tốn bao nhiêu | "GEO là gì", "chi phí làm GEO", "dịch vụ GEO" |
| Đội SEO / agency | Đối tác triển khai kỹ thuật | "schema entity cho GEO", "llms.txt là gì" |
| Quyết định mua | So sánh, xem bằng chứng, hỏi giá | "báo giá dịch vụ GEO", "case study GEO" |

Bốn loại ý định và trang tương ứng:

| Ý định | Trang đáp ứng |
| --- | --- |
| Thông tin (học) | Silo Kiến thức |
| Điều hướng (tìm đúng thương hiệu) | Trang chủ, Về chúng tôi |
| Thương mại (so sánh giải pháp) | Hub Dịch vụ, trang dịch vụ, Hệ sinh thái, Case study |
| Giao dịch (hỏi giá, liên hệ) | Bảng giá, Liên hệ, Công cụ miễn phí |

## 3. Kiến trúc Silo

Sáu silo, tối đa 3 cấp URL:

| # | Silo | Hub | Vai trò |
| --- | --- | --- | --- |
| 1 | Dịch vụ GEO | `/dich-vu-geo/` | Thương mại: 4 dịch vụ, lối vào Audit |
| 2 | Bảng giá GEO | `/bang-gia-geo/` | Giao dịch: minh bạch chi phí, cặp với dịch vụ |
| 3 | Hệ sinh thái | `/giai-phap-theo-nganh/` | Thương mại theo ngành (5 ngành) |
| 4 | Kiến thức GEO | `/kien-thuc/` | Thông tin: nơi đặt bài cluster |
| 5 | Case study | `/case-study/` | Bằng chứng: theo ngành, thị trường, đánh giá |
| — | Công cụ miễn phí | Subdomain riêng (nút trên menu; chưa có địa chỉ, `TOOLS_URL` trong `site.mjs`) | Lead magnet; không còn là silo trong site này |

**Nguyên tắc silo**
- Hub liên kết xuống toàn bộ trang con; trang con liên kết ngược hub (breadcrumb + link ngữ cảnh).
- Liên kết ngang dày *trong* silo; liên kết *giữa* silo chỉ theo tuyến có chủ đích (xem bản đồ).
- Tối đa 3 cấp; không trang mồ côi (mọi trang có trong menu/footer hoặc được hub liên kết).
- URL phản ánh đúng silo.

**Kết quả rà soát hiện trạng** (chi tiết trong bản đồ):
- Đạt: 6 hub có trang, độ sâu ≤ 3 cấp, breadcrumb + schema đầy đủ, menu/footer đủ 6 nhóm.
- Đã sửa (07/12/2026): 5 trang ngành chuyển từ `/giai-phap/…` về dưới `/giai-phap-theo-nganh/<nganh>/`; URL cũ có trang chuyển hướng (`REDIRECTS`).
- Thiếu: mới 3/25 bài cluster đã viết.

## 4. Topic Cluster và liên kết nội bộ

**Mô hình Pillar – Cluster.** Mỗi dịch vụ là một *pillar* (ý định thương mại); các bài hướng dẫn trong silo Kiến thức là *cluster* (ý định thông tin) trả lời câu hỏi cụ thể. Có 4 cụm pillar tương ứng 4 dịch vụ, tổng 25 bài cluster dự kiến — danh sách đầy đủ và trạng thái từng bài ở [`SILO-TOPIC-CLUSTER-MAP.md`](SILO-TOPIC-CLUSTER-MAP.md).

**Vì sao làm cụm:** cho công cụ tìm kiếm và AI thấy website phủ chủ đề *đến nơi đến chốn* (topical authority), thay vì vài trang rời rạc; đồng thời tạo đường dẫn tự nhiên từ câu hỏi thông tin đến dịch vụ.

**Quy tắc liên kết nội bộ**
1. Cluster → pillar (ít nhất 1 link ngữ cảnh); pillar → cluster (mục "Tìm hiểu thêm").
2. Cluster ↔ cluster cùng cụm: 2–3 link ngang.
3. Mọi trang có ≥ 3 link nội bộ có ngữ cảnh; không trang cụt.
4. Anchor mô tả đích đến; một anchor không trỏ tới hai URL khác nhau (tránh cannibalization).
5. CTA cuối trang dẫn về `/lien-he/` hoặc công cụ miễn phí phù hợp.
6. Bài nền tảng "GEO là gì" (`/kien-thuc/geo-co-ban/geo-la-gi/`) là pillar thông tin của cả silo Kiến thức.

## 5. E-E-A-T: kế hoạch chứng minh uy tín

E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) là khung đánh giá chất lượng mà Google dùng trong hướng dẫn cho người đánh giá chất lượng tìm kiếm; không phải một điểm số hay thẻ kỹ thuật. Các nền tảng AI cũng ưu tiên nguồn đáng tin khi chọn trích dẫn. Vì GEO PLUS bán dịch vụ tư vấn tốn tiền, uy tín là yếu tố then chốt.

| Thành phần | Cần chứng minh | Việc cụ thể | Trạng thái |
| --- | --- | --- | --- |
| **Experience** (trải nghiệm thực) | Đã thực sự làm GEO | Case study có bối cảnh, việc đã làm, số liệu trước/sau; ảnh chụp bộ prompt kiểm thử; ghi rõ phương pháp | **Chưa có** (hiện là nội dung mẫu) |
| **Expertise** (chuyên môn) | Người viết hiểu nghề | Hồ sơ tác giả có tên, vai trò, kinh nghiệm; bài kỹ thuật đúng và cập nhật | Cần bổ sung tác giả thật |
| **Authoritativeness** (thẩm quyền) | Được người khác công nhận | Brand mention trên báo ngành, danh bạ; trích dẫn từ bên thứ ba; bài khách mời | Chưa có |
| **Trustworthiness** (độ tin cậy) | An toàn, minh bạch, liên hệ được | Pháp nhân, địa chỉ, SĐT, email thật; chính sách bảo mật/điều khoản; HTTPS; giá minh bạch; ngày cập nhật; nguồn trích dẫn; không cam kết quá đà | Một phần: có trang chính sách, còn thiếu thông tin pháp nhân thật |

**Tín hiệu E-E-A-T trên mỗi trang (bắt buộc với trang dịch vụ và bài kiến thức)**
- Tác giả hoặc đơn vị chịu trách nhiệm, có link tới hồ sơ.
- Ngày đăng và ngày cập nhật (`datePublished`, `dateModified`).
- Phương pháp thực hiện và phạm vi *không* làm.
- Nguồn trích dẫn kèm năm; số liệu nội bộ ghi rõ "ước tính nội bộ".
- Liên hệ thật ở footer; trang "Về chúng tôi" có đội ngũ thật.

**Cấm:** ảnh đội ngũ/khách hàng giả, đánh giá giả, logo khách hàng chưa được phép, `Review`/`aggregateRating` khi chưa có đánh giá thật.

## 6. Nghiên cứu từ khóa và phân vai trang

**Quy trình nghiên cứu (chưa thực hiện, cần làm)**
1. Thu thập từ khóa gốc từ: gợi ý tìm kiếm, "mọi người cũng hỏi", câu hỏi khách hay nhắn, đối thủ, Search Console (khi có).
2. Lấy volume, độ khó, xu hướng từ công cụ từ khóa; ghi nguồn và ngày lấy.
3. Gán mỗi từ khóa **một** trang đích theo ý định; từ khóa trùng ý định không tạo trang thứ hai.
4. Sắp ưu tiên theo: gần chuyển đổi, độ khó, khả năng cạnh tranh, năng lực nội dung.

**Phân vai trang (định hướng, chưa có số liệu nhu cầu)**

| Trang | Ý định | Nhóm truy vấn | Không làm |
| --- | --- | --- | --- |
| `/` | Điều hướng | GEO PLUS, GEO PLUS là ai | Không lặp giá, không liệt kê đủ dịch vụ |
| `/dich-vu-geo/` | Thương mại | dịch vụ GEO, giải pháp GEO cho doanh nghiệp | Không đi sâu Audit |
| `/dich-vu-geo/audit-ai-visibility/` | Thương mại cụ thể | audit AI visibility, kiểm tra hiện diện AI | Không lặp bảng giá chi tiết |
| `/bang-gia-geo/…` | Giao dịch | báo giá dịch vụ GEO, giá audit AI visibility | Giá chỉ lấy từ `src/data/pricing.mjs` |
| `/kien-thuc/…` | Thông tin | GEO là gì, llms.txt là gì, schema FAQ | Không bán hàng lộ liễu |
| `/lien-he/` | Giao dịch | liên hệ, tư vấn GEO | Chỉ form và cam kết phản hồi |

## 7. Chuẩn nội dung SEO và GEO

### 7.1. On-page SEO (mọi trang)

| Yếu tố | Chuẩn |
| --- | --- |
| Title | ≤ 60 ký tự, từ khóa chính đứng đầu, kết thúc bằng thương hiệu; khác mọi trang khác |
| Meta description | 120–160 ký tự, viết tay, nêu giá trị và hành động |
| H1 | Một H1, nói rõ chủ đề bằng ngôn ngữ khách hàng, không nhồi từ khóa |
| Heading | H2/H3 đúng thứ tự, không nhảy cấp |
| URL | Chữ thường, không dấu, nối bằng `-`, kết thúc `/`, ngắn và bền |
| Canonical | Tự trỏ chính trang đó; không canonical sang trang khác mục đích |
| Ảnh | `alt` mô tả thật, có `width`/`height`, `loading="lazy"` trừ ảnh đầu trang |
| Link | Anchor mô tả; ≥ 3 link nội bộ ngữ cảnh |
| Ngôn ngữ | `lang="vi"`, tiếng Việt có dấu, không lỗi chính tả |
| OG/Twitter | Có `og:title`, `og:description`, `og:image`, `twitter:card` |

### 7.2. Viết cho GEO (AI trích dẫn được)

1. **Answer-first:** đoạn trả lời 40–60 từ ngay dưới H1/H2 dạng câu hỏi, tự đứng độc lập.
2. **H2 dạng câu hỏi thật**, không tiêu đề mơ hồ.
3. **Thực thể nhất quán:** một cách gọi cho mỗi khái niệm; định nghĩa đầy đủ ở lần đầu.
4. **Cấu trúc dễ trích:** bảng `<table>`, danh sách `<ul>/<ol>`, bước đánh số.
5. **Số liệu có nguồn và năm**; không có nguồn thì ghi "ước tính nội bộ".
6. **FAQ thật** (4–8 câu, mỗi câu 40–80 từ), đồng bộ với JSON-LD từ cùng một nguồn dữ liệu.
7. **Nhắc tên thương hiệu đúng ngữ cảnh**, để một câu đứng riêng vẫn rõ "ai – làm gì – cho ai".
8. **Nội dung trong HTML**, phần gập dùng `<details>/<summary>`.
9. **Cập nhật định kỳ:** bài kiến thức rà soát mỗi 6 tháng, cập nhật `dateModified` khi nội dung thật sự đổi.

### 7.3. Mẫu brief cho một bài/trang

```
URL dự kiến:
Silo / cụm / vai trò (pillar hay cluster):
Từ khóa chính + 3–5 từ phụ:
Ý định: thông tin | thương mại | giao dịch
Người đọc & câu hỏi họ cần được trả lời:
Đoạn answer-first (40–60 từ):
Dàn ý H2 (dạng câu hỏi):
Bảng/danh sách cần có:
FAQ (4–8 câu):
Nguồn dẫn (kèm năm):
Tác giả / người duyệt chuyên môn:
Link nội bộ bắt buộc (lên pillar, ngang cụm, CTA):
Schema:
Tiêu chí xong: đạt checklist §7.1, §7.2 và AGENTS.md §11
```

## 8. Thực thể (Entity) và dữ liệu có cấu trúc

**Chiến lược thực thể**
- Thực thể gốc: tổ chức **GEO PLUS** (tên pháp nhân sẽ cập nhật khi xác nhận). Mô tả một câu thống nhất, dùng lặp lại ở Trang chủ, Về chúng tôi, schema `Organization`, `llms.txt`, hồ sơ mạng xã hội/danh bạ.
- Thực thể khái niệm: GEO, Audit AI Visibility, llms.txt, Schema, AI citation… — mỗi khái niệm có một trang/bài chính định nghĩa rõ, các trang khác liên kết về đó.
- `sameAs` trong `Organization` trỏ tới hồ sơ chính thức khi có (LinkedIn, Facebook, danh bạ doanh nghiệp). Chỉ thêm hồ sơ thật.
- Đồng bộ NAP (tên – địa chỉ – SĐT) giống nhau ở mọi nơi.

**Schema theo loại trang**

| Loại trang | Schema |
| --- | --- |
| Mọi trang | `BreadcrumbList` |
| Trang chủ | `Organization`, `WebSite` (+ `ProfessionalService`) |
| Hub / danh mục | `CollectionPage` + `ItemList` (chỉ URL đã phát hành) |
| Trang dịch vụ | `Service` (provider là Organization) + `FAQPage` nếu có FAQ |
| Bảng giá | `Offer` đúng với `pricing.mjs`, `priceCurrency: VND` |
| Bài kiến thức | `Article`/`TechArticle` có `author`, `datePublished`, `dateModified` |
| Liên hệ | `ContactPage` |

Quy tắc: schema phải khớp nội dung hiển thị; kiểm tra bằng Schema Markup Validator và Rich Results Test; không dùng `Review`/`aggregateRating` khi chưa có đánh giá thật. Lưu ý: Google đã thu hẹp hiển thị rich result cho FAQ, nhưng FAQPage vẫn hữu ích cho máy hiểu cấu trúc nội dung, nên giữ với điều kiện nội dung thật và khớp trang.

## 9. Nền tảng kỹ thuật

| Hạng mục | Chuẩn | Trạng thái |
| --- | --- | --- |
| HTML tĩnh, đủ nội dung không cần JS | Bắt buộc | Đã làm |
| Title, description, canonical, OG, Twitter, `lang`, một H1 | Mọi trang | Đã làm (`verify.mjs`) |
| `robots.txt` cho phép GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended; có dòng `Sitemap:` | Bắt buộc | Đã làm |
| `sitemap.xml` URL tuyệt đối, chỉ trang phát hành | Bắt buộc | Đã làm (38 URL) |
| `llms.txt` | Nên có, chi phí thấp | Đã làm; chưa có bằng chứng ảnh hưởng xếp hạng |
| Link nội bộ không chết, ảnh có `alt` | Bắt buộc | Đã làm (`verify.mjs`) |
| Breadcrumb hiển thị + schema | Mọi trang trừ trang chủ | Đã làm |
| Deploy tự động từ `main` | Nên có | Đã làm (GitHub Pages) |
| Domain chính thức, HTTPS, chuẩn hóa www/non-www | Bắt buộc trước khi công khai | **Chưa** |
| Redirect 301 khi đổi URL | Bắt buộc nếu đổi URL | **Chưa** (GitHub Pages không có redirect máy chủ) |
| Trang 404 hữu ích | Nên có | Cần kiểm tra |
| Core Web Vitals đạt ngưỡng "Tốt": LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (đo thực tế) | Nên đạt | **Chưa đo** |
| Search Console, Bing Webmaster, gửi sitemap | Bắt buộc | **Chưa** (cần domain) |
| Thông tin pháp nhân, email, SĐT, địa chỉ thật | Bắt buộc | **Chưa** (đang là mẫu) |
| Backend nhận form tư vấn | Bắt buộc để có chuyển đổi | **Chưa** |

Ghi chú về hiệu ứng: trang dùng GSAP/Three.js. Hiệu ứng nặng có thể ảnh hưởng LCP/INP; cần đo bằng PageSpeed/CrUX khi có domain, và tôn trọng `prefers-reduced-motion`.

## 10. Uy tín ngoài website (Off-page, Digital PR)

Mục tiêu: để AI và công cụ tìm kiếm thấy thương hiệu được nhắc nhất quán ở nguồn độc lập.

1. **Hồ sơ doanh nghiệp đồng bộ:** Google Business Profile (nếu phù hợp), LinkedIn, Facebook, danh bạ doanh nghiệp Việt Nam; cùng NAP và mô tả.
2. **Brand mention:** bài chuyên gia, nghiên cứu gốc, bình luận trên báo/diễn đàn ngành; ưu tiên nguồn có uy tín và liên quan.
3. **Tài sản dữ liệu gốc:** báo cáo/khảo sát của chính GEO PLUS (khi có dữ liệu thật) để người khác trích dẫn.
4. **Liên kết:** ưu tiên tự nhiên từ nội dung đáng trích; không mua bán liên kết, không PBN.
5. **Đánh giá thật** từ khách hàng, có sự đồng ý, mới đưa lên website và schema.

## 11. Đo lường

| Lớp | Chỉ số | Công cụ | Tần suất |
| --- | --- | --- | --- |
| SEO | Hiển thị, nhấp, CTR, vị trí theo trang/truy vấn; trang được lập chỉ mục | Search Console | Hằng tuần |
| Kỹ thuật | Core Web Vitals, lỗi thu thập, lỗi schema | PageSpeed/CrUX, Search Console | Hằng tháng |
| GEO | Tỷ lệ nhắc tên, có trích dẫn URL không, sắc thái, đối thủ xuất hiện | Bộ prompt chuẩn chạy tay hoặc công cụ theo dõi | Hằng tháng |
| Chuyển đổi | Form gửi, tỷ lệ trang dịch vụ → `/lien-he/` | Analytics (khi có) | Hằng tuần |

**Bộ prompt chuẩn:** 20–30 câu theo hành trình (tìm hiểu → so sánh → mua), chạy trên ChatGPT, Perplexity, Google AI Overviews, Gemini. Giữ nguyên bộ câu giữa các kỳ; chạy mỗi câu nhiều lần vì câu trả lời AI dao động; ghi ngày, nền tảng, kết quả. **Share of Voice** = số lần nhắc thương hiệu / tổng số lượt chạy.

## 12. Lộ trình 30–60–90 ngày

**Ngày 0–30: nền móng**
- Chốt domain, pháp nhân, thông tin liên hệ thật; bật HTTPS; chuẩn hóa www.
- Quyết định URL silo Hệ sinh thái (§3) và cấu hình redirect nếu đổi.
- Đăng ký Search Console, Bing Webmaster; gửi sitemap.
- Nối form tư vấn với nơi nhận thật.
- Làm nghiên cứu từ khóa (§6) và chạy baseline bộ prompt chuẩn.

**Ngày 31–60: nội dung và E-E-A-T**
- Hoàn thiện 4 trang dịch vụ + trang giá theo chuẩn §7.
- Viết cụm bài ưu tiên 1–3 trong bản đồ (chi phí, thời gian, vì sao không được nhắc, schema, llms.txt).
- Thêm hồ sơ tác giả thật, trang Về chúng tôi, phương pháp làm việc.
- Thay nội dung mẫu bằng case study thật (khi có sự đồng ý của khách).

**Ngày 61–90: uy tín và đo lường**
- Brand mention ngoài website, đồng bộ hồ sơ doanh nghiệp.
- Viết cụm bài ưu tiên 4–5; công cụ miễn phí hoạt động thật (hiện là demo).
- Báo cáo tháng: Search Console + Share of Voice; điều chỉnh nội dung theo dữ liệu.

## 13. Rủi ro và giới hạn

- Không kiểm soát được việc AI nhắc tên; kết quả thay đổi theo cập nhật của từng nền tảng và cần thời gian (thường tính bằng tháng).
- `llms.txt` chưa được các nền tảng lớn cam kết sử dụng; vẫn nên có vì rẻ.
- Nội dung do AI viết hàng loạt, thiếu trải nghiệm thật, dễ bị đánh giá thấp; mọi bài cần người chuyên môn duyệt.
- Số liệu giá, lộ trình trong demo là cấu hình thương mại nội bộ, cần xác nhận trước khi công khai.
- Hiệu ứng nặng có thể làm chậm trang; cần đo trước khi mở rộng.

## 14. Quyết định cần quản lý duyệt

1. Domain chính thức và tên pháp nhân hiển thị.
2. ~~URL nhóm ngành~~: đã chốt `/giai-phap-theo-nganh/<nganh>/` (07/12/2026). Khi lên domain thật cần cấu hình 301 từ `/giai-phap/<nganh>/`.
3. Duyệt mức giá, thời hạn và điều khoản các gói. Trong lúc chờ, staging hiện "Nhận báo giá" (`PRICING_APPROVED = false` trong `src/data/pricing.mjs`).
4. Nguồn case study thật và quy trình xin phép khách.
5. Người đứng tên tác giả cho bài kiến thức.
6. Công cụ miễn phí: làm thật (cần backend) hay giữ demo.

## 15. Thuật ngữ

| Thuật ngữ | Nghĩa |
| --- | --- |
| GEO | Generative Engine Optimization: tối ưu để công cụ AI tạo sinh nhắc tên và trích dẫn thương hiệu |
| AI Visibility | Mức độ thương hiệu xuất hiện trong câu trả lời của AI |
| Silo | Cấu trúc nhóm trang theo chủ đề, liên kết chặt trong nhóm |
| Pillar / Cluster | Trang trụ cột (rộng, thương mại) / bài hỗ trợ (hẹp, thông tin) trong một cụm chủ đề |
| Topical authority | Mức độ website được coi là nguồn đáng tin về một chủ đề do phủ chủ đề đầy đủ |
| E-E-A-T | Experience, Expertise, Authoritativeness, Trustworthiness |
| Entity | Thực thể (tổ chức, khái niệm, người) mà máy nhận diện được |
| Answer-first | Đặt câu trả lời trực diện ngay đầu mục |
| Share of Voice | Tỷ lệ lần thương hiệu được nhắc trên tổng lượt kiểm tra |
| NAP | Name – Address – Phone |
| llms.txt | Tệp bản đồ nội dung cho mô hình ngôn ngữ lớn |
