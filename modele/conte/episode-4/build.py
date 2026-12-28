"""Assemble page.html de l'épisode 4 : décors de ../page.html + personnages de ../episode-3 + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));h=open(d+'/../page.html').read();s=open(d+'/../episode-3/scenes.js').read().split('const S=[')[0]+open(d+'/scenes.js').read()
a=h.index('const S=[');b=h.index('window.draw=')
h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0, 5.3, 10.3, 13.1, 18.6];',h);h=re.sub(r'const HIT=.*','const HIT=[.02,5.35,6.45,7.55,8.65,10.32,13.15,14.25,15.35,16.45,17.55];',h)
i=h.index('window.draw=');h=h[:i]+h[i:].replace('i<5','i<3')
h=re.sub(r'function ep\(\)\{.*',"function ep(){x.save();x.globalAlpha=.85;rr(80,215,196,48,24,ember);txt('ÉPISODE 4',178,248,27,ink,{al:'center',nosh:1});x.restore();}",h)
open(sys.argv[1],'w').write(h)
