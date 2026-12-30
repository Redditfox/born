"""Checks finished videos: every spoken word against the script, size, length, loudness, music (no vocals/drums, minor key), + contact sheets. check.py <video>..."""
import sys,json,re,os,subprocess as sp,numpy as np,sherpa_onnx as s,difflib,soundfile as sf
from scipy.signal import resample_poly,stft
from scipy.ndimage import median_filter
R=__file__.rsplit('/',2)[0];M=os.environ.get('MODELS',os.path.expanduser('~/models'))+'/sherpa-onnx-whisper-small.en/small.en-'
r=s.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',num_threads=4)
def asr(a):
    t=r.create_stream();t.accept_waveform(16000,a/max(1e-3,abs(a).max())*.7);r.decode_stream(t);return t.result.text.strip()
W=lambda t:re.findall(r"[a-z0-9']+",t.lower().replace('-',' '))
N='C C# D Eb E F F# G Ab A Bb B'.split();MI=np.array([6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17]);MA=np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88])
for V in sys.argv[1:]:
    f=f'{R}/out/{V}.mp4';print('==',V);j=json.load(open(f'{R}/out/{V}.words.json'));d=json.load(open(f'{R}/out/{V}.txt.json'))
    i=json.loads(sp.run(['ffprobe','-v','error','-show_entries','stream=width,height:format=duration,size','-of','json',f],capture_output=True).stdout);q=i['streams'][0];dur=float(i['format']['duration'])
    e=sp.run(['ffmpeg','-hide_banner','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;L=float(re.findall(r'I:\s+(-?[\d.]+)',e)[-1]);P=float(re.findall(r'Peak:\s+(-?[\d.]+)',e)[-1])
    print(f" {q['width']}x{q['height']} {dur:.1f}s {L} LUFS peak {P}",'OK' if (q['width'],q['height'])==(1080,1920) and 55<dur<95 and abs(L+14)<1 and P<-.5 else 'CHECK')
    a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'f4');T=[j['chunks'][k[0]] for k in d['seg']]+[j['end']]
    for n,k in enumerate(d['seg']):
        want=' '.join(d['chunks'][x]['t'] for x in k);got=asr(a[int((T[n]-.1)*16000):int((T[n+1]-.05)*16000)]);z=difflib.SequenceMatcher(None,W(want),W(got)).ratio()
        if z<.93:print(f'  seg {n:02d} {z:.2f} script: {want}\n               heard:  {got}')
    m,sr=sf.read(f'{R}/out/{V}.music.wav');x=resample_poly(m.mean(1),1,sr//16000);fr,_,Z=stft(x,16000,nperseg=4096,noverlap=3072);S=abs(Z);H=median_filter(S,(1,17));p=median_filter(S,(17,1));perc=(S**2*(p**2/(p**2+H**2+1e-9))).sum()/(S**2).sum()
    c=np.zeros(12)
    for b in np.where((fr>70)&(fr<1500))[0]:c[int(round(12*np.log2(fr[b]/261.63)))%12]+=S[b].sum()
    ks=sorted(((np.corrcoef(np.roll(t,k),c)[0,1],N[k]+l) for k in range(12) for t,l in((MI,' minor'),(MA,' major'))),reverse=True)[:3];print('  music',[(k,round(float(v),2)) for v,k in ks],'wanted',d['music']['key'],'| drums %.2f'%perc,'(under 0.15 is fine) | vocals heard:',[asr(x[t*16000:(t+15)*16000].astype('f4'))[:30] for t in(5,30,50)])
    sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf','fps=1,scale=170:-1,tile=13x6','-frames:v','1',f'{R}/out/{V}.check.jpg']);print('  look at',f'out/{V}.check.jpg')
