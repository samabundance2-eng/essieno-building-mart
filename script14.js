
(()=>{
 document.querySelector('[data-terms]')?.addEventListener('click',()=>setTimeout(()=>{
  const h=[...document.querySelectorAll('[data-page="legal"] h2')].find(x=>/terms and conditions/i.test(x.textContent));
  h?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 },100));
})();
