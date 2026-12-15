---
name: geo-icon
description: Vẽ, thêm hoặc sửa icon minh họa cho website GEO PLUS theo kiểu chuẩn của dự án — ô kính bo góc màu sáng, nét trắng phát sáng, có chuyển động SVG/CSS, dừng khi ra khỏi màn hình. Dùng mỗi khi một trang trong website-geo-plus cần icon/hình minh họa nhỏ (thẻ dịch vụ, thẻ vấn đề, số liệu, bước quy trình, khung kêu gọi, case study…), khi người dùng nói "vẽ icon", "làm icon động", "icon xấu quá", "đổi icon trang X", kể cả khi không nhắc tên skill.
---

# Icon động GEO PLUS

Mọi icon minh họa trên website GEO PLUS dùng **một khuôn**: `geoIcon()` trong `src/components/geo-icons.mjs`. Không vẽ SVG riêng lẻ trong từng trang, không dùng icon tối màu trùng nền.

## Kiểu chuẩn (đã được duyệt trên trang chủ, 12/2026)

- Ô vuông bo góc 132×132 trong `viewBox="0 0 160 160"`, nền gradient sáng hơn nền navy của trang, viền mảnh màu sáng, một vệt sáng nhỏ góc trên trái.
- Hình bên trong vẽ nét trắng/màu sáng, dày 2.5–4px, đầu nét tròn. Một huy hiệu (dấu tích, X, cảnh báo, khiên) khi cần nhấn ý.
- **Mỗi icon có chuyển động kể đúng việc nó nói** (quét, gõ, mọc lên, tự vẽ, bật ra, lắc…), lặp nhẹ 2–4 giây. Không chuyển động trang trí vô nghĩa.
- Mỗi icon trong cùng một hàng một màu khác nhau. Màu theo ý nghĩa: `rose` = lỗi/không được nhắc, `amber` = cảnh báo/tăng trưởng, `teal` = đo lường/kết quả, `violet` = kỹ thuật/code, `blue` = mặc định/kiểm tra.

## Cách dùng

```js
import { geoIcon } from '../components/geo-icons.mjs'; // trong src/pages; trong src/components là './geo-icons.mjs'
geoIcon('audit', { hue: 'blue', cls: 'wy-svg' }) // trả chuỗi <svg class="gi-svg wy-svg">…
```

- `cls`: giữ lớp kích thước cũ của vị trí đặt icon (`wy-svg`, `us-svg`, `pf-svg`, `pc-svg`, `gx-st gx-st-a`…) để khung bên ngoài không đổi cỡ.
- Trang có icon phải nạp **cả hai** file: `<link rel="stylesheet" href="/assets/geo-icons.css">` trong `head` và `<script src="/assets/geo-icons.js" defer></script>` trong `scripts` của `renderLayout`.
- Lớp gốc luôn bắt đầu bằng `gi-svg` (để `unifyArt` ở trang chủ không đổi màu icon).

## Icon có sẵn (`GEO_ICON_NAMES`)

| Tên | Hình và chuyển động | Đang dùng ở |
| --- | --- | --- |
| `audit` | tài liệu, vạch quét chạy dọc, kính lúp dò | Quy trình 01 |
| `code` | cửa sổ `</>`, dòng code tự gõ, bánh răng quay | Quy trình 02 |
| `chart` | cột mọc lên, đường xu hướng tự vẽ, điểm cuối nhấp nháy | Quy trình 03 |
| `rocket` | tên lửa lơ lửng, lửa phụt, vệ tinh quay quanh | Quy trình 04 |
| `site-check` | cửa sổ trình duyệt, khối nội dung sáng dần, dấu tích bật ra | Số liệu, case du lịch |
| `chat-run` | hai bong chat, ba chấm đang gõ | Số liệu |
| `network` | nút trung tâm nối nút vệ tinh, dữ liệu chạy trên dây | Số liệu |
| `unseen` | tài liệu đang quét, huy hiệu X lắc | Thẻ vấn đề 1 |
| `wrong-answer` | bong chat có dòng bị nhiễu đỏ, tam giác cảnh báo | Thẻ vấn đề 2 |
| `compass` | la bàn, kim dao tìm hướng | Thẻ vấn đề 3 |
| `checklist` | bảng kiểm, dấu tích lần lượt hiện | Vì sao chọn 1 |
| `files` | chồng tệp, dòng sáng dần, dấu tích | Vì sao chọn 2, case B2B |
| `report-shield` | biểu đồ cột, khiên bảo chứng lơ lửng | Vì sao chọn 3 |
| `ai-spark` | bong chat với ngôi sao AI toả sáng | (chưa dùng) |
| `lens-trend` | kính lúp chứa đường tăng trưởng tự vẽ | Case TMĐT |

