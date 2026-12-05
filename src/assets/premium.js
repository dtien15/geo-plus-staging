/* PREMIUM LAYER — Three.js (nền mạng tri thức ở hero) + GSAP (hiện dần, từ khóa, nam châm, đèn rọi thẻ).
   Mọi thứ là tăng cường: không có JS/WebGL vẫn đủ nội dung. Tôn trọng prefers-reduced-motion. */
(function () {
  'use strict';
  // Duong goc lay tu chinh file nay, de chay dung ca o localhost lan duoi /geo-plus-staging/
  var SELF = (document.currentScript && document.currentScript.src) || '';
  var ASSETS = SELF ? SELF.replace(/premium\.js(\?.*)?$/, '') : '/assets/';
  window.PX_ASSETS = ASSETS;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var small = window.matchMedia('(max-width: 760px)').matches;

  var HERO_SEL = '.pxh, .gx-home-hero, .gp-service-hero, .gp-home-hero, section.hero, .hero';
  var CARD_SEL = '.pxc, .card, .pricing-card, .gp-module, .article-card, .gx-use-card';
  var REVEAL_SEL = [
    '.pxs-head', '.pxc', '.pxp-step', '.pxk-col', '.pxpr', '.pxa', '.pxf-list details', '.pxcta', '.pxprose > *', '.gp-section .gp-section-head', '.gp-section .gp-editorial > *', '.gp-value-grid article', '.gp-principles article',
    '.gp-entry-links a', '.gp-module', '.gp-collab-rows article', '.gp-service-faq details', '.gp-audit-entry', '.gp-integrated',
    '.section__header', '.card', '.pricing-card', '.article-card', '.cta-banner', '.gp-home-close', '.answer-box',
    '.article-body > h2', '.geo-table', '.table-wrap', ''
  ].join(',');

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function ensureGsap() {
    if (window.gsap) return Promise.resolve(window.gsap);
    if (!ensureGsap.p) ensureGsap.p = loadScript(ASSETS + 'vendor/gsap.min.js').then(function () { return window.gsap; });
    return ensureGsap.p;
  }

  /* ---------- 1. Hero: lưới, orb, canvas Three.js ---------- */
  function decorateHero(hero) {
    hero.classList.add('px-hero');
    var grid = document.createElement('div'); grid.className = 'px-grid'; grid.setAttribute('aria-hidden', 'true');
    var a = document.createElement('div'); a.className = 'px-orb a'; a.setAttribute('aria-hidden', 'true');
    var b = document.createElement('div'); b.className = 'px-orb b'; b.setAttribute('aria-hidden', 'true');
    hero.prepend(b); hero.prepend(a); hero.prepend(grid);
    if (!reduce) {
      var canvas = document.createElement('canvas');
      canvas.className = 'px-field'; canvas.setAttribute('aria-hidden', 'true');
      hero.insertBefore(canvas, grid.nextSibling);
      startField(hero, canvas);
    }
    return { orbA: a, orbB: b };
  }

  function startField(hero, canvas) {
    import(ASSETS + 'vendor/three.module.js').then(function (THREE) {
      var renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch (e) { canvas.remove(); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.2 : 1.6));
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
      camera.position.z = 11;
      var group = new THREE.Group(); scene.add(group);

      var N = small ? 46 : 92, R = 5.2, LINK = small ? 2.3 : 2.5;
      var pos = new Float32Array(N * 3), vel = [];
      for (var i = 0; i < N; i++) {
        // phân bố trong một khối dẹt lệch về bên phải (nơi đặt hình minh họa)
        pos[i * 3] = (Math.random() * 2 - 1) * R * 1.25 + 2.2;
        pos[i * 3 + 1] = (Math.random() * 2 - 1) * R * 0.62;
        pos[i * 3 + 2] = (Math.random() * 2 - 1) * R * 0.5;
        vel.push([(Math.random() - .5) * .004, (Math.random() - .5) * .004, (Math.random() - .5) * .003]);
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      var pMat = new THREE.PointsMaterial({ color: 0x1255dc, size: small ? 0.07 : 0.085, transparent: true, opacity: .7, depthWrite: false });
      group.add(new THREE.Points(pGeo, pMat));

      var maxLines = N * 6;
      var lPos = new Float32Array(maxLines * 6);
      var lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3));
      lGeo.setDrawRange(0, 0);
      var lMat = new THREE.LineBasicMaterial({ color: 0x4f8bff, transparent: true, opacity: .22, depthWrite: false });
      group.add(new THREE.LineSegments(lGeo, lMat));

      // vài nút "thực thể" sáng hơn
      var hubGeo = new THREE.SphereGeometry(0.11, 16, 16);
      var hubs = [];
      for (var h = 0; h < 5; h++) {
        var m = new THREE.Mesh(hubGeo, new THREE.MeshBasicMaterial({ color: h % 2 ? 0x2ab5a0 : 0x1255dc, transparent: true, opacity: .95 }));
        group.add(m); hubs.push({ m: m, idx: h * 13 % N });
      }

      var mx = 0, my = 0, tx = 0, ty = 0, visible = true, running = false, raf = 0, w = 0, hgt = 0;
      function resize() {
        var r = hero.getBoundingClientRect();
        w = Math.max(1, r.width); hgt = Math.max(1, r.height);
        renderer.setSize(w, hgt, false);
        camera.aspect = w / hgt; camera.updateProjectionMatrix();
      }
      function frame(t) {
        if (!running) return;
        raf = requestAnimationFrame(frame);
        for (var i = 0; i < N; i++) {
          var k = i * 3;
          pos[k] += vel[i][0]; pos[k + 1] += vel[i][1]; pos[k + 2] += vel[i][2];
          if (pos[k] > R * 1.25 + 2.2 || pos[k] < -R * 1.25 + 2.2) vel[i][0] *= -1;
          if (Math.abs(pos[k + 1]) > R * .62) vel[i][1] *= -1;
          if (Math.abs(pos[k + 2]) > R * .5) vel[i][2] *= -1;
        }
        pGeo.attributes.position.needsUpdate = true;
        var c = 0;
        for (var a = 0; a < N && c < maxLines; a++) {
          for (var b = a + 1; b < N && c < maxLines; b++) {
            var dx = pos[a * 3] - pos[b * 3], dy = pos[a * 3 + 1] - pos[b * 3 + 1], dz = pos[a * 3 + 2] - pos[b * 3 + 2];
            if (dx * dx + dy * dy + dz * dz < LINK * LINK) {
              var o = c * 6;
              lPos[o] = pos[a * 3]; lPos[o + 1] = pos[a * 3 + 1]; lPos[o + 2] = pos[a * 3 + 2];
              lPos[o + 3] = pos[b * 3]; lPos[o + 4] = pos[b * 3 + 1]; lPos[o + 5] = pos[b * 3 + 2];
              c++;
            }
          }
        }
        lGeo.setDrawRange(0, c * 2);
        lGeo.attributes.position.needsUpdate = true;
        hubs.forEach(function (hb) {
          hb.m.position.set(pos[hb.idx * 3], pos[hb.idx * 3 + 1], pos[hb.idx * 3 + 2]);
          var s = 1 + Math.sin(t * 0.002 + hb.idx) * 0.25; hb.m.scale.setScalar(s);
        });
        tx += (mx - tx) * .04; ty += (my - ty) * .04;
        group.rotation.y = tx * .22 + Math.sin(t * 0.00018) * .12;
        group.rotation.x = -ty * .14;
        renderer.render(scene, camera);
      }
      function start() { if (running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
      function stop() { running = false; cancelAnimationFrame(raf); }

      resize();
      canvas.classList.add('on');
      window.addEventListener('resize', resize, { passive: true });
      if (finePointer) hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) * 2 - 1; my = ((e.clientY - r.top) / r.height) * 2 - 1;
      }, { passive: true });
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? start() : stop(); }, { threshold: 0 }).observe(hero);
      document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
      start();
    }).catch(function () { var c = hero.querySelector('.px-field'); if (c) c.remove(); });
  }

  /* ---------- 2. GSAP: hero, hiện dần, nam châm, đèn rọi ---------- */
  function initMotion(gsap, heroRefs) {
    // Tiêu đề hero: các khối con trồi lên lần lượt
    var hero = document.querySelector('.px-hero');
    if (hero) {
      var parts = hero.querySelectorAll('.pxh-copy > *, .pxh-visual, h1, .gp-eyebrow, .eyebrow, .gx-badge, .gp-lead, .hero__summary, .gp-actions, .btn-group, .gx-engines, .gp-service-heading > div > p');
      gsap.from(parts, { y: 38, opacity: 0, duration: 1, ease: 'power3.out', stagger: .09, delay: .05, clearProps: 'all' });
      if (finePointer && heroRefs) {
        hero.addEventListener('pointermove', function (e) {
          var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          gsap.to(heroRefs.orbA, { x: x * -60, y: y * -40, duration: 1.2, ease: 'power2.out' });
          gsap.to(heroRefs.orbB, { x: x * 70, y: y * 50, duration: 1.4, ease: 'power2.out' });
        }, { passive: true });
      }
    }

    // Hiện dần khi cuộn (IntersectionObserver + GSAP; không cần ScrollTrigger)
    var seen = new Set();
    var items = Array.prototype.filter.call(document.querySelectorAll(REVEAL_SEL), function (el) {
      if (hero && hero.contains(el)) return false;
      if (el.closest('[data-reveal], .reveal')) return false;
      return true;
    });
    items.forEach(function (el) { gsap.set(el, { opacity: 0, y: 40 }); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || seen.has(en.target)) return;
        seen.add(en.target); io.unobserve(en.target); en.target.classList.add('px-in');
        var idx = Array.prototype.indexOf.call(en.target.parentNode ? en.target.parentNode.children : [], en.target);
        gsap.to(en.target, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', delay: Math.min(idx, 5) * .07, clearProps: 'opacity,transform' });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(function (el) { io.observe(el); });
    // dự phòng: nếu IO không chạy (in, bot), tự hiện sau 2,5 s
    setTimeout(function () { items.forEach(function (el) { if (!seen.has(el)) { el.classList.add('px-in'); gsap.set(el, { opacity: 1, y: 0, clearProps: 'opacity,transform' }); } }); }, 6000);

    if (finePointer) {
      // Đèn rọi theo chuột trên thẻ
      document.addEventListener('pointermove', function (e) {
        var card = e.target.closest && e.target.closest(CARD_SEL);
        if (!card) return;
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });

      // Nút nam châm
      document.querySelectorAll('.pxb--pri, .gp-button, .btn--primary, .tbtn, .nav-cta').forEach(function (btn) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .28, duration: .4, ease: 'power3.out' });
        });
        btn.addEventListener('pointerleave', function () { gsap.to(btn, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.5)' }); });
      });
    }
  }

  function init() {
    var heroEl = document.querySelector(HERO_SEL);
    var refs = heroEl ? decorateHero(heroEl) : null;
    if (reduce) return;
    ensureGsap().then(function (gsap) { if (gsap) initMotion(gsap, refs); }).catch(function () {});
  }
  window.PX_ensureGsap = ensureGsap;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
