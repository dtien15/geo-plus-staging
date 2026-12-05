/* HERO TRANG CHU — chuyen dong (GSAP). Khong JS / giam chuyen dong: hien day du, dung yen.
   1. Chu hien lan luot, tieu de truot len theo tung dong.
   2. Khung minh hoa nghieng 3D roi duoi thang dan khi cuon (khong can ScrollTrigger).
   3. Mo phong AI tra loi: cau tra loi hien dan, to sang tu khoa, nguon [1][2][3] sang theo; doi tab nen tang moi vong.
   4. Quang sang va khung nghieng nhe theo chuot. Dung het khi ra khoi man hinh hoac doi tab trinh duyet. */
(function () {
  'use strict';
  var hero = document.querySelector('.hx');
  if (!hero) return;
  var shot = hero.querySelector('.hx-shot');
  var tabsWrap = hero.querySelector('.hx-tabs');
  var tabs = tabsWrap ? Array.prototype.slice.call(tabsWrap.querySelectorAll('span')) : [];
  var ink = hero.querySelector('.hx-tab-ink');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var active = 0;

  function placeInk() {
    var t = tabs[active];
    if (!t || !ink) return;
    ink.style.width = t.offsetWidth + 'px';
    ink.style.transform = 'translateX(' + t.offsetLeft + 'px)';
  }
  function setTab(i) {
    tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === i); });
    active = i; placeInk();
    var t = tabs[i];
    if (t && tabsWrap.scrollWidth > tabsWrap.clientWidth) tabsWrap.scrollTo({ left: Math.max(0, t.offsetLeft - 24), behavior: 'smooth' });
  }
  placeInk();
  window.addEventListener('resize', placeInk, { passive: true });

  var gsap = window.gsap;
  if (reduce || !gsap) return;

  var q = function (s) { return hero.querySelectorAll(s); };
  var lines = q('.hx-line'), sups = q('.hx-line sup'), srcs = q('.hx-src'), sigs = q('.hx-signals li'), bubble = hero.querySelector('.hx-q'), skel = hero.querySelector('.hx-skel');

  /* ---------- 1. Vao trang ---------- */
  gsap.set(q('.hx-badge, .hx-lead, .hx-actions, .hx-engines li'), { opacity: 0, y: 24 });
  gsap.set(q('.hx h1 .hx-l'), { opacity: 0, yPercent: 70, rotationX: -35, transformPerspective: 700, transformOrigin: '50% 100%' });
  gsap.set(shot, { opacity: 0, y: 90 });
  var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .to(q('.hx-badge'), { opacity: 1, y: 0, duration: .7 })
    .to(q('.hx h1 .hx-l'), { opacity: 1, yPercent: 0, rotationX: 0, duration: 1.05, stagger: .12 }, '-=.35')
    .to(q('.hx-lead'), { opacity: 1, y: 0, duration: .8 }, '-=.6')
    .to(q('.hx-actions'), { opacity: 1, y: 0, duration: .8 }, '-=.6')
    .to(q('.hx-engines li'), { opacity: 1, y: 0, duration: .6, stagger: .06 }, '-=.6')
    .to(shot, { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', onComplete: function () { started = true; play(); } }, '-=.7');

  /* ---------- 2. Nghieng theo cuon + 4. theo chuot ---------- */
  var rx = 20, ry = 0, sc = .94;
  var setShot = function () { gsap.set(shot, { rotationX: rx, rotationY: ry, scale: sc, transformPerspective: 1600 }); };
  function onScroll() {
    var r = hero.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, -r.top / (window.innerHeight * .55)));
    rx = 20 * (1 - p); sc = .94 + .06 * p; setShot();
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  onScroll();

  if (fine) {
    var tilt = { v: 0 }, applyTilt = function () { ry = tilt.v; setShot(); };
    var g1 = hero.querySelector('.hx-glow.g1'), g2 = hero.querySelector('.hx-glow.g2');
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(g1, { x: x * 120, y: y * 60, duration: 1.4, ease: 'power2.out' });
      gsap.to(g2, { x: x * -90, y: y * -50, duration: 1.6, ease: 'power2.out' });
      gsap.to(tilt, { v: x * 6, duration: .9, ease: 'power3.out', overwrite: true, onUpdate: applyTilt });
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      gsap.to(tilt, { v: 0, duration: 1.2, ease: 'power3.out', overwrite: true, onUpdate: applyTilt });
    });
  }

  /* ---------- 3. Mo phong AI tra loi ---------- */
  var tl = null, timer = 0, started = false, visible = true;
  function play() {
    if (!started || !visible || document.hidden) return;
    if (tl) tl.kill();
    clearTimeout(timer);
    shot.classList.remove('is-run'); void shot.offsetWidth;
    gsap.set(bubble, { opacity: 0, y: 14, scale: .97, transformOrigin: '100% 100%' });
    gsap.set(lines, { opacity: 0, y: 10 });
    gsap.set(sups, { scale: 0 });
    gsap.set(skel, { opacity: 0 });
    gsap.set(srcs, { opacity: .38, x: 0 });
    gsap.set(sigs, { opacity: .38, scale: 1 });
    srcs.forEach(function (el) { el.classList.remove('is-hit'); });
    tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to(bubble, { opacity: 1, y: 0, scale: 1, duration: .55 })
      .to(skel, { opacity: 1, duration: .3 }, '+=.15')
      .to(lines[0], { opacity: 1, y: 0, duration: .6 }, '+=.45')
      .call(function () { lines[0].style.setProperty('--md', '0s'); lines[1] && lines[1].style.setProperty('--md', '1.5s'); shot.classList.add('is-run'); })
      .to(sups[0], { scale: 1, duration: .45, ease: 'back.out(3)' }, '+=.3')
      .to(srcs[0], { opacity: 1, duration: .5, onStart: function () { srcs[0].classList.add('is-hit'); } }, '<')
      .to(lines[1], { opacity: 1, y: 0, duration: .6 }, '+=.35')
      .to([sups[1], sups[2]], { scale: 1, duration: .45, ease: 'back.out(3)', stagger: .15 }, '+=.3')
      .to([srcs[1], srcs[2]], { opacity: 1, duration: .5, stagger: .15, onStart: function () { srcs[1].classList.add('is-hit'); srcs[2].classList.add('is-hit'); } }, '<')
      .to(skel, { opacity: .45, duration: .4 }, '<')
      .fromTo(sigs, { scale: .85 }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2.4)', stagger: .12 }, '+=.2')
      .call(function () { timer = setTimeout(function () { setTab((active + 1) % tabs.length); play(); }, 3600); });
  }
  function pause() { if (tl) tl.pause(); clearTimeout(timer); }
  function resume() { if (!started) return; if (tl && tl.progress() < 1) { tl.resume(); } else { play(); } }

  new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    visible ? resume() : pause();
  }, { threshold: .15 }).observe(shot);
  document.addEventListener('visibilitychange', function () { document.hidden ? pause() : resume(); });
})();
