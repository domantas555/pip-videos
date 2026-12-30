#!/bin/bash
# Installs the voice and drawing tools into a work folder outside the repository (default /root/money-work).
set -e
W=${WORK:-/root/money-work}; mkdir -p "$W"; cd "$W"
pip install --break-system-packages -q kokoro-onnx soundfile scipy numpy praat-parselmouth 2>&1 | grep -v WARNING || true
[ -f package.json ] || npm init -y >/dev/null; npm i --silent @napi-rs/canvas
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s k.onnx ] || curl -fsSL -o k.onnx $B/kokoro-v1.0.onnx
[ -s v.bin ] || curl -fsSL -o v.bin $B/voices-v1.0.bin
ls /usr/share/fonts/opentype/inter/InterDisplay-Black.otf /usr/share/fonts/opentype/inter/InterDisplay-Bold.otf /usr/share/fonts/opentype/inter/InterDisplay-Medium.otf >/dev/null
which ffmpeg node python3 >/dev/null; echo "ready: $W"
