/* Trang chu: icon dong o phan quy trinh chi chay khi section dang trong man hinh,
   ra khoi man hinh hoac tab an thi dung (ca CSS animation lan SMIL ve tinh). */
(() => {
  const sec = document.querySelector('.gx-process');
  if (!sec) return;
  const svgs = [...sec.querySelectorAll('.pc-svg')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inView = false;
  const sync = () => {
    const live = inView && !document.hidden && !reduce;
    sec.classList.toggle('is-live', live);
    svgs.forEach((s) => (live ? s.unpauseAnimations?.() : s.pauseAnimations?.()));
  };
  sync();
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { rootMargin: '60px 0px' }).observe(sec);
  document.addEventListener('visibilitychange', sync);
})();
