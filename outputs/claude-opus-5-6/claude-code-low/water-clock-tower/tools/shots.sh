#!/bin/sh
# 并行抽帧：每个参数是一组逗号分隔的时刻，各开一个浏览器
cd "$(dirname "$0")/.."
for g in "$@"; do bun tools/shots.mjs "$g" & done
wait
