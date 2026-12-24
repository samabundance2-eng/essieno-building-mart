
(()=>{
 const about=document.querySelector('[data-page="about"] h2'),logo=document.querySelector('header .brand img');
 if(about&&logo){const img=logo.cloneNode();img.className='about-logo';img.alt='Essieno logo';about.prepend(img)}
})();
