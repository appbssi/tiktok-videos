"""Assemble page.html de l'épisode : décors de ../page.html + scenes.js. Usage : python3 build.py sortie.html"""
import re,sys,os
d=os.path.dirname(os.path.abspath(__file__));h=open(d+'/../page.html').read();s=open(d+'/scenes.js').read()
a=h.index('const S=[');b=h.index('window.draw=')
h=h[:a]+s+h[b:]
h=re.sub(r'const CUT=.*','const CUT=[0,6.7,9.1,15.9,19.7,26.0,37.2];',h);h=re.sub(r'const HIT=.*','const HIT=[.02,3.1,3.45,3.8, 16.1,16.45,16.8, 20.0,20.6,21.2,21.8,22.4,23.0,23.6,24.2,24.8,25.4, 26.3];',h)
h=h.replace("ÉPISODE 1","ÉPISODE 2");open(sys.argv[1],'w').write(h)
