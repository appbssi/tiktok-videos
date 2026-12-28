# Usage : python3 music.py dossier_voix (épisode 4, L=18.6 s) ; instruments de ../music.py
import numpy as np,wave,sys,os,soundfile as sf
from scipy.signal import resample_poly
src=open(os.path.dirname(os.path.abspath(__file__))+'/../music.py').read().split('for t,f,g in')[0].replace('L=39.1','L=18.6');exec(src)
echo(.02,dj(82),.9);echo(.16,dj(150),.6)
for j,k in enumerate(range(3,14)): # une marche s'éteint (même calage que stairs() dans scenes.js)
    t=(k-2.6)/1.95
    if t<5.2:echo(t,note(hz(86-2*j),.9),.11);add(t,dj(62,10,.12),.45)
for i in range(18):add(.3+i*.275,dj(98 if i%2 else 70,16,.08),.2)
for i,t in enumerate((5.35,6.45,7.55,8.65)):echo(t,dj(74),.5);echo(t+.55,dj(130,12,.1),.25)
for i in range(14):echo(6.2+i*.24,note(hz([62,65,69,74,77,81,86][i%7]+(12 if i>6 else 0)),1.4),.06)
t=tt(.9);add(9.5,rg.standard_normal(len(t))*(t/.9)**3*.12,1)
echo(10.32,dj(82),.95);echo(10.5,dj(150),.6)
for i,n in enumerate((62,69,74,77,81,86,89)):echo(10.35+i*.07,note(hz(n),2.2),.11)
for i in range(4):echo(11.2+i*.45,dj(110 if i%2 else 78,12,.1),.28)
for i in range(10):
    t=13.15+i*.55;add(t,dj(78 if i%2==0 else 130,14,.1),.45)
    if i<9:echo(t+.275,note(hz([62,65,69,74][i%4]),1.5),.12)
T=np.arange(len(m))/sr
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,53));air=sum(np.sin(2*np.pi*hz(n)*T+.5*np.sin(2*np.pi*.17*T+n)) for n in (62,69,74,81))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/.4)+.02*air*np.clip((T-5)/1.5,0,1)*np.clip((14-T)/1.5,0,1)
m+=.004*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)
v=np.zeros(N);last=0
for i,t in enumerate((.2,2.35,5.45,10.4,13.3,14.95,16.6)):
    a,r=sf.read(f'{sys.argv[1]}/{i:02d}.wav');assert r==24000;a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    assert t>=last-.1,(i,t,last);k=int(t*sr);assert k+len(a)<=N;v[k:k+len(a)]+=a;last=t+len(a)/sr;print(i,t,round(last,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
