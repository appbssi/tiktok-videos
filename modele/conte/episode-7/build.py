"""Assemble page.html de l'épisode 7 : décors de ../page.html + personnages de ../episode-3 à 6 + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(d+'/'+f).read()
h=R('../page.html');s=R('../episode-3/scenes.js').split('const S=[')[0]+R('../episode-4/scenes.js').split('const S=[')[0]+R('../episode-5/scenes.js').split('const S=[')[0]+R('../episode-6/scenes.js').split('const S=[')[0]+R('scenes.js')
a=h.index('const S=[');b=h.index('window.draw=')
h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0, 6.8, 10.4, 13, 19.6];',h);h=re.sub(r'const HIT=.*','const HIT=[0.02, 0.34, 0.66, 1.2, 1.8, 2.4, 3.0, 3.6, 4.2, 4.8, 5.4, 6.0, 6.6, 10.5, 11.05, 11.6, 12.15, 12.7, 13.2, 13.8, 14.4, 15.0, 15.6, 16.2, 16.8, 17.4, 18.0, 18.6];',h)
i=h.index('window.draw=');h=h[:i]+h[i:].replace('i<5','i<3')
h=re.sub(r'function ep\(\)\{.*',"function ep(){x.save();x.globalAlpha=.85;rr(80,215,196,48,24,ember);txt('ÉPISODE 7',178,248,27,ink,{al:'center',nosh:1});x.restore();}",h)
open(sys.argv[1],'w').write(h)
