#!/bin/sh
# 并行运行规则测试与 3 组 AI 对战
O=.test-out
npx esbuild scripts/simtest.ts --bundle --platform=node --format=esm --outfile=$O/simtest.mjs --log-level=warning || exit 1
node $O/simtest.mjs unit > $O/u.txt 2>&1 &
P="$!"
for i in 1 2 3; do node $O/simtest.mjs ai > $O/a$i.txt 2>&1 & P="$P $!"; done
R=0
for p in $P; do wait "$p" || R=1; done
grep -c PASS $O/u.txt
grep FAIL $O/u.txt
grep -h "win:\|stuck\|planted\|usPerTick\|FAIL\|Error" $O/a1.txt $O/a2.txt $O/a3.txt
echo "exit $R"
exit $R
