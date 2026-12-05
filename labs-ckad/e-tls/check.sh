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
test "$(k get secret shop-tls -n ck-sec -o jsonpath='{.type}')" = "kubernetes.io/tls"
k get secret shop-tls -n ck-sec -o jsonpath='{.data.tls\.crt}' | base64 -d | openssl x509 -noout -subject | grep -q shop.lab
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Secret kiểu TLS từ cặp file"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
