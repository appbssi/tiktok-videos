import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
def page(p):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page()
    g.goto('file://'+os.path.abspath("page.html")+'')
    g.evaluate("Promise.all([600,700,800,900].map(w=>document.fonts.load(w+' 50px Montserrat')))")
    return b,g
J=lambda g,t:base64.b64decode(g.evaluate('t=>grab(t)',t).split(',')[1])
with sync_playwright() as p:
    b,g=page(p)
    if sys.argv[1]=='s':
        for t in map(float,sys.argv[2:]): open(f's_{t:05.2f}.jpg','wb').write(J(g,t))
    else:
        cut=[0, 237, 306, 426, 498, 696, 840, 1182]
        for i in map(int,sys.argv[2:]):
            f=subprocess.Popen(f'ffmpeg -y -v error -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 18 -preset veryfast -threads 1 -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 t{i}.mp4',shell=True,stdin=subprocess.PIPE)
            for n in range(cut[i],cut[i+1]): f.stdin.write(J(g,n/30))
            f.stdin.close(); assert f.wait()==0; os.rename(f't{i}.mp4',f'scene{i}.mp4')
    b.close()
