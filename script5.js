(()=>{
const BASE=window.SITE;let over=null;try{const o=JSON.parse(localStorage.getItem('ebm-admin'));if(o&&o.updated===BASE.updated)over=o}catch{}
const C={...BASE,...over},$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const P=C.products.filter(p=>p.show!==false),IMG=window.IMAGES||{};
const img=p=>p.image||IMG[p.id]||`assets/${p.id}.webp`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
let basket=[];try{basket=JSON.parse(localStorage.getItem('ebm')||'[]').filter(i=>P.some(p=>p.id===i))}catch{}
const toast=m=>{const t=$('#toast');(($$('dialog[open]')[0])||document.body).append(t);t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),4200)};

const pic=p=>`<div class="pic"><img src="${img(p)}" alt="${esc(p.name)}" loading="lazy"></div>`;
const card=p=>`<article class="card">${pic(p)}<div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.short)}</p><div class="row"><button class="btn line" data-view="${p.id}">Learn more</button><button class="btn hotbtn" data-add="${p.id}">Request Information</button></div></div></article>`;
$('#services-list').innerHTML=P.map(p=>`<button class="tile" data-view="${p.id}">${pic(p)}<b>${esc(p.name)}</b></button>`).join('');
function catalogue(){$('#catalogue').innerHTML=P.map(card).join('');sync()}
const waURL=t=>`https://wa.me/${C.phoneIntl.replace(/\D/g,'')}?text=${encodeURIComponent(t)}`;
$$('[data-walink]').forEach(a=>{a.href=waURL('Hello Essieno Building Mart, I would like to make an enquiry.');a.target='_blank';a.rel='noopener'});
$$('[data-tel]').forEach(a=>{a.href='tel:'+C.phoneIntl;a.textContent=C.phoneDisplay});
$$('[data-mail]').forEach(a=>{a.href='mailto:'+C.email;a.textContent=C.email});
$$('[data-address]').forEach(a=>a.textContent=C.address);
if(C.hours)$('#hours').textContent='Opening hours: '+C.hours;

$$('[data-form]').forEach(f=>f.insertAdjacentHTML('beforeend',`<label>Your name<input name="name" autocomplete="name" required></label><label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label><label>Your enquiry<textarea name="msg" rows="4" placeholder="Items, quantities, measurements, location"></textarea></label><button class="btn hotbtn" name="via" value="wa">Send on WhatsApp</button><div class="row"><button class="btn line" name="via" value="mail">${C.formEndpoint?'Send enquiry':'Send by email'}</button><button class="btn line" name="via" value="copy">Copy message</button></div><input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="note">WhatsApp and email open on your device. Press send there to deliver your enquiry. See our <a class="link" href="#legal">Privacy Policy &amp; Terms and Conditions</a>.</p>`));
const message=d=>{const names=basket.map(i=>'- '+P.find(p=>p.id===i).name);return ['Hello Essieno Building Mart,',names.length?'I am interested in:\n'+names.join('\n'):'',d.msg||'',d.name?`Name: ${d.name}`:'',d.phone?`Phone: ${d.phone}`:''].filter(Boolean).join('\n\n')};
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{return false}};
async function send(via,d){const m=message(d);
  if(via==='wa'){if(C.whatsappEnabled){const l=document.createElement('a');l.href=waURL(m);l.target='_blank';l.rel='noopener';document.body.append(l);l.click();l.remove();return}return toast(`Please call ${C.phoneDisplay}.`)}
  if(via==='copy')return toast(await copy(m)?'Message copied.':'Copying is blocked in this browser.');
  if(C.formEndpoint){try{const r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,message:m})});if(!r.ok)throw 0;return toast('Enquiry sent. Thank you.')}catch{return toast(`That didn't send. Please call ${C.phoneDisplay}.`)}}
  location.href=`mailto:${C.email}?subject=${encodeURIComponent('Quotation enquiry')}&body=${encodeURIComponent(m)}`}
