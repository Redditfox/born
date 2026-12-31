#!/bin/bash
# One-time setup in a fresh container. Safe to re-run: skips what is there. ~7 GB in $MODELS (default ~/models). `setup.sh music` also gets the 11 GB music model, only needed to make new tracks.
set -e; cd "$(dirname "$0")"; export MODELS=${MODELS:-$HOME/models}; mkdir -p "$MODELS"
npm ci --silent --no-audit --no-fund & NP=$!
if [ ! -x "$MODELS/venv/bin/python" ] || ! "$MODELS/venv/bin/python" -c "import sys,importlib.util as u;sys.exit(not all(u.find_spec(m) for m in ('voxcpm','diffusers','sherpa_onnx','soundfile','scipy')))" 2>/dev/null; then
  python3 -m venv "$MODELS/venv" && "$MODELS/venv/bin/pip" install -q -r requirements.txt && "$MODELS/venv/bin/pip" install -q --no-deps diffusers==0.44.0; fi & VP=$!
get(){ # get <hf repo> <folder> <file regex>   (plain curl: the hf downloader's xet host is blocked in this environment)
  curl -sf "https://huggingface.co/api/models/$1?blobs=true" | python3 -c "
import json,sys,re,os
for f in json.load(sys.stdin)['siblings']:
  n=f['rfilename'];p=os.path.join(sys.argv[1],n)
  if re.search(sys.argv[2],n) and not(os.path.exists(p) and os.path.getsize(p)==f.get('size')): print(n)" "$MODELS/$2" "$3" \
  | xargs -r -P 4 -I{} curl -sSfL --retry 4 -C - --create-dirs -o "$MODELS/$2/{}" "https://huggingface.co/$1/resolve/main/{}"; }
get openbmb/VoxCPM2 VoxCPM2 '\.(json|safetensors|pth|py)$'
get facebook/wav2vec2-base-960h w2v '^(config|preprocessor_config|tokenizer_config|vocab)\.json$|^model\.safetensors$'
[ "$1" != music ] || get ACE-Music/acestep-v15-xl-turbo-diffusers ace '\.(json|safetensors|txt|pt|jinja)$'
A=sherpa-onnx-whisper-small.en
[ -f "$MODELS/$A/small.en-tokens.txt" ] || curl -sSfL "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$A.tar.bz2" | tar xj -C "$MODELS"
wait $NP; wait $VP; bash src/publish.sh pull; echo "SETUP OK"
