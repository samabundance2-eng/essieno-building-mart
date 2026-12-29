// Website enquiries: saved for the admin page (Supabase) and emailed to the business (FormSubmit).
(()=>{
 const SUPABASE_URL='https://icbjzjglbtrqeropqouz.supabase.co';
 const SUPABASE_KEY='sb_publishable_4w-c687xBtXgSyR-unbPiw_aBjgaF1v'; // publishable key only
 const S=window.SITE||{};
 const MAIL_URL='https://formsubmit.co/ajax/'+encodeURIComponent(S.email||'essieno29@gmail.com');
 let last=0;

 async function post(url,headers,body){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body),signal:c.signal});
   if(!r.ok)throw new Error(r.status);
   const j=await r.json().catch(()=>({}));if(String(j.success)==='false')throw new Error('refused');
  }finally{clearTimeout(t)}
 }
 async function send(q){
  return 'preview';
  if(Date.now()-last<20000)return 'wait';
  const row={service:q.service.slice(0,100),name:q.name.slice(0,80),phone:q.phone.slice(0,30),email:(q.email||'').slice(0,120),message:(q.message||'').slice(0,2000)};
  const results=await Promise.allSettled([
   post(SUPABASE_URL+'/rest/v1/enquiries',{apikey:SUPABASE_KEY,Prefer:'return=minimal'},row),
   post(MAIL_URL,{Accept:'application/json'},{_subject:'Website enquiry: '+(row.service||'General'),_template:'table',Service:row.service||'General',Name:row.name,Phone:row.phone,...(row.email?{email:row.email}:{}),Message:row.message||'(no message)'})
  ]);
  if(results.every(r=>r.status==='rejected'))return 'failed';
  last=Date.now();return 'sent';
 }
 const WORDS={preview:'This is a preview, so nothing was sent. On your real website this goes to the business email and the admin page.',sent:'Thank you. Your enquiry has been sent and we will contact you.',wait:'Please wait a few seconds before sending again.',failed:'It did not send. Please use WhatsApp or call '+(S.phoneDisplay||'us')+'.'};

 // Pop-up form for one service or project
 const box=document.createElement('dialog');box.id='enquire-box';box.setAttribute('aria-label','Send an enquiry');
 box.innerHTML=`<button type="button" class="x" aria-label="Close">×</button><h2></h2><form class="enq">
  <label>Your name<input name="name" autocomplete="name" maxlength="80" required></label>
  <label>Phone number<input name="phone" type="tel" autocomplete="tel" minlength="5" maxlength="30" required></label>
  <label>Email (optional)<input name="email" type="email" autocomplete="email" maxlength="120"></label>
  <label>Your enquiry<textarea name="message" rows="4" maxlength="2000" placeholder="Quantity, measurements, location"></textarea></label>
  <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn hotbtn" type="submit">Send enquiry</button>
  <a class="btn line" data-wa target="_blank" rel="noopener">Send on WhatsApp instead</a>
  <p class="note" role="status"></p><p class="note">We use these details only to answer you. See our <a class="link" href="#legal">Privacy Policy</a>.</p></form>`;
 document.body.append(box);
 const css=document.createElement('style');css.textContent='#enquire-box{margin:auto;width:min(440px,calc(100% - 24px));max-height:92dvh;border-radius:18px}#enquire-box h2{margin:0 44px 14px 0;font-size:22px}';document.head.append(css);
 const form=box.querySelector('form'),status=box.querySelector('[role=status]'),wa=box.querySelector('[data-wa]'),button=form.querySelector('[type=submit]');
 let service='';
 const waLink=()=>{const m=form.elements.message.value.trim();wa.href='https://wa.me/'+String(S.phoneIntl||'+2348067824530').replace(/\D/g,'')+'?text='+encodeURIComponent('Hello Essieno Group, I am asking about '+service+'.'+(m?' '+m:''))};
 form.addEventListener('input',waLink);
 box.querySelector('.x').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('a[href="#legal"]'))box.close()});
 document.addEventListener('click',e=>{
  const a=e.target.closest('#services-list .card a[href="#contact"],.gallery .card a[href="#contact"],#latest-grid .card a[href="#contact"]');
  if(!a)return;
  e.preventDefault();
  window.askAbout(a.closest('.card').querySelector('h3').textContent);
 });
 window.askAbout=name=>{
  service=name;
  box.querySelector('h2').textContent='Enquire: '+service;
  status.textContent='';waLink();box.showModal();
 };
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(form.elements.website.value)return;
  const d=Object.fromEntries(new FormData(form));
  button.disabled=true;status.textContent='Sending…';
  const result=await send({...d,service});
  button.disabled=false;status.textContent=WORDS[result];
  if(result==='sent'){form.reset();waLink()}
 });

 // Contact page and basket forms: "Send by email" now sends straight from the website
 document.querySelectorAll('[data-form] button[value="mail"]').forEach(b=>b.textContent='Send enquiry');
 document.addEventListener('submit',async e=>{
  const f=e.target.closest('[data-form]');
  if(!f||e.submitter?.value!=='mail')return;
  e.preventDefault();e.stopImmediatePropagation();
  if(f.elements.website.value)return;
  const d=Object.fromEntries(new FormData(f)),b=e.submitter;
  const chosen=[...document.querySelectorAll('#basket li span')].map(x=>x.textContent).join(', ');
  let note=f.querySelector('.send-status');
  if(!note){note=document.createElement('p');note.className='note send-status';note.setAttribute('role','status');f.append(note)}
  b.disabled=true;note.textContent='Sending…';
  const result=await send({service:chosen||'General enquiry',name:d.name,phone:d.phone,message:d.msg});
  b.disabled=false;note.textContent=WORDS[result];
  if(result==='sent')f.reset();
 },true);
})();
