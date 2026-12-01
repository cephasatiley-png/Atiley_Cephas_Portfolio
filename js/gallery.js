/* Public gallery: every visitor sees what the admin uploaded. Read-only. */
(()=>{
const C=window.SITE_CONFIG||{},CATS={net:'Networking',hw:'Hardware',ux:'UI/UX Design'};
const $=s=>document.querySelector(s);
let items=[],cat='all',view=[],cur=-1,lastF=null;
const configured=C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&!/YOUR-/.test(C.SUPABASE_URL+C.SUPABASE_ANON_KEY);
const pub=p=>C.SUPABASE_URL+'/storage/v1/object/public/'+C.BUCKET+'/'+p.split('/').map(encodeURIComponent).join('/');
const srcOf=it=>it.src||pub(it.file_path);
const thumbOf=it=>it.thumb||(it.thumb_path?pub(it.thumb_path):null);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};

function message(t){const g=$('#gg');g.innerHTML='';const d=el('div','gempty');d.style.gridColumn='1/-1';d.appendChild(el('p','',t));g.appendChild(d)}

function tabs(){const g=$('#gt');g.innerHTML='';
 [['all','All']].concat(Object.entries(CATS)).forEach(([k,l])=>{
  const b=el('button','btn o',l+' ('+(k==='all'?items.length:items.filter(i=>i.category===k).length)+')');
  b.type='button';b.setAttribute('aria-pressed',cat===k);b.onclick=()=>{cat=k;render()};g.appendChild(b)})}

function render(){tabs();view=items.filter(i=>cat==='all'||i.category===cat);const g=$('#gg');g.innerHTML='';
 if(!view.length){message('Nothing here yet. New photos and videos will appear soon.');return}
 view.forEach((it,i)=>{
  const b=el('button','gt');b.type='button';b.setAttribute('aria-label','Open '+it.title);
  if(thumbOf(it)){const m=el('img');m.src=thumbOf(it);m.alt=it.title;m.loading='lazy';b.appendChild(m)}
  else if(it.kind==='video'){const m=el('video');m.src=srcOf(it)+'#t=0.1';m.muted=true;m.preload='metadata';m.playsInline=true;b.appendChild(m)}
  else{const m=el('img');m.src=srcOf(it);m.alt=it.title;m.loading='lazy';b.appendChild(m)}
  if(it.kind==='video')b.appendChild(el('i','','Video'));
  if(it.title)b.appendChild(el('span','',it.title));
  b.onclick=()=>open(i);g.appendChild(b)})}

function open(i){cur=i;lastF=document.activeElement;const it=view[i],m=$('#lm');m.innerHTML='';
 const e=el(it.kind==='video'?'video':'img');e.src=srcOf(it);
 if(it.kind==='video'){e.controls=true;e.autoplay=true;e.playsInline=true}else e.alt=it.title;
 m.appendChild(e);$('#lt').textContent=it.title;$('#ls').textContent=(CATS[it.category]||'')+' · '+(i+1)+' of '+view.length;
 $('#lb').classList.add('on');document.body.style.overflow='hidden';$('#lx').focus()}
function close(){$('#lb').classList.remove('on');$('#lm').innerHTML='';document.body.style.overflow='';if(lastF)lastF.focus()}
const step=d=>open((cur+d+view.length)%view.length);
$('#lx').onclick=close;$('#lp').onclick=()=>step(-1);$('#ln').onclick=()=>step(1);
addEventListener('keydown',e=>{if(!$('#lb').classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1)});
$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')close()});

const fixed=Array.isArray(window.STATIC_GALLERY)?window.STATIC_GALLERY:[];
const merge=rows=>fixed.concat(rows).sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
(async()=>{
 if(!configured){console.warn('Admin uploads are not connected yet. Fill in js/config.js (see SETUP-GUIDE.md).');items=merge([]);render();return}
 items=merge([]);render(); // show the built-in items immediately
 try{
  const r=await fetch(C.SUPABASE_URL+'/rest/v1/gallery_items?select=*&order=created_at.desc',{headers:{apikey:C.SUPABASE_ANON_KEY}});
  if(!r.ok)throw new Error('HTTP '+r.status);
  items=merge(await r.json());
 }catch(e){console.error('Gallery load failed:',e);return} // keep showing the built-in items
 render();
})();
})();
