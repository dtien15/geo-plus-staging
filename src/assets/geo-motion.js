(() => {
  const root=document.querySelector('.gx');
  const learnGrid = root ? root.querySelector('[data-learn-grid]') : null;
  const learnPager = root ? root.querySelector('[data-learn-pager]') : null;
  if (learnGrid && learnPager && learnGrid.children) {
    const items = Array.from(learnGrid.children);
    const pagesBox = learnPager.querySelector('[data-learn-pages]');
    const statusEl = learnPager.querySelector('[data-learn-status]');
    const prevBtn = learnPager.querySelector('[data-learn-prev]');
    const nextBtn = learnPager.querySelector('[data-learn-next]');
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentPage = 1;

    const getPerPage = () => (window.innerWidth <= 860 ? 2 : 3);
    const renderLearnPage = (next, animate = false) => {
      const perPage = getPerPage();
      const totalPages = Math.max(1, Math.ceil(items.length / perPage));
      currentPage = Math.max(1, Math.min(totalPages, Number(next) || 1));
      const start = (currentPage - 1) * perPage;
      const end = start + perPage;

      items.forEach((li, i) => {
        const visible = i >= start && i < end;
        li.hidden = !visible;
        li.classList.remove('is-page-in');
        if (visible && animate && !reducedMotion) {
          void li.offsetWidth;
          li.classList.add('is-page-in');
        }
      });

      learnPager.hidden = totalPages <= 1;
      if (statusEl) {
        const shownTo = Math.min(end, items.length);
        statusEl.textContent = `Trang ${currentPage}/${totalPages} · Hiển thị ${start + 1}–${shownTo} / ${items.length} bài viết`;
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
          btn.addEventListener('click', () => renderLearnPage(btn.dataset.page, true))
        );
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => renderLearnPage(currentPage - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => renderLearnPage(currentPage + 1, true));
    window.addEventListener('resize', () => renderLearnPage(currentPage, false), { passive: true });
    renderLearnPage(1, false);
  }

  if(!root||!window.gsap)return;
  root.dataset.motionReady='true';
  const gsap=window.gsap,media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    const loops=[];
    const heroParts=root.querySelectorAll('.gx-hero-copy > *');
    if(heroParts.length)gsap.from(heroParts,{y:24,opacity:0,duration:.8,stagger:.11,ease:'power3.out',clearProps:'all'});
    const blocks=Array.from(root.querySelectorAll('.gx-heading,.gx-value-grid article,.gx-search-demo,.gx-principle-strip article,.gx-next-cards a,.gp-audit-entry,.gp-integrated,.gp-module,.gx-workflow article,.gp-service-faq,.gx-close,.gx-evidence,.gx-use-card,.gx-choice-row,.gx-delivery-board,.gx-svc-feature,.gx-svc-item,.gx-orbit-node,.gx-reason-card,.gx-proc-card,.gx-steps li,.gx-bento-feature,.gx-bento-card'));
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;gsap.from(e.target,{y:28,opacity:0,duration:.75,ease:'power2.out',clearProps:'all'});observer.unobserve(e.target)}),{threshold:.1});blocks.forEach(el=>observer.observe(el));
    const loop=(target,make)=>{const el=root.querySelector(target);if(!el)return;const tl=make(el);tl.pause();loops.push({el,tl,visible:false});};
    loop('.gx-reasons-orbit', el => {
      const timeline = gsap.timeline({ repeat: -1 });
      el.querySelectorAll('[data-orbit-route]').forEach(dot => {
        const path = el.querySelector('#' + dot.dataset.orbitRoute);
        if (!path || !path.getTotalLength) return;
        const offset = Number(dot.dataset.orbitOffset || 0);
        const state = { progress: 0 };
        const place = () => {
          const p = path.getPointAtLength(((state.progress + offset) % 1) * path.getTotalLength());
          dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
        };
        place();
        timeline.to(state, { progress: 1, duration: 11, ease: 'none', onUpdate: place }, 0);
      });
      return timeline;
    });
    const logTrack = root.querySelector('.gx-log-track');
    let onLogScroll, onLogResize;
    if (logTrack) {
      const stage = logTrack.querySelector('.gx-log-stage');
      const frames = Array.from(logTrack.querySelectorAll('[data-log-frame]'));
      const steps = Array.from(logTrack.querySelectorAll('[data-log-step]'));
      const btns = Array.from(logTrack.querySelectorAll('[data-log-btn]'));
      const dots = Array.from(logTrack.querySelectorAll('[data-log-dot]'));
      const bar = logTrack.querySelector('[data-log-progress]');
      const titleEl = logTrack.querySelector('[data-log-title]');
      let current = -1;
      const activate = idx => {
        const i = Math.max(0, Math.min(steps.length - 1, Number(idx)));
        if (i === current) return;
        current = i;
        logTrack.dataset.active = String(i);
        frames.forEach((f, fi) => f.classList.toggle('is-active', fi === i));
        steps.forEach((s, si) => s.classList.toggle('is-active', si === i));
        dots.forEach((d, di) => d.classList.toggle('is-active', di === i));
        btns.forEach((b, bi) => {
          const on = bi === i;
          b.setAttribute('aria-pressed', String(on));
          if (on && titleEl && b.dataset.label) titleEl.textContent = b.dataset.label;
        });
      };
      const getStickySpan = () => {
        const stageH = stage ? stage.offsetHeight : window.innerHeight * 0.7;
        return Math.max(1, logTrack.offsetHeight - stageH);
      };
      const updateScroll = () => {
        if (window.innerWidth <= 860) {
          logTrack.classList.remove('is-sticky-sync');
          return;
        }
        logTrack.classList.add('is-sticky-sync');
        const rect = logTrack.getBoundingClientRect();
        const total = getStickySpan();
        const top = stage ? parseFloat(getComputedStyle(stage).top) || 96 : 96;
        const raw = Math.max(0, Math.min(1, (-rect.top + top) / total));
        if (bar) bar.style.width = `${Math.round(raw * 100)}%`;
        const idx = raw < 0.34 ? 0 : raw < 0.68 ? 1 : 2;
        activate(idx);
      };
      updateScroll();
      btns.forEach(btn => btn.addEventListener('click', () => {
        const i = Number(btn.dataset.logBtn);
        activate(i);
        if (window.innerWidth > 860) {
          const total = getStickySpan();
          const targetRaw = i === 0 ? 0.08 : i === 1 ? 0.5 : 0.92;
          const targetY = window.scrollY + logTrack.getBoundingClientRect().top - (stage ? parseFloat(getComputedStyle(stage).top) || 96 : 96) + total * targetRaw;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }));
      onLogScroll = () => updateScroll();
      onLogResize = () => updateScroll();
      window.addEventListener('scroll', onLogScroll, { passive: true });
      window.addEventListener('resize', onLogResize, { passive: true });
    }
    const orbitLinks = root.querySelectorAll('.gx-orbit-card[href^="#reason-card-"]');
    orbitLinks.forEach(link => {
      const target = root.querySelector(link.getAttribute('href'));
      if (!target) return;
      const onEnter = () => target.classList.add('is-synced');
      const onLeave = () => target.classList.remove('is-synced');
      link.addEventListener('mouseenter', onEnter); link.addEventListener('mouseleave', onLeave);
      link.addEventListener('focus', onEnter); link.addEventListener('blur', onLeave);
    });
    loop('.gx-pipeline', el => {
      const timeline = gsap.timeline({ repeat: -1, repeatDelay: .5 });
      el.querySelectorAll('[data-route]').forEach((dot, index) => {
        const path = el.querySelector('#' + dot.dataset.route);
        const position = { progress: 0 };
        const place = () => { const p = path.getPointAtLength(position.progress * path.getTotalLength()); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); };
        place();
        timeline.fromTo(position, { progress: 0 }, { progress: 1, duration: index === 3 ? .8 : 1.65, ease: 'none', onUpdate: place }, index === 3 ? 1.65 : index * .12);
      });
      timeline.fromTo(el.querySelectorAll('.gx-bar'), { scaleY: .45, transformOrigin: 'center bottom' }, { scaleY: 1, duration: .6, stagger: .08 }, 2);
      return timeline;
    });
    loop('.gx-search-demo', el => gsap.timeline({ repeat: -1, repeatDelay: 2 }).fromTo(el.querySelector('.gx-question'), { opacity: .3, y: 8 }, { opacity: 1, y: 0, duration: .7 }).fromTo(el.querySelector('.gx-demo-answer'), { opacity: .4, y: 6 }, { opacity: 1, y: 0, duration: .8 }).fromTo(el.querySelector('mark'), { opacity: .2 }, { opacity: 1, duration: .6 }).fromTo(el.querySelectorAll('.gx-source-tags span'), { opacity: .4, y: 8 }, { opacity: 1, y: 0, duration: .4, stagger: .15 }));
    loop('.gx-world', el => gsap.timeline({ repeat: -1, yoyo: true }).to(el.querySelectorAll('.gx-world-label'), { y: -8, stagger: .25, duration: 2, ease: 'sine.inOut' }).to(el.querySelectorAll('.gx-answer-bars i'), { scaleY: .45, transformOrigin: 'bottom', stagger: .12, duration: 1.1 }, 0));
    loop('.gx-radar', el => gsap.to(el.querySelector('span'), { rotation: 360, duration: 7, repeat: -1, ease: 'none', transformOrigin: '50% 100%' }));
    let manual = false;
    const sync = () => loops.forEach(x => { if (x.visible && !document.hidden && !manual) x.tl.resume(); else x.tl.pause() });
    const watch = new IntersectionObserver(es => { es.forEach(e => { const x = loops.find(x => x.el === e.target); x.visible = e.isIntersecting }); sync() }); loops.forEach(x => watch.observe(x.el));
    const visibility = () => sync(), toggle = e => { manual = e.detail.paused; sync() };
    document.addEventListener('visibilitychange', visibility); root.querySelector('[data-world]')?.addEventListener('geo-motion-toggle', toggle);
    return () => { observer.disconnect(); if (onLogScroll) window.removeEventListener('scroll', onLogScroll); if (onLogResize) window.removeEventListener('resize', onLogResize); watch.disconnect(); loops.forEach(x => x.tl.kill()); document.removeEventListener('visibilitychange', visibility); root.querySelector('[data-world]')?.removeEventListener('geo-motion-toggle', toggle) };
  });
})();
