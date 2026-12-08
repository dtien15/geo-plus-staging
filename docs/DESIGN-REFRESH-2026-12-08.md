GATE: ERROR (consistency.mjs gave no report: Chrome exited early; check.mjs could not run: Chrome did not start).

# GEO PLUS — thiết kế lại và gộp dịch vụ, 08/12/2026

Loại website: dịch vụ tư vấn GEO cho doanh nghiệp (service / other).

## Hướng thiết kế và phạm vi

Giữ nhận diện xanh #0b57d0, trắng và xanh than, font Be Vietnam Pro / Bricolage Grotesque. Khung nội dung 1360px, khoảng đệm section 80px desktop / 48px mobile, nút mũi tên dùng chung. Giảm gradient, bóng đổ, khối bo tròn lặp lại, nền trang trí và các hiệu ứng làm nội dung bị ẩn. Hero vào nhẹ một lần; hình xuất hiện với thay đổi sắc độ nhỏ, tắt khi giảm chuyển động.

Giọng văn: rõ công việc, rõ tài liệu bàn giao, không hứa vị trí hay số lần được AI nhắc tên. Giữ nội dung đã chốt; chỉ điều chỉnh phần cần thiết do gộp dịch vụ và tiêu đề phù hợp bố cục.

| Nhóm trang | Bố cục và bước tiếp theo |
| --- | --- |
| Trang chủ | Giới thiệu + ví dụ tìm kiếm; vấn đề doanh nghiệp; nền tảng thông tin; ngành nghề; cách làm; chọn dịch vụ hoặc Audit |
| Dịch vụ | Hero chữ; danh sách bốn phạm vi theo hàng; bộ lọc; chọn theo hiện trạng; phối hợp; FAQ; tư vấn |
| Dịch vụ con | Phạm vi, tình huống, phù hợp, công việc và bàn giao, quy trình, chi phí, bài liên quan, FAQ |
| Audit | Giữ mô phỏng và nút chọn phạm vi; bỏ vòng lặp tự chạy làm khung trắng; ví dụ luôn có trạng thái tĩnh đầy đủ |
| Giải pháp theo ngành | Ảnh ngành trong hero và danh sách, tình huống theo ngành, bảng thông tin, dịch vụ phù hợp |
| Bảng giá | So sánh phạm vi và cách tính chi phí; tiếp tục hiện Nhận báo giá, không tự duyệt giá |
| Kiến thức | Danh sách bài và ảnh bìa; phần đọc giữ chiều dài dòng riêng, mục lục và nguồn |
| Case study | Giữ nhãn mẫu ở báo cáo/số liệu minh họa, không trình bày như kết quả khách hàng thật |
| Liên hệ | Cột hướng dẫn ngắn + form tên, website, email; FAQ, trạng thái demo đúng thực tế |

## Bốn dịch vụ và URL

- Audit AI Visibility: `/dich-vu-geo/audit-ai-visibility/`.
- GEO trọn gói: `/dich-vu-geo/goi-geo-tron-goi/`; PR và theo dõi nằm trong đề xuất phạm vi.
- Tối ưu nội dung cho AI: `/dich-vu-geo/toi-uu-noi-dung-cho-ai/`.
- Tối ưu kỹ thuật GEO: `/dich-vu-geo/schema-entity/`; gồm quyền truy cập, HTML, Schema/Entity, llms.txt khi phù hợp.

Ba URL dịch vụ cũ có trang chuyển hướng tương thích GitHub Pages, không xuất trong sitemap như trang nội dung độc lập. Trên hosting có hỗ trợ máy chủ, nên thay bằng HTTP 301. Menu chỉ còn bốn mục, bỏ Khởi điểm / Chủ lực. Cluster cũ chuyển về pillar tương ứng.

## Tài liệu và hình ảnh

Tái sử dụng hình và ảnh minh họa đã có trong dự án, không bổ sung ảnh khách hàng, nhân sự hay dự án thật. Các ảnh `geo-business-identity`, `geo-helpful-content`, `geo-independent-sources` và `industry-*` là minh họa tạo trước đó; không dùng như bằng chứng năng lực. Đồ họa báo cáo vẫn ghi MẪU vì có số liệu giả lập. Chưa có ảnh đội ngũ/dự án đã được doanh nghiệp cho phép sử dụng; cần thay bằng tư liệu thật khi có.

