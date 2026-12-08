// Minh hoa dong cho hero 3 trang dich vu (Noi dung, Ky thuat, Tron goi).
// HTML tinh luon o trang thai cuoi (du noi dung khi khong co JS); service-hero.js chay lai tung buoc
// bang cach dat cac class s1..sN tren <figure>. Day la giao dien minh hoa, khong phai du lieu khach hang.
import { pxGlyph } from './px.mjs';

const allSteps = (n) => Array.from({ length: n - 1 }, (_, i) => `s${i + 1}`).join(' ');

function shell({ kind, steps, title, tabs, body, float }) {
  return `<figure class="svh svh--${kind} ${allSteps(steps)}" data-svh data-steps="${steps}" aria-hidden="true">
  <div class="svh-back"></div>
  <div class="svh-win">
    <div class="svh-bar"><span class="svh-dots"><i></i><i></i><i></i></span><div class="svh-tabs">${tabs}</div></div>
    <div class="svh-url">${pxGlyph('globe')}<span>${title}</span><b class="svh-badge">Minh họa</b></div>
    <div class="svh-body">${body}</div>
  </div>
  <div class="svh-float">${float}</div>
</figure>`;
}

function contentVisual() {
  const before = `<div class="svh-pane svh-before">
      <p class="svh-h">Giải pháp kế toán hàng đầu</p>
      <p class="svh-fluff">Chúng tôi tự hào là đơn vị uy tín, chất lượng, mang đến giải pháp tối ưu cho mọi doanh nghiệp…</p>
      <p class="svh-spam"><span>phần mềm kế toán</span><span>phần mềm kế toán tốt nhất</span><span>phần mềm kế toán giá rẻ</span></p>
      <p class="svh-warn">${pxGlyph('eye')}Đọc thì hay, nhưng không trả lời câu khách hỏi</p>
    </div>`;
  const after = `<div class="svh-pane svh-after">
      <p class="svh-h svh-a1">Phần mềm này hợp công ty bao nhiêu người?</p>
      <p class="svh-answer svh-a1">Phù hợp công ty dưới 50 nhân viên, có sẵn xuất hóa đơn điện tử. Không phù hợp khi cần quản lý nhiều chi nhánh.</p>
      <table class="svh-table svh-a2"><thead><tr><th>Gói</th><th>Quy mô</th><th>Hóa đơn điện tử</th></tr></thead><tbody><tr><td>Cơ bản</td><td>Dưới 10 người</td><td>Có</td></tr><tr><td>Nâng cao</td><td>Dưới 50 người</td><td>Có</td></tr></tbody></table>
      <p class="svh-meta svh-a3"><span>${pxGlyph('users')}Người duyệt chuyên môn</span><span>${pxGlyph('link')}Nguồn tham khảo</span><span>${pxGlyph('clock')}Cập nhật 12/2026</span></p>
    </div>`;
  const float = `<p class="svh-ft">Checklist nội dung</p>
    <ul class="svh-checks">
      <li class="c1"><i>${pxGlyph('check')}</i>Trả lời trực diện câu hỏi</li>
      <li class="c2"><i>${pxGlyph('check')}</i>Bảng so sánh rõ ràng</li>
      <li class="c3"><i>${pxGlyph('check')}</i>Người duyệt và nguồn</li>
    </ul>
    <p class="svh-cite"><span>✦</span>Câu trả lời rõ, có nguồn: dễ được AI trích dẫn hơn</p>`;
  return shell({
    kind: 'content',
    steps: 5,
    title: 'website-cua-ban.vn/phan-mem-ke-toan',
    tabs: '<span class="t-before">Trước</span><span class="t-after">Sau khi tối ưu</span>',
    body: before + after,
    float,
  });
}

