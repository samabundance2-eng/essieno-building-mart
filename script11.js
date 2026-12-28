
(()=>{
 const gallery=document.querySelector('#project-gallery');
 if(!gallery)return;
 for(const p of window.PROJECTS||[]){
  const card=document.createElement('article');card.className='card';
  const pic=document.createElement('div');pic.className='pic';
  const img=document.createElement('img');img.src=p.image;img.alt=p.title;img.loading='lazy';img.dataset.photoTry='1';pic.append(img);
  const body=document.createElement('div');body.className='body';
  const title=document.createElement('h3');title.textContent=p.title;
  const desc=document.createElement('p');desc.textContent=p.description;
  const link=document.createElement('a');link.className='btn line';link.href='#contact';link.textContent='Enquire about this';
  body.append(title,desc,link);card.append(pic,body);gallery.append(card);
 }
})();
