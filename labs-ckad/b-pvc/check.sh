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
test "$(k get pvc data -n ck-store -o jsonpath='{.status.phase}/{.spec.volumeName}')" = "Bound/pv-ck"
k wait -n ck-store --for=condition=Ready pod/writer --timeout=90s >/dev/null
test "$(k exec -n ck-store writer -- cat /data/out.txt)" = "saved"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: PV tĩnh, PVC và Pod ghi dữ liệu"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
