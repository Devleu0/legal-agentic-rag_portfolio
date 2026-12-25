#!/usr/bin/env bash
# 발표 자료(.pptx) 속 시연 GIF를 웹용 mp4와 포스터(jpg)로 변환한다. ffmpeg, unzip 필요.
# 사용: scripts/optimize-media.sh <발표자료.pptx>
set -euo pipefail
PPTX="${1:?pptx 경로를 넘겨 주세요}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/assets/video"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"
unzip -oqj "$PPTX" 'ppt/media/*.gif' -d "$TMP"

video() { # video <pptx 속 이름> <출력 이름> <포스터 시각(초)>
  ffmpeg -y -loglevel error -i "$TMP/$1" -map_metadata -1 -an \
    -vf "fps=12,scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 26 -preset slow \
    -pix_fmt yuv420p -movflags +faststart "$OUT/$2.mp4"
  ffmpeg -y -loglevel error -ss "$3" -i "$OUT/$2.mp4" -frames:v 1 -q:v 3 "$OUT/$2.jpg"
}

video image-8-1.gif  answer    13
video image-11-1.gif draft     27
video image-11-2.gif calendar  17
video image-10-2.gif fee       30
video image-10-3.gif precedent 24
video image-11-3.gif attach    17
echo "완료: $OUT"
