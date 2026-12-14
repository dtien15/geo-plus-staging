# API nhận lead cho CRM (hợp đồng với form `/lien-he/` và popup tư vấn)

Website (tĩnh, GitHub Pages) gọi trực tiếp API này từ trình duyệt. Bật bằng biến build `LEAD_ENDPOINT`;
để trống thì form và popup chỉ là bản thử nghiệm và không gửi gì.

```
LEAD_ENDPOINT=https://crm.example.com/api/leads npm run build
```

## Request
`POST {LEAD_ENDPOINT}` · `Content-Type: application/json`

| Trường | Kiểu | Bắt buộc | Ghi chú |
| --- | --- | --- | --- |
| `name` | string | có | ≥ 2 ký tự |
| `phone` | string | một trong `phone`/`email` | dạng người nhập (`0901 234 567`, `+84…`); CRM tự chuẩn hóa |
| `email` | string | một trong `phone`/`email` | |
| `website` | string | không | có thể rỗng (khách chưa có website) |
| `source` | string | có | `website-lien-he` (form Liên hệ) hoặc `website-popup` (popup tư vấn) |
| `need` | string | không | chỉ popup gửi: dịch vụ suy ra từ trang khách đang xem; CRM hiện chưa lưu trường này |
| `page_url` | string | có | URL trang gửi form |
| `submitted_at` | string | có | ISO 8601, giờ trình duyệt |

## Response
- `2xx` (vd `201`) = đã lưu. Website mới hiện "Đã gửi yêu cầu".
- Khác `2xx` hoặc lỗi mạng = website báo "Chưa gửi được", giữ nguyên dữ liệu khách nhập.

## Phía CRM cần làm
1. **CORS:** cho phép origin của site (`https://dtien15.github.io` khi staging, domain thật khi lên chính thức); cho phép `POST` + header `Content-Type`; trả đúng cho preflight `OPTIONS`.
2. **Xác thực lại phía server:** có `name`, và ít nhất `phone` hoặc `email`; giới hạn độ dài; không tin dữ liệu trình duyệt.
3. **Chống spam:** giới hạn tần suất theo IP. Form đã có ô bẫy bot `company_url` ở trình duyệt (không gửi lên API).
4. Không đặt khóa bí mật trong request: đây là endpoint công khai, chỉ nhận lead.

## Đã triển khai ở CRM
Dự án `Công cụ đánh giá domain GEO` (CRM) đã có endpoint này: `POST /api/intake/lead` (`server/crm/controllers/intake.ts`, có test `server/intake.test.ts`).
- Bật bằng biến môi trường của CRM: `INTAKE_ORIGINS=https://dtien15.github.io` (nhiều origin cách nhau dấu phẩy; trống = tắt).
- Thành công trả `201`; lead vào bảng Khách tiềm năng với nguồn "Website GEO PLUS", tự chấm điểm, chia người phụ trách, tạo việc gọi lại.
- Giới hạn 10 lần/giờ/IP. Dữ liệu được kiểm tra lại ở server.
- CRM phải có địa chỉ **HTTPS công khai** thì website trên GitHub Pages mới gọi được (không gọi được `127.0.0.1`).
- Phía website: đặt `LEAD_ENDPOINT` = `https://<tên-miền-crm>/api/intake/lead` trong GitHub → Settings → Secrets and variables → Actions → Variables.
