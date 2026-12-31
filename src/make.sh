#!/bin/bash
# bash src/make.sh <video>... : episode files -> finished, checked videos in out/app. Resumable: delete an output to redo that step.
# Run it in the background. Prints the time after each step.
set -eo pipefail; trap 'echo "MAKE FAILED at line $LINENO"' ERR; cd "$(dirname "$0")/.."; export MODELS=${MODELS:-$HOME/models} PY="${MODELS:-$HOME/models}/venv/bin/python"; mkdir -p out/parts out/app
s0=$SECONDS; say(){ echo "[$((SECONDS-s0))s] $*"; }
for v in "$@"; do node src/texts.js $v > out/$v.txt.json; done
$PY -u src/narrate.py voice/narrator.wav "$MODELS/VoxCPM2" 4 "$@" 2>/dev/null | { grep --line-buffered SEG || true; }
say VOICE DONE
printf '%s\n' "$@" | xargs -P 2 -I{} bash -c '[ -f out/{}.words.json ] || $PY src/align.py {} "$MODELS/w2v" 2>/dev/null | tail -1'
say TIMED
( printf '%s\n' "$@" | xargs -P 1 -I{} bash -c 'ffmpeg -v error -y -i music/$(python3 -c "import json;print(json.load(open(\"out/{}.txt.json\"))[\"music\"][\"name\"])").m4a -ar 48000 out/{}.music.wav && $PY src/mix.py {} out/{}.narr.wav out/{}.mix.wav' ) & M=$!
for v in "$@"; do for p in 0 1 2 3; do echo $v $p; done; done | xargs -P 4 -L 1 bash -c '[ -f out/parts/$0$1.ok ] || { nice node src/render.js $0 out/parts/$0$1.mp4 $1 4 && touch out/parts/$0$1.ok; }'
wait $M; say DRAWN AND MIXED
for v in "$@"; do bash src/finish.sh $v; done
$PY src/check.py "$@"; say MAKE DONE
