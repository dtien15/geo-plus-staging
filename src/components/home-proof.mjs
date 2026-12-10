// Trang chu: muc "Khach hang / Bang chung nang luc" va "Case study & Ket qua".
// TOAN BO la noi dung MAU (placeholder): chua co khach hang, so lieu hay case study da xac nhan.
// Khong co ten/logo that, khong co con so. Khi co du lieu that, thay mang CLIENTS / PROOFS / CASES.
import { LIVE_ROUTES } from '../data/site.mjs';
import { escapeHtml as e } from './layout.mjs';

const SVG = (inner, vb = '0 0 220 150') => `<svg class="pf-svg" viewBox="${vb}" aria-hidden="true" focusable="false">${inner}</svg>`;
const STK = 'stroke="#102333" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';

const LOGO_SHAPES = [
  `<circle cx="22" cy="22" r="13" fill="#8db4f5" ${STK}/>`,
  `<rect x="9" y="9" width="26" height="26" rx="6" fill="#ffd24d" ${STK}/>`,
  `<path d="M22 8 L37 35 H7Z" fill="#f6c6e8" ${STK}/>`,
  `<path d="M22 7 L36 15 V29 L22 37 L8 29 V15Z" fill="#c9bdfa" ${STK}/>`,
  `<path d="M22 8 L26 18 L37 19 L28 26 L31 37 L22 31 L13 37 L16 26 L7 19 L18 18Z" fill="#a8e0f6" ${STK}/>`,
  `<rect x="8" y="14" width="28" height="16" rx="8" fill="#ffb48a" ${STK}/>`,
];

// Ten thuong hieu HU CAU (khong phai khach hang that), chi de dan trang.
const CLIENT_NAMES = ['Nova Mart', 'Lumi Resort', 'EduBright', 'Cloudly', 'Vita Clinic', 'Landmark Home'];
const CLIENTS = CLIENT_NAMES.map((name, i) => ({ name, shape: LOGO_SHAPES[i] }));

const PROOFS = [
  { label: 'Doanh nghiệp đã được kiểm tra', value: 128, suffix: '+', art: SVG(`<g transform="rotate(-6 110 75)"><rect x="40" y="20" width="140" height="110" rx="14" fill="#fff" ${STK}/><path d="M64 52 H156 M64 72 H140 M64 92 H120" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".45"/><circle cx="160" cy="108" r="22" fill="#8db4f5" ${STK}/><path d="M150 108 L157 115 L171 99" fill="none" ${STK}/></g>`) },
  { label: 'Bộ câu hỏi AI đã chạy', value: 2400, suffix: '+', art: SVG(`<g transform="rotate(5 110 75)"><path d="M26 28 a12 12 0 0 1 12 -12 H182 a12 12 0 0 1 12 12 V92 a12 12 0 0 1 -12 12 H92 L58 132 V104 H38 a12 12 0 0 1 -12 -12Z" fill="#fff" ${STK}/><path d="M50 44 H170 M50 62 H146 M50 80 H160" stroke="#102333" stroke-width="3.5" stroke-linecap="round" opacity=".45"/></g><g transform="rotate(12 176 40)"><circle cx="176" cy="36" r="20" fill="#ffd24d" ${STK}/><path d="M176 26 V40" ${STK}/><circle cx="176" cy="47" r="2.5" fill="#102333"/></g>`) },
  { label: 'Ngành đã triển khai', value: 12, suffix: '', art: SVG(`<g transform="rotate(-4 110 75)"><rect x="34" y="46" width="152" height="86" rx="14" fill="#fff" ${STK}/><path d="M80 46 V32 a8 8 0 0 1 8 -8 H132 a8 8 0 0 1 8 8 V46" fill="none" ${STK}/><path d="M34 84 H186" ${STK} opacity=".5"/><rect x="96" y="76" width="28" height="18" rx="5" fill="#c9bdfa" ${STK}/></g>`) },
];