$$('[data-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(f.website.value)return;$('#drawer').contains(e.submitter)&&e.submitter.value!=='copy'&&$('#drawer').close();send(e.submitter?.value||'mail',Object.fromEntries(new FormData(f)))}));

function sync(){$$('.count').forEach(c=>{c.textContent=basket.length;c.hidden=!basket.length});$('#fab').hidden=!basket.length;
  $('#basket').innerHTML=basket.length?basket.map(i=>`<li><span>${esc(P.find(p=>p.id===i).name)}</span><button data-remove="${i}">Remove</button></li>`).join(''):'<li>No products selected yet. You can still send a general enquiry.</li>';
  $$('.card [data-add]').forEach(b=>{const on=basket.includes(b.dataset.add);b.textContent=on?'Added ✓':'Request Information';b.classList.toggle('added',on)});
  try{localStorage.setItem('ebm',JSON.stringify(basket))}catch{}}

document.addEventListener('click',e=>{const t=e.target.closest('a,button');if(!t)return;const d=t.dataset;
  if('add'in d){if(!basket.includes(d.add))basket.push(d.add);sync();$('#detail').close();toast(`Added to your enquiry (${basket.length}).`)}
  else if('remove'in d){basket=basket.filter(i=>i!==d.remove);sync()}
  else if('view'in d){const p=P.find(x=>x.id===d.view),m=$('#detail');m.innerHTML=`<button class="x" data-close aria-label="Close">×</button>${pic(p)}<h2>${esc(p.name)}</h2><p>${esc(p.long)}</p><button class="btn hotbtn" data-add="${p.id}">Add to enquiry</button>`;m.showModal()}
  else if('open'in d){$('#drawer').showModal()}
  else if('close'in d)t.closest('dialog').close();
  else if('themeSet'in d)setTheme(d.themeSet)});
$$('dialog').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.close()}));

