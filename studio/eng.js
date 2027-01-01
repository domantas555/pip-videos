import * as THREE from 'three';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
await document.fonts.load('900 100px Mo');
const Q=new URLSearchParams(location.search),GW=+(Q.get('w')||1080),GH=GW*16/9;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(GW,GH,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const o=document.getElementById('o'),X=o.getContext('2d',{alpha:false});
const {sin,cos,PI,min,max,abs,floor,pow,exp}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)};
const out=(a,b,t)=>1-pow(1-cl((t-a)/(b-a)),3);
const el=(a,d,t)=>{let x=(t-a)/d;return x<=0?0:1-exp(-6*x)*cos(x*11)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const MC={};const M=(c,r=.75)=>MC[c+r]??=new THREE.MeshStandardMaterial({color:c,roughness:r});
const GC={};const RB=(w,h,d,r=.08)=>GC[[w,h,d,r]]??=new RoundedBoxGeometry(w,h,d,3,min(r,w/2.01,h/2.01,d/2.01));
const SP=new THREE.SphereGeometry(1,20,14);
function mesh(g,m,x=0,y=0,z=0,p){const a=new THREE.Mesh(g,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p&&p.add(a);return a}
const box=(p,w,h,d,c,x,y,z,r)=>mesh(RB(w,h,d,r),typeof c=='object'?c:M(c),x,y,z,p);
const ball=(p,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const a=mesh(SP,M(c),x,y,z,p);a.scale.set(r*sx,r*sy,r*sz);return a};
const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p&&p.add(g);return g};
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
// ---------- faces
const FC={};
function face(e){if(e=='sh'||e=='shsad'||e=='shjoy')return FC[e]??=new THREE.MeshBasicMaterial({transparent:true,map:tex(512,512,c=>{c.fillStyle=c.strokeStyle='#fff';c.lineWidth=22;c.lineCap='round';for(const q of[-1,1]){c.beginPath();if(e=='shjoy'){c.arc(256+q*98,244,44,PI*1.1,PI*1.9);c.stroke()}else{c.ellipse(256+q*98,232,38,e=='shsad'?34:50,0,0,7);c.fill()}}c.beginPath();if(e=='shsad')c.arc(256,420,44,1.2*PI,1.8*PI);else c.arc(256,340,50,.15*PI,.85*PI);c.stroke()})});return FC[e]??=new THREE.MeshBasicMaterial({transparent:true,map:tex(512,512,(c)=>{
 const [ex,mo]=e.split('-');c.lineCap='round';
 for(const s of[-1,1]){const x=256+s*98,y=222;
  if(ex=='shut'||ex=='joy'){c.strokeStyle='#1d1626';c.lineWidth=20;c.beginPath();c.arc(x,ex=='joy'?y+22:y-10,44,ex=='joy'?PI*1.1:PI*.1,ex=='joy'?PI*1.9:PI*.9);c.stroke()}
  else{const big=ex=='wow'?1.18:1;c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,56*big,70*big,0,0,7);c.fill();
   const px=ex=='side'?22:0,py=ex=='up'?-28:ex=='down'?26:0;c.fillStyle='#1d1626';c.beginPath();c.ellipse(x+px-s*6,y+py,ex=='wow'?24:36,ex=='wow'?28:44,0,0,7);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(x+px-s*6+11,y+py-17,ex=='wow'?8:13,0,7);c.fill();
   if(ex=='flat'){c.fillStyle='#0003';}
  }
  c.strokeStyle='#3a2430';c.lineWidth=19;c.beginPath();
  if(ex=='sad'||ex=='up'){c.moveTo(x-s*42,118);c.lineTo(x+s*42,146)}else if(ex=='mad'){c.moveTo(x-s*46,146);c.lineTo(x+s*42,112)}else if(ex=='wow'){c.moveTo(x-40,106);c.quadraticCurveTo(x,78,x+40,106)}
  else if(ex=='flat'){c.moveTo(x-46,150);c.lineTo(x+46,150)}else{c.moveTo(x-40,130);c.quadraticCurveTo(x,108,x+40,130)}c.stroke();
  if(mo!='x'){c.fillStyle='#ff6f7d55'}else c.fillStyle='#0000';c.beginPath();c.ellipse(256+s*182,310,38,26,0,0,7);c.fill()}
 c.strokeStyle='#5a1f2e';c.lineWidth=16;c.fillStyle='#6d1f33';
 if(mo=='smile'){c.beginPath();c.arc(256,326,58,.15*PI,.85*PI);c.stroke()}
 if(mo=='grin'){c.beginPath();c.moveTo(180,336);c.quadraticCurveTo(256,350,332,336);c.quadraticCurveTo(322,430,256,430);c.quadraticCurveTo(190,430,180,336);c.fill();c.fillStyle='#fff';c.fillRect(204,342,104,20)}
 if(mo=='o'){c.beginPath();c.ellipse(256,376,20,24,0,0,7);c.fill()}
 if(mo=='open'){c.beginPath();c.ellipse(256,376,40,46,0,0,7);c.fill();c.fillStyle='#ff7c8c';c.beginPath();c.ellipse(256,402,25,17,0,0,7);c.fill()}
 if(mo=='sad'){c.beginPath();c.arc(256,416,50,1.18*PI,1.82*PI);c.stroke()}
 if(mo=='line'){c.beginPath();c.moveTo(212,376);c.lineTo(300,376);c.stroke()}
 if(mo=='wavy'){c.beginPath();c.moveTo(196,380);for(let i=0;i<=20;i++)c.lineTo(196+i*6,378+sin(i*1.1)*11);c.stroke()}
 if(mo=='chew'){c.beginPath();c.ellipse(256,376,34,16,0,0,7);c.fill()}
 })})}
