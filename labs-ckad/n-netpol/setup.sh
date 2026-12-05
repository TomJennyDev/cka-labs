#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · NetworkPolicy chỉ cho Pod có nhãn truy cập database"
kubectl delete ns ck-np --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-np >/dev/null
kubectl config set-context --current --namespace=ck-np >/dev/null
echo "Namespace mặc định giờ là ck-np."
echo "Đề: labs-ckad/n-netpol/README.md  ·  chấm: ./lab ckad check n-netpol"
