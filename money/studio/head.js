// Shared drawing kit. A story file defines function draw(). Built by make.sh: head.js + story.js + tail.js
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),{spawn}=require('child_process'),fs=require('fs');
const F='/usr/share/fonts/opentype/inter/InterDisplay-';GlobalFonts.registerFromPath(F+'Bold.otf','B');GlobalFonts.registerFromPath(F+'Medium.otf','M');
const J=JSON.parse(fs.readFileSync('t.json')),L=J.L.map(l=>l.t),TT=J.T,W=1080,H=1920,cv=createCanvas(W,H),g=cv.getContext('2d');let t=0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x=t)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},eo=(a,b)=>1-Math.pow(1-cl((t-a)/(b-a)),3),rnd=n=>{const s=Math.sin(n*127.1+3.3)*43758.5;return s-Math.floor(s)};
const pop=(a,d=.4)=>{const x=cl((t-a)/d);if(x<=0)return 0;const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const at=(x,y,s,f,r=0)=>{if(s<=0.001)return;g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const al=(a,f)=>{if(a<=.004)return;g.save();g.globalAlpha*=a;f();g.restore()};
const wh=a=>`rgba(255,255,255,${a})`,glow=(b,a=.7)=>{g.shadowBlur=b;g.shadowColor=wh(a)},ng=()=>{g.shadowBlur=0;g.shadowColor='transparent'};
const S=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()},Fi=c=>{g.fillStyle=c;g.fill()};
const T=(s,x,y,z,o={})=>{g.font=`${z}px ${o.m?'M':'B'}`;g.textAlign=o.al||'center';g.textBaseline='middle';g.letterSpacing=(o.ls??2)+'px';if(o.gl!==0)glow(o.gl||32,.55);g.fillStyle=o.c||'#fff';g.fillText(s,x,y);ng();g.letterSpacing='0px'};
const usd=v=>'$'+Math.round(v).toLocaleString('en-US');
const line=(p,c,w,dash,off=0)=>{g.save();if(dash){g.setLineDash(dash);g.lineDashOffset=off}g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));S(c,w);g.restore()};
function coin(r,o={}){const sq=o.spin!=null?Math.max(.08,Math.abs(Math.cos(o.spin))):1;g.save();g.scale(sq,1);glow(o.gl??60,.55);g.beginPath();g.arc(0,0,r,0,7);const q=g.createRadialGradient(-r*.3,-r*.4,r*.1,0,0,r);q.addColorStop(0,'#6a6a6a');q.addColorStop(.7,'#2c2c2c');q.addColorStop(1,'#151515');Fi(q);S('#fff',Math.max(3,r*.075));ng();g.beginPath();g.arc(0,0,r*.76,0,7);S(wh(.55),Math.max(1.5,r*.03));
 g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();const k=((t*.45+(o.ph||0))%1.6)*3-1.5;g.rotate(.5);g.fillStyle=wh(.13);g.fillRect(k*r-r*.18,-r*1.5,r*.36,r*3);g.restore();
 T('$',0,r*.03,r*1.05,{gl:18,ls:0});g.restore()}
function bg(){g.fillStyle='#000';g.fillRect(0,0,W,H);const p=(t*8)%60;g.lineWidth=1;for(let x=0;x<=W;x+=60){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.strokeStyle=wh(.085);g.stroke()}for(let y=-60+p;y<=H;y+=60){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.strokeStyle=wh(.085);g.stroke()}
 let q=g.createRadialGradient(540,200,20,540,200,900);q.addColorStop(0,wh(.15));q.addColorStop(1,wh(0));g.fillStyle=q;g.fillRect(0,0,W,H);
 q=g.createRadialGradient(540,900,300,540,900,1150);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.9)');g.fillStyle=q;g.fillRect(0,0,W,H);
 for(let i=0;i<34;i++){const y=(rnd(i)*H-t*(12+rnd(i+7)*26)+H*9)%H;g.fillStyle=wh(.1+.25*rnd(i+3));g.beginPath();g.arc(rnd(i+40)*W+Math.sin(t*.6+i)*14,y,1+rnd(i+5)*2,0,7);g.fill()}}
