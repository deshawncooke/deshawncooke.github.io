{const D=document,R=D.documentElement;R.classList.add('js');
const bar=D.getElementById('nav'),m=D.getElementById('menu'),H=D.querySelector('header'),M=D.querySelector('.mast');
const menu=o=>{bar.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
const st=()=>H.classList.toggle('stuck',scrollY>(innerWidth>940?M.offsetHeight:4)),mh=new ResizeObserver(()=>{H.style.setProperty('--mh',M.offsetHeight+'px');st()});mh.observe(M);addEventListener('scroll',st,{passive:true});
m.addEventListener('click',()=>menu(!bar.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);m.focus()}});
const b=D.getElementById('copy');b?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('dcook040@fiu.edu');b.textContent='Copied'}catch{b.textContent='Select the address above to copy'}setTimeout(()=>b.textContent='Copy Email Address',2500)})}
