/* Trang chu: dai website mau chay qua vach quet o giua man hinh.
   - Moi the co 2 lop chong nhau: giao dien (.gs-card--page) va phan chu AI doc (.gs-card--code).
     Khi the di qua vach, clip-path cat dan: ben trai vach hien chu, ben phai vach hien giao dien.
   - <canvas> ve vach sang va hat pixel ban ra tu vach; hat day len khi co the dang qua vach.
   - Desktop: keo de cuon, tha ra troi theo quan tinh roi cham lai toc do nen.
   - Chi chay khi section trong man hinh va tab dang hien; giam chuyen dong thi dung yen mot khung.
   Du lieu duoi day la website MAU de minh hoa, khong phai khach hang that. */
(() => {
  const stage = document.querySelector('[data-ai-scan]');
  if (!stage) return;
  stage.hidden = false; // giu san cho, dung the sau khong day noi dung ben duoi
  // Chi dung 12 the website mau khi khach cuon gan toi, khong lam nang luc mo trang.
  const near = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    near.disconnect();
    init();
  }, { rootMargin: '900px 0px' });
  near.observe(stage.closest('section') || stage);

  function init() {
  const line = stage.querySelector('.gs-line');
  const canvas = stage.querySelector('.gs-canvas');
  const tpl = stage.querySelector('template[data-ai-scan-imgs]');
  if (!line || !canvas || !tpl) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const img = {};
  tpl.content.querySelectorAll('img').forEach((el) => { img[el.dataset.key] = el.getAttribute('src'); });

  const PAGES = [
    { img: 'hospitality', tag: 'Khách sạn', nav: ['Phòng', 'Ưu đãi', 'Liên hệ'], title: 'Nghỉ dưỡng sát biển cho cả gia đình', cta: 'Đặt phòng',
      code: ['<h1>Nghỉ dưỡng sát biển cho cả gia đình</h1>', '', '<p>Trải nghiệm đẳng cấp, dịch vụ tận tâm,', 'không gian sang trọng bậc nhất.</p>', '', '<h2>Phòng nghỉ</h2>', '<p>Phòng hướng biển, đầy đủ tiện nghi.</p>', '', '<img src="hero.jpg" alt="">', '<a href="/dat-phong">Đặt phòng</a>'],
      found: 3, total: 8, missing: 'giá phòng, chính sách hủy' },
    { img: 'retail', tag: 'Nội thất', nav: ['Sản phẩm', 'Bộ sưu tập', 'Cửa hàng'], title: 'Nội thất gỗ cho căn hộ nhỏ', cta: 'Mua ngay',
      code: ['<h1>Nội thất gỗ cho căn hộ nhỏ</h1>', '', '<p>Thiết kế tinh tế, chất lượng hàng đầu,', 'giá tốt nhất thị trường.</p>', '', '<h2>Sản phẩm nổi bật</h2>', '<p>Bàn, ghế, kệ gỗ tự nhiên.</p>', '', '<img src="banner.jpg" alt="">', '<a href="/mua">Mua ngay</a>'],
      found: 2, total: 7, missing: 'kích thước, bảo hành, phí giao' },
    { img: 'education', tag: 'Đào tạo', nav: ['Khóa học', 'Giảng viên', 'Liên hệ'], title: 'Khóa tiếng Anh cho người đi làm', cta: 'Học thử miễn phí',
      code: ['<h1>Khóa tiếng Anh cho người đi làm</h1>', '', '<p>Phương pháp độc quyền, hiệu quả vượt trội,', 'tự tin giao tiếp sau một khóa.</p>', '', '<h2>Vì sao chọn chúng tôi</h2>', '<p>Giảng viên giàu kinh nghiệm.</p>', '', '<a href="/hoc-thu">Học thử miễn phí</a>'],
      found: 4, total: 9, missing: 'học phí, lịch học, đầu ra' },
    { img: 'b2b', tag: 'Phần mềm', nav: ['Giải pháp', 'Khách hàng', 'Liên hệ'], title: 'Phần mềm quản lý kho cho doanh nghiệp', cta: 'Nhận demo',
      code: ['<h1>Phần mềm quản lý kho</h1>', '', '<p>Giải pháp toàn diện, công nghệ tiên tiến,', 'tối ưu vận hành cho mọi doanh nghiệp.</p>', '', '<h2>Tính năng</h2>', '<p>Nhập xuất, tồn kho, báo cáo.</p>', '', '<a href="/demo">Nhận demo</a>'],
      found: 3, total: 8, missing: 'giá theo gói, tích hợp, thời gian triển khai' },
    { img: 'healthcare', tag: 'Nha khoa', nav: ['Dịch vụ', 'Bác sĩ', 'Đặt lịch'], title: 'Phòng khám nha khoa gia đình', cta: 'Đặt lịch khám',
      code: ['<h1>Phòng khám nha khoa gia đình</h1>', '', '<p>Chăm sóc tận tâm, trang thiết bị hiện đại,', 'mang lại nụ cười tự tin.</p>', '', '<h2>Dịch vụ</h2>', '<p>Niềng răng, trồng răng, tẩy trắng.</p>', '', '<a href="/dat-lich">Đặt lịch khám</a>'],
      found: 2, total: 8, missing: 'bảng giá, bác sĩ phụ trách, giờ khám' },
    { img: 'property', tag: 'Căn hộ', nav: ['Dự án', 'Mặt bằng', 'Liên hệ'], title: 'Căn hộ hai phòng ngủ gần trung tâm', cta: 'Nhận báo giá',
      code: ['<h1>Căn hộ hai phòng ngủ gần trung tâm</h1>', '', '<p>Vị trí đắc địa, tiện ích đẳng cấp,', 'không gian sống lý tưởng.</p>', '', '<h2>Tiện ích</h2>', '<p>Hồ bơi, phòng gym, công viên.</p>', '', '<a href="/bao-gia">Nhận báo giá</a>'],
      found: 3, total: 9, missing: 'pháp lý, tiến độ, cách thanh toán' },
  ];

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const notesOf = (p) => [
    `<!-- AI đọc: ${p.total} câu khách hay hỏi -->`,
    `<!-- trả lời được: ${p.found}/${p.total} -->`,
    `<!-- còn thiếu: ${p.missing} -->`,
    '<!-- ảnh không có mô tả (alt) -->',
  ].join('\n');
  // To mau the HTML trong lop code (sau khi da escape).
  const tint = (s) => esc(s).replace(/(\w+)=(&quot;[^&]*&quot;)/g, '<span class="a">$1=$2</span>').replace(/(&lt;\/?[a-z0-9]+|&gt;)/g, '<span class="t">$1</span>');
  const cardHtml = (p) => `<div class="gs-card gs-card--page"><img src="${esc(img[p.img] || '')}" alt="" width="720" height="480" loading="lazy" decoding="async"><span class="gs-shade"></span><div class="gs-nav"><b>${esc(p.tag)}</b>${p.nav.map((n) => `<span>${esc(n)}</span>`).join('')}</div><div class="gs-hero"><b>${esc(p.title)}</b><span>${esc(p.cta)}</span></div></div><div class="gs-card gs-card--code"><div class="gs-code"><pre>${p.code.map(tint).join('\n')}</pre><pre class="gs-notes">${esc(notesOf(p))}</pre></div></div>`;

  // Hai bo the giong nhau de vong lap noi lien khi cuon het mot bo.
  const seq = [...PAGES, ...PAGES];
  line.innerHTML = seq.map((p) => `<div class="gs-wrap">${cardHtml(p)}</div>`).join('');
  const cards = [...line.children].map((wrap, i) => ({ wrap, page: wrap.firstElementChild, code: wrap.lastElementChild, data: seq[i], base: 0, state: '' }));

  stage.hidden = false;

  /* ---------------- Vach quet + hat sang (canvas) ---------------- */
  const COLORS = ['#0b57d0', '#2f7bff', '#2f7bff', '#5b9bff', '#9bf0d6', '#cfe0ff'];
  const ctx = canvas.getContext('2d');
  const beam = document.createElement('canvas');
  const bctx = beam.getContext('2d');
  const fx = { w: 0, h: 0, dpr: 1, cx: 0, parts: [], glow: 1, inten: 0.8, cap: 260 };
  const rnd = (a, b) => Math.random() * (b - a) + a;
  const makeParticle = () => {
    const k = fx.inten / 0.8;
    const pad = Math.min(18, fx.h * 0.12);
    return { x: fx.cx + rnd(-1.5, 1.5), y: rnd(pad, Math.max(pad + 1, fx.h - pad)), vx: rnd(0.3, 1.2) * (1 + (k - 1) * 1.2), vy: rnd(-0.18, 0.18), r: rnd(0.6, 2) * (1 + (k - 1) * 0.7), a: rnd(0.5, 0.9), life: 1, decay: rnd(0.004, 0.02), tw: rnd(0.02, 0.08), ta: rnd(0.05, 0.2), t: 0, c: COLORS[(Math.random() * COLORS.length) | 0] };
  };
  function drawBeam(active) {
    const x = fx.cx, bw = 3;
    fx.glow += ((active ? 3.2 : 1) - fx.glow) * 0.05;
    const g = fx.glow;
    bctx.globalCompositeOperation = 'source-over';
    bctx.clearRect(0, 0, beam.width, beam.height);
    const band = (half, stops) => {
      const grad = bctx.createLinearGradient(x - half, 0, x + half, 0);
      stops.forEach(([o, c]) => grad.addColorStop(o, c));
      bctx.fillStyle = grad;
      bctx.fillRect(x - half, 0, half * 2, fx.h);
    };
    band(bw * 4, [[0, 'rgba(11,87,208,0)'], [0.4, `rgba(47,123,255,${Math.min(1, 0.85 * g)})`], [0.5, `rgba(155,240,214,${Math.min(1, g)})`], [0.6, `rgba(47,123,255,${Math.min(1, 0.85 * g)})`], [1, 'rgba(11,87,208,0)']]);
    band(bw * 10, [[0, 'rgba(47,123,255,0)'], [0.5, `rgba(47,123,255,${0.16 * g})`], [1, 'rgba(47,123,255,0)']]);
    band(bw * 22, [[0, 'rgba(47,123,255,0)'], [0.5, `rgba(47,123,255,${0.06 * g})`], [1, 'rgba(47,123,255,0)']]);
    const fade = Math.min(0.45, 24 / Math.max(1, fx.h));
    const v = bctx.createLinearGradient(0, 0, 0, fx.h);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(fade, 'rgba(0,0,0,1)'); v.addColorStop(1 - fade, 'rgba(0,0,0,1)'); v.addColorStop(1, 'rgba(0,0,0,0)');
    bctx.globalCompositeOperation = 'destination-in';
    bctx.fillStyle = v;
    bctx.fillRect(0, 0, beam.width, beam.height);
    ctx.drawImage(beam, 0, 0, beam.width, beam.height, 0, 0, fx.w, fx.h);
  }
  function renderFx(steps, active) {
    const small = fx.w < 700;
    const target = active ? 1.8 : 0.8;
    fx.inten += (target - fx.inten) * 0.05 * steps;
    fx.cap = Math.round((active ? 1100 : 260) * (small ? 0.45 : 1));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);
    drawBeam(active);
    for (let i = 0; i < fx.parts.length; i += 1) {
      const p = fx.parts[i];
      p.x += p.vx * steps; p.y += p.vy * steps; p.t += steps;
      p.life -= p.decay * steps;
      if (p.life <= 0 || p.x > fx.w + 10 || p.y < 2 || p.y > fx.h - 2) { fx.parts[i] = makeParticle(); continue; }
      const edge = Math.max(0, Math.min(1, p.y / 24, (fx.h - p.y) / 24));
      const alpha = Math.max(0, Math.min(1, (p.a * p.life + Math.sin(p.t * p.tw) * p.ta) * edge));
      const s = Math.max(1, Math.round(p.r * (small ? 0.9 : 1.4)));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.c;
      ctx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s);
    }
    ctx.globalAlpha = 1;
    const k = fx.inten / 0.8;
    let spawn = (Math.random() < fx.inten ? 1 : 0) + (k > 1.1 && Math.random() < (k - 1) * 1.2 ? 2 : 0) + (k > 1.5 && Math.random() < (k - 1.5) * 1.8 ? 3 : 0);
    while (spawn-- > 0 && fx.parts.length < fx.cap) fx.parts.push(makeParticle());
    if (fx.parts.length > fx.cap + 60) fx.parts.length -= Math.min(15, fx.parts.length - fx.cap);
  }

  /* ---------------- Dai the + cat theo vach quet ---------------- */
  const SCAN = 8;
  const m = { pos: 0, vel: 170, dir: -1, min: 46, friction: 0.96, cw: 0, gap: 0, total: 0, width: 0, drag: false, lastX: 0, mvel: 0, key: -1, shown: -1 };
  function measure() {
    const r = stage.getBoundingClientRect();
    m.width = r.width;
    m.cw = cards[0].wrap.offsetWidth;
    m.gap = parseFloat(getComputedStyle(line).columnGap) || 0;
    cards.forEach((c, i) => { c.base = i * (m.cw + m.gap); });
    m.total = PAGES.length * (m.cw + m.gap);
    fx.dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.w = r.width; fx.h = canvas.offsetHeight; fx.cx = r.width / 2;
    canvas.width = Math.round(fx.w * fx.dpr); canvas.height = Math.round(fx.h * fx.dpr);
    beam.width = Math.round(fx.w); beam.height = Math.round(fx.h);
  }
  const wrapPos = () => { while (m.pos <= -m.total) m.pos += m.total; while (m.pos > 0) m.pos -= m.total; };
  function applyScan() {
    const zL = m.width / 2 - SCAN / 2, zR = m.width / 2 + SCAN / 2;
    let active = false;
    for (let i = 0; i < cards.length; i += 1) {
      const c = cards[i], left = m.pos + c.base, right = left + m.cw;
      if (left < zR && right > zL) {
        active = true;
        const passedL = Math.max(zL - left, 0), passedR = Math.min(zR - left, m.cw);
        c.page.style.clipPath = `inset(0 0 0 ${(passedL / m.cw) * 100}%)`;
        c.code.style.clipPath = `inset(0 ${100 - (passedR / m.cw) * 100}% 0 0)`;
        c.state = 'scan';
      } else if (right <= zL) {
        if (c.state !== 'code') { c.state = 'code'; c.page.style.clipPath = 'inset(0 0 0 100%)'; c.code.style.clipPath = 'inset(0 0 0 0)'; }
      } else if (c.state !== 'page') {
        c.state = 'page'; c.page.style.clipPath = 'inset(0 0 0 0)'; c.code.style.clipPath = 'inset(0 100% 0 0)';
      }
    }
    return active;
  }
  function place() {
    wrapPos();
    line.style.transform = `translate3d(${m.pos}px,0,0)`;
    return applyScan();
  }

  measure();
  // Bat dau voi mot the vua di qua vach khoang 15%.
  m.pos = m.width / 2 - (m.cw + m.gap) - m.cw * 0.15;

  if (reduce) {
    m.pos = m.width / 2 - (m.cw + m.gap) - m.cw * 0.5;
    const active = place();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);
    drawBeam(active);
    stage.classList.add('is-ready');
    new ResizeObserver(() => { measure(); const a = place(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0); drawBeam(a); }).observe(stage);
    return;
  }

  let raf = 0, last = 0, visible = false;
  function frame(t) {
    const dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    if (!m.drag) {
      if (m.vel > m.min) m.vel = Math.max(m.min, m.vel * Math.pow(m.friction, dt * 60));
      else m.vel = m.min;
      m.pos += m.vel * m.dir * dt;
    }
    const active = place();
    renderFx(dt * 60, active);
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (raf || !visible || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  place();
  requestAnimationFrame(() => stage.classList.add('is-ready'));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { rootMargin: '80px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  new ResizeObserver(() => { measure(); place(); }).observe(stage);

  /* ---------------- Keo tren desktop ---------------- */
  const canDrag = () => window.innerWidth > 640;
  line.addEventListener('pointerdown', (e) => {
    if (!canDrag() || e.button !== 0) return;
    m.drag = true; m.lastX = e.clientX; m.mvel = 0;
    line.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
  });
  line.addEventListener('pointermove', (e) => {
    if (!m.drag) return;
    const dx = e.clientX - m.lastX;
    m.pos += dx; m.mvel = dx * 60; m.lastX = e.clientX;
  });
  const release = () => {
    if (!m.drag) return;
    m.drag = false;
    stage.classList.remove('is-dragging');
    if (Math.abs(m.mvel) > m.min) { m.vel = Math.min(Math.abs(m.mvel), 1600); m.dir = m.mvel > 0 ? 1 : -1; }
    else m.vel = 100;
  };
  line.addEventListener('pointerup', release);
  line.addEventListener('pointercancel', release);
  line.addEventListener('dragstart', (e) => e.preventDefault());
  }
})();
