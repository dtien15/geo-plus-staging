/* Pause video and background canvas offscreen, in background tabs and for reduced motion. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const video = document.querySelector('#home-hero-video');
  if (video) {
    let visible = false;
    video.muted = true;
    video.controls = false;
    // Video nang: chi gan nguon sau khi trang tai xong, poster hien san nen khong trong.
    let ready = false;
    const attach = () => { ready = true; video.src = video.dataset.src; sync(); };
    const sync = () => {
      if (!ready) return;
      if (visible && !document.hidden && !reduced.matches) video.play().catch(() => {});
      else video.pause();
    };
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      sync();
    }, { threshold: 0.15 }).observe(video);
    if (!reduced.matches) {
      if (document.readyState === 'complete') setTimeout(attach, 300);
      else window.addEventListener('load', () => setTimeout(attach, 300), { once: true });
    }
  }

  /* Khi o nhap website o hero con tren man hinh, nut tu van tren menu nhe di (vien trang, nen trong) de khong gianh diem nhan */
  const heroForm = document.querySelector('.hx-video .hv-form');
  const header = document.querySelector('.tp.th');
  if (heroForm && header && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      header.classList.toggle('th-quiet', entries[0].isIntersecting);
    }, { threshold: 0 }).observe(heroForm);
  }

  /* Animated Technology Canvas: neural constellation nodes, data-packet pulses, HUD rings & scanner */
  const hero = document.querySelector('.hx-video, .gp-service-sub .pxh, .gp-tech-hero');
  const canvas = hero?.querySelector('.hv-canvas');
  if (!hero || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let rafId = 0;
  let inView = false;
  let lastT = 0;
  let scanY = 0;
  let nodes = [];
  let pulses = [];
  let rings = [];
  const pointer = { x: -9999, y: -9999, active: false };

  const rand = (a, b) => a + Math.random() * (b - a);

  const seed = () => {
    const mobile = w < 760;
    const count = mobile ? 26 : 52;
    nodes = Array.from({ length: count }, (_, i) => {
      const speed = rand(10, 26);
      const ang = rand(0, Math.PI * 2);
      return {
        x: rand(0, w),
        y: rand(0, h),
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        r: i % 5 === 0 ? rand(2.2, 3.1) : rand(1.2, 2.1),
        phase: rand(0, Math.PI * 2),
        accent: i % 4 === 0,
      };
    });
    pulses = Array.from({ length: mobile ? 5 : 10 }, () => ({
      a: Math.floor(Math.random() * count),
      b: Math.floor(Math.random() * count),
      t: Math.random(),
      speed: rand(0.28, 0.62),
    }));
    rings = [
      { x: w * 0.72, y: h * 0.5, r: Math.min(w, h) * 0.34, rot: 0, speed: 0.08, dash: [6, 12], color: 'rgba(56, 189, 248, 0.14)' },
      { x: w * 0.72, y: h * 0.5, r: Math.min(w, h) * 0.46, rot: 1.2, speed: -0.05, dash: [3, 14], color: 'rgba(141, 180, 245, 0.11)' },
    ];
  };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width));
    const nextH = Math.max(1, Math.round(rect.height));
    if (Math.abs(nextW - w) < 2 && Math.abs(nextH - h) < 2 && nodes.length) return;
    w = nextW;
    h = nextH;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  };

  const drawFrame = (dt, nowSec) => {
    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal HUD scan beam
    scanY = (scanY + dt * 52) % (h + 180);
    const beamY = scanY - 90;
    const beam = ctx.createLinearGradient(0, beamY - 60, 0, beamY + 60);
    beam.addColorStop(0, 'rgba(56, 189, 248, 0)');
    beam.addColorStop(0.5, 'rgba(56, 189, 248, 0.055)');
    beam.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = beam;
    ctx.fillRect(0, beamY - 60, w, 120);

    // Rotating concentric orbital HUD rings behind right showcase
    for (const rg of rings) {
      rg.rot += dt * rg.speed;
      ctx.save();
      ctx.translate(rg.x, rg.y);
      ctx.rotate(rg.rot);
      ctx.beginPath();
      ctx.setLineDash(rg.dash);
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = 1.2;
      ctx.arc(0, 0, rg.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Move nodes with soft screen wrapping
    const maxDist = w < 760 ? 115 : 148;
    const maxDistSq = maxDist * maxDist;
    for (const n of nodes) {
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      if (n.x < -20) n.x = w + 20;
      else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20;
      else if (n.y > h + 20) n.y = -20;
    }

    // Draw neural filaments between nearby nodes + interactive pointer highlight
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dSq = dx * dx + dy * dy;
        if (dSq > maxDistSq) continue;
        const alpha = (1 - Math.sqrt(dSq) / maxDist) * 0.24;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(141, 180, 245, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (pointer.active) {
        const pdx = a.x - pointer.x;
        const pdy = a.y - pointer.y;
        const pdSq = pdx * pdx + pdy * pdy;
        if (pdSq < 25600) {
          const pAlpha = (1 - Math.sqrt(pdSq) / 160) * 0.38;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${pAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }
    }

    // Travel glowing data packets between linked nodes
    for (const p of pulses) {
      const a = nodes[p.a];
      const b = nodes[p.b];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      p.t += dt * p.speed;
      if (p.t >= 1 || dist > maxDist * 1.45 || p.a === p.b) {
        p.a = Math.floor(Math.random() * nodes.length);
        // Pick a nearby neighbor so packet follows real filament
        let best = (p.a + 1) % nodes.length;
        for (let k = 0; k < nodes.length; k++) {
          if (k === p.a) continue;
          const d = Math.hypot(nodes[k].x - nodes[p.a].x, nodes[k].y - nodes[p.a].y);
          if (d < maxDist && d > 24) {
            best = k;
            break;
          }
        }
        p.b = best;
        p.t = 0;
        continue;
      }
      const px = a.x + dx * p.t;
      const py = a.y + dy * p.t;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(125, 211, 252, 0.92)';
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw nodes with subtle breathing glow
    for (const n of nodes) {
      const pulse = 0.55 + 0.45 * Math.sin(nowSec * 1.8 + n.phase);
      if (n.accent) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(56, 189, 248, ${(0.18 * pulse).toFixed(3)})`;
        ctx.arc(n.x, n.y, n.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.fillStyle = n.accent
        ? `rgba(125, 211, 252, ${(0.65 + 0.35 * pulse).toFixed(3)})`
        : `rgba(191, 219, 254, ${(0.38 + 0.3 * pulse).toFixed(3)})`;
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const loop = (ts) => {
    if (!inView || document.hidden || still()) {
      rafId = 0;
      return;
    }
    const dt = lastT ? Math.min((ts - lastT) / 1000, 0.05) : 0.016;
    lastT = ts;
    drawFrame(dt, ts / 1000);
    rafId = requestAnimationFrame(loop);
  };

  // Dien thoai: chi ve mot khung tinh, de danh CPU cho viec cuon va bam.
  const still = () => reduced.matches || w < 760;
  const syncCanvas = () => {
    if (still()) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      drawFrame(0, 1);
      return;
    }
    if (inView && !document.hidden && !rafId) {
      lastT = 0;
      rafId = requestAnimationFrame(loop);
    } else if ((!inView || document.hidden) && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  hero.addEventListener('pointermove', (ev) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = ev.clientX - rect.left;
    pointer.y = ev.clientY - rect.top;
    pointer.active = true;
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });

  resize();
  canvas.classList.add('is-ready');
  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(hero);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }
  document.addEventListener('visibilitychange', syncCanvas);
  reduced.addEventListener('change', syncCanvas);
  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    syncCanvas();
  }, { threshold: 0.05 }).observe(hero);
})();
