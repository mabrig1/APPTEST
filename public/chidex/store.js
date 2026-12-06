'use strict';
// Chidex Phones & Accessories — storefront v3 (APPTEST proposal).
(() => {
// Owner's WhatsApp number in international format without "+" (e.g. 2348012345678).
// Leave empty until the owner confirms it: links then open WhatsApp and let the user pick a chat.
const WHATSAPP_NUMBER = '';
const id='chidex';
const SECTIONS=['Phone Accessories','Phone Sales','Phone Repairs'];
const SECTION_LABEL={'Phone Accessories':'Accessories','Phone Sales':'Phones','Phone Repairs':'Repairs'};

// key: [width, height, alt text, AI illustration?]
const photos={
'first-eagle-e40-40000':[720,900,'1st Eagle E40 40,000mAh PD power bank in its box'],
'itel-20000-powerbank':[720,900,'Two boxed itel 20,000mAh power banks'],
'reyrock-120w-charger':[900,1125,'Reyrock 120W USB chargers in white and orange boxes'],
'oraimo-headphone-zb790':[900,1125,'Boxed Oraimo ZB-790 headphones stacked on the counter'],
'oraimo-candyline2-cables':[810,1012,'Jars of Oraimo CandyLine 2 Lightning cables'],
'itel-feature-phones':[500,400,'Boxed itel V105, V120 and V211 feature phones on a shelf'],
'workshop-counter':[600,980,'Illustration of a technician repairing a phone board at a shop counter',true],
'workshop-team':[746,700,'Illustration of technicians working at repair benches',true],
'workshop-unlock':[446,984,'Illustration of a phone repair and unlocking counter',true]};
const img=k=>'/chidex/img/'+k+'.webp';

const offer=(name,section,category,unit,icon,extra={})=>({name,section,category,unit,icon,price:null,...extra});
const listings=[
offer('1st Eagle E40 PD Power Bank 40,000mAh','Phone Accessories','Power','per item','battery-charging',{featured:true,brand:'1st Eagle',photo:'first-eagle-e40-40000',warranty:'1-year warranty',description:'Big capacity for long days and power outages.',specs:['40,000mAh capacity','22.5W super-fast output, PD 20W','Digital battery display','Type-C PD port']}),
offer('itel 20,000mAh Power Bank','Phone Accessories','Power','per item','battery-charging',{featured:true,brand:'itel',photo:'itel-20000-powerbank',description:'Slim everyday power bank.',specs:['20,000mAh capacity','About 3.5 full phone charges (maker’s figure)','Slim, pocket-friendly shape']}),
offer('Reyrock S-170 120W USB Charger','Phone Accessories','Power','per item','plug-zap',{featured:true,brand:'Reyrock',photo:'reyrock-120w-charger',description:'Two-port fast wall charger.',specs:['USB-C PD + USB-A QC3.0 ports','120W rated (maker’s figure)','Built-in night light','UK 3-pin plug, white or orange']}),
offer('Oraimo ZB-790 Headphone','Phone Accessories','Audio','per item','headphones',{featured:true,brand:'Oraimo',photo:'oraimo-headphone-zb790',description:'Over-ear headphone for music and calls.',specs:['Over-ear design with soft cups','Hi-Fi sound tuning','New in a sealed box']}),
offer('Oraimo CandyLine 2 Lightning Cable (OCD-121L)','Phone Accessories','Cables','per cable','cable',{featured:true,brand:'Oraimo',photo:'oraimo-candyline2-cables',warranty:'180-day warranty',description:'USB-A to Lightning cable for iPhone.',specs:['USB-A to Lightning, for iPhone','Fast charging and data sync','Flat cable, assorted colours','Jars of 30 for resellers']}),
offer('itel feature phones: V105, V120, V211','Phone Sales','Feature phones','per device','smartphone',{featured:true,brand:'itel',photo:'itel-feature-phones',description:'Simple, tough phones with long battery life.',specs:['Several V-series models on the shelf','FM radio shown on the V105 box','Ask which colours are in stock']}),
offer('Tecno POP 20','Phone Sales','Android','per device','smartphone',{description:'Seen boxed at the shop. Ask for colours and storage.'}),
offer('iPhone enquiries','Phone Sales','iPhone','per device','smartphone',{description:'New and UK-used iPhones on request.'}),
offer('Samsung Galaxy enquiries','Phone Sales','Android','per device','smartphone',{description:'Galaxy A-series and more on request.'}),
offer('Tecno smartphone enquiries','Phone Sales','Android','per device','smartphone',{description:'Spark, Camon and POP models.'}),
offer('Infinix smartphone enquiries','Phone Sales','Android','per device','smartphone',{description:'Hot, Smart and Note models.'}),
offer('itel smartphone enquiries','Phone Sales','Android','per device','smartphone',{description:'Budget-friendly itel smartphones.'}),
offer('Pre-owned phone enquiries','Phone Sales','Pre-owned','per device','smartphone',{description:'Checked, fairly used phones.'}),
offer('Screen replacement','Phone Repairs','Screen & display','service','smartphone',{description:'Cracked glass, lines or dead touch.'}),
offer('Battery replacement','Phone Repairs','Battery & power','service','battery-full',{description:'Fast drain, swelling or random shut-downs.'}),
offer('Charging port repair','Phone Repairs','Battery & power','service','plug-zap',{description:'Loose plug, slow or no charging.'}),
offer('Phone diagnostics','Phone Repairs','Diagnostics','service','scan-search',{description:'Find the fault before any repair.'}),
offer('Speaker and microphone repair','Phone Repairs','Diagnostics','service','mic-vocal',{description:'Low sound or callers can’t hear you.'}),
offer('Software troubleshooting','Phone Repairs','Software','service','settings',{description:'Freezing, boot loops and set-up.'}),
offer('Water damage assessment','Phone Repairs','Diagnostics','service','droplets',{description:'Cleaning and damage check.'}),
offer('USB wall charger','Phone Accessories','Power','per item','plug-zap',{description:'Standard and fast chargers.'}),
offer('Type-C charging cable','Phone Accessories','Cables','per cable','cable',{description:'For most new Android phones.'}),
offer('Micro-USB charging cable','Phone Accessories','Cables','per cable','cable',{description:'For older Android and feature phones.'}),
offer('Lightning charging cable','Phone Accessories','Cables','per cable','cable',{description:'For iPhone and iPad.'}),
offer('Wireless earbuds','Phone Accessories','Audio','per item','headphones',{description:'Bluetooth earbuds with case.'}),
offer('Wired earphones','Phone Accessories','Audio','per item','headphones',{description:'Earphones with mic.'}),
offer('Memory cards (1st Eagle, Tucas)','Phone Accessories','Storage','per item','memory-stick',{description:'MicroSD cards in several sizes.'}),
offer('Flash drives (1st Eagle, Tucas)','Phone Accessories','Storage','per item','usb',{description:'USB flash drives in several sizes.'}),
offer('Phone cases','Phone Accessories','Protection','per item','shield-check',{description:'Cases for popular models.'}),
offer('Screen protectors','Phone Accessories','Protection','per item','shield-check',{description:'Tempered glass, fitted for you.'}),
offer('Car phone holder','Phone Accessories','Car & more','per item','car',{description:'Dashboard and vent mounts.'})];

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(n,cls='')=>'<svg'+(cls?' class="'+cls+'"':'')+' aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const items=listings.map((p,i)=>({...p,id:String(i)}));
const basket=$('#basket'),checkout=$('#checkout'),viewer=$('#viewer');
let section='Phone Accessories',category='All',query='',sort='featured',limit=12,cart={},order=null,proofURL=null;

// WhatsApp
function waLink(text){return 'https://wa.me/'+(WHATSAPP_NUMBER||'')+'?text='+encodeURIComponent(text)}
const waText={
general:'Hello Chidex, I found your store online. Please can you help me with prices and availability?',
repair:'Hello Chidex, I need a phone repair. Phone model: ___. Fault: ___. Please can you give me a quote?'};
function productText(p){return p.section==='Phone Repairs'?'Hello Chidex, I would like a quote for: '+p.name+'. My phone model is ___.':'Hello Chidex, is the '+p.name+' available? What is today’s price?'}
function cartText(){const lines=items.filter(p=>cart[p.id]).map(p=>'• '+cart[p.id]+' × '+p.name);const m=$('#method');return 'Hello Chidex, I would like to enquire about:\n'+lines.join('\n')+(m?'\nPreferred: '+m.value:'')+'\nPlease confirm prices and availability.'}
function wireWA(root=document){root.querySelectorAll('.wa-link').forEach(a=>{const k=a.dataset.wa;let t=waText[k];if(!t&&k&&k.startsWith('p:')){const p=items[+k.slice(2)];if(p)t=productText(p)}a.href=waLink(t||waText.general);a.target='_blank';a.rel='noopener noreferrer'})}

// Media
function media(p,cls){if(p.photo&&photos[p.photo]){const [w,h,alt]=photos[p.photo];return '<button class="'+cls+' zoom" type="button" data-zoom="'+p.photo+'" aria-label="Enlarge photo of '+esc(p.name)+'"><img src="'+img(p.photo)+'" width="'+w+'" height="'+h+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">'+(cls==='cmedia'?'<span class="real">Shop photo</span>':'')+'</button>'}return '<div class="'+cls+'"><span class="art'+(p.section==='Phone Repairs'?' repair':'')+'">'+icon(p.icon||'smartphone')+'</span></div>'}

function featured(){$('#featured-list').innerHTML=items.filter(p=>p.featured).map(p=>'<article class="fcard">'+'<div style="position:relative">'+media(p,'fmedia')+'<span class="badge">'+esc(p.brand)+'</span>'+(p.warranty?'<span class="badge badge-warranty">'+esc(p.warranty)+'</span>':'')+'</div><div class="fbody"><small class="cat">'+esc(p.category)+'</small><h3>'+esc(p.name)+'</h3><ul class="specs">'+p.specs.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><div class="fprice"><div><span>Today’s price</span><strong>Ask on WhatsApp</strong></div><div class="factions"><a class="icon-btn wa-link" href="#" data-wa="p:'+p.id+'" aria-label="Ask about '+esc(p.name)+' on WhatsApp">'+icon('message-circle')+'</a><button class="icon-btn" type="button" data-add="'+p.id+'" aria-label="Add '+esc(p.name)+' to enquiry list">'+icon('plus')+'</button></div></div></div></article>').join('');wireWA($('#featured-list'))}

function render(){
const group=items.filter(p=>p.section===section),cats=['All',...new Set(group.map(p=>p.category))];
if(!cats.includes(category))category='All';
$('#sections').innerHTML=SECTIONS.map(v=>'<button type="button" role="tab" aria-selected="'+(section===v)+'" data-section="'+esc(v)+'">'+esc(SECTION_LABEL[v])+'</button>').join('');
$('#categories').innerHTML=cats.map(v=>'<button type="button" aria-pressed="'+(category===v)+'" data-category="'+esc(v)+'">'+esc(v)+'</button>').join('');
const q=query.trim().toLowerCase();
let matched=group.filter(p=>(category==='All'||p.category===category)&&(p.name+' '+p.category+' '+(p.brand||'')+' '+(p.description||'')).toLowerCase().includes(q));
if(sort==='az')matched.sort((a,b)=>a.name.localeCompare(b.name));
else matched.sort((a,b)=>(b.photo?1:0)-(a.photo?1:0));
$('#count').textContent='Showing '+Math.min(matched.length,limit)+' of '+matched.length+' '+(section==='Phone Repairs'?'repair services':'listings');
$('#products').innerHTML=matched.slice(0,limit).map((p,i)=>{const repair=p.section==='Phone Repairs';return '<article class="card">'+media(p,'cmedia')+'<div class="cbody"><small>'+esc(p.category)+'</small><h3>'+esc(p.name)+'</h3><p>'+esc(p.description||p.unit)+'</p><div class="cfoot"><span>'+(repair?'Check &amp; quote first':'Price on request')+'</span><button class="add'+(cart[p.id]?' added':'')+'" type="button" data-add="'+p.id+'">'+icon(cart[p.id]?'badge-check':'plus')+(repair?'Request':'Enquire')+'</button></div></div></article>'}).join('')||'<p class="empty">Nothing matches “'+esc(query)+'”. Try another word, or ask on WhatsApp.</p>';
$('#more').hidden=matched.length<=limit;badge()}

function count(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function charge(el,n){const f=Math.min(n,5)/5;el.style.width='calc('+(f*100)+'% - '+(f*5)+'px)'}
function badge(){const n=count();$('#basket-count').textContent=n;charge($('#basket-fill'),n);document.querySelectorAll('[data-repair]').forEach(b=>{const p=items.find(x=>x.name===b.dataset.repair);b.classList.toggle('added',!!(p&&cart[p.id]))})}
let toastTimer=0;
function toast(p){const t=$('#toast'),n=count();$('#toast-text').innerHTML=esc(p.name)+' added<small>'+n+' item'+(n===1?'':'s')+(n>=5?' · fully charged, send it':' · send when ready')+'</small>';t.hidden=false;requestAnimationFrame(()=>charge($('#toast-fill'),n));clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},4000)}
function addItem(pid,btn){if(order){openCart();return}cart[pid]=(cart[pid]||0)+1;badge();bump();const p=items[+pid];if(btn&&btn.classList.contains('add')){btn.classList.add('added');btn.innerHTML=icon('badge-check')+(p.section==='Phone Repairs'?'Request':'Enquire')}$('#basket-status').textContent=p.name+' added to your enquiry list.';toast(p)}
function bump(){basket.classList.remove('bump');void basket.offsetWidth;basket.classList.add('bump')}
function jump(sec,cat){section=sec;category=cat||'All';query='';const qi=$('#query');if(qi)qi.value='';limit=12;render();$('#catalog').scrollIntoView({block:'start'})}

// Enquiry drawer + delivery demo
function resetProof(){if(proofURL)URL.revokeObjectURL(proofURL);proofURL=null}
function openCart(){$('#toast').hidden=true;renderCart();if(!checkout.open)checkout.showModal()}
function renderCart(){
const selected=items.filter(p=>cart[p.id]);
$('#cartlines').innerHTML=selected.length?selected.map(p=>'<div class="line"><span>'+esc(p.name)+'<br><small>'+esc(p.unit||'')+'</small></span><span class="qty"><button type="button" data-minus="'+p.id+'" aria-label="Remove one">−</button>'+cart[p.id]+'<button type="button" data-plus="'+p.id+'" aria-label="Add one">+</button></span></div>').join(''):'<div class="empty-cart">Your enquiry list is empty.<br>Tap <b>Enquire</b> on any item to add it.</div>';
const j=$('#journey');
if(!order){j.innerHTML=selected.length?'<select id="method" aria-label="Pickup or delivery"><option>Store pickup</option><option>Doorstep delivery in Nsukka</option></select><div class="stack"><a class="btn btn-volt" id="send-wa" target="_blank" rel="noopener noreferrer" href="#">'+icon('message-circle')+'Send list on WhatsApp</a><button class="btn btn-line" type="button" id="start-order">'+icon('truck')+'Try the delivery demo</button></div><p class="fine">WhatsApp opens with your list typed out. Nothing is ordered or paid here; Chidex confirms prices and delivery fees.</p>':'<div class="stack"><button class="btn btn-line" type="button" id="start-order" disabled>'+icon('truck')+'Try the delivery demo</button></div><p class="fine">Add at least one item to try the delivery demo.</p>';const s=$('#send-wa'),m=$('#method');if(s){const set=()=>s.href=waLink(cartText());set();m.onchange=set}return}
const steps=order.repair?['Request received','Rider sent to collect the phone','Phone collected','Repair completed','Out for return','Delivered']:['Order received','Packing your items','Out for delivery','Delivered'];const last=steps.length-1;
j.innerHTML='<div class="step"><strong>'+esc(order.ref)+'</strong><p>'+esc(steps[order.stage])+'</p><small>Demo only · '+esc(order.method)+'</small></div>'+steps.map((s,i)=>'<div class="line"><span>'+esc(s)+'</span><small class="'+(i<=order.stage?'done':'')+'">'+(i<=order.stage?'✓ Done':'Pending')+'</small></div>').join('');
if(order.stage<last-1){j.innerHTML+='<div class="stack"><button id="advance" class="btn btn-dark" type="button">Simulate next stage</button></div>';return}
if(order.stage===last){j.innerHTML+='<p class="fine">Demo delivery completed. The photo stayed in this browser only.</p><div class="stack"><button id="new-order" class="btn btn-line" type="button">Start again</button></div>';return}
j.innerHTML+='<p class="fine">Take a photo of the package at the door. Don’t photograph faces, IDs or private spaces.</p><label><input type="checkbox" id="consent"> I have permission to photograph this sample package.</label><p><input id="camera" type="file" accept="image/*" capture="environment"></p><img id="proof" class="proof" alt="Local proof preview" hidden><p id="photo-status" class="fine" role="status"></p><div class="stack"><button id="complete" class="btn btn-volt" type="button" disabled>Complete demo delivery</button></div>';
const camera=$('#camera'),consent=$('#consent'),complete=$('#complete');const ready=()=>complete.disabled=!(consent.checked&&proofURL);
camera.onchange=()=>{resetProof();const f=camera.files[0];if(f&&f.type.startsWith('image/')&&f.size<=15*1024*1024){proofURL=URL.createObjectURL(f);const im=$('#proof');im.src=proofURL;im.hidden=false;$('#photo-status').textContent='Photo preview ready; nothing is uploaded.'}else{$('#proof').hidden=true;$('#photo-status').textContent='Choose an image up to 15 MB.'}ready()};consent.onchange=ready}

// Photo viewer
async function zoom(key){const p=photos[key];if(!p)return;const fallback=()=>{const f=document.createElement('img');f.src=img(key);f.alt=p[2];$('#viewer-figure').replaceChildren(f);$('#credit').textContent=p[3]?p[2]+' · AI-generated illustration, not a photo of Chidex':p[2]+' · photographed at Chidex';if(!viewer.open)viewer.showModal()};
try{const {default:PhotoSwipe}=await import('/vendor/photoswipe/photoswipe.esm.min.js');const keys=Object.keys(photos);const slides=keys.map(k=>({src:img(k),width:photos[k][0],height:photos[k][1],alt:photos[k][2]}));const pswp=new PhotoSwipe({dataSource:slides,index:keys.indexOf(key),showHideAnimationType:'fade',bgOpacity:.92});pswp.init()}catch{fallback()}}

// Events
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.zoom){zoom(d.zoom);return}
if(d.jump){jump(d.jump,d.cat);return}
if(d.section){section=d.section;category='All';limit=12;render();return}
if(d.category){category=d.category;limit=12;render();return}
if(d.add!==undefined){addItem(d.add,b);return}
if(d.repair){const p=items.find(x=>x.name===d.repair);if(p)addItem(p.id,b);return}
if(d.plus!==undefined&&!order){cart[d.plus]=(cart[d.plus]||0)+1;renderCart();badge();return}
if(d.minus!==undefined&&!order){cart[d.minus]=Math.max(0,(cart[d.minus]||0)-1);if(!cart[d.minus])delete cart[d.minus];renderCart();badge();render();return}
if(b.id==='start-order'){if(!Object.keys(cart).length)return;order={ref:'DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase(),stage:0,repair:items.some(p=>cart[p.id]&&p.section==='Phone Repairs'),method:($('#method')||{}).value||'Store pickup'};renderCart();return}
if(b.id==='advance'){order.stage++;renderCart();return}
if(b.id==='complete'&&proofURL&&$('#consent').checked){order.stage++;resetProof();renderCart();return}
if(b.id==='new-order'){order=null;cart={};resetProof();renderCart();badge();render()}});
basket.onclick=openCart;
$('#toast-open').onclick=openCart;
$('#try-delivery').onclick=openCart;
$('#close-checkout').onclick=()=>checkout.close();
$('#close-viewer').onclick=()=>viewer.close();
[checkout,viewer].forEach(dl=>dl.addEventListener('click',e=>{if(e.target===dl)dl.close()}));
$('#query').addEventListener('input',e=>{query=e.target.value;limit=12;render()});
$('#sort').addEventListener('change',e=>{sort=e.target.value;render()});
$('#more').onclick=()=>{limit+=12;render()};
document.querySelectorAll('[data-nav-section]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();jump(link.dataset.navSection,'All')}));

// 3D hero (three.js), loaded after the page is interactive. Photo collage stays as the fallback.
function hero3d(){const el=$('#hero3d'),art=$('#hero-art');if(!el||!art)return;const saveData=navigator.connection&&navigator.connection.saveData;let gl=null;try{gl=document.createElement('canvas').getContext('webgl2')}catch{}if(!gl||saveData)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const go=()=>import('/chidex/hero3d.js').then(m=>{m.mount(el,{reduced});requestAnimationFrame(()=>art.classList.add('is-3d'))}).catch(()=>{});('requestIdleCallback' in window)?requestIdleCallback(go,{timeout:1500}):setTimeout(go,300)}

featured();render();wireWA();hero3d();
})();
