{
const SHOP={name:'Udochukwu Nonso Chicken and Fish Colony',whatsapp:'2347035989700',freeOver:100000,cutoffHour:14};
const CATS=[['all','All'],['poultry','Chicken & turkey'],['fish','Fish']];
const PRODUCTS=[
 {id:'wc',n:'Whole chicken',c:'poultry',d:'Cleaned, 1.2–1.5 kg each',u:[['1 bird',9500,'tray-whole.jpg'],['Carton (10 birds)',90000,'b-whole.jpg']],pop:10,t:'Best seller',img:'whole-chicken.jpg'},
 {id:'mx',n:'Mixed chicken parts',c:'poultry',d:'Breasts, drumsticks, wings and thighs',u:[['1 kg',6900],['Carton 10 kg',66000]],pop:9,img:'mixed-parts.jpg'},
 {id:'ds',n:'Chicken drumsticks',c:'poultry',d:'Meaty lower legs, great for frying and grilling',u:[['1 kg',7200,'tray-drumsticks.jpg'],['Carton 10 kg',68000,'chicken-drumsticks.jpg']],pop:9,img:'tray-drumsticks.jpg'},
 {id:'cl',n:'Chicken laps',c:'poultry',d:'Thigh and drumstick',u:[['1 kg',6800,'b-laps.jpg'],['Carton 10 kg',64000,'bag-laps.jpg']],pop:9,img:'b-laps.jpg'},
 {id:'th',n:'Chicken thighs',c:'poultry',d:'Juicy, skin on, bone in',u:[['1 kg',7000,'tray-thighs.jpg'],['Carton 10 kg',66000,'bag-thighs.jpg']],pop:8,img:'tray-thighs.jpg'},
 {id:'br',n:'Chicken breast',c:'poultry',d:'Lean white meat, bone in',u:[['1 kg',7800],['Carton 10 kg',74000]],pop:8,img:'b-breast.jpg'},
 {id:'cw',n:'Chicken wings',c:'poultry',d:'Great for peppersoup and grills',u:[['1 kg',6200,'tray-wings.jpg'],['Carton 10 kg',58000,'chicken-wings.jpg']],pop:8,img:'tray-wings.jpg'},
 {id:'gz',n:'Chicken gizzard',c:'poultry',d:'Cleaned, ready for gizdodo',u:[['1 kg',5900,'tray-gizzard.jpg'],['Carton 10 kg',55000,'bag-gizzard.jpg']],pop:7,img:'tray-gizzard.jpg'},
 {id:'tw',n:'Turkey wings',c:'poultry',d:'Big, meaty wings',u:[['1 kg',9800],['Carton 10 kg',94000]],pop:9,t:'Popular',img:'turkey-wings.jpg'},
 {id:'cr',n:'Croaker fish',c:'fish',d:'Whole, medium size, gutted on request',u:[['1 kg',7500],['Carton 20 kg',142000]],pop:8,img:'fish-croaker.jpg'},
 {id:'ti',n:'Titus (mackerel)',c:'fish',d:'Oily fish, perfect for stews',u:[['1 kg',6900,'fish-titus-labelled.jpg'],['Carton 20 kg',130000,'fish-titus.jpg']],pop:9,img:'fish-titus-labelled.jpg'},
 {id:'hk',n:'Hake (panla)',c:'fish',d:'Firm white fish',u:[['1 kg',5800],['Carton 20 kg',110000]],pop:6,img:'fish-hake.jpg'},
 {id:'cf',n:'Catfish',c:'fish',d:'Farm-raised, cut in steaks',u:[['1 kg',6500]],pop:6,img:'fish-catfish.jpg'},
 {id:'tl',n:'Tilapia',c:'fish',d:'Whole, scaled',u:[['1 kg',6000]],pop:5,img:'fish-tilapia.jpg'},
 {id:'ck',n:'Chicken back',c:'poultry',d:'Good for stock and pepper soup',u:[['1 kg',3500],['Carton 10 kg',32000]],pop:6,img:'bag-back.jpg'},
 {id:'tk',n:'Turkey (cut)',c:'poultry',d:'Mixed turkey parts',u:[['1 kg',8800],['Carton 10 kg',84000]],pop:6,img:'turkey-cut.jpg'},
 {id:'sd',n:'Shawa (herring)',c:'fish',d:'Small oily fish',u:[['1 kg',5200],['Carton 20 kg',98000]],pop:5,img:'fish-shawa-herring.jpg'}
];
const ZONES=[['Pick up at the cold room, Ogige Market',0],['Ogige / Nsukka town',1000],['Beach Junction',1000],['Onuiyi',1500],['Odenigbo',1500],['Hilltop',1500],['UNN campus',1500],['Odim',2000],['Edem',2500],['Obukpa',2500],['Opi',3500]];
const SLOTS=[[9,'9am–11am'],[11,'11am–1pm'],[13,'1pm–3pm'],[15,'3pm–5pm'],[16,'4pm–6pm']];

const $=s=>document.querySelector(s);
const naira=n=>'₦'+Math.round(n).toLocaleString('en-NG');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(c,cls='')=>`<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><use href="#i-${c}"/></svg>`;
const pic=(p,k=0)=>{const f=(p.u[k]&&p.u[k][2])||p.img;return f?`<img src="img/${f}" alt="${esc(p.n+' — '+p.u[k][0])}" loading="lazy" width="720" height="540">`:icon(p.c)};
const byId=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

let cart=store.get('fl-cart',[]).filter(l=>byId[l.id]&&byId[l.id].u[l.u]);
let cat='all',chosen={},lastOrder=null;
const draft=store.get('fl-details',{});

/* zones */
const zOpts='<option value="">Choose your area</option>'+ZONES.map((z,i)=>`<option value="${i}">${z[0]}</option>`).join('');
$('#zoneQuick').innerHTML=zOpts;
$('#zoneQuick').onchange=e=>{const z=ZONES[e.target.value];$('#zoneOut').textContent=!z?'':z[1]===0?'Free — collect at the cold room on Slaughter Road':`Yes — delivery ${naira(z[1])}, free over ${naira(SHOP.freeOver)}`};
const half=Math.ceil(ZONES.length/2);
$('#zoneTables').innerHTML=[ZONES.slice(0,half),ZONES.slice(half)].map(g=>`<table><thead><tr><th>Area</th><th style="text-align:right">Delivery fee</th></tr></thead><tbody>${g.map(z=>`<tr><td>${z[0]}</td><td class="n price">${z[1]?naira(z[1]):'Free'}</td></tr>`).join('')}</tbody></table>`).join('');

/* catalogue */
$('#chips').innerHTML=CATS.map(c=>`<button class="chip" data-cat="${c[0]}" aria-pressed="${c[0]==='all'}">${c[1]}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.dataset.cat;document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));render()};
$('#q').oninput=render;$('#sort').onchange=render;
function render(){
 const q=$('#q').value.trim().toLowerCase(),s=$('#sort').value;
 let list=PRODUCTS.filter(p=>(cat==='all'||p.c===cat)&&(!q||(p.n+' '+p.d).toLowerCase().includes(q)));
 const pr=p=>p.u[0][1];
 list.sort(s==='lo'?(a,b)=>pr(a)-pr(b):s==='hi'?(a,b)=>pr(b)-pr(a):s==='az'?(a,b)=>a.n.localeCompare(b.n):(a,b)=>b.pop-a.pop);
 $('#grid').innerHTML=list.length?list.map(p=>{const k=chosen[p.id]||0;return `<article class="card">
  <div class="pic">${p.t?`<span class="tag">${p.t}</span>`:''}${pic(p,k)}</div>
  <div class="body"><h3>${p.n}</h3><p>${p.d}</p>
   ${p.u.length>1?`<div class="units" role="group" aria-label="Size">${p.u.map((u,i)=>`<button data-unit="${p.id}:${i}" aria-pressed="${i===k}">${u[0]}</button>`).join('')}</div>`:`<p>${p.u[0][0]}</p>`}
   <div class="buy"><span class="price">${naira(p.u[k][1])}</span><button class="btn" data-add="${p.id}">Add</button></div></div></article>`}).join(''):`<div class="empty">Nothing matches “${esc(q)}”. Try another word or pick All.</div>`;
}
$('#grid').onclick=e=>{
 const u=e.target.closest('[data-unit]');if(u){const[id,i]=u.dataset.unit.split(':');chosen[id]=+i;render();return}
 const a=e.target.closest('[data-add]');if(a){const id=a.dataset.add,k=chosen[id]||0;const l=cart.find(x=>x.id===id&&x.u===k);l?l.q++:cart.push({id,u:k,q:1});save();toast(`${byId[id].n} (${byId[id].u[k][0]}) added`)}
};

/* cart */
const subtotal=()=>cart.reduce((s,l)=>s+byId[l.id].u[l.u][1]*l.q,0);
function save(){store.set('fl-cart',cart);drawCart()}
function drawCart(){
 const n=cart.reduce((s,l)=>s+l.q,0);$('#cartCount').textContent=n;
 $('#lines').innerHTML=cart.length?cart.map((l,i)=>{const p=byId[l.id],u=p.u[l.u];return `<div class="line"><div class="th">${pic(p,l.u)}</div>
  <div><h4>${p.n}</h4><small>${u[0]} · ${naira(u[1])}</small><div class="qty"><button data-dec="${i}" aria-label="One less">−</button><span>${l.q}</span><button data-inc="${i}" aria-label="One more">+</button></div></div>
  <div style="text-align:right"><b class="price">${naira(u[1]*l.q)}</b><br><button class="rm" data-rm="${i}">Remove</button></div></div>`}).join(''):`<div class="empty" style="margin-top:20px">Your cart is empty.<br><br><button class="btn" data-close>Start shopping</button></div>`;
 const st=subtotal(),left=SHOP.freeOver-st;
 $('#dfoot').innerHTML=cart.length?`<div class="${left>0?'':'free'}" style="font-size:14px">${left>0?`Add ${naira(left)} more for free delivery`:'You qualify for free delivery'}</div>
  <div class="bar"><i style="width:${Math.min(100,st/SHOP.freeOver*100)}%"></i></div>
  <div class="sum t"><span>Subtotal</span><span class="price">${naira(st)}</span></div>
  <small style="color:var(--mute)">Delivery fee is added at checkout based on your area.</small>
  <button class="btn" id="toCheckout">Checkout</button>`:'';
}
$('#lines').onclick=e=>{const t=e.target.dataset;if(t.inc)cart[t.inc].q++;else if(t.dec){cart[t.dec].q--;if(!cart[t.dec].q)cart.splice(t.dec,1)}else if(t.rm)cart.splice(t.rm,1);else return;save()};
const openCart=()=>{$('#drawer').classList.add('on');$('#drawer').setAttribute('aria-hidden','false');$('#scrim').classList.add('on');$('#drawer .x').focus()};
const closeCart=()=>{$('#drawer').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true');$('#scrim').classList.remove('on')};
$('#openCart').onclick=openCart;$('#scrim').onclick=closeCart;
$('#drawer').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeCart();if(e.target.id==='toCheckout'){closeCart();checkout()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal()}});

/* checkout */
function slotDays(){
 const out=[],now=new Date();
 for(let d=0;d<3;d++){const day=new Date(now.getFullYear(),now.getMonth(),now.getDate()+d);
  const ok=SLOTS.filter(s=>d>0||(now.getHours()<SHOP.cutoffHour&&s[0]>=now.getHours()+2));
  if(ok.length)out.push({label:d===0?'Today':d===1?'Tomorrow':day.toLocaleDateString('en-NG',{weekday:'long',day:'numeric',month:'short'}),slots:ok.map(s=>s[1])})}
 return out;
}
const closeModal=()=>$('#modal').classList.remove('on');
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'||e.target.closest('[data-x]'))closeModal()});
function checkout(){
 if(!cart.length)return;
 const days=slotDays();
 $('#sheet').innerHTML=`<button class="x" data-x aria-label="Close">×</button><h2 id="mtitle">Checkout</h2><p style="margin:0;color:var(--mute)">${cart.reduce((s,l)=>s+l.q,0)} items · ${naira(subtotal())}</p>
 <form id="cf" novalidate>
  <div class="two"><label class="f">Full name<input id="fn" autocomplete="name" value="${esc(draft.fn||'')}"></label>
  <label class="f">Phone number<input id="fp" type="tel" inputmode="tel" autocomplete="tel" placeholder="0803 123 4567" value="${esc(draft.fp||'')}"></label></div>
  <label class="f">Delivery area or pick-up<select id="fz">${zOpts}</select></label>
  <label class="f" id="faw">Street address and landmark<textarea id="fa" autocomplete="street-address" placeholder="House number, street, nearest landmark">${esc(draft.fa||'')}</textarea></label>
  <fieldset><legend>Delivery or pick-up time</legend>${days.map((d,di)=>`<div><div style="font-size:14px;color:var(--mute);margin-bottom:6px">${d.label}</div><div class="slots">${d.slots.map((s,si)=>`<label><input type="radio" name="slot" value="${esc(d.label+', '+s)}" ${di===0&&si===0?'checked':''}><span>${s}</span></label>`).join('')}</div></div>`).join('')}</fieldset>
  <fieldset class="pay"><legend>Payment</legend>
   <label><input type="radio" name="pay" value="Pay on delivery (transfer or POS)" checked>Pay on delivery — transfer or POS</label>
   <label><input type="radio" name="pay" value="Bank transfer before dispatch">Bank transfer before dispatch</label></fieldset>
  <label class="f">Note for the rider (optional)<input id="fnote" placeholder="e.g. call when you reach the gate"></label>
  <div class="recap" id="recap"></div>
  <p class="err" id="ferr" aria-live="polite"></p>
  <button class="btn" type="submit">Place order</button>
 </form>`;
 if(draft.fz!=null)$('#fz').value=draft.fz;
 $('#modal').classList.add('on');$('#fn').focus();
 const recap=()=>{const z=ZONES[$('#fz').value],st=subtotal(),fee=!z?null:st>=SHOP.freeOver?0:z[1];
  $('#recap').innerHTML=`<div class="sum"><span>Subtotal</span><span class="price">${naira(st)}</span></div><div class="sum"><span>Delivery</span><span class="price">${fee===null?'Choose area':fee===0?'Free':naira(fee)}</span></div><div class="sum t"><span>Total</span><span class="price">${naira(st+(fee||0))}</span></div>`};
 const pk=()=>{$('#faw').style.display=$('#fz').value==='0'?'none':''};
 recap();pk();$('#fz').onchange=()=>{recap();pk()};
 $('#cf').onsubmit=e=>{e.preventDefault();
  const v={fn:$('#fn').value.trim(),fp:$('#fp').value.replace(/[\s-]/g,''),fz:$('#fz').value,fa:$('#fa').value.trim()};
  const slot=document.querySelector('[name=slot]:checked'),pay=document.querySelector('[name=pay]:checked').value;
  const err=!v.fn?'Please enter your name.':!/^(\+?234|0)[789][01]\d{8}$/.test(v.fp)?'Please enter a valid Nigerian phone number, e.g. 08031234567.':v.fz===''?'Please choose your delivery area or pick-up.':v.fz!=='0'&&v.fa.length<6?'Please add your street address and a landmark.':!slot?'Please pick a delivery time.':'';
  $('#ferr').textContent=err;if(err)return;
  Object.assign(draft,v);store.set('fl-details',draft);
  const z=ZONES[v.fz],st=subtotal(),fee=st>=SHOP.freeOver?0:z[1],now=new Date();
  const no='NS-'+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'-'+Math.floor(1000+Math.random()*9000);
  const txt=[`New order ${no} — ${SHOP.name}`,'',...cart.map(l=>{const p=byId[l.id],u=p.u[l.u];return `${l.q} × ${p.n} (${u[0]}) — ${naira(u[1]*l.q)}`}),'',`Subtotal: ${naira(st)}`,v.fz==='0'?'Pick-up at the cold room: Free':`Delivery (${z[0]}): ${fee?naira(fee):'Free'}`,`Total: ${naira(st+fee)}`,'',`Name: ${v.fn}`,`Phone: ${v.fp}`,v.fz==='0'?'Pick-up: Ogige Market cold room, Slaughter Road':`Address: ${v.fa}, ${z[0]}`,`${v.fz==='0'?'Pick-up':'Delivery'} time: ${slot.value}`,`Payment: ${pay}`,$('#fnote').value.trim()?`Note: ${$('#fnote').value.trim()}`:''].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n');
  lastOrder={no,txt};cart=[];save();done();
 };
}
function done(){
 const wa=SHOP.whatsapp?`<a class="btn" href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(lastOrder.txt)}" target="_blank" rel="noopener">Send on WhatsApp</a>`:'';
 $('#sheet').innerHTML=`<button class="x" data-x aria-label="Close">×</button><div class="done">
  <div class="tick"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  <h2 id="mtitle" style="margin:0 0 6px">Order ${lastOrder.no} received</h2>
  <p style="color:var(--mute);margin:0 0 14px">Here is your order summary. ${SHOP.whatsapp?'Send it to us on WhatsApp to confirm.':'Copy it and send it to us to confirm your delivery.'}</p>
  <pre>${esc(lastOrder.txt)}</pre>
  <div class="acts">${wa}<button class="btn ${wa?'ghost':''}" id="copy">Copy order</button><button class="btn ghost" data-x>Keep shopping</button></div></div>`;
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(lastOrder.txt);toast('Order copied')}catch(e){toast('Select the text above to copy it')}};
}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2000)}


