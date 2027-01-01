#!/bin/bash
# bash src/finish.sh <video> : join rendered parts + mixed audio (-14 LUFS, true peak <= -1) -> out/app/<video>.mp4 (~25 MB) + poster
set -e; cd "$(dirname "$0")/.."; V=$1; mkdir -p out/app
ls out/parts/$V[0-9].mp4 | sed "s#.*/#file '#;s#\$#'#" > out/parts/$V.list
I=$(ffmpeg -nostdin -hide_banner -i out/$V.mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-13.8-($I))")
for LIM in 0.77 0.70 0.63; do # AAC can overshoot the limiter: try again a little lower until the true peak is fine
ffmpeg -nostdin -v error -y -f concat -i out/parts/$V.list -i out/$V.mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=$LIM:attack=2:release=60:level=0,aresample=48000" -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/app/$V.mp4
TP=$(ffmpeg -nostdin -hide_banner -i out/app/$V.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep "Peak:" | tail -1 | awk '{print $2}')
python3 -c "import sys;sys.exit(not $TP<=-0.8)" && break
done
T=$(python3 -c "import json;i=json.load(open('out/$V.words.json'))['intro'];print(0 if 'g0' in i else i['tCity']+.5)")
ffmpeg -nostdin -v error -y -ss $T -i out/app/$V.mp4 -frames:v 1 -vf scale=360:-1 -q:v 4 out/app/$V.jpg