const CASES = [
  { m: ['12%', '46%', '90 ngày'], tone: 'is-blue', industry: 'Thương mại điện tử', title: 'Case study mẫu: tăng khả năng được AI nhắc tên cho cửa hàng trực tuyến', text: 'Bối cảnh, phạm vi việc đã làm và kết quả đo bằng cùng một bộ câu hỏi theo kỳ sẽ được cập nhật khi có khách hàng đồng ý công bố.', art: SVG(`<g transform="rotate(-4 110 75)"><rect x="26" y="22" width="168" height="110" rx="14" fill="#fff" ${STK}/><path d="M48 104 L82 76 L108 90 L146 52 L172 64" fill="none" stroke="#0b57d0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="146" cy="52" r="7" fill="#ffd24d" ${STK}/><path d="M48 118 H172" stroke="#102333" stroke-width="3" stroke-linecap="round" opacity=".35"/></g>`) },
  { m: ['8%', '39%', '60 ngày'], tone: 'is-yellow', industry: 'Du lịch & khách sạn', title: 'Case study mẫu: chuẩn hóa thông tin cơ sở lưu trú', text: 'Mô tả việc đồng nhất tên, địa chỉ và dịch vụ trên các nguồn. Dữ liệu minh họa.', art: SVG(`<g transform="rotate(5 110 75)"><path d="M110 24 C140 24 160 46 160 72 C160 104 110 134 110 134 C110 134 60 104 60 72 C60 46 80 24 110 24Z" fill="#fff" ${STK}/><circle cx="110" cy="70" r="18" fill="#8db4f5" ${STK}/></g>`) },
  { m: ['5%', '31%', '75 ngày'], tone: 'is-pink', industry: 'B2B & phần mềm', title: 'Case study mẫu: nội dung trả lời trực diện cho trang giải pháp', text: 'Mô tả việc viết lại trang dịch vụ theo câu hỏi khách hay hỏi. Dữ liệu minh họa.', art: SVG(`<g transform="rotate(-6 110 75)"><rect x="44" y="18" width="132" height="118" rx="12" fill="#fff" ${STK}/><path d="M64 46 H134" stroke="#102333" stroke-width="5" stroke-linecap="round"/><rect x="62" y="64" width="96" height="36" rx="8" fill="#dbe8ff" stroke="#0b57d0" stroke-width="3"/><path d="M72 78 H146 M72 90 H128" stroke="#0b57d0" stroke-width="3.5" stroke-linecap="round"/></g>`) },
];

export function renderClients() {
  const logos = CLIENTS.map((c) => `<li class="pf-logo"><svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">${c.shape}</svg><b>${e(c.name)}</b></li>`).join('');
  const proofs = PROOFS.map((p) => `<li class="pf-proof"><div class="pf-art" aria-hidden="true">${p.art}</div><b data-count="${p.value}" data-suffix="${p.suffix}">${p.value.toLocaleString('vi-VN')}${p.suffix}</b><span>${e(p.label)}</span></li>`).join('');
  return `<section class="gp-section pf-clients" aria-labelledby="home-clients"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="home-clients">Khách hàng và bằng chứng năng lực</h2><p class="pf-note">Dữ liệu minh họa, sẽ thay bằng dữ liệu đã xác nhận.</p></div>
    <div class="pf-marquee" aria-label="Logo khách hàng (minh họa)"><div class="pf-track"><ul class="pf-logos">${logos}${logos}</ul><ul class="pf-logos" aria-hidden="true">${logos}${logos}</ul></div></div>
    <ul class="pf-proofs">${proofs}</ul>
  </div></section>`;
}

export function renderCaseStudy() {
  const live = LIVE_ROUTES.includes('/case-study/');
  const nums = (c) => `<div class="cs-nums"><b>${c.m[0]}</b><i class="cs-arrow" aria-hidden="true"></i><b class="is-after">${c.m[1]}</b></div>`;
  const big = CASES[0];
  const note = (c, k) => `<article class="cs-note ${c.tone}"><div class="cs-st" aria-hidden="true">${c.art}</div><small>${e(c.industry)}</small><h3>${e(c.title)}</h3>${nums(c)}<span class="cs-cap">Câu hỏi được AI nhắc tên · ${e(c.m[2])}</span></article>`;
  return `<section class="gp-section pf-cases" aria-labelledby="home-cases"><div class="gp-shell">
    <div class="gx-cmp-head"><h2 id="home-cases">Case study và kết quả</h2><p>Mỗi case study nêu bối cảnh, việc đã làm và kết quả đo bằng cùng một bộ câu hỏi theo kỳ. Ba thẻ dưới đây là dữ liệu minh họa.</p></div>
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
