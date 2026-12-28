/* Written by the admin page. Edit your website there, not here. */
window.CONTENT = /*DATA*/{
 "business": {
  "phoneDisplay": "0806 782 4530",
  "phoneIntl": "+2348067824530",
  "email": "essieno29@gmail.com",
  "hours": ""
 },
 "services": [
  {
   "id": "roofing-sheets",
   "name": "Roofing sheets",
   "short": "Metal roof coverings, profiles and finish guidance.",
   "long": "Enquire about roofing sheets and available options. Share your roof measurements for a quotation.",
   "image": "projects/roofing-sheets.jpg",
   "show": true
  },
  {
   "id": "tiles",
   "name": "Stone-coated roofing",
   "short": "Textured roof tiles and matching accessories.",
   "long": "Stone-coated roof tiles. Tell us your roof size and preferred colour and we will advise what is available.",
   "image": "assets/file14.jpg",
   "show": true
  },
  {
   "id": "paint",
   "name": "Paints and décor",
   "short": "Interior and exterior colour and finish enquiries.",
   "long": "Paint and décor to transform and protect surfaces. Tell us the area and colours you have in mind.",
   "image": "assets/file12.jpg",
   "show": true
  },
  {
   "id": "rain",
   "name": "Rainwater collectors",
   "short": "Gutters, outlets and rainwater drainage enquiries.",
   "long": "Gutters and collectors that carry rain away. Send us your roof edge lengths.",
   "image": "assets/file13.jpg",
   "show": true
  },
  {
   "id": "increte",
   "name": "Decorative flooring",
   "short": "Patterned concrete finishes for suitable surfaces.",
   "long": "A decorative concrete finish for compounds, walkways and drives.",
   "image": "projects/flooring.jpg",
   "show": true
  },
  {
   "name": "Interior Finishes",
   "short": "completed interior finishes",
   "long": "Interior Finishes\nThe finishing stage is what turns a building into a place you're happy to live or work in. Our team takes your space from bare walls and floors to a clean, polished result, with plastering, skimming, painting, floor and wall tiling, ceiling installation and custom joinery such as doors, cabinets and built-in wardrobes.\n\nWe work on new builds and renovations, for both homes and commercial properties. We help you choose materials, colours and styles that suit your taste and budget, then carry out the work with close attention to detail and leave the site clean and ready to use.",
   "image": "uploads/service-1798428290214.jpg",
   "show": true,
   "id": "service-my6prrsr"
  }
 ],
 "projects": [
  {
   "id": "p1",
   "title": "Roofing inspiration",
   "description": "Stone-coated roofing and roof finishes.",
   "image": "projects/roof-tiles.jpg",
   "show": true
  },
  {
   "id": "p2",
   "title": "Interior finishes",
   "description": "Paint colours and interior wall finishes.",
   "image": "projects/painting.jpg",
   "show": true
  },
  {
   "id": "p3",
   "title": "Rainwater collection",
   "description": "Gutters and rainwater drainage.",
   "image": "uploads/project-1798427937124.jpg",
   "show": true
  },
  {
   "id": "p4",
   "title": "Decorative flooring",
   "description": "Patterned outdoor paving and concrete finishes.",
   "image": "projects/flooring.jpg",
   "show": true
  },
  {
   "id": "p5",
   "title": "Building materials",
   "description": "Materials for construction and renovation.",
   "image": "projects/materials.jpg",
   "show": true
  }
 ]
}/*END*/;
(()=>{
 const c=window.CONTENT,S=window.SITE;
 if(S){
  S.updated='content';
  S.products=c.services.filter(s=>s.show!==false).map(s=>({id:s.id,name:s.name,short:s.short,long:s.long||s.short,image:s.image}));
  for(const [k,v] of Object.entries(c.business||{}))if(v)S[k]=v;
 }
 window.PROJECTS=c.projects.filter(p=>p.show!==false);
})();
