
(()=>{const home=document.querySelector('#highlights'),gallery=document.querySelector('#project-gallery');if(home&&gallery&&gallery.children.length){home.replaceChildren(...[...gallery.children].slice(0,3).map(c=>c.cloneNode(true)))}})();
