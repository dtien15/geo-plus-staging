(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-navigation');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const submenuToggles = document.querySelectorAll('.nav__submenu-toggle');
  submenuToggles.forEach((btn) => {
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
})();
