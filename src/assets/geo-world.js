import * as THREE from './vendor/three.module.js';
const root = document.querySelector('[data-world]');
if (root) {
  const canvas = root.querySelector('canvas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(38,1,.1,100);
    camera.position.z = 7.3;
    const group = new THREE.Group(); scene.add(group);
    // Sparse orbital system: no overlapping triangle mesh or dense chords.
    const points=[];
    for(let i=0;i<26;i++){
      const y=1-2*i/25, radius=Math.sqrt(1-y*y), angle=i*2.399963;
      points.push(new THREE.Vector3(Math.cos(angle)*radius*1.6,y*1.6,Math.sin(angle)*radius*1.6));
    }
    const geometry=new THREE.BufferGeometry().setFromPoints(points);
    group.add(new THREE.Points(geometry,new THREE.PointsMaterial({color:0x2565bc,size:.065,transparent:true,opacity:.8})));
    for(let i=0;i<3;i++){
      const ring=new THREE.Mesh(new THREE.TorusGeometry(1.65+i*.12,.009,6,100),new THREE.MeshBasicMaterial({color:i===1?0x2966c3:0x7bb9aa,transparent:true,opacity:i===1?.55:.32}));
      ring.rotation.set(.55+i*.75,.3+i*.65,.2);group.add(ring);
    }
    let visible=false,paused=false,targetX=0,targetY=0,last=0;
    const render=()=>renderer.render(scene,camera);
    const tick=t=>{const dt=Math.min((t-last)/1000,.05);last=t;group.rotation.y+=dt*.12;group.rotation.x+=(targetX-group.rotation.x)*.025;group.rotation.z+=(targetY-group.rotation.z)*.025;render()};
    const sync=()=>{renderer.setAnimationLoop(visible&&!paused&&!reduce.matches&&!document.hidden?tick:null);render()};
    const resize=new ResizeObserver(()=>{const box=canvas.parentElement.getBoundingClientRect();renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.updateProjectionMatrix();render()});resize.observe(canvas.parentElement);
    const observer=new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()});observer.observe(root);
    root.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=root.getBoundingClientRect();targetX=(e.clientY-r.top-r.height/2)/r.height*.3;targetY=(e.clientX-r.left-r.width/2)/r.width*.15});
    root.addEventListener('pointerleave',()=>{targetX=targetY=0});
    root.querySelector('.gx-pause').addEventListener('click',e=>{paused=!paused;e.currentTarget.setAttribute('aria-pressed',String(paused));e.currentTarget.textContent=paused?'Tiếp tục chuyển động':'Dừng chuyển động';root.dispatchEvent(new CustomEvent('geo-motion-toggle',{detail:{paused}}));sync()});
    document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);
    root.classList.add('has-webgl');
    window.addEventListener('pagehide',e=>{if(e.persisted){renderer.setAnimationLoop(null);return;}observer.disconnect();resize.disconnect();renderer.setAnimationLoop(null);scene.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});renderer.dispose()});
    window.addEventListener('pageshow',sync);
  } catch(error) {renderer?.dispose();canvas.hidden=true;root.querySelector('.gx-pause').hidden=true;}
}
