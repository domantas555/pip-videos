#!/bin/bash
# make.sh voice  STORY            record the voice, print line and pause times
# make.sh frames STORY t1 t2 ...  draw a sheet of test frames -> $W/STORY/frames.jpg
# make.sh video  STORY            music, full render, checks -> $W/STORY/STORY.mp4
set -e
S=$(cd "$(dirname "$0")" && pwd); CMD=$1; N=$2; shift 2
W=${WORK:-/root/money-work}; export MODELS=$W; D=$W/$N; mkdir -p "$D"; cp "$S/../stories/$N/"* "$D/"; cd "$D"
build(){ cat "$S/head.js" story.js "$S/tail.js" > r.js; ln -sfn "$W/node_modules" node_modules; }
case $CMD in
voice) python3 "$S/voice.py";;
frames) build; node r.js s frames.jpg "$@"; echo "$D/frames.jpg";;
video) build; python3 "$S/music.py"; F=$(python3 -c "import json;print(int(json.load(open('t.json'))['T']*15))")
 rm -f p0.mp4 p1.mp4; node r.js 0 $F p0.mp4 & A=$!; node r.js $F 99999 p1.mp4; wait $A; test -f p0.mp4 -a -f p1.mp4
 printf "file p0.mp4\nfile p1.mp4\n">l.txt
 ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-13:TP=-1.2 -ar 48000 -ac 2 -c:a aac -b:a 192k -shortest -movflags +faststart "$N.mp4"
 ffprobe -v error -show_entries stream=codec_name,width,height,duration:format=size -of compact "$N.mp4"
 ffmpeg -hide_banner -i "$N.mp4" -af volumedetect -vn -f null - 2>&1 | grep mean_volume
 ffmpeg -y -loglevel error -i "$N.mp4" -vf "fps=1/4,scale=300:-1,tile=5x4" -frames:v 1 check.jpg; echo "$D/$N.mp4  $D/check.jpg";;
esac
