# Usage : python3 music.py dossier_voix (épisode 3, L=39.4 s) ; instruments de ../music.py
import numpy as np,wave,sys,os,soundfile as sf
from scipy.signal import resample_poly
src=open(os.path.dirname(os.path.abspath(__file__))+'/../music.py').read().split('for t,f,g in')[0].replace('L=39.1','L=39.4');exec(src)
echo(.02,dj(82),.7)
for t,f in ((5.3,82),(5.65,82),(6.0,150)):echo(t,dj(f),.95)
r2=np.random.default_rng(8) # cent tam-tams sous la terre
for i in range(130):
    t=10.25+3.75*(i/130)**.85+r2.uniform(-.03,.03);add(t,dj(r2.choice([62,78,98,130,165]),12,.1),r2.uniform(.1,.26)*(1.6 if t>13.3 else .75))
for i in range(16):add(10.25+i*.24,dj(70 if i%2==0 else 110,10,.15),.5 if 13.3<10.25+i*.24 or i<1 else .27)
t=tt(1.5);add(14.5,np.sin(2*np.pi*(70+25*np.sin(2*np.pi*9*t)+30*t)*t)*np.exp(-((t-.7)/.4)**2)*.12,1) # charnière
for i,n in enumerate((62,69,74,77,81,86)):echo(15.2+i*.12,note(hz(n),2.),.12)
for t,n in ((17.0,74),(18.5,81),(19.4,77),(20.4,84),(23.6,69),(24.6,72),(26.0,65),(27.2,69)):echo(t,note(hz(n)),.12)
for i in range(16):echo(20.9+i*.085,note(hz([62,65,69,72,74,77,81,84][i%8]+(12 if i>7 else 0)),1.2),.07) # l'escalier s'allume
for i in range(8):t=23.3+i*.6;echo(t,dj(78 if i%2==0 else 130,10,.12),.35);echo(t+.3,dj(165,16,.1),.12)
T=np.arange(len(m))/sr
hush=1-np.clip((T-7.6)/.4,0,1)*np.clip((10.4-T)/.3,0,1) # silence
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,53));air=sum(np.sin(2*np.pi*hz(n)*T+.5*np.sin(2*np.pi*.17*T+n)) for n in (62,69,74,81))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/1.2)*hush+.02*air*np.clip((T-15.5)/2,0,1)*np.clip((28-T)/1.5,0,1)
m+=.006*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)*np.where(T<10.2,1,.3)
for t,n in ((1.2,69),(2.4,74),(3.6,65),(4.6,69)):echo(t,note(hz(n)),.12)
for i in range(20):
    t=28.1+i*.55;add(t,dj(78 if i%2==0 else 130,14,.1),.42)
    if i<19:echo(t+.275,note(hz([62,65,69,74][i%4]),1.5),.12)
v=np.zeros(N);last=0
for i,t in enumerate((.25,3.45,6.45,8.3,10.55,14.4,16.8,18.75,21.15,23.4,25.35,28.15,29.75,32.45,35.35)):
    a,r=sf.read(f'{sys.argv[1]}/{i:02d}.wav');assert r==24000;a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    assert t>=last-.1,(i,t,last);k=int(t*sr);assert k+len(a)<=N;v[k:k+len(a)]+=a;last=t+len(a)/sr;print(i,t,round(last,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
