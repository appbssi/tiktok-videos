import numpy as np,wave
sr=44100;L=39.1;N=int(sr*L);m=np.zeros(N+sr*2);rg=np.random.default_rng(5);tt=lambda d:np.arange(int(d*sr))/sr
def add(t,s,g):i=int(t*sr);e=min(len(m),i+len(s));m[i:e]+=g*s[:e-i]
def dj(f,d=9,sl=.25):
    t=tt(.7);w=np.sin(2*np.pi*(f*t+f*.35*(1-np.exp(-t*35))/35*6))*np.exp(-t*d)+.4*np.sin(2*np.pi*f*1.59*t)*np.exp(-t*20)
    return w+sl*rg.standard_normal(len(t))*np.exp(-t*90)
def knock():t=tt(.35);return (np.sin(2*np.pi*190*t)+.7*np.sin(2*np.pi*430*t))*np.exp(-t*32)+.3*rg.standard_normal(len(t))*np.exp(-t*120)
def note(f,d=3.):t=tt(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.15*np.sin(2*np.pi*3.01*f*t)*np.exp(-t*9))*np.exp(-t*2.2)*np.minimum(1,t*300)
hz=lambda n:440*2**((n-69)/12)
def echo(t,s,g):
    for k,a in ((0,1),(.27,.28),(.54,.11)):add(t+k,s,g*a)
for t,f,g in ((.05,82,.8),(.35,82,.8),(.65,150,.7),(3.15,82,.5),(14,82,.6),(14.3,150,.6)):echo(t,dj(f),g)
for a,b in ((16.8,17.4),(18.8,19.4),(20.9,21.4)):echo(a,dj(78),.95);echo(b,dj(165,11,.4),.95)
for k in (27.2,27.7,28.2):echo(k,knock(),.8)
T=np.arange(len(m))/sr
# nappe grave et grillons
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,53))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/1.5)
m+=.007*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)*np.exp(-np.maximum(0,T-28))
for t,n in ((4.6,74),(5.6,69),(6.6,72),(7.6,65),(8.6,69),(10.6,74),(11.6,77),(12.6,76),(22.3,62),(23.4,65),(24.5,68)):echo(t,note(hz(n)),.13)
# vote : pulsation douce
for i in range(17):
    t=29.1+i*.55
    add(t,dj(78 if i%2==0 else 130,14,.1),.42);
    if i<16:echo(t+.275,note(hz([62,65,69,74][i%4]),1.5),.12)
t=tt(1.2);add(28.0,rg.standard_normal(len(t))*(t/1.2)**3*.12,1)
import soundfile as sf
from scipy.signal import resample_poly
v=np.zeros(N)
for i,t in enumerate((.5,3.35,5.0,8.05,10.7,14.5,19.75,22.3,24.8,29.1,30.8,32.9,35.4)):
    a,r=sf.read(f'../voix/n/{i:02d}.wav');a=resample_poly(a,147,80);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.16
    k=int(t*sr);v[k:k+len(a)]+=a[:N-k];print(i,t,round(t+len(a)/sr,2))
env=np.convolve(np.abs(v)[::100]>.01,np.ones(110)/110,'same');env=np.interp(np.arange(N),np.arange(len(env))*100,np.minimum(1,env*2.5))
wet=sum(np.roll(v,int(d*sr))*g for d,g in ((.031,.10),(.057,.07),(.093,.05)))
m=m[:N];m=np.tanh(m*1.1);m*=.7/abs(m).max();m=m*(1-.68*env)+v+wet
m[-sr//2:]*=np.linspace(1,0,sr//2);m*=.9/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
