(()=>{
 const info={
  'roofing-sheets':{intro:'Roofing sheets are panels used to cover a roof and channel rainwater away. Metal sheets are often formed into corrugated or ribbed profiles for stiffness.',points:['Common material choices include coated steel and aluminium. Ask which options are currently available.','Consider the roof dimensions, sheet profile, finish, colour and exposure when choosing.','A qualified installer can confirm the supporting structure, fixings, overlaps and drainage needs.'],ask:'Share your roof dimensions and preferred finish when requesting a quote.'},
  tiles:{intro:'Stone-coated roof tiles are profiled metal roofing pieces with a protective, textured surface.',points:['Choose a profile and colour that suit the building.','Confirm roof measurements, matching accessories and installation requirements with the team.']},
  paint:{intro:'Paints and decorative finishes add colour and help protect suitable interior or exterior surfaces.',points:['The right paint depends on the surface and whether it is indoors or outdoors.','Check the manufacturer’s coverage and preparation instructions before estimating quantities.']},
  rain:{intro:'Rainwater collectors and gutters receive water from the roof and direct it toward downpipes or collection points.',points:['The roof edge length and drainage layout help determine the components needed.','Ask about matching gutters, bends, outlets and downpipes.']},
  decor:{intro:'Decorative finishes help coordinate the colours and surfaces of a room.',points:['Consider the room’s lighting, existing finishes and the surfaces you want to decorate.']},
  increte:{intro:'This is a decorative concrete finish that can be coloured and patterned.',points:['It can be considered for suitable outdoor surfaces such as walkways and compounds.','Discuss the surface condition, pattern and finish with a qualified installer.']},
  ridge:{intro:'Ridge accessories finish the upper junctions of a pitched roof.',points:['Confirm compatibility with the roofing profile and colour.']},
  gutter:{intro:'Gutter fittings connect sections of a rainwater drainage system.',points:['Check the gutter profile and outlet positions before ordering.']},
  primer:{intro:'Primers prepare suitable surfaces for a finishing coat of paint.',points:['Choose a primer compatible with the surface and topcoat.']}
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-view]');if(!b)return;
  const id=b.dataset.view;
  setTimeout(()=>{
   const dialog=document.querySelector('#detail'),d=info[id];if(!d||!dialog.open)return;
   const section=document.createElement('section');section.className='material-guide';
   const intro=document.createElement('p');intro.textContent=d.intro;section.append(intro);
   const h=document.createElement('h3');h.textContent='What to consider';section.append(h);
   const ul=document.createElement('ul');d.points.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li)});section.append(ul);
   if(d.ask){const p=document.createElement('p');p.textContent=d.ask;section.append(p)}
   dialog.querySelector('[data-add]')?.before(section);
  },0);
 },true);
 const list=document.querySelector('#services-list');if(!list)return;
 const services=[
  ['Roofing enquiries','Discuss roofing sheets, stone-coated tiles and suitable accessories.','projects/roofing-sheets.jpg'],
  ['Paint and finish guidance','Ask about paint and décor options for your surfaces.','projects/painting.jpg'],
  ['Rainwater drainage enquiries','Discuss gutters, outlets and collection components.','projects/gutters.jpg'],
  ['Quotation requests','Share your materials list and measurements with our team.','projects/materials.jpg']
 ];
 list.replaceChildren();
 for(const [title,desc,photo] of services){
  const card=document.createElement('article');card.className='card';
  const img=document.createElement('img');img.src=photo;img.alt=title;img.style='width:100%;height:200px;object-fit:cover';
  const body=document.createElement('div');body.className='body';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=desc;
  const a=document.createElement('a');a.href='#contact';a.className='btn line';a.textContent='Contact us';body.append(h,p,a);card.append(img,body);list.append(card);
 }
 list.className='grid';
})();
