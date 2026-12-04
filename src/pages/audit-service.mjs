import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { TIEN_HEAD } from './tien-assets.mjs';

/* Trang /dich-vu-geo/audit-ai-visibility/ (phan cua Tien).
   Ba phan chinh: #pham-vi (pham vi kiem tra), #quy-trinh (quy trinh), #ket-qua (ket qua khach nhan duoc).
   FAQ hien thi va FAQPage schema cung sinh tu AUDIT_FAQS nen luon khop nhau. */

const brand = SITE.brandName;
const AUDIT_SERVICE = GEO_SERVICES.find((s) => s.slug === 'audit-ai-visibility');
const AUDIT_PRICE_HREF = AUDIT_SERVICE.priceHref;

const AUDIT_FAQS = [
  {
    question: 'Audit AI Visibility là gì?',
    answer: 'Audit AI Visibility là việc kiểm tra xem thương hiệu có được các công cụ AI như ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc đến và trích dẫn khi khách hàng hỏi về lĩnh vực của bạn hay không, tìm nguyên nhân và đề xuất việc cần làm.',
  },
  {
    question: 'Audit AI Visibility khác gì audit SEO thông thường?',
    answer: 'Audit SEO tập trung vào thứ hạng trên trang kết quả Google. Audit AI Visibility kiểm tra thương hiệu có xuất hiện trong câu trả lời do AI tạo ra hay không, và rà soát thêm các yếu tố riêng của AI như quyền truy cập của AI crawler, llms.txt, entity và brand mention.',
  },
  {
    question: 'Tôi cần chuẩn bị gì để bắt đầu?',
    answer: 'Chỉ cần địa chỉ website và email hoặc số điện thoại. Nếu có, bạn gửi thêm danh sách đối thủ và những câu hỏi khách hàng hay hỏi để bộ câu hỏi kiểm tra sát thực tế hơn.',
  },
  {
    question: 'Audit kiểm tra trên những nền tảng AI nào?',
    answer: 'Audit kiểm tra trên ChatGPT, Google AI Overviews, Perplexity và Gemini.',
  },
  {
    question: 'Chi phí audit AI visibility là bao nhiêu?',
    ...(isLiveHref(AUDIT_PRICE_HREF)
      ? {
          answer: 'Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn có thể xem trang bảng giá audit AI visibility hoặc để lại thông tin để nhận báo giá.',
          answerHtml: `Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn có thể xem trang <a href="${AUDIT_PRICE_HREF}">bảng giá audit AI visibility</a> hoặc <a href="/lien-he/">để lại thông tin</a> để nhận báo giá.`,
        }
      : {
          answer: 'Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn để lại tên, website và email hoặc số điện thoại, chúng tôi sẽ gửi báo giá riêng cho website của bạn.',
          answerHtml: 'Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn <a href="/lien-he/">để lại tên, website và email hoặc số điện thoại</a>, chúng tôi sẽ gửi báo giá riêng cho website của bạn.',
        }),
  },
  {
    question: `Sau khi audit, ${brand} có hỗ trợ triển khai không?`,
    answer: `Có. Bạn có thể tự triển khai theo lộ trình trong báo cáo, hoặc để ${brand} thực hiện qua gói GEO trọn gói hay từng dịch vụ riêng như tối ưu nội dung cho AI, schema và entity, llms.txt và crawl AI.`,
    answerHtml: `Có. Bạn có thể tự triển khai theo lộ trình trong báo cáo, hoặc để ${escapeHtml(brand)} thực hiện qua <a href="/dich-vu-geo/goi-geo-tron-goi/">gói GEO trọn gói</a> hay từng dịch vụ riêng như <a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">tối ưu nội dung cho AI</a>, <a href="/dich-vu-geo/schema-entity/">schema và entity</a>, <a href="/dich-vu-geo/llms-txt-crawl-ai/">llms.txt và crawl AI</a>.`,
  },
];

const SCOPE_ITEMS = [
  'Kiểm tra hiện diện trên các AI engine',
  'Kiểm tra khả năng crawl của AI (robots.txt, llms.txt)',
  'Đánh giá nội dung dễ được trích dẫn',
  'Kiểm tra schema và entity',
  'Đánh giá brand mention bên ngoài',
  'So sánh với đối thủ',
];

