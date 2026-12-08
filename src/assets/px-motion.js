/* PX MOTION — lop hieu ung cho cac trang dung bo component px.
   1. (Da bo san khau 3D o hero: nang may va roi mat.) Hero chi con quang sang CSS nhe.
   2. Nghieng nhe hinh minh hoa hero theo chuot (GSAP).
   3. Tieu de section hien theo tung tu.
   4. Nen hat chuyen dong o section toi (canvas 2D, dung khi ra khoi man hinh).
   5. Duong noi quy trinh tu ve, the nghieng 3D khi re chuot.
   Khong co JS van du noi dung; ton trong prefers-reduced-motion. */
(function () {
  'use strict';
  if (!document.querySelector('.px')) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var small = window.matchMedia('(max-width: 760px)').matches;
  var SELF = (document.currentScript && document.currentScript.src) || '';
  var ASSETS = window.PX_ASSETS || (SELF ? SELF.replace(/px-motion\.js(\?.*)?$/, '') : '/assets/');
  if (reduce) return;

  function onVisible(el, cb, opts) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { cb(x.isIntersecting, x.target); }); }, opts || { threshold: 0 });
    io.observe(el); return io;
  }

  // Editorial pages restore only the shared CTA background, not all legacy motion.
  if (document.documentElement.dataset.design === 'geo-editorial') {
    document.querySelectorAll('.px .pxcta').forEach(stars);
    return;
  }
  document.documentElement.classList.add('js-motion');

  /* ---------- 3. Tieu de theo tu ---------- */
  function splitWords(h) {
    if (h.dataset.split) return; h.dataset.split = '1';
    var i = 0, nodes = Array.prototype.slice.call(h.childNodes);
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        /* Chu dinh lien sau the (vd. "?" sau </em>) de hien thi inline, tranh bi ngat xuong dong rieng */
        var glued = node.previousSibling && node.previousSibling.nodeType === 1 && /^\S/.test(node.textContent);
        node.textContent.split(/(\s+)/).forEach(function (part, k) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var s = document.createElement('span'); s.className = (glued && k === 0) ? 'pxw pxw-in' : 'pxw'; s.style.setProperty('--i', i++); s.textContent = part; frag.appendChild(s);
        });
        h.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        /* The long (em, strong...) giu inline de cum chu xuong dong tu nhien; chi hien dan bang opacity */
        node.classList.add('pxw', 'pxw-in'); node.style.setProperty('--i', i++);
      }
    });
  }
  var heads = document.querySelectorAll('.px .pxs-head h2, .px .pxcta h2, .px .pxa-main h2, .px .pxf-side h2, .px .pxpr h2');
  heads.forEach(splitWords);
  var hio = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-words'); hio.unobserve(x.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
  heads.forEach(function (h) { hio.observe(h); });
  setTimeout(function () { heads.forEach(function (h) { h.classList.add('is-words'); }); }, 7000);

  /* ---------- 5. Quy trinh + bieu tuong ---------- */
  var sio = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add(x.target.classList.contains('pxp') ? 'is-in' : 'px-in'); sio.unobserve(x.target); } }); }, { threshold: .2 });
  document.querySelectorAll('.px .pxp, .px .pxc').forEach(function (el) { sio.observe(el); });

  /* ---------- 4. Nen hat section toi ---------- */
  function stars(sec) {
    var c = document.createElement('canvas'); c.className = 'px-stars'; c.setAttribute('aria-hidden', 'true');
    sec.prepend(c);
    var ctx = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 1.6), W = 0, H = 0, P = [], run = false, raf = 0;
    function size() {
      W = sec.clientWidth; H = sec.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(55, W * H / 22000));
      P = []; for (var i = 0; i < count; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .6 });
    }
    function draw() {
      if (!run) return; raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.strokeStyle = 'rgba(120,170,255,' + (0.16 * (1 - d / 14000)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        ctx.fillStyle = i % 4 ? 'rgba(155,196,255,.8)' : 'rgba(127,230,200,.9)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    }
    size(); window.addEventListener('resize', size, { passive: true });
    onVisible(sec, function (v) { if (v && !run) { run = true; draw(); } else if (!v) { run = false; cancelAnimationFrame(raf); } });
  }
  document.querySelectorAll('.px .px-sec--dark, .px .pxcta').forEach(stars);

  /* ---------- 2 + the nghieng: can GSAP cho phan muot ---------- */

  var getG = window.PX_ensureGsap ? window.PX_ensureGsap() : (window.gsap ? Promise.resolve(window.gsap) : null);
  if (!getG || !fine) return;
  getG.then(function (gsap) {
    if (!gsap) return;
    var vis = document.querySelector('.px .pxh-visual');
    if (vis) {
      var fig = vis.querySelector('.pxv, .pxart-cover');
      var hero = vis.closest('.pxh') || vis;
      hero.addEventListener('pointermove', function (e) {
        var r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        if (fig) gsap.to(fig, { rotationY: x * 8, rotationX: -y * 6, transformPerspective: 1200, duration: .8, ease: 'power3.out' });
      }, { passive: true });
      hero.addEventListener('pointerleave', function () {
        if (fig) gsap.to(fig, { rotationY: 0, rotationX: 0, duration: 1.2, ease: 'power3.out' });
      });
    }
    // the nghieng 3D theo chuot
    document.querySelectorAll('.px .pxc, .px .pxcase, .px .pxfit-col, .px .pxpr').forEach(function (card) {
      var amt = card.classList.contains('pxpr') ? 4 : 7;
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(card, { rotationY: x * amt, rotationX: -y * amt, y: -6, transformPerspective: 900, duration: .5, ease: 'power2.out' });
      });
      card.addEventListener('pointerleave', function () { gsap.to(card, { rotationY: 0, rotationX: 0, y: 0, duration: .8, ease: 'power3.out' }); });
    });
  }).catch(function () {});
})();
