import numpy as np,wave
sr=44100;L=35;N=sr*L;m=np.zeros(N+sr*2);rg=np.random.default_rng(5);tt=lambda d:np.arange(int(d*sr))/sr
def add(t,s,g):i=int(t*sr);e=min(len(m),i+len(s));m[i:e]+=g*s[:e-i]
def dj(f,d=9,sl=.25):
    t=tt(.7);w=np.sin(2*np.pi*(f*t+f*.35*(1-np.exp(-t*35))/35*6))*np.exp(-t*d)+.4*np.sin(2*np.pi*f*1.59*t)*np.exp(-t*20)
    return w+sl*rg.standard_normal(len(t))*np.exp(-t*90)
def knock():t=tt(.35);return (np.sin(2*np.pi*190*t)+.7*np.sin(2*np.pi*430*t))*np.exp(-t*32)+.3*rg.standard_normal(len(t))*np.exp(-t*120)
def note(f,d=3.):t=tt(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.15*np.sin(2*np.pi*3.01*f*t)*np.exp(-t*9))*np.exp(-t*2.2)*np.minimum(1,t*300)
hz=lambda n:440*2**((n-69)/12)
def echo(t,s,g):
    for k,a in ((0,1),(.27,.28),(.54,.11)):add(t+k,s,g*a)
for a in (.15,2.15):
    for i,f in enumerate((82,82,150)):echo(a+i*.4,dj(f),.75)
for a,b in ((12.3,12.8),(14.3,14.8),(15.8,16.4),(17.8,18.4),(19.4,19.9)):
    g=.45 if a<15 else .95;echo(a,dj(78),g);echo(b,dj(165,11,.4),g)
for k in (24.6,25.1,25.6):echo(k,knock(),.8)
T=np.arange(len(m))/sr
# nappe grave et grillons
pad=sum(np.sin(2*np.pi*hz(n)*T+.6*np.sin(2*np.pi*.13*T+n)) for n in (38,45,50,53))
m+=.045*pad*(1+.4*np.sin(2*np.pi*.09*T))*np.minimum(1,T/1.5)
m+=.007*np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*17*T)>.2)*(np.sin(2*np.pi*.8*T)>0)*np.exp(-np.maximum(0,T-26))
for t,n in ((4.6,74),(5.6,69),(6.6,72),(7.6,65),(8.6,69),(10.1,74),(10.9,77),(11.6,76),(21.2,62),(22.2,65),(23.2,68)):echo(t,note(hz(n)),.13)
# vote : pulsation douce
for i in range(12):
    t=27.3+i*.6
    add(t,dj(78 if i%2==0 else 130,14,.1),.42);
    if i<11:echo(t+.3,note(hz([62,65,69,74][i%4]),1.5),.12)
t=tt(1.2);add(26.0,rg.standard_normal(len(t))*(t/1.2)**3*.12,1)
m=m[:N];m[-sr:]*=np.linspace(1,0,sr);m=np.tanh(m*1.1);m*=.85/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
