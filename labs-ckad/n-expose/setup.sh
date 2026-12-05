#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Expose Deployment và gọi thử từ Pod tạm"
kubectl delete ns ck-svc --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-svc >/dev/null
kubectl config set-context --current --namespace=ck-svc >/dev/null
echo "Namespace mặc định giờ là ck-svc."
echo "Đề: labs-ckad/n-expose/README.md  ·  chấm: ./lab ckad check n-expose"
