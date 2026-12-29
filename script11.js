// Project photos: each company's gallery, plus the latest three on the home page.
(()=>{
 const list=window.PROJECTS||[];
 const make=p=>{
  const card=document.createElement('article');card.className='card';
  const pic=document.createElement('div');pic.className='pic';
  const img=document.createElement('img');img.src=p.image;img.alt=p.title;img.loading='lazy';img.dataset.photoTry='1';pic.append(img);
  const body=document.createElement('div');body.className='body';
  const title=document.createElement('h3');title.textContent=p.title;
  const desc=document.createElement('p');desc.textContent=p.description;
  const link=document.createElement('a');link.className='btn line';link.href='#contact';link.textContent='Enquire about this';
  body.append(title,desc,link);card.append(pic,body);return card;
 };
 document.querySelectorAll('.gallery').forEach(g=>list.filter(p=>(p.company||'mart')===g.dataset.company).forEach(p=>g.append(make(p))));
 const latest=document.querySelector('#latest');
 if(latest&&list.length){latest.hidden=false;document.querySelector('#latest-grid').append(...list.slice(0,3).map(make))}
})();
