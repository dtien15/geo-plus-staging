(() => {
 const controls=[...document.querySelectorAll('[data-journey]')];
 const panels=[...document.querySelectorAll('[data-journey-panel]')];
 if(!controls.length)return;
 const show=id=>{controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.journey===id)));panels.forEach(p=>p.hidden=p.dataset.journeyPanel!==id)};
 controls.forEach(b=>b.addEventListener('click',()=>show(b.dataset.journey)));
 show('discover');
})();
