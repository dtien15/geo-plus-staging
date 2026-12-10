// Muc "Dich vu GEO" tren Trang chu: cot trai dinh (tieu de + CTA), luoi 6 the ben phai,
// moi the co khung minh hoa giao dien dung bang CSS (aria-hidden, khong phai so lieu that).
// 4 dich vu da co trang thi co link; 2 dich vu chua co trang chi hien mo ta, khong link.
import { GEO_SERVICES, LIVE_ROUTES } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

const find = (slug) => GEO_SERVICES.find((s) => s.slug === slug);

const mockAudit = `<div class="sv-mock sv-m-audit"><div class="sv-mh">${pxGlyph('scan-search')}<b>Audit AI Visibility</b></div><div class="sv-q">Nên chọn đơn vị nào cho lĩnh vực của tôi?</div><div class="sv-row"><i>1</i><s></s></div><div class="sv-row is-hit"><i>2</i><b>Thương hiệu bạn</b><em>Được nhắc</em></div><div class="sv-row"><i>3</i><s></s></div><div class="sv-stats"><span><small>Câu hỏi</small><b>—</b></span><span><small>Đối thủ</small><b>—</b></span><span class="is-dark"><small>Việc ưu tiên</small><b>—</b></span></div></div>`;
const mockContent = `<div class="sv-mock sv-m-content"><div class="sv-mh"><b>Trang dịch vụ</b><em>Answer-first</em></div><div class="sv-h2">H2 · Câu khách hay hỏi?</div><div class="sv-ans"><small>Đoạn trả lời 40–60 từ</small><s></s><s></s><s class="is-s"></s></div><div class="sv-chips"><span>Bảng so sánh</span><span>FAQ</span><span>Nguồn kèm năm</span></div></div>`;
const mockTech = `<div class="sv-mock sv-m-tech"><div class="sv-mh"><b>Kiểm tra truy cập AI</b></div><ul><li><span>robots.txt</span><em>${pxGlyph('check')}</em></li><li><span>llms.txt</span><em>${pxGlyph('check')}</em></li><li><span>HTML tĩnh</span><em>${pxGlyph('check')}</em></li></ul><pre><code>{ "@type": "Organization",
  "name": "…", "url": "…" }</code></pre></div>`;
const mockPr = `<div class="sv-mock sv-m-pr"><div class="sv-mh">${pxGlyph('link')}<b>Nguồn AI hay dẫn</b></div>${[['Báo chuyên ngành', 78], ['Trang so sánh', 56], ['Đánh giá', 40], ['Danh bạ', 26]].map(([n, w]) => `<div class="sv-bar"><small>${n}</small><i style="--w:${w}%"></i></div>`).join('')}<div class="sv-new"><em>Mới</em>Nhắc tên ở một nguồn chuyên ngành</div></div>`;
const mockTrack = `<div class="sv-mock sv-m-track"><div class="sv-mh"><b>Theo dõi theo kỳ</b></div><div class="sv-ba"><span><small>Trước</small><b>—</b></span><span class="is-after"><small>Sau</small><b>—</b></span></div><svg viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 58 C30 54 50 50 80 44 S130 36 160 24 S200 14 220 8" fill="none" stroke="#6ee7a8" stroke-width="3" stroke-linecap="round"/><path d="M0 62 C40 60 70 56 100 52 S160 40 220 30" fill="none" stroke="#8fb4ff" stroke-width="3" stroke-linecap="round"/></svg><div class="sv-legend"><span>ChatGPT</span><span>Perplexity</span><span>Gemini</span></div></div>`;
const mockPack = `<div class="sv-mock sv-m-pack"><div class="sv-mh"><b>Kế hoạch trọn gói</b></div><ol><li><i>${pxGlyph('check')}</i>Kiểm tra hiện trạng</li><li><i>${pxGlyph('check')}</i>Nội dung và kỹ thuật</li><li><i>${pxGlyph('check')}</i>Đo lường theo kỳ</li></ol><div class="sv-one">Một đầu mối phụ trách</div></div>`;

