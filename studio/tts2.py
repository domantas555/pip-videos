import json,re,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
N='am_puck'
# id, voice, speed, gap after, text
import sys;D=sys.argv[1]
L=[tuple([l[0],l[1] or N]+l[2:]) for l in json.load(open(D+'/lines.json'))]
SR=24000;t=.12;buf=[np.zeros(int(t*SR))];out=[];words=[]
for id,v,s,g,tx in L:
    # voice@1.3 = pitched up 1.3x (tiny creature voice), same talking speed
    v,_,pt=v.partition('@');pt=float(pt or 1)
    a,_=k.create(tx,voice=v,speed=s/pt,lang='en-gb' if v[0]=='b' else 'en-us')
    a=np.asarray(a).squeeze()
    if pt!=1:a=resample_poly(a,100,round(100*pt))
    e=np.convolve(np.abs(a),np.ones(480)/480,'same');i=np.where(e>.012)[0];a=a[max(0,i[0]-300):i[-1]+900]
    a=a/np.abs(a).max()*.85
    d=len(a)/SR; e=np.convolve(np.abs(a),np.ones(480)/480,'same')
    # split into phrases, snap phrase breaks to the longest pauses
    ph=[p for p in re.split(r'(?<=[.,!?])\s+',tx)]
    W=lambda w:len(k.tokenizer.phonemize(w,'en-us').strip())+1.2
    q=e<.02;runs=[];st=None
    for j in range(0,len(q),60):
        if q[j] and st is None: st=j
        if not q[j] and st is not None:
            if st>0: runs.append((j-st,st/SR,j/SR))
            st=None
    runs=[r for r in runs if r[0]>.06*SR]
    pw=[sum(W(w) for w in p.split()) for p in ph]; tot=sum(pw);acc=0;edges=[0];used=set()
    st=[0];en=[]
    for n_,x in enumerate(pw[:-1]):
        z=st[-1];ex=z+x/sum(pw[n_:])*(d-z)
        c=[r for r in runs if r[1]>z+.12 and abs((r[1]+r[2])/2-ex)<.75]
        if c: r=max(c,key=lambda r:min(r[0]/SR,.35)*1.5-abs((r[1]+r[2])/2-ex));en.append(r[1]);st.append(r[2])
        else: en.append(ex);st.append(ex)
    en.append(d)
    for p,a0,b0 in zip(ph,st,en):
        ws=p.split();w=[W(x) for x in ws];c=a0
        for x,y in zip(ws,w):
            n=c+(b0-a0)*y/sum(w);words.append([round(t+c,3),round(t+n,3),x.strip('.,?'),id]);c=n
    out.append(dict(id=id,s=round(t,3),e=round(t+d,3)));buf+= [a,np.zeros(int(g*SR))];t+=d+int(g*SR)/SR
a=np.concatenate(buf);sf.write(D+'/voice.wav',a,SR)
json.dump(dict(lines=out,words=words,dur=round(len(a)/SR,3)),open(D+'/t.json','w'))
print(len(a)/SR)
for o in out:print(o['id'],o['s'],o['e'],' '.join(f"{w[2]}@{w[0]:.2f}" for w in words if w[3]==o['id']))
