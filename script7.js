
(()=>{
const ask=document.querySelector('#ask');
const draw=(helmet,vest)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 47l3-12q4-7 14-8 10 1 14 8l3 12" fill="${vest}"/><path d="M15 31l4 16m14-16-4 16M10 39h28" stroke="#e9edcb" stroke-width="3"/><path d="M19 28l5 9 5-9" fill="#eee4d0"/><ellipse cx="24" cy="20" rx="11" ry="12" fill="#b77c55"/><path d="M13 18q0-14 11-15 13 0 12 15z" fill="${helmet}"/><path d="M11 18h27M24 4v10" stroke="#88602f" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="21" r="1.5"/><circle cx="28" cy="21" r="1.5"/><path d="M20 26q4 4 8 0" fill="none" stroke="#66402d" stroke-width="1.5"/><path d="M35 42l7-12m-3-5 1 5 4 1 2-4-3-4" stroke="#d9dfdb" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const styles=[['Safety orange','#f2bb40','#ed782d'],['Lime green','#f2eee1','#86b938'],['Site blue','#488ec6','#ef812d']];
let i=0;function set(){ask.innerHTML=draw(styles[i][1],styles[i][2])}set();
const sel=document.createElement('select');sel.className='engineer-choice';sel.setAttribute('aria-label','Engineer outfit');styles.forEach((v,j)=>sel.add(new Option(v[0],j)));sel.onchange=()=>{i=Number(sel.value);set()};document.querySelector('#chat .chat-h').append(sel);

const images={paint:'photos/splash.jpg',rain:'photos/started.jpg',tiles:'photos/bungalow.jpg'};
function photos(){document.querySelectorAll('.card img,.tile img').forEach(el=>{if(el.dataset.photoTry)return;const name=el.alt.toLowerCase();const key=name.includes('paint')?'paint':name.includes('rainwater')?'rain':name.includes('stone-coated')?'tiles':null;if(!key)return;el.dataset.photoTry='1';const fallback=el.src;el.onerror=()=>{el.onerror=null;el.src=fallback};el.src=images[key]})}
new MutationObserver(photos).observe(document.querySelector('main'),{childList:true,subtree:true});photos();
})();
