// Trang chu: muc "Khach hang / Bang chung nang luc" va "Case study & Ket qua".
// TOAN BO la noi dung MAU (placeholder): chua co khach hang, so lieu hay case study da xac nhan.
// Khong co ten/logo that, khong co con so. Khi co du lieu that, thay mang CLIENTS / PROOFS / CASES.
import { geoIcon } from './geo-icons.mjs';
import { LIVE_ROUTES } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';


const LOGO_SHAPES = [
  `<rect x="5" y="5" width="34" height="34" rx="10" fill="#081a34" stroke="#38bdf8" stroke-opacity=".5" stroke-width="1.3"/><polygon points="22,11 32,22 22,33 12,22" fill="#0b57d0"/><polygon points="22,11 32,22 22,22" fill="#38bdf8" fill-opacity=".9"/><circle cx="22" cy="22" r="3" fill="#fff"/>`,
  `<rect x="5" y="5" width="34" height="34" rx="10" fill="#081a34" stroke="#fbbf24" stroke-opacity=".5" stroke-width="1.3"/><path d="M12 28 A10 10 0 0 1 32 28" fill="none" stroke="#fde68a" stroke-width="2.1" stroke-linecap="round"/><circle cx="22" cy="16" r="3.8" fill="#fbbf24"/><path d="M10 31 H34" stroke="#fb923c" stroke-width="1.8" stroke-linecap="round"/>`,
  `<rect x="5" y="5" width="34" height="34" rx="10" fill="#081a34" stroke="#a78bfa" stroke-opacity=".5" stroke-width="1.3"/><path d="M22 10 L33 30 H26 L22 22 L18 30 H11Z" fill="#c4b5fd"/><path d="M22 10 L33 30 H26 L22 22Z" fill="#6366f1"/><circle cx="22" cy="31.5" r="2.2" fill="#38bdf8"/>`,
  `<rect x="5" y="5" width="34" height="34" rx="10" fill="#081a34" stroke="#34d399" stroke-opacity=".5" stroke-width="1.3"/><path d="M22 9 L33 15.5 V28.5 L22 35 L11 28.5 V15.5Z" fill="#10b981" fill-opacity=".35" stroke="#6ee7b7" stroke-width="1.6" stroke-linejoin="round"/><path d="M22 9 V22 L33 28.5 M22 22 L11 28.5" fill="none" stroke="#34d399" stroke-width="1.4"/><circle cx="22" cy="22" r="2.6" fill="#fff"/>`,
  `<rect x="5" y="5" width="34" height="34" rx="10" fill="#081a34" stroke="#fb7185" stroke-opacity=".5" stroke-width="1.3"/><circle cx="22" cy="22" r="10.2" fill="none" stroke="#fda4af" stroke-opacity=".8" stroke-width="1.6"/><path d="M22 15.5 V28.5 M15.5 22 H28.5" stroke="#fb7185" stroke-width="2.4" stroke-linecap="round"/><circle cx="22" cy="22" r="2" fill="#fff"/>`,
  `<rect x="5" y="5" width="34" height="34" rx="10" fill="#081a34" stroke="#60a5fa" stroke-opacity=".5" stroke-width="1.3"/><path d="M12 32 V18 L20 12 V32" fill="#fbbf24" fill-opacity=".45" stroke="#fde047" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 32 V16 L32 20 V32" fill="#3b82f6" fill-opacity=".65" stroke="#93c5fd" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 32 H35" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>`,
];

// Ten thuong hieu HU CAU (khong phai khach hang that), chi de dan trang.
const CLIENT_NAMES = ['Nova Mart', 'Lumi Resort', 'EduBright', 'Cloudly', 'Vita Clinic', 'Landmark Home'];
const CLIENTS = CLIENT_NAMES.map((name, i) => ({ name, shape: LOGO_SHAPES[i] }));

const PROOFS = [
  { label: 'Doanh nghiệp đã được kiểm tra', value: 128, suffix: '+', art: geoIcon('site-check', { hue: 'blue', cls: 'pf-svg' }) },
  { label: 'Bộ câu hỏi AI đã chạy', value: 2400, suffix: '+', art: geoIcon('chat-run', { hue: 'violet', cls: 'pf-svg' }) },
  { label: 'Nhóm ngành đã triển khai', value: 6, suffix: '', art: geoIcon('network', { hue: 'teal', cls: 'pf-svg' }) },
];

