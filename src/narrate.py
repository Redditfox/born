"""python narrate.py <ref.wav> <model dir> <workers> <video>...  -> out/<video>.segs/*.wav   (finished lines and lines in voice/lines are reused)
One bad line again: delete out/<video>.segs/NN.wav (+ words.json, parts) and run with SEED=6."""
import sys,json,os,hashlib,torch,soundfile as sf
ref,md,n,*VS=sys.argv[1:];n=int(n);torch.set_num_threads(1)
R=__file__.rsplit('/',2)[0];LD=f'{R}/voice/lines';os.makedirs(LD,exist_ok=True)
FIX=("Where will you be born this time?","Years go by. You think it's over, but that was only the beginning.","And the creepiest part?")
lib=lambda t:f"{LD}/{hashlib.sha1(t.encode()).hexdigest()[:12]}.flac"
todo=[]
for V in VS:
    d=json.load(open(f'{R}/out/{V}.txt.json'));C=d['chunks'];od=f'{R}/out/{V}.segs';os.makedirs(od,exist_ok=True)
    for name,t in [('q',FIX[0]),('country',d['country']),('city',d['city'])]+([('hook',' '.join(d['hook']))] if 'hook' in d else [])+[(f'{i:02d}',' '.join(C[j]['s'] for j in s)) for i,s in enumerate(d['seg'])]:
        f=f'{od}/{name}.wav'
        if os.path.exists(f): continue
        if os.path.exists(lib(t)):
            a,sr=sf.read(lib(t));sf.write(f,a,sr);print('SEG reused',V,name,t[:40],flush=True);continue
        todo.append((f,t,name=='country' or t in FIX))
todo=sorted(dict((x[1],x) for x in todo).values(),key=lambda x:-len(x[1]))
for x in todo:
    if os.path.exists(x[0]+'.lock'): os.remove(x[0]+'.lock')
if not todo: sys.exit()
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k: f
from voxcpm import VoxCPM
RT="You're nine, and your mom asks you to turn off the light. But it's already off. It's your sister. She paints watches at the factory."
m=VoxCPM.from_pretrained(md,load_denoiser=False,optimize=False);sr=m.tts_model.sample_rate
# load once, then fork: the workers share one copy of the model in memory, and several small workers beat one big one on a CPU
n=min(n,len(todo));kids=[]
for k in range(n):
    p=os.fork()
    if p==0: break
    kids.append(p)
else: sys.exit(max(os.waitstatus_to_exitcode(os.waitpid(p,0)[1])!=0 for p in kids))
torch.set_num_threads(max(1,os.cpu_count()//n))
def claim(f): # each line is made by the first worker that asks for it
    try: os.close(os.open(f+'.lock',os.O_CREAT|os.O_EXCL));return True
    except FileExistsError: return False
pc=m.tts_model.build_prompt_cache(prompt_text=RT,prompt_wav_path=ref,reference_wav_path=ref);m.tts_model.build_prompt_cache=lambda **_:dict(pc) # the narrator is encoded once, not per line
for f,t,keep in todo:
    if not claim(f): continue
    torch.manual_seed(int(os.environ.get('SEED',5)));w=m.generate(text=t,prompt_wav_path=ref,prompt_text=RT,reference_wav_path=ref,cfg_value=2.0,inference_timesteps=10)
    sf.write(f+'.tmp',w,sr,format='WAV');os.replace(f+'.tmp',f);keep and sf.write(lib(t),w,sr);print('SEG',f[len(R)+5:],round(len(w)/sr,2),t[:50],flush=True)
os._exit(0)
