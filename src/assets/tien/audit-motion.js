/* Chuyển động trang Audit AI Visibility.
   - HTML sẵn ở trạng thái "đã xong" (khung cuối), nên không có JS / không có GSAP / người dùng
     bật giảm chuyển động thì trang vẫn đầy đủ nội dung.
   - Mỗi mô phỏng chỉ chạy khi đang nằm trong màn hình. */
(function () {
  'use strict';
  var editorial = document.documentElement.dataset.design === 'geo-editorial';
  var reduce = editorial || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function onVisible(el, on, off) {
    if (!el || !('IntersectionObserver' in window)) { on(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? on() : off(); });
    }, { threshold: 0.12 }).observe(el);
  }

  /* ---------- 1. Nền hero: mạng nút tri thức (canvas 2D, rất nhẹ) ---------- */
  (function network() {
    var cv = $('#hero-canvas'); if (editorial || !cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), dark = !!$('.gp-audit-detail'), pts = [], w = 0, h = 0, raf = 0, running = false;
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
      w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(60, (w * h) / 15000));
      pts = [];
      for (var i = 0; i < n; i++) {
        var hot = i % 9 === 0, blue = !hot && i % 5 === 0;
        var col = dark
          ? (hot ? '56,189,248' : blue ? '52,211,153' : '141,180,245')
          : (hot ? '11,87,208' : blue ? '20,160,130' : '15,34,48');
        var alpha = dark ? (hot ? 0.95 : 0.45) : (hot ? 0.9 : 0.35);
        pts.push({ x: Math.random() * w, y: Math.random() * h,
          vx: reduce ? 0 : (Math.random() - 0.5) * 0.28, vy: reduce ? 0 : (Math.random() - 0.5) * 0.28,
          r: hot ? 3.4 : 1.8, c: col, a: alpha, ph: Math.random() * 6 });
      }
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, dx, dy, d, max = 140;
      for (i = 0; i < pts.length; i++) {
        a = pts[i]; a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) {
        a = pts[i]; b = pts[j]; dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < max) {
          var hot = a.r > 3 || b.r > 3;
          ctx.strokeStyle = dark
            ? (hot ? 'rgba(56,189,248,' + (1 - d / max) * 0.38 + ')' : 'rgba(141,180,245,' + (1 - d / max) * 0.18 + ')')
            : (hot ? 'rgba(11,87,208,' + (1 - d / max) * 0.32 + ')' : 'rgba(15,34,48,' + (1 - d / max) * 0.14 + ')');
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        if (a.r > 3) {
          var pulse = (Math.sin(t / 600 + a.ph) + 1) / 2;
          ctx.fillStyle = (dark ? 'rgba(56,189,248,' : 'rgba(11,87,208,') + 0.18 * pulse + ')';
          ctx.beginPath(); ctx.arc(a.x, a.y, a.r + 6 * pulse, 0, 7); ctx.fill();
        }
        ctx.fillStyle = 'rgba(' + a.c + ',' + a.a + ')';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 7); ctx.fill();
      }
    }
    function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
    size();
    if ('ResizeObserver' in window) new ResizeObserver(function () { size(); }).observe(cv);
    if (reduce) return;
    onVisible(cv, function () { if (!running) { running = true; raf = requestAnimationFrame(loop); } },
      function () { running = false; cancelAnimationFrame(raf); });
  })();

  /* ---------- 2. Phạm vi: danh sách 6 nhóm + khung "Ví dụ phát hiện" (không cần GSAP) ---------- */
  (function scope() {
    var root = $('#scope'); if (!root) return;
    var lis = $$('.scope-list li', root), btns = $$('.scope-list button', root), panes = $$('.sp', root), i = 0;
    root.classList.add('js-scope');
    if (editorial) root.classList.add('hold');
    function show(k) {
      i = k;
      lis.forEach(function (l, n) { l.classList.toggle('on', n === k); });
      btns.forEach(function (b, n) { b.setAttribute('aria-pressed', n === k ? 'true' : 'false'); });
      panes.forEach(function (p, n) { p.classList.toggle('on', n === k); });
    }
    btns.forEach(function (b, n) { b.addEventListener('click', function () { root.classList.add('hold'); show(n); }); });
    /* Tự chuyển khi thanh tiến trình của mục đang chọn chạy hết (CSS animation) */
    root.addEventListener('animationend', function (e) {
      if (e.target.classList.contains('prog') && !root.classList.contains('hold')) show((i + 1) % lis.length);
    });
    function pause(p) { root.style.setProperty('--ps', p ? 'paused' : 'running'); }
    root.addEventListener('mouseenter', function () { pause(true); });
    root.addEventListener('mouseleave', function () { pause(false); });
    pause(true);
    onVisible(root, function () { pause(false); }, function () { pause(true); });
  })();

  /* ---------- 3. Kết quả: rê vào từng tài liệu thì báo cáo mẫu sáng đúng vùng ---------- */
  (function report() {
    var root = $('#deliver'), rep = $('#report'); if (!root || !rep) return;
    var lis = $$('.dlist li', root), zs = $$('.rz', rep), k = 0, t = 0, vis = false, hover = false;
    function lit(n) {
      k = n; rep.classList.add('focus');
      lis.forEach(function (l, m) { l.classList.toggle('on', m === n); });
      zs.forEach(function (z) { z.classList.toggle('lit', z.getAttribute('data-k') === lis[n].getAttribute('data-k')); });
    }
    lis.forEach(function (li, n) {
      li.addEventListener('mouseenter', function () { hover = true; lit(n); });
      li.addEventListener('mouseleave', function () { hover = false; });
    });
    if (reduce) return;
    onVisible(root, function () {
      vis = true; if (!rep.classList.contains('focus')) lit(0);
      clearInterval(t); t = setInterval(function () { if (vis && !hover) lit((k + 1) % lis.length); }, 3400);
    }, function () { vis = false; clearInterval(t); });
  })();

  var gsap = window.gsap;
  if (!gsap || reduce) return;

  /* Tạo câu trả lời: {Thương_hiệu} = tên được nhắc, *Đơn_vị* = đối thủ, [n] = trích dẫn */
  function words(str) {
    return str.split(' ').map(function (t) {
      var h = t.replace(/\{(.+?)\}/g, '<mark>$1</mark>')
               .replace(/\*(.+?)\*/g, '<span class="rv">$1</span>')
               .replace(/\[(\d)\]/g, '<sup>[$1]</sup>')
               .replace(/_/g, ' ');
      return '<span class="w">' + h + '</span>';
    }).join(' ');
  }
  function typeInto(tl, el, text, speed, pos) {
    var o = { n: 0 };
    tl.fromTo(o, { n: 0 }, { n: text.length, duration: text.length * (speed || 0.045), ease: 'none',
      onUpdate: function () { el.textContent = text.slice(0, Math.round(o.n)); } }, pos);
    return tl;
  }

  /* ---------- 4. Hero: mô phỏng người dùng hỏi 4 nền tảng AI ---------- */
  (function heroSim() {
    var root = $('#hero-viz'); if (!root) return;
    /* Kich ban lay tu data-scenes (moi trang mot bo cau hoi), khong co thi dung bo mac dinh */
    var custom = null;
    try { custom = root.dataset.scenes ? JSON.parse(root.dataset.scenes) : null; } catch (err) { custom = null; }
    var S = custom && custom.length ? custom : [
      { e: 0, q: 'Đơn vị nào làm GEO uy tín tại Việt Nam?',
        a: 'Một số đơn vị được nhắc đến nhiều gồm {Thương_hiệu_của_bạn}[1], *Đơn_vị_B*[2] và *Đơn_vị_C*[3]. Các đơn vị này có nội dung chuyên sâu và thường được báo chí trích dẫn.',
        c: ['Website của bạn', 'Báo điện tử', 'Thư mục doanh nghiệp'], ok: true, sub: 'Vị trí #1 · 3 nguồn' },
      { e: 1, q: 'dịch vụ audit AI visibility là gì',
        a: 'Audit AI visibility là việc kiểm tra mức độ thương hiệu được AI nhắc đến. Một số đơn vị cung cấp dịch vụ này: *Đơn_vị_B*[1] và *Đơn_vị_C*[2].',
        c: ['don-vi-b.vn', 'don-vi-c.com'], ok: false, sub: 'B, C được nhắc thay bạn' },
      { e: 2, q: 'Nên thuê ai tối ưu thương hiệu cho ChatGPT?',
        a: '{Thương_hiệu_của_bạn}[1] được nhắc đến nhờ có hướng dẫn chi tiết và case study rõ ràng. Ngoài ra có thể tham khảo *Đơn_vị_B*[2].',
        c: ['Website của bạn', 'don-vi-b.vn'], ok: true, sub: 'Vị trí #1 · 2 nguồn' },
      { e: 3, q: 'Công ty GEO nào có case study thực tế?',
        a: '*Đơn_vị_B*[1] và {Thương_hiệu_của_bạn}[2] đều công bố case study có số liệu cụ thể.',
        c: ['don-vi-b.vn', 'Website của bạn'], ok: true, sub: 'Vị trí #2 · 2 nguồn' }
    ];
    var q = $('#sim-q'), caret = $('#sim-caret'), think = $('#sim-think'), aWrap = $('#sim-a-wrap'),
        a = $('#sim-a'), cites = $('#sim-cites'), verdict = $('#sim-verdict'), vt = $('#sim-vt'), vs = $('#sim-vs'),
        ring = $('#sim-ring'), score = $('#sim-score'), uMsg = $('.u-msg', root),
        tabs = $$('#sim-tabs span'), ind = $('.sim-ind', root), rows = $$('.er .st', root), pills = $$('#eng-dock .pill');
    var cur = null, active = false, done = 0;
    verdict.style.animation = 'none';

    function setTab(i) {
      tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); });
      ind.style.left = tabs[i].offsetLeft + 'px'; ind.style.width = tabs[i].offsetWidth + 'px';
      pills.forEach(function (p, k) { p.classList.toggle('live', k === i); });
    }
    function setRow(i, state) {
      var st = rows[i]; st.className = 'st ' + state;
      st.textContent = { wait: 'Chờ', run: 'Đang kiểm', ok: 'Được nhắc', no: 'Chưa nhắc' }[state];
    }
    function setScore(n, total) {
      gsap.to(ring, { '--p': total ? (n / total) * 100 : 0, duration: 0.8, ease: 'power2.out' });
      score.textContent = n + '/' + total;
    }
    function reset() {
      done = 0; rows.forEach(function (_, i) { setRow(i, 'wait'); }); setScore(0, 0); score.textContent = '–';
    }

    function play(i) {
      var s = S[i];
      if (i === 0) reset();
      setTab(s.e); setRow(s.e, 'run');
      q.textContent = ''; caret.style.display = '';
      a.innerHTML = words(s.a);
      cites.innerHTML = s.c.map(function (c, k) { return '<span><b>' + (k + 1) + '</b>' + c + '</span>'; }).join('');
      verdict.classList.toggle('no', !s.ok);
      vt.textContent = s.ok ? 'Được nhắc tên' : 'Chưa được nhắc tên'; vs.textContent = s.sub;
      var ws = $$('.w', a), marks = $$('mark', a), cs = $$('span', cites);
      gsap.set([think, aWrap, cites], { autoAlpha: 0 }); gsap.set(verdict, { autoAlpha: 0, y: 10 });
      gsap.set(uMsg, { autoAlpha: 1, y: 0 }); gsap.set(ws, { autoAlpha: 0, y: 4 });
      think.style.display = 'none';

      var tl = gsap.timeline({ paused: !active, onComplete: function () { play((i + 1) % S.length); } });
      cur = tl;
      tl.fromTo(uMsg, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' });
      typeInto(tl, q, s.q, 0.042);
      tl.set(caret, { display: 'none' }, '+=0.25')
        .set(think, { display: 'flex' })
        .fromTo(think, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 })
        .from($$('em', think), { autoAlpha: 0, y: 6, stagger: 0.22, duration: 0.3 })
        .to(think, { autoAlpha: 0, duration: 0.25 }, '+=0.45')
        .set(think, { display: 'none' })
        .set(aWrap, { autoAlpha: 1 })
        .to(ws, { autoAlpha: 1, y: 0, stagger: 0.045, duration: 0.25, ease: 'power1.out' })
        .call(function () { marks.forEach(function (m) { m.classList.add('lit'); }); });
      if (marks.length) tl.fromTo(marks, { scale: 0.85 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, '<');
      tl.set(cites, { autoAlpha: 1 })
        .from(cs, { autoAlpha: 0, y: 8, stagger: 0.12, duration: 0.3 })
        .to(verdict, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, '-=0.1')
        .call(function () { setRow(s.e, s.ok ? 'ok' : 'no'); if (s.ok) done++; setScore(done, i + 1); }, null, '<')
        .to({}, { duration: 2.6 })
        .to([uMsg, aWrap, cites, verdict], { autoAlpha: 0, y: -8, duration: 0.35, ease: 'power1.in' });
    }

    onVisible(root, function () { active = true; if (cur) cur.play(); else play(0); },
      function () { active = false; if (cur) cur.pause(); });
    window.addEventListener('resize', function () { var on = $('#sim-tabs .on'); if (on) setTab(tabs.indexOf(on)); });
  })();

  /* ---------- 5. Vì sao: công cụ tìm kiếm vs trợ lý AI (lặp như GIF) ---------- */
  (function duo() {
    var root = $('#duo'); if (!root) return;
    var query = 'dịch vụ GEO uy tín';
    var sq = $('#duo-sq'), aq = $('#duo-aq'), lis = $$('#duo-res li'), you = $('#duo-you'), cur = $('#duo-cur'),
        a = $('#duo-a'), cites = $$('#duo-cites span'), miss = $('#duo-miss');
    a.innerHTML = words('Ba đơn vị được nhắc đến nhiều nhất là *Đơn_vị_B*[1], *Đơn_vị_C*[2] và *Đơn_vị_D*[3], nhờ có nội dung chuyên sâu và được nhiều nguồn uy tín nhắc tên.');
    var ws = $$('.w', a);
    var body = you.parentNode.parentNode;
    cur.style.translate = 'none';

    var tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6 });
    tl.call(function () { you.classList.remove('hov'); sq.textContent = ''; aq.textContent = ''; })
      .set(lis, { autoAlpha: 0, y: 12 }).set(ws, { autoAlpha: 0 }).set(cites, { autoAlpha: 0, y: 6 })
      .set(miss, { autoAlpha: 0, scale: 0.94 }).set(cur, { autoAlpha: 0, x: 40, y: 60 });
    var o = { n: 0 };
    tl.fromTo(o, { n: 0 }, { n: query.length, duration: query.length * 0.06, ease: 'none', delay: 0.4,
      onUpdate: function () { var t = query.slice(0, Math.round(o.n)); sq.textContent = t; aq.textContent = t; } })
      .addLabel('go', '+=0.35')
      .to(lis, { autoAlpha: 1, y: 0, stagger: 0.14, duration: 0.4, ease: 'power2.out' }, 'go')
      .to(ws, { autoAlpha: 1, stagger: 0.055, duration: 0.2 }, 'go+=0.5')
      .to(cites, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.3 })
      .to(cur, { autoAlpha: 1, duration: 0.2 }, 'go+=1')
      .to(cur, { x: function () { return body.offsetWidth * 0.55; }, y: function () { return you.offsetTop + you.offsetHeight / 2 - 4; },
        duration: 1.1, ease: 'power2.inOut' }, 'go+=1.1')
      .call(function () { you.classList.add('hov'); })
      .to(miss, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' })
      .to({}, { duration: 3.2 });

    /* Lan dau cuon toi: hien san canh da tra loi xong, roi moi lap lai tu dau (khung khong bi trong) */
    tl.time(tl.duration() - 2.4, false);
    onVisible(root, function () { tl.play(); }, function () { tl.pause(); });
  })();

})();
