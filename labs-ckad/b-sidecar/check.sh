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
k wait -n ck-multi --for=condition=Ready pod/app --timeout=90s >/dev/null
test "$(k get pod app -n ck-multi -o jsonpath='{.spec.initContainers[0].restartPolicy}')" = "Always"
for i in 1 2 3 4 5 6; do k logs -n ck-multi app -c log-tail --tail=1 | grep -q UTC && exit 0; sleep 2; done; exit 1
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Sidecar đọc log qua emptyDir (sidecar kiểu mới)"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
