(function(){
'use strict';
const D=window.JANSEVA,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const today=new Date().toLocaleDateString('en-CA'),live=x=>(!x.start||x.start<=today)&&(!x.end||x.end>=today);
const fmt=(d,o)=>new Date(d+'T12:00').toLocaleDateString('en-IN',o||{day:'numeric',month:'short',year:'numeric'});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const page=n=>`<a href="${slug(n)}.html" data-next="${esc(n)}">${esc(n)}</a>`,here=(n,h)=>`<a href="${h}">${n}</a>`;
const sample=x=>x.sample?'<span class="tag">Sample</span>':'';
const fin=D.products.filter(p=>p.type==='finance'),sav=D.products.filter(p=>p.type==='save');

/* navigation: one source for header, mobile menu and footer */
const NAV=[['About',['Vision & Mission','Values','History & Milestones','Board of Directors','Management Team'].map(page)],['How we work','#how'],['Save & invest',sav.map(p=>page(p.name))],['Ethical finance',fin.map(p=>page(p.name))],['Updates',['Schemes','Circulars & Notices','Information Updates','Election Results','AGM Notices','Brochures','Fatwa on Murabaha','Fatwa on Service Charge'].map(page)],['Events','#news'],['Branches','#branches'],['Reach us','reach-us.html']];
$('#nav').innerHTML=NAV.map(([n,v],i)=>Array.isArray(v)?`<div class="drop"><button aria-expanded="false" aria-controls="m${i}">${esc(n)}</button><div class="menu" id="m${i}">${v.join('')}</div></div>`:v[0]==='#'?here(n,v):page(n)).join('');
$('#menuBody').innerHTML=NAV.map(([n,v])=>Array.isArray(v)?`<details name="mm"><summary>${esc(n)}</summary>${v.join('')}</details>`:`<a class="m1" href="${v}"${v[0]==='#'?'':` data-next="${n}"`}>${n}</a>`).join('')+'<div class="btns"><a class="btn" href="request-finance.html" data-next="Request finance">Request finance</a><a class="btn line" href="request-to-invest.html" data-next="Request to invest">Request to invest</a><a class="btn line" data-member>Become a member</a></div>';
$('#footNav').innerHTML=NAV.filter(x=>Array.isArray(x[1])).map(([n,v])=>`<div><b>${esc(n)}</b>${v.join('')}</div>`).join('');
$$('[data-member]').forEach(a=>{a.href=D.contact.member;a.target='_blank';a.rel='noopener'});
const shut=()=>$$('.drop>[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
$$('.drop>button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const o=b.getAttribute('aria-expanded')==='true';shut();b.setAttribute('aria-expanded',String(!o))}));
document.addEventListener('click',shut);

/* dialogs and pages that come after approval */
const menu=$('#menu'),search=$('#search'),next=$('#next');
$('#openMenu').onclick=()=>menu.showModal();
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});
function tell(t,b){$('#nT').textContent=t;$('#nB').textContent=b;if(!next.open)next.showModal()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-next]');if(!a)return;e.preventDefault();shut();[menu,search].forEach(d=>d.open&&d.close());tell(a.dataset.next,(a.dataset.info?a.dataset.info+' ':'')+'This page is not built yet. It will be made after you approve the homepage. Nothing has been sent.')});
$('#openCredits').onclick=e=>{e.preventDefault();tell('3D model credits','“Sewing Machine from India” by 3dmodelsmith and “Suzuki Carry Minivan” by ProPolyModels, both on Sketchfab, licensed CC BY 4.0 and modified for this website. Shelf, cartons, crates, table, clipboard and oak texture from Poly Haven, CC0.')};

/* content lists */
const nt=D.notice;if(nt&&nt.text&&live(nt)){$('#notice').innerHTML=sample(nt)+esc(nt.text);$('#notice').hidden=false}
for(const[k,l,f]of[['finance',fin,'Request finance'],['save',sav,'Request to invest']])$(`[data-list=${k}]`).innerHTML=l.map(p=>`<li><a href="${slug(p.name)}.html" data-next="${esc(p.name)}"><b>${esc(p.name)}</b><span>${esc(p.line)}</span></a></li>`).join('');
const sc=D.schemes.filter(s=>!s.start||s.start<=today).filter(live);
if(sc.length){$('#schemes').hidden=false;$('#schemeList').innerHTML=sc.map(s=>`<article class="scheme"><div>${sample(s)}<h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p></div><dl><div><dt>For</dt><dd>${esc(s.who)}</dd></div><div><dt>Benefit</dt><dd>${esc(s.benefit)}</dd></div><div><dt>Bring</dt><dd>${esc(s.docs)}</dd></div><div><dt>Closes</dt><dd>${fmt(s.end)}</dd></div></dl><a class="btn" href="request-finance.html" data-next="Request finance">Request this scheme</a></article>`).join('')}
const ev=D.events.filter(e=>e.date>=today).sort((a,b)=>a.date<b.date?-1:1).slice(0,2);
$('#evList').innerHTML=ev.map(e=>`<article class="ev"><time datetime="${e.date}">${fmt(e.date,{day:'numeric'})}<small>${fmt(e.date,{month:'short',year:'numeric'})}</small></time><div>${sample(e)}<h3>${esc(e.title)}</h3><p>${esc([e.time,e.venue,e.branch].join(', '))}</p></div></article>`).join('')||'<p>No events are planned at the moment.</p>';
const up=[...D.updates].sort((a,b)=>a.date<b.date?1:-1).slice(0,3);
$('#upList').innerHTML=up.map(u=>`<article class="up"><time datetime="${u.date}">${fmt(u.date)}</time><div>${sample(u)}${u.important?'<strong>Important. </strong>':''}${esc(u.kind)}${u.no?', '+esc(u.no):''}<h3>${esc(u.title)}</h3></div></article>`).join('');
$('#faqList').innerHTML=D.faqs.map((f,i)=>`<details${i===1?' open':''}><summary>${esc(f[0])}</summary><p>${f[1]}</p></details>`).join('');
const ld=o=>{const s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(o);document.head.append(s)},strip=h=>h.replace(/<[^>]+>/g,'').replace(/\[Confirm[^\]]*\]/g,'').trim();
ld({'@context':'https://schema.org','@type':'FAQPage',mainEntity:D.faqs.map(f=>({'@type':'Question',name:f[0],acceptedAnswer:{'@type':'Answer',text:strip(f[1])}}))});
ev.filter(e=>!e.sample).forEach(e=>ld({'@context':'https://schema.org','@type':'Event',name:e.title,startDate:e.date,location:{'@type':'Place',name:e.venue}}));

/* visitor switch: reorders the real page order, not only its look */
const saveSec=$('#save'),finBlock=$('#finBlock'),paths=$('#paths'),hb=$('#heroBtns');
function aud(v,user){
  document.body.dataset.aud=v;$$('[data-aud]').forEach(b=>b.tagName==='BUTTON'&&b.setAttribute('aria-pressed',String(b.dataset.aud===v)));
  const first=(p)=>{p.prepend($(`[data-for=${v}]`,p))};first(paths);first(hb);
  $$('.btn',hb).forEach((b,i)=>b.classList.toggle('line',i>0));
  v==='save'?finBlock.before(saveSec):finBlock.after(saveSec);
  const q=$('#barReq');q.dataset.next=v==='save'?'Request to invest':'Request finance';q.href=slug(q.dataset.next)+'.html';
  if(user)store.set('jv-aud',v);if(window.JScenes)JScenes.refresh();
}
$$('button[data-aud]').forEach(b=>b.onclick=()=>aud(b.dataset.aud,true));aud(store.get('jv-aud')==='save'?'save':'finance');

/* finance finder */
const Q=[['What do you need?',[['Buy stock','bridge','business-wholesale','A wholesaler checks a sack of grain in his shop'],['Buy equipment','asset','branch-field-visit','A workshop owner shows a blue lathe to a visitor'],['Grow my business','business','business-bakery','A baker loads a tray of bread rolls onto a rack'],['Buy a vehicle','vehicle','business-delivery','A man loads cartons into a white van'],['Start earning','empower','business-tailoring','A tailor sews blue cloth at his machine'],['Borrow as a group','shlg','branch-group','A women’s group sits in a circle with a register']]],['Which describes you best?',[['Starting up'],['Self-employed'],['Micro or small company'],['Group']]],['Do you have a supplier’s quotation?',[['Yes'],['Not yet']]]];
let ans=[];const fb=$('#findBody'),fi=$('#findImg');
function pic(o){const s='assets/img/'+o[2]+'.jpg';if(!fi.src.endsWith(s)){fi.src=s;fi.alt=o[3]}}
function find(focus){
  const n=ans.length;
  if(n<3)fb.innerHTML=`<div class="st"><span>Question ${n+1} of 3</span>${n?'<button data-back>Back</button>':''}</div><h2 tabindex="-1">${Q[n][0]}</h2><div class="opts">${Q[n][1].map((o,i)=>`<button data-o="${i}">${o[0]}</button>`).join('')}</div>${n===2?'<p class="fine">A quotation is the supplier’s written price for the item.</p>':''}`;
  else{const p=D.products.find(x=>x.id===Q[0][1][ans[0]][1]),v=ans.map((a,i)=>Q[i][1][a][0]);
    fb.innerHTML=`<div class="res"><div class="st"><span>A product to ask about</span><button data-back>Back</button></div><h2 tabindex="-1">${esc(p.name)}</h2><p>${esc(p.why)}</p><dl><div><dt>You need to</dt><dd>${v[0]}</dd></div><div><dt>You are</dt><dd>${v[1]}</dd></div><div><dt>Quotation</dt><dd>${v[2]}</dd></div></dl><div class="btns"><a class="btn big" href="request-finance.html?product=${p.id}" data-next="Request finance" data-info="The form will open with ${esc(p.name)} and your three answers filled in.">Request this finance</a><button class="btn big line" data-again>Start again</button></div><p class="fine">This is a suggestion, not an approval. All products are for members only.</p></div>`}
  if(focus)$('h2',fb).focus({preventScroll:true});
}
fb.addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(o){if(!ans.length)pic(Q[0][1][+o.dataset.o]);ans.push(+o.dataset.o);find(1)}else if(e.target.closest('[data-back]')){ans.pop();find(1)}else if(e.target.closest('[data-again]')){ans=[];find(1)}});
fb.addEventListener('pointerover',e=>{const o=e.target.closest('[data-o]');if(o&&!ans.length&&e.pointerType==='mouse')pic(Q[0][1][+o.dataset.o])});find();

