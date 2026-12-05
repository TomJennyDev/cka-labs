#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

kubectl delete ns ck-probe2 --ignore-not-found --wait=false >/dev/null
kubectl config set-context --current --namespace=default >/dev/null
echo "Đã dọn bài o-findprobe."
