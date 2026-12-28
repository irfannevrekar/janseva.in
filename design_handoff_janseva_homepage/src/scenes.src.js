import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const INK='#0B2A42',BLUE='#479FDA',GOLD='#E0A526',BASE=window.JS_BASE||'assets/';
const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
const cache={};
const glb=n=>cache[n]??=loader.loadAsync(BASE+'models/'+n+'.glb').then(g=>g.scene);
// clone a model, scale it to a height, stand it on y=0 and centre it
async function model(n,h,ry=0){
  const s=(await glb(n)).clone(true),g=new T.Group();s.rotation.y=ry;g.add(s);
  let b=new T.Box3().setFromObject(s);const k=h/(b.max.y-b.min.y);s.scale.multiplyScalar(k);
  b=new T.Box3().setFromObject(s);const c=b.getCenter(new T.Vector3());s.position.x-=c.x;s.position.z-=c.z;s.position.y-=b.min.y;
  s.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  g.userData.size=b.getSize(new T.Vector3());return g;
}
function stage(canvas,{fov=28,span=4,env=.75,sun=2.1}={}){
  const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:!!window.JS_SNAP});
  r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.6:2));
  r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.05;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
  const s=new T.Scene();const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=env;
  const cam=new T.PerspectiveCamera(fov,1,.1,60);
  const l=new T.DirectionalLight('#fff6e8',sun);l.position.set(-3.2,5.5,3.6);l.castShadow=true;l.shadow.mapSize.set(innerWidth<800?1024:2048,innerWidth<800?1024:2048);
  Object.assign(l.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.5,far:20});l.shadow.radius=7;l.shadow.normalBias=.02;l.shadow.bias=-.0004;s.add(l,l.target);
  s.add(new T.HemisphereLight('#ffffff','#cfe3f1',.9));
  const st={r,s,cam,l,visible:false,dirty:true,onFrame:null,view:null};
  let raf=0;
  const frame=()=>{raf=0;if(!st.visible)return;const more=st.onFrame?st.onFrame():false;if(st.dirty||more){st.dirty=false;r.render(s,cam);st.after&&st.after();window.JS_FRAMES=(window.JS_FRAMES||0)+1;}if(more||st.dirty)raf=requestAnimationFrame(frame);};
  st.wake=()=>{st.dirty=true;raf||=requestAnimationFrame(frame);};
  st.size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;if(st.view){const[a,b]=st.view(w,h);cam.setViewOffset(w,h,a,b,w,h);}cam.updateProjectionMatrix();st.wake();};
  new ResizeObserver(st.size).observe(canvas);
  new IntersectionObserver(([e])=>{st.visible=e.isIntersecting;if(st.visible)st.wake();},{rootMargin:'80px'}).observe(canvas);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.closest('[data-3d]')?.classList.remove('is-3d');});
  return st;
}
function floor(o=.2,size=40){const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.ShadowMaterial({color:INK,opacity:o}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m;}
let blobTex;
function blob(w,d,o=.34){if(!blobTex){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(11,42,66,.9)');g.addColorStop(.55,'rgba(11,42,66,.35)');g.addColorStop(1,'rgba(11,42,66,0)');x.fillStyle=g;x.fillRect(0,0,128,128);blobTex=new T.CanvasTexture(c);}
  const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:blobTex,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.003;return m;}
async function machine(h=1.5,ry=0){const g=await model('machine',h,ry),z=g.userData.size;g.add(blob(z.x*1.25,z.z*1.2,.3));return g;}
async function van(l=2.9,ry=0){const g=await model('van',l*.443,0);const z=g.userData.size;g.traverse(o=>{if(o.isMesh&&o.material&&!o.material.userData.done){const m=o.material;m.userData.done=1;if(/Palette/.test(m.name)&&!m.transparent){m.color.multiplyScalar(1.35);m.envMapIntensity=1.2;}}});g.add(blob(z.x*1.35,z.z*1.12,.6));const o=new T.Group();g.rotation.y=ry;o.add(g);o.userData.size=z;return o;}
async function stock(h=1.75){
  const g=new T.Group(),sh=await model('shelf',h);g.add(sh);const z=sh.userData.size,W=z.x;
  const ct=await model('carton',h*.135),cr=await model('crate',h*.115);const cs=ct.userData.size;
  const lv=[.028,.262,.497,.731].map(v=>v*h);
  const put=(m,x,y,zz,ry,k=1)=>{const c=m.clone(true);c.position.set(x,y,zz);c.rotation.y=ry;c.scale.setScalar(k);g.add(c);};
  put(ct,-W*.3,lv[0],0,.05,1.25);put(ct,W*.02,lv[0],.01,-.06,1.2);put(ct,W*.31,lv[0],0,.1,1.15);
  put(cr,-W*.24,lv[1],.02,0,1.1);put(cr,W*.23,lv[1],.02,.04,1.1);
  put(ct,-W*.31,lv[2],0,-.08,1.1);put(ct,-W*.02,lv[2],.02,.12,1);put(ct,W*.3,lv[2],0,1.6,1.05);
  put(cr,-W*.23,lv[3],.02,.03,1.1);put(ct,W*.24,lv[3],0,.08,1.2);
  put(cr,W*.95,0,.3,.35,1.7);put(cr,W*.95,h*.19,.3,.28,1.7);put(ct,-W*.88,0,.34,-.4,1.7);
  g.add(blob(W*3,z.z*3.2,.35));return g;
}
const project=(v,cam)=>{const p=v.clone().project(cam);return[(p.x+1)/2,(1-p.y)/2];};

/* 1. HERO ------------------------------------------------------------ */
const HERO={
  machine:{make:async()=>{const g=await machine(1.9,0);g.rotation.y=.42;return g;},pts:[[.47,1.74,0],[.3,1.62,.1],[.8,1.42,.2],[.5,.72,0],[.42,.4,.55]]},
  van:{make:()=>van(2.75,-.95),pts:[[.5,1.2,.4],[.72,.95,.45],[.6,.7,.6],[.7,.5,.6],[.62,.2,.75]]},
  stock:{make:async()=>{const g=await stock(1.85);g.rotation.y=.32;g.position.x=-.1;return g;},pts:[[.42,1.62,.1],[.38,1.18,.15],[.4,.75,.2],[.85,.5,.3],[.8,.25,.6]]}
};
export async function hero(canvas,{asset='machine',tilt=true,onAnchors}={}){
  const st=stage(canvas,{fov:26,span:2.6});const root=new T.Group();st.s.add(root,floor(.17));
  st.cam.position.set(0,1.8,5.6);st.cam.lookAt(0,.86,0);
  const have={};let cur=null;const ptr={x:0,y:0,cx:0,cy:0};const off={r:0};
  const load=async n=>{have[n]??=await HERO[n].make();return have[n];};
  const anchors=()=>{root.updateMatrixWorld();return HERO[cur].pts.map(p=>project(new T.Vector3(...p).applyMatrix4(root.matrixWorld),st.cam));};
  st.after=()=>cur&&onAnchors&&onAnchors(anchors(),ptr.cx,ptr.cy);
  st.onFrame=()=>{ptr.cx+=(ptr.x-ptr.cx)*.07;ptr.cy+=(ptr.y-ptr.cy)*.07;root.rotation.y=ptr.cx*.13+off.r;root.rotation.x=ptr.cy*.03;return Math.abs(ptr.x-ptr.cx)+Math.abs(ptr.y-ptr.cy)>.002;};
  const show=async(n,anim)=>{const m=await load(n);if(cur===n)return;Object.values(have).forEach(o=>root.remove(o));root.add(m);cur=n;if(anim){off.r=-.22;gsap.to(off,{r:0,duration:.7,ease:'power3.out',onUpdate:st.wake});}st.wake();};
  await show(asset);st.size();
  if(tilt&&matchMedia('(hover:hover) and (pointer:fine)').matches){const z=canvas.closest('[data-tilt]')||canvas;z.addEventListener('pointermove',e=>{const b=z.getBoundingClientRect();ptr.x=((e.clientX-b.left)/b.width-.5)*2;ptr.y=((e.clientY-b.top)/b.height-.5)*2;st.wake();});z.addEventListener('pointerleave',()=>{ptr.x=ptr.y=0;st.wake();});}
  return{show,st,anchors};
}

/* paper sheets ------------------------------------------------------- */
function sheetTexture(draw,w=724,h=1024){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fffdf8';x.fillRect(0,0,w,h);x.fillStyle=INK;x.strokeStyle=INK;x.textBaseline='alphabetic';draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}
const font=(x,s,w=500)=>{x.font=`${w} ${s}px "Anek Latin",sans-serif`;};
function rows(x,list,y,step,w,m=56){list.forEach(([a,b],i)=>{const yy=y+i*step;font(x,35,500);x.fillText(a,m,yy);font(x,37,700);wrap(x,b,w*.44,yy,w-w*.44-m,40);x.globalAlpha=.35;x.lineWidth=1.5;x.beginPath();x.moveTo(m,yy+step-38);x.lineTo(w-m,yy+step-38);x.stroke();x.globalAlpha=1;});}
function wrap(x,t,X,y,W,lh){let l='';for(const w of t.split(' ')){if(x.measureText(l+w).width>W&&l){x.fillText(l.trim(),X,y);y+=lh;l='';}l+=w+' ';}x.fillText(l.trim(),X,y);return y;}
function billDraw(title,list,foot){return(x,w,h)=>{x.lineWidth=3;x.strokeRect(30,30,w-60,h-60);x.lineWidth=1.2;x.strokeRect(40,40,w-80,h-80);font(x,66,700);x.fillText(title,60,126);font(x,27,400);x.fillText('Janseva Cooperative Credit Society Ltd.',60,170);x.lineWidth=3;x.beginPath();x.moveTo(40,204);x.lineTo(w-40,204);x.stroke();rows(x,list,276,124,w,60);font(x,24,400);wrap(x,foot,60,h-92,w-120,30);};}
function sheet(tex,h=1,bend=.05){const w=h*.707,g=new T.PlaneGeometry(w,h,14,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/w,v=p.getY(i)/h;p.setZ(i,bend*h*(u*u*.9+Math.max(0,-v-.25)*(u+.5)*.9));}g.computeVertexNormals();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,roughness:.92,side:T.DoubleSide,envMapIntensity:.8}));m.castShadow=m.receiveShadow=true;return m;}
const FACT_BILL=[['Item','Sewing machine'],['Cost price','Shown to you'],['Our margin','Agreed before you sign'],['Total price','Fixed in writing'],['Interest','None']];