/* branches */
const S3={};const bs=$('#brStates'),byState={};D.branches.forEach(b=>(byState[b.state]??=[]).push(b));const names=Object.keys(byState).sort((a,b)=>a.localeCompare(b));
function brList(q=''){const t=q.trim().toLowerCase();let c=0;bs.innerHTML=names.map(n=>{const l=byState[n].filter(b=>!t||(b.city+' '+b.state+' '+b.address).toLowerCase().includes(t));if(!l.length)return'';c+=l.length;return`<details data-s="${n}"${t?' open':''}><summary>${n}<span>${l.length}</span></summary>${l.map(b=>`<div class="br"><b>${esc(b.city)}</b><p>${esc(b.address)}</p><a href="tel:${b.phone?'+91'+b.phone.replace(/\D/g,'').replace(/^0/,''):D.contact.tel}">${b.phone||/head office/.test(b.city)?'Call':'Call head office'}</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address+', '+b.city.split(',')[0]+', '+b.state)}">Directions</a></div>`).join('')}</details>`}).join('');
 $('#brCount').innerHTML=c?`${c} ${c===1?'address':'addresses'} listed. <span class="cf">[Confirm full list with Society]</span>`:'No branch matches. Try a nearby city, or call head office on 022 22818178.'}
brList();let bt;$('#brq').addEventListener('input',e=>{clearTimeout(bt);bt=setTimeout(()=>brList(e.target.value),120)});
let quiet=false;function pickState(n){quiet=true;$('#brq').value='';brList();$$('details',bs).forEach(d=>d.open=d.dataset.s===n);S3.map&&S3.map.lift(n);const d=$(`[data-s="${n}"]`,bs),y=d.getBoundingClientRect();if(y.top<80||y.top>innerHeight*.7)scrollTo({top:scrollY+y.top-120});setTimeout(()=>quiet=false,60)}
bs.addEventListener('toggle',e=>{if(quiet||$('#brq').value)return;if(e.target.open){$$('details[open]',bs).forEach(d=>d!==e.target&&(d.open=false));S3.map&&S3.map.lift(e.target.dataset.s)}else if(!$('details[open]',bs))S3.map&&S3.map.lift(null)},true);

