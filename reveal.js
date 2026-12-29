// Text on the reading pages starts faint and lights up, word by word, as you scroll.
(()=>{
 const pages=['home','about','history','leadership','properties','engineering','services','careers'];
 const blocks=[];
 for(const id of pages){
  const root=document.querySelector('.page[data-page="'+id+'"]');if(!root)continue;
  const pick=id==='home'?'.statement .wrap>h2,.statement .wrap>p':'.band>.wrap>p,.duo p,.timeline p,.prose p,.ticks li,.svc dd';
  for(const el of root.querySelectorAll(pick)){
   if(el.classList.contains('empty')||el.querySelector('a,button'))continue;
   const words=[];
   if(!el.children.length){
    const parts=el.textContent.split(/(\s+)/);el.textContent='';
    for(const part of parts){if(!part.trim()){el.append(part);continue}
     const s=document.createElement('span');s.className='w';s.textContent=part;el.append(s);words.push(s)}
   }else{el.classList.add('w');words.push(el)}
   blocks.push({el,words,lit:-1});
  }
 }
 let waiting=false;
 function paint(){
  waiting=false;
  const end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  for(const b of blocks){
   const r=b.el.getBoundingClientRect();if(!r.height)continue;
   // begins near the bottom of the screen, fully lit by the middle
   const k=end?1:Math.min(1,Math.max(0,(innerHeight*.94-r.top)/(innerHeight*.34+r.height*.6)));
   const n=Math.round(k*b.words.length);if(n===b.lit)continue;b.lit=n;
   b.words.forEach((w,i)=>w.classList.toggle('on',i<n));
  }
 }
 const ask=()=>{if(!waiting){waiting=true;requestAnimationFrame(paint)}};
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('hashchange',()=>setTimeout(ask,80));
 ask();setTimeout(ask,300);
})();
