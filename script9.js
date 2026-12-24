
(()=>{const v=document.querySelector('.hero-video');if(!v)return;const b=document.createElement('button');b.id='video-control';b.type='button';b.hidden=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function label(){const t=v.paused?'Play background video':'Pause background video';b.setAttribute('aria-label',t);b.title=t;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(v.paused?'M7 4l13 8-13 8z':'M6 4h4v16H6zM14 4h4v16h-4z')+'"/></svg>'}
v.muted=true;v.defaultMuted=true;v.autoplay=true;v.playsInline=true;let stopped=false;
const start=()=>{if(!stopped&&v.paused){const r=v.play();r&&r.catch(()=>{})}};
['pointerdown','touchstart','keydown','scroll'].forEach(e=>addEventListener(e,start,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)start()});addEventListener('pageshow',start);addEventListener('hashchange',start);v.addEventListener('canplay',start);start();
v.parentElement.append(b);b.onclick=e=>{if(v.paused){stopped=false;v.play().catch(()=>{})}else{stopped=true;v.pause()}};b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});b.addEventListener('keydown',e=>e.stopPropagation());
v.addEventListener('loadeddata',()=>{b.hidden=false;v.classList.remove('off')});v.addEventListener('emptied',()=>v.classList.add('off'));v.addEventListener('play',label);v.addEventListener('pause',label);if(v.readyState>=2)b.hidden=false;label()})();
