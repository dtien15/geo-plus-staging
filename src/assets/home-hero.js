/* HERO TRANG CHU — chuyen dong (GSAP). Khong JS / giam chuyen dong: hien day du, dung yen.
   1. Chu hien lan luot, tieu de truot len theo tung dong.
   2. Khung minh hoa nghieng 3D roi duoi thang dan khi cuon (khong can ScrollTrigger).
   3. Mo phong AI tra loi (kich ban trong data-scenes): go cau hoi, doc nguon, tra loi tung chu,
      to sang tu khoa, nguon duoc trich dan sang len; moi kich ban mot nen tang.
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
  var $ = function (s) { return hero.querySelector(s); };
  var scenes = []; try { scenes = JSON.parse(shot.getAttribute('data-scenes') || '[]'); } catch (e) { scenes = []; }
  var bubble = $('.hx-q'), qText = $('.hx-q-text'), think = $('.hx-think'), answer = $('.hx-a'), line = $('.hx-line'), who = $('.hx-a-name');
  var srcs = Array.prototype.slice.call(q('.hx-src')), sigs = q('.hx-signals li'), avs = Array.prototype.slice.call(q('.hx-av i'));

  /* ---------- 1. Vao trang ---------- */
  var orbs = Array.prototype.slice.call(q('.hx-orb'));
  gsap.set(q('.hx-badge, .hx-lead, .hx-actions'), { opacity: 0, y: 24 });
  gsap.set(q('.hx h1 .hx-l'), { opacity: 0, yPercent: 70, rotationX: -35, transformPerspective: 700, transformOrigin: '50% 100%' });
  gsap.set(shot, { opacity: 0, y: 90 });
  gsap.set(orbs, { opacity: 0, scale: .5, y: 40 });
  var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .to(q('.hx-badge'), { opacity: 1, y: 0, duration: .7 })
    .to(q('.hx h1 .hx-l'), { opacity: 1, yPercent: 0, rotationX: 0, duration: 1.05, stagger: .12 }, '-=.35')
    .to(q('.hx-lead'), { opacity: 1, y: 0, duration: .8 }, '-=.6')
    .to(q('.hx-actions'), { opacity: 1, y: 0, duration: .8 }, '-=.6')
    .to(orbs, { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'back.out(1.6)', stagger: .12 }, '-=1.4')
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
      /* O logo troi nguoc chieu chuot, o gan (depth lon) troi nhieu hon de tao chieu sau */
      orbs.forEach(function (el) {
        var d = parseFloat(el.getAttribute('data-depth')) || .5;
        gsap.to(el, { x: x * -46 * d, y: y * -34 * d, duration: 1.3, ease: 'power3.out', overwrite: 'auto' });
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      gsap.to(tilt, { v: 0, duration: 1.2, ease: 'power3.out', overwrite: true, onUpdate: applyTilt });
      gsap.to(orbs, { x: 0, y: 0, duration: 1.4, ease: 'power3.out', overwrite: 'auto' });
    });
  }

  /* ---------- 3. Mo phong AI tra loi ---------- */
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* {x} -> mark, [n] -> sup; moi chu boc trong .w de hien lan luot */
  function words(str) {
    return esc(str).replace(/ ?\[(\d)\]/g, '^$1').split(/(\{[^}]*\}|\^\d|\s+)/).map(function (part) {
      if (!part) return '';
      if (/^\s+$/.test(part)) return ' ';
      if (part.charAt(0) === '{') return '<mark>' + part.slice(1, -1).split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ') + '</mark>';
      if (part.charAt(0) === '^') return '<sup class="w">' + part.slice(1) + '</sup>';
      return '<span class="w">' + part + '</span>';
    }).join('');
  }
  var tl = null, started = false, visible = true, idx = 0;
  function play() {
    if (!started || !visible || document.hidden || !scenes.length) return;
    if (tl) tl.kill();
    var sc = scenes[idx], text = { n: 0 };
    var cited = []; sc.a.replace(/\[(\d)\]/g, function (_, n) { cited.push(n); });
    setTab(sc.e);
    avs.forEach(function (el, k) { el.classList.toggle('is-on', k === sc.e); });
    if (who && tabs[sc.e]) who.textContent = tabs[sc.e].textContent;
    line.innerHTML = words(sc.a);
    var ws = line.querySelectorAll('.w'), marks = line.querySelectorAll('mark');
    var hits = srcs.filter(function (el) { return cited.indexOf(el.getAttribute('data-n')) > -1; });
    srcs.forEach(function (el) { el.classList.remove('is-hit'); });
    Array.prototype.forEach.call(sigs, function (el) { el.classList.remove('is-on'); });
    shot.classList.add('is-run');
    qText.textContent = '';
    gsap.set(bubble, { opacity: 0, y: 14, scale: .97, transformOrigin: '100% 100%' });
    gsap.set(answer, { opacity: 0, y: 12 });
    gsap.set(ws, { opacity: 0, y: 4 });
    think.style.display = 'none';

    tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: function () { idx = (idx + 1) % scenes.length; play(); } });
    tl.to(bubble, { opacity: 1, y: 0, scale: 1, duration: .45 })
      .call(function () { shot.classList.add('is-typing'); })
      .to(text, { n: sc.q.length, duration: sc.q.length * .034, ease: 'none', onUpdate: function () { qText.textContent = sc.q.slice(0, Math.round(text.n)); } })
      .call(function () { shot.classList.remove('is-typing'); think.style.display = 'flex'; }, null, '+=.25')
      .fromTo(think, { opacity: 0 }, { opacity: 1, duration: .25 })
      .from(think.querySelectorAll('em'), { opacity: 0, y: 6, stagger: .2, duration: .3 })
      .to(think, { opacity: 0, duration: .25 }, '+=.4')
      .call(function () { think.style.display = 'none'; })
      .to(answer, { opacity: 1, y: 0, duration: .45 })
      .to(ws, { opacity: 1, y: 0, duration: .22, stagger: .045, ease: 'power1.out' }, '-=.15')
      .call(function () { Array.prototype.forEach.call(marks, function (m) { m.classList.add('lit'); }); });
    hits.forEach(function (el, k) {
      tl.call(function () { el.classList.add('is-hit'); }, null, k ? '+=.2' : '+=.1');
    });
    Array.prototype.forEach.call(sigs, function (el, k) {
      tl.call(function () { el.classList.add('is-on'); }, null, k ? '+=.15' : '+=.3');
    });
    tl.to({}, { duration: 3 })
      .to([bubble, answer], { opacity: 0, y: -8, duration: .35, ease: 'power1.in' });
  }
  function pause() { if (tl) tl.pause(); }
  function resume() { if (!started) return; if (tl && tl.progress() < 1) { tl.resume(); } else { play(); } }

  new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    visible ? resume() : pause();
  }, { threshold: .15 }).observe(shot);
  document.addEventListener('visibilitychange', function () { document.hidden ? pause() : resume(); });
})();

/* Tieu de Trang chu: vach to sang duoi chu nhan manh ve dan khi tieu de vao man hinh.
   Khong JS / giam chuyen dong: vach hien san. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ems = document.querySelectorAll('.gp-home h2 em');
  if (!ems.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.remove('em-wait');
      io.unobserve(en.target);
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(ems, function (em) {
    var r = em.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    em.classList.add('em-wait');
    io.observe(em);
  });
})();
