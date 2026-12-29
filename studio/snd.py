import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
v,_=sf.read('voice.wav');v=resample_poly(v,2,1);SR=48000;T=json.load(open('t.json'));L={l['id']:l for l in T['lines']};n=len(v);fx=np.zeros((n,2));mu=np.zeros((n,2));rs=np.random.default_rng(1)
def W(i,w,k=0):return [x for x in T['words'] if x[3]==i and x[2].lower().startswith(w)][k][0]
def put(b,t,x,g=1,p=0):
    i=int(t*SR);x=x[:max(0,n-i)]
    b[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2)*1.41;b[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)*1.41
tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def boing(up=1,d=.6):
    t=tt(d);f=(170+430*t/d if up else 700-520*t/d)*(1+.22*np.sin(2*np.pi*13*t)*np.exp(-3*t));return np.sin(2*np.pi*np.cumsum(f)/SR+1.2*np.sin(4*np.pi*np.cumsum(f)/SR))*np.exp(-4*t)*np.minimum(1,t*200)
def whoosh(d=.4,a=500,b=4000):
    t=tt(d);x=rs.normal(size=len(t));return bp(x,a,b)*np.sin(np.pi*t/d)**2
def slide(d,f0,f1):
    t=tt(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,np.minimum(t*60,(d-t)*30))
def thud():
    t=tt(.6);return np.sin(2*np.pi*np.cumsum(45+90*np.exp(-18*t))/SR)*np.exp(-7*t)+.5*bp(rs.normal(size=len(t)),80,900)*np.exp(-12*t)
def rumble(d):
    t=tt(d);return bp(rs.normal(size=len(t)),30,130)*np.minimum(1,np.minimum(t*3,(d-t)*3))*(1+.4*np.sin(2*np.pi*6*t))
def ding(f=1320):
    t=tt(.8);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-7*t)
def pop():
    t=tt(.09);return np.sin(2*np.pi*np.cumsum(500+900*t/.09)/SR)*np.exp(-30*t)
def chirp():
    t=tt(.12);return np.sin(2*np.pi*(3000*t+600*np.sin(2*np.pi*16*t)/16))*np.sin(np.pi*t/.12)
for t in (W('hook','grow'),4.33,L['neigh']['s']+1.75,L['bread']['e']+.12):put(fx,t,boing(),.26);put(fx,t,whoosh(),.5)
on=W('neigh','streetl')+.25;put(fx,on,ding(1900),.06);put(fx,W('pants','pants'),ding(1500),.09);put(fx,W('pants','car')-.12,ding(2000),.09)
put(fx,12.2,whoosh(1.9,300,2500),.6);put(fx,14.7,pop(),.25);put(fx,W('pip','so'),whoosh(.35),.4)
put(fx,18.8,rumble(5.2),1.6);put(fx,22.3,slide(1.7,900,260),.045)
q=W('truth','telling');put(fx,24.7,pop(),.25);put(fx,q+.05,slide(.32,900,220),.13);put(fx,q+.35,thud(),.35)
for i in range(14):put(fx,28.35+i*.225,pop(),.06,(-1)**i*.3)
for i in range(4):put(fx,29.9+i*.16,chirp(),.07,(-1)**i*.6)
put(fx,30.7,whoosh(.7,300,2000),.5)
put(fx,37.75,slide(1.6,1300,170),.09);put(fx,37.7,whoosh(1.75,400,5000),.9);put(fx,39.34,thud(),.8)
for i in range(9):put(fx,40.75+i*.085,slide(.22,1000+i*60,260),.045,(i%3-1)*.6)
for y in('y1','y2','y3'):put(fx,L[y]['e']-.22,slide(.22,1000,240),.11)
for f,d in((1047,0),(1319,.09),(1568,.18)):put(fx,45.55+d,ding(f),.06);put(fx,46.95+d,ding(f*1.12),.06)
put(fx,49.25,bp(rs.normal(size=6000),900,5000)*np.hanning(6000),.35);put(fx,49.45,bp(rs.normal(size=5000),900,5000)*np.hanning(5000),.28)
e=L['end']['e']+.12;put(fx,e,slide(.4,1100,180),.11);put(fx,e+.38,thud(),.5);put(fx,e+.62,ding(1568),.07)
# music: original bouncy pluck loop; minor + sparse in danger, soft pads at the top
def pl(f,d=.35,b=1):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.35*b*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-9*t)*np.minimum(1,t*300)
hz=lambda m:440*2**((m-69)/12);be=60/126
hat=bp(rs.normal(size=int(.04*SR)),6000,14000)*np.exp(-np.arange(int(.04*SR))/400)
kt=tt(.16);kick=np.sin(2*np.pi*np.cumsum(50+110*np.exp(-35*kt))/SR)*np.exp(-16*kt)
A=[[60,64,67],[57,60,64],[65,69,72],[67,71,74]];B=[[57,60,64],[53,57,60],[50,53,57],[52,56,59]];pat=[0,2,1,2,0,1,2,1];i=0;t=0
while t<n/SR-.25:
    bar=int(i//8);dan=18.6<t<31.5;top=31.5<=t<37.6;ch=(B if dan else A)[bar%4];stop=50.5<t<52.6
    if stop: pass
    elif top:
        if i%8==0:
            x=tt(be*4);[put(mu,t,np.sin(2*np.pi*hz(m)*x)*np.sin(np.pi*x/x[-1])**.7,.09) for m in ch]
        if i%4==0:put(mu,t,pl(hz(ch[pat[(i//4)%8]]+12),.6),.1)
    else:
        if i%4==0 or(dan and i%2==0):put(mu,t,kick,.4)
        if i%4==2:put(mu,t,hat,.16)
        if i%2==0:put(mu,t,pl(hz(ch[0]-24),.28),.24)
        put(mu,t,pl(hz(ch[pat[i%8]]+12),.25),.13 if not dan else .1,.35*(-1)**i)
    i+=1;t+=be/2
c=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.clip(c/.06,0,1)
m=np.stack([v,v],1)*.95+fx*.8+mu*(.62*duck)[:,None];m[-7200:]*=np.linspace(1,0,7200)[:,None]
sf.write('mix.wav',np.tanh(m*.95),SR);print(abs(m).max(),n/SR)
