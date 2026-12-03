const IG="https://www.instagram.com/kingdelims?knvt=MWh6Y252NHY5aWt6ag%3D%3D&utm_source=qr";/* add your Instagram profile URL here, e.g. https://www.instagram.com/yourhandle */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#y').textContent=new Date().getFullYear();
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const R=document.documentElement;try{const s=localStorage.getItem('theme');if(s)R.dataset.theme=s}catch(e){}
$('#tt').onclick=()=>{const n=R.dataset.theme==='light'?'dark':'light';R.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
const tg=$('.tg'),menu=$('#menu');
tg.onclick=()=>{const o=menu.classList.toggle('open');tg.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');tg.setAttribute('aria-expanded','false')});
$$('.ig').forEach(a=>a.onclick=e=>{if(IG){a.href=IG;a.target='_blank';a.rel='noopener'}else{e.preventDefault();toast('The Instagram link is coming soon. Please use WhatsApp or email for now.')}});
$$('.cp').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.c);toast('Copied: '+b.dataset.c)}catch(e){toast(b.dataset.c)}});
$('#up').onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
const pb=$('#pb'),up=$('#up');
function sc(){const h=R.scrollHeight-innerHeight;pb.style.transform='scaleX('+(h>0?scrollY/h:0)+')';up.classList.toggle('on',scrollY>600)}
addEventListener('scroll',sc,{passive:true});sc();
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
 $$('main .wrap').forEach(el=>{if(!el.closest('.hero')){el.classList.add('rv');io.observe(el)}});
 const links=$$('#menu a[href^="#"]'),so=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){links.forEach(l=>l.toggleAttribute('aria-current',l.getAttribute('href')==='#'+x.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
 $$('main section[id]').forEach(s=>so.observe(s));
}
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
const roles=['Web Developer','Graphic Designer','Video Editor','IT Technician','Networking and System Administrator'],ty=$('#ty');
if(!rm){let i=0,j=roles[0].length,d=0;(function tick(){const w=roles[i];ty.textContent=w.slice(0,j);let s=d?35:75;if(!d&&j===w.length){d=1;s=1700}else if(d&&j===0){d=0;i=(i+1)%roles.length;s=300}else j+=d?-1:1;setTimeout(tick,s)})()}
const fr=$('.frame');
if(!rm&&matchMedia('(pointer:fine)').matches){
 addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;if(fr&&scrollY<innerHeight)fr.style.transform='perspective(900px) rotateY('+x*12+'deg) rotateX('+-y*12+'deg)'},{passive:true});
 const g=document.createElement('div');g.id='cg';g.setAttribute('aria-hidden','true');document.body.appendChild(g);
 addEventListener('pointermove',e=>{g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});
}
$$('.dl').forEach(b=>b.onclick=()=>{const a=document.createElement('a');a.href='assets/Atiley_Cephas_CV.pdf';a.download='Atiley_Cephas_CV.pdf';document.body.appendChild(a);a.click();a.remove();toast('CV downloaded')});
$('#f').onsubmit=e=>{e.preventDefault();const f=e.target,v=n=>f[n].value.trim();
 if(!v('n')||!v('s')||!v('m')||!/^\S+@\S+\.\S+$/.test(v('e'))){$('#fm').textContent='Please complete every field with a valid email address.';return}
 location.href='mailto:cephasatiley@gmail.com?subject='+encodeURIComponent(v('s'))+'&body='+encodeURIComponent(v('m')+'\n\nFrom: '+v('n')+' ('+v('e')+')')};
