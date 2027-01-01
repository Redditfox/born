#!/bin/bash
# bash src/finish.sh <video> : join rendered parts + mixed audio (-14 LUFS, true peak <= -1) -> out/app/<video>.mp4 (~25 MB) + poster
set -e; cd "$(dirname "$0")/.."; V=$1; mkdir -p out/app
ls out/parts/$V[0-9].mp4 | sed "s#.*/#file '#;s#\$#'#" > out/parts/$V.list
I=$(ffmpeg -nostdin -hide_banner -i out/$V.mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-13.8-($I))")
ffmpeg -nostdin -v error -y -f concat -i out/parts/$V.list -i out/$V.mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.77:attack=2:release=60:level=0,aresample=48000" -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/app/$V.mp4
T=$(python3 -c "import json;i=json.load(open('out/$V.words.json'))['intro'];print(0 if 'g0' in i else i['tCity']+.5)")
ffmpeg -nostdin -v error -y -ss $T -i out/app/$V.mp4 -frames:v 1 -vf scale=360:-1 -q:v 4 out/app/$V.jpg