const loop=(x,y,r,a,o={})=>al(a,()=>{g.save();g.setLineDash([16,13]);g.lineDashOffset=-t*50;g.beginPath();g.arc(x,y,r,0,7);S(wh(.55),3.5);g.restore();for(const s of [0,1])at(x,y+(s?r:-r),1,()=>{g.beginPath();g.moveTo(-9,-13);g.lineTo(9,0);g.lineTo(-9,13);S(wh(.8),4)},s?Math.PI:0)});
// scene(i,j): lines i..j inclusive
const sc=(i,j,f)=>{const a=i?L[i]-.12:-1,b=j+1<L.length?L[j+1]-.12:TT+9;const k=ss(a,a+.28)*(1-ss(b,b+.2));if(k>0){g.save();const z=mix(.965,1,eo(a,a+.7))*mix(1,1.05,ss(b-.1,b+.2));g.translate(540,900);g.scale(z,z);g.translate(-540,-900);al(k,f);g.restore()}};
const icon={
 phone(){g.beginPath();g.roundRect(-52,-95,104,190,20);S('#fff',7);line([[-14,72],[14,72]],'#fff',5);g.beginPath();g.roundRect(-38,-72,76,124,6);Fi(wh(.14))},
 shoe(){g.beginPath();g.moveTo(-90,-40);g.lineTo(-90,46);g.lineTo(98,46);g.quadraticCurveTo(102,8,52,-4);g.quadraticCurveTo(14,-14,-6,-58);g.quadraticCurveTo(-40,-20,-90,-40);g.closePath();Fi(wh(.1));S('#fff',7);line([[-90,24],[98,24]],'#fff',5);for(let i=0;i<3;i++)line([[4+i*18,-34+i*14],[-14+i*18,-16+i*12]],'#fff',5)},
 skill(){g.beginPath();g.arc(0,-20,54,.75*Math.PI,2.25*Math.PI);g.lineTo(24,52);g.lineTo(-24,52);g.closePath();Fi(wh(.12));S('#fff',7);line([[-20,70],[20,70]],'#fff',7);line([[-18,-14],[0,6],[18,-14]],'#fff',5);line([[0,6],[0,48]],'#fff',5)},
 shop(){line([[-66,-14],[-66,66],[66,66],[66,-14]],'#fff',7);g.beginPath();g.moveTo(-58,-66);g.lineTo(58,-66);g.lineTo(82,-16);g.lineTo(-82,-16);g.closePath();Fi(wh(.14));S('#fff',7);g.beginPath();g.rect(-20,12,40,54);S('#fff',6)},
 share(){g.beginPath();g.moveTo(0,0);g.arc(0,0,68,-.1,Math.PI*1.45);g.closePath();Fi(wh(.1));S('#fff',7);at(12,-14,1,()=>{g.beginPath();g.moveTo(0,0);g.arc(0,0,68,Math.PI*1.5,Math.PI*1.95);g.closePath();Fi('#fff')})}};
