"""Assemble page.html de l'épisode : décors de ../page.html + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));h=open(d+'/../page.html').read();s=open(d+'/scenes.js').read()
a=h.index('const S=[');b=h.index('window.draw=')
h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0, 7.9, 10.2, 14.2, 16.6, 23.2, 28.0, 39.4];',h);h=re.sub(r'const HIT=.*','const HIT=[.02,5.3,5.65,6.0, 28.1];',h)
h=h.replace("ÉPISODE 1","ÉPISODE 3");i=h.index('window.draw=');h=h[:i]+h[i:].replace('i<5','i<6');open(sys.argv[1],'w').write(h)