/* 2. STORY ----------------------------------------------------------- */
export async function story(canvas,{section,onStep,still}={}){
  await document.fonts.load('600 30px "Anek Latin"');
  const st=stage(canvas,{fov:30,span:3.6});const{s,cam,l}=st;s.add(floor(.17,60));
  st.view=(w,h)=>w>900?[-w*.2,0]:[0,h*.11];
  const [tb,cl,sh,mc]=await Promise.all([model('table',.78),model('clip',.045),stock(1.8),machine(1.3)]);
  tb.rotation.y=.12;tb.add(blob(2.4,1.3,.3));s.add(tb);
  cl.scale.set(2,.5,2);cl.position.set(.1,.782,.05);cl.rotation.y=-.18;s.add(cl);
  const req=sheet(sheetTexture(billDraw('Request',[['I need','A sewing machine'],['For','My tailoring work'],['Supplier','Quotation attached'],['Pay over','To be agreed']],'This is a request, not an approval.')),.6,.02);
  req.rotation.set(-Math.PI/2,0,-.18);req.position.set(.105,.803,.085);s.add(req);
  sh.position.set(6.2,0,-.75);sh.rotation.y=-.12;s.add(sh);
  const bill=sheet(sheetTexture(billDraw('Open bill',FACT_BILL,'Illustration of a Murabaha sale. Terms apply.')),1.12,.035);
  bill.position.set(12.98,.56,.42);bill.rotation.set(-.13,-.2,0,'YXZ');s.add(bill);const bb=blob(1,.4,.45);bb.position.x=12.98;bb.position.z=.45;s.add(bb);
  s.add(mc);mc.rotation.y=.35;
  const ring=new T.Mesh(new T.RingGeometry(.83,.855,96),new T.MeshBasicMaterial({color:GOLD}));ring.rotation.x=-Math.PI/2;ring.position.y=.006;s.add(ring);
  const V=(a,b,c)=>new T.Vector3(a,b,c);
  const curve=new T.CatmullRomCurve3([V(-3,.012,1.5),V(-1.5,.012,1.35),V(-.4,.012,.95),V(.9,.012,1),V(2.1,.012,1.75),V(3,.012,1.1),V(3.4,.012,-.1),V(4.2,.012,.1),V(5.2,.012,1.15),V(6.5,.012,1.25),V(7.9,.012,1.75),V(8.9,.012,1.1),V(9.3,.012,0),V(10.1,.012,.2),V(11.2,.012,1.2),V(12.6,.012,1.15),V(14.4,.012,1.5)]);
  const SEG=420,RAD=6,tube=new T.Mesh(new T.TubeGeometry(curve,SEG,.017,RAD),new T.MeshStandardMaterial({color:BLUE,roughness:.45}));s.add(tube);
  const path=[[5.55,.35],[7.9,.75],[9.3,.35],[11.75,.1]].map(p=>V(p[0],0,p[1]));const mpath=new T.CatmullRomCurve3(path);
  const P=[{p:V(1.15,2.35,3.75),t:V(.05,.66,0)},{p:V(6.9,1.6,5.4),t:V(6,.78,0)},{p:V(12.75,1.45,4.9),t:V(12.2,.66,0)}];
  const cp=new T.CatmullRomCurve3([P[0].p,V(3.6,2.5,5.6),P[1].p,V(9.6,2.2,6.3),P[2].p]),ctg=new T.CatmullRomCurve3([P[0].t,V(3,.5,0),P[1].t,V(9.1,.5,0),P[2].t]);
  // hold at each stop, travel between
  const ease=t=>t*t*(3-2*t),map=p=>p<.12?0:p<.42?ease((p-.12)/.3)*.5:p<.56?.5:p<.88?.5+ease((p-.56)/.32)*.5:1;
  const pr={v:0};
  const set=()=>{const u=map(pr.v),nar=cam.aspect<.9;cam.position.copy(cp.getPoint(u));const t=ctg.getPoint(u);if(nar){cam.position.sub(t).multiplyScalar(2).add(t);}cam.lookAt(t);
    const m=Math.max(0,(u-.5)*2),q=mpath.getPoint(m);mc.position.copy(q);mc.rotation.y=.35+m*.1;ring.position.x=q.x;ring.position.z=q.z;
    l.position.set(t.x-3.2,5.5,3.8);l.target.position.set(t.x,0,0);
    tube.geometry.setDrawRange(0,Math.floor(SEG*Math.min(1,.2+u*.82))*RAD*6);st.wake();};
  st.onFrame=()=>false;set();st.size();set();
  if(section){ScrollTrigger.create({trigger:section,start:'top top',end:'bottom bottom',onUpdate:t=>{gsap.to(pr,{v:t.progress,duration:.45,ease:'power2.out',overwrite:true,onUpdate:set});onStep&&onStep(t.progress<.3?0:t.progress<.74?1:2);}});}
  return{st,go:v=>{pr.v=v;set();}};
}

