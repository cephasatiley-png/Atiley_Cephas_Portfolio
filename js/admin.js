/* Admin: log in, upload, rename, re-categorise and delete gallery items.
   Security note: the real protection is the database rules in supabase-setup.sql.
   Even if someone edited this file, only the admin account can write or delete. */
(()=>{
const C=window.SITE_CONFIG||{},B=C.BUCKET||'gallery',MAX=(C.MAX_MB||50)*1048576;
const CATS={net:'Networking',hw:'Hardware',ux:'UI/UX Design'};
const $=s=>document.querySelector(s);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)};
let view='',session=null,rows=[],filter='all',uploading=false,recovering=/type=recovery/.test(location.hash);

function show(v){view=v;document.querySelectorAll('[data-v]').forEach(n=>n.hidden=n.dataset.v!==v);
 $('#outBtn').hidden=$('#pwBtn').hidden=v!=='dash'}

const configured=C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&!/YOUR-/.test(C.SUPABASE_URL+C.SUPABASE_ANON_KEY);
if(!configured||!window.supabase){
 if(configured)document.querySelector('[data-v=setup] p').textContent='The login library could not load. Check your internet connection and reload.';
 show('setup');return}
const sb=window.supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY);
$('#maxmb').textContent=C.MAX_MB||50;

const pub=p=>C.SUPABASE_URL+'/storage/v1/object/public/'+B+'/'+p.split('/').map(encodeURIComponent).join('/');
const friendly=e=>{const m=(e&&e.message)||String(e);return /row-level security|not authori[sz]ed|policy/i.test(m)||(e&&String(e.statusCode)==='403')?'Not allowed: this account is not the admin email set in supabase-setup.sql.':m};

/* ---------- auth ---------- */
sb.auth.onAuthStateChange((ev,s)=>{session=s;setTimeout(()=>route(ev),0)}); // setTimeout: avoids SDK deadlock
function route(ev){
 if(!session){show('login');return}
 if(ev==='PASSWORD_RECOVERY'||recovering){recovering=true;$('#resetTitle').textContent='Set a new password';show('reset');return}
 if(view==='dash'||view==='reset')return; // ignore token-refresh events
 show('dash');loadList()}

$('#loginForm').onsubmit=async e=>{e.preventDefault();const m=$('#loginMsg');m.textContent='';
 const em=$('#email').value.trim(),pw=$('#pass').value;if(!em||!pw){m.textContent='Enter your email and password.';return}
 const b=e.submitter;if(b)b.disabled=true;
 const {error}=await sb.auth.signInWithPassword({email:em,password:pw});
 if(b)b.disabled=false;
 if(error)m.textContent=/invalid|credentials/i.test(error.message)?'Wrong email or password.':error.message;else $('#pass').value=''};
$('#forgot').onclick=async()=>{const m=$('#loginMsg'),em=$('#email').value.trim();
 if(!em){m.textContent='Type your email above, then click “Forgot password?”.';return}
 const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});
 if(error)m.textContent=error.message;else{m.textContent='';toast('If that email has an account, a reset link is on its way.')}};
$('#outBtn').onclick=()=>sb.auth.signOut();
$('#pwBtn').onclick=()=>{$('#resetTitle').textContent='Change password';show('reset')};
const leaveReset=()=>{recovering=false;history.replaceState(null,'',location.pathname);$('#np').value=$('#np2').value='';show('dash');loadList()};
$('#resetCancel').onclick=leaveReset;
$('#resetForm').onsubmit=async e=>{e.preventDefault();const a=$('#np').value,b=$('#np2').value,m=$('#resetMsg');m.textContent='';
 if(a.length<8){m.textContent='Use at least 8 characters.';return}
 if(a!==b){m.textContent='The two passwords do not match.';return}
 const {error}=await sb.auth.updateUser({password:a});
 if(error){m.textContent=error.message;return}
 toast('Password updated');leaveReset()};

/* ---------- list / edit / delete ---------- */
async function loadList(){
 const {data,error}=await sb.from('gallery_items').select('*').order('created_at',{ascending:false});
 if(error){toast('Could not load items: '+friendly(error));return}
 rows=data||[];renderList()}

