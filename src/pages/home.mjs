import { SITE, GEO_SERVICES, LIVE_ROUTES } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, absoluteUrl, buildOrganizationSchema, buildFaqSchema, escapeHtml as e } from '../components/layout.mjs';
import { renderHomeIndustries } from '../components/home-industries.mjs';
import { renderHomeHero } from '../components/home-hero.mjs';
import { renderHomeAiScan } from '../components/home-ai-scan.mjs';
import { pxSection, pxFaq, pxCta, pxGlyph } from '../components/px.mjs';

const homeFaqs = [
{question:'Chi phí GEO được xác định như thế nào?',answer:'Chi phí phụ thuộc vào quy mô website, phần việc cần cải thiện và phạm vi kiểm tra đã thống nhất. GEO PLUS trao đổi nhu cầu trước khi đề xuất công việc, tài liệu bàn giao và chi phí. Bạn có thể xem cách tính và phạm vi tại nhóm trang Bảng giá GEO.'},
{question:'Cần chuẩn bị gì trước khi trao đổi?',answer:'Bạn có thể bắt đầu bằng địa chỉ website, lĩnh vực kinh doanh và mục tiêu muốn cải thiện. Nếu đã có câu trả lời AI mô tả sai hoặc bỏ sót thương hiệu, hãy lưu lại câu hỏi, nền tảng và thời điểm. Những thông tin này giúp xác định phạm vi cần kiểm tra.'},
{question:'GEO PLUS giúp doanh nghiệp việc gì?',answer:'GEO PLUS giúp doanh nghiệp được các công cụ AI như ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và có cơ sở để nhắc đến: thông tin thương hiệu thống nhất, nội dung trả lời đúng câu khách hay hỏi và nguồn bên ngoài xác nhận. Từng việc cụ thể có ở trang Dịch vụ GEO.'},
{question:'Doanh nghiệp đã làm SEO có cần tìm hiểu GEO?',answer:'Có thể, nếu khách hàng mục tiêu sử dụng AI để khám phá hoặc so sánh giải pháp. GEO tận dụng nội dung và nền tảng kỹ thuật sẵn có, đồng thời xem thương hiệu đang được AI mô tả thế nào và được nhắc đến ra sao trong câu trả lời.'},
{question:'Chưa biết thương hiệu đang hiện thế nào trên AI thì bắt đầu từ đâu?',answer:'Nên bắt đầu bằng Audit AI Visibility. Chúng tôi hỏi AI những câu khách hàng của bạn hay hỏi, ghi lại thương hiệu có được nhắc tên không, tìm lỗi khiến AI khó đọc website, rồi đề xuất việc nên làm trước. Bạn nhận báo cáo hiện trạng và lộ trình ưu tiên.'},
{question:'GEO có bảo đảm AI giới thiệu doanh nghiệp không?',answer:'Không. Hệ thống AI có thể thay đổi câu trả lời theo câu hỏi, nguồn dữ liệu và thời điểm. Điều chúng tôi làm được là cải thiện thông tin trên website và nguồn bên ngoài, đo trên cùng một bộ câu hỏi và báo cáo trung thực những gì thay đổi.'},
];