// ---------- characters (y=0 is ground). soft square head bigger than the body, mitten hands
const SK=['#f2c39b','#c98a5e','#8a5638','#ffd9b8','#a96d48'],HR=['#3b2620','#d9822b','#1f1c2a','#8c4a2f','#e6c25a','#b9b4c4'],SH=['#ef5b5b','#ff9f43','#36b5a2','#7b61d9','#f06ba8','#e8c02e','#4aa3e8'],PT=['#39507e','#6b4a7d','#2f6b62','#8a4b3c','#4c4c62'];
function person(p,O={}){
 const g=grp(p,O.x||0,O.y||0,O.z||0),r=rng((O.seed||1)*7919+13),pk=a=>a[floor(r()*a.length)];g.rotation.y=O.ry||0;g.scale.setScalar(O.s||1);
 const skin=O.skin||pk(SK),hair=O.hair||pk(HR),shirt=O.shirt||pk(SH),pants=O.pants||pk(PT);
 const b=grp(g);const legs=[];
 for(const s of[-1,1]){const l=grp(g,s*.2,0,0);const m=box(l,.27,1,.3,pants,0,.5,0,.05);const sh=box(l,.34,.2,.5,O.shoe||'#f4f1ea',0,.1,.07,.09);legs.push({l,m,sh})}
 box(b,.86,.86,.56,shirt,0,.42,0,.2);
 if(O.stripe)box(b,.87,.17,.57,O.stripe,0,.42,0,.08);
 const arms=[-1,1].map(s=>{const a=grp(b,s*.47,.72,0);box(a,.25,.62,.27,O.sleeve||shirt,0,-.26,0,.11);ball(a,.17,skin,0,-.62,0);return a});
 const h=grp(b,0,.86,0);box(h,1.2,1.06,1.04,skin,0,.5,0,.3);
 const f=mesh(new THREE.PlaneGeometry(1.08,1.08),face('open-smile'),0,.5,.528,h);f.castShadow=f.receiveShadow=false;
 const st=O.style??floor(r()*4);
 if(O.beanie){box(h,1.28,.7,.4,hair,0,.62,-.4,.17);for(const s of[-1,1])box(h,.16,.42,.5,hair,s*.58,.66,.05,.07);const k=box(h,.5,.2,.16,hair,.12,.78,.5,.07);k.rotation.z=-.12}
 if(st!=9){ // hair
  box(h,1.28,.4,1.12,hair,0,1.0,-.04,.19);box(h,1.27,.75,.36,hair,0,.72,-.42,.17);
  if(st==0)for(let i=0;i<4;i++)ball(h,.2,hair,-.42+i*.28,1.17+(i%2)*.06,.2);
  if(st==1){for(const s of[-1,1])box(h,.24,1.05,.5,hair,s*.62,.42,-.14,.12)}
  if(st==2){ball(h,.34,hair,0,1.38,-.15)}
  if(st==3){const k=box(h,.8,.22,.3,hair,.16,1.12,.46,.1);k.rotation.z=-.16}}
 if(O.glasses)for(const s of[-1,1]){const t=mesh(new THREE.TorusGeometry(.19,.028,8,24),M('#2b2433'),s*.21,.57,.57,h)}
 if(O.stache)for(const s of[-1,1]){const t=box(h,.34,.13,.12,O.stache,s*.15,.31,.56,.06);t.rotation.z=-s*.25}
 if(O.tophat){mesh(new THREE.CylinderGeometry(.5,.46,.75,28),M('#2a2438'),0,1.55,0,h);mesh(new THREE.CylinderGeometry(.8,.8,.07,32),M('#2a2438'),0,1.2,0,h);mesh(new THREE.CylinderGeometry(.49,.485,.16,28),M('#e2475b'),0,1.32,0,h)}
 if(O.chef){mesh(new THREE.CylinderGeometry(.5,.5,.4,28),M('#ffffff'),0,1.32,0,h);for(let i=0;i<6;i++)ball(h,.3,'#ffffff',cos(i*1.047)*.34,1.62,sin(i*1.047)*.34);ball(h,.36,'#ffffff',0,1.76,0)}
 if(O.sash){const q=box(b,.2,1.05,.6,'#e2475b',0,.44,0,.04);q.rotation.z=.72;q.scale.x=.9;ball(b,.12,'#ffd23f',.2,.3,.31)}
 if(O.apron){box(b,.62,.62,.05,'#ffffff',0,.32,.29,.02)}
 if(O.beanie){ // Pip's mint bobble beanie with a leaf sprout
  box(h,1.3,.5,1.16,'#35c9a5',0,1.06,-.02,.24);box(h,1.36,.22,1.22,'#ffe08a',0,.88,-.02,.1);ball(h,.13,'#ffe08a',0,1.36,0);
  for(const s of[-1,1]){const q=ball(h,.24,'#7ddb4f',s*.2,1.5,0,1,.3,.5);q.rotation.z=s*.5}}
 if(O.pocket)box(b,.44,.24,.06,'#ffb52e',0,.24,.28,.04);
 const C={g,b,h,f,arms,legs,L:0,
  leg(L){C.L=L;for(const q of legs){q.m.scale.y=L;q.m.position.y=L/2+.08}b.position.y=L+.02;return C},
  face(e){f.material=face(e);return C},
  arm(l,r,lx=0,rx=0){arms[0].rotation.set(lx,0,-l);arms[1].rotation.set(rx,0,r);return C},
  walk(t,k=.5){legs[0].l.rotation.x=sin(t)*k;legs[1].l.rotation.x=-sin(t)*k;return C}};
 return C.leg(O.L??.4).face(O.f||'open-smile').arm(.12,.12)}
