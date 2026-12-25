import numpy as np,wave
sr=44100;L=22;N=sr*L;m=np.zeros(N+sr);rg=np.random.default_rng(3)
def add(t,s,g=1):
    i=int(t*sr);e=min(len(m),i+len(s));m[i:e]+=g*s[:e-i]
tt=lambda d:np.arange(int(d*sr))/sr
def kick():t=tt(.28);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*30))/3))*np.exp(-t*13)
def noise(d,k):t=tt(d);n=np.diff(rg.standard_normal(len(t)+1));return n*np.exp(-t*k)
def pluck(f,d=.45):t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(8*np.pi*f*t)*np.exp(-t*30))*np.exp(-t*9)
def bass(f):t=tt(.42);return np.tanh(2*np.sin(2*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
b=.5;roots=[60,57,65,55];hz=lambda n:440*2**((n-69)/12)
for k in range(int(L/b)):
    t=k*b;full=t>=1
    if t<21: 
        add(t,kick(),.8)
        if k%2:add(t,noise(.14,28),.16)
    for h in range(4):
        if full and t<21:add(t+h*b/4,noise(.04,110),.07 if h%2 else .045)
    r=roots[(k//4)%4]
    if full and t<21:
        for q in ([0,.375] if k%2==0 else [.25]):add(t+q,bass(hz(r-24)),.27)
    ch=[r,r+(3 if r==57 else 4),r+7,r+12]
    for q,j in ((0,0),(.125,2),(.25,1),(.375,3)):
        if t<21 and (k*4+int(q*8))%7!=5:add(t+q,pluck(hz(ch[(j+k)%4]+12)),.13)
for c in (.9,3,4.4,4.9,8,9.6,13,14,17.5,21):
    add(c,kick(),.6);add(c,noise(.9,5),.10)
for f in (72,76,79):add(21,pluck(hz(f),1.2),.2)
m=m[:N];m[-sr//4:]*=np.linspace(1,0,sr//4);m=np.tanh(m*1.1);m*=.8/abs(m).max()
w=wave.open('m.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes())