const GY=1260;
const lg=(x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
const rr=(x,y,w,h,r,f,s,lw=4)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f)Fi(f);if(s)S(s,lw)};
function floor(){line([[0,GY],[W,GY]],wh(.45),3,[10,10])}
function spot(x,a=1){al(a,()=>{g.beginPath();g.moveTo(x-50,0);g.lineTo(x+50,0);g.lineTo(x+150,GY);g.lineTo(x-150,GY);g.closePath();Fi(lg(0,0,0,GY,wh(.04),wh(.3)));g.save();g.translate(x,GY+4);g.scale(1,.13);g.beginPath();g.arc(0,0,175,0,7);g.fillStyle=wh(.22);g.fill();g.setLineDash([10,10]);S(wh(.6),4);g.restore()})}
// the worker: ball head, flat cap, moustache, dungarees, boots. feet at 0,0
function guy(o={}){const b=Math.sin(t*3)*3,wk=o.walk?Math.sin(t*15):0;
 for(const s of [-1,1]){const l=Math.max(0,wk*s)*20;rr(s*30-21,-110-l,42,100,10,lg(s*30-21,0,s*30+21,0,'#6d6d6d','#343434'));rr(s*30-24+(s>0?2:-4),-26-l,54,26,[12,14,4,4],'#e8e8e8')}
 g.save();g.translate(0,b-Math.abs(wk)*6);
 const L_=o.L||[-104,-170],R_=o.R||[104,-170];
 const arm=(x,h,c)=>{g.beginPath();g.moveTo(x,-252);g.quadraticCurveTo((x+h[0])/2+Math.sign(x)*18,(h[1]-252)/2+12,h[0],h[1]);S(c,34);g.beginPath();g.arc(h[0],h[1],21,0,7);Fi('#fff')};
 arm(-62,L_,'#d6d6d6');
 rr(-76,-290,152,206,[56,56,26,26],lg(-76,0,76,0,'#ffffff','#e2e2e2','#9b9b9b'));
 // hi-vis work vest over a dark shirt, belt
 rr(-76,-128,152,44,[0,0,26,26],lg(-76,0,76,0,'#4a4a4a','#242424'));rr(-76,-134,152,16,3,'#1a1a1a');rr(-13,-137,26,22,4,'#ddd','#333',3);
 for(const s of [-1,1]){g.beginPath();g.moveTo(s*24,-288);g.lineTo(s*58,-276);g.quadraticCurveTo(s*76,-262,s*76,-236);g.lineTo(s*76,-136);g.lineTo(s*8,-136);g.lineTo(s*8,-230);g.closePath();Fi(lg(-76,0,76,0,'#8d8d8d','#5a5a5a'));S('#2a2a2a',3);line([[s*47,-276],[s*47,-138]],'#fff',10);line([[s*12,-180],[s*74,-180]],'#fff',12)}
 // head
 glow(26,.35);g.beginPath();g.arc(0,-356,70,0,7);const q=g.createRadialGradient(-24,-384,6,0,-356,74);q.addColorStop(0,'#fff');q.addColorStop(.55,'#ececec');q.addColorStop(1,'#969696');Fi(q);ng();
 const lk=(o.look||0)*9,sh=((t+.4)%3)<.12;for(const s of [-1,1]){if(sh||o.sleep)line([[s*22+lk-9,-356],[s*22+lk+9,-356]],'#111',5);else{g.beginPath();g.ellipse(s*22+lk,-358,7,o.wide?12:9,0,0,7);Fi('#111')}if(o.mad!=null)line([[s*36+lk,-378-(o.mad?6:-4)],[s*10+lk,-378+(o.mad?6:-6)]],'#111',6)}
 // full beard
 g.beginPath();g.moveTo(-69,-352);g.quadraticCurveTo(-72,-276,0,-270);g.quadraticCurveTo(72,-276,69,-352);g.quadraticCurveTo(52,-326,30,-334);g.quadraticCurveTo(lk,-342,-30,-334);g.quadraticCurveTo(-52,-326,-69,-352);g.closePath();Fi(lg(-70,0,70,0,'#5a5a5a','#1f1f1f'));
 for(let i=-4;i<5;i++)if(i)line([[i*13,-322+Math.abs(i)*1.5],[i*11,-286-Math.abs(i)*4]],'rgba(255,255,255,.2)',2.5);
 for(const s of [-1,1]){g.beginPath();g.arc(s*71,-352,13,0,7);Fi('#dcdcdc');S('#777',2.5)}
 g.beginPath();g.ellipse(lk,-338,13,11,0,0,7);Fi('#fff');S('#8a8a8a',3);
 g.beginPath();if(o.sad)g.arc(lk,-296,13,Math.PI*1.15,Math.PI*1.85);else g.arc(lk,-314,17,.12*Math.PI,.88*Math.PI);S('#fff',5.5);
 // hard hat
 g.beginPath();g.moveTo(-76,-388);g.quadraticCurveTo(-74,-462,0,-464);g.quadraticCurveTo(74,-462,76,-388);g.closePath();Fi(lg(-76,0,76,0,'#ffffff','#d5d5d5','#8a8a8a'));S('#333',3);rr(-13,-474,26,86,9,lg(-13,0,13,0,'#fff','#bdbdbd'),'#444',3);rr(-92,-394,184,18,9,lg(-92,0,92,0,'#fff','#9a9a9a'),'#333',3);
 if(o.front)o.front(L_,R_);arm(62,R_,'#b0b0b0');if(o.top)o.top(L_,R_);g.restore()}
