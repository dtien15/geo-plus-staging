/* Pause video offscreen, in background tabs and for reduced motion. */
(() => {
 const video=document.querySelector('#home-hero-video'),toggle=document.querySelector('.hv-video-toggle');
 if(!video||!toggle)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,userPaused=false;
 video.muted=true;video.controls=false;toggle.hidden=false;
 const label=()=>{toggle.textContent=video.paused?'Phát video':'Tạm dừng video';};
 const sync=()=>{if(visible&&!document.hidden&&!reduced.matches&&!userPaused)video.play().catch(label);else video.pause();label();};
 toggle.addEventListener('click',()=>{userPaused=!video.paused;if(video.paused)video.play().catch(label);else video.pause();label();});
 video.addEventListener('play',label);video.addEventListener('pause',label);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.15}).observe(video);label();
})();
