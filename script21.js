(()=>{
const wap=document.querySelector('#wap'),wao=document.querySelector('#wao'),wab=document.querySelector('#wab');
if(!wap||!wao)return;
const phone=window.SITE.phoneIntl.replace(/\D/g,''),hello='Hello Essieno Building Mart, ';
const form=document.createElement('form');form.id='wa-form';
form.innerHTML='<textarea id="wa-text" aria-label="Your WhatsApp message" placeholder="Type your message here" rows="3" maxlength="1000"></textarea><a id="wa-send" class="btn" target="_blank" rel="noopener">Send on WhatsApp</a>';
wap.append(form);
const text=form.querySelector('#wa-text'),send=form.querySelector('#wa-send');
const update=()=>{const m=text.value.trim();send.href='https://wa.me/'+phone+'?text='+encodeURIComponent(m?(/^(hello|hi|good)\b/i.test(m)?m:hello+m):hello+'I would like to make an enquiry.')};
text.addEventListener('input',update);update();form.addEventListener('submit',e=>e.preventDefault());
wap.querySelector('p').textContent='Type your message, or pick a topic first.';
const names=[...wao.children].map(a=>a.textContent);wao.replaceChildren(...names.map(n=>{const b=document.createElement('button');b.type='button';b.textContent=n;return b}));
wao.onclick=e=>{const b=e.target.closest('button');if(!b)return;text.value=b.textContent==='Something else'?'':'I need help with '+b.textContent+'. ';update();text.focus()};
const open=o=>{wap.hidden=!o;wab.setAttribute('aria-expanded',o);if(o){document.querySelector('#chat').hidden=true;document.querySelector('#ask').setAttribute('aria-expanded',false)}};
const x=document.createElement('button');x.id='wap-x';x.type='button';x.setAttribute('aria-label','Close WhatsApp box');x.textContent='\u00d7';x.onclick=()=>open(false);wap.querySelector('.chat-h').append(x);
document.querySelectorAll('[data-walink]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open(true);text.focus()}));
})();