/* ---------- proof of delivery ---------- */
let pdb=null,puser=null,pcan=null,pinit=false,prows=[],photoBlob=null,signed=false,sctx=null,drawing=false,pAdmin=false;
const pmsg=t=>{$('#podMsg').textContent=t};
const fmtT=ms=>new Date(ms).toLocaleString('en-NG',{dateStyle:'medium',timeStyle:'short'});
function route(){const pod=location.hash==='#delivery';document.querySelectorAll('body > section').forEach(x=>{x.hidden=pod?x.id!=='delivery':x.id==='delivery'});if(pod){window.scrollTo(0,0);podInit()}}
addEventListener('hashchange',route);
const cv=$('#pSig');
function sizeSig(){const r=cv.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);sctx=cv.getContext('2d');sctx.scale(d,d);sctx.lineWidth=2.6;sctx.lineCap='round';sctx.lineJoin='round';sctx.strokeStyle='#0a1f33';signed=false}
const spos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
cv.addEventListener('pointerdown',e=>{if(!sctx)sizeSig();drawing=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=spos(e);sctx.beginPath();sctx.moveTo(p.x,p.y);e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(!drawing)return;const p=spos(e);sctx.lineTo(p.x,p.y);sctx.stroke();signed=true});
['pointerup','pointercancel','pointerleave'].forEach(t=>cv.addEventListener(t,()=>{drawing=false}));
$('#pSigClear').onclick=sizeSig;
let rsz;addEventListener('resize',()=>{if(signed)return;clearTimeout(rsz);rsz=setTimeout(()=>{if(location.hash==='#delivery')sizeSig()},200)});
function sigBlob(){return new Promise(res=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(cv,0,0);c.toBlob(res,'image/png')})}
function takePhoto(file){
 if(!file)return;$('#pErr').textContent='';
 const url=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{const max=1280;let w=img.naturalWidth,h=img.naturalHeight;const r=Math.min(1,max/Math.max(w,h));w=Math.round(w*r);h=Math.round(h*r);
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(img,0,0,w,h);
  const fs=Math.max(16,Math.round(w/38)),stamp=($('#pOrder').value.trim()||'Order number not entered')+'  ·  '+fmtT(Date.now());
  x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,h-fs*2.1,w,fs*2.1);x.fillStyle='#fff';x.font='700 '+fs+'px Archivo, sans-serif';x.textBaseline='middle';x.fillText(stamp,fs*.6,h-fs*1.05,w-fs*1.2);
  c.toBlob(b=>{photoBlob=b;const pi=$('#pShotImg');pi.src=URL.createObjectURL(b);pi.hidden=false;$('#pShotEmpty').hidden=true;URL.revokeObjectURL(url)},'image/jpeg',.8)};
 img.onerror=()=>{$('#pErr').textContent='That photo could not be read. Please try again.';URL.revokeObjectURL(url)};
 img.src=url;
}
$('#pCam').onchange=e=>{takePhoto(e.target.files[0]);e.target.value=''};
$('#pGal').onchange=e=>{takePhoto(e.target.files[0]);e.target.value=''};
const pStatus=()=>document.querySelector('[name=pst]:checked').value;
document.querySelectorAll('[name=pst]').forEach(r=>r.onchange=()=>{const f=pStatus()==='failed';$('#pReasonW').hidden=!f;$('#pRecvW').hidden=f;$('#pSigW').hidden=f;if(!f)setTimeout(()=>{if(!signed)sizeSig()},0)});
function proofText(r,rider){return[`Proof of delivery — ${SHOP.name}`,`Order: ${r.order}`,`Result: ${r.status==='delivered'?'Delivered':'Not delivered ('+r.reason+')'}`,`Customer: ${r.customer}`,r.status==='delivered'?`Received by: ${r.receivedBy}`:'',`Area: ${r.area}`,`Time: ${fmtT(r.at)}`,rider?`Recorded by: ${rider}`:'',r.note?`Note: ${r.note}`:''].filter(Boolean).join('\n')}
async function podInit(){
 if(pinit){if(!signed)sizeSig();return}
 pinit=true;sizeSig();
 $('#pZone').innerHTML=zOpts.replace('Choose your area','Choose the area');
 pmsg('Connecting to the delivery records…');
 const cl=window.claude;
 if(!cl||typeof cl.use!=='function'){offline();return}
 const tm=setTimeout(()=>{if(!prows.length)pmsg('Delivery records can\'t be reached yet. You can still take the photo and copy a proof summary to send to the shop.')},10000);
 [pdb,puser]=await Promise.all([cl.use('db'),cl.use('user')]);
 if(!pdb){clearTimeout(tm);offline();return}
 pcan=puser?await puser.can('data.write'):null;pAdmin=puser?await puser.canEdit():false;
 if(pcan===false){pmsg('You can view delivery records, but saving them needs Contributor access to this page. Ask the owner to add you.');$('#pSave').disabled=true}else pmsg('');
 pdb.collection('deliveries').orderBy('at','desc').limit(200).onSnapshot(sn=>{clearTimeout(tm);if(!sn.metadata.fromCache&&$('#podMsg').textContent.startsWith('Delivery records can'))pmsg('');prows=sn.docs.map(d=>Object.assign({id:d.id},d.data()));drawPods()},e=>{clearTimeout(tm);pmsg('Delivery records stopped loading. Reload the page to try again.')});
}
function offline(){pmsg('Saving isn\'t available in this view. You can still take the photo and signature, then copy a proof summary to send to the shop on WhatsApp.');$('#pSave').textContent='Copy proof summary';$('#pList').innerHTML='<div class="empty">Delivery records appear here when the page is opened with access to them.</div>'}
$('#pSearch').oninput=drawPods;
async function drawPods(){
 const q=$('#pSearch').value.trim().toLowerCase();
 const list=prows.filter(r=>!q||(String(r.order||'')+' '+String(r.customer||'')).toLowerCase().includes(q));
 if(!list.length){$('#pList').innerHTML=`<div class="empty">${prows.length?'No records match that search.':'No delivery records yet. Saved proofs appear here.'}</div>`;return}
 const ids=[...new Set(list.map(r=>r.riderId).filter(Boolean))];
 const ps=puser&&ids.length?await puser.profiles(ids):{};
 $('#pList').innerHTML=list.map(r=>{const ok=r.status==='delivered';const rider=r.riderId&&ps[r.riderId]?ps[r.riderId].name:'';
  return `<button class="pitem" data-pod="${esc(r.id)}">${r.photoId?`<img src="/_blob/${encodeURIComponent(r.photoId)}" alt="" loading="lazy">`:'<span class="noimg"></span>'}<span><b>${esc(r.order||'No order number')}<span class="chipS ${ok?'ok':'no'}">${ok?'Delivered':'Not delivered'}</span></b><small>${esc(r.customer||'')} · ${esc(r.area||'')}</small><small>${esc(fmtT(r.at||0))}${rider?' · by '+esc(rider):''}</small></span></button>`}).join('');
}
$('#pList').onclick=async e=>{
 const b=e.target.closest('[data-pod]');if(!b)return;const r=prows.find(x=>x.id===b.dataset.pod);if(!r)return;
 const ps=puser&&r.riderId?await puser.profiles([r.riderId]):{};const rider=r.riderId&&ps[r.riderId]?ps[r.riderId].name:'';
 const ok=r.status==='delivered';
 $('#sheet').innerHTML=`<button class="x" data-x aria-label="Close">×</button><div class="pdet"><h2 id="mtitle">${esc(r.order||'Delivery')}<span class="chipS ${ok?'ok':'no'}">${ok?'Delivered':'Not delivered'}</span></h2>
  ${r.photoId?`<img class="big" src="/_blob/${encodeURIComponent(r.photoId)}" alt="Delivery photo for ${esc(r.order||'')}">`:''}
  <dl><dt>Customer</dt><dd>${esc(r.customer||'')}</dd>${ok?`<dt>Received by</dt><dd>${esc(r.receivedBy||'')}</dd>`:`<dt>Reason</dt><dd>${esc(r.reason||'')}</dd>`}<dt>Area</dt><dd>${esc(r.area||'')}</dd><dt>Time</dt><dd>${esc(fmtT(r.at||0))}</dd>${rider?`<dt>Recorded by</dt><dd>${esc(rider)}</dd>`:''}${r.note?`<dt>Note</dt><dd>${esc(r.note)}</dd>`:''}</dl>
  ${r.sigId?`<div style="font-weight:700;font-size:15px;margin-bottom:6px">Signature</div><img class="sigimg" src="/_blob/${encodeURIComponent(r.sigId)}" alt="Customer signature">`:''}
  <div class="acts"><a class="btn" href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(proofText(r,rider))}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn ghost" id="pCopy">Copy proof</button>${pAdmin?'<button class="btn ghost" id="pDel">Delete record</button>':''}<button class="btn ghost" data-x>Close</button></div></div>`;
 $('#modal').classList.add('on');
 $('#pCopy').onclick=async()=>{try{await navigator.clipboard.writeText(proofText(r,rider));toast('Proof copied')}catch(_){toast('Could not copy on this device')}};
 const del=$('#pDel');if(del)del.onclick=async()=>{if(del.dataset.sure!=='1'){del.dataset.sure='1';del.textContent='Tap again to delete';return}try{await pdb.collection('deliveries').doc(r.id).delete();closeModal();toast('Record deleted')}catch(_){toast('Could not delete this record')}};
};
$('#podForm').onsubmit=async e=>{
 e.preventDefault();const err=$('#pErr');err.textContent='';
 const st=pStatus(),r={order:$('#pOrder').value.trim(),customer:$('#pCust').value.trim(),area:ZONES[$('#pZone').value]?ZONES[$('#pZone').value][0]:'',status:st,reason:st==='failed'?$('#pReason').value:'',receivedBy:st==='delivered'?$('#pRecv').value.trim():'',note:$('#pNote').value.trim(),at:Date.now()};
 const bad=!r.order?'Enter the order number.':!r.customer?'Enter the customer\'s name.':!r.area?'Choose the delivery area.':!photoBlob?'Take a photo of the handover.':st==='delivered'&&!r.receivedBy?'Enter who received the order.':st==='delivered'&&!signed?'Ask the customer to sign in the box.':'';
 if(bad){err.textContent=bad;return}
 if(!pdb){err.innerHTML=`<a class="btn" style="text-decoration:none;display:inline-flex;align-items:center" href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(proofText(r,''))}" target="_blank" rel="noopener">Send summary to the shop on WhatsApp</a><br><span style="color:var(--mute);font-weight:500">Attach the photo in WhatsApp after the message opens.</span>`;try{await navigator.clipboard.writeText(proofText(r,''))}catch(_){}return}
 const btn=$('#pSave');btn.disabled=true;btn.textContent='Saving…';
 try{
  const as=await window.claude.use('assets');if(!as)throw{code:'no_assets'};
  const ph=await as.upload(photoBlob);let sg=null;if(st==='delivered'){sg=await as.upload(await sigBlob())}
  const uid=puser?await puser.id():null;
  const id=r.order.replace(/[^A-Za-z0-9_-]/g,'-').slice(0,60)+'-'+r.at;
  await pdb.collection('deliveries').doc(id).set(Object.assign(r,{photoId:ph.id,sigId:sg?sg.id:null,riderId:uid}));
  $('#podForm').reset();photoBlob=null;$('#pShotImg').hidden=true;$('#pShotEmpty').hidden=false;$('#pReasonW').hidden=true;$('#pRecvW').hidden=false;$('#pSigW').hidden=false;sizeSig();
  toast('Proof of delivery saved');
 }catch(x){const c=x&&x.code;err.textContent=c==='no_assets'||c==='invalid_argument'?'Saving was refused. Your account may need Contributor access to this page.':c==='quota_exceeded'?'Storage is full. Ask the owner to delete old records.':'Could not save. Check your connection and try again.'}
 finally{btn.disabled=pcan===false;btn.textContent='Save proof of delivery'}
};
route();
$('#yr').textContent=new Date().getFullYear();
render();drawCart();
}