Không đặt thông tin liên hệ mới. Ẩn số điện thoại mẫu 0900 000 000 khỏi footer và Organization schema; không thay SITE bằng số có vẻ thật.

## Áp dụng skill và ngoại lệ theo yêu cầu dự án

Skill design-taste-frontend 2.5.1 được đọc và dùng cho hệ chữ, cạnh, nhịp đọc, giảm hộp lặp và tương tác nhẹ. Hero deal trả về hướng ảnh; điều chỉnh theo UI/hình sẵn có và yêu cầu giữ nội dung. Moment được deal: picture-develops, áp dụng nhẹ bằng progressive enhancement trong hệ component hiện có, không nhập toàn bộ kit.

Yêu cầu dự án được ưu tiên hơn các quy tắc khác của skill: giữ hai dòng ngành chạy độc lập, giữ nút hiện tại, nhịp 80/48 thay vì ép mỗi section cao đúng một màn hình, giữ URL/SEO và form demo. Không tuyên bố đạt toàn bộ quy chuẩn kit. Không dùng địa chỉ/email .example của kit cho doanh nghiệp.

Copy-lint: Trang chủ không có FAIL, giữ hai WARN: tiêu đề hai vế và dãy số trong UI ví dụ. Đây là nội dung đã chốt, số tham chiếu trong mô phỏng, không phải số liệu thành tích. Hub dịch vụ không có FAIL, một WARN về số thứ tự danh sách.

## Kiểm tra

Gate được chạy một lần nhưng Chrome trong sandbox không khởi động; giữ nguyên GATE: ERROR, không chạy lại gate theo hướng dẫn skill. Ảnh chụp độc lập bằng shoot.mjs chạy được khi cấp quyền khởi động Chrome. Báo cáo không coi ảnh chụp độc lập là GATE: PASS.

Kết quả kiểm tra bổ sung và triển khai được cập nhật sau vòng rà cuối.

Form vẫn chỉ xác thực tại trình duyệt, chưa có backend nhận yêu cầu. Site tiếp tục noindex trên GitHub Pages staging.

### Kết quả bổ sung sau khi sửa

- Build và verify: 35 trang HTML, 3.184 liên kết nội bộ, 78 ảnh, 89 khối JSON-LD hợp lệ. Đã kiểm tra cú pháp bốn tệp JavaScript được sửa.
- Ảnh chụp đầy đủ desktop 1440px và mobile 390px cho hub Dịch vụ, Audit, Kỹ thuật, Giải pháp, Bảng giá, Kiến thức, Case study, Liên hệ; Trang chủ có ảnh và lượt đo riêng. Đã xem lại các phần bị lỗi và chụp lại Audit, ngành, Case study sau sửa.
- Layout checker Trang chủ tại 1440×900, 1024×768, 820×1180, 768×1024, 390×844: không tràn ngang toàn trang. Tablet đã chuyển hero về một cột. Bảng so sánh trên mobile có vùng cuộn ngang riêng.
- Các lỗi thật đã xử lý từ lượt consistency: ảnh dòng ngành tải trước khi vào màn hình; bỏ reveal theo cuộn còn sót; không để nội dung Audit ẩn theo vòng lặp; tăng tương phản chữ nhỏ; sửa focus ring/skip link; tăng vùng chạm lên 44px; bỏ số điện thoại mẫu khỏi hiển thị/schema. Không dùng các sửa đổi này để tuyên bố đã chạy lại toàn bộ consistency.
- Perf (1 lượt mỗi kích thước, chỉ có giá trị tham khảo trên CPU của môi trường kiểm tra): khoảng 983–985 KiB tổng tải, 653 KiB ảnh, không request hỏng, không WebGL; LCP khoảng 0,48–0,64 giây và CLS 0–0,017. Không coi đây là Lighthouse hay số liệu người dùng thật.
- Perf còn FAIL ở số file font (12 file do các tập ký tự/độ đậm, khoảng 205 KiB) và ảnh nguồn lớn hơn kích thước thẻ ở một số vị trí. Giữ ảnh WebP sẵn có vì tổng ảnh chỉ 653 KiB, ảnh lớn nhất 128,8 KiB, cùng ảnh còn được dùng ở hero; chưa tạo bộ srcset riêng. Đây là bốn dòng FAIL tính trên hai kích thước, không tuyên bố perf PASS.

