"""Mix narration + synthesized drone, ticks, whooshes, hits. python mix.py <video> <narration.wav> <out.wav>"""
import sys,json,re,numpy as np,soundfile as sf
from scipy.ndimage import uniform_filter1d as uf
from scipy.signal import butter,sosfilt,fftconvolve
V,narr,outp=sys.argv[1:4];SR=48000
J=json.load(open(f'{__file__.rsplit("/",2)[0]}/out/{V}.words.json'));end=J['end'];N=int((end+.05)*SR)
BED=.17;MUS=.052;rng=np.random.default_rng(7);T=np.arange(N)/SR
def filt(x,kind,f,o=2): return sosfilt(butter(o,f,kind,fs=SR,output='sos'),x)
nar,sr=sf.read(narr);assert sr==SR;nar=nar if nar.ndim==1 else nar.mean(1);v=np.zeros(N);v[:min(N,len(nar))]=nar[:N]
v=filt(v,'highpass',70)
X=np.fft.rfft(v);fr=np.fft.rfftfreq(N,1/SR);X*=10**(np.interp(np.log2(np.maximum(fr,20)),np.log2([20,90,180,380,650,1100,1900,3200,5000,9000,14000,20000]),[0,1,2.5,1.5,-2.5,-4,-3.5,-1,4,5,3,0])/20);v=np.fft.irfft(X,N) # voice tone towards the reference
ev=np.sqrt(1e-12+uf(v**2,2400,mode='constant'));th=.6*np.sqrt(np.mean(v[abs(v)>.02]**2));v*=(np.maximum(ev,th)/th)**-.4 # gentle compression
v=v/np.sqrt(np.mean(v[abs(v)>.02]**2))*.14
mix=np.zeros((N,2))
def add(x,t,g=1,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];mix[i:i+len(x),0]+=x*g*(1-max(0,pan));mix[i:i+len(x),1]+=x*g*(1+min(0,pan))
def env(n,a,d): t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)/d)
def noise(n): return rng.standard_normal(n)
# --- drone bed: detuned minor cluster, slow swells, rumbling air (reference bed sits ~55-180 Hz)
key=json.load(open(f'{__file__.rsplit("/",2)[0]}/out/{V}.txt.json'))['music']['key'].split()[0];root=65.41*2**('C C# D Eb E F F# G Ab A Bb B'.split().index(key)/12)
root=root if root<100 else root/2;dr=np.zeros((N,2))
for k,(r,g) in enumerate([(1,1),(1.5,.5),(2,.55),(2.378,.3),(3,.22),(4.757,.09),(1.003,.8),(2.006,.4)]):
    for ch in (0,1):
        lfo=.65+.35*np.sin(2*np.pi*(.05+.013*k)*T+k*1.7+ch*.9);ph=2*np.pi*root*r*T*(1+.0009*(ch-.5))+1.2*np.sin(2*np.pi*.11*T+k)
        s=np.sin(ph)+.35*np.sin(2*ph)+.16*np.sin(3*ph);dr[:,ch]+=s*g*lfo
dr=dr/np.abs(dr).max()*.5 # tonal only: no hiss/air layer (it reads as rain)
intro=J['intro'];first=J['chunks'][0];bed=np.interp(T,[0,1.2,intro['tC']-.1,intro['tC'],intro['tGray'],first,first+1,end-.6,end],[1,1.5,3.2,1.5,1.2,1,1,1,0])
# creepiest-part riser: bed swells
words=J['texts']
for i,w in enumerate(words):
    if 'creepiest' in w: c=J['chunks'][i];bed*=np.interp(T,[c-.6,c-.05,c,c+1.6,c+2.6],[1,.25,.25,1.5,1.2])
    if 'the beginning' in w: c=J['chunks'][i];bed*=np.interp(T,[c-1.6,c,c+1.2,c+1.6],[1,1.7,1.3,1])
# --- sfx
def tick(f=1700):n=int(.05*SR);return (np.sin(2*np.pi*f*np.arange(n)/SR)+.5*noise(n))*env(n,.0006,.006)
def boom(f=52,d=.55,n=1.8):n=int(n*SR);t=np.arange(n)/SR;return .55*np.tanh(2.2*np.sin(2*np.pi*(f*t+26*(1-np.exp(-t*16))/16*2.2)))*env(n,.003,d)+.25*filt(noise(n),'lowpass',240)*env(n,.002,.18)
def whoosh(n=.38,c=1400):
    n=int(n*SR);x=noise(n);u=np.linspace(0,1,n);a=filt(x,'bandpass',[c*.35,c*1.9]);return a*np.sin(np.pi*u)**2.4