const pip=(p,O={})=>person(p,{skin:'#f2c39b',hair:'#b8532a',shirt:'#ffc83d',pants:'#4668b0',shoe:'#e2475b',beanie:1,pocket:1,style:9,L:.3,...O});
const mayor=(p,O={})=>person(p,{skin:'#ffd9b8',hair:'#e9e4ee',shirt:'#35406e',style:9,stache:'#f4f1f7',tophat:1,sash:1,pants:'#5a68b8',shoe:'#3b2a35',...O});
// ---------- set pieces
const winM=new THREE.MeshStandardMaterial({color:'#bfe9ff',roughness:.3}),winN=new THREE.MeshBasicMaterial({color:'#ffdc7a'});
function house(p,x,z,O={}){const r=rng((O.seed||1)*77),g=grp(p,x,0,z);g.rotation.y=O.ry||0;const w=O.w||3+r()*1.2,h=O.h||2.6+floor(r()*3)*1.3,d=3;
 const c=O.c||['#ffd7a8','#f7a6a0','#a8dcd0','#c3b4ee','#ffe9a8','#a9cdf2'][floor(r()*6)],rc=['#d9534f','#4f6fb5','#b5633c','#3f8f80'][floor(r()*4)];
 box(g,w,h,d,c,0,h/2,0,.1);
 const s=new THREE.Shape();s.moveTo(-w/2-.3,0);s.lineTo(0,1.5);s.lineTo(w/2+.3,0);const rg=new THREE.ExtrudeGeometry(s,{depth:d+.5,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});mesh(rg,M(rc),0,h-.02,-d/2-.25,g);
 box(g,.8,1.4,.12,'#7a4a35',O.door??0,.7,d/2+.03,.05);ball(g,.06,'#ffd23f',(O.door??0)+.25,.7,d/2+.12);
 for(let y=2.1;y<h-.3;y+=1.25)for(const q of[-1,1]){box(g,.86,.86,.1,'#ffffff',q*w*.26,y,d/2+.02,.05);box(g,.68,.68,.12,O.night?winN:winM,q*w*.26,y,d/2+.04,.03)}
 return g}