function renderList(){
 const ft=$('#ft');ft.innerHTML='';
 [['all','All']].concat(Object.entries(CATS)).forEach(([k,l])=>{
  const b=el('button','btn o',l+' ('+(k==='all'?rows.length:rows.filter(i=>i.category===k).length)+')');
  b.type='button';b.setAttribute('aria-pressed',filter===k);b.onclick=()=>{filter=k;renderList()};ft.appendChild(b)});
 $('#count').textContent='('+rows.length+')';
 const list=$('#list');list.innerHTML='';const v=rows.filter(i=>filter==='all'||i.category===filter);
 if(!v.length){list.appendChild(el('p','note','Nothing here yet. Upload your first photo or video above.'));return}
 v.forEach(it=>list.appendChild(card(it)))}

function card(it){
 const c=el('div','ac'),th=el('div','th');
 if(it.thumb_path||it.kind==='image'){const m=el('img');m.src=pub(it.thumb_path||it.file_path);m.alt=it.title;m.loading='lazy';th.appendChild(m)}
 else{const m=el('video');m.src=pub(it.file_path)+'#t=0.1';m.muted=true;m.preload='metadata';m.playsInline=true;th.appendChild(m)}
 if(it.kind==='video')th.appendChild(el('i','','Video'));
 const bd=el('div','bd');
 const ti=el('input');ti.value=it.title;ti.maxLength=120;ti.placeholder='Title';ti.setAttribute('aria-label','Title');
 ti.onchange=()=>save(it,{title:ti.value.trim()},c);ti.onkeydown=e=>{if(e.key==='Enter')ti.blur()};
 const sel=el('select');sel.setAttribute('aria-label','Category');
 Object.entries(CATS).forEach(([k,l])=>{const o=el('option','',l);o.value=k;sel.appendChild(o)});sel.value=it.category;
 sel.onchange=()=>save(it,{category:sel.value},c);
 const f=el('div','ft');f.appendChild(el('span','',new Date(it.created_at).toLocaleDateString()));
 const del=el('button','del','Delete');del.type='button';del.onclick=()=>remove(it,c);f.appendChild(del);
 bd.append(ti,sel,f);c.append(th,bd);return c}

async function save(it,patch,c){
 c.classList.add('busy');
 const {data,error}=await sb.from('gallery_items').update(patch).eq('id',it.id).select(); // select() lets us detect "0 rows changed"
 c.classList.remove('busy');
 if(error||!data||!data.length){toast(error?friendly(error):'Not saved: this account is not allowed to edit.');renderList();return}
 Object.assign(it,data[0]);toast('Saved');if('category' in patch)renderList()}

async function remove(it,c){
 if(!confirm('Delete "'+(it.title||'this item')+'" permanently? It will disappear from the live site.'))return;
 c.classList.add('busy');
 const {data,error}=await sb.from('gallery_items').delete().eq('id',it.id).select();
 if(error||!data||!data.length){c.classList.remove('busy');toast(error?friendly(error):'Not deleted: this account is not allowed to delete.');return}
 await sb.storage.from(B).remove([it.file_path,it.thumb_path].filter(Boolean)); // best effort: row is already gone
 rows=rows.filter(x=>x.id!==it.id);renderList();toast('Deleted')}

/* ---------- upload ---------- */
const WEB=/^image\/(jpeg|png|gif|webp|avif|svg\+xml)$/;
const extOf=f=>{const m=/\.([a-z0-9]{1,5})$/i.exec(f.name);return m?m[1].toLowerCase():((f.type.split('/')[1]||'bin').replace(/[^a-z0-9]/g,'').slice(0,5)||'bin')};
const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,10));
const toBlob=(cv,t,q)=>new Promise(r=>cv.toBlob(r,t,q));
const bitmap=f=>createImageBitmap(f,{imageOrientation:'from-image'}).catch(()=>createImageBitmap(f));
async function scaled(bmp,max,type,q,bg){
 const k=Math.min(1,max/Math.max(bmp.width,bmp.height)),cv=document.createElement('canvas');
 cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);const x=cv.getContext('2d');
 if(bg){x.fillStyle=bg;x.fillRect(0,0,cv.width,cv.height)}x.drawImage(bmp,0,0,cv.width,cv.height);return toBlob(cv,type,q)}