def rise(n):
    n=int(n*SR);u=np.linspace(0,1,n);x=filt(noise(n),'highpass',900)*u**3*.4;t=np.arange(n)/SR;return x+.25*np.sin(2*np.pi*(90*t+160*t**2/(n/SR)))*u**2.4
def paper():n=int(.13*SR);return filt(noise(n),'bandpass',[700,5200])*env(n,.004,.035)
tC=intro['tC']  # globe spin: ticks slow down as countries pass under the pin
u=0
g0=intro.get('g0',0);NT=18 if g0 else 60
for k in range(1,NT):
    e=k/NT;tt=g0+(1-(1-e)**(1/2.6))*(tC-g0-.12);add(tick(1500+260*(k%3)),tt,.20+.16*k/NT,.3*(-1)**k);add(boom(150,.03,.12),tt,.05+.12*k/NT)
# reveal: riser + heartbeat -> silence -> slam (sub drop, braam, metal, low piano cluster) -> city hit
def riser(n):
    n=int(n*SR);t=np.arange(n)/SR;u=t/t[-1];f=70*2**(u**1.6*2.6);ph=2*np.pi*np.cumsum(f)/SR;return (np.sin(ph)+.5*np.sin(1.498*ph)+.35*np.sin(2.01*ph)+.25*np.sin(3.02*ph))*u**2.2*(1-.45*np.sin(2*np.pi*(5+9*u)*t)**2)
def braam(f,n=2.4):
    n=int(n*SR);t=np.arange(n)/SR;x=np.zeros(n)
    for d in(-.012,-.004,0,.005,.011):
        ph=2*np.pi*f*(1+d)*t
        for h in range(1,26): x+=np.sin(h*ph+h*d*90)/h*np.exp(-t*h*.16)*(1-np.exp(-t*160/h**.6))
    x=np.tanh(x*.55);return x*np.exp(-np.maximum(0,t-.25)/.62)
def metal(n=2.2):
    n=int(n*SR);t=np.arange(n)/SR;return sum(np.sin(2*np.pi*f*t+k)*np.exp(-t/(.9/(1+k*.35))) for k,f in enumerate([311,523,741,1108,1567,2213,3150]))*np.minimum(1,t/.002)
def piano(f,n=2.8):
    n=int(n*SR);t=np.arange(n)/SR;return sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0006*h*h)*t)/h**1.1*np.exp(-t*(.7+.35*h)) for h in range(1,14))*np.minimum(1,t/.003)
tg=intro['tGray']
add(riser(1. if g0 else 1.5),tC-(1.07 if g0 else 1.57),.20)
for k,tt in enumerate((tC-.62,tC-.42) if g0 else (tC-1.3,tC-1.08,tC-.62,tC-.42)): add(boom(48,.14,.5),tt,.34)
mix*=np.interp(T,[tC-.075,tC-.065,tC-.004,tC],[1,0,0,1])[:,None] # breath of silence
add(boom(38,1.3,3.2),tC,1.15);add(boom(64,.35,1.2),tC,.7);add(braam(root),tC,.30);add(braam(root*1.498),tC+.004,.13);add(metal(),tC,.035,.3)
for f in(root*2,root*2*1.0595,root*3,root*4.24): add(piano(f),tC,.085,-.3)
if g0: # hit on the very first frame, under the hook line
    add(boom(40,1.1,2.8),0,.9);add(piano(root*2),0,.10,-.3);add(piano(root*2*1.0595),0,.08,.3);add(metal(),0,.02)
    for h in intro['hook'][1:]: add(boom(44,.8,2.2),h,.4)
