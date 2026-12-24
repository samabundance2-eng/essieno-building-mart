(()=>{
 const chat=document.querySelector('#chat'),form=document.querySelector('#chat-f');
 if(!chat||!form)return;
 const start=document.createElement('button');start.type='button';start.id='start-assistant-tour';start.textContent='Show Me Around';start.className='btn line';form.before(start);
 const layer=document.createElement('div');layer.id='guide-layer';layer.hidden=true;
 layer.innerHTML='<div class="guide-backdrop"></div><div class="guide-spot"></div><section class="guide-panel" role="dialog" aria-label="Ask Essieno guided tour"><div class="guide-head"><img src="ask-essieno-launcher.svg" alt=""><div><b>Ask Essieno</b><small class="guide-progress"></small></div><button class="guide-end" aria-label="End tour">×</button></div><h3 class="guide-title"></h3><p class="guide-text" aria-live="polite"></p><div class="guide-actions"><button class="guide-back">Back</button><button class="guide-next">Next</button><button class="guide-end">End tour</button></div></section>';
 document.body.append(layer);
 const q=s=>layer.querySelector(s),spot=q('.guide-spot'),panel=q('.guide-panel');
 const steps=[
  ['home','.hero .copy','Welcome to Essieno','Here you can discover our building materials and find ways to contact the team.'],
  ['services','#services-list','Services','Explore roofing, finishes and rainwater collection. Select Learn more for details.'],
  ['projects','#project-gallery','Projects','Browse project ideas and photographs here.'],
  ['about','[data-page="about"] .title','About Essieno','Get to know the business and what it supplies.'],
  ['contact','[data-page="contact"] .title','Contact and directions','Find the store, request information or get directions.']
 ];
 let index=-1,target=null,run=0;
 function position(){
  if(index<0||!target)return;
  const r=target.getBoundingClientRect(),pad=6;
  const top=Math.max(0,r.top-pad),left=Math.max(0,r.left-pad);
  spot.style.cssText='top:'+top+'px;left:'+left+'px;width:'+Math.max(0,Math.min(innerWidth,r.right+pad)-left)+'px;height:'+Math.max(0,Math.min(innerHeight,r.bottom+pad)-top)+'px';
 }
 function finish(){index=-1;run++;target=null;layer.hidden=true;document.body.classList.remove('guide-active');document.querySelector('#ask')?.focus()}
 function show(i){
  if(i<0||i>=steps.length)return finish();
  index=i;const token=++run,[page,selector,title,description]=steps[i];
  layer.hidden=false;document.body.classList.add('guide-active');
  q('.guide-progress').textContent='Stop '+(i+1)+' of '+steps.length;
  q('.guide-title').textContent=title;q('.guide-text').textContent=description;
  q('.guide-back').disabled=i===0;q('.guide-next').textContent=i===steps.length-1?'Finish':'Next';
  const openChat=document.querySelector('#chat-x');if(!chat.hidden)openChat?.click();
  if(location.hash!=='#'+page)location.hash=page;
  setTimeout(()=>{
   if(token!==run)return;target=document.querySelector(selector);
   if(!target){target=document.querySelector('[data-page="'+page+'"]');}
   target?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});position();
  },100);
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-tour],#start-assistant-tour')){e.preventDefault();e.stopImmediatePropagation();show(0)}
 },true);
 q('.guide-back').onclick=()=>show(index-1);q('.guide-next').onclick=()=>index===steps.length-1?finish():show(index+1);
 layer.querySelectorAll('.guide-end').forEach(b=>b.onclick=finish);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&index>=0)finish()});
 addEventListener('scroll',position,{passive:true});addEventListener('resize',position);
 window.EssienoGuide={
  start:()=>show(0),
  next:()=>{if(index>=0)index===steps.length-1?finish():show(index+1)},
  back:()=>{if(index>0)show(index-1)},
  stop:finish
 };
})();