/* documents */
const docs=$('#docs');docs.innerHTML=D.docs.map((d,i)=>`<div><button aria-expanded="false" data-d="${i}">${esc(d.title)}</button><div class="d" hidden>${esc(d.desc)}${d.file?`<br><a href="${d.file}" target="_blank">View</a> <a href="${d.file}" download>Download</a>`:'<em>The PDF will be added when the Society supplies it.</em>'}</div></div>`).join('');
function pickDoc(i){$$('button',docs).forEach((b,k)=>{const o=k===i&&b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(o));b.nextElementSibling.hidden=!o});S3.desk&&S3.desk.pick(i)}
docs.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)pickDoc(+b.dataset.d)});

/* search */
const IDX=[...D.products.map(p=>['Product',p.name,p.line,slug(p.name)+'.html']),...D.branches.map(b=>['Branch',b.city,b.address,'#branches',b.state]),...D.docs.map((d,i)=>['Document',d.title,d.desc,'#checks']),...D.faqs.map(f=>['Question',f[0],strip(f[1]),'#questions']),...D.schemes.map(s=>['Scheme',s.name+(s.sample?' (sample)':''),s.summary,'#schemes']),...D.updates.map(u=>[u.kind,u.title+(u.sample?' (sample)':''),'','#news']),...D.events.map(u=>['Event',u.title+(u.sample?' (sample)':''),u.text,'#news'])];
const sq=$('#sq'),sr=$('#sRes');
function find2(){const t=sq.value.trim().toLowerCase();const l=t?IDX.map(x=>[x[1].toLowerCase().includes(t)?0:(x[2]+' '+(x[4]||'')).toLowerCase().includes(t)?1:9,x]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,9).map(x=>x[1]):IDX.slice(0,6);
 sr.innerHTML=l.map(x=>`<a href="${x[3]}"${x[3][0]==='#'?'':` data-next="${esc(x[1])}"`}${x[4]?` data-st="${x[4]}"`:''}><span>${x[0]}</span><b>${esc(x[1])}</b></a>`).join('')||'<p>Nothing found. Try a product, a city or “fatwa”.</p>'}
