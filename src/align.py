"""Force-align segments (wav2vec2 CTC), trim silences, assemble narration + chunk times. python align.py <video> <w2v dir>"""
import sys,json,re,numpy as np,soundfile as sf,torch
from scipy.signal import resample_poly
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k: f
from transformers import Wav2Vec2ForCTC
V,md=sys.argv[1:3];R=__file__.rsplit('/',2)[0];d=json.load(open(f'{R}/out/{V}.txt.json'));C=d['chunks'];sd=f'{R}/out/{V}.segs';SR=48000;torch.set_num_threads(2)
voc=json.load(open(md+'/vocab.json'));net=Wav2Vec2ForCTC.from_pretrained(md).eval()
def load(n):
    a,sr=sf.read(f'{sd}/{n}.wav',dtype='float32');a=a if a.ndim==1 else a.mean(1)
    if sr!=SR:a=resample_poly(a,SR,sr)
    e=np.sqrt(np.convolve(a**2,np.ones(960)/960,'same'));on=np.where(e>.06*np.percentile(e,97))[0];s=max(0,on[0]-int(.03*SR));f=min(len(a),on[-1]+int(.09*SR));a=a[s:f].copy();k=int(.012*SR);a[:k]*=np.linspace(0,1,k);k=int(.05*SR);a[-k:]*=np.linspace(1,0,k)
    return a/np.sqrt((a[abs(a)>.02]**2).mean())*.12
def squeeze(a,mx=.42): # cap long internal pauses
    e=np.sqrt(np.convolve(a**2,np.ones(1200)/1200,'same'));q=e<.05*np.percentile(e,97);out=[];i=0;n=len(a)
    while i<n:
        j=i
        while j<n and q[j]==q[i]:j+=1
        if q[i] and j-i>mx*SR:h=int(mx*SR/2);out+=[a[i:i+h],a[j-h:j]]
        else:out.append(a[i:j])
        i=j
    return np.concatenate(out)
def align(a,words):
    x=torch.tensor(resample_poly(a,1,3).copy());x=(x-x.mean())/(x.std()+1e-6)
    with torch.no_grad():lp=net(x[None].float()).logits[0].log_softmax(-1).numpy()
    tk=[];own=[]
    for i,w in enumerate(words):
        for c in re.sub(r"[^A-Z']",'',w.upper()):tk.append(voc[c]);own.append(i)
        tk.append(voc['|']);own.append(-1)
    S=[0]
    for c in tk:S+=[c,0]
    T,M=len(lp),len(S);D=np.full((T,M),-1e9);B=np.zeros((T,M),int);D[0,0]=lp[0,0];D[0,1]=lp[0,S[1]]
    for t in range(1,T):
        for s in range(max(0,M-2*(T-t)-2),min(M,2*t+2)):
            b,k=D[t-1,s],s
            if s>0 and D[t-1,s-1]>b:b,k=D[t-1,s-1],s-1
            if s>1 and S[s]!=0 and S[s]!=S[s-2] and D[t-1,s-2]>b:b,k=D[t-1,s-2],s-2
            D[t,s]=b+lp[t,S[s]];B[t,s]=k
    s=M-1 if D[-1,M-1]>D[-1,M-2] else M-2;score=D[-1,s]/T;path=[s]
    for t in range(T-1,0,-1):s=B[t,s];path.append(s)
    path=path[::-1];st={}
    for t,s in enumerate(path):
        if s%2 and own[s//2]>=0:st.setdefault(own[s//2],t*.02)
    return [st.get(i) for i in range(len(words))],score
out=[];pos=0.;T=[None]*len(C)
def put(a,gap):
    global pos;t=pos;out.append(a);n=int(gap*SR);out.append(np.zeros(n,'float32'));pos+=(len(a)+n)/SR;return t
out.append(np.zeros(int(.12*SR),'float32'));pos=.12
hk={}
if 'hook' in d: # new opening: the scariest line first, then a short globe (its question and the city are only written, not spoken)
    a=squeeze(load('hook'),.2);ws=[];ow=[]
    for k,t in enumerate(d['hook']):
        for w in t.replace('-',' ').split():ws.append(w);ow.append(k)
    st,sc=align(a,ws);t0=put(a,.14);H=[0.]+[t0+(st[ow.index(k)] or 0)-.035 for k in range(1,len(d['hook']))];g0=pos;put(np.zeros(0,'float32'),1.1)
    tc=pos;put(np.zeros(0,'float32'),.2);put(load('country'),.0);ty=tc+.5;gray=max(pos+.03,tc+.95);first=gray+.4;put(np.zeros(0,'float32'),first-pos);hk={'g0':round(g0,3),'hook':[round(float(x),3) for x in H]};print(V,'hook score %.2f'%sc,H,'globe %.2f reveal %.2f story %.2f'%(g0,tc,first))
else:
  q=load('q');tq=put(q,0);tC=max(4.0,pos+1.9);put(np.zeros(0,'float32'),tC-pos+.02)
  a=load('country');tc=tC;put(np.zeros(0,'float32'),.34);put(a,.28);b=load('city');ty=put(b,.0);gray=pos+.05;first=pos+.75;put(np.zeros(0,'float32'),first-pos)
for i,s in enumerate(d['seg']):
    a=squeeze(load(f'{i:02d}'));ws=[];ow=[]
    for k in s:
        for w in C[k]['s'].replace('-',' ').split():ws.append(w);ow.append(k)
    # hyphenated respellings become separate tokens, harmless for timing
    st,sc=align(a,ws);t0=pos
    for k in s:T[k]=t0+(st[ow.index(k)] or 0)-.035
    T[s[0]]=t0-.0;last=C[s[-1]]['t'];nxt=C[d['seg'][i+1][0]]['t'] if i+1<len(d['seg']) else ''
    gap=.24+(.22 if re.match(r'And the creep|Years go|See for',nxt) else 0)+(.18 if 'creepiest' in last or 'beginning' in last else 0);put(a,gap if nxt else 1.15);print(V,i,'score %.2f'%sc,'%.2f'%t0,' '.join('%.2f'%T[k] for k in s))
for k in range(1,len(T)):T[k]=max(T[k],T[k-1]+.18)
sf.write(f'{R}/out/{V}.narr.wav',np.concatenate(out),SR);json.dump({'chunks':[round(float(t),3) for t in T],'texts':[c['t'] for c in C],'end':round(pos,3),'intro':{'tC':round(tc,3),'tCity':round(ty,3),'tGray':round(gray,3),**hk}},open(f'{R}/out/{V}.words.json','w'));print(V,'end %.1f'%pos)