function tree(p,x,z,s=1,c='#5fbf4d'){const g=grp(p,x,0,z);g.scale.setScalar(s);mesh(new THREE.CylinderGeometry(.16,.22,1.4,10),M('#8a5a3c'),0,.7,0,g);ball(g,.95,c,0,2,0);ball(g,.7,c,.55,1.65,.2);ball(g,.7,c,-.55,1.75,-.1);return g}
function cloud(p,x,y,z,s=1,seed=1){const g=grp(p,x,y,z),r=rng(seed*31);for(let i=0;i<6;i++){const m=mesh(SP,cloudM,(i-2.5)*.75,r()*.35,r()*.6,g);m.scale.setScalar(.65+r()*.5);m.castShadow=false}g.scale.setScalar(s);return g}
const cloudM=new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#b9cfee',emissiveIntensity:.35,roughness:1});
function lamp(p,x,z,h=4.2,on){const g=grp(p,x,0,z);mesh(new THREE.CylinderGeometry(.08,.12,h,10),M('#39405a'),0,h/2,0,g);const b=mesh(SP,on?winN:M('#e8e2cf'),0,h+.25,0,g);b.scale.setScalar(.32);mesh(new THREE.ConeGeometry(.42,.28,16),M('#39405a'),0,h+.6,0,g);return g}
function sign(p,w,h,x,y,z,txt,bg='#fff',fg='#222',fs=.5){const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:true,map:tex(512,512*h/w,(c,W,H)=>{c.fillStyle=bg;c.beginPath();c.roundRect(4,4,W-8,H-8,36);c.fill();c.lineWidth=12;c.strokeStyle=fg;c.beginPath();c.roundRect(10,10,W-20,H-20,32);c.stroke();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';const ls=txt.split('\n');let f=H*fs/ls.length;c.font=`900 ${f}px Mo`;const mw=max(...ls.map(l=>c.measureText(l).width));if(mw>W-60){f*=(W-60)/mw;c.font=`900 ${f}px Mo`}ls.forEach((l,i)=>c.fillText(l,W/2,H/2+(i-(ls.length-1)/2)*f*1.15))})}),x,y,z,p);m.castShadow=false;return m}
const SKY={night:['#10164a','#6a7fd6'],day:['#3f9bf0','#bfe6ff'],dusk:['#2b2a66','#f08a6a'],high:['#4b5fd0','#ffc9a0'],storm:['#5a6d96','#d8c2b0']};
function scene(sky='day',O={}){const s=new THREE.Scene(),[a,b]=SKY[sky];
 s.background=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.75,b);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h)});
 const nt=sky=='dusk';s.fog=new THREE.Fog(b,O.fn||30,O.ff||110);
 s.add(new THREE.HemisphereLight(nt?'#8f8fe0':sky=='night'?'#e8e6ff':'#eaf5ff',nt?'#4a3a60':sky=='night'?'#a99db5':'#a9c98a',nt?2.3:1.75));
 const L=new THREE.DirectionalLight(nt?'#ffb27a':sky=='night'?'#ffefd8':'#fff1d8',nt?1.8:sky=='night'?2.3:2.5);L.position.set(-9,16,12);L.castShadow=true;L.shadow.mapSize.set(2048,2048);const S=O.sh||14,c=L.shadow.camera;c.left=-S;c.right=S;c.top=S;c.bottom=-S;c.near=1;c.far=90;L.shadow.bias=-.0006;L.shadow.normalBias=.03;s.add(L,L.target);s.L=L;
 s.aim=(x,y,z)=>{L.target.position.set(x,y,z);L.position.set(x-9,y+16,z+12)};
 s.cam=new THREE.PerspectiveCamera(O.fov||42,9/16,.1,300);
 s.look=(px,py,pz,x,y,z)=>{s.cam.position.set(px,py,pz);s.cam.lookAt(x,y,z)};return s}