function techVisual() {
  const rows = [
    ['r1', 'AI crawler (GPTBot, ClaudeBot…) đọc được trang', [['ok', 'Đạt']]],
    ['r2', 'Nội dung chính có sẵn trong HTML', [['ok', 'Đạt']]],
    ['r3', 'Dữ liệu có cấu trúc Organization', [['warn', 'Thiếu'], ['fix', 'Đã bổ sung']]],
    ['r4', 'Tên, địa chỉ thống nhất trên các hồ sơ', [['warn', 'Lệch 1 nguồn'], ['fix', 'Đã thống nhất']]],
  ];
  const body = `<div class="svh-scan"><span>Đang kiểm tra 4 hạng mục</span><b><i></i></b></div>
    <ul class="svh-rows">${rows.map(([id, label, states]) => `<li class="${id}"><span class="svh-st"><i class="spin"></i><i class="alert">!</i><i class="done">${pxGlyph('check')}</i></span><span class="svh-lbl">${label}</span><span class="svh-pills">${states.map(([k, t]) => `<em class="p-${k}">${t}</em>`).join('')}</span></li>`).join('')}</ul>`;
  const float = `<p class="svh-ft">schema.jsonld</p>
    <pre class="svh-code"><span class="l0">// Chưa có dữ liệu có cấu trúc</span><span class="svh-lines"><span class="l1"><b>"@type"</b>: <s>"Organization"</s>,</span><span class="l2"><b>"name"</b>: <s>"Thương hiệu của bạn"</s>,</span><span class="l3"><b>"address"</b>: <s>"TP. Hồ Chí Minh"</s>,</span><span class="l4"><b>"sameAs"</b>: [<s>"…"</s>]</span></span></pre>`;
  return shell({
    kind: 'tech',
    steps: 6,
    title: 'Kiểm tra kỹ thuật · website-cua-ban.vn',
    tabs: '<span class="t1">Truy cập</span><span class="t2">HTML</span><span class="t3">Schema</span><span class="t4">Thông tin DN</span>',
    body,
    float,
  });
}

function packageVisual() {
  const rows = [
    ['b1', 'Kiểm tra hiện trạng', 'GEO PLUS', 0, 34],
    ['b2', 'Viết lại trang ưu tiên', 'Hai bên', 22, 48],
    ['b3', 'Kỹ thuật và schema', 'GEO PLUS', 30, 40],
    ['b4', 'Nguồn bên ngoài', 'Hai bên', 52, 38],
    ['b5', 'Đo lại và báo cáo', 'GEO PLUS', 72, 28],
  ];
  const body = `<div class="svh-gantt-head"><span>Hạng mục</span><span>Đợt 1</span><span>Đợt 2</span><span>Đợt 3</span></div>
    <ul class="svh-gantt">${rows.map(([id, label, owner, left, width]) => `<li class="${id}"><span class="svh-glbl">${label}<small>${owner}</small></span><span class="svh-track"><i style="left:${left}%;width:${width}%"></i></span></li>`).join('')}</ul>`;
  const metric = (label, prev, now) => `<tr><th>${label}</th><td><em class="p-${prev[0]}">${prev[1]}</em></td><td><em class="p-${now[0]} svh-now">${now[1]}</em></td></tr>`;
  const float = `<p class="svh-ft">Báo cáo so sánh giữa các kỳ</p>
    <table class="svh-report"><thead><tr><th></th><th>Kỳ trước</th><th>Kỳ này</th></tr></thead><tbody>
      ${metric('Nhắc tên', ['no', 'Không'], ['ok', 'Có'])}
      ${metric('Mô tả đúng', ['part', 'Một phần'], ['ok', 'Có'])}
      ${metric('Dẫn link', ['no', 'Không'], ['part', 'Một phần'])}
    </tbody></table>`;
  return shell({
    kind: 'package',
    steps: 6,
    title: 'Kế hoạch GEO · website-cua-ban.vn',
    tabs: '<span class="t1">Kế hoạch</span><span class="t2">Tiến độ</span><span class="t3">Báo cáo</span>',
    body,
    float,
  });
}

const VISUALS = {
  'toi-uu-noi-dung-cho-ai': contentVisual,
  'schema-entity': techVisual,
  'goi-geo-tron-goi': packageVisual,
};

export function hasServiceHeroVisual(slug) {
  return Boolean(VISUALS[slug]);
}

export function renderServiceHeroVisual(slug) {
  return VISUALS[slug] ? VISUALS[slug]() : '';
}
