// Website search in the menu: looks through every page and takes the visitor to the match.
(()=>{
 const panel=document.querySelector('.mainmenu .panel');if(!panel)return;
 const box=document.createElement('div');box.className='find';
 box.innerHTML='<input type="search" aria-label="Search the website" placeholder="Search the website" autocomplete="off"><div class="results" role="status"></div>';
 panel.append(box);
 const input=box.querySelector('input'),out=box.querySelector('.results');
 const names={home:'Home',about:'Profile',history:'History',leadership:'Leadership',properties:'Properties & Investment',engineering:'Engineering & Consulting',services:'Building Mart',branches:'Branches',contact:'Contact',careers:'Careers',legal:'Privacy and terms'};
 let found=[];
 const clean=s=>s.replace(/\s+/g,' ').trim();
 // Everyday words people type, matched to the words used on the site
 const groups=['job jobs career careers vacancy vacancies employment hiring apply cv recruit','founder owner ceo boss chairman director leader leadership prince','phone number call telephone whatsapp contact email mail reach message','where location address office branch branches branch outlet warehouse directions map visit shop store','roof roofing tiles tile zinc sheet sheets','paint paints painting colour color dulux starberry splash coating','gutter gutters rain water drainage downpipe leak','floor floors flooring concrete increte paving compound','house houses land property properties estate plot','build building builder construction engineer engineering contractor','price prices cost quote quotation enquiry buy order','decor decoration interior finishing finishes','history started established since year began','about profile company who'].map(g=>g.split(' '));
 const stop=new Set('a an the is are am do does you your our we i me my of to in on for and or with can could how what when please want need find show get there any some have has it this that'.split(' '));
 const stem=w=>w.length>3?w.replace(/ies$/,'y').replace(/([^s])s$/,'$1'):w;
 function close(a,b){ // true when b is a small typing mistake away from a
  const max=a.length>7?2:a.length>3?1:0;if(!max||Math.abs(a.length-b.length)>max)return false;
  const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
  return d[a.length][b.length]<=max;
 }
 const tokens=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).map(stem);
 function score(word,list){ // 6 exact, 5 start of a word, 4 misspelt, 2 related word
  if(list.includes(word))return 6;
  if(word.length>1&&list.some(t=>t.startsWith(word)))return 5;
  if(list.some(t=>close(word,t)))return 4;
  for(const g of groups){const s=g.map(stem);if(s.some(x=>x===word||close(word,x))&&s.some(x=>list.includes(x)))return 2}
  return 0;
 }
 function search(){
  let words=tokens(input.value).filter(w=>w.length>1);
  const useful=words.filter(w=>!stop.has(w));if(useful.length)words=useful;
  out.textContent='';found=[];if(!words.length)return;
  const seen=new Set();
  for(const page of document.querySelectorAll('.page')){
   const id=page.dataset.page;if(!names[id])continue;
   if(words.some(w=>w.length>1&&tokens(names[id]).some(t=>t.startsWith(w))))found.push({id,el:page.querySelector('h1,h2')||page,hits:words.length,title:names[id],snippet:'Open this page',rank:-999});
   for(const el of page.querySelectorAll('h1,h2,h3,p,li,figcaption,.svc>div,.card,.branch,.tileb')){
    if(el.closest('form,.crumbs'))continue;
    const text=clean(el.matches('.branch,.card,.svc>div,figcaption')?[...el.children].map(x=>x.textContent).join(' · ')||el.textContent:el.textContent);
    if(!text)continue;
    const key=id+text.slice(0,60);if(seen.has(key))continue;seen.add(key);
    const own=tokens(text),where=tokens(names[id]),heading=/^H[1-3]$/.test(el.tagName);
    let total=0,hits=0;
    for(const w of words){const n=Math.max(score(w,own),score(w,where)*.5);if(n){hits++;total+=n}}
    if(!hits)continue;
    const title=el.querySelector('h3,dt,b,strong')?.textContent||(heading?text:'');
    const low=text.toLowerCase(),at=Math.max(0,low.indexOf(words[0])-30);
    const rank=-(hits*20+total+(heading?3:0))+(id==='home'?4:id==='legal'?8:0);
    found.push({id,el:el.closest('.srow')||el,hits,title:clean(title)||names[id],snippet:(at?'…':'')+text.slice(at,at+90)+(text.length>at+90?'…':''),rank});
   }
  }
  const best=Math.max(0,...found.map(r=>r.hits));found=found.filter(r=>r.hits===best);
  found.sort((a,b)=>a.rank-b.rank);
  const once=new Set();found=found.filter(r=>!once.has(r.title)&&once.add(r.title));
  if(!found.length){out.textContent='Nothing found. Try another word, such as roofing, paint or Calabar.';return}
  found.slice(0,6).forEach(r=>{
   const a=document.createElement('a');a.href='#'+r.id;
   const b=document.createElement('b');b.textContent=r.title;
   const s=document.createElement('span');s.textContent=names[r.id]+' · '+r.snippet;
   a.append(b,s);a.onclick=()=>setTimeout(()=>{r.el.scrollIntoView({block:'center'});r.el.classList.add('hit');setTimeout(()=>r.el.classList.remove('hit'),2500)},120);
   out.append(a);
  });
 }
 input.addEventListener('input',search);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();out.querySelector('a')?.click()}});
})();