// cash brick
function brick(w=92,h=44){rr(-w/2,-h,w,h,5,lg(0,-h,0,0,'#f4f4f4','#a9a9a9'),'#2a2a2a',2);for(let i=1;i<4;i++)line([[-w/2+3,-h+i*h/4],[w/2-3,-h+i*h/4]],'rgba(0,0,0,.18)',1.5);rr(-13,-h,26,h,0,'#fff',null);T('$',0,-h/2+1,26,{c:'#222',gl:0,ls:0})}
const PY=[];for(let r=0;r<4;r++)for(let i=0;i<4-r;i++)PY.push([(i-(3-r)/2)*98,-r*47]);
function pyr(x,y,s,f){PY.forEach(([a,b],i)=>{const q=f(i);if(q&&q.a>.01)al(q.a,()=>at(x+a*s+(q.x||0),y+b*s+(q.y||0),s*(q.s??1),()=>brick(),q.r||0))})}
const fly=(a)=>i=>{const k=cl((t-a-(9-i)*.05)/.7);return{x:k*k*700,y:-Math.sin(k*2.4)*330,r:k*(2+rnd(i)*4),a:1-ss(.7,1,k)}},build=a=>i=>{const k=pop(a+i*.06,.3);return{a:k>0?1:0,s:k,y:-(1-cl(k))*160}};
function house(k=1,dirty=0){rr(-130,-190,260,190,6,lg(-130,0,130,0,'#dcdcdc','#8c8c8c'));g.beginPath();g.moveTo(-160,-184);g.lineTo(0,-300);g.lineTo(160,-184);g.closePath();Fi(lg(0,-300,0,-184,'#6a6a6a','#333'));S('#eee',4);rr(-30,-100,60,100,[8,8,0,0],'#2a2a2a','#fff',3);for(const s of [-1,1])rr(s*82-28,-140,56,48,4,'#fff',null)}
function bin(o={}){at(0,0,1,()=>{const lid=o.lid||0;g.beginPath();g.moveTo(-88,-215);g.lineTo(88,-215);g.lineTo(70,-14);g.lineTo(-70,-14);g.closePath();Fi(lg(-88,0,88,0,'#8b8b8b','#3a3a3a'));S('#ddd',4);for(let i=-1;i<2;i++)line([[i*42,-196],[i*34,-34]],wh(.28),6);for(const s of [-1,1]){g.beginPath();g.arc(s*50,-14,19,0,7);Fi('#1b1b1b');S('#ddd',5)}g.save();g.translate(-92,-218);g.rotate(-lid);rr(0,-24,188,26,[12,12,2,2],'#777','#eee',4);g.restore();
 const d=o.dirt||0;al(d,()=>{for(let i=0;i<9;i++){g.beginPath();g.ellipse(-60+rnd(i)*120,-60-rnd(i+5)*130,8+rnd(i+9)*14,6+rnd(i+2)*10,0,0,7);Fi('rgba(0,0,0,.45)')}for(let i=0;i<3;i++){g.beginPath();for(let y=0;y<=110;y+=8){const X=-50+i*50+Math.sin(y*.07+t*5+i)*11;y?g.lineTo(X,-250-y):g.moveTo(X,-250)}S(wh(.55),5)}});al(o.shine||0,()=>{for(let i=0;i<5;i++)at([-110,104,-40,60,124][i],[-190,-150,-280,-90,-250][i],.6+.4*Math.sin(t*7+i*2),()=>{g.beginPath();for(let q=0;q<8;q++){const r=q%2?6:24,a=q*Math.PI/4;q?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(r,0);if(!q)g.moveTo(24,0)}g.closePath();glow(18,.9);Fi('#fff');ng()})})})}