// Cach trinh bay rieng cho Trang chu; ten, URL va tai lieu ban giao lay tu GEO_SERVICES.
const SERVICE_COPY = {
  'audit-ai-visibility': { icon: 'gauge', fit: 'Chưa biết AI đang nói gì về mình', text: 'Hỏi AI bộ câu khách hàng hay hỏi, ghi lại thương hiệu có được nhắc tên, mô tả đúng và dẫn link không, rồi xếp việc cần sửa theo mức ưu tiên.' },
  'toi-uu-noi-dung-cho-ai': { icon: 'file-text', fit: 'Bài nhiều nhưng thiếu câu trả lời cụ thể', text: 'Viết mới hoặc sửa các trang quan trọng để trả lời rõ câu khách hay hỏi.' },
  'schema-entity': { icon: 'braces', fit: 'AI nói sai hoặc nhầm thông tin công ty', text: 'Thống nhất thông tin doanh nghiệp, sửa lỗi truy cập và dữ liệu có cấu trúc.' },
  'goi-geo-tron-goi': { icon: 'layers', fit: 'Cần một đầu mối từ kiểm tra đến theo dõi', text: 'Kiểm tra, nội dung, kỹ thuật và báo cáo so sánh giữa các kỳ trong một kế hoạch.' },
};
const SERVICE_ORDER = ['audit-ai-visibility', 'toi-uu-noi-dung-cho-ai', 'schema-entity', 'goi-geo-tron-goi'];
const services = SERVICE_ORDER.map((slug) => ({ ...GEO_SERVICES.find((s) => s.slug === slug), ...SERVICE_COPY[slug] }));
const serviceNames = services.map((s) => s.name);
const AI_PLATFORMS = ['ChatGPT', 'AI Overviews', 'Perplexity', 'Gemini'];

function renderServices() {
  const [audit, ...rest] = services;
  const featured = `<article class="gx-svc-feature">
    <div class="gx-svc-top"><span class="gx-svc-icon">${pxGlyph(audit.icon)}</span><span class="gx-svc-tag">Nên bắt đầu ở đây</span></div>
    <h3>${e(audit.name)}</h3>
    <p class="gx-svc-fit">Phù hợp khi: ${e(audit.fit)}</p>
    <p>${e(audit.text)}</p>
    <ul class="gx-svc-platforms" aria-label="Nền tảng AI được kiểm tra">${AI_PLATFORMS.map((p) => `<li>${e(p)}</li>`).join('')}</ul>
    <div class="gx-svc-get"><b>Bạn nhận</b><ul>${audit.deliverables.map((d) => `<li>${pxGlyph('check')}${e(d)}</li>`).join('')}</ul></div>
    <a class="gx-svc-cta" href="${audit.href}">Xem dịch vụ ${e(audit.name)}</a>
  </article>`;
  const items = rest.map((s) => `<li><article class="gx-svc-item">
    <span class="gx-svc-icon">${pxGlyph(s.icon)}</span>
    <div><h3>${e(s.name)}</h3><p class="gx-svc-fit">Phù hợp khi: ${e(s.fit)}</p><p>${e(s.text)}</p><a href="${s.href}">Xem dịch vụ ${e(s.name)}</a></div>
  </article></li>`).join('');
  return `<section class="gp-section gx-svc-section" id="dich-vu" aria-labelledby="home-services"><div class="gp-shell">
  <div class="gx-section-intro"><h2 id="home-services">GEO PLUS làm những <em>dịch vụ nào?</em></h2><div><p>GEO PLUS cung cấp 4 dịch vụ GEO: ${serviceNames.slice(0, -1).map(e).join(', ')} và ${e(serviceNames.at(-1))}. Mỗi dịch vụ ghi rõ phạm vi và tài liệu bàn giao. Chưa rõ mình cần gì thì bắt đầu bằng ${e(audit.name)}.</p><div class="gx-service-links"><a class="gp-text-link" href="/dich-vu-geo/">So sánh 4 dịch vụ GEO</a><a class="gp-text-link" href="/bang-gia-geo/">Xem phạm vi và cách tính chi phí</a></div></div></div>
  <div class="gx-svc-grid">${featured}<ul class="gx-svc-list">${items}</ul></div>
</div></section>`;
}

