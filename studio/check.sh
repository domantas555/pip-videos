# checks a finished video: bash check.sh FILE.mp4 OUT.png
ffprobe -v error -show_entries stream=codec_name,width,height,duration,avg_frame_rate -show_entries format=duration -of compact $1
ffmpeg -hide_banner -i $1 -af volumedetect,silencedetect=n=-45dB:d=1.2 -vn -f null - 2>&1 | grep -E 'mean_volume|max_volume|silence_'
ffmpeg -y -loglevel error -i $1 -vf "fps=1/1.8,scale=230:-1,tile=8x3" -frames:v 1 $2
