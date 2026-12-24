
(()=>{
const links=[...document.querySelectorAll('.topnav a,#site-menu a')];
function clear(){links.forEach(a=>a.classList.remove('near'))}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;let best=null,dist=18;for(const a of links){const r=a.getBoundingClientRect();if(!r.width||!r.height)continue;const dx=Math.max(r.left-e.clientX,0,e.clientX-r.right),dy=Math.max(r.top-e.clientY,0,e.clientY-r.bottom),d=Math.hypot(dx,dy);if(d<dist){best=a;dist=d}}links.forEach(a=>a.classList.toggle('near',a===best))});document.addEventListener('pointerleave',clear);window.addEventListener('blur',clear);
const v=document.querySelector('.hero-video'),clips=['building-materials.mp4','brickwork.mp4','construction-site.mp4'];let i=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let failed=0;v.loop=false;v.autoplay=!reduced.matches;
function show(n){i=n%clips.length;v.src=clips[i];if(!reduced.matches)v.play().catch(()=>{})}
v.addEventListener('ended',()=>show(i+1));
v.addEventListener('error',()=>{if(++failed<clips.length)show(i+1)});
v.addEventListener('loadeddata',()=>{failed=0});
show(0);
})();
