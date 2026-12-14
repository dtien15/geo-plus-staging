// Muc "Dich vu GEO" tren Trang chu: tieu de + CTA o tren, luoi 6 the 3 cot (mobile: vuot ngang),
// moi the co khung minh hoa giao dien dung bang CSS (aria-hidden, khong phai so lieu that).
// 4 dich vu co trang rieng thi dan ve trang do; 2 hang muc nam trong goi (Digital PR, theo doi
// trich dan) dan ve trang Goi GEO tron goi, dung voi REDIRECTS trong src/data/site.mjs.
import { GEO_SERVICES, LIVE_ROUTES } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';
import { pxGlyph } from './px.mjs';

const find = (slug) => GEO_SERVICES.find((s) => s.slug === slug);

const mockAudit = `<div class="sv-mock sv-m-audit"><div class="sv-mh">${pxGlyph('scan-search')}<b>Audit AI Visibility</b></div><div class="sv-q" data-s="1">Nên chọn đơn vị nào cho lĩnh vực của tôi?</div><div class="sv-row" data-s="2"><i>1</i><s></s></div><div class="sv-row is-hit" data-s="2"><i>2</i><b>Thương hiệu bạn</b><em data-s="3">Được nhắc</em></div><div class="sv-row" data-s="2"><i>3</i><s></s></div><div class="sv-stats" data-s="4"><span><small>Câu hỏi</small><b>—</b></span><span><small>Đối thủ</small><b>—</b></span><span class="is-dark" data-s="5"><small>Việc ưu tiên</small><b>—</b></span></div></div>`;
const mockContent = `<div class="sv-mock sv-m-content"><div class="sv-mh"><b>Trang dịch vụ</b><em>Answer-first</em></div><div class="sv-h2" data-s="1">H2 · Câu khách hay hỏi?</div><div class="sv-ans" data-s="2"><small>Đoạn trả lời 40–60 từ</small><s data-g="3"></s><s data-g="3"></s><s class="is-s" data-g="3"></s></div><div class="sv-chips"><span data-s="4">Bảng so sánh</span><span data-s="5">FAQ</span><span data-s="6">Nguồn kèm năm</span></div></div>`;
const mockTech = `<div class="sv-mock sv-m-tech"><div class="sv-mh"><b>Kiểm tra truy cập AI</b></div><ul><li data-s="1"><span>robots.txt</span><em data-c="1">${pxGlyph('check')}</em></li><li data-s="2"><span>llms.txt</span><em data-c="2">${pxGlyph('check')}</em></li><li data-s="3"><span>HTML tĩnh</span><em data-c="3">${pxGlyph('check')}</em></li></ul><pre data-s="4"><code>{ "@type": "Organization",
  "name": "…", "url": "…" }</code></pre></div>`;
const mockPr = `<div class="sv-mock sv-m-pr"><div class="sv-mh">${pxGlyph('link')}<b>Nguồn AI hay dẫn</b></div>${[['Báo chuyên ngành', 78], ['Trang so sánh', 56], ['Đánh giá', 40], ['Danh bạ', 26]].map(([n, w], k) => `<div class="sv-bar" data-s="${k + 1}"><small>${n}</small><i style="--w:${w}%"></i></div>`).join('')}<div class="sv-new" data-s="5"><em>Mới</em>Nhắc tên ở một nguồn chuyên ngành</div></div>`;
const mockTrack = `<div class="sv-mock sv-m-track"><div class="sv-mh"><b>Theo dõi theo kỳ</b></div><div class="sv-ba"><span data-s="1"><small>Trước</small><b>—</b></span><span class="is-after" data-s="2"><small>Sau</small><b>—</b></span></div><svg viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" data-g="3" d="M0 58 C30 54 50 50 80 44 S130 36 160 24 S200 14 220 8" fill="none" stroke="#8db4f5" stroke-width="3" stroke-linecap="round"/><path pathLength="1" data-g="4" d="M0 62 C40 60 70 56 100 52 S160 40 220 30" fill="none" stroke="#8fb4ff" stroke-width="3" stroke-linecap="round"/></svg><div class="sv-legend" data-s="5"><span>ChatGPT</span><span>Perplexity</span><span>Gemini</span></div></div>`;
const mockPack = `<div class="sv-mock sv-m-pack"><div class="sv-mh"><b>Kế hoạch trọn gói</b></div><ol><li data-s="1"><i data-c="1">${pxGlyph('check')}</i>Kiểm tra hiện trạng</li><li data-s="2"><i data-c="2">${pxGlyph('check')}</i>Nội dung và kỹ thuật</li><li data-s="3"><i data-c="3">${pxGlyph('check')}</i>Đo lường theo kỳ</li></ol><div class="sv-one" data-s="4">Một đầu mối phụ trách</div></div>`;

