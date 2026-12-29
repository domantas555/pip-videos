import sys,base64,subprocess,time,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
def serve():
    H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='.');H.log_message=lambda*a:0
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_port
def page(p,w):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text) if m.type=='error' else 0)
    g.goto(f'http://127.0.0.1:{serve()}/{os.environ.get('EP','.')}/film.html?w={w}');g.wait_for_function('window.ready',timeout=60000);return b,g
if __name__=='__main__':
    w=int(sys.argv[2]);
    with sync_playwright() as p:
        b,g=page(p,w)
        if sys.argv[1]=='shots':
            os.makedirs(os.environ.get('EP','.')+'/s',exist_ok=True)
            for t in sys.argv[3:]:
                a=time.time();d=g.evaluate(f'grab({t})');open(os.environ.get('EP','.')+f'/s/{float(t):05.2f}.jpg','wb').write(base64.b64decode(d[23:]));print(t,round(time.time()-a,2),end=' | ')
            a=time.time();[g.evaluate(f'grab({t}+{i}/30)') for i in range(5)];print('\nper frame',(time.time()-a)/5)
        else: # range i0 i1 fileout
            i0,i1,out=int(sys.argv[3]),int(sys.argv[4]),sys.argv[5];tmp=out.replace('.mp4','.tmp.mp4')
            f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 19 -preset veryfast -threads 1 -pix_fmt yuv420p -video_track_timescale 15360 {tmp}'.split(),stdin=subprocess.PIPE)
            for i in range(i0,i1): f.stdin.write(base64.b64decode(g.evaluate(f'grab({(i+.5)/30})')[23:]))
            f.stdin.close();assert f.wait()==0;os.rename(tmp,out);print(out,flush=True)
        b.close()
