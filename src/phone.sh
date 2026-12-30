#!/bin/bash
# bash src/phone.sh <video> : phone-size mp4 (~25 MB) + poster -> out/app/
set -e; cd "$(dirname "$0")/.."; V=$1; mkdir -p out/app
nice ffmpeg -nostdin -v error -y -i out/$V.mp4 -c:v libx264 -preset medium -crf 26 -maxrate 4500k -bufsize 9M -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart out/app/$V.mp4
T=$(python3 -c "import json;print(json.load(open('out/$V.words.json'))['intro']['tCity']+.5)")
ffmpeg -nostdin -v error -y -ss $T -i out/$V.mp4 -frames:v 1 -vf scale=360:-1 -q:v 4 out/app/$V.jpg