const CUR = '<svg class="sv-cur" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2 L4 19 L8.6 14.8 L11.8 21.5 L14.6 20.2 L11.5 13.6 L17.8 13.4Z" fill="#fff" stroke="#102333" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const CURS = ['38,30|50,28|50,50|48,52|50,72|82,72', '40,26|44,26|46,46|50,50|34,72|52,72', '40,28|40,38|40,52|40,66|60,78|60,78', '34,30|44,40|40,52|44,64|44,76|56,78', '30,40|66,40|60,60|52,70|60,80|60,80', '30,36|38,48|36,62|60,78|60,82|60,82'];

const CARDS = [
  { slug: 'audit-ai-visibility', icon: 'gauge', tone: 'sand', mock: mockAudit, more: 'Xem Audit AI Visibility', text: 'Hỏi AI những câu khách hay hỏi, ghi lại thương hiệu có được nhắc tên và mô tả đúng không, rồi xếp việc cần sửa theo mức ưu tiên.' },
  { slug: 'toi-uu-noi-dung-cho-ai', icon: 'file-text', tone: 'yellow', mock: mockContent, more: 'Xem Tối ưu nội dung', text: 'Viết câu trả lời trực diện, bảng so sánh, tình huống sử dụng và FAQ để AI trích được từng đoạn, không nhồi từ khóa.' },
  { slug: 'schema-entity', icon: 'braces', tone: 'sand', mock: mockTech, more: 'Xem Tối ưu kỹ thuật', text: 'Rà soát quyền truy cập của bot AI, robots.txt, llms.txt, HTML tĩnh và schema để AI đọc đúng thông tin doanh nghiệp.' },
  { name: 'Digital PR và nguồn ngoài', icon: 'link', tone: 'pink', mock: mockPr, text: 'Tìm nguồn AI hay dẫn trong lĩnh vực của bạn (báo ngành, trang so sánh, danh bạ) và xây hiện diện đúng ngữ cảnh ở đó.' },
  { name: 'Theo dõi trích dẫn AI', icon: 'bar-chart', tone: 'dark', mock: mockTrack, text: 'Đo lại cùng một bộ câu hỏi theo kỳ trên nhiều nền tảng: mức nhắc tên, cách mô tả và nguồn dẫn, để thấy thay đổi thật.' },
  { slug: 'goi-geo-tron-goi', icon: 'layers', tone: 'blue', mock: mockPack, more: 'Xem Gói GEO trọn gói', text: 'Gộp kiểm tra, nội dung, kỹ thuật và báo cáo so sánh giữa các kỳ vào một kế hoạch, một đầu mối phụ trách.' },
];

const PACKAGE_HREF = '/dich-vu-geo/goi-geo-tron-goi/';

export function renderHomeServices() {
  const cards = CARDS.map((c, ci) => {
    const svc = c.slug ? find(c.slug) : null;
    const name = svc ? svc.name : c.name;
    const live = svc && LIVE_ROUTES.includes(svc.href);
    const title = live ? `<a href="${svc.href}">${e(name)}</a>` : e(name);
    const foot = `<a class="gx-link gx-plain sv-btn" href="${live ? svc.href : PACKAGE_HREF}">${e(live ? c.more : 'Có trong Gói GEO trọn gói')}</a>`;
    return `<li class="sv-card"><div class="sv-tile is-${c.tone}" aria-hidden="true" data-cur="${CURS[ci]}">${c.mock}${CUR}</div><h3><span class="sv-ico" aria-hidden="true">${pxGlyph(c.icon)}</span>${title}</h3><p>${e(c.text)}</p>${foot}</li>`;
  }).join('');
  return `<section class="gp-section gx-svc-section sv-section" id="dich-vu" aria-labelledby="home-services"><div class="gp-shell sv-layout">
  <div class="sv-side"><h2 id="home-services">Dịch vụ GEO, <em>chọn theo việc bạn đang cần</em></h2>
    <div class="sv-intro"><p>Làm riêng từng hạng mục hoặc kết hợp trong một gói. Kết quả được đo trên ChatGPT, Google AI Overviews, Perplexity và Gemini. Chưa rõ mình cần gì, hãy bắt đầu bằng Audit AI Visibility.</p>
    <div class="sv-cta"><a class="gx-link is-pri" href="/dich-vu-geo/audit-ai-visibility/">Bắt đầu bằng Audit</a><a class="gx-link" href="/dich-vu-geo/">Xem tất cả dịch vụ</a></div></div></div>
  <div class="sv-main"><ul class="sv-grid">${cards}</ul></div>
</div></section>`;
}