function town(s,O={}){const g=grp(s);const gr=mesh(new THREE.PlaneGeometry(300,300),M('#79c95a',1),0,0,0,g);gr.rotation.x=-PI/2;gr.castShadow=false;
 const rd=mesh(new THREE.PlaneGeometry(O.rw||9,200),M('#e6d3b0',1),0,.012,-20,g);rd.rotation.x=-PI/2;rd.castShadow=false;
 for(let i=0;i<5;i++)for(const q of[-1,1]){house(g,q*(7.2+(i%2)*.5),-3-i*5.2,{seed:i*2+(q>0)+(O.seed||3),ry:-q*.5,night:O.night});if(i<4)tree(g,q*(5.4),-5.6-i*5.2,.8+.2*(i%2))}
 if(!O.noback)for(let i=0;i<4;i++)house(g,-6+i*4.2,-32,{seed:i+20,night:O.night});
 for(let i=0;i<6;i++)ball(g,1,['#6cbd55','#83cf68'][i%2],-45+i*18,-3,-62,14,11,8);
 for(const q of[-1,1])for(let i=0;i<3;i++)lamp(g,q*4.4,1-i*8,4.2,O.night);
 for(let i=0;i<6;i++)cloud(g,-22+i*9,14+(i%3)*4,-42,1.5+(i%2),i+1);return g}