crack=np.zeros(int(.5*SR))
for k in range(16): c=int((k/16)**1.7*.4*SR);b=noise(int(.014*SR))*env(int(.014*SR),.0003,.0025);crack[c:c+len(b)]+=b*(1-k/20)
add(filt(crack,'highpass',500),tC+.01,.30)
add(boom(44,.7,1.8),intro['tCity'],.55);add(piano(root*2*1.0595),intro['tCity'],.12);add(piano(root*2.997),intro['tCity'],.09)
add(boom(36,1.0,2.4),tg,.5);add(riser(.75),first-.78,.10)
sfx={'shake':boom(44,.8,2.2)}
for i,(w,c) in enumerate(zip(words,J['chunks'])):
    l=w.lower()
    def on(*k): return any(x in l for x in k)
    if on('rumble','it was gas','breathed it out',"it's radium",'fourteen','ran out.','shake them again','standing','the lake is red'): add(sfx['shake'],c,.42)
    if on('the beginning','creepiest'): add(boom(40,1.1,3),c,.5)
    if on("it's your sister",'glowing','down there','poison','so does she','something sleeps','into every house','bones','anthrax'):
        n=int(2.0*SR);t=np.arange(n)/SR;add(sum(np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*4.5*t))for f in(622,659,932))*env(n,.5,.6)*.3,c-.1,.085)
    if on('go by'):
        for k in range(8): add(tick(1000 if k%2 else 1300),c+k*.17,.12)
    if on('lamp goes out','if it goes out','the light.'): add(tick(700),c+.35,.22);add(boom(60,.2,.6),c+.35,.2)
    if on('rooster') and 'no' not in l:
        n=int(.9*SR);t=np.arange(n)/SR;f=np.interp(t,[0,.12,.25,.6,.9],[520,900,760,1050,600]);p=np.cumsum(f)/SR*2*np.pi;add(np.tanh(3*np.sin(p)+1.5*np.sin(2*p))*np.interp(t,[0,.03,.15,.18,.7,.9],[0,1,.8,1,.7,0]),c+.5,.05)
    if on('tore'): 
        for k in range(12): add(boom(70+rng.random()*60,.12,.4),c+.4+rng.random()*.7,.14)
    if on('tooth','lip.','dip.','paint.','then another'): add(tick(900),c,.3);add(boom(90,.12,.4),c,.2)
    if on('found fourteen','radioactive','dig') : 
        for k in range(26): add(tick(2300),c+rng.random()*1.1,.10*rng.random()+.04)
    if on('in 1968','august 1986','by 2001'):
        for k in range(9): add(tick(850+60*k),c+.05+k*.11,.10)
    if i==len(words)-1:
        L=re.sub(r'[^a-z ]','',l);t1=(end-c)
        for k in range(len(L)): add(tick(1900+rng.integers(-300,300)),c+t1*(.0+.5*k/len(L))+.05,.13)
# reverb tail on sfx
ir=noise(int(1.3*SR))*np.exp(-np.arange(int(1.3*SR))/SR/.33);ir=filt(ir,'lowpass',2600);ir/=np.sqrt((ir**2).sum())
wet=np.stack([fftconvolve(mix[:,c],ir)[:N] for c in(0,1)],1);mix=mix+.22*wet
# duck bed slightly under voice
e=np.sqrt(1e-12+uf(v**2,4800,mode='constant'));duck=1-.35*np.clip(e/.1,0,1)
import os
mf=f'{__file__.rsplit("/",2)[0]}/out/{V}.music.wav';mus=np.zeros((N,2))
if os.path.exists(mf):
    m,msr=sf.read(mf);assert msr==SR;m=m if m.ndim==2 else np.stack([m,m],1)
    X=np.fft.rfft(m,axis=0);f=np.fft.rfftfreq(len(m),1/SR);X*=(10**(np.interp(np.log2(np.maximum(f,20)),np.log2([20,45,70,400,1200,2600,5000,9000,20000]),[-24,-8,0,0,-3,-5,-3,-2,-8])/20))[:,None];m=np.fft.irfft(X,len(m),axis=0)
    le=np.sqrt(1e-12+uf((m**2).mean(1),SR*3,mode='nearest'));m*=(np.maximum(le,.25*np.percentile(le,90))/np.percentile(le,90))[:,None]**-.6 # even out quiet passages
    s0=int(tg*SR);k=min(len(m),N-s0);mus[s0:s0+k]=m[:k]/np.sqrt((m[:k]**2).mean())*MUS
    g=np.interp(T,[tg,tg+1.6,end-1.0,end],[0,1,1,0])
    if g0: # music from its middle under the hook
        h=min(int((g0+.5)*SR),len(m)-20*SR);mus[:h]+=m[20*SR:20*SR+h]/np.sqrt((m[:k]**2).mean())*MUS*np.interp(np.arange(h)/SR,[0,.05,g0,g0+.5],[0,1,1,0])[:,None]
        g=np.maximum(g,(T<g0+.5)*1.)
    for w,c in zip(words,J['chunks']):
        if 'creepiest' in w: g*=np.interp(T,[c-.35,c-.02,c+1.0,c+1.7],[1,.12,.12,1])*np.where(T>c+1,1.22,1)
        if 'the beginning' in w: g*=np.interp(T,[c-1.8,c,c+1.0,c+1.8],[1,1.45,1.3,1])
    mus*=g[:,None]
vv=fftconvolve(v,ir)[:N]*.035
out=np.stack([v+vv,v+vv],1)*1.0+mix*.8+dr*(bed*duck)[:,None]*BED+mus*(1-.3*np.clip(e/.1,0,1))[:,None]
out=np.tanh(out*1.25)/1.25;out/=max(1,abs(out).max()/.97);sf.write(outp,out,SR,subtype='PCM_24')
