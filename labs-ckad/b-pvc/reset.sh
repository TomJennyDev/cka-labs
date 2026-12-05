#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

kubectl delete ns ck-store --ignore-not-found --wait=false >/dev/null
{ k delete pod writer -n ck-store --wait=false; k delete pvc data -n ck-store --wait=false; k delete pv pv-ck --wait=false; } >/dev/null 2>&1 || true
kubectl config set-context --current --namespace=default >/dev/null
echo "Đã dọn bài b-pvc."
