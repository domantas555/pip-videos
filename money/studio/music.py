import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
J=json.load(open('t.json'));L=[l['t'] for l in J['L']];TT=int(J['T']*30)/30;sr=48000;N=int(TT*sr);rg=np.random.default_rng(2);m=np.zeros(N+sr*4);fx=np.zeros(N+sr*4)
def add(b,t,a):
    i=int(t*sr)
    if 0<=i<N:b[i:i+len(a)]+=a[:len(b)-i]
f=lambda n:440*2**((n-69)/12)
def fl(a,c,k='low'):return sosfilt(butter(2,c,k,fs=sr,output='sos'),a)
def pad(ns,d,v):
    x=np.arange(int(d*sr))/sr;a=sum(np.sin(2*np.pi*f(n)*x*(1+e)+p)/1+.3*np.sin(4*np.pi*f(n)*x*(1-e)) for n in ns for e,p in((.0015,0),(-.0015,1)));return v*a*np.minimum(1,x/1.2)*np.minimum(1,(d-x)/1.2)
def pl(n,v,d=1.4,dec=4):x=np.arange(int(d*sr))/sr;return v*sum(np.sin(2*np.pi*f(n)*k*x)/k**2*np.exp(-x*(dec+k*2)) for k in(1,2,3))*np.minimum(1,x*300)
b=60/104;C=[(38,[50,57,62,65]),(34,[50,53,58,65]),(41,[53,57,60,65]),(36,[52,55,60,67])];i=0
while i*4*b<TT:
    t=i*4*b;r,c=C[i%4];add(m,t,pad(c,4*b+1.2,.05));add(m,t,pad([r],4*b+.6,.10))
    if t>L[4]-1:
        for q in range(8):add(m,t+q*b/2,pl(c[[0,2,1,3,2,1,3,2][q]]+12,.10))
        for q in(0,2):x=np.arange(int(.3*sr))/sr;add(m,t+q*b,.42*np.sin(2*np.pi*(44*x+7*(1-np.exp(-x*30))))*np.exp(-x*11))
        for q in(1,3):add(m,t+q*b,.05*fl(rg.normal(size=7000),2500,'high')*np.exp(-np.arange(7000)/1300))
    i+=1
def tick(t,v=.12,p=2100):x=np.arange(int(.03*sr))/sr;add(fx,t,v*np.sin(2*np.pi*p*x)*np.exp(-x*180))
def hit(t,v=.5):x=np.arange(int(.9*sr))/sr;add(fx,t,v*np.sin(2*np.pi*(46*x+6*(1-np.exp(-x*20))))*np.exp(-x*5))
def wh(t,d=.5,v=.22,up=True):
    x=np.linspace(0,1,int(d*sr));n=rg.normal(size=len(x));k=x if up else 1-x;add(fx,t,v*(fl(n,700)*(1-k)+fl(n,4000)*k)*np.sin(np.pi*x)**2)
def ding(t,v=.16,n=86):add(fx,t,pl(n,v,1.2,4));add(fx,t+.06,pl(n+7,v*.7,1.2,4))
exec(open('sfx.py').read())
ir=rg.normal(size=int(1.6*sr))*np.exp(-np.arange(int(1.6*sr))/sr*3.4);ir/=np.sqrt((ir**2).sum())
wet=lambda a,k:a+k*fl(fftconvolve(a,ir)[:len(a)],3500)
m=wet(m,.35)[:N];fx=wet(fx,.3)[:N];v,_=sf.read('vo.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];e=np.convolve(abs(v),np.ones(6000)/6000,'same');duck=1-.4*np.clip(e/.05,0,1)
mx=v*1.1+m/abs(m).max()*.27*duck+fx*.36;mx[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr));sf.write('mix.wav',np.tanh(mx)*.95,sr)
r=lambda a:20*np.log10(np.sqrt((a**2).mean()));q=e>.02;print('voice over bed dB',round(r(v[q]*1.1)-r((m/abs(m).max()*.27*duck+fx*.36)[q]),1))
