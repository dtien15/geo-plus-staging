import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderArticleCards } from './knowledge.mjs';
import { pxSection, pxHead, pxFaq, pxCta } from '../components/px.mjs';
import { TIEN_SPRITE, TIEN_MOTION_SCRIPTS, AUDIT_SCENES, renderEngineDock, renderHeroSim } from './tien-assets.mjs';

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
    answer: 'Kiểm tra SEO xem website có vấn đề gì khi được tìm trên công cụ tìm kiếm. Audit AI Visibility bổ sung việc ghi nhận câu trả lời AI: thương hiệu có tên, có đường dẫn và thông tin có đúng không. Hai phạm vi có phần chung và cần được mô tả rõ trong đề xuất.',
  },
  {
    question: 'Tôi cần chuẩn bị gì để bắt đầu?',
    answer: 'Bạn chuẩn bị địa chỉ website, email và nhóm sản phẩm hoặc dịch vụ muốn ưu tiên. Nếu có, bổ sung câu hỏi khách thường đặt và đối thủ cần so sánh. Chưa có dữ liệu kỹ thuật vẫn có thể trao đổi; quyền truy cập chỉ được yêu cầu khi phạm vi thực tế cần.',
  },
  {
    question: 'Audit kiểm tra trên những nền tảng AI nào?',
    answer: 'Phạm vi có thể gồm ChatGPT, Google AI Overviews, Perplexity và Gemini. Đề xuất cần ghi rõ nền tảng, bộ câu hỏi, số lượt và điều kiện kiểm tra. Câu trả lời thay đổi theo thời điểm nên kết quả chỉ đại diện cho các lượt đã thực hiện, không phải mọi người dùng.',
  },
  {
    question: 'Chi phí audit AI visibility là bao nhiêu?',
    ...(isLiveHref(AUDIT_PRICE_HREF)
      ? {
          answer: 'Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn có thể xem trang bảng giá audit AI visibility hoặc để lại thông tin để nhận báo giá.',
          answerHtml: `Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn có thể xem trang <a href="${AUDIT_PRICE_HREF}">bảng giá audit AI visibility</a> hoặc <a href="/lien-he/">để lại thông tin</a> để nhận báo giá.`,
        }
      : {
          answer: 'Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn để lại tên, website và email, chúng tôi sẽ gửi báo giá riêng cho website của bạn.',
          answerHtml: 'Chi phí phụ thuộc quy mô website và số thị trường cần kiểm tra. Bạn <a href="/lien-he/">để lại tên, website và email</a>, chúng tôi sẽ gửi báo giá riêng cho website của bạn.',
        }),
  },
  {
    question: `Sau khi audit, ${brand} có hỗ trợ triển khai không?`,
    answer: `Có. Bạn có thể tự triển khai theo lộ trình trong báo cáo, hoặc để ${brand} thực hiện qua gói GEO trọn gói hay từng dịch vụ riêng như tối ưu nội dung cho AI, schema và entity, llms.txt và crawl AI.`,
    answerHtml: `Có. Bạn có thể tự triển khai theo lộ trình trong báo cáo, hoặc để ${escapeHtml(brand)} thực hiện qua <a href="/dich-vu-geo/goi-geo-tron-goi/">gói GEO trọn gói</a> hay từng dịch vụ riêng như <a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">tối ưu nội dung cho AI</a>, <a href="/dich-vu-geo/schema-entity/">chuẩn hóa thông tin doanh nghiệp</a>, <a href="/dich-vu-geo/schema-entity/">kiểm tra quyền truy cập website</a>.`,
  },
].map(f => ({ ...f, answer: f.answerHtml ? f.answerHtml.replace(/<[^>]+>/g, '') : f.answer }));

