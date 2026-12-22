#!/bin/sh
# 把 sweep.json 的参数网格分成 3 片并行跑
cd "$(dirname "$0")/.."
for i in 0 1 2; do bun tools/sweep.mjs $i 3 & done
wait
