"""Checks finished videos: every spoken word against the script, size, length, loudness, + contact sheets. check.py <video>..."""
import sys,json,re,os,subprocess as sp,numpy as np,sherpa_onnx as s,difflib
R=__file__.rsplit('/',2)[0];M=os.environ.get('MODELS',os.path.expanduser('~/models'))+'/sherpa-onnx-whisper-small.en/small.en-'
r=s.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',num_threads=4)
def asr(a):
    t=r.create_stream();t.accept_waveform(16000,a/max(1e-3,abs(a).max())*.7);r.decode_stream(t);return t.result.text.strip()
W=lambda t:re.findall(r"[a-z0-9']+",t.lower().replace('-',' '))
for V in sys.argv[1:]:
    f=f'{R}/out/app/{V}.mp4';print('==',V);j=json.load(open(f'{R}/out/{V}.words.json'));d=json.load(open(f'{R}/out/{V}.txt.json'))
    i=json.loads(sp.run(['ffprobe','-v','error','-show_entries','stream=width,height:format=duration,size','-of','json',f],capture_output=True).stdout);q=i['streams'][0];dur=float(i['format']['duration'])
    e=sp.run(['ffmpeg','-hide_banner','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;L=float(re.findall(r'I:\s+(-?[\d.]+)',e)[-1]);P=float(re.findall(r'Peak:\s+(-?[\d.]+)',e)[-1])
    print(f" {q['width']}x{q['height']} {dur:.1f}s {L} LUFS peak {P}",'OK' if (q['width'],q['height'])==(1080,1920) and 55<dur<95 and abs(L+14)<1 and P<-.5 else 'CHECK')
    a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'f4');T=[j['chunks'][k[0]] for k in d['seg']]+[j['end']]
    if 'hook' in d:print('  hook script:',' '.join(d['hook']),'\n       heard: ',asr(a[:int((j['intro']['g0']+.05)*16000)]),'| country heard:',asr(a[int(j['intro']['tC']*16000):int(j['chunks'][0]*16000)]),'| story starts at %.1f s'%j['chunks'][0])
    for n,k in enumerate(d['seg']):
        want=' '.join(d['chunks'][x]['t'] for x in k);got=asr(a[int((T[n]-.1)*16000):int((T[n+1]-.05)*16000)]);z=difflib.SequenceMatcher(None,W(want),W(got)).ratio()
        if z<.93:print(f'  seg {n:02d} {z:.2f} script: {want}\n               heard:  {got}')
    sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf','fps=1,scale=170:-1,tile=13x6','-frames:v','1',f'{R}/out/{V}.check.jpg']);print('  look at',f'out/{V}.check.jpg')
