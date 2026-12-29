#!/bin/bash
# usage: bash render.sh EPISODE_FOLDER OUTPUT.mp4   (about 5 minutes; run in the background)
set -e
d=$1; out=$2
python3 prep.py $d; python3 snd2.py $d
ffmpeg -y -loglevel error -i $d/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k $d/mix.m4a
N=$(python3 -c "import json;print(int(json.load(open('$d/t.json'))['dur']*30))"); H=$((N/2))
EP=$d python3 r.py range 1080 0 $H $d/a.mp4 & A=$!; EP=$d python3 r.py range 1080 $H $N $d/b.mp4 & B=$!; wait $A; wait $B
printf "file a.mp4\nfile b.mp4\n" > $d/l.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $d/l.txt -i $d/mix.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart $d/tmp.mp4 && mv $d/tmp.mp4 $out
