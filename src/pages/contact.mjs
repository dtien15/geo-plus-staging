import { SITE } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxSection, pxFaq } from '../components/px.mjs';

/* Trang /lien-he/ (phan cua Tien): form tu van lay ten, website, email.
   Ban demo: chi kiem tra phia trinh duyet, chua gui du lieu di dau. */

const brand = SITE.brandName;

/* FAQ truoc khi lien he: answerHtml hien thi (co link), answer (chu thuan) dung cho FAQPage. */
const CONTACT_FAQS = [
  {
    question: 'Cần chuẩn bị gì trước buổi trao đổi?',
    answerHtml: 'Website, mục tiêu kinh doanh, nhóm sản phẩm hoặc dịch vụ ưu tiên, thị trường và người phụ trách phía doanh nghiệp. Nếu đã có báo cáo SEO, dữ liệu Search Console hoặc danh sách đối thủ, hãy gửi kèm để buổi trao đổi đi thẳng vào vấn đề của website.',
  },
  {
    question: 'Chưa biết nên làm hạng mục nào thì bắt đầu từ đâu?',
    answerHtml: 'Nếu chưa rõ hiện trạng, nên bắt đầu bằng <a href="/dich-vu-geo/audit-ai-visibility/">dịch vụ Audit AI Visibility</a> để biết thương hiệu đang được AI mô tả thế nào và website có rào cản gì. Kết quả audit giúp chọn hạng mục ưu tiên thay vì triển khai dàn trải.',
  },
  {
    question: 'Báo giá được tính theo yếu tố nào?',
    answerHtml: 'Theo số URL cần xử lý, nền tảng kỹ thuật, khối lượng nội dung, số thị trường và phần việc đội ngũ của bạn tự thực hiện. Bạn có thể xem <a href="/bang-gia-geo/">bảng giá GEO</a> để tham khảo mức khởi điểm của từng gói trước khi trao đổi.',
  },
  {
    question: `${brand} có cam kết thương hiệu được AI nhắc tên không?`,
    answerHtml: `Không. Câu trả lời của AI thay đổi theo câu hỏi, nguồn dữ liệu và thời điểm. ${brand} cam kết phạm vi công việc, đầu ra bàn giao và cách đo nhất quán trên cùng một bộ câu hỏi, để bạn thấy rõ thay đổi qua từng kỳ.`,
  },
].map((f) => ({ ...f, answer: f.answerHtml.replace(/<[^>]+>/g, '') }));

export function renderContactPage() {
  const content = `<div class="tp">
<section class="c-hero" aria-labelledby="h1">
    <div class="wrap">

      <div class="contact">
        <div class="contact-copy">
          <span class="tag"><i></i>Liên hệ &amp; đặt lịch</span>
          <h1 id="h1">Nhận <span>tư vấn</span> và báo giá dịch vụ GEO</h1>
          <p class="intro">Để lại thông tin, chúng tôi sẽ liên hệ lại để trao đổi nhu cầu và gửi báo giá phù hợp với website của bạn.</p>

          <div>
            <div class="c-prev" aria-hidden="true">
              <div class="cp-top"><div><b>Báo cáo AI Visibility</b><small>website-cua-ban.vn · 4 nền tảng</small></div><span class="rp-badge">MẪU</span></div>
              <div class="cp-body">
                <div class="gauge"><span><i><b>58</b><small>/ 100</small></i></span></div>
                <div class="cp-eng">
                  <div>ChatGPT<i class="mk y"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div>
                  <div>AI Overviews<i class="mk n"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i></div>
                  <div>Perplexity<i class="mk y"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div>
                  <div>Gemini<i class="mk n"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i></div>
                </div>
              </div>
              <div class="cp-note"><i></i>Bạn nhận bản đầy đủ sau buổi audit, kèm danh sách vấn đề và lộ trình.</div>
            </div>

            <h2 class="sr-only">Sau khi gửi yêu cầu</h2>
            <ol class="next">
              <li><div><b>Chúng tôi nhận yêu cầu</b><span>Thông tin của bạn được chuyển tới người phụ trách tư vấn.</span></div></li>
              <li><div><b>Liên hệ lại để trao đổi</b><span>Hỏi về mục tiêu, ngành hàng và đối thủ của bạn.</span></div></li>
              <li><div><b>Gửi đề xuất và báo giá</b><span>Phù hợp với quy mô website và nhu cầu thực tế.</span></div></li>
            </ol>
          </div>
        </div>

        <form class="lead-form" id="lead-form" novalidate aria-labelledby="h-form">
          <div class="form-head">
            <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg></i>
            <h2 id="h-form">Gửi yêu cầu tư vấn</h2>
          </div>
          <p class="formsub">Ba ô dưới đây, mất chưa đến một phút.</p>

          <div class="field">
            <label for="name">Họ và tên <em aria-hidden="true">*</em></label>
            <div class="inp">
              <input id="name" name="name" type="text" autocomplete="name" placeholder="Nguyễn Văn A" required aria-describedby="name-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
            </div>
            <div class="error" id="name-err">Vui lòng nhập họ và tên.</div>
          </div>

          <div class="field">
            <label for="website">Website <em aria-hidden="true">*</em></label>
            <div class="inp">
              <input id="website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="vidu.com" required aria-describedby="website-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
            </div>
            <div class="error" id="website-err">Vui lòng nhập địa chỉ website hợp lệ, ví dụ vidu.com.</div>
          </div>

          <div class="field">
            <label for="contact">Email <em aria-hidden="true">*</em></label>
            <div class="inp">
              <input id="contact" name="email" type="email" inputmode="email" autocomplete="email" placeholder="ban@congty.com" required aria-describedby="contact-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
            </div>
            <div class="error" id="contact-err">Vui lòng nhập email hợp lệ.</div>
          </div>

          <button class="tbtn block" type="submit">Gửi yêu cầu tư vấn <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>

          <div class="form-ok" id="form-ok" role="status">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>
            <div>Đã kiểm tra thông tin hợp lệ. Biểu mẫu đang ở chế độ xem trước nên thông tin chưa được gửi đi. Bạn có thể liên hệ trực tiếp qua email hoặc số điện thoại ở cuối trang.</div>
          </div>
        </form>
      </div>
    </div>
  </section>
  <div class="px px-embed">${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(CONTACT_FAQS, { title: 'Trước khi gửi yêu cầu', lead: 'Những câu hỏi thường gặp khi doanh nghiệp liên hệ lần đầu.', ask: '' }) })}</div>
</div>`;

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Liên hệ & đặt lịch tư vấn GEO',
    url: absoluteUrl('/lien-he/'),
    inLanguage: 'vi-VN',
    about: { '@type': 'Organization', name: brand, url: absoluteUrl('/'), ...(SITE.email ? { email: SITE.email } : {}), telephone: SITE.phone },
  };

  return renderLayout({
    title: `Liên hệ & đặt lịch tư vấn GEO | ${brand}`,
    description: `Để lại tên, website và email để nhận tư vấn và báo giá dịch vụ GEO, audit AI visibility từ ${brand}.`,
    canonicalPath: '/lien-he/',
    activePath: '/lien-he/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Liên hệ & đặt lịch', href: '/lien-he/' },
    ],
    schemas: [contactSchema, buildFaqSchema(CONTACT_FAQS)],
    scripts: `
  <script src="/assets/tien/contact-form.js" defer></script>`,
    content,
  });
}
