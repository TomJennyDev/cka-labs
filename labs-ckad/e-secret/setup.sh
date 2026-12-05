#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Secret qua volume chỉ đọc và một biến môi trường"
kubectl delete ns ck-sec --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-sec >/dev/null
kubectl config set-context --current --namespace=ck-sec >/dev/null
echo "Namespace mặc định giờ là ck-sec."
echo "Đề: labs-ckad/e-secret/README.md  ·  chấm: ./lab ckad check e-secret"
