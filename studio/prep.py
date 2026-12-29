import sys,json,re,numpy as np,soundfile as sf
d=sys.argv[1];a,sr=sf.read(d+'/voice.wav');T=json.load(open(d+'/t.json'))
n=int(len(a)/sr*30)+2;T['env']=[round(float(np.abs(a[int(i*sr/30):int((i+1)*sr/30)]).mean()) if int(i*sr/30)<len(a) else 0,3) for i in range(n)]
open(d+'/t.js','w').write('window.TT='+json.dumps(T))
open(d+'/film.js','w').write(open('eng.js').read().replace("./node_modules","../node_modules")+open(d+'/ep.js').read()+open('tail.js').read())
open(d+'/film.html','w').write(open('film.html').read().replace('mont.ttf','../mont.ttf').replace('./node_modules','../node_modules'))
