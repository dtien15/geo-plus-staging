import { SITE } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxSection, pxFaq } from '../components/px.mjs';
import { LEAD_ENDPOINT } from '../data/deployment.mjs';

/* Trang /lien-he/ (phan cua Tien): form tu van lay ten, SDT, email (can mot trong hai), website tuy chon.
   Ban demo: chi kiem tra phia trinh duyet, chua gui du lieu di dau.
   Moi cau chu tren trang phai noi dung su that do (khong noi "da nhan yeu cau").
   Khi co backend that: dat FORM_LIVE = true va sua lai cac cau co nhanh FORM_LIVE. */
const FORM_LIVE = Boolean(LEAD_ENDPOINT); // tu bat khi build co LEAD_ENDPOINT

const brand = SITE.brandName;

/* FAQ truoc khi lien he: answerHtml hien thi (co link), answer (chu thuan) dung cho FAQPage. */
const CONTACT_FAQS = [
  {
    question: 'Cần chuẩn bị gì trước buổi trao đổi?',
    answerHtml: 'Website, mục tiêu kinh doanh, nhóm sản phẩm hoặc dịch vụ ưu tiên, thị trường và người phụ trách phía doanh nghiệp. Nếu có báo cáo tìm kiếm hoặc danh sách đối thủ, bạn có thể chuẩn bị trước cho buổi trao đổi; chưa có vẫn có thể bắt đầu.',
  },
  {
    question: 'Chưa biết nên làm hạng mục nào thì bắt đầu từ đâu?',
    answerHtml: 'Nếu chưa rõ hiện trạng, nên bắt đầu bằng <a href="/dich-vu-geo/audit-ai-visibility/">dịch vụ Audit AI Visibility</a> để biết thương hiệu đang được AI mô tả thế nào và website có rào cản gì. Kết quả audit giúp chọn hạng mục ưu tiên thay vì triển khai dàn trải.',
  },
  {
    question: 'Chi phí phụ thuộc vào những yếu tố nào?',
    answerHtml: 'Theo số trang cần xử lý, nền tảng kỹ thuật, khối lượng nội dung, số thị trường và phần việc đội ngũ của bạn tự làm. Bạn có thể xem <a href="/bang-gia-geo/">bảng giá GEO</a> để biết mỗi gói gồm những việc gì trước khi trao đổi.',
  },
  {
    question: `${brand} có cam kết thương hiệu được AI nhắc tên không?`,
    answerHtml: `Không. Câu trả lời của AI thay đổi theo câu hỏi, nguồn dữ liệu và thời điểm. ${brand} cam kết phạm vi công việc, tài liệu bàn giao và cách đo nhất quán trên cùng một bộ câu hỏi, để bạn thấy rõ thay đổi qua từng kỳ.`,
  },
].map((f) => ({ ...f, answer: f.answerHtml.replace(/<[^>]+>/g, '') }));

