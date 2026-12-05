#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Chặn egress nhưng vẫn cho DNS"
kubectl delete ns ck-np2 --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-np2 >/dev/null
kubectl config set-context --current --namespace=ck-np2 >/dev/null
echo "Namespace mặc định giờ là ck-np2."
echo "Đề: labs-ckad/n-egress/README.md  ·  chấm: ./lab ckad check n-egress"
