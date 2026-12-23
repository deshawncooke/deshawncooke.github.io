{const D=document,R=D.documentElement;R.classList.add('js');
const bar=D.getElementById('nav'),m=D.getElementById('menu'),H=D.querySelector('header'),M=D.querySelector('.mast');
const menu=o=>{bar.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
const st=()=>H.classList.toggle('stuck',scrollY>(innerWidth>940?M.offsetHeight:4)),mh=new ResizeObserver(()=>{H.style.setProperty('--mh',M.offsetHeight+'px');st()});mh.observe(M);addEventListener('scroll',st,{passive:true});
m.addEventListener('click',()=>menu(!bar.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);m.focus()}});
const b=D.getElementById('copy');b?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('dcook040@fiu.edu');b.textContent='Copied'}catch{b.textContent='Select the address above to copy'}setTimeout(()=>b.textContent='Copy Email Address',2500)})
if(D.getElementById('track')){const tr=document.getElementById('track'),qc=document.getElementById('qc'),qn=tr.children.length,calm=matchMedia('(prefers-reduced-motion:reduce)');
let qi=0;const go=i=>{const wrap=i<0||i>=qn;qi=(i+qn)%qn;tr.scrollTo({left:qi*tr.clientWidth,behavior:wrap||calm.matches?'instant':'smooth'});qc.textContent=(qi+1)+' of '+qn};
document.getElementById('qp').addEventListener('click',()=>go(qi-1));document.getElementById('qn').addEventListener('click',()=>go(qi+1));
tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(qi+(e.key==='ArrowRight'?1:-1))}});
let qt;tr.addEventListener('scroll',()=>{clearTimeout(qt);qt=setTimeout(()=>{if(tr.clientWidth){qi=Math.round(tr.scrollLeft/tr.clientWidth);const x=(qi+1)+' of '+qn;if(qc.textContent!==x)qc.textContent=x}},140)},{passive:true});
const qr=new ResizeObserver(()=>{if(tr.clientWidth)tr.scrollTo({left:qi*tr.clientWidth,behavior:'instant'})});qr.observe(tr);}}
