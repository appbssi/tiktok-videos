# Usage : python3 music.py dossier_voix (La pirogue volante, épisode 1, L=18 s) ; instruments de ../../music.py
import numpy as np,wave,sys,os,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
src=open(os.path.dirname(os.path.abspath(__file__))+'/../../music.py').read().split('for t,f,g in')[0].replace('L=39.1','L=18.0');exec(src)
bp=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),s)
# l'envol : souffle montant et eau qui ruisselle
t=tt(2.2);add(0,bp(rg.standard_normal(len(t)),300,1800)*np.sin(np.pi*np.minimum(1,t/2.2))**.6*.5,.5)
for i in range(40):add(.1+i*.075+rg.random()*.05,note(hz(84+rg.integers(0,16)),.25)*np.exp(-tt(.25)*16),.05*(1-i/48))
echo(.02,dj(78),.9);echo(.5,dj(120),.5)
K=(62,66,69,71,74,78,81,83) # ré majeur pentatonique, façon kalimba
for i in range(9):echo(.1+i*.16,note(hz(K[i%8]+(i//8)*12),1.5),.11)
for i in range(6):echo(2.1+i*.42,note(hz(K[(i*3)%7]),1.5),.1);add(2.1+i*.42,dj(84 if i%2==0 else 130,13,.1),.26)
for q in (5.0,5.25,5.9,6.15):echo(q,knock(),.18);echo(q,dj(95),.3) # quelqu'un bouge dedans
for i,n in enumerate((74,78,81,86,90)):echo(6.72+i*.07,note(hz(n),1.6),.13) # le nuage apparaît
for i,n in enumerate((81,78,74,71,69,74)):echo(7.9+i*.42,note(hz(n),1.6),.09)
for i in range(13):
    q=10.45+i*.55;add(q,dj(78 if i%2==0 else 130,14,.1),.38)
    if i<12:echo(q+.27,note(hz(K[(i*3)%8]),1.5),.11)
T=np.arange(len(m))/sr
m+=.04*sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,54,57))*np.minimum(1,T/.4)
m+=.05*bp(rg.standard_normal(len(m)),250,900)*(.5+.5*np.sin(2*np.pi*.35*T)) # clapotis
v=np.zeros(N);last=0
for i,t in enumerate((.2,2.15,4.95,6.85,10.6,13.1,15.35)):
    a,r=sf.read(f'{sys.argv[1]}/{i:02d}.wav');assert r==24000;a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    assert t>=last-.1,(i,t,last);k=int(t*sr);assert k+len(a)<=N;v[k:k+len(a)]+=a;last=t+len(a)/sr;print(i,t,round(last,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
