
(()=>{
 const b=document.querySelector('#site-back');
 const current=()=>location.hash.slice(1)||'home';
 const stack=[current()];
 function sync(){const id=current();if(id===stack[stack.length-2])stack.pop();else if(id!==stack[stack.length-1])stack.push(id);b.hidden=id==='home'}
 b.hidden=current()==='home';
 addEventListener('hashchange',sync);
 b.onclick=()=>{if(stack.length>1)history.back();else location.hash='home'};
})();
