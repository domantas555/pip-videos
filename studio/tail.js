// ---------- frame
const cap=T.words,CC=window.CC||{};let cur=null,ci=-1;
window.CUTS=S.map(s=>s.t0);window.DUR=T.dur;
window.frame=t=>{let i=0;while(i+1<S.length&&S[i+1].t0<=t)i++;if(i!=ci){if(cur)cur[0].traverse(m=>{});cur=S[i].build();ci=i}
 cur[1](t);R.render(cur[0],cur[0].cam);X.imageSmoothingQuality='high';X.drawImage(R.domElement,0,0,1080,1920);
 const w=cap.find(w=>t>=w[0]-.02&&t<w[1]+.02)||cap.findLast(w=>t>=w[0]&&t<w[1]+.18);
 if(w){const k=cl((t-w[0]+.02)/.1),sc=lerp(.72,1,1-pow(1-k,3));X.save();X.translate(540,1390);X.scale(sc,sc);let fs=132;X.font=`900 ${fs}px Mo`;const mw=X.measureText(w[2]).width;if(mw>860){fs*=860/mw;X.font=`900 ${fs}px Mo`}X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.strokeStyle='#14101c';X.lineWidth=34;X.strokeText(w[2],0,8);X.fillStyle=CC[w[3]]||'#fff04a';X.fillText(w[2],0,0);X.restore()}
 };
window.grab=t=>{frame(t);return o.toDataURL('image/jpeg',.92)};window.ready=1;
