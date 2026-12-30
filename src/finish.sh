#!/bin/bash
# bash src/finish.sh <video> : join rendered parts + mixed audio (-14 LUFS, true peak <= -1) -> out/<video>.mp4
set -e; cd "$(dirname "$0")/.."; V=$1
ls out/parts/$V[0-9].mp4 | sed "s#.*/#file '#;s#\$#'#" > out/parts/$V.list
I=$(ffmpeg -hide_banner -i out/$V.mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-13.8-($I))")
ffmpeg -v error -y -f concat -i out/parts/$V.list -i out/$V.mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.77:attack=2:release=60:level=0,aresample=48000" -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/$V.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames -of default=nk=1:nw=1 out/$V.mp4 | tr '\n' ' '; echo
ffmpeg -hide_banner -i out/$V.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