const JOURNEY = [
  { id: 'discover', label: 'Khám phá', ask: 'Tôi đang gặp vấn đề gì?', icon: 'compass', tag: 'NHU CẦU THÔNG TIN', title: 'Khách chưa biết mình gặp vấn đề gì', text: 'Website cần bài giải thích bằng lời dễ hiểu, có ví dụ đúng ngành của bạn.', question: 'Vì sao khách hàng không tìm thấy thương hiệu của tôi trên AI?', needs: ['Bài giải thích vấn đề bằng lời dễ hiểu', 'Ví dụ đúng ngành, đúng quy mô khách hàng', 'Phần hỏi đáp cho câu khách hay hỏi'] },
  { id: 'compare', label: 'So sánh', ask: 'Cách nào phù hợp với tôi?', icon: 'layers', tag: 'NHU CẦU ĐỐI CHIẾU', title: 'Khách đang so sánh nhiều bên', text: 'Website cần nói rõ dịch vụ dành cho ai, cần chuẩn bị gì, không phù hợp khi nào, kèm bảng so sánh thật.', question: 'Nên cải thiện nội dung trước hay xử lý kỹ thuật trước?', needs: ['Trang dịch vụ ghi rõ dành cho ai, không phù hợp khi nào', 'Bảng so sánh phương án, phạm vi và thời gian', 'Điều kiện và việc khách cần chuẩn bị'] },
  { id: 'decide', label: 'Quyết định', ask: 'Tôi có thể tin vào điều gì?', icon: 'badge-check', tag: 'NHU CẦU XÁC THỰC', title: 'Khách cần lý do để tin bạn', text: 'Website cần những thứ khách tự kiểm tra được: người phụ trách, cách làm, tài liệu mẫu, nơi khác nhắc đến bạn.', question: 'Đơn vị này có kinh nghiệm và cách làm phù hợp với doanh nghiệp tôi không?', needs: ['Người phụ trách và cách làm được nêu rõ', 'Tài liệu mẫu khách tự xem được', 'Báo ngành, đối tác nhắc đến doanh nghiệp'] },
];

function renderJourney() {
  const num = (i) => String(i + 1).padStart(2, '0');
  const controls = JOURNEY.map((j, i) => `<button type="button" data-journey="${j.id}" aria-pressed="${i === 0}"><span class="gx-jc-num" aria-hidden="true">${num(i)}</span><span class="gx-jc-text"><span>${e(j.label)}</span><small>${e(j.ask)}</small></span><span class="gx-jc-icon">${pxGlyph(j.icon)}</span></button>`).join('');
  const panels = JOURNEY.map((j, i) => `<article data-journey-panel="${j.id}"><span class="gx-jp-mark" aria-hidden="true">${num(i)}</span><span class="gx-panel-tag">BƯỚC ${num(i)} · ${j.tag}</span><h3>${e(j.title)}</h3><p>${e(j.text)}</p><div class="gx-jp-demo"><div class="gx-jp-ask"><span>Khách hỏi AI</span>“${e(j.question)}”</div><div class="gx-jp-needs"><b>Website cần có</b><ul>${j.needs.map((n) => `<li>${pxGlyph('check')}${e(n)}</li>`).join('')}</ul></div></div></article>`).join('');
  return `<div class="gx-how-journey"><h3 id="home-journey">Website cần trả lời gì ở mỗi bước khách tìm hiểu?</h3><div class="gx-journey"><div class="gx-journey-controls" role="group" aria-label="Giai đoạn tìm hiểu">${controls}</div><div class="gx-journey-panels"><div class="gx-jp-progress" aria-hidden="true"><i></i></div>${panels}</div></div></div>`;
}

const STEPS = [
  { title: 'Kiểm tra hiện trạng', text: 'Thống nhất mục tiêu, bộ câu hỏi khách hay hỏi và phạm vi website cần kiểm tra.', get: 'Báo cáo hiện trạng' },
  { title: 'Chốt việc cần làm', text: 'Xếp việc theo mức ưu tiên, chia phần việc hai bên và đề xuất chi phí trước khi triển khai.', get: 'Lộ trình ưu tiên và đề xuất chi phí' },
  { title: 'Triển khai và đối chiếu', text: 'Thực hiện theo phạm vi đã chốt, hỏi lại AI trên cùng bộ câu hỏi sau mỗi đợt.', get: 'Tài liệu bàn giao và báo cáo so sánh' },
];
// Bang minh hoa cau truc bao cao: gan nhan MAU, khong phai du lieu khach hang.
const REPORT_ROWS = [
  { q: 'Phần mềm kế toán nào hợp công ty 20 người?', cells: ['yes', 'part', 'no'] },
  { q: 'Đơn vị nào hỗ trợ xuất hóa đơn điện tử?', cells: ['no', 'na', 'no'] },
  { q: 'Chi phí phần mềm kế toán khoảng bao nhiêu?', cells: ['yes', 'yes', 'yes'] },
];
const CELL = { yes: ['is-yes', 'Có'], part: ['is-part', 'Một phần'], no: ['is-no', 'Không'], na: ['is-na', '—'] };
const PRIORITIES = [
  ['Cao', 'Thống nhất lĩnh vực, địa chỉ trên hồ sơ công khai'],
  ['Cao', 'Thêm trang trả lời câu hỏi về hóa đơn điện tử'],
  ['Vừa', 'Bổ sung dữ liệu có cấu trúc cho trang sản phẩm'],
];

