#!/bin/sh
# 启动 dev server 并并行跑浏览器场景。用法：browser-check.sh <输出目录> <playwright 模块> <端口> "场景组1" "场景组2" ...
OUT=$1; PW=$2; PORT=$3; shift 3
mkdir -p "$OUT"
npx vite --port "$PORT" --strictPort > "$OUT/vite.log" 2>&1 &
V=$!
for i in $(seq 1 50); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.2; done
PIDS=""
n=0
for g in "$@"; do
  n=$((n + 1))
  # shellcheck disable=SC2086
  timeout 110 node scripts/shots.mjs "http://localhost:$PORT" "$OUT" "$PW" $g > "$OUT/log$n.txt" 2>&1 &
  PIDS="$PIDS $!"
done
for p in $PIDS; do wait "$p" || echo "job $p failed"; done
kill $V
for f in "$OUT"/log*.txt; do echo "== $f"; cat "$f"; done
