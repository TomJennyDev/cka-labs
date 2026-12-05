#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

kubectl delete ns ck-crd --ignore-not-found --wait=false >/dev/null
{ k delete crd backups.stable.example.com --wait=false; } >/dev/null 2>&1 || true
kubectl config set-context --current --namespace=default >/dev/null
echo "Đã dọn bài e-crd."
