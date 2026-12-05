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
k wait -n ck-sec --for=condition=Ready pod/db-client --timeout=60s >/dev/null
test "$(k exec -n ck-sec db-client -- sh -c 'echo $DB_USER $(cat /etc/db/password)')" = "admin s3cr3t"
test "$(k get pod db-client -n ck-sec -o jsonpath='{.spec.containers[0].volumeMounts[0].readOnly}')" = "true"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Secret qua volume chỉ đọc và một biến môi trường"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
