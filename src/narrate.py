"""python narrate.py <video> <ref.wav> <model dir>  -> out/<video>.segs/*.wav  (designed voice cloned from its own audition clip)"""
import sys,json,os,torch,soundfile as sf,numpy as np
V,ref,md=sys.argv[1:4];th=int(sys.argv[4]) if len(sys.argv)>4 else 4;torch.set_num_threads(th)
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k: f
from voxcpm import VoxCPM
R=__file__.rsplit('/',2)[0];d=json.load(open(f'{R}/out/{V}.txt.json'));od=f'{R}/out/{V}.segs';os.makedirs(od,exist_ok=True)
RT="You're nine, and your mom asks you to turn off the light. But it's already off. It's your sister. She paints watches at the factory."
m=VoxCPM.from_pretrained(md,load_denoiser=False,optimize=False);sr=m.tts_model.sample_rate
C=d['chunks'];items=[('q','Where will you be born this time?'),('country',d['country']),('city',d['city'])]+[(f'{i:02d}',' '.join(C[k]['s'] for k in s)) for i,s in enumerate(d['seg'])]
only=set(sys.argv[5].split(',')) if len(sys.argv)>5 else None;seed=int(sys.argv[6]) if len(sys.argv)>6 else 5
for n,t in items:
    if only and n not in only: continue
    if not only and os.path.exists(f'{od}/{n}.wav'): continue
    torch.manual_seed(seed);w=m.generate(text=t,prompt_wav_path=ref,prompt_text=RT,reference_wav_path=ref,cfg_value=2.0,inference_timesteps=10)
    sf.write(f'{od}/{n}.wav',w,sr);print('SEG',n,round(len(w)/sr,2),t[:50],flush=True)
