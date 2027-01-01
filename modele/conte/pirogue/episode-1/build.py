"""Assemble page.html : outils de ../../page.html + card() de ../../episode-4 + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(d+'/'+f).read()
h=R('../../page.html');e4=R('../../episode-4/scenes.js');s=e4[e4.index('function card('):].split('const S=[')[0]+R('scenes.js')
a=h.index('const S=[');b=h.index('window.draw=');h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0, 4.8, 6.7, 10.4, 18.0];',h);h=re.sub(r'const HIT=.*','const HIT=[0.02, 0.5, 1.0, 1.5];',h)
i=h.index('window.draw=');h=h[:i]+h[i:].replace('i<5','i<3')
h=re.sub(r'function ep\(\)\{.*',"function ep(){x.save();x.globalAlpha=.85;rr(80,215,196,48,24,ember);txt('ÉPISODE 1',178,248,27,ink,{al:'center',nosh:1});x.restore();}",h)
open(sys.argv[1],'w').write(h)
