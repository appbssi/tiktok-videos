"""Assemble page.html de l'épisode 5 : décors de ../page.html + personnages de ../episode-3 et ../episode-4 + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(d+'/'+f).read()
h=R('../page.html');s=R('../episode-3/scenes.js').split('const S=[')[0]+R('../episode-4/scenes.js').split('const S=[')[0]+R('scenes.js')
a=h.index('const S=[');b=h.index('window.draw=')
h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0, 6.4, 10.7, 12.9, 18.9];',h);h=re.sub(r'const HIT=.*','const HIT=[.02,2.45,4.0,11.2,13.05,14.15,15.05,16.15,17.1];',h)
i=h.index('window.draw=');h=h[:i]+h[i:].replace('i<5','i<3')
h=re.sub(r'function ep\(\)\{.*',"function ep(){x.save();x.globalAlpha=.85;rr(80,215,196,48,24,ember);txt('ÉPISODE 5',178,248,27,ink,{al:'center',nosh:1});x.restore();}",h)
open(sys.argv[1],'w').write(h)