const CARDS = [
  { slug: 'audit-ai-visibility', icon: 'gauge', tone: 'sand', mock: mockAudit, text: 'Hỏi AI bộ câu khách hàng hay hỏi, ghi lại thương hiệu có được nhắc tên, mô tả đúng và dẫn link không, rồi xếp việc cần sửa theo mức ưu tiên.' },
  { slug: 'toi-uu-noi-dung-cho-ai', icon: 'file-text', tone: 'yellow', mock: mockContent, text: 'Định nghĩa trực diện, bảng so sánh, tình huống sử dụng và FAQ: trang có thể được trích từng đoạn mà không nhồi từ khóa.' },
  { slug: 'schema-entity', icon: 'braces', tone: 'sand', mock: mockTech, text: 'Truy cập của bot AI, robots.txt, llms.txt, HTML tĩnh và dữ liệu có cấu trúc: nền tảng để AI đọc đúng thông tin doanh nghiệp.' },
  { name: 'Digital PR và nguồn ngoài', icon: 'link', tone: 'pink', mock: mockPr, text: 'Xác định nguồn AI hay dẫn trong lĩnh vực của bạn (báo ngành, trang so sánh, danh bạ) và xây hiện diện đúng ngữ cảnh ở đó.' },
  { name: 'Theo dõi trích dẫn AI', icon: 'bar-chart', tone: 'dark', mock: mockTrack, text: 'Đo lại cùng một bộ câu hỏi theo kỳ trên nhiều nền tảng AI: mức nhắc tên, mô tả và nguồn dẫn, để thấy thay đổi thật.' },
  { slug: 'goi-geo-tron-goi', icon: 'layers', tone: 'blue', mock: mockPack, text: 'Kiểm tra, nội dung, kỹ thuật và báo cáo so sánh giữa các kỳ trong một kế hoạch, một đầu mối phụ trách.' },
];

export function renderHomeServices() {
  const cards = CARDS.map((c) => {
    const svc = c.slug ? find(c.slug) : null;
    const name = svc ? svc.name : c.name;
    const live = svc && LIVE_ROUTES.includes(svc.href);
    const title = live ? `<a href="${svc.href}">${e(name)}</a>` : e(name);
    const foot = live ? `<a class="sv-more" href="${svc.href}">Xem dịch vụ <span aria-hidden="true">→</span></a>` : '<span class="sv-soon">Trang chi tiết đang được chuẩn bị</span>';
    return `<li class="sv-card"><div class="sv-tile is-${c.tone}" aria-hidden="true">${c.mock}</div><h3><span class="sv-ico" aria-hidden="true">${pxGlyph(c.icon)}</span>${title}</h3><p>${e(c.text)}</p>${foot}</li>`;
  }).join('');
  return `<section class="gp-section gx-svc-section sv-section" id="dich-vu" aria-labelledby="home-services"><div class="gp-shell sv-layout">
  <div class="sv-side"><h2 id="home-services">6 dịch vụ GEO, <em>chọn theo mức độ sẵn sàng</em> của bạn</h2>
    <p>GEO PLUS cung cấp dịch vụ GEO dùng riêng lẻ hoặc kết hợp, đo trên các nền tảng AI như ChatGPT, Google AI Overviews, Perplexity và Gemini. Chưa rõ mình cần gì thì bắt đầu bằng Audit AI Visibility.</p>
    <div class="sv-cta"><a class="gp-button" href="/dich-vu-geo/audit-ai-visibility/">Bắt đầu bằng Audit AI Visibility</a><a class="gp-text-link" href="/dich-vu-geo/">So sánh các dịch vụ GEO</a><a class="gp-text-link" href="/bang-gia-geo/">Xem phạm vi và cách tính chi phí</a></div></div>
  <div class="sv-main"><ul class="sv-grid">${cards}</ul><p class="sv-note">Hình trong từng thẻ là minh họa giao diện, không phải số liệu của khách hàng.</p></div>
</div></section>`;
}