function renderProcess() {
  return `<section class="gp-section gx-process gx-process-standalone" aria-labelledby="home-process"><div class="gp-shell">
    <div class="gx-section-intro"><h2 id="home-process">Làm việc với GEO PLUS <em>thế nào?</em></h2><p>Ba bước từ kiểm tra hiện trạng đến bàn giao. Bạn biết phần việc, chi phí và trách nhiệm hai bên trước khi triển khai.</p></div>
    <ol class="gx-steps">${STEPS.map((s,i)=>`<li><span class="gx-step-num" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div class="gx-step-body"><h3>${e(s.title)}</h3><p>${e(s.text)}</p><span class="gx-step-get">Bạn nhận: <b>${e(s.get)}</b></span></div></li>`).join('')}</ol>
  </div></section>`;
}

function renderReport() {
  return `<section class="gp-section gx-report-section" aria-labelledby="home-report"><div class="gp-shell gx-process-layout">
    <div class="gx-measure-copy"><h2 id="home-report">Báo cáo cho bạn biết <em>điều gì?</em></h2><p>GEO PLUS ghi lại câu trả lời và nguồn AI sử dụng, rồi đối chiếu với thông tin doanh nghiệp. Báo cáo giúp bạn thấy chỗ thiếu, mức ưu tiên và phần website cần sửa. Bảng bên cạnh là mẫu cấu trúc để bạn xem trước cách trình bày.</p>
    <ul class="gx-measure-list"><li><b>Nhắc tên, mô tả, dẫn link</b><span>Phân biệt AI nhắc đến doanh nghiệp với việc mô tả đúng và dẫn về website.</span></li><li><b>Có bối cảnh để đối chiếu</b><span>Ghi rõ câu hỏi, nền tảng và thời điểm; so sánh giữa các kỳ trên cùng phạm vi.</span></li><li><b>Từ phát hiện đến việc cần làm</b><span>Mỗi vấn đề đi kèm bằng chứng và đề xuất xử lý theo mức ưu tiên.</span></li></ul>
    <p class="gx-measure-limit">Câu trả lời AI có thể thay đổi. Đây là cách theo dõi, không phải cam kết luôn được nhắc tên.</p><a class="gp-text-link" href="/dich-vu-geo/audit-ai-visibility/">Xem phạm vi và tài liệu Audit</a></div>
  <figure class="gx-report">
    <div class="gx-report-card">
      <div class="gx-report-head"><span class="gx-report-dots" aria-hidden="true"><i></i><i></i><i></i></span><b>Báo cáo Audit AI Visibility</b><span class="gx-sample">MẪU</span></div>
      <div class="gx-report-meta"><span>Nền tảng: ChatGPT</span><span>Bộ câu hỏi: 3 / 3</span></div>
      <table class="gx-report-table">
        <thead><tr><th scope="col">Câu hỏi khách hàng</th><th scope="col">Nhắc tên</th><th scope="col">Mô tả đúng</th><th scope="col">Dẫn link</th></tr></thead>
        <tbody>${REPORT_ROWS.map((r) => `<tr><th scope="row">${e(r.q)}</th>${r.cells.map((c) => `<td><span class="gx-pill ${CELL[c][0]}">${CELL[c][1]}</span></td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <div class="gx-report-prio"><b>Việc nên làm trước</b><ol>${PRIORITIES.map(([lvl, t]) => `<li><span class="gx-prio${lvl === 'Cao' ? ' is-high' : ''}">${lvl}</span>${e(t)}</li>`).join('')}</ol></div>
    </div>
    <figcaption>Minh họa cấu trúc báo cáo (MẪU), không phải kết quả của khách hàng nào.</figcaption>
  </figure>
  </div></section>`;
}

const REASONS = [
  ['Chốt rõ trước khi làm','Phạm vi, phần việc hai bên và tài liệu bàn giao được trao đổi trước khi triển khai.','/dich-vu-geo/','Xem phạm vi dịch vụ'],
  ['Ưu tiên theo hiện trạng','Bắt đầu từ việc website đang thiếu, có danh sách ưu tiên để bạn cân nhắc ngân sách.','/dich-vu-geo/audit-ai-visibility/','Xem cách kiểm tra'],
  ['Báo cáo có cơ sở đối chiếu','Ghi lại câu hỏi, nguồn dẫn và thời điểm kiểm tra thay vì chỉ đưa một điểm số tổng.','#home-report','Xem báo cáo mẫu'],
  ['Một kế hoạch cho nhiều phần việc','Nội dung, kỹ thuật và theo dõi được nối trong cùng kế hoạch khi bạn chọn gói trọn gói.','/dich-vu-geo/goi-geo-tron-goi/','Xem cách phối hợp'],
];
function renderReasons() {
  return `<section class="gp-section gx-reasons" aria-labelledby="home-reasons"><div class="gp-shell gx-reasons-layout"><div class="gx-reasons-visual"><img src="/assets/images/geo-collaboration-1280.webp" alt="Ảnh minh họa hai người cùng đối chiếu dữ liệu trên laptop" width="1280" height="720" loading="lazy" decoding="async"></div><div><h2 id="home-reasons">Vì sao chọn <em>GEO PLUS?</em></h2><p class="gx-reasons-lead">Bạn cần biết mình đang thuê làm gì, nhận lại gì và sẽ kiểm tra thay đổi ra sao. GEO PLUS trình bày rõ những phần này trong phạm vi dịch vụ và kế hoạch thực hiện để hai bên có cơ sở phối hợp.</p><ol class="gx-reasons-list">${REASONS.map(([title,text,href,label],i)=>`<li><span aria-hidden="true">0${i+1}</span><div><h3>${e(title)}</h3><p>${e(text)}</p><a href="${href}">${e(label)} →</a></div></li>`).join('')}</ol></div></div></section>`;
}

const HOME_TOOLS = [
  {icon:'scan-search',title:'Tự đánh giá website cho AI',text:'Rà từng mục và nhận bộ câu hỏi để tự thử thương hiệu trên AI.',href:'/cong-cu/kiem-tra-ai-visibility/',sample:'Nội dung rõ ràng · Thông tin nhất quán'},
  {icon:'braces',title:'Kiểm tra llms.txt / robots',text:'Đọc quy tắc truy cập của bot và chuẩn bị bản đồ nội dung cho website.',href:'/cong-cu/kiem-tra-llms-txt/',sample:'User-agent: GPTBot · Allow: /'},
  {icon:'file-text',title:'Tạo schema cho website',text:'Điền thông tin để tạo mã mô tả doanh nghiệp, rồi gửi người quản trị rà soát.',href:'/cong-cu/tao-schema/',sample:'Organization · Service · JSON-LD'},
];
function renderTools() {
  return `<section class="gp-section gx-home-tools" aria-labelledby="home-tools"><div class="gp-shell"><div class="gx-section-intro"><h2 id="home-tools">Muốn tự kiểm tra <em>trước?</em></h2><div><p>Thử các công cụ GEO miễn phí để rà soát bước đầu. Công cụ chạy trong trình duyệt, không gửi hay lưu thông tin bạn nhập. Kết quả tự đánh giá giúp bạn chuẩn bị câu hỏi khi trao đổi, không thay thế một đợt Audit đầy đủ.</p><a class="gp-text-link" href="/cong-cu/">Xem tất cả công cụ GEO</a></div></div><ul class="gx-tool-list">${HOME_TOOLS.map(t=>`<li><a href="${t.href}"><div class="gx-tool-preview" aria-hidden="true">${pxGlyph(t.icon)}<span>${e(t.sample)}</span></div><h3>${e(t.title)}</h3><p>${e(t.text)}</p><span class="gx-tool-open">Mở công cụ <i aria-hidden="true">↗</i></span></a></li>`).join('')}</ul></div></section>`;
}

function renderLearn() {
  const picks = ARTICLES.filter((a) => LIVE_ROUTES.includes(a.href)).slice(0, 3);
  if (!picks.length) return '';
  return `<section class="gp-section gx-learn" aria-labelledby="home-learn"><div class="gp-shell">
  <div class="gx-learn-head"><h2 id="home-learn">Muốn tự tìm hiểu GEO trước?</h2><a class="gp-text-link" href="/kien-thuc/">Xem tất cả bài Kiến thức GEO</a></div>
  <ul class="gx-learn-grid">${picks.map((a) => `<li><a class="gx-learn-card" href="${a.href}"><img src="${a.image}" alt="${e(a.imageAlt)}" width="640" height="360" loading="lazy" decoding="async"><span class="gx-learn-meta">${e(a.category)} · ${e(a.readTime)}</span><h3>${e(a.title)}</h3><p>${e(a.excerpt)}</p></a></li>`).join('')}</ul>
</div></section>`;
}

export function renderHomePage(){
const content=`<div class="tp gp gx gp-home">
${renderHomeHero()}
<section class="gp-section gx-problems" aria-labelledby="home-situations"><div class="gp-shell"><div class="gx-heading"><h2 id="home-situations"><span class="h-line">Doanh nghiệp bạn có đang gặp</span> <span class="h-line"><em>những vấn đề này?</em></span></h2><p>Ba tình huống doanh nghiệp hay gặp khi bắt đầu để ý đến cách AI nói về mình.</p></div><div class="gx-use-grid"><article class="gx-use-card"><span class="gx-use-icon">${pxGlyph('file-text')}</span><h3>Website đẹp, bài nhiều, mà khách không tìm thấy</h3><p>Bài đăng đều nhưng có thể vẫn thiếu câu trả lời khách cần để chọn sản phẩm, dịch vụ.</p><a href="/dich-vu-geo/toi-uu-noi-dung-cho-ai/">Xem dịch vụ Tối ưu nội dung cho AI</a></article><article class="gx-use-card"><span class="gx-use-icon">${pxGlyph('badge-check')}</span><h3>AI nói sai về công ty bạn</h3><p>Sai lĩnh vực, sai địa chỉ, nhầm công ty trùng tên, thường do thông tin mỗi nơi ghi một kiểu.</p><a href="/dich-vu-geo/schema-entity/">Xem dịch vụ Schema &amp; Entity</a></article><article class="gx-use-card"><span class="gx-use-icon">${pxGlyph('scan-search')}</span><h3>Muốn làm nhưng không biết bắt đầu từ đâu</h3><p>Kiểm tra hiện trạng trước giúp bạn không tốn tiền vào việc chưa cần.</p><a href="/dich-vu-geo/audit-ai-visibility/">Kiểm tra thương hiệu trên AI</a></article></div></div></section>
${renderHomeAiScan()}
<section class="gp-section gx-brand-foundation" id="goc-nhin" aria-labelledby="brand-foundation"><div class="gp-shell gx-foundation-layout"><div class="gx-foundation-intro"><h2 id="brand-foundation">GEO hoạt động <em>như thế nào?</em></h2><p>GEO cải thiện nội dung, thông tin doanh nghiệp và nguồn bên ngoài để AI có cơ sở hiểu đúng thương hiệu. Việc triển khai bám theo câu hỏi khách hàng khi tìm hiểu, so sánh và lựa chọn. Tìm hiểu khái niệm <a href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO (Generative Engine Optimization)</a>.</p><div class="gx-ask-chip"><span>Ví dụ khách hỏi AI</span>“Phần mềm kế toán nào hợp công ty 20 nhân viên, có xuất hóa đơn điện tử?”</div></div><ol class="gx-foundation-list"><li><div class="gx-foundation-copy"><span class="gx-foundation-number" aria-hidden="true">01</span><h3>Thông tin doanh nghiệp nhất quán</h3><p>Tên, lĩnh vực và thông tin liên hệ thống nhất trên website và các hồ sơ công khai.</p></div><img src="/assets/images/geo-business-identity.webp" alt="Minh họa hồ sơ doanh nghiệp đồng nhất trên website, tài liệu và điện thoại" width="960" height="640" loading="lazy" decoding="async"></li><li><div class="gx-foundation-copy"><span class="gx-foundation-number" aria-hidden="true">02</span><h3>Nội dung giúp khách lựa chọn</h3><p>Nói rõ sản phẩm dành cho ai, chi phí và điều kiện sử dụng, thay vì chỉ giới thiệu chung.</p></div><img src="/assets/images/geo-helpful-content.webp" alt="Minh họa trang sản phẩm với phần giải đáp và bảng so sánh" width="960" height="640" loading="lazy" decoding="async"></li><li><div class="gx-foundation-copy"><span class="gx-foundation-number" aria-hidden="true">03</span><h3>Nguồn bên ngoài để đối chiếu</h3><p>Báo ngành, hiệp hội và đối tác cung cấp thêm nguồn kiểm chứng thông tin về doanh nghiệp.</p></div><img src="/assets/images/geo-independent-sources.webp" alt="Minh họa thông tin thương hiệu trên các nguồn độc lập" width="960" height="640" loading="lazy" decoding="async"></li></ol></div><div class="gp-shell">${renderJourney()}</div></section>
${renderServices()}
${renderReasons()}
${renderHomeIndustries()}
${renderProcess()}
${renderReport()}
${renderTools()}
${renderLearn()}
<div class="px px-embed">${pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(homeFaqs, { title: 'Doanh nghiệp hay hỏi gì về GEO?', lead: 'Những câu được hỏi nhiều nhất trước khi bắt đầu.' }) })}${pxCta({ eyebrow: 'Cùng GEO PLUS', title: 'Xem AI đang nói gì <em>về doanh nghiệp bạn</em>', text: 'Gửi địa chỉ website. GEO PLUS trao đổi với bạn về hiện trạng và việc nên làm đầu tiên.', actions: [{ label: 'Trao đổi ngay', href: '/lien-he/' }, { label: 'Bắt đầu bằng kiểm tra', href: '/dich-vu-geo/audit-ai-visibility/' }] })}</div></div>`;
return renderLayout({title:'GEO PLUS | Xây vị thế thương hiệu trong kỷ nguyên AI',description:'GEO PLUS giúp doanh nghiệp được ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng và nhắc đến khi khách hàng hỏi về sản phẩm, dịch vụ.',canonicalPath:'/',breadcrumbs:[{label:'Trang chủ',href:'/'}],head:'<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css"><link rel="stylesheet" href="/assets/home-hero.css"><link rel="stylesheet" href="/assets/home-sections.css"><link rel="stylesheet" href="/assets/home-ai-scan.css">',scripts:'<script src="/assets/vendor/gsap.min.js" defer></script><script src="/assets/geo-motion.js" defer></script><script src="/assets/home-hero.js" defer></script><script src="/assets/geo-journey.js" defer></script><script src="/assets/home-industries.js" defer></script><script src="/assets/home-ai-scan.js" defer></script>',content,schemas:[buildOrganizationSchema(),buildFaqSchema(homeFaqs),{'@context':'https://schema.org','@type':'WebSite','@id':absoluteUrl('/#website'),name:SITE.brandName,url:absoluteUrl('/'),inLanguage:'vi-VN'}]});}
