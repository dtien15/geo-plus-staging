/* Bo icon dong cua GEO PLUS: o kinh bo goc mau sang, net trang phat sang, moi icon co chuyen dong rieng.
   Dung: geoIcon('audit', { hue: 'blue', cls: 'wy-svg' }) -> chuoi <svg>.
   - CSS chuyen dong: src/assets/geo-icons.css (lop gi-*). JS dung khi ra khoi man hinh: src/assets/geo-icons.js.
   - Trang nao dung icon thi nap ca hai file tren.
   - Quy tac ve va them icon moi: .claude/skills/geo-icon/SKILL.md */

export const GI_HUES = {
  blue: { t1: '#1d4a86', t2: '#10305f', glow: '#38bdf8', line: '#7dd3fc', acc: '#38bdf8', soft: '#e0f7ff', inner: '#0b2448' },
  violet: { t1: '#3a2f8c', t2: '#1c1a5c', glow: '#8b5cf6', line: '#c4b5fd', acc: '#a78bfa', soft: '#ede9fe', inner: '#120f3d' },
  teal: { t1: '#0f5a5c', t2: '#0b3448', glow: '#34d399', line: '#6ee7b7', acc: '#34d399', soft: '#d1fae5', inner: '#083636' },
  amber: { t1: '#7a4a12', t2: '#3f2a1a', glow: '#f59e0b', line: '#fde68a', acc: '#fbbf24', soft: '#fff7e6', inner: '#33200d' },
  rose: { t1: '#7a1f45', t2: '#3f1430', glow: '#f472b6', line: '#fbcfe8', acc: '#f472b6', soft: '#fdf2f8', inner: '#2e0c20' },
};

let seq = 0;