const dark=matchMedia('(prefers-color-scheme: dark)');
let theme='system';try{theme=localStorage.getItem('ebm-theme')||'system'}catch{}
function setTheme(t){theme=t;const r=document.documentElement;t==='system'?delete r.dataset.theme:r.dataset.theme=t;try{localStorage.setItem('ebm-theme',t)}catch{}
  $$('[data-theme-set]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.themeSet===t));
  $('meta[name=theme-color]').content=(t==='dark'||(t==='system'&&dark.matches))?'#1c1410':'#f6efe5'}
dark.addEventListener('change',()=>setTheme(theme));setTheme(theme);
function route(){const id=location.hash.slice(1)||'home',page=$(`[data-page="${id}"]`);if(!page)return;
  $$('.page').forEach(p=>p.classList.toggle('on',p===page));$$('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+id));scrollTo({top:0,behavior:'instant'});
  }
addEventListener('hashchange',route);catalogue();route();
addEventListener('scroll',()=>$('header').classList.toggle('small',scrollY>30),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:.1});$$('.reveal').forEach(x=>io.observe(x));

// Chat assistant: uses the AI endpoint when configured, otherwise the built-in answers.
const log=$('#log'),history=[];let busy=false;
const say=(who,text,wa)=>{const d=document.createElement('div');d.className='msg '+who;d.textContent=text;if(wa){const a=document.createElement('a');a.href=waURL(wa);a.target='_blank';a.rel='noopener';a.textContent='Continue on WhatsApp →';d.append(a)}log.append(d);log.scrollTop=log.scrollHeight;return d};
const has=(q,w)=>new RegExp('\\b('+w+')','i').test(q);
const topic={tiles:'roof|stone|tile',paint:'paint|colou?r|emulsion|screed',rain:'gutter|rain|drain|collector|leak',decor:'decor|interior|living|parlou?r',increte:'increte|concrete|floor|compound|walkway|drive'};
function local(q){
  const dim=q.match(/(\d+(?:\.\d+)?)\s*(?:m|metres?|meters?)?\s*(?:x|×|by)\s*(\d+(?:\.\d+)?)/i);
  if(dim){const feet=has(q,'ft|feet|foot'),f=feet?.3048:1,area=dim[1]*f*dim[2]*f,u=feet?'ft':'m';
    if(has(q,topic.paint))return {t:`A ${dim[1]} × ${dim[2]} ${u} surface is about ${area.toFixed(1)} m². As a rough guide, one litre of paint covers about 10 m² per coat, so two coats need about ${Math.ceil(area*2/10)} litres. Check the tin, and subtract doors and windows. For a whole room, send each wall's size.`,w:true};
    return {t:`${dim[1]} × ${dim[2]} ${u} is about ${area.toFixed(1)} m² on plan.`+(has(q,topic.tiles)?` A pitched roof has more surface than that, often roughly ${Math.round(area*1.15)} to ${Math.round(area*1.4)} m² before overhangs and waste. Our team should confirm from your drawing or a site measurement.`:' Send this to our team for a quotation.'),w:true}}
  if(has(q,'price|cost|how much|quot|budget|amount'))return {t:'Prices depend on the item, quantity and current stock, so our team confirms them. Tell us what you need and the measurements.',w:true};
  if(has(q,'where|locat|address|direction|visit|find you|shop|store'))return {t:`Our head office is at ${C.address}. We also have a warehouse at 53 Abati George, Surulere, Lagos, an office at 4 Ndon Edet Street, Calabar, and outlets in Eket and Ikot Ekpene.`};
  if(has(q,'whatsapp|phone|number|call|contact|email|reach'))return {t:`Call or WhatsApp ${C.phoneDisplay}, or email ${C.email}.`,w:true};
  if(has(q,'hour|open|clos|time|sunday|saturday'))return {t:C.hours?`We are open ${C.hours}.`:`I don't have our opening hours yet. Please call ${C.phoneDisplay} before you travel.`,w:true};
  if(has(q,'deliver|transport|ship|install|fix|warrant|guarant'))return {t:"I don't have confirmed details on that. Our team can tell you directly.",w:true};
  const hits=P.filter(p=>topic[p.id]&&has(q,topic[p.id]));
  if(hits.length)return {t:hits.map(p=>`${p.name}: ${p.long}`).join('\n\n'),w:true};
  if(has(q,'product|sell|service|offer|material|have|stock'))return {t:'We offer '+P.map(p=>p.name).join(', ')+'.'};
  if(has(q,'thank'))return {t:'You are welcome.'};
  if(has(q,'hi|hello|hey|good (morning|afternoon|evening)'))return {t:'Hello. Ask me about roofing, paints, gutters, floors, or where to find us.'};
  return {t:"I can't answer that one. Our team can.",w:true}}
const sampleReady=window.claude&&window.claude.use?window.claude.use('sample').catch(()=>null):Promise.resolve(null);
const brief=()=>`You are Ask Essieno, the assistant on the website of Essieno Building Mart (Engineering and Consulting Ltd), a building materials supplier at ${C.address}. Phone and WhatsApp: ${C.phoneDisplay}. Email: ${C.email}.
Essieno Building Mart is part of Essieno Group, which also has Essieno Properties and Investment Limited (since 2011: real estate investment, land, property management) and Essieno Engineering and Consulting Limited (since 2015: building and civil engineering, project management, consultancy, finishing). Founder: Prince John Asuquo Essien. Locations: head office 90 Obio Imo Street, Uyo; Lagos warehouse, 53 Abati George, Surulere; Calabar office, 4 Ndon Edet Street; outlets in Eket and Ikot Ekpene.
The Mart also distributes Starberry, Splash and Dulux paints.
Range: ${P.map(p=>p.name+' ('+p.long+')').join('; ')}.
Help like an experienced, friendly building-materials adviser. Explain options, compare materials and work out quantity estimates, stating your assumptions and asking for any measurement you need. You do not know prices, stock, brands, opening hours, delivery, installation services or warranties: never invent them, say the team will confirm on WhatsApp or by phone. For structural or safety questions, advise checking with a qualified professional. Reply in the customer's language, in plain text without markdown, usually under 120 words. Gently steer unrelated topics back to building.`;
async function smart(wait){
  const sample=await Promise.race([sampleReady,new Promise(r=>setTimeout(()=>r(null),5000))]);if(!sample)return null;
  let turns=history.slice(-11);while(turns.length&&turns[0].role!=='user')turns=turns.slice(1);
  const res=await sample([{role:'user',content:brief()},{role:'assistant',content:'Understood.'},...turns],{modelTier:'default',cache:false,onText:({text})=>{wait.textContent=text;log.scrollTop=log.scrollHeight}});
  return res.text?{t:res.text,w:true}:null}
async function ask(q){q=q.trim();if(!q||busy)return;busy=true;say('me',q);history.push({role:'user',content:q});const wait=say('bot','Thinking…');let out,failed;
  if(C.chatEndpoint){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);const r=await fetch(C.chatEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-10)}),signal:c.signal});clearTimeout(t);const j=await r.json();if(r.ok&&j.reply)out={t:j.reply}}catch{}}
  if(!out)try{out=await smart(wait)}catch(e){failed=true}
  if(!out){out=local(q);if(failed)out={t:'The AI is unavailable right now, so here is a basic answer.\n\n'+out.t,w:out.w}}
  wait.remove();say('bot',out.t,out.w?'Hello Essieno Building Mart, my question: '+q:null);history.push({role:'assistant',content:out.t});busy=false}
