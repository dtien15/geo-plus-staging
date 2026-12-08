(() => {
  const root=document.querySelector('.gx');if(!root||!window.gsap)return;
  root.dataset.motionReady='true';
  const gsap=window.gsap,media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    const loops=[];
    const heroParts=root.querySelectorAll('.gx-hero-copy > *');
    if(heroParts.length)gsap.from(heroParts,{y:24,opacity:0,duration:.8,stagger:.11,ease:'power3.out',clearProps:'all'});
    const blocks=Array.from(root.querySelectorAll('.gx-heading,.gx-value-grid article,.gx-search-demo,.gx-principle-strip article,.gx-next-cards a,.gp-audit-entry,.gp-integrated,.gp-module,.gx-workflow article,.gp-service-faq,.gx-close,.gx-evidence,.gx-use-card,.gx-choice-row,.gx-delivery-board,.gx-svc-feature,.gx-svc-item,.gx-steps li,.gx-report,.gx-learn-card'));
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;gsap.from(e.target,{y:28,opacity:0,duration:.75,ease:'power2.out',clearProps:'all'});observer.unobserve(e.target)}),{threshold:.1});blocks.forEach(el=>observer.observe(el));
    const loop=(target,make)=>{const el=root.querySelector(target);if(!el)return;const tl=make(el);tl.pause();loops.push({el,tl,visible:false});};
    loop('.gx-pipeline',el=>{
      const timeline=gsap.timeline({repeat:-1,repeatDelay:.5});
      el.querySelectorAll('[data-route]').forEach((dot,index)=>{
        const path=el.querySelector('#'+dot.dataset.route);
        const position={progress:0};
        const place=()=>{const p=path.getPointAtLength(position.progress*path.getTotalLength());dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);};
        place();
        timeline.fromTo(position,{progress:0},{progress:1,duration:index===3?.8:1.65,ease:'none',onUpdate:place},index===3?1.65:index*.12);
      });
      timeline.fromTo(el.querySelectorAll('.gx-bar'),{scaleY:.45,transformOrigin:'center bottom'},{scaleY:1,duration:.6,stagger:.08},2);
      return timeline;
    });
    loop('.gx-search-demo',el=>gsap.timeline({repeat:-1,repeatDelay:2}).fromTo(el.querySelector('.gx-question'),{opacity:.3,y:8},{opacity:1,y:0,duration:.7}).fromTo(el.querySelector('.gx-demo-answer'),{opacity:.4,y:6},{opacity:1,y:0,duration:.8}).fromTo(el.querySelector('mark'),{opacity:.2},{opacity:1,duration:.6}).fromTo(el.querySelectorAll('.gx-source-tags span'),{opacity:.4,y:8},{opacity:1,y:0,duration:.4,stagger:.15}));
    loop('.gx-world',el=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelectorAll('.gx-world-label'),{y:-8,stagger:.25,duration:2,ease:'sine.inOut'}).to(el.querySelectorAll('.gx-answer-bars i'),{scaleY:.45,transformOrigin:'bottom',stagger:.12,duration:1.1},0));
    loop('.gx-radar',el=>gsap.to(el.querySelector('span'),{rotation:360,duration:7,repeat:-1,ease:'none',transformOrigin:'50% 100%'}));
    let manual=false;
    const sync=()=>loops.forEach(x=>{if(x.visible&&!document.hidden&&!manual)x.tl.resume();else x.tl.pause()});
    const watch=new IntersectionObserver(es=>{es.forEach(e=>{const x=loops.find(x=>x.el===e.target);x.visible=e.isIntersecting});sync()});loops.forEach(x=>watch.observe(x.el));
    const visibility=()=>sync(),toggle=e=>{manual=e.detail.paused;sync()};
    document.addEventListener('visibilitychange',visibility);root.querySelector('[data-world]')?.addEventListener('geo-motion-toggle',toggle);
    return()=>{observer.disconnect();watch.disconnect();loops.forEach(x=>x.tl.kill());document.removeEventListener('visibilitychange',visibility);root.querySelector('[data-world]')?.removeEventListener('geo-motion-toggle',toggle)};
  });
})();