async function prepImage(f){
 if(/gif|svg/.test(f.type))return {main:f,thumb:null,ext:extOf(f)}; // keep animation / vector untouched
 let bmp;
 try{bmp=await bitmap(f)}catch(e){
  if(!WEB.test(f.type))throw new Error('This photo format (for example HEIC) is not supported. Save it as JPG or PNG first.');
  return {main:f,thumb:null,ext:extOf(f)}}
 let main=f,ext=extOf(f);
 if(Math.max(bmp.width,bmp.height)>2200||f.size>2*1048576){
  const b=await scaled(bmp,2200,f.type==='image/jpeg'?'image/jpeg':'image/webp',.85);
  if(b&&b.size<f.size){main=b;ext=b.type==='image/jpeg'?'jpg':b.type==='image/webp'?'webp':'png'}}
 const thumb=await scaled(bmp,800,'image/jpeg',.8,'#fff');
 if(bmp.close)bmp.close();
 return {main,thumb,ext}}

function videoPoster(f){return new Promise(res=>{
 const v=document.createElement('video'),u=URL.createObjectURL(f);let done=false;
 const fin=b=>{if(done)return;done=true;URL.revokeObjectURL(u);res(b)};
 v.muted=true;v.playsInline=true;v.preload='metadata';v.src=u;
 v.onloadeddata=()=>{v.currentTime=Math.min(1,(v.duration||2)/4)};
 v.onseeked=()=>{const w=v.videoWidth,h=v.videoHeight;if(!w){fin(null);return}
  const k=Math.min(1,800/w),cv=document.createElement('canvas');cv.width=Math.round(w*k);cv.height=Math.round(h*k);
  cv.getContext('2d').drawImage(v,0,0,cv.width,cv.height);cv.toBlob(fin,'image/jpeg',.8)};
 v.onerror=()=>fin(null);setTimeout(()=>fin(null),8000)})}

async function uploadOne(f,cat,say){
 const kind=f.type.startsWith('video/')?'video':f.type.startsWith('image/')?'image':null;
 if(!kind)throw new Error('This file is not a photo or a video.');
 if(f.size>MAX)throw new Error('This file is larger than '+(C.MAX_MB||50)+' MB. Compress or trim it first.');
 say('Preparing…');
 let main=f,thumb=null,ext=extOf(f);
 if(kind==='image'){const r=await prepImage(f);main=r.main;thumb=r.thumb;ext=r.ext}else thumb=await videoPoster(f);
 const id=uid(),path=cat+'/'+id+'.'+ext;let tpath=null;
 say('Uploading…');
 let r=await sb.storage.from(B).upload(path,main,{contentType:main.type||f.type,cacheControl:'31536000',upsert:false});
 if(r.error)throw r.error;
 if(thumb){const tp=cat+'/'+id+'_thumb.jpg';
  const t=await sb.storage.from(B).upload(tp,thumb,{contentType:'image/jpeg',cacheControl:'31536000'});if(!t.error)tpath=tp}
 const title=f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim().slice(0,120);
 const ins=await sb.from('gallery_items').insert({category:cat,kind,title,file_path:path,thumb_path:tpath}).select().single();
 if(ins.error){await sb.storage.from(B).remove([path,tpath].filter(Boolean));throw ins.error}
 return ins.data}

async function handle(files){
 files=[...files];if(!files.length)return;
 if(uploading){toast('Please wait for the current upload to finish.');return}
 uploading=true;const cat=$('#gc').value,q=$('#queue');q.innerHTML='';let ok=0;
 for(const f of files){
  const li=el('li'),st=el('span','','Waiting…');li.append(el('span','',f.name),st);q.appendChild(li);
  try{const row=await uploadOne(f,cat,t=>st.textContent=t);rows.unshift(row);filter='all';li.className='ok';st.textContent='Done ✓';ok++;renderList()}
  catch(e){console.error(e);li.className='bad';st.textContent=friendly(e)}}
 uploading=false;if(ok)toast(ok+' file'+(ok>1?'s':'')+' published to the live gallery')}

$('#gf').onchange=e=>{handle(e.target.files);e.target.value=''};
const z=$('#drop');
['dragover','dragenter'].forEach(n=>z.addEventListener(n,e=>{e.preventDefault();z.classList.add('drag')}));
['dragleave','drop'].forEach(n=>z.addEventListener(n,e=>{e.preventDefault();z.classList.remove('drag')}));
z.addEventListener('drop',e=>handle(e.dataTransfer.files));
})();
