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
k wait -n ck-np --for=condition=Ready pod/db --timeout=60s >/dev/null
IP=$(k get pod db -n ck-np -o jsonpath='{.status.podIP}')
k run ok-chk -n ck-np --rm -i --restart=Never --image=busybox:1.36 -l access=granted -- wget -qO- -T 5 http://$IP | grep -q nginx
if k run no-chk -n ck-np --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 3 http://$IP >/dev/null 2>&1; then exit 1; fi
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: NetworkPolicy chỉ cho Pod có nhãn truy cập database"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