const CASES = [
  { m: ['12%', '46%', '90 ngày'], tone: 'is-blue', industry: 'Thương mại điện tử', title: 'Tăng khả năng được AI nhắc tên cho cửa hàng trực tuyến', text: 'Khi có khách hàng đồng ý công bố, phần này sẽ nêu bối cảnh, phạm vi việc đã làm và kết quả đo thật.', art: geoIcon('lens-trend', { hue: 'blue', cls: 'pf-svg' }) },
  { m: ['8%', '39%', '60 ngày'], tone: 'is-yellow', industry: 'Du lịch & khách sạn', title: 'Chuẩn hóa thông tin cơ sở lưu trú', text: 'Mô tả việc đồng nhất tên, địa chỉ và dịch vụ trên các nguồn.', art: geoIcon('site-check', { hue: 'amber', cls: 'pf-svg' }) },
  { m: ['5%', '31%', '75 ngày'], tone: 'is-pink', industry: 'B2B & phần mềm', title: 'Nội dung trả lời trực diện cho trang giải pháp', text: 'Mô tả việc viết lại trang dịch vụ theo câu hỏi khách hay hỏi.', art: geoIcon('files', { hue: 'rose', cls: 'pf-svg' }) },
];


export function renderClients() {
  const logos = CLIENTS.map((c) => `<li class="pf-logo"><svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">${c.shape}</svg><b>${e(c.name)}</b></li>`).join('');
  const proofs = PROOFS.map((p) => `<li class="pf-proof"><div class="pf-art" aria-hidden="true">${p.art}</div><b data-count="${p.value}" data-suffix="${p.suffix}">${p.value.toLocaleString('vi-VN')}${p.suffix}</b><span>${e(p.label)}</span></li>`).join('');
  return `<section class="gp-section pf-clients" aria-labelledby="home-clients"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="home-clients">Khách hàng và kết quả triển khai</h2></div>
    <div class="pf-marquee" aria-label="Logo khách hàng mẫu"><div class="pf-track"><ul class="pf-logos">${logos}${logos}</ul><ul class="pf-logos" aria-hidden="true">${logos}${logos}</ul></div></div>
    <ul class="pf-proofs">${proofs}</ul>
  </div></section>`;
}

export function renderCaseStudy() {
  const live = LIVE_ROUTES.includes('/case-study/');
  const nums = (c) => `<div class="cs-nums"><b>${c.m[0]}</b><i class="cs-arrow" aria-hidden="true"></i><b class="is-after">${c.m[1]}</b></div>`;
  const big = CASES[0];
  const note = (c, k) => `<article class="cs-note ${c.tone}"><div class="cs-st" aria-hidden="true">${c.art}</div><small>${e(c.industry)}</small><h3>${e(c.title)}</h3>${nums(c)}<span class="cs-cap">Câu hỏi được AI nhắc tên · ${e(c.m[2])}</span></article>`;
  return `<section class="gp-section pf-cases" aria-labelledby="home-cases"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="home-cases"><span class="h-line">Case study GEO</span> <span class="h-line"><em>được trình bày thế nào?</em></span></h2><p>Mỗi case study nêu bối cảnh, việc đã làm và kết quả đo trên cùng một bộ câu hỏi, trước và sau.</p></div>
    <div class="cs-board">
      <article class="cs-main"><i class="cs-tape" aria-hidden="true"></i><div class="cs-st cs-st-big" aria-hidden="true">${big.art}</div>
        <small>${e(big.industry)}</small><h3>${e(big.title)}</h3>
        ${nums(big)}<span class="cs-cap">Câu hỏi được AI nhắc tên, đo cùng một bộ câu hỏi</span>
        <p>${e(big.text)}</p><span class="cs-time">Trong ${e(big.m[2])}</span></article>
      <div class="cs-side">${note(CASES[1])}${note(CASES[2])}</div>
    </div>
    ${live ? '<p class="pf-more"><a class="gx-link" href="/case-study/">Xem trang case study</a></p>' : ''}
  </div></section>`;
}
