#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Canary 20% bằng số replicas"
kubectl delete ns ck-canary --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-canary >/dev/null
kubectl config set-context --current --namespace=ck-canary >/dev/null
echo "Namespace mặc định giờ là ck-canary."
echo "Đề: labs-ckad/d-canary/README.md  ·  chấm: ./lab ckad check d-canary"