function bubble(p,x,y,z,txt,w=3){return sign(p,w,w*.42,x,y,z,txt,'#ffffff','#2a2438',.62)}
function stripeTex(rep){const t=tex(64,64,c=>{c.fillStyle='#5a68b8';c.fillRect(0,0,64,64);c.fillStyle='#4a57a3';c.fillRect(0,0,64,30)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,rep);return t}
function bigLegs(p,H,w=.85,gap=1.3){const N=70,ls=[-1,1].map(s=>{const ge=new THREE.BoxGeometry(w,H,w,1,N,1);ge.translate(0,H/2,0);const m=mesh(ge,new THREE.MeshStandardMaterial({map:stripeTex(H/2.2),roughness:.8}),s*gap/2,.3,0,p);m.frustumCulled=false;const sh=box(p,w*1.35,.6,w*2,'#3b2a35',s*gap/2,.3,.35,.25);return{m,b:ge.attributes.position.array.slice()}});
 return f=>ls.forEach(({m,b},i)=>{const a=m.geometry.attributes.position;for(let k=0;k<a.count;k++)a.array[k*3]=b[k*3]+f(b[k*3+1],i);a.needsUpdate=true})}
function puff(p,x,y,z,k,s=1){if(!p.pf){p.pf=[];for(let i=0;i<10;i++){const m=mesh(SP,cloudM,0,0,0,p);m.castShadow=false;p.pf.push(m)}}p.pf.forEach((m,i)=>{const a=i*.628;m.visible=k>0&&k<1;m.position.set(x+cos(a)*(.5+k*2)*s,y+k*.7*s,z+sin(a)*k*1.6*s);m.scale.setScalar(max(.001,.34*s*sin(min(1,k*1.15)*PI)))})}
// ---------- time
const T=window.TT,LN=Object.fromEntries(T.lines.map(l=>[l.id,l]));const W=(id,w,n=0)=>T.words.filter(q=>q[3]==id&&q[2].toLowerCase().startsWith(w.toLowerCase()))[n][0];
const talk=t=>(T.env[floor(t*30)]||0)>.05;
const S=[];const add=(t0,build)=>S.push({t0,build});

const sc=(t0,b)=>add(t0-.05,b);
const SHM=new THREE.MeshBasicMaterial({color:'#2a2350'});
function shadowP(p,O,flat=1){const c=(O.pip?pip:person)(p,O);c.g.traverse(m=>{if(m.isMesh&&m!=c.f){m.material=SHM;m.castShadow=false;m.receiveShadow=false}});c.f.visible=!flat;if(flat)c.g.scale.z=.02;return c}
const nosh=c=>{c.g.traverse(m=>m.castShadow=false);return c};
function wallSet(s,col='#ffe0ad',fl='#d9a871'){const w=box(s,30,16,.3,col,0,8,-1.6,.02);w.castShadow=false;const f=mesh(new THREE.PlaneGeometry(60,40),M(fl,1),0,0,10,s);f.rotation.x=-PI/2;box(s,30,.35,.12,'#ffffff',0,.17,-1.42,.03);return w}
function windowP(s,x,y,night){box(s,1.9,2,.12,'#ffffff',x,y,-1.42,.06);box(s,1.6,1.7,.14,night?new THREE.MeshBasicMaterial({color:'#2f3276'}):winM,x,y,-1.4,.04);box(s,.09,1.7,.16,'#ffffff',x,y,-1.38,.02);box(s,1.6,.09,.16,'#ffffff',x,y,-1.38,.02)}
function dog(p,x,y,z,sc=1){const g=grp(p,x,y,z);g.scale.setScalar(sc);const c='#e9a65a';box(g,1,.55,.5,c,0,.6,0,.18);const h=grp(g,.55,.95,0);box(h,.62,.56,.58,c,0,0,0,.2);box(h,.3,.24,.32,'#fbe3c2',.36,-.1,0,.1);ball(h,.07,'#1d1626',.52,-.02,0);for(const q of[-1,1]){ball(h,.065,'#1d1626',.27,.12,q*.16);const e=box(h,.2,.38,.1,'#9c5e2c',-.08,.08,q*.32,.05);e.rotation.x=q*.15}for(const a of[-.34,.34])for(const q of[-.15,.15])box(g,.16,.4,.16,c,a,.2,q,.06);const tl=grp(g,-.5,.75,0);box(tl,.12,.5,.12,c,-.08,.2,0,.05).rotation.z=.4;return{g,h,tl}}
const NC={};function cnt(p,y=1.95){const g=grp(p,0,y,0);const m=mesh(new THREE.CircleGeometry(.38,40),new THREE.MeshBasicMaterial({transparent:true}),0,0,0,g);m.castShadow=m.receiveShadow=false;let l=-1,at=-9;return{g,set(n,t=0){if(n!=l){m.material.map=NC[n]??=tex(256,256,c=>{c.fillStyle=n?'#fff04a':'#ff5a5a';c.beginPath();c.arc(128,128,118,0,7);c.fill();c.lineWidth=16;c.strokeStyle='#14101c';c.stroke();c.fillStyle='#14101c';c.font='900 150px Mo';c.textAlign='center';c.textBaseline='middle';c.fillText(n,128,138)});m.material.needsUpdate=true;l=n;at=t}g.scale.setScalar(1+.35*exp(-max(0,t-at)*9))}}}
function rope(p,n=14,c='#c79a5b'){const ms=[];for(let i=0;i<n;i++)ms.push(mesh(RB(.07,1,.07,.03),M(c),0,0,0,p));return(a,b,sag=.3)=>{const P=i=>{const k=i/n;return new THREE.Vector3(lerp(a[0],b[0],k),lerp(a[1],b[1],k)-sin(k*PI)*sag,lerp(a[2],b[2],k))};ms.forEach((m,i)=>{const u=P(i),v=P(i+1);m.position.copy(u).lerp(v,.5);m.scale.y=u.distanceTo(v)*1.08;m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.sub(u).normalize())})}}
function bed(p,x,y,z){const g=grp(p,x,y,z);box(g,1.7,.4,3,'#a86f42',0,.4,0,.08);box(g,1.6,.3,2.9,'#ffffff',0,.68,0,.12);box(g,1.8,1.6,.2,'#8a5638',0,.9,-1.5,.1);box(g,1.1,.25,.6,'#dfe8f7',0,.9,-1.05,.12);return g}
function sock(p,x,y,z,c,s=1){const g=grp(p,x,y,z);box(g,.3,.75,.24,c,0,.2,0,.1);box(g,.62,.28,.25,c,.15,-.2,0,.12);box(g,.33,.16,.27,'#ffffff',0,.55,0,.06);g.scale.setScalar(s);return g}
function stars(s,n=70){const r=rng(5);for(let i=0;i<n;i++){const m=mesh(SP,new THREE.MeshBasicMaterial({color:'#fff6d0',fog:false}),(r()-.5)*70,r()*60-4,-45);m.scale.setScalar(.06+r()*.12);m.castShadow=false;s.add(m)}}
function clockTower(p,x,z,h=8){const g=grp(p,x,0,z);box(g,2.6,h,2.6,'#e9c9a0',0,h/2,0,.08);box(g,3,.4,3,'#b5633c',0,h,0,.08);const c=mesh(new THREE.ConeGeometry(2.2,2.4,4),M('#4f6fb5'),0,h+1.4,0,g);c.rotation.y=PI/4;return g}
const eo=(a,d,t)=>1-pow(1-cl((t-a)/d),3);
function floatOff(o,t,t0,sp=1,i=0){const k=max(0,t-t0);o.position.y=(o.y0??=o.position.y)+k*k*.5*sp;o.rotation.z=sin(k*1.3+i)*.35*min(1,k)}