/* 3. MAP ------------------------------------------------------------- */
export async function map(canvas,{branches,onPick,onHover,data}={}){
  const geo=data||await fetch(BASE+'data/india-states.json').then(r=>r.json());
  const st=stage(canvas,{fov:24,span:2.6,env:.55,sun:2.4});const{s,cam,l}=st;l.position.set(-3,4.2,1.2);l.shadow.radius=4;
  s.add(floor(.2));const K=.108,cx=82.6,cy=21.6,kx=.93,pos=(lo,la)=>[(lo-cx)*kx*K,(la-cy)*K];
  const active=new Set(branches.map(b=>b.state)),states={},root=new T.Group();root.rotation.x=-Math.PI/2;s.add(root);
  for(const[n,polys]of Object.entries(geo)){const g=new T.Group();g.name=n;const on=active.has(n);const mat=new T.MeshStandardMaterial({color:on?'#ffffff':'#d3e6f4',roughness:.72});
    for(const p of polys){const sp=new T.Shape(p[0].map(c=>new T.Vector2(...pos(...c))));const ge=new T.ExtrudeGeometry(sp,{depth:on?.075:.045,bevelEnabled:true,bevelThickness:.008,bevelSize:.0045,bevelOffset:-.0065,bevelSegments:2});const m=new T.Mesh(ge,mat);m.castShadow=m.receiveShadow=true;m.userData.state=n;g.add(m);
      const top=(on?.075:.045)+.0095,lg=new T.BufferGeometry().setFromPoints(p[0].map(c=>{const q=pos(...c);return new T.Vector3(q[0],q[1],top);}));g.add(new T.Line(lg,new T.LineBasicMaterial({color:INK,transparent:true,opacity:on?.34:.16})));}
    root.add(g);states[n]={g,mat,on};}
  const hg=new T.SphereGeometry(.021,18,14),sg=new T.CylinderGeometry(.0045,.0045,.085,8),hm=new T.MeshStandardMaterial({color:'#2F8BCB',roughness:.35}),sm=new T.MeshStandardMaterial({color:INK,roughness:.5});
  for(const b of branches){const q=pos(b.lng,b.lat),g=new T.Group(),h=new T.Mesh(hg,hm),k=new T.Mesh(sg,sm);k.rotation.x=Math.PI/2;k.position.z=.042;h.position.z=.092;h.castShadow=k.castShadow=true;g.add(h,k);g.position.set(q[0],q[1],.084);states[b.state]?.g.add(g);}
  st.view=()=>[0,0];
  const fit=()=>{const a=cam.aspect,d=Math.max(8.6,8.6*.86/a);cam.position.set(0,d*.95,d*.36);cam.lookAt(0,0,.06);st.wake();};
  new ResizeObserver(()=>requestAnimationFrame(fit)).observe(canvas);st.size();fit();
  let sel=null;const lift=n=>{if(sel===n)return;const old=states[sel];if(old){gsap.to(old.g.position,{z:0,duration:.45,ease:'power2.out',onUpdate:st.wake});old.mat.color.set('#ffffff');}sel=n;const c=states[n];if(c){gsap.to(c.g.position,{z:.2,duration:.6,ease:'power3.out',onUpdate:st.wake});c.mat.color.set('#b5daf3');}st.wake();};
  const rc=new T.Raycaster(),meshes=[];root.traverse(o=>o.isMesh&&o.userData.state&&meshes.push(o));
  const hit=e=>{const b=canvas.getBoundingClientRect();rc.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const h=rc.intersectObjects(meshes)[0];return h&&h.object.userData.state;};
  canvas.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const n=hit(e);canvas.style.cursor=active.has(n)?'pointer':'';onHover&&onHover(active.has(n)?n:null,e);});
  canvas.addEventListener('pointerleave',()=>onHover&&onHover(null));
  canvas.addEventListener('click',e=>{const n=hit(e);if(active.has(n))onPick&&onPick(n);});
  return{st,lift};
}

