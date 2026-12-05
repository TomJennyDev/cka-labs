#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -o pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }
log=$(mktemp)
(
set -e
test "$(k get pod -n ck-labels -l 'app=v1,tier=web' --no-headers | wc -l | tr -d ' ')" = "2"
test "$(k get pod nginx2 -n ck-labels -o jsonpath='{.metadata.labels.app}/{.metadata.labels.tier}/{.metadata.annotations.owner}')" = "v2/web/marketing"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Label, selector và annotation"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
