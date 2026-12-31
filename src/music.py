"""Only for adding a NEW track to music/ (episodes reuse the finished ones). ACE-Step 1.5 XL turbo, MIT licence. Needs: bash setup.sh music
Add it to music/tracks.json first, then: music.py <model dir> "" <out dir> 72 <name:seed> ..."""
import sys,os,time,json;sys.argv[2] and sys.path.append(sys.argv[2])
import torch,numpy as np,soundfile as sf
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k: f
from diffusers import AceStepPipeline
torch.set_num_threads(4)
BASE="instrumental dark cinematic horror underscore, no vocals, no drums, sparse, ominous, haunting, unsettling, minor key, intimate storytelling background music, "
R=__file__.rsplit('/',2)[0]
def P(n): m=json.load(open(f'{R}/music/tracks.json'))[n];return BASE+m['style'],m['bpm'],m['key']
t=time.time();pipe=AceStepPipeline.from_pretrained(sys.argv[1],torch_dtype=torch.bfloat16);print('loaded %.0fs'%(time.time()-t),flush=True)
for j in sys.argv[5:]:
    n,s=j.split(':');p,b,k=P(n);t=time.time()
    a=pipe(prompt=p,lyrics="[Instrumental]",audio_duration=float(sys.argv[4]),num_inference_steps=8,bpm=b,keyscale=k,timesignature="4",generator=torch.Generator().manual_seed(int(s))).audios[0].float().cpu().numpy()
    os.makedirs(sys.argv[3],exist_ok=True);sf.write(f'{sys.argv[3]}/{n}_{s}.wav',a.T,48000);print('MUSIC',n,s,a.shape,'peak %.2f'%abs(a).max(),'%.0fs'%(time.time()-t),flush=True)
print('MUSICDONE')
