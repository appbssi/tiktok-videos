"""Assemble page.html de l'épisode 6 : décors de ../page.html + personnages de ../episode-3, 4 et 5 + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(d+'/'+f).read()
h=R('../page.html');s=R('../episode-3/scenes.js').split('const S=[')[0]+R('../episode-4/scenes.js').split('const S=[')[0]+R('../episode-5/scenes.js').split('const S=[')[0]+R('scenes.js')
a=h.index('const S=[');b=h.index('window.draw=')
h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0, 6.5, 9.8667, 13.0667, 19];',h);h=re.sub(r'const HIT=.*','const HIT=[.02,.34,.66,7.9,10.0,10.6,11.2,11.8,12.4,13.5,14.05,14.6,15.15,15.7,16.25,16.8,17.35,17.9];',h)
i=h.index('window.draw=');h=h[:i]+h[i:].replace('i<5','i<3')
h=re.sub(r'function ep\(\)\{.*',"function ep(){x.save();x.globalAlpha=.85;rr(80,215,196,48,24,ember);txt('ÉPISODE 6',178,248,27,ink,{al:'center',nosh:1});x.restore();}",h)
open(sys.argv[1],'w').write(h)
