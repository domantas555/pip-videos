#!/bin/bash
# Run once per workspace, from inside studio/
set -e
pip install --break-system-packages -q kokoro-onnx soundfile scipy numpy playwright
npm i --no-save three@0.170 >/dev/null
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