### Phân loại các phát hiện khác của skill

Lượt consistency Trang chủ trước vòng sửa ghi 117 FAIL / 73 WARN. Không xóa báo cáo hay sửa checker để đổi kết quả. Các nhóm còn khác quy chuẩn kit:

- `hero-screen`, `section-height`, `one-section`, `section-tile`, `one-heading`, `section-air`: checker nhận div bao toàn trang như một section; dự án giữ component hiện có và nhịp 80/48 theo yêu cầu, không ép mỗi section 1–2 màn hình.
- `container-edges`, `row-lines`, `split-pair`, `off-grid`, `marquee`: khung 1360 và các cột phụ, bố cục ảnh–chữ đảo chiều, hai rail tràn viền là chủ ý đã chốt. Header/footer giữ cùng khung. Lượt layout cuối còn đánh dấu edge-left và bleed-one-side do cách nhận diện div bao. Ba phát hiện spill 4px ở heading ngành trên tablet đã được sửa padding 28 thành 32.
- `no-visual`, `text-only`, `photo-set`: giữ các mục chữ về quy trình, FAQ, nguyên tắc và nội dung B2B hiện có; không thêm ảnh chỉ để đủ định mức ảnh mỗi màn hình của kit.
- `copy-headline`, `copy-headings`: tiêu đề tiếng Việt, dịch vụ và đối tượng được giải thích trong đoạn đầu; không thay toàn bộ nội dung đã chốt chỉ để khớp bộ từ của checker.
- `effect-kind`, `moment-none`, `button-styles`, `heading-scale`: giữ hai rail, các mô phỏng tư vấn và hệ nút đã chốt; dùng chuyển động nhẹ của component sẵn có, không nhập nguyên motion kit. Đây là phiên bản thích nghi theo brief, không phải bản triển khai nguyên kit.
- `text-contrast`: body đã được làm đậm hơn; màu thương hiệu xanh với chữ trắng vẫn theo chuẩn AA của dự án, trong khi checker yêu cầu AAA 7:1 cho body. Các dòng UI nhỏ không được tính như văn bản giải thích chính.
- Form tư vấn vẫn demo theo yêu cầu dự án; không thể đạt quy tắc form-send của skill cho website vận hành thật. Chưa có backend, dữ liệu doanh nghiệp/ảnh dự án và domain chính thức được xác nhận.

Không có waiver được thêm vào checker; các ngoại lệ nêu trên là quyết định theo brief, không phải trạng thái PASS của công cụ.

### Nhật ký FAIL nguyên bản từ lượt consistency (trước vòng sửa)

Danh sách này lưu nguyên nội dung để người rà sau phân biệt phát hiện thật đã xử lý và khác biệt với kit. Các ảnh crop và báo cáo máy đầy đủ nằm trong `.taste-skill/` trên máy, không đưa lên website.

**1440px**

