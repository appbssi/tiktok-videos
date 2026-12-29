# Usage : python3 music.py dossier_voix (épisode 5, L=18.9 s) ; instruments de ../music.py
import numpy as np,wave,sys,os,soundfile as sf
from scipy.signal import resample_poly
src=open(os.path.dirname(os.path.abspath(__file__))+'/../music.py').read().split('for t,f,g in')[0].replace('L=39.1','L=18.9');exec(src)
echo(.02,dj(82),.9);echo(.16,dj(150),.6)
for i in range(22):add(.45+i*.27,dj(98 if i%2 else 70,16,.08),.2)
for i,n in enumerate((69,68,65,62)):echo(.35+i*.45,note(hz(n),1.6),.09) # surprise
for t in (2.45,4.0):echo(t,dj(74),.45);echo(t+.1,note(hz(81),1.2),.08)
for i in range(7):echo(6.5+i*.55,dj(76 if i%2==0 else 126,12,.1),.35)
for i in range(7):echo(8.75+i*.16,note(hz((62,65,69,72,74,77,81)[i]),1.6),.13) # sept lunes
t=tt(.45);add(10.72,rg.standard_normal(len(t))*(t/.45)**3*.1,1)
echo(11.2,dj(82),.9);echo(11.34,dj(150),.5)
for i,n in enumerate((62,69,74,78,81,86)):echo(11.2+i*.06,note(hz(n),2.2),.1)
for i in range(3):echo(11.75+i*.4,dj(110 if i%2 else 78,12,.1),.28)
for i in range(10):
    t=13.05+i*.55;add(t,dj(78 if i%2==0 else 130,14,.1),.42)
    if i<9:echo(t+.275,note(hz([62,65,69,74][i%4]),1.5),.12)
T=np.arange(len(m))/sr
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,53));air=sum(np.sin(2*np.pi*hz(n)*T+.5*np.sin(2*np.pi*.17*T+n)) for n in (62,69,74,81))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/.4)+.02*air*np.clip((T-5)/1.5,0,1)*np.clip((14-T)/1.5,0,1)
m+=.004*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)
v=np.zeros(N);last=0
for i,t in enumerate((.2,2.4,6.5,10.75,13.0,15.0,17.05)):
    a,r=sf.read(f'{sys.argv[1]}/{i:02d}.wav');assert r==24000;a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    assert t>=last-.1,(i,t,last);k=int(t*sr);assert k+len(a)<=N;v[k:k+len(a)]+=a;last=t+len(a)/sr;print(i,t,round(last,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