const toggle=open=>{$('#chat').hidden=!open;$('#ask').setAttribute('aria-expanded',open);if(open){waOpen(false);if(!log.children.length)say('bot','Hello, I am the Essieno assistant. What are you building?');if(innerWidth>860)$('#chat-i').focus()}};
$('#ask').onclick=()=>{waOpen(false);toggle($('#chat').hidden)};$('#chat-x').onclick=()=>toggle(false);
$('#chat-f').onsubmit=e=>{e.preventDefault();if(busy)return;ask($('#chat-i').value);$('#chat-i').value=''};
$('#chips').innerHTML=['What do you sell?','Where are you?','Which roof suits my house?','Paint for a 4 x 3 m wall'].map(x=>`<button type="button">${x}</button>`).join('');
$('#chips').onclick=e=>e.target.matches('button')&&ask(e.target.textContent);

// WhatsApp quick questions
function waOpen(o){$('#wap').hidden=!o;$('#wab').setAttribute('aria-expanded',o)}
$('#wao').innerHTML=[...P.map(p=>p.name),'Something else'].map(n=>`<a target="_blank" rel="noopener" href="${waURL('Hello Essieno Building Mart, I need help with: '+n)}">${esc(n)}</a>`).join('');
$('#wab').onclick=()=>{if(!C.whatsappEnabled)return toast('Please call '+C.phoneDisplay);toggle(false);waOpen($('#wap').hidden)};
$('#wao').onclick=()=>waOpen(false);
$$('[data-tel-link]').forEach(a=>a.href='tel:'+C.phoneIntl);
$('#rail-t').onclick=()=>{const o=$('#rail').classList.toggle('open');$('#rail-t').setAttribute('aria-expanded',o);$('#rail-t').textContent=o?'«':'»'};
// Projects
if(C.projects?.length){$('#work').hidden=false;$('#projects').innerHTML=C.projects.map(p=>`<div class="tile"><div class="pic"><img src="${esc(p.image)}" alt="${esc(p.title)}"></div><b>${esc(p.title)}</b></div>`).join('')}
// Guided tour
const steps=[['.hero .acts','Start here: view our gallery.'],['.theme','Choose light, dark or your device setting.'],['.mainmenu','Move between pages here.'],['#wab','WhatsApp quick questions.'],['#ask','Ask the assistant about materials or estimates.']];
let step=0,lit;const endTour=()=>{lit?.classList.remove('lit');$('#tour').hidden=true};
function show(){lit?.classList.remove('lit');const[sel,text]=steps[step];lit=$$(sel).find(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed'&&getComputedStyle(e).display!=='none');lit?.classList.add('lit');if(lit&&sel==='.hero .acts')lit.scrollIntoView({block:'center'});else scrollTo(0,0);
  $('#tour-t').textContent=`${step+1}/${steps.length}  ${text}`;$('#tour-n').textContent=step===steps.length-1?'Done':'Next';$('#tour').hidden=false}
$$('[data-tour]').forEach(b=>b.onclick=()=>{location.hash='home';setTimeout(()=>{step=0;show()},80)});
$('#tour-n').onclick=()=>++step<steps.length?show():endTour();$('#tour-x').onclick=endTour;
// Glass cursor (mouse only)
if(matchMedia('(pointer:fine)').matches&&!reduced){const c=$('#cursor');addEventListener('pointermove',e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle('big',!!e.target.closest('a,button'))},{passive:true});document.addEventListener('pointerleave',()=>c.style.opacity=0)}
})();