// Moi ham nhan (p = mau, u = tien to id rieng) va tra ve { defs, body }.
const GLYPHS = {
  // Kiem tra: tai lieu, vach quet chay doc, kinh lup do tim
  audit: (p, u) => ({
    defs: `<linearGradient id="${u}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.acc}" stop-opacity="0"/><stop offset="1" stop-color="${p.acc}" stop-opacity=".55"/></linearGradient><clipPath id="${u}-c"><rect x="46" y="36" width="60" height="78" rx="9"/></clipPath>`,
    body: `<rect x="46" y="36" width="60" height="78" rx="9" fill="${p.inner}" stroke="${p.line}" stroke-width="3"/>
<g fill="none" stroke-width="3.5" stroke-linecap="round"><path class="gi-hl" d="M58 56h32"/><path class="gi-hl gi-d2" d="M58 70h24"/><path class="gi-hl gi-d4" d="M58 84h28"/></g>
<g clip-path="url(#${u}-c)"><g class="gi-scan"><rect x="46" y="22" width="60" height="18" fill="url(#${u}-b)"/><rect x="46" y="39" width="60" height="2.5" fill="${p.soft}"/></g></g>
<g class="gi-lens"><circle cx="108" cy="104" r="17" fill="${p.acc}" fill-opacity=".22" stroke="#fff" stroke-width="4"/><path d="M120 116l12 12" stroke="${p.acc}" stroke-width="7" stroke-linecap="round"/><circle cx="102" cy="98" r="4" fill="#fff" opacity=".8"/></g>`,
  }),
  // Thuc hien: cua so code, dong code tu go, banh rang quay, du lieu chay
  code: (p) => ({
    body: `<rect x="32" y="44" width="90" height="74" rx="10" fill="${p.inner}" stroke="${p.line}" stroke-width="2.5"/>
<g fill="${p.line}"><circle cx="43" cy="54" r="2.6"/><circle cx="51" cy="54" r="2.6" opacity=".6"/><circle cx="59" cy="54" r="2.6" opacity=".35"/></g>
<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M58 68l-11 12 11 12"/><path d="M96 68l11 12-11 12"/><path d="M83 64l-12 32"/></g>
<rect class="gi-typ" x="44" y="104" width="40" height="4" rx="2" fill="${p.acc}"/><rect class="gi-typ gi-d3" x="88" y="104" width="18" height="4" rx="2" fill="${p.line}" opacity=".7"/><rect class="gi-blink" x="109" y="101" width="3" height="10" fill="#fff"/>
<g class="gi-spin"><circle cx="118" cy="42" r="12" fill="none" stroke="${p.acc}" stroke-width="7" stroke-dasharray="4.7 4.7"/><circle cx="118" cy="42" r="8" fill="${p.t1}" stroke="${p.soft}" stroke-width="2.5"/></g>
<path class="gi-flow" d="M22 128h24l8-8" fill="none" stroke="${p.line}" stroke-width="2"/><circle cx="54" cy="120" r="3" fill="#fff"/>`,
  }),
  // Do luong: cot moc len, duong xu huong tu ve, diem cuoi nhap nhay
  chart: (p, u) => ({
    defs: `<linearGradient id="${u}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.line}"/><stop offset="1" stop-color="${p.acc}" stop-opacity=".5"/></linearGradient>`,
    body: `<g stroke="#fff" stroke-opacity=".12" stroke-width="1"><path d="M38 60h86M38 80h86M38 100h86"/></g>
<rect class="gi-grow" x="44" y="96" width="13" height="22" rx="3" fill="url(#${u}-b)"/><rect class="gi-grow gi-d1" x="63" y="84" width="13" height="34" rx="3" fill="url(#${u}-b)"/><rect class="gi-grow gi-d2" x="82" y="72" width="13" height="46" rx="3" fill="url(#${u}-b)"/><rect class="gi-grow gi-d3" x="101" y="56" width="13" height="62" rx="3" fill="url(#${u}-b)"/>
<path d="M38 120h86" stroke="${p.soft}" stroke-width="3" stroke-linecap="round"/>
<path class="gi-draw" d="M48 88l20-12 19 6 32-38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle class="gi-ping" cx="119" cy="44" r="6" fill="none" stroke="${p.line}" stroke-width="2"/><circle cx="119" cy="44" r="5" fill="#fff"/>`,
  }),
  // Mo rong: ten lua lo lung, lua phut, ve tinh quay quanh, sao lap lanh
  rocket: (p) => ({
    body: `<ellipse cx="80" cy="82" rx="54" ry="20" fill="none" stroke="${p.line}" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="3 5" transform="rotate(-18 80 82)"/>
<circle r="4.5" fill="${p.acc}"><animateMotion dur="4s" repeatCount="indefinite" path="M134 82a54 20 0 1 1-108 0a54 20 0 1 1 108 0"/></circle>
<g class="gi-bob"><path class="gi-flick" d="M72 100q8 26 16 0z" fill="#fb923c"/><path class="gi-flick" d="M76 100q4 14 8 0z" fill="#fde68a"/>
<path d="M68 86l-12 14 1 8 11-6zM92 86l12 14-1 8-11-6z" fill="${p.acc}"/>
<path d="M80 34c15 12 19 36 13 66H67c-6-30-2-54 13-66z" fill="${p.soft}" stroke="${p.line}" stroke-width="2.5"/>
<circle cx="80" cy="64" r="8" fill="#38bdf8" stroke="#1e3a5f" stroke-width="3"/></g>
<g fill="#fff"><path class="gi-tw" d="M40 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="gi-tw gi-d3" d="M122 38l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><path class="gi-tw gi-d5" d="M124 110l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/></g>`,
  }),
  // Website da duoc kiem tra: cua so trinh duyet, khoi noi dung sang dan, dau tich bat ra
  'site-check': (p) => ({
    body: `<rect x="32" y="38" width="92" height="72" rx="10" fill="${p.inner}" stroke="${p.line}" stroke-width="2.5"/>
<path d="M32 52h92" stroke="${p.line}" stroke-opacity=".5" stroke-width="2"/><g fill="${p.line}"><circle cx="42" cy="45" r="2.4"/><circle cx="50" cy="45" r="2.4" opacity=".6"/><circle cx="58" cy="45" r="2.4" opacity=".35"/></g>
<rect class="gi-hl-f" x="42" y="62" width="44" height="7" rx="3.5" fill="#fff"/><rect class="gi-typ gi-d1" x="42" y="76" width="56" height="4" rx="2" fill="${p.line}" opacity=".6"/><rect class="gi-typ gi-d3" x="42" y="86" width="40" height="4" rx="2" fill="${p.line}" opacity=".6"/>
<rect x="94" y="60" width="20" height="22" rx="4" fill="${p.acc}" fill-opacity=".35" stroke="${p.line}" stroke-width="1.5"/>
<g class="gi-pop"><circle cx="114" cy="108" r="17" fill="${p.acc}" stroke="#fff" stroke-width="3"/><path class="gi-check" d="M106 108l6 6 10-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  }),
  // Bo cau hoi AI da chay: hai bong chat, dau ba cham dang go
  'chat-run': (p) => ({
    body: `<path d="M44 38h48a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14H58l-14 12V84a14 14 0 0 1-14-14V52a14 14 0 0 1 14-14z" fill="${p.inner}" stroke="${p.line}" stroke-width="2.5" stroke-linejoin="round"/>
<rect class="gi-typ" x="44" y="54" width="40" height="4" rx="2" fill="${p.line}"/><rect class="gi-typ gi-d2" x="44" y="65" width="26" height="4" rx="2" fill="${p.line}" opacity=".6"/>
<path d="M78 76h40a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12h-4v12l-14-12H78a12 12 0 0 1-12-12V88a12 12 0 0 1 12-12z" fill="${p.acc}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>
<g fill="#fff"><circle class="gi-dot" cx="86" cy="96" r="4.5"/><circle class="gi-dot gi-d1" cx="98" cy="96" r="4.5"/><circle class="gi-dot gi-d2" cx="110" cy="96" r="4.5"/></g>
<path class="gi-tw" d="M128 36l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`,
  }),
  // Nhom nganh: nut trung tam ket noi cac nut ve tinh, du lieu chay tren day
  network: (p) => ({
    body: `<g fill="none" stroke="${p.line}" stroke-width="2" stroke-linecap="round"><path class="gi-flow" d="M80 80L42 50"/><path class="gi-flow" d="M80 80l40-32"/><path class="gi-flow" d="M80 80l42 26"/><path class="gi-flow" d="M80 80v42"/><path class="gi-flow" d="M80 80l-44 22"/></g>
<g fill="${p.inner}" stroke="${p.line}" stroke-width="2.5"><circle cx="42" cy="50" r="8"/><circle cx="120" cy="48" r="8"/><circle cx="122" cy="106" r="8"/><circle cx="80" cy="122" r="8"/><circle cx="36" cy="102" r="8"/></g>
<g fill="#fff"><circle class="gi-tw" cx="42" cy="50" r="3"/><circle class="gi-tw gi-d2" cx="120" cy="48" r="3"/><circle class="gi-tw gi-d4" cx="122" cy="106" r="3"/><circle class="gi-tw gi-d1" cx="80" cy="122" r="3"/><circle class="gi-tw gi-d3" cx="36" cy="102" r="3"/></g>
<circle class="gi-ping" cx="80" cy="80" r="15" fill="none" stroke="${p.line}" stroke-width="2"/><circle cx="80" cy="80" r="15" fill="${p.acc}" stroke="#fff" stroke-width="3"/><circle cx="80" cy="80" r="5" fill="#fff"/>`,
  }),
  // AI khong nhac ten: tai lieu dang quet, huy hieu X lac nhe
  unseen: (p, u) => ({
    defs: `<linearGradient id="${u}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.acc}" stop-opacity="0"/><stop offset="1" stop-color="${p.acc}" stop-opacity=".5"/></linearGradient><clipPath id="${u}-c"><rect x="38" y="34" width="62" height="80" rx="9"/></clipPath>`,
    body: `<rect x="38" y="34" width="62" height="80" rx="9" fill="${p.inner}" stroke="${p.line}" stroke-width="3"/>
<g fill="none" stroke-width="3.5" stroke-linecap="round"><path class="gi-hl" d="M50 54h36"/><path class="gi-hl gi-d2" d="M50 68h26"/><path class="gi-hl gi-d4" d="M50 82h32"/><path class="gi-hl gi-d5" d="M50 96h20"/></g>
<g clip-path="url(#${u}-c)"><g class="gi-scan"><rect x="38" y="20" width="62" height="18" fill="url(#${u}-b)"/><rect x="38" y="37" width="62" height="2.5" fill="${p.soft}"/></g></g>
<g class="gi-shake"><circle cx="110" cy="106" r="19" fill="${p.acc}" stroke="#fff" stroke-width="3"/><path d="M102 98l16 16M118 98l-16 16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,
  }),
  // AI mo ta sai: bong chat co mot dong bi nhieu (sai), canh bao nhap nhay
  'wrong-answer': (p) => ({
    body: `<path d="M46 36h70a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H64l-18 16v-16a16 16 0 0 1-16-16V52a16 16 0 0 1 16-16z" fill="${p.inner}" stroke="${p.line}" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="44" y="54" width="62" height="5" rx="2.5" fill="#fff" opacity=".75"/><rect class="gi-glitch" x="44" y="68" width="46" height="5" rx="2.5" fill="${p.line}"/><rect x="44" y="82" width="54" height="5" rx="2.5" fill="#fff" opacity=".45"/>
<g class="gi-pulse"><path d="M118 88l20 34H98z" fill="${p.acc}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M118 100v10" stroke="${p.inner}" stroke-width="4" stroke-linecap="round"/><circle cx="118" cy="116" r="2.4" fill="${p.inner}"/></g>`,
  }),
  // Chua biet bat dau tu dau: la ban, vong vach quay cham, kim dao tim huong
  compass: (p) => ({
    body: `<circle cx="80" cy="80" r="44" fill="${p.inner}" stroke="${p.line}" stroke-width="3"/>
<g class="gi-spin-slow" stroke="${p.line}" stroke-width="3" stroke-linecap="round"><path d="M80 42v8M80 110v8M42 80h8M110 80h8" /><path d="M53 53l5 5M102 102l5 5M107 53l-5 5M58 102l-5 5" stroke-opacity=".5"/></g>
<g class="gi-wobble"><path d="M80 50l10 30H70z" fill="${p.acc}"/><path d="M80 110l10-30H70z" fill="#fff" opacity=".85"/></g>
<circle cx="80" cy="80" r="6" fill="#fff" stroke="${p.inner}" stroke-width="2"/>
<path class="gi-tw" d="M128 36l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`,
  }),
  // Do truoc lam sau: bang kiem, dau tich lan luot hien
  checklist: (p) => ({
    body: `<rect x="40" y="36" width="80" height="94" rx="11" fill="${p.inner}" stroke="${p.line}" stroke-width="3"/><rect x="62" y="28" width="36" height="14" rx="6" fill="${p.acc}" stroke="#fff" stroke-width="2"/>
<g fill="none" stroke="${p.line}" stroke-width="2.5"><rect x="52" y="54" width="16" height="16" rx="4"/><rect x="52" y="78" width="16" height="16" rx="4"/><rect x="52" y="102" width="16" height="16" rx="4"/></g>
<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path class="gi-check" d="M55 62l4 4 7-8"/><path class="gi-check gi-d2" d="M55 86l4 4 7-8"/><path class="gi-check gi-d4" d="M55 110l4 4 7-8"/></g>
<g stroke-width="4" stroke-linecap="round"><path class="gi-hl" d="M76 62h32"/><path class="gi-hl gi-d2" d="M76 86h24"/><path class="gi-hl gi-d4" d="M76 110h28"/></g>`,
  }),
  // Viec lam kiem chung duoc: chong tep (robots.txt, llms.txt), dau tich bat ra
  files: (p) => ({
    body: `<rect x="56" y="28" width="62" height="80" rx="9" fill="${p.inner}" stroke="${p.line}" stroke-width="2" opacity=".55" transform="rotate(8 87 68)"/>
<path d="M38 42a9 9 0 0 1 9-9h34l18 18v62a9 9 0 0 1-9 9H47a9 9 0 0 1-9-9z" fill="${p.inner}" stroke="${p.line}" stroke-width="3" stroke-linejoin="round"/><path d="M81 33v18h18" fill="none" stroke="${p.line}" stroke-width="3" stroke-linejoin="round"/>
<g stroke-width="4" stroke-linecap="round"><path class="gi-hl" d="M50 64h30"/><path class="gi-hl gi-d2" d="M50 78h38"/><path class="gi-hl gi-d4" d="M50 92h22"/></g>
<rect class="gi-blink" x="76" y="88" width="3" height="9" fill="#fff"/>
<g class="gi-pop"><circle cx="110" cy="108" r="17" fill="${p.acc}" stroke="#fff" stroke-width="3"/><path class="gi-check" d="M102 108l6 6 10-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  }),
  // Bao cao trung thuc: bieu do cot, khien bao chung lo lung
  'report-shield': (p, u) => ({
    defs: `<linearGradient id="${u}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.line}"/><stop offset="1" stop-color="${p.acc}" stop-opacity=".5"/></linearGradient>`,
    body: `<rect x="32" y="44" width="84" height="80" rx="10" fill="${p.inner}" stroke="${p.line}" stroke-width="2.5"/>
<rect class="gi-grow" x="44" y="94" width="14" height="20" rx="3" fill="url(#${u}-b)"/><rect class="gi-grow gi-d1" x="64" y="80" width="14" height="34" rx="3" fill="url(#${u}-b)"/><rect class="gi-grow gi-d2" x="84" y="64" width="14" height="50" rx="3" fill="url(#${u}-b)"/>
<path d="M42 116h64" stroke="${p.soft}" stroke-width="2.5" stroke-linecap="round"/><path d="M42 56h30" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
<g class="gi-bob"><path d="M118 32l22 9v15c0 15-10 24-22 28-12-4-22-13-22-28V41z" fill="#fbbf24" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path class="gi-check" d="M109 58l6 6 11-12" fill="none" stroke="#3a2410" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  }),
  // Khung keu goi: bong chat AI voi ngoi sao lon toa sang
  'ai-spark': (p) => ({
    body: `<path d="M46 34h68a16 16 0 0 1 16 16v40a16 16 0 0 1-16 16H66l-20 18v-18a16 16 0 0 1-16-16V50a16 16 0 0 1 16-16z" fill="${p.inner}" stroke="${p.line}" stroke-width="2.5" stroke-linejoin="round"/>
<path class="gi-tw-big" d="M80 46l7 17 17 7-17 7-7 17-7-17-17-7 17-7z" fill="#fff"/>
<g fill="${p.acc}"><path class="gi-tw gi-d2" d="M110 46l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="gi-tw gi-d4" d="M50 88l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>
<g class="gi-pop"><circle cx="124" cy="112" r="15" fill="${p.acc}" stroke="#fff" stroke-width="3"/><path class="gi-check" d="M117 112l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  }),
  // Khung keu goi: kinh lup chua duong tang truong tu ve
  'lens-trend': (p, u) => ({
    defs: `<clipPath id="${u}-c"><circle cx="72" cy="72" r="32"/></clipPath>`,
    body: `<circle cx="72" cy="72" r="34" fill="${p.inner}" stroke="#fff" stroke-width="5"/>
<g clip-path="url(#${u}-c)"><path d="M40 84h64M40 64h64" stroke="#fff" stroke-opacity=".12"/><path class="gi-draw" d="M48 88l12-10 10 6 22-24" fill="none" stroke="${p.line}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle class="gi-ping" cx="92" cy="60" r="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="92" cy="60" r="4.5" fill="#fbbf24"/>
<path d="M98 98l26 26" stroke="${p.acc}" stroke-width="10" stroke-linecap="round"/><path d="M98 98l26 26" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`,
  }),
};

export const GEO_ICON_NAMES = Object.keys(GLYPHS);

export function geoIcon(name, { hue = 'blue', cls = '' } = {}) {
  const glyph = GLYPHS[name];
  const p = GI_HUES[hue];
  if (!glyph || !p) throw new Error(`geoIcon: khong co icon "${name}" hoac mau "${hue}"`);
  const u = `gi${++seq}`;
  const { defs = '', body } = glyph(p, u);
  return `<svg class="gi-svg${cls ? ` ${cls}` : ''}" viewBox="0 0 160 160" aria-hidden="true" focusable="false" style="--gi-line:${p.line};--gi-acc:${p.acc}"><defs><linearGradient id="${u}-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.t1}"/><stop offset="1" stop-color="${p.t2}"/></linearGradient>${defs}</defs>`
    + `<circle class="gi-glow" cx="80" cy="80" r="54" fill="${p.glow}" opacity=".4"/>`
    + `<rect x="14" y="14" width="132" height="132" rx="32" fill="url(#${u}-t)" stroke="${p.line}" stroke-opacity=".7" stroke-width="1.5"/>`
    + `<path d="M30 30h40" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>`
    + body.replace(/\n/g, '') + '</svg>';
}
