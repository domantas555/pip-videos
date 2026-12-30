# lines.json: [[spoken text, pause after in seconds, optional caption text], ...]
import json,os,subprocess,numpy as np,soundfile as sf,parselmouth
from parselmouth.praat import call
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['MODELS']+'/k.onnx',os.environ['MODELS']+'/v.bin')
def hype(a):
    s=parselmouth.Sound(a.astype(float),24000);M=call(s,"To Manipulation",.01,110,500);p=call(M,"Extract pitch tier");n=call(p,"Get number of points")
    if n<3:return a
    P=[(call(p,"Get time from index",i),call(p,"Get value at index",i)) for i in range(1,n+1)];c=np.median([np.log(v) for _,v in P]);q=call("Create PitchTier","x",0,s.duration)
    for t,v in P:
        d=np.clip(np.log(v)-c,-.5,.45);call(q,"Add point",t,float(np.clip(np.exp(c+d*1.3-.035*0)*0.93,115,400)))
    call([q,M],"Replace pitch tier");return call(M,"Get resynthesis (overlap-add)").values[0]
X=json.load(open('lines.json'))
T=.2;o=[np.zeros(4800)];J=[]
for i,x in enumerate(X):
    s,gp=x[0],x[1];shown=x[2] if len(x)>2 else s
    a,_=k.create(s,voice='af_bella',speed=1.2,lang='en-us');a=hype(a);w=np.where(abs(a)>.012)[0];a=a[max(0,w[0]-300):w[-1]+1300]
    e=np.array([abs(a[q:q+480]).max() for q in range(0,len(a)-480,480)])<.02;P=[];st=None
    for q,b in enumerate(e):
        if b and st is None:st=q
        if not b and st is not None:
            if q-st>=4:P.append(round(q*.02,2))
            st=None
    a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.12
    en=lambda m:np.convolve(abs(a),np.ones(int(24*m))/int(24*m),'same')+1e-4
    a=a*np.clip((en(18)/en(140))**.55,.55,1.7)
    d=len(a)/24000;J.append(dict(t=T,d=d,s=shown,p=P));n=int(gp*24000);o+=[a,np.zeros(n)];T+=d+n/24000;print(i,round(J[-1]['t'],2),round(d,2),P,s)
o=np.tanh(np.concatenate(o)*1.6);sf.write('raw.wav',o/abs(o).max()*.9,24000);json.dump(dict(L=J,T=T),open('t.json','w'));print(T)

subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw.wav','-af','highpass=f=85,equalizer=f=190:t=q:w=1:g=3.5,equalizer=f=450:t=q:w=1.2:g=-2,equalizer=f=3000:t=q:w=1:g=5,equalizer=f=7500:t=q:w=1.4:g=-2,acompressor=threshold=-24dB:ratio=5:attack=6:release=70:makeup=8dB,asoftclip=type=tanh:threshold=0.75,alimiter=limit=0.92','-ar','24000','-ac','1','vo.wav'],check=True)
