/* Header dung chung:
   - Nut "Menu" (man hinh hep) mo/dong menu.
   - Moi nhom co menu con: bam ten nhom de mo/dong; tren desktop di chuot vao cung mo.
   - Bam ra ngoai hoac Esc de dong. */
(function () {
  'use strict';
  var header = document.querySelector('.th');
  if (!header) return;
  var btn = header.querySelector('.menu-btn');
  var items = Array.prototype.slice.call(header.querySelectorAll('.nav-item'));

  function setItem(item, open) {
    item.classList.toggle('open', open);
    var top = item.querySelector('.nav-top');
    if (top) top.setAttribute('aria-expanded', String(open));
  }
  function closeItems(except) {
    items.forEach(function (item) { if (item !== except) setItem(item, false); });
  }
  function setMenu(open) {
    if (!btn) return;
    header.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (!open) closeItems();
  }

  if (btn) btn.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });

  items.forEach(function (item) {
    var top = item.querySelector('.nav-top');
    if (!top) return;
    top.addEventListener('click', function () {
      var open = !item.classList.contains('open');
      closeItems(item);
      setItem(item, open);
    });
    // Tren desktop, roi chuot khoi nhom thi dong menu con da mo bang click
    item.addEventListener('mouseleave', function () {
      if (window.matchMedia('(hover: hover) and (min-width: 1181px)').matches) setItem(item, false);
    });
  });

  document.addEventListener('click', function (e) {
    if (header.contains(e.target)) return;
    closeItems();
    if (header.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openItem = items.filter(function (item) { return item.classList.contains('open'); })[0];
    if (openItem) {
      setItem(openItem, false);
      openItem.querySelector('.nav-top').focus();
    } else if (header.classList.contains('open')) {
      setMenu(false);
      btn.focus();
    }
  });
})();
