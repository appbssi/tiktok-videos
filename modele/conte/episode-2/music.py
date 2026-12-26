# Usage : python3 music.py dossier_voix (épisode 2, L=37.2 s) ; instruments de ../music.py
import numpy as np,wave,sys,os,soundfile as sf
from scipy.signal import resample_poly
src=open(os.path.dirname(os.path.abspath(__file__))+'/../music.py').read().split('for t,f,g in')[0].replace('L=39.1','L=37.2');exec(src)
for t in (.02,):echo(t,dj(82),.7)
for t in (3.1,3.45,3.8,16.1,16.45,16.8):echo(t,knock(),.8)
for i in range(9):t=6.75+i*.24;add(t,dj(110 if i%2 else 82,16,.12),.45) # course d'Awa
echo(9.15,note(hz(62)),.2);echo(9.35,note(hz(69)),.16)
for i,n in enumerate((74,77,81,86,89)):echo(13.0+i*.09,note(hz(n),2.),.12) # la clé brille
for i,n in enumerate((69,74,77)):echo(18.5+i*.14,note(hz(n)),.14)
for i in range(10):t=20.0+i*.6;echo(t,dj(78 if i%2==0 else 130,10,.15),.6);echo(t+.3,dj(165,16,.1),.22)
T=np.arange(len(m))/sr
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,53));warm=sum(np.sin(2*np.pi*hz(n)*T+.5*np.sin(2*np.pi*.17*T+n)) for n in (57,62,65))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/1.2)+.03*warm*np.clip((T-18)/2,0,1)*np.clip((27-T)/1.5,0,1)
out_=np.where((T<9.1),1,.35);m+=.007*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)*out_
for t,n in ((4.6,74),(5.6,69),(10.2,65),(11.4,69),(12.3,72),(20.6,74),(21.8,77),(23,81),(24.2,77)):echo(t,note(hz(n)),.12)
for i in range(19):
    t=26.3+i*.55;add(t,dj(78 if i%2==0 else 130,14,.1),.42)
    if i<18:echo(t+.275,note(hz([62,65,69,74][i%4]),1.5),.12)
v=np.zeros(N);last=0
for i,t in enumerate((.25,4.1,6.95,9.3,11.4,13.1,17.25,20.0,22.7,26.2,27.9,30.5,33.2)):
    a,r=sf.read(f'{sys.argv[1]}/{i:02d}.wav');assert r==24000;a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    assert t>=last-.1,(i,t,last);k=int(t*sr);assert k+len(a)<=N;v[k:k+len(a)]+=a;last=t+len(a)/sr;print(i,t,round(last,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
