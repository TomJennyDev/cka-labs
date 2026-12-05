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
k wait -n ck-multi --for=condition=Ready pod/web --timeout=90s >/dev/null
IP=$(k get pod web -n ck-multi -o jsonpath='{.status.podIP}')
k run tmp-chk -n ck-multi --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 5 http://$IP | grep -q "Hello CKAD"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Init container chuẩn bị nội dung cho nginx"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