const SCOPE_ITEMS = [
  'Kiểm tra hiện diện trên các nền tảng AI',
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
  // Phan "Đọc thêm": chi bai cluster da phat hanh cua dich vu Audit (dung chung the bai viet)
  const learnArticles = ARTICLES.filter((a) => (AUDIT_SERVICE.clusters || []).some((cl) => cl.href === a.href) && isLiveHref(a.href));
  const showLearn = learnArticles.length > 0;
  const priceBandText = priceLive
    ? `Phụ thuộc quy mô website và số thị trường cần kiểm tra. Xem <a href="${AUDIT_PRICE_HREF}">bảng giá audit AI visibility</a> hoặc để lại thông tin để nhận báo giá riêng.`
    : 'Phụ thuộc quy mô website và số thị trường cần kiểm tra. Để lại thông tin, chúng tôi gửi báo giá riêng cho website của bạn.';

  const content = `<div class="tp">
${TIEN_SPRITE}


  <!-- ============ HERO ============ -->
  <section class="thero" aria-labelledby="h1">
    <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
    <div class="wrap">

      <div class="hero-grid">
        <div class="hero-copy">
          <h1 id="h1">Audit AI Visibility: xem AI <span class="hl">nói gì về bạn<svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C90 4 260 2 396 10"/></svg></span></h1>
          <p class="sub">Khách hỏi ChatGPT, Google AI Overviews hay Perplexity: thương hiệu của bạn có được nhắc tên không? Chúng tôi kiểm tra, ghi nhận vấn đề, nêu bằng chứng và đề xuất việc nên làm trước.</p>
          <div class="hero-actions">
            <a class="tbtn" href="/lien-he/">Nhận báo giá <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
            <a class="tbtn line" href="#pham-vi">Xem phạm vi</a>
          </div>
          ${renderEngineDock()}
        </div>

        ${renderHeroSim(AUDIT_SCENES)}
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
          <h2 id="vi-sao">Khách hàng đang hỏi AI, <em>không chỉ tìm trên Google</em></h2>
        </div>
        <p>Trang kết quả tìm kiếm cho khách mười đường link để tự chọn. AI đưa ra một câu trả lời và chỉ nhắc vài thương hiệu. Đó có thể là một điểm khách khám phá nhà cung cấp, bên cạnh tìm kiếm, giới thiệu và các kênh khác.</p>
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
          <p>Thứ hạng tìm kiếm không bảo đảm AI sẽ nhắc tên bạn. Thứ hạng Google và sự xuất hiện trong câu trả lời AI là hai cách quan sát khác nhau; không thể suy ra nguyên nhân chỉ từ một lượt hỏi. Audit AI Visibility chỉ ra bạn đang thiếu ở đâu.</p>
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
          <h2 id="h-pham-vi">Buổi audit <em>kiểm tra những gì?</em></h2>
        </div>
        <p>Mỗi nhóm có ghi nhận và bằng chứng riêng. Điểm tổng chỉ là cách tóm tắt theo tiêu chí trong báo cáo, không phải điểm do nền tảng AI cấp.</p>
      </div>

      <div class="scope" id="scope">
        <ol class="scope-list">
          <li class="on"><h3><button type="button" aria-pressed="true">Thương hiệu xuất hiện trên AI thế nào</button></h3><p>Chạy bộ câu hỏi khách thường dùng trên ChatGPT, Google AI Overviews, Perplexity và Gemini. Ghi lại thương hiệu có được nhắc tới không, ở vị trí nào và kèm nguồn nào.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">AI có truy cập và đọc được trang không</button></h3><p>Kiểm tra quyền truy cập, nội dung đọc được và các cài đặt liên quan. Phân biệt công cụ tìm kiếm với công cụ dùng nội dung để huấn luyện.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Nội dung dễ được trích dẫn</button></h3><p>Trang có trả lời rõ câu khách hỏi, nêu nguồn thông tin và người chịu trách nhiệm chuyên môn không.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Thông tin doanh nghiệp và mã mô tả cho máy đọc</button></h3><p>Tên, lĩnh vực, dịch vụ và hồ sơ chính thức có khớp nhau không; phần mô tả cho máy đọc có phù hợp nội dung trên trang không.</p><span class="prog"></span></li>
          <li><h3><button type="button" aria-pressed="false">Nguồn bên ngoài nhắc tên</button></h3><p>Mức độ thương hiệu được báo chí, thư mục doanh nghiệp và đối tác nhắc tên.</p><span class="prog"></span></li>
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
          <h2 id="h-quy-trinh">Từ lúc gửi yêu cầu <em>đến khi nhận báo cáo</em></h2>
        </div>
        <p>Mỗi bước có tài liệu bàn giao rõ ràng, bạn luôn biết chúng tôi đang làm gì và tiếp theo là gì.</p>
      </div>
      <ol class="flow">
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Tiếp nhận và trao đổi</h3><p>Bạn gửi website và thông tin liên hệ. Chúng tôi xác nhận mục tiêu, ngành hàng, đối thủ và các câu hỏi khách hay hỏi.</p><div class="out"><small>Tài liệu bàn giao</small><b>Bộ câu hỏi kiểm tra theo ngành</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Thu thập dữ liệu</h3><p>Chạy bộ câu hỏi thử trên các nền tảng AI, đồng thời rà soát kỹ thuật và nội dung website.</p><div class="out"><small>Tài liệu bàn giao</small><b>Dữ liệu câu trả lời từ 4 nền tảng</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Phân tích và đánh giá</h3><p>Chấm điểm từng nhóm yếu tố, so sánh với đối thủ và nêu các vấn đề có bằng chứng và những nguyên nhân cần kiểm tra thêm.</p><div class="out"><small>Tài liệu bàn giao</small><b>Bảng điểm 6 nhóm yếu tố</b></div></li>
        <li class="reveal"><span class="fn" aria-hidden="true"></span><h3>Bàn giao và trình bày</h3><p>Gửi báo cáo, cùng bạn đi qua từng phát hiện và thống nhất việc nên làm trước.</p><div class="out"><small>Tài liệu bàn giao</small><b>Báo cáo và lộ trình hành động</b></div></li>
      </ol>
    </div>
  </section>

  <!-- ============ 03 KẾT QUẢ ============ -->
  <section class="sec tint" id="ket-qua" aria-labelledby="h-ket-qua">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <h2 id="h-ket-qua">Audit xong, <em>bạn cầm về những gì?</em></h2>
        </div>
        <p>Bạn biết mình đang ở đâu, vướng ở đâu và nên làm gì trước, kể cả khi đội của bạn tự triển khai.</p>
      </div>

      <div class="deliver" id="deliver">
        <ol class="dlist">
          <li class="on reveal" data-k="score"><span class="dn">01</span><div><h3>Báo cáo AI Visibility</h3><p>Hiện trạng thương hiệu trên từng nền tảng AI, điểm theo sáu nhóm yếu tố, kèm ví dụ câu trả lời thực tế.</p></div></li>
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
            <div class="rz-h">Lộ trình <em>theo ưu tiên</em></div>
            <div class="road">
              <div><span style="--s:1;--e:5;--c:#0b57d0">Mở crawl, sửa schema</span></div>
              <div><span style="--s:4;--e:10;--c:#2f9c7e">Viết lại trang dịch vụ</span></div>
              <div><span style="--s:8;--e:13;--c:#0f2230">Tăng brand mention</span></div>
              <div class="ax"><i>Bước 1</i><i>Bước 2</i><i>Bước 3</i><i>Bước 4</i></div>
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
          <a class="tbtn line" href="/case-study/">Xem tình huống minh họa</a>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ FAQ, doc them, CTA: khoi dung chung (px) ============ -->
  <div class="px px-embed">
  ${pxSection({ id: 'cau-hoi', inner: `${pxFaq(AUDIT_FAQS, { title: 'Những điều khách hay hỏi trước khi audit', lead: 'Các câu hỏi giúp bạn hiểu phạm vi trước khi yêu cầu tư vấn.', ask: 'Đặt câu hỏi cho đội ngũ' })}<p class="px-byline">Đơn vị chịu trách nhiệm nội dung: đội ngũ ${escapeHtml(brand)} · Cập nhật <time datetime="2026-12-08">08/12/2026</time> · <a href="/dich-vu-geo/">Xem tất cả dịch vụ GEO</a></p>` })}
  ${showLearn ? pxSection({ id: 'tim-hieu-them', tone: 'soft', inner: `${pxHead({ eyebrow: 'Đọc thêm', title: 'Đọc thêm <em>trước khi audit</em>', lead: 'Các bài viết giúp bạn hiểu rõ hơn trước khi quyết định audit.' })}${renderArticleCards(learnArticles, { cols: learnArticles.length >= 3 ? 3 : 2 })}` }) : ''}
  ${pxCta({
    eyebrow: 'Tư vấn và báo giá',
    title: 'Biết thương hiệu của bạn đang đứng ở đâu <em>trong câu trả lời của AI</em>',
    text: 'Nhập website để bắt đầu. Ở bước sau, trang Liên hệ hỏi thêm tên và email để chúng tôi tư vấn và gửi báo giá.',
    form: { action: '/lien-he/', button: 'Nhận tư vấn / báo giá', noteHtml: priceLive ? `Hoặc <a href="${AUDIT_PRICE_HREF}">xem bảng giá audit trước</a>.` : '' },
  })}
  </div>

</div>`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Audit AI Visibility',
    serviceType: 'Audit AI visibility',
    url: absoluteUrl('/dich-vu-geo/audit-ai-visibility/'),
    image: absoluteUrl('/assets/images/audit-ai.jpg'),
    description: 'Kiểm tra thương hiệu trên AI, đối chiếu thông tin và website. Xem phạm vi, báo cáo bàn giao và cách chọn việc ưu tiên trước khi triển khai GEO.',
    dateModified: '2026-12-08',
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
      'Audit AI Visibility: kiểm tra thương hiệu được AI nhắc đến thế nào. Xem phạm vi, tài liệu bàn giao và cách chọn việc ưu tiên trước khi triển khai.',
    canonicalPath: '/dich-vu-geo/audit-ai-visibility/',
    activePath: '/dich-vu-geo/',
    ogImage: '/assets/images/audit-ai.jpg',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
      { label: 'Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/' },
    ],
    schemas: [serviceSchema, buildFaqSchema(AUDIT_FAQS)],
    scripts: TIEN_MOTION_SCRIPTS,
    content,
  });
}
