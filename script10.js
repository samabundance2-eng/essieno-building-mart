
(()=>{
const links=[...document.querySelectorAll('.topnav a,#site-menu a')];
function clear(){links.forEach(a=>a.classList.remove('near'))}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;let best=null,dist=18;for(const a of links){const r=a.getBoundingClientRect();if(!r.width||!r.height)continue;const dx=Math.max(r.left-e.clientX,0,e.clientX-r.right),dy=Math.max(r.top-e.clientY,0,e.clientY-r.bottom),d=Math.hypot(dx,dy);if(d<dist){best=a;dist=d}}links.forEach(a=>a.classList.toggle('near',a===best))});document.addEventListener('pointerleave',clear);window.addEventListener('blur',clear);
const v=document.querySelector('.hero-video'),clips=['building-materials.mp4','brickwork.mp4','construction-site.mp4'];let i=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function next(){if(document.hidden||v.paused)return;i=(i+1)%clips.length;v.src=clips[i];v.load();v.play().catch(()=>{})}

})();