function vend(){glow(40,.35);rr(-150,-470,300,456,18,lg(-150,0,150,0,'#e2e2e2','#7c7c7c'),'#fff',4);ng();rr(-128,-404,190,300,8,'#111','#ddd',3);T('SNACKS',-6,-436,32,{c:'#111',gl:0,ls:5});for(let r=0;r<4;r++){line([[-124,-336+r*72],[58,-336+r*72]],wh(.5),3);for(let c=0;c<4;c++){const gone=((Math.floor(t*1.4)+r*3+c*5)%13)==0;if(!gone){c%2?rr(-116+c*45,-386+r*72,30,46,6,['#fff','#bbb','#888'][(r+c)%3]):(g.beginPath(),g.arc(-101+c*45,-358+r*72,17,0,7),Fi(['#ddd','#999','#fff'][(r+c)%3]))}}}rr(80,-380,50,70,6,'#222','#ddd',3);for(let i=0;i<6;i++){g.beginPath();g.arc(93+(i%2)*24,-366+Math.floor(i/2)*21,6,0,7);Fi(wh(.8))}rr(92,-286,26,8,4,'#111');rr(-118,-84,170,48,8,'#1a1a1a','#ddd',3);for(const s of [-1,1])rr(s*110-22,-14,44,14,3,'#555')}
function dumb(){rr(-70,-9,140,18,6,'#ddd');for(const s of [-1,1]){rr(s*62-14,-46,28,92,8,lg(0,-46,0,46,'#fff','#777'));rr(s*88-9,-30,18,60,6,'#aaa')}}
const title=(n,s,z,i)=>{T('NO. '+n,540,330,52,{m:1,ls:10,gl:16,c:wh(.75)});at(540,440,pop(L[i]+.65,.35),()=>T(s,0,0,z))};
// other men, same size and hand points as guy(). o.kind: 'chef' | 'carp' (carpenter) | 'suit' | 'barista' (flat cap, apron) | 'hood' (hoodie, headphones) | 'plumb' (boiler suit, wool hat)
function man(o={}){const K=o.kind||'suit',b=Math.sin(t*3+(o.ph||0))*3,wk=o.walk?Math.sin(t*15):0,L_=o.L||[-104,-170],R_=o.R||[104,-170];
 const leg={chef:['#4a4a4a','#222'],carp:['#7c7c7c','#444'],suit:['#3c3c3c','#1c1c1c'],barista:['#555','#2a2a2a'],hood:['#8f8f8f','#555'],plumb:['#a2a2a2','#666']}[K],sl={chef:['#f4f4f4','#d2d2d2'],carp:['#8a8a8a','#6c6c6c'],suit:['#4c4c4c','#383838'],barista:['#f2f2f2','#cfcfcf'],hood:['#5c5c5c','#474747'],plumb:['#b4b4b4','#939393']}[K];
 for(const s of [-1,1]){const l=Math.max(0,wk*s)*20;rr(s*30-21,-110-l,42,100,10,lg(s*30-21,0,s*30+21,0,...leg),'#777',2);rr(s*30-24+(s>0?2:-4),-24-l,54,24,[12,14,4,4],K==='suit'?'#111':'#e0e0e0','#999',2)}
 g.save();g.translate(0,b-Math.abs(wk)*6);
 const arm=(x,h,c)=>{const p=()=>{g.beginPath();g.moveTo(x,-252);g.quadraticCurveTo((x+h[0])/2+Math.sign(x)*18,(h[1]-252)/2+12,h[0],h[1])};p();S(K==='suit'?'#aaa':'#555',38);p();S(c,33);g.beginPath();g.arc(h[0],h[1],21,0,7);Fi('#fff');S('#777',2)};
 arm(-62,L_,sl[0]);
 const body=c=>rr(-76,-290,152,206,[56,56,20,20],lg(-76,0,76,0,...c),K==='suit'?'#aaa':'#555',3);
 if(K==='chef'){body(['#fff','#eee','#a9a9a9']);line([[14,-282],[14,-90]],'#999',3);for(let i=0;i<4;i++)for(const x of [-14,42]){g.beginPath();g.arc(x,-238+i*36,7,0,7);Fi('#333')}
  g.beginPath();g.moveTo(-40,-290);g.lineTo(0,-250);g.lineTo(40,-290);g.closePath();Fi('#333');S('#111',3)}
 if(K==='carp'){body(['#8e8e8e','#777','#505050']);for(let i=-2;i<3;i++)line([[i*26,-280],[i*26,-92]],'rgba(0,0,0,.28)',5);for(let i=0;i<5;i++)line([[-72,-262+i*38],[72,-262+i*38]],'rgba(0,0,0,.28)',5);
  rr(-50,-232,100,170,[8,8,16,16],lg(-50,0,50,0,'#f0f0f0','#b8b8b8'),'#333',3);line([[-46,-230],[-34,-288]],'#eee',9);line([[46,-230],[34,-288]],'#eee',9);rr(-30,-160,60,46,6,'#cfcfcf','#555',3);line([[-10,-160],[-10,-184]],'#333',7);line([[10,-160],[10,-176]],'#666',7)}
 if(K==='suit'){body(['#5a5a5a','#444','#262626']);g.beginPath();g.moveTo(-32,-290);g.lineTo(0,-180);g.lineTo(32,-290);g.closePath();Fi('#fff');g.beginPath();g.moveTo(-10,-282);g.lineTo(10,-282);g.lineTo(13,-214);g.lineTo(0,-192);g.lineTo(-13,-214);g.closePath();Fi('#777');for(const s of [-1,1])line([[s*32,-288],[s*22,-226],[0,-178]],'#bbb',4);g.beginPath();g.arc(0,-140,6,0,7);Fi('#ddd')}
 if(K==='barista'){body(['#ffffff','#efefef','#b0b0b0']);for(const s of [-1,1]){line([[s*30,-286],[s*40,-214]],'#222',9);g.beginPath();g.moveTo(s*4,-286);g.lineTo(s*34,-290);g.lineTo(s*26,-262);g.closePath();Fi('#fff');S('#777',2.5)}rr(-52,-218,104,138,[8,8,12,12],lg(-52,0,52,0,'#3a3a3a','#1b1b1b'),'#aaa',3);rr(-28,-148,56,38,6,null,'#aaa',3);at(0,-184,1,()=>{g.beginPath();g.ellipse(0,0,13,17,.5,0,7);Fi('#eee');line([[5,-13],[-5,13]],'#222',3)})}
 if(K==='hood'){body(['#6e6e6e','#585858','#333']);g.beginPath();g.ellipse(0,-284,62,24,0,0,7);Fi('#444');S('#999',3);for(const s of [-1,1]){line([[s*16,-264],[s*18,-206]],'#eee',4.5);g.beginPath();g.arc(s*18,-202,5,0,7);Fi('#fff')}g.beginPath();g.moveTo(-34,-158);g.lineTo(34,-158);g.lineTo(52,-112);g.lineTo(-52,-112);g.closePath();Fi('#3c3c3c');S('#999',3)}
 if(K==='plumb'){body(['#c9c9c9','#a8a8a8','#6c6c6c']);line([[0,-270],[0,-90]],'#444',5);for(const s of [-1,1]){g.beginPath();g.moveTo(0,-264);g.lineTo(s*36,-292);g.lineTo(s*46,-262);g.lineTo(s*10,-236);g.closePath();Fi('#e8e8e8');S('#555',3)}rr(18,-222,42,36,4,null,'#444',3);rr(-60,-222,42,20,3,'#fff','#444',2.5);rr(-76,-132,152,18,2,'#2a2a2a');rr(-14,-136,28,26,4,'#eee','#333',3)}
 glow(26,.35);g.beginPath();g.arc(0,-356,70,0,7);const q=g.createRadialGradient(-24,-384,6,0,-356,74);q.addColorStop(0,'#fff');q.addColorStop(.55,'#ececec');q.addColorStop(1,'#969696');Fi(q);ng();
 if(K==='plumb'){g.save();g.beginPath();g.arc(0,-356,69,0,7);g.clip();for(let i=0;i<46;i++){const a=.12*Math.PI+rnd(i)*.76*Math.PI,d=46+rnd(i+50)*20;g.beginPath();g.arc(Math.cos(a)*d,-356+Math.sin(a)*d,2.2,0,7);Fi('rgba(0,0,0,.5)')}g.restore()}
 for(const s of [-1,1]){g.beginPath();g.arc(s*71,-352,13,0,7);Fi('#dcdcdc');S('#777',2.5)}
 const lk=(o.look||0)*9,sh=((t+.4+(o.ph||0))%3)<.12;for(const s of [-1,1]){if(sh||o.happy)g.beginPath(),g.arc(s*24+lk,-352,10,Math.PI*1.1,Math.PI*1.9),S('#111',5);else{g.beginPath();g.ellipse(s*24+lk,-358,7,o.wide?12:9,0,0,7);Fi('#111')}
  if(o.mad!=null)line([[s*38+lk,-380-(o.mad?6:-4)],[s*12+lk,-380+(o.mad?6:-6)]],'#111',6);else line([[s*36+lk,-382],[s*13+lk,-384]],'#333',5);
  if(K==='carp'){g.beginPath();g.roundRect(s*25+lk-19,-374,38,32,10);S('#222',4.5)}}
 if(K==='carp')line([[lk-6,-362],[lk+6,-362]],'#222',4);
 g.beginPath();g.ellipse(lk,-336,12,10,0,0,7);Fi('#fff');S('#8a8a8a',3);
 g.beginPath();if(o.sad)g.arc(lk,-296,14,Math.PI*1.15,Math.PI*1.85);else g.arc(lk,-318,18,.12*Math.PI,.88*Math.PI);S('#222',5.5);
 if(K==='chef'){for(const s of [-1,1]){g.beginPath();g.moveTo(lk,-326);g.quadraticCurveTo(lk+s*22,-338,lk+s*44,-318);g.quadraticCurveTo(lk+s*20,-312,lk,-326);g.closePath();Fi('#222')}
  for(const [x,y,r] of [[-42,-462,36],[42,-462,36],[0,-484,44]]){g.beginPath();g.arc(x,y,r,0,7);Fi('#f6f6f6');S('#999',3)}rr(-60,-470,120,66,6,lg(-60,0,60,0,'#fff','#c4c4c4'));rr(-64,-424,128,32,6,lg(-64,0,64,0,'#fff','#b0b0b0'),'#888',3)}
 else if(K==='barista'){for(const s of [-1,1]){g.beginPath();g.moveTo(s*70,-388);g.lineTo(s*74,-340);g.lineTo(s*60,-356);g.lineTo(s*58,-390);g.closePath();Fi('#333')}g.beginPath();g.moveTo(-82,-392);g.quadraticCurveTo(-104,-452,-20,-458);g.quadraticCurveTo(76,-458,78,-396);g.closePath();Fi(lg(-90,0,80,0,'#9a9a9a','#4a4a4a'));S('#ddd',3);for(let i=-2;i<3;i++)line([[i*26-4,-452+Math.abs(i)*6],[i*30,-400]],'rgba(0,0,0,.3)',3);g.beginPath();g.ellipse(lk*2,-394,74,13,0,0,7);Fi('#333');S('#ddd',3)}
 else if(K==='hood'){g.beginPath();g.moveTo(-72,-356);for(const [x,y] of [[-88,-410],[-62,-408],[-66,-446],[-34,-430],[-14,-462],[8,-434],[40,-456],[48,-424],[78,-426],[72,-356],[52,-394],[20,-386],[-6,-402],[-30,-384],[-54,-396]])g.lineTo(x,y);g.closePath();Fi(lg(-72,0,72,0,'#4a4a4a','#1c1c1c'));S('#999',3);g.beginPath();g.arc(0,-356,86,Math.PI*1.08,Math.PI*1.92);S('#ddd',9);for(const s of [-1,1])rr(s*80-13,-384,26,56,11,'#f2f2f2','#444',3)}
 else if(K==='plumb'){g.beginPath();g.moveTo(-72,-392);g.quadraticCurveTo(-76,-468,0,-470);g.quadraticCurveTo(76,-468,72,-392);g.closePath();Fi(lg(-72,0,72,0,'#6a6a6a','#2c2c2c'));S('#aaa',3);rr(-77,-414,154,32,12,lg(-77,0,77,0,'#8a8a8a','#444'),'#ccc',3);for(let i=-5;i<6;i++)line([[i*13,-408],[i*13,-388]],'rgba(0,0,0,.35)',4)}
 else{g.beginPath();g.moveTo(-72,-362);g.quadraticCurveTo(-80,-436,-6,-440);g.quadraticCurveTo(78,-440,72,-362);if(K==='suit'){g.quadraticCurveTo(58,-398,30,-404);g.quadraticCurveTo(-20,-398,-46,-408);g.quadraticCurveTo(-64,-392,-72,-362)}else{g.quadraticCurveTo(60,-400,40,-396);g.lineTo(24,-408);g.lineTo(4,-394);g.lineTo(-18,-408);g.lineTo(-40,-394);g.quadraticCurveTo(-62,-398,-72,-362)}g.closePath();Fi(K==='suit'?lg(-72,0,72,0,'#777','#333'):lg(-72,0,72,0,'#d0d0d0','#777'));S('#999',3);
  if(K==='carp')at(70,-392,1,()=>{rr(-34,-5,62,10,2,'#fff','#333',2);g.beginPath();g.moveTo(28,-5);g.lineTo(42,0);g.lineTo(28,5);g.closePath();Fi('#333')},-.35)}
 if(o.front)o.front(L_,R_);arm(62,R_,sl[1]);if(o.top)o.top(L_,R_);g.restore()}