Dùng lại icon có sẵn trước; chỉ vẽ mới khi không icon nào nói đúng ý.

## Thêm icon mới

1. Thêm một hàm vào `GLYPHS` trong `geo-icons.mjs`: `(p, u) => ({ defs, body })`.
   - `p` là bảng màu (`p.inner` nền khối bên trong, `p.line` nét sáng, `p.acc` màu nhấn, `p.soft` màu rất nhạt, `p.t1` nền ô). Không viết mã màu cứng trừ `#fff` và màu huy hiệu cố định.
   - Mọi `id` trong `defs` phải có tiền tố `${u}-` (để hai icon giống nhau trên một trang không trùng id).
   - Hình nằm trong vùng 30–130, chừa viền ô.
2. Chuyển động chỉ dùng lớp có sẵn trong `src/assets/geo-icons.css`:
   `gi-scan` quét dọc · `gi-hl` nét sáng dần (path có stroke) · `gi-hl-f` khối sáng dần · `gi-lens` kính lúp dò · `gi-spin` / `gi-spin-slow` quay · `gi-flow` dữ liệu chạy trên đường nét đứt · `gi-blink` con trỏ · `gi-typ` dòng tự gõ · `gi-grow` cột mọc · `gi-draw` đường tự vẽ (dài ≤110) · `gi-check` dấu tích tự vẽ (dài ≤30) · `gi-ping` vòng lan · `gi-bob` lơ lửng · `gi-flick` lửa · `gi-tw` sao lấp lánh · `gi-tw-big` sao lớn xoay · `gi-pop` bật ra · `gi-dot` chấm nhảy · `gi-shake` lắc · `gi-glitch` nhiễu đỏ · `gi-pulse` phập phồng · `gi-wobble` kim dao quanh tâm (80,80).
   Lệch nhịp bằng `gi-d1`…`gi-d5`. Cần kiểu chuyển động mới thì thêm lớp `gi-*` + `@keyframes gi-*` vào `geo-icons.css`, không viết CSS chuyển động trong file trang.
3. Cập nhật bảng "Icon có sẵn" ở trên.

## Bắt buộc

- **Xem trước rồi mới đưa vào code** khi vẽ icon mới hoặc đổi kiểu: vẽ bản mẫu (widget xem trước trên nền navy giống trang) cho người dùng duyệt trước.
- Khối HTML động khác (ví dụ thẻ minh họa AI trả lời ở khung kêu gọi trang chủ) gắn `data-gi-live` để `geo-icons.js` dừng nó khi ra khỏi màn hình; CSS dừng bằng `:not(.gi-live) *{animation-play-state:paused}`.
- Chuyển động chỉ chạy khi icon trong màn hình (`geo-icons.js` gắn `.gi-live`), dừng khi ẩn tab; `prefers-reduced-motion` thì đứng yên — đã có sẵn, đừng gỡ.
- Icon là trang trí: luôn `aria-hidden="true"`; nội dung quan trọng nằm ở chữ bên cạnh.
- Không thêm thư viện, không dùng ảnh PNG/GIF cho icon.
- Xong thì `npm run build && npm test`, chụp ở 1440px và 390px xem icon có bị cắt, quá nhỏ hay trùng màu nền không.