const openS=()=>{if(search.open)return;sq.value='';find2();search.showModal();sq.focus()};$('#openSearch').onclick=openS;sq.addEventListener('input',find2);sq.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();search.close()}});
sr.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;search.close();if(a.dataset.st)setTimeout(()=>pickState(a.dataset.st),50)});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openS()}if(e.key==='Escape')shut()});

/* hero bill: lines run from each bill row to the asset. Works with the still image too */
const scene=$('#scene'),wires=$('#wires'),stageEl=$('.stage'),bRows=$$('#bill dl>div');bRows.forEach((r,i)=>r.style.setProperty('--i',i));
const ITEMS={machine:['Sewing machine for your workshop','A treadle sewing machine with a wooden stool'],van:['Delivery van for your business','A small white delivery van'],stock:['Stock for your shop','Shop shelves with cartons and crates']};
const ANCH={"hero-machine": [[0.655, 0.16], [0.6, 0.209], [0.771, 0.291], [0.66, 0.552], [0.647, 0.726]], "hero-van": [[0.674, 0.389], [0.752, 0.494], [0.714, 0.609], [0.748, 0.691], [0.724, 0.833]], "hero-stock": [[0.64, 0.209], [0.627, 0.385], [0.633, 0.556], [0.785, 0.661], [0.781, 0.793]]};let asset='machine',cur3=null;
wires.innerHTML=bRows.map((_,i)=>`<path pathLength="1" style="--i:${i}"/><circle r="4.5" style="--i:${i}"/>`).join('');const wp=$$('path',wires),wc=$$('circle',wires);
let geo=null;function measure(){const s=scene.getBoundingClientRect(),c=stageEl.getBoundingClientRect(),nar=innerWidth<768;geo={nar,x:c.left-s.left,y:c.top-s.top,w:c.width,h:c.height,rows:bRows.map(r=>{const b=r.getBoundingClientRect();return[b.left-s.left-(nar?0:12),b.top-s.top+b.height/2]}),top:$('#bill').getBoundingClientRect().top-s.top,l:$('#bill').getBoundingClientRect().left-s.left}}
function wire(a){if(!geo)measure();a.forEach((p,i)=>{const x=geo.x+p[0]*geo.w,y=geo.y+p[1]*geo.h;const off=geo.nar&&i>0;wp[i].style.display=wc[i].style.display=off?'none':'';if(off)return;let d;if(geo.nar){const tx=geo.l+geo.w*.86;d=`M${tx} ${geo.top}C${tx} ${geo.top-geo.h*.4} ${x+geo.w*.2} ${y} ${x} ${y}`}else{const[rx,ry]=geo.rows[i],m=(rx-x)*.5;d=`M${rx} ${ry}C${rx-m} ${ry} ${x+m} ${y} ${x} ${y}`}wp[i].setAttribute('d',d);wc[i].setAttribute('cx',x);wc[i].setAttribute('cy',y)})}
const rewire=()=>{geo=null;wire(cur3||ANCH['hero-'+asset])};new ResizeObserver(rewire).observe(scene);document.fonts&&document.fonts.ready.then(rewire);
$$('.swap button').forEach(b=>b.onclick=()=>{asset=b.dataset.asset;$$('.swap button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#billItem').textContent=ITEMS[asset][0];const im=$('#heroStill');im.src=`assets/stills/hero-${asset}.webp`;im.alt=ITEMS[asset][1];if(S3.hero)S3.hero.show(asset,true).then(rewire);else rewire()});

