/* Pause video offscreen, in background tabs and for reduced motion. */
(() => {
 const video=document.querySelector('#home-hero-video');
 if(!video)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false;
 video.muted=true;video.controls=false;
 const sync=()=>{if(visible&&!document.hidden&&!reduced.matches)video.play().catch(()=>{});else video.pause();};
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.15}).observe(video);
})();
