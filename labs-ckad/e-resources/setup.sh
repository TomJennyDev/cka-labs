#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Requests, limits và lớp QoS"
kubectl delete ns ck-res --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-res >/dev/null
kubectl config set-context --current --namespace=ck-res >/dev/null
echo "Namespace mặc định giờ là ck-res."
echo "Đề: labs-ckad/e-resources/README.md  ·  chấm: ./lab ckad check e-resources"