// ---------- big openings: shake the camera, a flood wave with foam, a head without a body
const shake=(t,k)=>[sin(t*71)*k,cos(t*63)*k];
function wave(s,w=11){const g=grp(s),r=rng(4),bm=new THREE.MeshStandardMaterial({color:'#2f9fe8',roughness:.2}),dm=new THREE.MeshStandardMaterial({color:'#1f7fd0',roughness:.25}),a=[];for(let i=0;i<9;i++){const m=mesh(SP,i%2?bm:dm,(i-4)*w/8,0,0,g);m.scale.set(2.1,2.6,1.7);a.push(m)}const bk=mesh(new THREE.BoxGeometry(w*1.6,3.2,26),dm,0,0,-13,g);const f=[];for(let i=0;i<70;i++){const m=mesh(SP,cloudM,0,0,0,g);m.castShadow=false;m.k=[(r()-.5)*w*1.15,r(),r()];f.push(m)}
 return{g,f(t,H=1){a.forEach((m,i)=>{m.position.y=.3*H+sin(t*9+i*1.7)*.3;m.scale.y=(2.5+sin(t*7+i*2.1)*.4)*H});bk.position.y=-.1+(H-1)*1.2;f.forEach((m,i)=>{const e=(t*1.5+m.k[1])%1;m.position.set(m.k[0],2.5*H+sin(e*PI)*(.5+m.k[2]*1.3)-e*.9,.5+e*1.7);m.scale.setScalar((.12+m.k[2]*.26)*sin(min(1,e*1.1+.12)*PI)+.03)})}}}
const headOnly=c=>{c.legs.forEach(l=>l.l.visible=false);c.b.children.forEach(m=>{if(m!==c.h)m.visible=false});c.b.position.y=0;c.h.position.y=0;return c};
