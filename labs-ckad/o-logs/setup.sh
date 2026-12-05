#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Lấy log đúng container, đúng khoảng"
kubectl delete ns ck-logs --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-logs >/dev/null
kubectl config set-context --current --namespace=ck-logs >/dev/null
echo "Namespace mặc định giờ là ck-logs."
echo "Đề: labs-ckad/o-logs/README.md  ·  chấm: ./lab ckad check o-logs"
