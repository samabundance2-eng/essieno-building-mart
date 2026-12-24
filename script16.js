
(()=>{
 function legacy(){if(location.hash==='#products')location.replace('#services')}
 addEventListener('hashchange',legacy);legacy();
 const list=document.querySelector('#services-list');if(!list)return;
 const items=[
  ['Roofing sheets','Metal roof coverings, profiles and finish guidance.','projects/roofing-sheets.jpg','roofing-sheets'],
  ['Stone-coated roofing','Textured roof tiles and matching accessories.','projects/roof-tiles.jpg','tiles'],
  ['Paints and décor','Interior and exterior colour and finish enquiries.','projects/painting.jpg','paint'],
  ['Rainwater collectors','Gutters, outlets and rainwater drainage enquiries.','projects/gutters.jpg','rain'],
  ['Decorative flooring','Patterned concrete finishes for suitable surfaces.','projects/flooring.jpg','increte']
 ];
 list.replaceChildren();list.className='grid';
 for(const [title,desc,photo,id] of items){
  const c=document.createElement('article');c.className='card';
  const img=document.createElement('img');img.src=photo;img.alt=title;img.loading='lazy';img.style='width:100%;height:200px;object-fit:cover';
  const b=document.createElement('div');b.className='body';
  const h=document.createElement('h3');h.textContent=title;
  const p=document.createElement('p');p.textContent=desc;
  const row=document.createElement('div');row.className='row';
  const more=document.createElement('button');more.className='btn line';more.dataset.view=id;more.textContent='Learn more';
  const contact=document.createElement('a');contact.className='btn hotbtn';contact.href='#contact';contact.textContent='Enquire';
  row.append(more,contact);b.append(h,p,row);c.append(img,b);list.append(c);
 }
})();
