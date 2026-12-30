import json,sys,numpy as np,soundfile as sf
src=open('snd.py').read();D=sys.argv[1]
a=src.index("for t in (W('hook'");b=src.index("# music")
src=src.replace("sf.read('voice.wav')","sf.read(D+'/voice.wav')").replace("open('t.json')","open(D+'/t.json')").replace("'mix.wav'","D+'/mix.wav'")
a=src.index("for t in (W('hook'");b=src.index("# music")
S=lambda:0
ev={'shadow':'''
def zz(t):put(fx,t,slide(.7,420,180),.05)
h=W('hook','shows');[put(fx,h+i*.24,pop(),.12,(-1)**i*.4) for i in range(5)]
zz(5.3);zz(5.9);put(fx,8.65,whoosh(.7,500,4500),.8);put(fx,8.7,slide(.6,500,1400),.05)
put(fx,W('cookie','grabs')-.1,whoosh(.25),.6);put(fx,W('cookie','grabs')+.12,pop(),.3)
put(fx,W('pip','my'),slide(.6,700,200),.1);put(fx,15.3,whoosh(.5),.5)
put(fx,W('search','under'),whoosh(.3),.3);put(fx,W('search','in'),boing(1,.4),.16);put(fx,W('search','in'),thud(),.3);put(fx,W('search','behind'),ding(1760),.08)
for i in range(7):put(fx,22.4+i*.27,pop(),.05)
put(fx,28.9,slide(.6,520,330),.06)
for i in range(6):put(fx,33.9+i*.38,whoosh(.3),.35,(-1)**i*.6);put(fx,34.3+i*.38,ding(880*2**([0,2,4,7,9,12][i]/12)),.07)
for i in range(4):put(fx,37.3+i*.35,pop(),.1,(-1)**i*.4)
put(fx,41.15,whoosh(1.2,400,4000),.5)
''','words':'''
C=[w for w in T['words'] if w[3]=='hook'];[put(fx,w[0],pop(),.13) for w in C]
q=W('rule','disapp');put(fx,q,pop(),.35);put(fx,q,slide(.3,1200,300),.12)
for i in range(5):put(fx,5.3+i*.33,pop(),.14,(i-2)*.3)
put(fx,W('morn','now'),slide(.4,600,220),.1)
for w in T['words']:
    if w[3] in('p1','p2','p3','p4','p5'):put(fx,w[0],pop(),.13)
put(fx,L['p5']['e'],slide(.3,1200,300),.14)
for f,d in((1047,0),(1319,.09),(1568,.18),(2093,.27)):put(fx,L['y2']['s']+.2+d,ding(f),.08)
for i in range(10):put(fx,19.9+i*.16,pop(),.12,(-1)**i*.3)
put(fx,W('pip','breakf'),slide(.35,1200,260),.13)
put(fx,W('rock','giant'),rumble(2.7),1.6);put(fx,W('rock','giant'),slide(2.5,1500,420),.035)
put(fx,28.0,ding(700),.12)
for i in('t1','t2','t3'):put(fx,L[i]['s'],pop(),.22)
for i in range(6):put(fx,32.5+i*.21,pop(),.08)
put(fx,W('tower','took'),whoosh(.6,300,2200),.6)
put(fx,L['yell']['s'],whoosh(.8,300,5000),.7)
for i in range(26):put(fx,36.2+i*.075,thud(),.09,(-1)**i*.5)
put(fx,37.6,slide(1.05,1800,250),.07);B=L['boom']['s'];put(fx,B,thud(),1.3);put(fx,B,rumble(1.1),3);put(fx,B,bp(rs.normal(size=30000),100,3000)*np.exp(-np.arange(30000)/6000),.6)
for f,d in((784,0),(988,.1),(1175,.2),(1568,.3)):put(fx,39.6+d,ding(f),.09)
put(fx,42.8,ding(523),.18);put(fx,43.25,ding(523),.18);put(fx,W('mid','ten'),boing(1,.4),.16)
for w in T['words']:
    if w[3]=='c2':put(fx,w[0],pop(),.13)
z=L['c2']['e']+.55
for i in range(3):put(fx,z+i*.28,chirp(),.05,.4)
''','gravity':'''
G=W('hook','turns');put(fx,G,slide(1.1,180,900),.1);put(fx,G,whoosh(1.2,300,2500),.5);put(fx,G-.5,ding(660),.15)
put(fx,3.5,whoosh(.5),.25);put(fx,W('dog','tiny'),ding(500),.12);put(fx,5.4,boing(1,.4),.1)
for i in range(9):put(fx,W('soup','illegal')+i*.13,pop(),.1,(-1)**i*.5)
F=W('pip','forgot');put(fx,F,slide(1.0,240,900),.09)
put(fx,12.0,whoosh(1.1,300,2200),.45);put(fx,13.6,whoosh(.7,300,2600),.45);put(fx,14.3,whoosh(.8,300,3200),.55)
A=W('lost','socks');[put(fx,A+i*.08,pop(),.2,(i-1)*.4) for i in range(3)]
B=W('lost','balloons');[put(fx,B+i*.05,pop(),.13,.4) for i in range(5)]
C=W('lost','whole')
for m in(48,60,64,67,72):put(fx,C+(m-48)*.008,np.sin(2*np.pi*440*2**((m-69)/12)*tt(1.2))*np.exp(-3*tt(1.2)),.12)
put(fx,20.9,ding(2400),.05)
put(fx,W('fall','nine'),ding(660),.2);put(fx,W('fall','nine')+.3,ding(660),.2)
f=W('fall','and');put(fx,f,slide(1.0,1600,350),.09);put(fx,f-.05,whoosh(1.2,400,5000),.9)
for i in range(16):put(fx,28.5+i*.1,pop(),.06,(-1)**i*.6)
H=W('socks','the');[put(fx,H+d,boing(1,.5),.2) for d in(-.1,.12)];put(fx,H,thud(),.6)
K=L['door']['e']-.2
for i in range(3):put(fx,K+.06+i*.24,thud(),.6);put(fx,K+.06+i*.24,bp(rs.normal(size=2400),300,1500)*np.exp(-np.arange(2400)/300),.8)
put(fx,L['w1']['s']-.18,slide(.3,300,520),.05);put(fx,36.1,ding(1319),.08);put(fx,36.25,ding(1568),.08)
put(fx,L['end2']['s'],slide(1.6,220,1000),.08);put(fx,L['end2']['s'],whoosh(1.5,300,2500),.4)
''','houses':'''
def step(t,g=.35):put(fx,t,thud(),g);put(fx,t,boing(1,.18),.03)
q=W('hook','houses')-.55
for i in range(3):put(fx,q+i*.12,boing(1,.5),.2)
w=W('hook','and');[step(w+.1+i*.35,.3) for i in range(4)]
for i in range(3):put(fx,L['mail']['s']+.5+i*.45,slide(.35,900,520),.05)
q=W('beach','woke');put(fx,q,boing(1,.4),.12);put(fx,L['beach']['s'],whoosh(2.4,300,1600),.35)
for i in range(13):put(fx,L['candy']['s']+.05+i*.185,thud(),.28,(-1)**i*.4)
put(fx,W('candy','running'),slide(.6,500,1300),.06);put(fx,W('pip','asleep'),slide(.8,420,180),.05)
for i in range(5):put(fx,L['laugh']['s']+.1+i*.3,boing(0,.25),.07,(-1)**i*.5)
r0=L['storm']['s'];r1=L['fit']['s'];put(fx,r0,bp(rs.normal(size=int((r1-r0)*SR)),900,5000),.035)
q=W('st2','giant');put(fx,q,rumble(2.2),2.2);put(fx,q+.45,rumble(1.6),1.6);put(fx,q,thud(),.8)
for i in range(13):put(fx,L['st3']['s']+.05+i*.185,thud(),.32,(-1)**i*.5)
put(fx,W('st3','ran'),whoosh(1.0,300,3500),.7)
put(fx,L['mine2']['s'],ding(1047),.12);put(fx,L['mine2']['s']+.12,ding(1568),.12)
put(fx,W('open','one')-.1,pop(),.35);d=W('open','door')-.35;put(fx,d,slide(.45,240,420),.07)
for f,x in((784,0),(988,.1),(1175,.2),(1568,.3)):put(fx,d+.2+x,ding(f),.07)
for i in range(8):put(fx,L['fit']['s']+.1+i*.13,pop(),.1,(-1)**i*.5)
for i in range(6):put(fx,L['bath']['s']+i*.24,pop(),.12,(-1)**i*.4)
r0=L['warm']['s'];put(fx,r0,bp(rs.normal(size=int((L['ask']['s']-r0)*SR)),900,5000),.02)
for i in range(4):put(fx,r0+.4+i*.6,ding(1319+i*150),.04)
put(fx,L['h1']['e']+.05,ding(1319),.07);put(fx,L['h1']['e']+.2,ding(1760),.07)
r=W('h3','legs')-.1;put(fx,r,boing(1,.7),.32);put(fx,r,whoosh(.4),.4)
for i in range(5):step(L['h3']['e']+.3+i*.285,.4)
'''}[D]
cfg={'houses':((18.1,24.7),(26.3,35.8),(9,9),122),'shadow':((-1,-1),(22.0,33.5),(9,9),124),'words':((22.8,38.6),(-1,-1),(48.9,60),130),'gravity':((25.0,28.2),(12,24.9),(9,9),118)}[D]
src=src[:a]+ev+src[b:]
src=src.replace("60/126",f"60/{cfg[3]}").replace("dan=18.6<t<31.5;top=31.5<=t<37.6",f"dan={cfg[0][0]}<t<{cfg[0][1]};top={cfg[1][0]}<=t<{cfg[1][1]}").replace("stop=50.5<t<52.6",f"stop={cfg[2][0]}<t<{cfg[2][1]}" if D=='words' else "stop=False")
key={'houses':"A=[[64,68,71],[61,64,68],[57,61,64],[59,63,66]];B=[[61,64,68],[57,61,64],[54,57,61],[56,60,63]]",'shadow':"A=[[62,66,69],[59,62,66],[55,59,62],[57,61,64]];B=[[59,62,66],[55,59,62],[52,55,59],[54,58,61]]",'words':"A=[[65,69,72],[60,64,67],[62,65,69],[58,62,65]];B=[[62,65,69],[58,62,65],[55,58,62],[57,61,64]]",'gravity':"A=[[67,71,74],[64,67,71],[60,64,67],[62,66,69]];B=[[64,67,71],[60,64,67],[57,60,64],[59,63,66]]"}[D]
i=src.index("A=[[60");j=src.index(";pat=");src=src[:i]+key+src[j:]
exec(src)
