(function(){'use strict';
function flashLabel(btn,text){if(!btn.dataset.label){btn.dataset.label=btn.textContent;btn.dataset.aria=btn.getAttribute('aria-label')||'';}clearTimeout(Number(btn.dataset.timer));btn.textContent=text;btn.setAttribute('aria-label',text);btn.dataset.timer=String(setTimeout(()=>{btn.textContent=btn.dataset.label;if(btn.dataset.aria)btn.setAttribute('aria-label',btn.dataset.aria);else btn.removeAttribute('aria-label');},1800));}
const toggle=document.getElementById('menuButton'); const nav=document.getElementById('nav');
 function setNav(open){if(!nav||!toggle)return;nav.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');toggle.textContent=open?'×':'☰';}
 if(toggle)toggle.addEventListener('click',function(){setNav(!nav.classList.contains('is-open'));});
 if(nav)nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setNav(false);});
 document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async function(){
 const code=this.closest('.code-panel').querySelector('code');
 try{if(!navigator.clipboard||!window.isSecureContext)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(code.innerText);flashLabel(this,'Copied');}
 catch(e){const r=document.createRange(),s=window.getSelection();r.selectNodeContents(code);s.removeAllRanges();s.addRange(r);flashLabel(this,'Selected');}
 }));
})();
