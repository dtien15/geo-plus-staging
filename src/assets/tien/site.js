/* Header dung chung:
   - Desktop: moi nhom co menu con gon; di chuot vao hoac bam mui ten de mo; bam ten nhom de vao trang tong quan, roi chuot / focus ra ngoai thi dong.
   - Man hinh hep: nut "Menu" mo ngan keo truot tu phai sang. Bam lop nen mo ben trai, nut X hoac Esc de dong;
     dong xong focus tro ve nut "Menu". Khi ngan keo mo, Tab chi chay vong trong menu va trang khong cuon.
   - Bam ra ngoai hoac Esc de dong menu con. */
(function () {
  'use strict';
  var header = document.querySelector('.th');
  if (!header) return;
  var root = document.documentElement;
  var btn = header.querySelector('.menu-btn');
  var nav = header.querySelector('.nav');
  var closeBtn = header.querySelector('.nav-close');
  var scrim = header.querySelector('.nav-scrim');
  var items = Array.prototype.slice.call(header.querySelectorAll('.nav-item'));
  var drawerMQ = window.matchMedia('(max-width: 1180px)');
  var hoverMQ = window.matchMedia('(hover: hover) and (min-width: 1181px)');

  function setItem(item, open) {
    item.classList.toggle('open', open);
    var top = item.querySelector('.nav-expand');
    if (top) top.setAttribute('aria-expanded', String(open));
  }
  function closeItems(except) {
    items.forEach(function (item) { if (item !== except) setItem(item, false); });
  }
  function menuOpen() { return header.classList.contains('open'); }
  function setMenu(open, returnFocus) {
    if (!btn) return;
    header.classList.toggle('open', open);
    root.classList.toggle('nav-lock', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      if (closeBtn) closeBtn.focus();
    } else {
      closeItems();
      if (returnFocus) btn.focus();
    }
  }
  // Cac phan tu focus duoc dang hien trong ngan keo (bo qua menu con dang dong)
  function focusables() {
    return Array.prototype.filter.call(nav.querySelectorAll('a[href], button:not([disabled])'), function (el) {
      return el.getClientRects().length > 0;
    });
  }

  if (btn) btn.addEventListener('click', function () { setMenu(!menuOpen(), false); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false, true); });
  if (scrim) scrim.addEventListener('click', function () { setMenu(false, true); });

  items.forEach(function (item) {
    var top = item.querySelector('.nav-expand');
    if (!top) return;
    top.addEventListener('click', function () {
      var open = !item.classList.contains('open');
      closeItems(item);
      setItem(item, open);
    });
    // Desktop: roi chuot khoi nhom, hoac focus ban phim roi khoi nhom, thi dong menu con
    item.addEventListener('mouseleave', function () {
      if (hoverMQ.matches) setItem(item, false);
    });
    item.addEventListener('focusout', function (e) {
      if (!drawerMQ.matches && !item.contains(e.relatedTarget)) setItem(item, false);
    });
  });

  document.addEventListener('click', function (e) {
    if (header.contains(e.target)) return;
    closeItems();
    if (menuOpen()) setMenu(false, false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (menuOpen()) { setMenu(false, true); return; }
      var openItem = items.filter(function (item) { return item.classList.contains('open'); })[0];
      if (openItem) {
        setItem(openItem, false);
        openItem.querySelector('.nav-expand').focus();
      }
      return;
    }
    // Giu focus trong ngan keo khi dang mo
    if (e.key === 'Tab' && menuOpen()) {
      var list = focusables();
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (!nav.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Doi sang man hinh rong khi ngan keo dang mo: dong lai de khong ket class khoa cuon
  function onMQ() { if (!drawerMQ.matches && menuOpen()) setMenu(false, false); }
  if (drawerMQ.addEventListener) drawerMQ.addEventListener('change', onMQ);
  else if (drawerMQ.addListener) drawerMQ.addListener(onMQ);
})();

/* Header tu an khi cuon xuong, hien lai khi cuon len (truot muot).
   Luon hien: gan dau trang, khi menu/menu con dang mo, khi chuot dang o tren header, khi focus ban phim trong header.
   Them html.hdr-hidden de cac khoi sticky ben duoi (muc luc, FAQ...) dich len, khong de khoang trong. */
(function () {
  'use strict';
  var header = document.querySelector('.th');
  if (!header) return;
  var root = document.documentElement;
  var lastY = window.scrollY, hidden = false, ticking = false;
  var DELTA = 8, TOP_ZONE = 120;

  function setHidden(h) {
    if (h === hidden) return;
    hidden = h;
    var fl = document.querySelector('.th-float'), cta = header.querySelector('a.nav-cta');
    if (h && fl && cta && cta.getClientRects().length) {
      /* dat nut noi dung vi tri nut Lien he tren thanh, roi cho no truot ve goc phai */
      var r = cta.getBoundingClientRect();
      fl.style.transition = 'none';
      fl.style.right = (window.innerWidth - r.right) + 'px';
      fl.style.top = r.top + 'px';
      void fl.offsetWidth;
      fl.style.transition = '';
      requestAnimationFrame(function () { fl.style.right = ''; fl.style.top = ''; });
    }
    header.classList.toggle('is-hidden', h);
    root.classList.toggle('hdr-hidden', h);
  }
  function busy() {
    return header.classList.contains('open') || !!header.querySelector('.nav-item.open') ||
      header.matches(':hover') || header.contains(document.activeElement);
  }
  function update() {
    ticking = false;
    var y = Math.max(0, window.scrollY);
    header.classList.toggle('is-scrolled', y > 8);
    if (y < TOP_ZONE || busy() || window.matchMedia('(max-width: 1180px)').matches) { setHidden(false); lastY = y; return; }
    var dy = y - lastY;
    if (Math.abs(dy) < DELTA) return; // gom cac lan cuon nho, tranh giat
    setHidden(dy > 0);
    lastY = y;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  header.addEventListener('focusin', function () { setHidden(false); });
  var floatMenu = document.querySelector('.th-float-menu');
  if (floatMenu) floatMenu.addEventListener('click', function () {
    setHidden(false);
    lastY = window.scrollY;
    var mq = window.matchMedia('(max-width: 1180px)');
    var mb = header.querySelector('.menu-btn');
    if (mq.matches && mb && !header.classList.contains('open')) mb.click();
  });
  update();
})();
