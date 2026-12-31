# Usage : python3 music.py dossier_voix (épisode 7, L=19,6 s) ; instruments de ../music.py
import numpy as np,wave,sys,os,soundfile as sf
from scipy.signal import resample_poly
src=open(os.path.dirname(os.path.abspath(__file__))+'/../music.py').read().split('for t,f,g in')[0].replace('L=39.1','L=19.6');exec(src)
for t in (.02,.34,.66):echo(t,dj(82),.9);add(t+.16,dj(150),.45)
for i in range(16):echo(.3+i*.09,note(hz((62,66,69,74,78,81,86,90)[i%8]+(i//8)*3),1.2),.07) # les étoiles se rallument
for i in range(10):
    t=1.2+i*.6;echo(t,dj(80 if i%2==0 else 130,13,.1),.34);add(t+.3,dj(150,14,.08),.2);add(t+.45,dj(110,14,.08),.16)
for t in (4.0,5.15,14.4,15.85):echo(t,note(hz(74),1.4),.1);echo(t+.1,note(hz(81),1.2),.08)
for i in range(9):
    t=6.9+i*.38;echo(t,note(hz((62,66,69,74,78,81,86,90,93)[i]),1.6),.1);add(t,dj(84,13,.1),.25) # on remonte
for i in range(5):
    t=10.5+i*.55;echo(t,dj(76),.6);add(t+.14,dj(140),.32);add(t+.28,dj(120),.28);add(t+.41,dj(150),.22);echo(t,note(hz((74,78,81,86,90)[i]),1.8),.1) # tout le village
for i in range(10):
    t=13.2+i*.6;add(t,dj(78 if i%2==0 else 130,14,.1),.42)
    if i<9:echo(t+.3,note(hz([62,66,69,74][i%4]),1.5),.12)
T=np.arange(len(m))/sr
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,54));air=sum(np.sin(2*np.pi*hz(n)*T+.5*np.sin(2*np.pi*.17*T+n)) for n in (62,69,74,81))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/.4)+.02*air*np.clip(T/1.5,0,1)
m+=.004*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)
v=np.zeros(N);last=0
for i,t in enumerate((.2,2.9,6.88,10.42,13.05,15.82,17.65)):
    a,r=sf.read(f'{sys.argv[1]}/{i:02d}.wav');assert r==24000;a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    assert t>=last-.1,(i,t,last);k=int(t*sr);assert k+len(a)<=N;v[k:k+len(a)]+=a;last=t+len(a)/sr;print(i,t,round(last,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
