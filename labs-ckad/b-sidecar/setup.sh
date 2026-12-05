#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Sidecar đọc log qua emptyDir (sidecar kiểu mới)"
kubectl delete ns ck-multi --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-multi >/dev/null
kubectl config set-context --current --namespace=ck-multi >/dev/null
echo "Namespace mặc định giờ là ck-multi."
echo "Đề: labs-ckad/b-sidecar/README.md  ·  chấm: ./lab ckad check b-sidecar"