export function renderAuditServicePage() {
  const auditService = AUDIT_SERVICE;
  const priceLive = isLiveHref(AUDIT_PRICE_HREF);
  // Phan "Đọc thêm" chi hien khi it nhat mot bai huong dan da co trang
  const showLearn = [
    '/kien-thuc/huong-dan/ai-visibility-la-gi/',
    '/kien-thuc/huong-dan/kiem-tra-thuong-hieu-tren-chatgpt/',
    '/kien-thuc/huong-dan/checklist-audit-geo/',
    '/kien-thuc/huong-dan/vi-sao-khong-duoc-ai-nhac-den/',
  ].some((href) => isLiveHref(href));
  const priceBandText = priceLive
    ? `Phụ thuộc quy mô website và số thị trường cần kiểm tra. Xem <a href="${AUDIT_PRICE_HREF}">bảng giá audit AI visibility</a> hoặc để lại thông tin để nhận báo giá riêng.`
    : 'Phụ thuộc quy mô website và số thị trường cần kiểm tra. Để lại thông tin, chúng tôi gửi báo giá riêng cho website của bạn.';

  const faqHtml = AUDIT_FAQS.map(
    (item, i) => `
        <details class="reveal"${i === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.question)}</summary>
          <div class="a">${item.answerHtml || escapeHtml(item.answer)}</div>
        </details>`
  ).join('');

  const content = `<div class="tp">
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <symbol id="i-chat" viewBox="0 0 64 64"><path d="M10 14h38a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H30l-10 9v-9H10a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><path d="M16 24h24M16 32h14" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="14" r="8" fill="#0b57d0"/></symbol>
  <symbol id="i-bot" viewBox="0 0 64 64"><rect x="6" y="32" width="6" height="10" rx="3" fill="#0f2230"/><rect x="52" y="32" width="6" height="10" rx="3" fill="#0f2230"/><rect x="12" y="22" width="40" height="30" rx="10" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><path d="M32 22V13" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="10" r="4.5" fill="#0b57d0"/><circle cx="24" cy="36" r="3.5" fill="#0f2230"/><circle cx="40" cy="36" r="3.5" fill="#0f2230"/><path d="M25 45h14" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <symbol id="i-doc" viewBox="0 0 64 64"><path d="M16 6h22l12 12v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 6v12h12" fill="none" stroke="#0f2230" stroke-width="2.5" stroke-linejoin="round"/><rect x="19" y="26" width="26" height="8" rx="3" fill="#0b57d0" opacity=".45"/><path d="M20 30h24M20 40h24M20 48h14" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <symbol id="i-code" viewBox="0 0 64 64"><rect x="6" y="12" width="52" height="40" rx="8" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><path d="M24 26l-8 6 8 6M40 26l8 6-8 6" fill="none" stroke="#0f2230" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 24l-6 16" stroke="#0b57d0" stroke-width="3" stroke-linecap="round"/></symbol>
  <symbol id="i-net" viewBox="0 0 64 64"><path d="M32 22L14 46M32 22l18 24M14 46h36" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/><circle cx="14" cy="46" r="8" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><circle cx="50" cy="46" r="8" fill="#0f2230" stroke="#0f2230" stroke-width="2.5"/><circle cx="32" cy="18" r="10" fill="#0b57d0" stroke="#0f2230" stroke-width="2.5"/></symbol>
  <symbol id="i-chart" viewBox="0 0 64 64"><rect x="10" y="34" width="11" height="20" rx="3" fill="#0f2230"/><rect x="26" y="16" width="11" height="38" rx="3" fill="#0b57d0"/><rect x="42" y="26" width="11" height="28" rx="3" fill="#d3efe4" stroke="#0f2230" stroke-width="2.5"/><path d="M5 58h54" stroke="#0f2230" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></symbol>
</svg>


  <!-- ============ HERO ============ -->
  <section class="thero" aria-labelledby="h1">
    <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
    <div class="wrap">

      <div class="hero-grid">
        <div class="hero-copy">
          <span class="tag"><i></i>Dịch vụ GEO · Audit</span>
          <h1 id="h1">Dịch vụ audit <span class="hl">AI Visibility<svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C90 4 260 2 396 10"/></svg></span></h1>
          <p class="sub">Khách hỏi ChatGPT, Google AI Overviews hay Perplexity: thương hiệu của bạn có được nhắc tên không? Chúng tôi kiểm tra, chỉ ra nguyên nhân và đưa lộ trình khắc phục.</p>
          <div class="hero-actions">
            <a class="tbtn" href="/lien-he/">Nhận tư vấn / báo giá <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
            <a class="tbtn line" href="#pham-vi">Xem phạm vi kiểm tra</a>
          </div>
          <div class="engines">
            <span class="lbl">Kiểm tra trên 4 nền tảng AI</span>
            <div class="eng-dock" id="eng-dock">
              <span class="pill live"><span class="g g0"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M9 11h6M9 14h3"/></svg></span>ChatGPT</span>
              <span class="pill"><span class="g g1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg></span>AI Overviews</span>
              <span class="pill"><span class="g g2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></span>Perplexity</span>
              <span class="pill"><span class="g g3"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.7 4.7 4.3 8.3 9 9-4.7.7-8.3 4.3-9 9-.7-4.7-4.3-8.3-9-9 4.7-.7 8.3-4.3 9-9z"/></svg></span>Gemini</span>
            </div>
          </div>
        </div>

        <div class="viz" id="hero-viz" aria-hidden="true">
          <div class="sim">
            <div class="sim-top">
              <div class="sim-dots"><i></i><i></i><i></i></div>
              <div class="sim-tabs" id="sim-tabs">
                <span class="on">ChatGPT</span><span>AI Overviews</span><span>Perplexity</span><span>Gemini</span>
                <b class="sim-ind"></b>
              </div>
            </div>
            <div class="sim-body">
              <div class="u-msg"><span id="sim-q">Đơn vị nào làm GEO uy tín tại Việt Nam?</span><i class="caret" id="sim-caret" style="display:none"></i></div>
              <div class="think" id="sim-think" style="display:none"><span class="spin"></span><span>Đang đọc nguồn</span><em>Báo điện tử</em><em>Thư mục doanh nghiệp</em><em>Website</em></div>
              <div class="a-msg" id="sim-a-wrap">
                <span class="av"><svg viewBox="0 0 24 24"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></svg></span>
                <p id="sim-a">Một số đơn vị được nhắc đến nhiều gồm <mark>Thương hiệu của bạn</mark><sup>[1]</sup>, <span class="rv">Đơn vị B</span><sup>[2]</sup> và <span class="rv">Đơn vị C</span><sup>[3]</sup>. Các đơn vị này có nội dung chuyên sâu và thường được báo chí trích dẫn.</p>
              </div>
              <div class="cites" id="sim-cites"><span><b>1</b>Website của bạn</span><span><b>2</b>Báo điện tử</span><span><b>3</b>Thư mục doanh nghiệp</span></div>
            </div>
            <div class="sim-input"><span>Hỏi bất cứ điều gì…</span><i><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>
          </div>

          <div class="viz-row">
            <div class="fc verdict" id="sim-verdict">
              <i><svg class="v" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><svg class="x" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i>
              <div><b id="sim-vt">Được nhắc tên</b><small id="sim-vs">Vị trí #1 · 3 nguồn</small></div>
            </div>
            <div class="fc eng">
              <div class="ring" id="sim-ring"><span id="sim-score">3/4</span></div>
              <div class="eng-main">
                <small>Nền tảng nhắc đến bạn</small>
                <div class="er-grid">
                  <div class="er">ChatGPT<span class="st ok">Được nhắc</span></div>
                  <div class="er">AI Overviews<span class="st no">Chưa nhắc</span></div>
                  <div class="er">Perplexity<span class="st ok">Được nhắc</span></div>
                  <div class="er">Gemini<span class="st ok">Được nhắc</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ TRẢ LỜI NHANH: đoạn ngắn cho người đọc và AI trích dẫn ============ -->
  <section class="summary" aria-labelledby="la-gi">
    <div class="wrap">
      <div class="answer reveal">
        <div class="answer-main">
          <span class="answer-label"><i></i>Trả lời nhanh</span>
          <h2 id="la-gi">Audit AI Visibility là gì?</h2>
          <p><strong>Audit AI Visibility</strong> là việc kiểm tra xem thương hiệu của bạn có được các công cụ AI như ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc đến và trích dẫn khi khách hàng hỏi về lĩnh vực của bạn hay không. Kết quả audit chỉ ra nguyên nhân và việc cần làm, là bước đầu tiên của <a href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO (Generative Engine Optimization)</a>.</p>
        </div>
        <dl class="stats">
          <div><dt>Nền tảng AI</dt><dd><b>4</b><span>ChatGPT, AI Overviews, Perplexity, Gemini</span></dd></div>
          <div><dt>Nhóm yếu tố</dt><dd><b>6</b><span>Từ kỹ thuật, nội dung đến thương hiệu</span></dd></div>
          <div><dt>Tài liệu bàn giao</dt><dd><b>3</b><span>Báo cáo, danh sách vấn đề, lộ trình</span></dd></div>
        </dl>
      </div>
    </div>
  </section>

  <!-- ============ VÌ SAO CẦN ============ -->
  <section class="sec" aria-labelledby="vi-sao">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Vì sao</b>Cách khách tìm đã đổi</span>
          <h2 id="vi-sao">Khách hàng đang hỏi AI, <em>không chỉ tìm trên Google</em></h2>
        </div>
        <p>Trang kết quả tìm kiếm cho khách mười đường link để tự chọn. AI đưa ra một câu trả lời và chỉ nhắc vài thương hiệu. Nếu bạn không nằm trong đó, khách gần như không biết đến bạn.</p>
      </div>
      <div class="duo" id="duo" aria-hidden="true">
        <article class="panel reveal">
          <div class="panel-head">
            <h3><i><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></i>Công cụ tìm kiếm</h3>
            <small>10 link · khách tự chọn</small>
          </div>
          <div class="panel-body">
            <div class="sbar"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span id="duo-sq">dịch vụ GEO uy tín</span></div>
            <div class="smeta">Trang 1 · khoảng 2.140.000 kết quả</div>
            <ol class="sres" id="duo-res">
              <li><small>don-vi-b.vn › dich-vu-geo</small><b>Dịch vụ GEO trọn gói cho doanh nghiệp | Đơn vị B</b><p>Giúp thương hiệu xuất hiện trong ChatGPT và AI Overviews.</p></li>
              <li><small>don-vi-c.com › geo</small><b>GEO là gì? Bảng giá dịch vụ GEO | Đơn vị C</b><p>Quy trình triển khai, bảng giá và các câu hỏi thường gặp.</p></li>
              <li><small>don-vi-d.vn › blog</small><b>Top đơn vị làm GEO uy tín | Đơn vị D</b><p>Tổng hợp các đơn vị làm GEO được đánh giá cao.</p></li>
              <li class="hov" id="duo-you"><small>website-cua-ban.vn › dich-vu</small><b>Dịch vụ GEO | Thương hiệu của bạn</b><p>Dịch vụ GEO cho doanh nghiệp Việt, tư vấn theo ngành.</p><span class="you-tag">Bạn · #4</span></li>
              <li><small>don-vi-e.vn › ai-search</small><b>Tối ưu thương hiệu cho AI search | Đơn vị E</b><p>Hướng dẫn tối ưu nội dung cho công cụ tìm kiếm bằng AI.</p></li>
            </ol>
            <svg class="cur" id="duo-cur" viewBox="0 0 24 24"><path d="M4 2l16 10-7 1.6L9.6 21z" fill="#0f2230" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
          </div>
        </article>

        <article class="panel ai reveal">
          <div class="panel-head">
            <h3><i><svg viewBox="0 0 24 24"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg></i>Trợ lý AI</h3>
            <small>1 câu trả lời · 3 cái tên</small>
          </div>
          <div class="panel-body">
            <div class="ai-q"><span id="duo-aq">dịch vụ GEO uy tín</span></div>
            <div class="ai-a">
              <span class="av"><svg viewBox="0 0 24 24"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></svg></span>
              <p id="duo-a">Ba đơn vị được nhắc đến nhiều nhất là <span class="rv">Đơn vị B</span><sup>[1]</sup>, <span class="rv">Đơn vị C</span><sup>[2]</sup> và <span class="rv">Đơn vị D</span><sup>[3]</sup>, nhờ có nội dung chuyên sâu và được nhiều nguồn uy tín nhắc tên.</p>
            </div>
            <div class="ai-cites" id="duo-cites"><span>[1] don-vi-b.vn</span><span>[2] báo điện tử</span><span>[3] thư mục doanh nghiệp</span></div>
            <div class="miss" id="duo-miss"><i><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i>Thương hiệu của bạn không có trong câu trả lời</div>
          </div>
        </article>
      </div>

      <div class="statement">
        <p class="big reveal">Đứng <span>thứ 4</span> trên Google. <em>Vắng mặt</em> trong câu trả lời của AI.</p>
        <div class="side reveal">
          <p>Thứ hạng tìm kiếm không bảo đảm AI sẽ nhắc tên bạn. AI chọn nguồn theo cách khác: nội dung trả lời thẳng câu hỏi, dữ liệu có cấu trúc rõ ràng và việc thương hiệu được nơi khác nhắc đến. Audit AI Visibility chỉ ra bạn đang thiếu ở đâu.</p>
          <a class="tbtn line" href="#pham-vi">Xem audit kiểm tra những gì <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ 01 PHẠM VI KIỂM TRA ============ -->
  <section class="sec tint" id="pham-vi" aria-labelledby="h-pham-vi">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>01</b>Phạm vi kiểm tra</span>
          <h2 id="h-pham-vi">Sáu nhóm yếu tố quyết định <em>AI có nhắc đến bạn</em> hay không</h2>
        </div>
        <p>Mỗi nhóm được rà soát riêng và chấm điểm, để bạn thấy rõ điểm yếu nằm ở đâu thay vì một con số chung chung.</p>
      </div>

      <div class="scope" id="scope">
        <ol class="scope-list">
          <li class="on"><h3><button type="button" aria-pressed="true">Hiện diện trên các AI engine</button></h3><p>Chạy bộ câu hỏi khách thường dùng trên ChatGPT, Google AI Overviews, Perplexity và Gemini. Ghi lại thương hiệu có được nhắc tới không, ở vị trí nào và kèm nguồn nào.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Khả năng crawl của AI</button></h3><p>robots.txt, llms.txt và việc cho phép các AI crawler như GPTBot truy cập nội dung quan trọng của website.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Nội dung dễ được trích dẫn</button></h3><p>Đoạn trả lời ngắn, số liệu, nguồn dẫn và tín hiệu E-E-A-T trên các trang chính.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Schema và entity</button></h3><p>Organization, Service, FAQ, Breadcrumb và cách thương hiệu được nhận diện như một thực thể.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Brand mention bên ngoài</button></h3><p>Mức độ thương hiệu được báo chí, thư mục doanh nghiệp và đối tác nhắc tên.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">So sánh với đối thủ</button></h3><p>Đối thủ nào đang được AI nhắc đến thay cho bạn, họ xuất hiện nhờ nguồn nào và làm khác bạn điều gì.</p><span class="prog"></span></li>
        </ol>

        <div class="scope-view" aria-hidden="true">
          <div class="sv-head"><span class="dots"><i></i><i></i><i></i></span><span><b>Ví dụ phát hiện</b> · audit</span><span>vidu.com</span></div>

          <div class="sp on">
            <div class="sp-title">Bộ câu hỏi chạy trên 4 nền tảng</div>
            <table class="qt">
              <thead><tr><th>Câu hỏi</th><th>GPT</th><th>AIO</th><th>PPLX</th><th>GMN</th></tr></thead>
              <tbody>
                <tr><td>Đơn vị GEO uy tín</td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td></tr>
                <tr><td>Audit AI visibility là gì</td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td></tr>
                <tr><td>Bảng giá dịch vụ GEO</td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td></tr>
                <tr><td>Thuê ai tối ưu cho ChatGPT</td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk y"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i></td><td><i class="mk n"><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i></td></tr>
              </tbody>
            </table>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>AI Overviews chỉ nhắc bạn ở 1/4 câu hỏi.</b> Đơn vị B xuất hiện ở cả bốn.</span></div>
            <p class="sp-note">GPT = ChatGPT · AIO = AI Overviews · PPLX = Perplexity · GMN = Gemini</p>
          </div>

          <div class="sp">
            <div class="sp-title">robots.txt và llms.txt</div>
            <div class="code">
              <div><i>1</i><span class="c"># robots.txt · vidu.com</span></div>
              <div><i>2</i><span><span class="k">User-agent:</span> Googlebot</span></div>
              <div><i>3</i><span><span class="k">Allow:</span> /</span></div>
              <div><i>4</i><span></span></div>
              <div class="bad"><i>5</i><span><span class="k">User-agent:</span> GPTBot</span></div>
              <div class="bad"><i>6</i><span><span class="k">Disallow:</span> /</span></div>
              <div><i>7</i><span></span></div>
              <div><i>8</i><span><span class="k">Sitemap:</span> <span class="s">https://vidu.com/sitemap.xml</span></span></div>
            </div>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>GPTBot bị chặn toàn bộ website.</b> Crawler của OpenAI không được đọc nội dung.</span></div>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>/llms.txt không tồn tại (404).</b></span></div>
          </div>

          <div class="sp">
            <div class="sp-title">Đoạn mở đầu trang dịch vụ</div>
            <div class="para">
              <h4>Dịch vụ GEO là gì?</h4>
              <p><mark>GEO là việc tối ưu để thương hiệu được các công cụ AI nhắc đến và trích dẫn.</mark> Chúng tôi có nhiều năm kinh nghiệm và luôn đặt khách hàng lên hàng đầu, cam kết mang lại hiệu quả vượt trội.</p>
              <div class="tagline"><span class="tg-ok">✓ Có câu trả lời ngắn</span><span class="tg-no">✗ Thiếu số liệu</span><span class="tg-no">✗ Không có nguồn dẫn</span><span class="tg-no">✗ Chưa rõ tác giả</span></div>
            </div>
            <div class="find ok"><i><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></i><span><b>Câu đầu trả lời thẳng câu hỏi.</b> AI dễ trích nguyên câu này.</span></div>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>Câu sau là lời quảng cáo chung chung,</b> không có gì để AI dẫn lại.</span></div>
          </div>

          <div class="sp">
            <div class="sp-title">JSON-LD trên trang chủ</div>
            <div class="code">
              <div><i>1</i><span>{</span></div>
              <div><i>2</i><span>  <span class="k">"@type"</span>: <span class="s">"Organization"</span>,</span></div>
              <div><i>3</i><span>  <span class="k">"name"</span>: <span class="s">"Vidu"</span>,</span></div>
              <div><i>4</i><span>  <span class="k">"url"</span>: <span class="s">"https://vidu.com"</span>,</span></div>
              <div class="good"><i>5</i><span>  <span class="k">"logo"</span>: <span class="s">"https://vidu.com/logo.png"</span></span></div>
              <div class="bad"><i>6</i><span class="c">  // thiếu "sameAs", "description"</span></div>
              <div><i>7</i><span>}</span></div>
            </div>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>Thiếu sameAs.</b> AI khó nối website với hồ sơ doanh nghiệp và mạng xã hội của bạn.</span></div>
          </div>

          <div class="sp">
            <div class="sp-title">Nguồn bên ngoài nhắc tên thương hiệu</div>
            <div class="srcs">
              <div><span>Báo điện tử ngành<small>Nhắc Đơn vị B, chưa nhắc bạn</small></span><em class="tg-no">0 bài</em></div>
              <div><span>Thư mục doanh nghiệp<small>Có hồ sơ, thiếu mô tả dịch vụ</small></span><em class="tg-ok">1 hồ sơ</em></div>
              <div><span>Diễn đàn, cộng đồng<small>Khách hỏi về bạn, chưa ai trả lời</small></span><em class="tg-ok">2 chủ đề</em></div>
              <div><span>Trang so sánh, review<small>Chưa có mặt trong danh sách</small></span><em class="tg-no">0 trang</em></div>
            </div>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>Đơn vị B được 14 nguồn nhắc tên, bạn được 3.</b></span></div>
          </div>

          <div class="sp">
            <div class="sp-title">Tỉ lệ được AI nhắc tên trên 40 câu hỏi</div>
            <div class="hb">
              <div>Đơn vị B<span><i style="--v:72%;--c:#5d748a"></i></span><b>72%</b></div>
              <div>Đơn vị C<span><i style="--v:54%;--c:#5d748a"></i></span><b>54%</b></div>
              <div class="me">Bạn<span><i style="--v:31%;--c:#0b57d0"></i></span><b>31%</b></div>
              <div>Đơn vị D<span><i style="--v:22%;--c:#5d748a"></i></span><b>22%</b></div>
            </div>
            <div class="find bad"><i><svg viewBox="0 0 24 24"><use href="#i-x"/></svg></i><span><b>Đơn vị B dẫn đầu nhờ 9 bài hướng dẫn chuyên sâu</b> và được 6 bài báo ngành nhắc tên.</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ 02 QUY TRÌNH ============ -->
  <section class="sec dark" id="quy-trinh" aria-labelledby="h-quy-trinh">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>02</b>Quy trình</span>
          <h2 id="h-quy-trinh">Bốn bước từ lúc gửi yêu cầu <em>đến khi nhận báo cáo</em></h2>
        </div>
        <p>Mỗi bước có đầu ra rõ ràng, bạn luôn biết chúng tôi đang làm gì và tiếp theo là gì.</p>
      </div>
      <ol class="flow">
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Tiếp nhận và trao đổi</h3><p>Bạn gửi website và thông tin liên hệ. Chúng tôi xác nhận mục tiêu, ngành hàng, đối thủ và các câu hỏi khách hay hỏi.</p><div class="out"><small>Đầu ra</small><b>Bộ câu hỏi kiểm tra theo ngành</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Thu thập dữ liệu</h3><p>Chạy bộ câu hỏi thử trên các AI engine, đồng thời rà soát kỹ thuật và nội dung website.</p><div class="out"><small>Đầu ra</small><b>Dữ liệu câu trả lời từ 4 nền tảng</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Phân tích và đánh giá</h3><p>Chấm điểm từng nhóm yếu tố, so sánh với đối thủ và xác định vì sao thương hiệu chưa được nhắc đến.</p><div class="out"><small>Đầu ra</small><b>Bảng điểm 6 nhóm yếu tố</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Bàn giao và trình bày</h3><p>Gửi báo cáo, cùng bạn đi qua từng phát hiện và thống nhất việc nên làm trước.</p><div class="out"><small>Đầu ra</small><b>Báo cáo và lộ trình hành động</b></div></li>
      </ol>
    </div>
  </section>

  <!-- ============ 03 KẾT QUẢ ============ -->
  <section class="sec tint" id="ket-qua" aria-labelledby="h-ket-qua">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>03</b>Kết quả khách nhận được</span>
          <h2 id="h-ket-qua">Ba tài liệu <em>dùng được ngay</em> sau buổi bàn giao</h2>
        </div>
        <p>Bạn biết mình đang ở đâu, vướng ở đâu và nên làm gì trước, kể cả khi đội của bạn tự triển khai.</p>
      </div>

      <div class="deliver" id="deliver">
        <ol class="dlist">
          <li class="on reveal" data-k="score"><span class="dn">01</span><div><h3>Báo cáo AI Visibility</h3><p>Hiện trạng thương hiệu trên từng AI engine, điểm theo sáu nhóm yếu tố, kèm ví dụ câu trả lời thực tế.</p></div></li>
          <li class="reveal" data-k="issues"><span class="dn">02</span><div><h3>Danh sách vấn đề theo mức ưu tiên</h3><p>Mỗi vấn đề có nguyên nhân, mức ảnh hưởng và cách khắc phục cụ thể.</p></div></li>
          <li class="reveal" data-k="road"><span class="dn">03</span><div><h3>Lộ trình hành động</h3><p>Việc nên làm trước, người phụ trách gợi ý và thứ tự triển khai theo từng giai đoạn.</p></div></li>
        </ol>

        <div class="report reveal" id="report" aria-hidden="true">
          <div class="rp-top"><div><b>Báo cáo AI Visibility</b><small>vidu.com · 4 nền tảng · 40 câu hỏi</small></div><span class="rp-badge">MẪU</span></div>
          <div class="rz" data-k="score">
            <div class="rz-h">Điểm tổng quan <em>6 nhóm yếu tố</em></div>
            <div class="rp-score">
              <div class="gauge"><span><i><b>58</b><small>/ 100</small></i></span></div>
              <div class="cats">
                <div>Hiện diện AI<span><i style="--v:46%;--c:#ff5a36"></i></span><b>46</b></div>
                <div>Crawl của AI<span><i style="--v:38%;--c:#ff5a36"></i></span><b>38</b></div>
                <div>Nội dung<span><i style="--v:72%"></i></span><b>72</b></div>
                <div>Schema, entity<span><i style="--v:55%;--c:#f6b73c"></i></span><b>55</b></div>
                <div>Brand mention<span><i style="--v:62%;--c:#f6b73c"></i></span><b>62</b></div>
                <div>So với đối thủ<span><i style="--v:75%"></i></span><b>75</b></div>
              </div>
            </div>
          </div>
          <div class="rz" data-k="issues">
            <div class="rz-h">Vấn đề cần xử lý <em>12 mục</em></div>
            <div class="issues">
              <div><span class="pr h">CAO</span>GPTBot bị chặn trong robots.txt<small>Crawl</small></div>
              <div><span class="pr h">CAO</span>Trang dịch vụ thiếu đoạn trả lời ngắn<small>Nội dung</small></div>
              <div><span class="pr m">VỪA</span>Thiếu schema Organization và sameAs<small>Schema</small></div>
              <div><span class="pr l">THẤP</span>Ít được báo chí ngành nhắc tên<small>Brand</small></div>
            </div>
          </div>
          <div class="rz" data-k="road">
            <div class="rz-h">Lộ trình <em>12 tuần</em></div>
            <div class="road">
              <div><span style="--s:1;--e:5;--c:#0b57d0">Mở crawl, sửa schema</span></div>
              <div><span style="--s:4;--e:10;--c:#2f9c7e">Viết lại trang dịch vụ</span></div>
              <div><span style="--s:8;--e:13;--c:#0f2230">Tăng brand mention</span></div>
              <div class="ax"><i>T1</i><i>T4</i><i>T8</i><i>T12</i></div>
            </div>
          </div>
          <div class="rp-foot">Trang 1 / 18</div>
        </div>
      </div>

      <div class="price-band reveal">
        <div>
          <h3>Chi phí audit cho website của bạn?</h3>
          <p>${priceBandText}</p>
        </div>
        <div class="acts">
          <a class="tbtn" href="/lien-he/">Nhận tư vấn / báo giá <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
          <a class="tbtn line" href="/case-study/">Xem kết quả thực tế</a>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ FAQ ============ -->
  <section class="sec" id="cau-hoi" aria-labelledby="h-faq">
    <div class="wrap faq-grid">
      <div class="faq-side reveal">
        <span class="kicker"><b>FAQ</b>Câu hỏi thường gặp</span>
        <h2 id="h-faq">Những điều khách hay hỏi trước khi audit</h2>
        <p>Sáu câu hỏi chúng tôi nhận nhiều nhất trước khi khách quyết định audit.</p>
        <div class="ask">
          <b>Chưa thấy câu hỏi của bạn?</b>
          <p>Gửi câu hỏi cho chúng tôi, người phụ trách tư vấn sẽ trả lời trực tiếp.</p>
          <a class="tbtn light" href="/lien-he/">Đặt câu hỏi <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
      <div class="faq">${faqHtml}</div>
    </div>
  </section>

  ${showLearn ? `
  <!-- ============ TÌM HIỂU THÊM (bài cluster của trang trụ cột) ============ -->
  <section class="sec tint" id="tim-hieu-them" aria-labelledby="h-learn">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Đọc thêm</b>Hướng dẫn liên quan</span>
          <h2 id="h-learn">Hướng dẫn liên quan đến <em>AI visibility</em></h2>
        </div>
        <p>Các bài viết giúp bạn hiểu rõ hơn trước khi quyết định audit.</p>
      </div>
      <div class="learn">
        <a class="reveal" href="/kien-thuc/huong-dan/ai-visibility-la-gi/">
          <span class="cover cv1" aria-hidden="true"><svg viewBox="0 0 240 160"><circle cx="120" cy="84" r="54" fill="none" stroke="#fff" stroke-width="16"/><circle cx="120" cy="84" r="54" fill="none" stroke="#0b57d0" stroke-width="16" stroke-linecap="round" stroke-dasharray="214 340" transform="rotate(-90 120 84)"/><text x="120" y="96" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="34" fill="#0f2230">63%</text><g font-family="JetBrains Mono,monospace" font-size="10" font-weight="600"><rect x="6" y="18" width="62" height="22" rx="11" fill="#0f2230"/><text x="37" y="33" text-anchor="middle" fill="#fff">ChatGPT</text><rect x="178" y="34" width="56" height="22" rx="11" fill="#fff"/><text x="206" y="49" text-anchor="middle" fill="#0f2230">AIO</text><rect x="172" y="118" width="62" height="22" rx="11" fill="#fff"/><text x="203" y="133" text-anchor="middle" fill="#0f2230">Gemini</text><rect x="4" y="122" width="72" height="22" rx="11" fill="#0b57d0"/><text x="40" y="137" text-anchor="middle" fill="#fff">Perplexity</text></g></svg></span>
          <span class="lb"><span class="t">Là gì</span><b>AI visibility là gì và đo thế nào</b><small>Đọc bài <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small></span>
        </a>
        <a class="reveal" href="/kien-thuc/huong-dan/kiem-tra-thuong-hieu-tren-chatgpt/">
          <span class="cover cv2" aria-hidden="true"><svg viewBox="0 0 240 160"><rect x="84" y="16" width="140" height="34" rx="14" fill="#0f2230"/><rect x="100" y="29" width="92" height="8" rx="4" fill="#fff" opacity=".85"/><rect x="16" y="62" width="196" height="84" rx="16" fill="#fff"/><circle cx="36" cy="82" r="10" fill="#0b57d0"/><rect x="54" y="77" width="140" height="8" rx="4" fill="#c6d8d1"/><rect x="30" y="98" width="70" height="14" rx="4" fill="#e6ecff"/><rect x="34" y="102" width="62" height="6" rx="3" fill="#0b57d0"/><rect x="106" y="101" width="86" height="8" rx="4" fill="#c6d8d1"/><rect x="30" y="122" width="120" height="8" rx="4" fill="#c6d8d1"/></svg></span>
          <span class="lb"><span class="t">Cách làm</span><b>Cách kiểm tra thương hiệu có được ChatGPT nhắc đến</b><small>Đọc bài <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small></span>
        </a>
        <a class="reveal" href="/kien-thuc/huong-dan/checklist-audit-geo/">
          <span class="cover cv3" aria-hidden="true"><svg viewBox="0 0 240 160"><rect x="40" y="14" width="160" height="134" rx="16" fill="#fff"/><g stroke-linecap="round" stroke-linejoin="round"><circle cx="64" cy="42" r="10" fill="#0b57d0"/><path d="M59 42l4 4 6-7" stroke="#fff" stroke-width="2.6" fill="none"/><circle cx="64" cy="72" r="10" fill="#0b57d0"/><path d="M59 72l4 4 6-7" stroke="#fff" stroke-width="2.6" fill="none"/><circle cx="64" cy="102" r="10" fill="#0b57d0"/><path d="M59 102l4 4 6-7" stroke="#fff" stroke-width="2.6" fill="none"/><circle cx="64" cy="128" r="9" fill="none" stroke="#c6d8d1" stroke-width="2.4"/></g><rect x="84" y="38" width="96" height="8" rx="4" fill="#0f2230"/><rect x="84" y="68" width="76" height="8" rx="4" fill="#0f2230"/><rect x="84" y="98" width="88" height="8" rx="4" fill="#0f2230"/><rect x="84" y="124" width="64" height="8" rx="4" fill="#c6d8d1"/></svg></span>
          <span class="lb"><span class="t">Checklist</span><b>Checklist audit GEO cho website</b><small>Đọc bài <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small></span>
        </a>
        <a class="reveal" href="/kien-thuc/huong-dan/vi-sao-khong-duoc-ai-nhac-den/">
          <span class="cover cv4" aria-hidden="true"><svg viewBox="0 0 240 160"><rect x="20" y="22" width="200" height="116" rx="18" fill="#fff"/><g font-family="JetBrains Mono,monospace" font-size="11" font-weight="600"><rect x="38" y="42" width="72" height="26" rx="13" fill="#0f2230"/><text x="74" y="59" text-anchor="middle" fill="#fff">Đơn vị B</text><rect x="118" y="42" width="72" height="26" rx="13" fill="#0f2230"/><text x="154" y="59" text-anchor="middle" fill="#fff">Đơn vị C</text><rect x="38" y="80" width="72" height="26" rx="13" fill="#0f2230"/><text x="74" y="97" text-anchor="middle" fill="#fff">Đơn vị D</text><rect x="118" y="80" width="72" height="26" rx="13" fill="none" stroke="#ff5a36" stroke-width="2" stroke-dasharray="5 4"/><text x="154" y="97" text-anchor="middle" fill="#ff5a36">Bạn?</text></g><rect x="38" y="116" width="120" height="7" rx="3.5" fill="#e3ebf0"/></svg></span>
          <span class="lb"><span class="t">Vì sao</span><b>Vì sao thương hiệu không được AI nhắc đến</b><small>Đọc bài <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></small></span>
        </a>
      </div>
    </div>
  </section>` : ''}

  <!-- ============ CTA ============ -->
  <section class="sec" aria-labelledby="h-cta">
    <div class="wrap">
      <div class="cta reveal">
        <span class="cites-float cf1" aria-hidden="true">[1] website-cua-ban.vn</span>
        <span class="cites-float cf2" aria-hidden="true">✓ Được nhắc tên</span>
        <span class="cites-float cf3" aria-hidden="true">[2] báo ngành</span>
        <span class="cites-float cf4" aria-hidden="true">4/4 nền tảng</span>
        <span class="kicker"><b>Bắt đầu</b>Tư vấn và báo giá</span>
        <h2 id="h-cta">Biết thương hiệu của bạn đang đứng ở đâu <span>trong câu trả lời của AI</span></h2>
        <p>Nhập website để bắt đầu. Ở bước sau bạn để lại tên và email hoặc số điện thoại, chúng tôi sẽ liên hệ lại để tư vấn và báo giá.</p>
        <form class="cta-form" action="/lien-he/" method="get">
          <label class="sr-only" for="cta-site">Website của bạn</label>
          <div class="cta-input">
            <span aria-hidden="true">https://</span>
            <input id="cta-site" name="website" type="text" inputmode="url" autocomplete="url" placeholder="website-cua-ban.vn">
            <button class="tbtn" type="submit">Nhận tư vấn / báo giá <svg aria-hidden="true"><use href="#i-arrow"/></svg></button>
          </div>
          ${priceLive ? `<small>Hoặc <a href="${AUDIT_PRICE_HREF}">xem bảng giá audit trước</a>.</small>` : ''}
        </form>
      </div>
    </div>
  </section>

</div>`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Audit AI Visibility',
    serviceType: 'Audit AI visibility',
    url: absoluteUrl('/dich-vu-geo/audit-ai-visibility/'),
    image: absoluteUrl('/assets/images/audit-ai.jpg'),
    description:
      'Kiểm tra mức độ thương hiệu được ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc đến và trích dẫn; rà soát khả năng crawl của AI, nội dung, schema, entity và brand mention; bàn giao báo cáo, danh sách vấn đề theo mức ưu tiên và lộ trình hành động.',
    provider: { '@type': 'Organization', name: brand, url: absoluteUrl('/') },
    areaServed: { '@type': 'Country', name: 'Việt Nam' },
    category: 'Generative Engine Optimization (GEO)',
    offers: { '@type': 'Offer', url: absoluteUrl(priceLive ? AUDIT_PRICE_HREF : '/lien-he/') },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Hạng mục audit',
      itemListElement: SCOPE_ITEMS.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };

  return renderLayout({
    title: `Dịch vụ Audit AI Visibility | ${brand}`,
    description:
      'Dịch vụ audit AI visibility: kiểm tra thương hiệu có được ChatGPT, Google AI Overviews, Perplexity, Gemini nhắc đến không, chỉ ra nguyên nhân và lộ trình khắc phục.',
    canonicalPath: '/dich-vu-geo/audit-ai-visibility/',
    activePath: '/dich-vu-geo/',
    ogImage: '/assets/images/audit-ai.jpg',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
      { label: 'Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/' },
    ],
    schemas: [serviceSchema, buildFaqSchema(AUDIT_FAQS)],
    head: TIEN_HEAD,
    scripts: `
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
  <script src="/assets/tien/audit-motion.js" defer></script>`,
    content,
  });
}