/* 3D: only on capable devices, only near the screen. Add ?3d=off to see the still version */
function can3d(){if(/[?&]3d=on/.test(location.search))return true;if(/[?&]3d=off/.test(location.search)||matchMedia('(prefers-reduced-motion:reduce)').matches)return false;const n=navigator;if(n.connection&&(n.connection.saveData||/2g/.test(n.connection.effectiveType||'')))return false;if(n.deviceMemory&&n.deviceMemory<3)return false;try{const c=document.createElement('canvas').getContext('webgl2');if(!c)return false;const x=c.getExtension('WEBGL_lose_context');x&&x.loseContext();return true}catch(e){return false}}
if(can3d())$('#how').classList.add('is-3d');
let lib;const load=()=>lib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/scenes.js';s.onload=ok;s.onerror=no;document.head.append(s)});
function near(el,fn){const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const h=el.closest('[data-3d]');load().then(fn).then(()=>{h.classList.add('is-3d')}).catch(err=>{console.warn('3D scene off:',err&&err.message);h.classList.remove('is-3d')})},{rootMargin:'700px 0px'});io.observe(el)}
function start(){if(!can3d())return;
  near($('#heroCanvas'),async()=>{S3.hero=await JScenes.hero($('#heroCanvas'),{asset,onAnchors:(a)=>{cur3=a;wire(a)}});if(asset!=='machine')S3.hero.show(asset)});
  near($('#storyCanvas'),async()=>{const li=$$('#how li');S3.story=await JScenes.story($('#storyCanvas'),{section:$('#how'),onStep:i=>li.forEach((l,k)=>l.classList.toggle('on',k===i))});JScenes.refresh()});
  near($('#deskCanvas'),async()=>{S3.desk=await JScenes.desk($('#deskCanvas'),{docs:D.docs,onPick:pickDoc});const i=$$('button',docs).findIndex(b=>b.getAttribute('aria-expanded')==='true');if(i>=0)S3.desk.pick(i)});
  near($('#mapCanvas'),async()=>{const tip=$('#mapTip');S3.map=await JScenes.map($('#mapCanvas'),{branches:D.branches,onPick:pickState,onHover:(n,e)=>{tip.hidden=!n;if(n){const b=$('.map').getBoundingClientRect(),c=byState[n].length;tip.textContent=`${n}, ${c} ${c===1?'branch':'branches'}`;tip.style.left=e.clientX-b.left+'px';tip.style.top=e.clientY-b.top+'px'}}});const o=$('details[open]',bs);o&&S3.map.lift(o.dataset.s)});
}
const idle=window.requestIdleCallback||(f=>setTimeout(f,200));
if(document.readyState==='complete')idle(start);else addEventListener('load',()=>idle(start));
})();
