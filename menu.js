(()=>{
 const all=document.querySelectorAll('.mainmenu details');
 const close=()=>all.forEach(d=>d.open=false);
 function old(){if(location.hash==='#projects'||location.hash==='#gallery')location.replace('#gallery-mart')}
 addEventListener('hashchange',()=>{close();old()});old();
 document.addEventListener('click',e=>{if(!e.target.closest('.mainmenu')||e.target.closest('a'))close()});
 const zone=document.querySelector('.slide-zone');
 if(zone&&'IntersectionObserver' in window){document.documentElement.classList.add('slides');
  new IntersectionObserver(e=>zone.classList.toggle('show',e[e.length-1].isIntersecting),{threshold:.6}).observe(zone)}
})();
(()=>{
 const tabs=[...document.querySelectorAll('.tabs [role=tab]')];
 tabs.forEach(t=>t.onclick=()=>tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on}));
})();
(()=>{
 const zones=[...document.querySelectorAll('.wm-zone')];
 let waiting=false;
 function place(){waiting=false;
  for(const z of zones){const w=z.firstElementChild,r=z.getBoundingClientRect();if(!r.height)continue;
   const t=r.top/innerHeight, ease=v=>Math.min(1,Math.max(0,v));
   // slides in as the section comes up the screen, slides out again as it leaves
   const shown=Math.min(ease((1.02-t)/.5),ease((t+.8)/.5));
   w.style.transform='translateX('+(shown-1)*105+'%)';w.style.opacity=ease(shown*1.4);}}
 function move(){if(!waiting){waiting=true;requestAnimationFrame(place)}}
 addEventListener('scroll',move,{passive:true});addEventListener('resize',move);addEventListener('hashchange',()=>setTimeout(move,60));move();
})();
// Jump to About, Services or Gallery inside a company page
(()=>{
 const go=sec=>setTimeout(()=>document.querySelector('.page.on [data-sec="'+sec+'"]')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}),80);
 document.addEventListener('click',e=>{const t=e.target.closest('[data-jump]');if(t)go(t.dataset.jump)});
 const old={'#gallery-mart':'#services','#gallery-engineering':'#engineering','#gallery-properties':'#properties'};
 function redirect(){const to=old[location.hash];if(to){location.replace(to);go('gallery')}}
 addEventListener('hashchange',redirect);redirect();
})();
(()=>{
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const end=+e.target.dataset.count,from=end>100?end-25:0,t0=performance.now();
  const step=now=>{const k=Math.min(1,(now-t0)/1200);e.target.textContent=Math.round(from+(end-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step)}),{threshold:.6});
 document.querySelectorAll('[data-count]').forEach(x=>io.observe(x));
})();
// Expertise rows swipe in when scrolled to and swipe out when left behind
(()=>{
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const rows=document.querySelectorAll('.exp3 .expertise,.srow');if(!rows.length)return;
 document.documentElement.classList.add('swipe');
 const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('away',!e.isIntersecting)),{rootMargin:'-8% 0px -12% 0px'});
 rows.forEach(r=>{r.classList.add('away');io.observe(r)});
})();
// Tapping anywhere outside the menu closes it. iPhones don't send "click" for taps on plain areas, so listen for the touch itself.
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.mainmenu'))document.querySelectorAll('.mainmenu details[open]').forEach(d=>d.open=false)});
// Tap a service to read all about it in a pop-up, then enquire without leaving the page
(()=>{
 const tiles=document.querySelectorAll('.srow');if(!tiles.length)return;
 const box=document.createElement('dialog');box.id='svc-box';
 box.innerHTML='<button type="button" class="x" aria-label="Close">×</button><img alt=""><div><h2></h2><p></p><button type="button" class="btn hotbtn">Enquire about this service</button></div>';
 document.body.append(box);
 const q=s=>box.querySelector(s);let name='';
 q('.x').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box)box.close()});
 q('.btn').onclick=()=>{box.close();window.askAbout?window.askAbout(name):location.hash='contact'};
 addEventListener('hashchange',()=>box.close());
 tiles.forEach(t=>{
  name=t.querySelector('h3').textContent;
  t.tabIndex=0;t.setAttribute('role','button');
  const open=()=>{name=t.querySelector('h3').textContent;q('h2').textContent=name;q('p').textContent=t.querySelector('p').textContent;q('img').src=t.querySelector('img').getAttribute('src');box.showModal();box.scrollTop=0};
  t.addEventListener('click',open);
  t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 });
})();
// "Send an enquiry" at the foot of each sector page
document.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(b)window.askAbout?window.askAbout(b.dataset.ask):location.hash='contact'});
