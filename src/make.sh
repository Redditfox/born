#!/bin/bash
# bash src/make.sh <video>... : story scripts -> finished, checked videos. Resumable: delete an output to redo that step.
# Run it in the background: it takes a while on 4 CPU cores. Only one voice/music model fits in memory, so models run one after another.
set -e; cd "$(dirname "$0")/.."; export MODELS=${MODELS:-$HOME/models}; PY="$MODELS/venv/bin/python"; mkdir -p out/parts out/mus
for v in "$@"; do node src/texts.js $v > out/$v.txt.json; done
for v in "$@"; do $PY -u src/narrate.py $v voice/narrator.wav "$MODELS/VoxCPM2" 4 2>/dev/null | grep SEG | tail -1; done
for v in "$@"; do [ -f out/$v.words.json ] || $PY src/align.py $v "$MODELS/w2v" 2>/dev/null | tail -1; done
echo "NARRATED"
one(){ [ -f out/parts/$1$2.ok ] || { nice -n 19 node src/render.js $1 out/parts/$1$2.mp4 $2 3 && touch out/parts/$1$2.ok && echo "RENDERED $1 part $2"; }; }; export -f one
( for v in "$@"; do for p in 0 1 2; do echo $v $p; done; done | xargs -P 2 -L 1 bash -c 'one $0 $1' ) & R=$!
M=(); for v in "$@"; do ls out/mus/${v}_*.wav >/dev/null 2>&1 || M+=($v:${SEED:-1}); done
[ ${#M[@]} = 0 ] || $PY -u src/music.py "$MODELS/ace" "" out/mus 72 "${M[@]}" 2>&1 | tr '\r' '\n' | grep -aE --line-buffered "^MUSIC|Error"
wait $R
for v in "$@"; do cp "$(ls -t out/mus/${v}_*.wav | head -1)" out/$v.music.wav; $PY src/mix.py $v out/$v.narr.wav out/$v.mix.wav; bash src/finish.sh $v; bash src/phone.sh $v; done
$PY src/check.py "$@"; echo "MAKE DONE"
