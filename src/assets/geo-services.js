(() => {
  const filters = document.querySelectorAll('.gp-filter button');
  const modules = document.querySelectorAll('.gp-module');
  const status = document.getElementById('catalog-status');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    modules.forEach(item => {
      item.hidden = button.dataset.filter !== 'all' && item.dataset.category !== button.dataset.filter;
      if (!item.hidden) count++;
    });
    status.textContent = `${count} hạng mục chuyên sâu${button.dataset.filter === 'all' ? '' : ' · ' + button.textContent}`;
  }));
})();