- empty-visual: the picture industry-b2b.webp never loaded: its frame shows empty
- empty-visual: the picture industry-healthcare.webp never loaded: its frame shows empty
- empty-visual: the picture industry-property.webp never loaded: its frame shows empty
- empty-visual: the picture industry-retail.webp never loaded: its frame shows empty
- empty-visual: the picture industry-hospitality.webp never loaded: its frame shows empty
- marquee: a running line of text, cut mid-word at the edge of the screen in every still
- scroll-reveal: starts an animation (1.1 s) the moment it is scrolled into view (an IntersectionObserver)
- scroll-reveal: starts an animation (1.1 s) the moment it is scrolled into view (an IntersectionObserver)
- scroll-reveal: starts an animation (1.1 s) the moment it is scrolled into view (an IntersectionObserver)
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: pictures, effects and mocks cover 10% of this section; a feature section needs a visual (about 25% or more)
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- text-only: the section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)
- text-only: the closing section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)
- copy-headline: "Khách đang hỏi AI. Thương hiệu bạn có được tìm thấy?" does not name what is sold (dich vu geo cho doanh nghiep, dich, geo, cho, from flags); only the line under it does
- copy-headings: "AI nói sai về công ty bạn" names no product, part, place or section (4 headings like it; at most one brand line per page) (and 3 more like it: "Muốn làm nhưng không biế", "AI đang hiểu thương hiệu", "Nên bắt đầu từ đâu?")
- text-contrast: body text in #465d71 on #ffffff reads 6.85:1 (needs 7:1)
- text-contrast: body text in #4d6478 on #ffffff reads 6.16:1 (needs 7:1); 12 like it, like "Dù đăng bài đều, websi", "Sai lĩnh vực, sai địa ", "Chưa biết AI đang nói "
- text-contrast: a caption, label or muted line in #789090 on #ffffff reads 3.39:1 (needs 4.5:1)
- text-contrast: body text in #0c58b0 on #e6efff reads 5.98:1 (needs 7:1)
- text-contrast: a caption, label or muted line in #6c8190 on #ffffff reads 4.05:1 (needs 4.5:1)
- text-contrast: body text in #4d6478 on #f4f7fa reads 5.73:1 (needs 7:1); 3 like it, like "GEO PLUS viết các bài ", "GEO PLUS giúp doanh ng"
- text-contrast: a caption, label or muted line in #718597 on #ffffff reads 3.82:1 (needs 4.5:1)
- text-contrast: a caption, label or muted line in #597891 on #f4f7fa reads 4.32:1 (needs 4.5:1)
- text-contrast: a caption, label or muted line in #718597 on #f3f7fb reads 3.54:1 (needs 4.5:1); 2 like it, like "Tôi có thể tin vào điề"
- text-contrast: body text in #4d6478 on #f5f8fb reads 5.78:1 (needs 7:1)
- text-contrast: a caption, label or muted line in #748896 on #ffffff reads 3.68:1 (needs 4.5:1); 4 like it, like "AI mô tả đúng bạn làm ", "AI gắn đường dẫn về we", "Theo dõi khách truy cậ"
- text-contrast: body text in #e9f1ff on #0b57d0 reads 5.62:1 (needs 7:1)
- text-contrast: body text in #526a7b on #f4f7fa reads 5.27:1 (needs 7:1)
- effect-kind: a service page (--type) moves with the scroll: scroll libraries or timelines (ScrollTrigger, animation-timeline:view): effects fit tech, gaming and software pages and a product with a technical subject, never a place, shop or service page (house rule)
- section-tile: the section is 678px tall (0.75 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 678px of it and 222px of the next section, its heading "Từ lúc khách hỏi AI đến lúc ch" on screen
- section-tile: the section is 669px tall (0.74 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 669px of it and 231px of the next section, its heading "Làm GEO thì doanh nghiệp được " on screen
- section-tile: the section is 571px tall (0.63 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 571px of it and 329px of the next section, its heading "Khách mỗi ngành hỏi khác nhau." on screen
- section-tile: the section is 974px tall (1.08 screens at 1440x900), not one screen or two: the screen one screen on from its top (scroll 4937px) shows 74px of it and 357px of the next section, its heading "Làm việc với GEO PLUS thế nào?" on screen
- section-tile: the section is 357px tall (0.40 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 357px of it and 461px of the next section, its heading "Nên bắt đầu từ đâu?" on screen (and 1 more like it: "Nên bắt đầu từ đâu?")
- focus-visible: Tab stop 18, a "Xem dịch vụ Tối ưu nội dung cho AI": the focus lands on something you cannot see
- focus-visible: Tab stop 19, a "Xem dịch vụ Tối ưu kỹ thuật GEO": its focus change is faint: 2.62:1 against the ground, 3:1 needed
- focus-visible: Tab stop 20, a "Kiểm tra thương hiệu trên AI": its focus change is faint: 2.62:1 against the ground, 3:1 needed
- focus-visible: Tab stop 22, a "Xem cách GEO PLUS triển khai": the focus lands on something you cannot see
- hero-screen: the hero ends at 6879px on a 900px screen, 5979px below the fold: it ends at the fold, 1px either way (SR-1)
- section-height: the section is 662px tall (0.7 screens), 238px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- section-height: the section starts at 6879px, 321px above the screen grid (8 x 900px): sections start on whole screens (SR-2)
- section-height: the section starts at 77px, 77px below the screen grid (0 x 900px): sections start on whole screens (SR-2)
- section-height: the section's content does not fit it: its lowest content ends 630px below its top, past 590px (the section less 72px of bottom padding) (SR-2)
- section-air: a bottom border across 95% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)
- one-section: the screen at scroll 6300px (stride 7) shows 321px of section 2 and the content of 2 sections, over 24px each beside section 1: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- one-section: the screen at scroll 6640px (the top of section 2) shows 162px of section 1 and the content of 2 sections, over 24px each beside section 2: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- one-section: a <div> sits directly in <main>: every part of <main> is a <section> (SR-4)
- one-section: a band: a box 100% of the section wide on a ground of its own that holds only text: the section's own ground is the band (SR-4)
- one-section: a band: a box 90% of the section wide on a ground of its own that holds only text: the section's own ground is the band (and 2 more like it: "Làm GEO thì doanh nghiệp", "Doanh nghiệp hay hỏi gì ") (SR-4)
- one-heading: the hero holds an h2 (10): its heading is the h1, and an h2 opens the next section (SR-5)
- container-edges: the content of section 1 runs 0px from the left and 0px from the right (read from its outermost blocks: no .wrap): the page's container starts at 40px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)
- container-edges: the nav's content runs 40px from the left and 40px from the right: the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (and 2 more like it: "GEO PLUS GEO PLUS kiểm t", "GEO PLUS Menu Trang chủ ") (SR-6)
- container-edges: a <a> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
- container-edges: a <header> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (and 2 more like it: "GEO PLUS GEO PLUS kiểm t", "Khách đang hỏi AI. Thươn") (SR-6)
- container-edges: 4 text blocks start on a left line at x 790, 750px from the container's left: text starts on the container's left, or on one split line (x 617, 732, 847) (also "Khách không gõ vài chữ nữa.", "Họ hỏi AI cả câu dài.", "Khách hỏi AI như hỏi một người t") (SR-6)
- container-edges: the h2 starts 750px right of the container's left: every h1 and h2 starts on it, 2px either way (and 20 more like it: x 728, x 695, x 674) (SR-6)
- container-edges: "Khách mỗi ngành hỏi khác nhau.Cá" is set centred across 820px, over half the 1440px container: text that wide is set left (and 1 more like it: "GEO PLUS xây bộ câu hỏi ") (SR-6)
- container-edges: a box over half the container wide runs 72-1368px, not on the container's lines at 0-1440px (and 3 more like it: "✓ Được nhắc tên [1] webs", "GEO PLUS GEO PLUS kiểm t", "Dịch vụ GEO Tổng quan Dị") (SR-6)
- row-lines: a row of 6 items: its first item starts at -1834px, the container's left line at 0px; its last item ends at -4px, the container's right line at 1440px (2px either way) (SR-7)
- row-lines: a row of 2 items: its first item starts at 568px, the container's left line at 0px; its last item ends at 1368px, the container's right line at 1440px (2px either way) (SR-7)
- row-lines: a row of 6 items: its first item starts at 14px, the container's left line at 0px; its last item ends at 1844px, the container's right line at 1440px (2px either way) (and 4 more like it: "Bán lẻ & thương mại điện", "Website đẹp, bài nhiều, ", "01 · Kiểm tra hiện trạng") (SR-7)
- row-lines: a clipped carousel: 1 item cut at rest (SR-7)
- row-lines: a clipped carousel: 2 items cut at rest (SR-7)
- row-lines: a row item is cut by a frame round it: 244 x 230px of its 350 x 230px shows (SR-7)
- row-lines: a row item is cut by a frame round it: 273 x 230px of its 350 x 230px shows (SR-7)
- row-lines: a row item is cut by a frame round it: 225 x 230px of its 240 x 230px shows (SR-7)
- split-pair: the two columns of the split start 55px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8)
- split-pair: the two columns of the split start 55px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (and 1 more like it: "Làm GEO thì doanh nghiệp") (SR-8)
- split-pair: the split's left column starts with a picture or a box, not text: text left, the visual right, on every split (SR-8)
- split-pair: the split's left column starts with a picture or a box, not text: text left, the visual right, on every split (and 1 more like it: "GEO PLUS GEO PLUS kiểm t") (SR-8)
- split-pair: the split's columns are off the page's one pair of lines: its right column starts at x 1833, the first split's at 721; its right column starts at x 1833, on none of the split lines 610 (k=5), 732 (k=6), 854 (k=7) (SR-8)
- split-pair: the split's columns are off the page's one pair of lines: its right column starts at x 14, the first split's at 721; its right column starts at x 14, on none of the split lines 610 (k=5), 732 (k=6), 854 (k=7) (and 6 more like it: "GEO PLUS GEO PLUS kiểm t", "AI đang hiểuthương hiệu ", "Làm GEO thì doanh nghiệp") (SR-8)
- split-pair: the split does not run edge to edge on the container: its left column starts at -15px, the container's left at 0px; its right column ends at 3681px, the container's right at 1440px (SR-8)
- split-pair: the split does not run edge to edge on the container: its left column starts at -1834px, the container's left at 0px; its right column ends at 1862px, the container's right at 1440px (and 6 more like it: "Khách đang hỏi AI. Thươn", "VÍ DỤ KHÁCH HỎI AI✦“Phần", "AI đang hiểuthương hiệu ") (SR-8)

**390px**

- empty-visual: the picture industry-b2b.webp never loaded: its frame shows empty (and 1 more like it: "industry-b2b.webp")
- empty-visual: the picture industry-healthcare.webp never loaded: its frame shows empty (and 1 more like it: "industry-healthcare.webp")
- empty-visual: the picture industry-property.webp never loaded: its frame shows empty (and 1 more like it: "industry-property.webp")
- empty-visual: the picture industry-retail.webp never loaded: its frame shows empty
- empty-visual: the picture industry-hospitality.webp never loaded: its frame shows empty
- marquee: a running line of text, cut mid-word at the edge of the screen in every still
- marquee: a running line of text, cut mid-word at the edge of the screen in every still
- scroll-reveal: starts an animation (1.1 s) the moment it is scrolled into view (an IntersectionObserver)
- scroll-reveal: starts an animation (1.1 s) the moment it is scrolled into view (an IntersectionObserver)
- scroll-reveal: starts an animation (1.1 s) the moment it is scrolled into view (an IntersectionObserver)
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- no-visual: no picture, effect or mock in this section; a feature section needs a visual
- text-only: the section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)
- text-only: the closing section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)
- button-styles: 3 button styles on the page: pill, fill #0f2230 x1 ("Menu"); pill, fill #0b57d0 x2 ("Xem Dịch vụ GEO"); pill, fill #ffffff x5 ("Xem chúng tôi làm GEO thế nào")
- heading-scale: h3 headings in 5 sizes, 14px ("Du lịch & khách sạn") to 25px (x1.79)
- off-grid: left edge at 200.5px, 4.5px off a common edge of its section at 205px (16 elements)
- text-contrast: body text in #465d71 on #ffffff reads 6.85:1 (needs 7:1)
- text-contrast: body text in #4d6478 on #ffffff reads 6.16:1 (needs 7:1); 11 like it, like "Dù đăng bài đều, websi", "Sai lĩnh vực, sai địa ", "Chưa biết AI đang nói "
- text-contrast: a caption, label or muted line in #789090 on #ffffff reads 3.39:1 (needs 4.5:1)
- text-contrast: body text in #0c58b0 on #e6efff reads 5.98:1 (needs 7:1)
- text-contrast: a caption, label or muted line in #6c8190 on #ffffff reads 4.05:1 (needs 4.5:1)
- text-contrast: body text in #4d6478 on #f4f7fa reads 5.73:1 (needs 7:1); 2 like it, like "GEO PLUS viết các bài "
- text-contrast: a caption, label or muted line in #597891 on #f4f7fa reads 4.32:1 (needs 4.5:1)
- text-contrast: body text in #4d6478 on #f5f8fb reads 5.78:1 (needs 7:1)
- text-contrast: a caption, label or muted line in #748896 on #ffffff reads 3.68:1 (needs 4.5:1); 4 like it, like "AI mô tả đúng bạn làm ", "AI gắn đường dẫn về we", "Theo dõi khách truy cậ"
- text-contrast: body text in #e9f1ff on #0b57d0 reads 5.62:1 (needs 7:1)
- text-contrast: body text in #526a7b on #f4f7fa reads 5.27:1 (needs 7:1)
- section-tile: the section is 554px tall (0.66 screens at 390x844), shorter than the screen: its tile (the screen from its top) shows 554px of it and 290px of the next section, its heading "Nên bắt đầu từ đâu?" on screen
- 320px / off-viewport: at 320px wide it runs 9999px past the screen's left edge (cut there: the page clips what runs past it)
