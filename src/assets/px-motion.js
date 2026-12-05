/* PX MOTION — lop hieu ung cho cac trang dung bo component px.
   1. San khau 3D (Three.js) sau hinh minh hoa hero: khoi tri thuc xoay, vong quy dao, ve tinh.
   2. Nghieng 3D hinh minh hoa + chip nen tang theo chuot (GSAP).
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
  document.documentElement.classList.add('js-motion');

  function onVisible(el, cb, opts) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { cb(x.isIntersecting, x.target); }); }, opts || { threshold: 0 });
    io.observe(el); return io;
  }

  /* ---------- 1. San khau 3D ---------- */
  function stage3d(stage) {
    var canvas = document.createElement('canvas');
    stage.appendChild(canvas);
    import(ASSETS + 'vendor/three.module.js').then(function (THREE) {
      var renderer;
      try { renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'low-power' }); }
      catch (e) { canvas.remove(); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.3 : 1.8));
      var scene = new THREE.Scene();
      var cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100); cam.position.z = 9;
      var root = new THREE.Group(); scene.add(root);

      // khoi tri thuc: khung luoi icosahedron
      var ico = new THREE.IcosahedronGeometry(2.25, 1);
      var edges = new THREE.LineSegments(new THREE.EdgesGeometry(ico), new THREE.LineBasicMaterial({ color: 0x1255dc, transparent: true, opacity: .32 }));
      root.add(edges);
      // dinh sang tren khung
      var vPos = ico.getAttribute('position');
      var seenV = {}, verts = [];
      for (var i = 0; i < vPos.count; i++) {
        var key = vPos.getX(i).toFixed(2) + vPos.getY(i).toFixed(2) + vPos.getZ(i).toFixed(2);
        if (seenV[key]) continue; seenV[key] = 1; verts.push(vPos.getX(i), vPos.getY(i), vPos.getZ(i));
      }
      var vGeo = new THREE.BufferGeometry(); vGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      root.add(new THREE.Points(vGeo, new THREE.PointsMaterial({ color: 0x2ab5a0, size: .13, transparent: true, opacity: .95 })));

      // dam may diem ben trong (fibonacci sphere)
      var n = small ? 160 : 320, pts = [];
      for (var k = 0; k < n; k++) {
        var y = 1 - (k / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = k * 2.39996;
        var rad = 1.2 + Math.random() * .35;
        pts.push(Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad);
      }
      var cGeo = new THREE.BufferGeometry(); cGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      var cloud = new THREE.Points(cGeo, new THREE.PointsMaterial({ color: 0x4f8bff, size: .05, transparent: true, opacity: .75 }));
      root.add(cloud);

      // vong quy dao + ve tinh
      var rings = [], sats = [];
      [[3.1, 0x1255dc, .9, .3], [3.6, 0x2ab5a0, -.5, .7], [2.8, 0x4f8bff, .2, -1.1]].forEach(function (cfg, idx) {
        var ring = new THREE.Mesh(new THREE.TorusGeometry(cfg[0], .008, 6, 160), new THREE.MeshBasicMaterial({ color: cfg[1], transparent: true, opacity: .35 }));
        ring.rotation.x = cfg[2]; ring.rotation.y = cfg[3]; root.add(ring); rings.push(ring);
        var sat = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 16), new THREE.MeshBasicMaterial({ color: cfg[1] }));
        ring.add(sat); sats.push({ m: sat, r: cfg[0], s: .00045 + idx * .00018, o: idx * 2 });
      });

      var mx = 0, my = 0, tx = 0, ty = 0, running = false, raf = 0, visible = true;
      function resize() { var w = stage.clientWidth || 400, h = stage.clientHeight || 400; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      function frame(t) {
        if (!running) return; raf = requestAnimationFrame(frame);
        tx += (mx - tx) * .05; ty += (my - ty) * .05;
        root.rotation.y = t * .00016 + tx * .5;
        root.rotation.x = Math.sin(t * .0002) * .2 + ty * .35;
        cloud.rotation.y = -t * .0003;
        var s = 1 + Math.sin(t * .0012) * .03; edges.scale.setScalar(s);
        sats.forEach(function (st) { var a = t * st.s + st.o; st.m.position.set(Math.cos(a) * st.r, Math.sin(a) * st.r, 0); });
        renderer.render(scene, cam);
      }
      function start() { if (running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
      function stop() { running = false; cancelAnimationFrame(raf); }
      resize(); canvas.classList.add('on');
      window.addEventListener('resize', resize, { passive: true });
      if (fine) window.addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
      onVisible(stage, function (v) { visible = v; v ? start() : stop(); });
      document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
      start();
    }).catch(function () { canvas.remove(); });
  }

  /* ---------- 3. Tieu de theo tu ---------- */
  function splitWords(h) {
    if (h.dataset.split) return; h.dataset.split = '1';
    var i = 0, nodes = Array.prototype.slice.call(h.childNodes);
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var s = document.createElement('span'); s.className = 'pxw'; s.style.setProperty('--i', i++); s.textContent = part; frag.appendChild(s);
        });
        h.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        node.classList.add('pxw'); node.style.setProperty('--i', i++);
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
      var count = Math.round(Math.min(110, W * H / 14000));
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

  /* ---------- 1 + 2 + the nghieng: can GSAP cho phan muot ---------- */
  var stage = document.querySelector('.px .pxh-stage');
  if (stage) stage3d(stage);

  var getG = window.PX_ensureGsap ? window.PX_ensureGsap() : (window.gsap ? Promise.resolve(window.gsap) : null);
  if (!getG || !fine) return;
  getG.then(function (gsap) {
    if (!gsap) return;
    var vis = document.querySelector('.px .pxh-visual');
    if (vis) {
      var fig = vis.querySelector('.pxv'), floats = vis.querySelectorAll('.pxh-float');
      var hero = vis.closest('.pxh') || vis;
      hero.addEventListener('pointermove', function (e) {
        var r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        if (fig) gsap.to(fig, { rotationY: x * 14, rotationX: -y * 12, transformPerspective: 1100, duration: .8, ease: 'power3.out' });
        floats.forEach(function (f, i) { gsap.to(f, { x: x * (18 + i * 10), y: y * (14 + i * 8), duration: 1.1, ease: 'power3.out' }); });
      }, { passive: true });
      hero.addEventListener('pointerleave', function () {
        if (fig) gsap.to(fig, { rotationY: 0, rotationX: 0, duration: 1.2, ease: 'elastic.out(1,.6)' });
        gsap.to(floats, { x: 0, y: 0, duration: 1.2, ease: 'power3.out' });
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