/* 4. DESK ------------------------------------------------------------ */
export async function desk(canvas,{docs,onPick}={}){
  await document.fonts.load('600 30px "Anek Latin"');
  const st=stage(canvas,{fov:26,span:2.4,sun:2.3,env:.6});const{s,cam,l}=st;l.position.set(-3.4,4.4,-.6);
  const tx=await new T.TextureLoader().loadAsync(BASE+'img/desk-oak.jpg');tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,3);tx.anisotropy=8;tx.rotation=Math.PI/2;
  const top=new T.Mesh(new T.PlaneGeometry(14,14),new T.MeshStandardMaterial({map:tx,roughness:.62,color:'#fff4e2'}));top.rotation.x=-Math.PI/2;top.receiveShadow=true;s.add(top);
  const D=(d)=>(x,w,h)=>{x.lineWidth=1.5;x.strokeRect(34,34,w-68,h-68);font(x,31,500);x.fillText('Janseva Cooperative Credit Society Ltd.',70,104);x.beginPath();x.moveTo(70,128);x.lineTo(w-70,128);x.stroke();font(x,70,700);let y=wrap(x,d.title,70,222,w-140,74);font(x,42,500);y+=80;for(const t of d.lines){y=wrap(x,t,70,y,w-140,54)+76;}if(!d.file){x.globalAlpha=.75;font(x,34,500);x.fillText('PDF to be supplied by the Society',70,h-78);x.globalAlpha=1;}};
  const L=[[-1.02,-.28,.16],[-.34,-.02,-.07],[.38,-.3,.1],[1.06,.02,-.13]];
  const items=docs.map((d,i)=>{const m=sheet(sheetTexture(D(d)),1,.012);m.userData.i=i;m.rotation.order='YXZ';const[x,z,r]=L[i];m.userData.home={x,y:.018+i*.003,z,rx:-Math.PI/2,ry:r};m.position.set(x,m.userData.home.y,z);m.rotation.set(-Math.PI/2,r,0);s.add(m);return m;});
  const cr=await model('clip',.045);cr.scale.setScalar(2.6);cr.position.set(-1.95,0,.1);cr.rotation.y=.35;s.add(cr);
  const fit=()=>{const k=Math.max(.74,1.4/cam.aspect);cam.position.set(0,3.75*k,3.05*k);cam.lookAt(0,0,-.08);st.wake();};
  new ResizeObserver(()=>requestAnimationFrame(fit)).observe(canvas);st.size();fit();
  let sel=-1;const pick=i=>{const upd=st.wake;if(sel>=0){const m=items[sel],h=m.userData.home;gsap.to(m.position,{x:h.x,y:h.y,z:h.z,duration:.5,ease:'power2.inOut',onUpdate:upd});gsap.to(m.rotation,{x:h.rx,y:h.ry,duration:.5,ease:'power2.inOut'});}
    if(sel===i){sel=-1;return;}sel=i;if(i<0)return;const m=items[i],dir=cam.position.clone().multiplyScalar(cam.aspect<1?.5:.47),e=Math.atan2(cam.position.y,cam.position.z);gsap.to(m.position,{x:0,y:dir.y,z:dir.z,duration:.75,ease:'power3.out',onUpdate:upd});gsap.to(m.rotation,{x:-e,y:0,duration:.75,ease:'power3.out'});};
  const rc=new T.Raycaster(),hit=e=>{const b=canvas.getBoundingClientRect();rc.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);return rc.intersectObjects(items)[0]?.object.userData.i;};
  canvas.addEventListener('pointermove',e=>{canvas.style.cursor=hit(e)!=null?'pointer':'';});
  canvas.addEventListener('click',e=>{const i=hit(e);if(i!=null)onPick(i);else if(sel>=0)onPick(sel);});
  return{st,pick,get sel(){return sel;}};
}
export const refresh=()=>ScrollTrigger.refresh();