export function renderContactPage() {
  const content = `<div class="tp">
<section class="c-hero gp-tech-hero" aria-labelledby="h1">
    <canvas class="hv-canvas" aria-hidden="true"></canvas>
    <div class="wrap">

      <div class="contact">
        <div class="contact-copy">
          <h1 id="h1">Nhận <span>tư vấn</span> và báo giá dịch vụ GEO</h1>
          <p class="intro">${FORM_LIVE
            ? 'Để lại thông tin, chúng tôi sẽ liên hệ lại để trao đổi nhu cầu và gửi báo giá phù hợp với website của bạn.'
            : 'Chúng tôi tư vấn và gửi báo giá dịch vụ GEO theo đúng website của bạn. Trang này đang là bản thử nghiệm: biểu mẫu bên cạnh mới kiểm tra thông tin bạn nhập, <b>chưa gửi đến đội ngũ</b>.'}</p>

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

            <h2 class="sr-only">Khi dịch vụ được tiếp nhận chính thức, các bước tiếp theo là gì?</h2>
            <ol class="next">
              <li><div><b>Trao đổi nhu cầu</b><span>Mục tiêu, ngành hàng và đối thủ bạn quan tâm.</span></div></li>
              <li><div><b>Xem hiện trạng website</b><span>Chúng tôi xem nhanh website trước khi đề xuất.</span></div></li>
              <li><div><b>Gửi đề xuất và báo giá</b><span>Theo quy mô website và nhu cầu thực tế của bạn.</span></div></li>
            </ol>
            <p class="px-byline">Xem trước <a href="/dich-vu-geo/">4 dịch vụ GEO</a> hoặc tìm hiểu <a href="/ve-chung-toi/">nguyên tắc làm việc của ${escapeHtml(brand)}</a>.</p>
          </div>
        </div>

        <form class="lead-form" id="lead-form" novalidate${FORM_LIVE ? ` data-endpoint="${escapeHtml(LEAD_ENDPOINT)}"` : ''} aria-labelledby="h-form">
          <div class="form-head">
            <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg></i>
            <h2 id="h-form">Thông tin để trao đổi tư vấn</h2>
          </div>
          <p class="formsub">${FORM_LIVE ? 'Mất chưa đến một phút, chưa có website cũng không sao.' : 'Bản thử nghiệm: thông tin chỉ được kiểm tra trên trình duyệt của bạn, chưa được gửi hay lưu lại.'}</p>

          <div class="field">
            <label for="name">Họ và tên <em aria-hidden="true">*</em></label>
            <div class="inp">
              <input id="name" name="name" type="text" autocomplete="name" placeholder="Nguyễn Văn A" required aria-describedby="name-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
            </div>
            <div class="error" id="name-err">Vui lòng nhập họ và tên.</div>
          </div>

          <div class="field">
            <label for="phone">Số điện thoại</label>
            <div class="inp">
              <input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="0901 234 567" aria-describedby="phone-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>
            </div>
            <div class="error" id="phone-err">Vui lòng nhập số điện thoại hợp lệ, ví dụ 0901234567.</div>
          </div>

          <div class="field">
            <label for="contact">Email</label>
            <div class="inp">
              <input id="contact" name="email" type="email" inputmode="email" autocomplete="email" placeholder="ban@congty.com" aria-describedby="contact-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
            </div>
            <div class="error" id="contact-err">Vui lòng nhập email hợp lệ.</div>
          </div>
          <p class="formsub" id="either-err" role="alert" hidden style="color:#b3261e;margin:-6px 0 14px">Vui lòng nhập ít nhất số điện thoại hoặc email để chúng tôi liên hệ lại.</p>
          <p class="formsub" style="margin:-6px 0 14px">Chỉ cần điền một trong hai: số điện thoại hoặc email.</p>

          <div class="field">
            <label for="website">Website <span style="font-weight:400;opacity:.7">(nếu có)</span></label>
            <div class="inp">
              <input id="website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="vidu.com" aria-describedby="website-err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
            </div>
            <div class="error" id="website-err">Địa chỉ website chưa đúng, ví dụ vidu.com. Chưa có website thì để trống.</div>
          </div>

          <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">
            <label for="company-url">Để trống ô này</label>
            <input id="company-url" name="company_url" type="text" tabindex="-1" autocomplete="off">
          </div>

          <button class="tbtn block" type="submit">${FORM_LIVE ? 'Gửi yêu cầu tư vấn' : 'Kiểm tra thông tin'} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>

          <p class="formsub" id="send-err" role="alert" hidden style="color:#b3261e;margin:12px 0 0">Chưa gửi được yêu cầu. Vui lòng thử lại sau ít phút hoặc liên hệ qua email trên trang.</p>
          <div class="form-ok" id="form-ok" role="status">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>
            <div>${FORM_LIVE
              ? 'Đã gửi yêu cầu. Chúng tôi sẽ liên hệ lại với bạn.'
              : 'Thông tin hợp lệ. Đây là bản thử nghiệm nên thông tin <b>chưa được gửi đi</b> và đội ngũ chưa nhận được yêu cầu này.'}</div>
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
    description: `Trang liên hệ để nhận tư vấn và báo giá dịch vụ GEO, Audit AI Visibility từ ${brand}: quy trình tư vấn và những câu hỏi thường gặp trước khi bắt đầu.`,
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
