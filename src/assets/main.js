(() => {
  // 1. Mobile navigation & dropdowns
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-navigation');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.nav__submenu-toggle').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      const item = btn.closest('.nav__item');
      if (!item) return;
      const willOpen = !item.classList.contains('is-open');

      document.querySelectorAll('.nav__item.is-open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('is-open');
          const toggle = openItem.querySelector('.nav__submenu-toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest('.site-header')) {
      document.querySelectorAll('.nav__item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        const toggle = openItem.querySelector('.nav__submenu-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // 2. Sticky header elevation & scroll progress bar
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');
  let ticking = false;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 12);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // 3. Smooth Scroll Reveal with grid stagger
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealItems.length) {
    const reducedMotion = document.documentElement.dataset.design === 'geo-editorial' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = el.getAttribute('data-delay');
            if (delay) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add('is-visible');
            observer.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );

      revealItems.forEach((el) => observer.observe(el));
    }
  }

  // 4. Interactive Tabs (AI Search preview & Audit pillars, with optional auto-cycling)
  document.querySelectorAll('[data-tabs]').forEach((widget) => {
    const buttons = Array.from(widget.querySelectorAll('[data-tab-target]'));
    const panels = Array.from(widget.querySelectorAll('[data-tab-panel]'));
    if (!buttons.length) return;

    let currentIndex = Math.max(
      0,
      buttons.findIndex((b) => b.classList.contains('is-active'))
    );

    const activate = (index) => {
      currentIndex = index;
      const targetId = buttons[index].getAttribute('data-tab-target');
      buttons.forEach((b, i) => {
        const active = i === index;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        const active = panel.getAttribute('data-tab-panel') === targetId;
        panel.classList.toggle('is-active', active);
      });
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => activate(idx));
    });

    const isAuto = widget.getAttribute('data-tabs') === 'auto';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isAuto && !reducedMotion && document.documentElement.dataset.design !== 'geo-editorial') {
      let paused = false;
      widget.addEventListener('mouseenter', () => {
        paused = true;
        widget.classList.add('is-paused');
      });
      widget.addEventListener('mouseleave', () => {
        paused = false;
        widget.classList.remove('is-paused');
      });
      widget.addEventListener('focusin', () => {
        paused = true;
        widget.classList.add('is-paused');
      });
      widget.addEventListener('focusout', () => {
        paused = false;
        widget.classList.remove('is-paused');
      });

      window.setInterval(() => {
        if (paused || document.hidden) return;
        activate((currentIndex + 1) % buttons.length);
      }, 4000);
    }
  });

  // 5. Article Pagination across Knowledge, Articles, and Service Sub-pages
  document.querySelectorAll('#main-content :is(.px,.gp-service-sub) [data-learn-grid]').forEach((grid) => {
    const scope = grid.closest('.px-sec, #tim-hieu-them, section');
    const pager = scope ? scope.querySelector('[data-learn-pager]') : null;
    if (!pager || !grid.children.length) return;

    const items = Array.from(grid.children);
    const pagesBox = pager.querySelector('[data-learn-pages]');
    const statusEl = pager.querySelector('[data-learn-status]');
    const prevBtn = pager.querySelector('[data-learn-prev]');
    const nextBtn = pager.querySelector('[data-learn-next]');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentPage = 1;

    const getPerPage = () => (window.innerWidth <= 960 ? 2 : 3);
    const renderPage = (next, animate = false) => {
      const perPage = getPerPage();
      const totalPages = Math.max(1, Math.ceil(items.length / perPage));
      currentPage = Math.max(1, Math.min(totalPages, Number(next) || 1));
      const start = (currentPage - 1) * perPage;
      const end = start + perPage;

      items.forEach((el, i) => {
        const visible = i >= start && i < end;
        el.hidden = !visible;
        el.classList.remove('is-page-in');
        if (visible && animate && !reduced) {
          void el.offsetWidth;
          el.classList.add('is-page-in');
        }
      });

      pager.hidden = totalPages <= 1;
      if (statusEl) {
        statusEl.textContent = `Trang ${currentPage}/${totalPages} · Hiển thị ${start + 1}–${Math.min(end, items.length)} / ${items.length} bài viết`;
      }
      if (prevBtn) prevBtn.disabled = currentPage <= 1;
      if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
      if (pagesBox) {
        pagesBox.innerHTML = Array.from({ length: totalPages }, (_, idx) => {
          const p = idx + 1;
          const active = p === currentPage ? ' aria-current="page"' : '';
          return `<button type="button" data-page="${p}"${active} aria-label="Trang ${p}">${p}</button>`;
        }).join('');
        pagesBox.querySelectorAll('button[data-page]').forEach((btn) =>
          btn.addEventListener('click', () => renderPage(btn.dataset.page, true))
        );
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => renderPage(currentPage - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => renderPage(currentPage + 1, true));
    window.addEventListener('resize', () => renderPage(currentPage, false), { passive: true });
    renderPage(1, false);
  });
})();
