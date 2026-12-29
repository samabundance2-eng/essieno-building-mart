
(()=>{
 const form=document.querySelector('#chat-f'),input=document.querySelector('#chat-i'),log=document.querySelector('#log');
 if(!form||!input||!log)return;
 const say=(text,who)=>{const d=document.createElement('div');d.className='msg '+who;d.textContent=text;log.append(d);log.scrollTop=log.scrollHeight};
 const destinations=[
  [/\b(home|homepage|home page)\b/i,'home','Home'],
  [/\b(services?|roofing sheets?|roofing|paints?|gutters?|flooring|materials)\b/i,'services','Services'],
  [/\b(gallery|photos?|pictures?|projects?)\b/i,'home','Gallery'],
  [/\b(about|company|who we are)\b/i,'about','About Essieno'],
  [/\b(contact|showroom|directions|map|location|store)\b/i,'contact','Contact and directions']
 ];
 form.addEventListener('submit',e=>{
  const q=input.value.trim();if(!q)return;
  const tour=/\b(show|take|guide|walk|tour)\b.*\b(around|tour|website|site)\b/i.test(q);
  const move=/\b(take me|bring me|go to|open|navigate to|show me|move to|back to)\b/i.test(q);
  const dest=move?destinations.find(([re])=>re.test(q)):null;
  if(!tour&&!dest)return;
  e.preventDefault();e.stopImmediatePropagation();input.value='';say(q,'me');
  if(tour){say('I’ll guide you around the website now.','bot');window.EssienoGuide?.start();return}
  const [,page,label]=dest;say('Taking you to '+label+'.','bot');
  location.hash=page;
  setTimeout(()=>{const el=document.querySelector('[data-page="'+page+'"]');el?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})},100);
  document.querySelector('#chat-x')?.click();
 },true);
})();