// small customers in a row
const mini=(x,y,s,ph=0)=>at(x,y+Math.sin(t*6+ph)*3,s,()=>{g.beginPath();g.arc(0,-108,26,0,7);Fi('#fff');rr(-29,-76,58,76,18,lg(-29,0,29,0,'#eee','#999'))});
// flashy crook: pale double-breasted suit, dark shirt, fedora, sunglasses, rings. Same size and hands as guy()
function boss(o={}){const b=Math.sin(t*3+.7)*3,wk=o.walk?Math.sin(t*15):0,L_=o.L||[-104,-170],R_=o.R||[104,-170];
 for(const s of [-1,1]){const l=Math.max(0,wk*s)*20;rr(s*30-23,-116-l,46,106,8,lg(s*30-23,0,s*30+23,0,'#f3f3f3','#a8a8a8'),'#555',2);line([[s*30,-108-l],[s*30,-20-l]],'rgba(0,0,0,.22)',3);rr(s*30-26+(s>0?2:-4),-24-l,58,24,[14,16,3,3],'#161616','#ccc',2.5);line([[s*30-6,-20-l],[s*30+12,-20-l]],'#fff',4)}
 g.save();g.translate(0,b-Math.abs(wk)*6);
 const arm=(x,h,c)=>{const p=()=>{g.beginPath();g.moveTo(x,-252);g.quadraticCurveTo((x+h[0])/2+Math.sign(x)*18,(h[1]-252)/2+12,h[0],h[1])};p();S('#444',39);p();S(c,33);g.beginPath();g.arc(h[0],h[1],24,0,7);Fi('#222');g.beginPath();g.arc(h[0],h[1],20,0,7);Fi('#fff');S('#777',2);g.beginPath();g.arc(h[0]+6,h[1]+4,5,0,7);S('#444',3)};
 arm(-62,L_,'#e6e6e6');rr(-80,-292,160,210,[54,54,16,16],lg(-80,0,80,0,'#ffffff','#e4e4e4','#9d9d9d'),'#444',3);
 for(let i=-4;i<5;i++)line([[i*17,-284],[i*16,-90]],'rgba(0,0,0,.09)',2.5);
 g.beginPath();g.moveTo(-34,-292);g.lineTo(0,-176);g.lineTo(34,-292);g.closePath();Fi('#1b1b1b');g.beginPath();g.moveTo(-20,-286);g.quadraticCurveTo(0,-232,20,-286);S('#fff',4);
 for(const s of [-1,1]){g.beginPath();g.moveTo(s*32,-292);g.lineTo(s*62,-262);g.lineTo(s*42,-246);g.lineTo(s*4,-168);g.lineTo(s*4,-184);g.closePath();Fi(s<0?'#fff':'#cfcfcf');S('#444',3)}
 for(const x of [-24,24])for(const y of [-150,-116]){g.beginPath();g.arc(x,y,6,0,7);Fi('#222')}g.beginPath();g.moveTo(44,-222);g.lineTo(50,-240);g.lineTo(58,-226);g.lineTo(66,-240);g.lineTo(70,-220);g.closePath();Fi('#222');
 glow(26,.35);g.beginPath();g.arc(0,-356,70,0,7);const q=g.createRadialGradient(-24,-384,6,0,-356,74);q.addColorStop(0,'#fff');q.addColorStop(.55,'#ececec');q.addColorStop(1,'#969696');Fi(q);ng();
 const lk=(o.look||0)*9;for(const s of [-1,1]){g.beginPath();g.arc(s*71,-352,12,0,7);Fi('#dcdcdc');S('#777',2.5);const y=o.wide?-348:-372;rr(s*26+lk-23,y,44,26,[5,5,14,14],lg(0,y,0,y+26,'#444','#000'),'#111',3);line([[s*26+lk-12,y+7],[s*26+lk-2,y+7]],wh(.7),3);if(o.wide){g.beginPath();g.arc(s*24+lk,-364,8,0,7);Fi('#111')}}
 line([[lk-6,(o.wide?-340:-364)],[lk+6,(o.wide?-340:-364)]],'#111',4);
 g.beginPath();g.moveTo(lk-26,-318);g.quadraticCurveTo(lk,-334,lk+26,-318);S('#333',6);
 g.beginPath();if(o.sad)g.arc(lk,-292,13,Math.PI*1.15,Math.PI*1.85);else g.arc(lk+3,-316,20,.1*Math.PI,.85*Math.PI);S('#222',5.5);
 if(o.sweat)for(let i=0;i<3;i++){const u=(t*1.2+i/3)%1;al(1-u,()=>{g.beginPath();g.ellipse([-84,86,78][i],-392+u*70+i*8,5,9,0,0,7);Fi('#fff')})}
 g.beginPath();g.moveTo(-62,-396);g.quadraticCurveTo(-60,-474,-22,-470);g.quadraticCurveTo(0,-456,22,-470);g.quadraticCurveTo(60,-474,62,-396);g.closePath();Fi(lg(-62,0,62,0,'#fff','#b4b4b4'));S('#444',3);rr(-63,-418,126,22,2,'#1c1c1c');g.beginPath();g.ellipse(0,-394,106,15,0,0,7);Fi(lg(-106,0,106,0,'#fff','#a8a8a8'));S('#444',3);
 if(o.front)o.front(L_,R_);arm(62,R_,'#bdbdbd');if(o.top)o.top(L_,R_);g.restore()}
